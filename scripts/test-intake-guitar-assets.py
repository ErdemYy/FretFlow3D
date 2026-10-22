"""Security regression checks for third-party archive intake (standard library)."""
import importlib.util
import io
from pathlib import Path
import stat
import tempfile
import unittest
import zipfile

spec = importlib.util.spec_from_file_location('intake', Path(__file__).with_name('intake-guitar-assets.py'))
intake = importlib.util.module_from_spec(spec)
spec.loader.exec_module(intake)


class IntakeTests(unittest.TestCase):
    def archive(self, names):
        data = io.BytesIO()
        with zipfile.ZipFile(data, 'w') as archive:
            for name in names:
                archive.writestr(name, b'example')
        data.seek(0)
        return zipfile.ZipFile(data)

    def test_unsafe_paths(self):
        for name in ['../escape.png', '/absolute.png', 'C:/absolute.png',
                     'safe/../../escape.png', 'safe\\escape.png',
                     'safe/image.png:stream', 'NUL.png', 'safe./image.png',
                     '//server/share.png', 'safe/./image.png']:
            with self.subTest(name=name), self.archive([name]) as archive:
                # ZipInfo normalizes backslashes on Windows; exercise the raw
                # validator too, independently of host-specific normalization.
                archive.infolist()[0].filename = name
                with self.assertRaises(ValueError):
                    intake.validate_archive(archive)

    def test_duplicate_case_and_file_directory_collision(self):
        for names in [['a.png', 'A.png'], ['folder', 'folder/image.png']]:
            with self.subTest(names=names), self.archive(names) as archive:
                with self.assertRaises(ValueError):
                    intake.validate_archive(archive)

    def test_symlink(self):
        data = io.BytesIO()
        info = zipfile.ZipInfo('link')
        info.create_system = 3
        info.external_attr = (stat.S_IFLNK | 0o777) << 16
        with zipfile.ZipFile(data, 'w') as archive:
            archive.writestr(info, '../outside')
        data.seek(0)
        with zipfile.ZipFile(data) as archive, self.assertRaises(ValueError):
            intake.validate_archive(archive)

    def test_size_limit(self):
        with self.archive(['image.png']) as archive:
            archive.infolist()[0].file_size = intake.MAX_FILE_BYTES + 1
            with self.assertRaises(ValueError):
                intake.validate_archive(archive)

    def test_extraction_and_no_overwrite(self):
        with tempfile.TemporaryDirectory() as temp, self.archive(['1k/wood.png']) as archive:
            entries = intake.validate_archive(archive)
            destination = Path(temp)
            intake.extract_files(archive, entries, destination)
            self.assertEqual((destination / '1k/wood.png').read_bytes(), b'example')
            with self.assertRaises(FileExistsError):
                intake.extract_files(archive, entries, destination)


if __name__ == '__main__':
    unittest.main()
