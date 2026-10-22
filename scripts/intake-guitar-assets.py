"""Inspect and safely extract local candidates; never register them at runtime.

Run with Python 3: scripts/intake-guitar-assets.py [--extract]
Originals stay untouched. Each extraction uses a fresh ignored work directory.
"""

import argparse
from datetime import datetime, timezone
import hashlib
import json
from pathlib import Path, PurePosixPath
import re
import stat
import struct
import tempfile
from urllib.parse import urlsplit, urlunsplit
import zipfile

ROOT = Path(__file__).resolve().parents[1]
INCOMING = ROOT / 'assets/incoming-3d'
OUTPUT = ROOT / 'docs/new-guitar-assets/intake.json'
MAX_FILES = 4096
MAX_FILE_BYTES = 256 * 1024 * 1024
MAX_TOTAL_BYTES = 1024 * 1024 * 1024
GEOMETRY = {'.fbx', '.obj', '.gltf', '.glb', '.blend', '.dae', '.stl', '.ply'}
RESERVED = re.compile(r'^(con|prn|aux|nul|com[1-9]|lpt[1-9])(?:\.|$)', re.I)


def sha256(path):
    with path.open('rb') as stream:
        return hashlib.file_digest(stream, 'sha256').hexdigest()


def download_evidence(path):
    """Read Windows download metadata without retaining signed URL queries."""
    try:
        text = Path(str(path) + ':Zone.Identifier').read_text(encoding='utf-8-sig')
    except (OSError, UnicodeError):
        return {}
    result = {}
    for line in text.splitlines():
        key, sep, value = line.partition('=')
        if sep and key in ('ReferrerUrl', 'HostUrl'):
            url = urlsplit(value.rstrip('\x00').removesuffix('%00'))
            result[key] = urlunsplit((url.scheme, url.netloc, url.path, '', ''))
    return result


def validate_archive(archive):
    """Preflight every entry before creating any extracted file."""
    entries = archive.infolist()
    if len(entries) > MAX_FILES:
        raise ValueError('Archive exceeds entry limit')
    total = 0
    seen = set()
    files = []
    for entry in entries:
        name = entry.filename
        parts = tuple(name.rstrip('/').split('/'))
        if (not parts or '\\' in name or name.startswith('/')
                or any(part in ('', '.', '..') or ':' in part
                       or part.endswith((' ', '.')) or RESERVED.match(part)
                       or any(ord(char) < 32 for char in part) for part in parts)):
            raise ValueError(f'Unsafe archive path: {name!r}')
        canonical = '/'.join(parts).casefold()
        if canonical in seen:
            raise ValueError(f'Duplicate archive path: {name!r}')
        seen.add(canonical)
        kind = stat.S_IFMT(entry.external_attr >> 16)
        if kind not in (0, stat.S_IFREG, stat.S_IFDIR):
            raise ValueError(f'Non-regular archive entry: {name!r}')
        if entry.flag_bits & 1:
            raise ValueError('Encrypted archives are unsupported')
        total += entry.file_size
        if entry.file_size > MAX_FILE_BYTES or total > MAX_TOTAL_BYTES:
            raise ValueError('Archive exceeds uncompressed size limit')
        if entry.file_size / max(1, entry.compress_size) > 1000:
            raise ValueError('Suspicious archive compression ratio')
        if not entry.is_dir():
            files.append(entry)
    names = {entry.filename.casefold() for entry in files}
    for name in names:
        if any('/'.join(name.split('/')[:i]) in names
               for i in range(1, len(name.split('/')))):
            raise ValueError('Archive has a file/directory path collision')
    return files


def metadata(stream, extension):
    if extension == '.png':
        header = stream.read(33)
        if len(header) < 33 or header[:8] != b'\x89PNG\r\n\x1a\n':
            raise ValueError('Invalid PNG header')
        width, height, depth, color = struct.unpack('>IIBB', header[16:26])
        return {'width': width, 'height': height, 'bitDepth': depth, 'colorType': color}
    if extension == '.exr':
        if stream.read(4) != b'\x76\x2f\x31\x01':
            raise ValueError('Invalid EXR header')
        stream.read(4)

        def cstring():
            value = bytearray()
            for _ in range(256):
                char = stream.read(1)
                if char == b'\x00':
                    return value.decode('ascii')
                if not char:
                    raise ValueError('Truncated EXR header')
                value.extend(char)
            raise ValueError('Oversized EXR attribute name')

        result = {}
        for _ in range(256):
            name = cstring()
            if not name:
                return result
            kind = cstring()
            size = struct.unpack('<I', stream.read(4))[0]
            if size > 1024 * 1024:
                raise ValueError('Oversized EXR attribute')
            value = stream.read(size)
            if len(value) != size:
                raise ValueError('Truncated EXR attribute')
            if name == 'dataWindow' and kind == 'box2i':
                x0, y0, x1, y1 = struct.unpack('<4i', value)
                result.update(width=x1 - x0 + 1, height=y1 - y0 + 1)
            if name == 'compression':
                result['compressionCode'] = value[0]
        raise ValueError('Too many EXR attributes')
    return {}


def extract_files(archive, entries, destination):
    destination = destination.resolve()
    for entry in entries:
        target = destination.joinpath(*PurePosixPath(entry.filename).parts)
        if not target.resolve().is_relative_to(destination):
            raise ValueError('Extraction escaped destination')
        target.parent.mkdir(parents=True, exist_ok=True)
        with archive.open(entry) as source, target.open('xb') as output:
            copied = 0
            while chunk := source.read(1024 * 1024):
                copied += len(chunk)
                if copied > entry.file_size or copied > MAX_FILE_BYTES:
                    raise ValueError('Entry exceeded declared size')
                output.write(chunk)
            if copied != entry.file_size:
                raise ValueError('Entry length mismatch')


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--extract', action='store_true')
    args = parser.parse_args()
    paths = sorted(p for p in INCOMING.rglob('*')
                   if p.is_file() and '.working' not in p.relative_to(INCOMING).parts)
    records = []
    working = None
    if args.extract:
        (INCOMING / '.working').mkdir(parents=True, exist_ok=True)
        working = Path(tempfile.mkdtemp(prefix='intake-', dir=INCOMING / '.working'))
    for index, path in enumerate(paths):
        extension = path.suffix.lower()
        record = {'path': path.relative_to(ROOT).as_posix(), 'bytes': path.stat().st_size,
                  'sha256': sha256(path), 'format': extension,
                  'downloadEvidence': download_evidence(path),
                  'localModifiedAt': datetime.fromtimestamp(path.stat().st_mtime, timezone.utc).isoformat()}
        if extension == '.zip':
            with zipfile.ZipFile(path) as archive:
                entries = validate_archive(archive)
                record['entries'] = []
                for entry in entries:
                    ext = PurePosixPath(entry.filename).suffix.lower()
                    with archive.open(entry) as stream:
                        details = metadata(stream, ext)
                    record['entries'].append({'path': entry.filename, 'bytes': entry.file_size,
                                              'format': ext, **details})
                record['geometryFiles'] = [e.filename for e in entries
                                           if PurePosixPath(e.filename).suffix.lower() in GEOMETRY]
                record['licenseFiles'] = [e.filename for e in entries
                                          if any(term in e.filename.lower()
                                                 for term in ('license', 'licence', 'readme', 'copyright'))]
                if working:
                    destination = working / f'{index:02d}-{path.stem}'
                    extract_files(archive, entries, destination)
                    record['extractedTo'] = destination.relative_to(ROOT).as_posix()
        else:
            with path.open('rb') as stream:
                record.update(metadata(stream, extension))
        records.append(record)
    manifest = {'schemaVersion': 1, 'inspectedAt': datetime.now(timezone.utc).isoformat(),
                'geometryPresent': any(p.suffix.lower() in GEOMETRY for p in paths)
                or any(r.get('geometryFiles') for r in records),
                'limits': {'entriesPerArchive': MAX_FILES, 'bytesPerEntry': MAX_FILE_BYTES,
                           'uncompressedBytesPerArchive': MAX_TOTAL_BYTES}, 'files': records}
    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    OUTPUT.write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    print(f'Inspected {len(records)} originals; geometry present: {manifest["geometryPresent"]}')
    print(f'Manifest: {OUTPUT.relative_to(ROOT)}')
    if working:
        print(f'Extracted under: {working.relative_to(ROOT)}')


if __name__ == '__main__':
    main()
