"""Measure saved real WebGL review frames; requires Pillow, no image synthesis."""
from pathlib import Path
import json
from PIL import Image, ImageChops

ROOT = Path(__file__).resolve().parents[1]
DIRECTORY = ROOT / 'docs/new-guitar-assets/screenshots'
idle = Image.open(DIRECTORY / 'new-acoustic-close-idle.jpg').convert('RGB')
onset = Image.open(DIRECTORY / 'new-acoustic-fretted-onset.jpg').convert('RGB')
rise = Image.open(DIRECTORY / 'new-acoustic-rising-note.jpg').convert('RGB')
assert idle.size == onset.size == rise.size
region = (14, 145, 1054, 900)


def changed(a, b, box):
    diff = ImageChops.difference(a.crop(box), b.crop(box))
    return sum(max(pixel) > 24 for pixel in diff.get_flattened_data())


def glyph_center(image):
    crop = image.crop(region)
    points = [(x, y) for y in range(crop.height) for x in range(crop.width)
              if (lambda rgb: rgb[0] > 70 and rgb[2] > rgb[0] * 1.1
                  and rgb[2] > rgb[1] * 1.25)(crop.getpixel((x, y)))]
    assert points, 'No visible violet note pixels'
    return {'pixels': len(points), 'meanBlue': sum(crop.getpixel(p)[2] for p in points) / len(points), 'x': region[0] + sum(x for x, _ in points) / len(points),
            'y': region[1] + sum(y for _, y in points) / len(points)}


start = glyph_center(onset)
end = glyph_center(rise)
result = {'viewport': idle.size, 'stageRegion': region,
          'idleToOnsetChangedPixels': changed(idle, onset, region),
          'stringRegion': [100, 450, 800, 535],
          'stringRegionChangedPixels': changed(idle, onset, (100, 450, 800, 535)),
          'onsetGlyph': start, 'riseGlyph': end,
          'upwardPixels': start['y'] - end['y'],
          'notes': 'JPEG RGB delta >24; stage-only comparison excludes the control panel. A visible rise and fading glyph are measured, not native performance.'}
assert result['idleToOnsetChangedPixels'] > 100
assert result['stringRegionChangedPixels'] > 50
assert result['upwardPixels'] > 15
assert end['pixels'] < start['pixels'], 'Later glyph should fade'
assert end['meanBlue'] < start['meanBlue'], 'Later glyph should be dimmer'
(ROOT / 'docs/new-guitar-assets/frame-verification.json').write_text(json.dumps(result, indent=2) + '\n', encoding='utf-8')
print(json.dumps(result, indent=2))
