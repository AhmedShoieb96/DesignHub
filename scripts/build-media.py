"""
Builds the optimized WebP media used by the site from the original images.

    python scripts/build-media.py

Reads scripts/media-map.json (source paths are relative to src/assets/images)
and writes to public/media:
  projects/<slug>/NN.webp      large (max 1800px)
  projects/<slug>/NN-sm.webp   thumbnail (max 720px)
  site/<name>.webp             large (max 2200px) + <name>-sm.webp
Re-running only rebuilds files that are missing.
"""
import json, os, sys
from PIL import Image, ImageOps

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, 'src', 'assets', 'images')
OUT = os.path.join(ROOT, 'public', 'media')


def save(src, dst, max_px, quality):
    if os.path.exists(dst):
        return
    os.makedirs(os.path.dirname(dst), exist_ok=True)
    im = Image.open(src)
    im.draft('RGB', (max_px, max_px))
    im = ImageOps.exif_transpose(im).convert('RGB')
    im.thumbnail((max_px, max_px), Image.LANCZOS)
    im.save(dst, 'WEBP', quality=quality, method=6)


def main():
    m = json.load(open(os.path.join(ROOT, 'scripts', 'media-map.json'), encoding='utf-8'))
    for slug, files in m['projects'].items():
        for i, rel in enumerate(files, 1):
            src = os.path.join(SRC, rel)
            base = os.path.join(OUT, 'projects', slug, f'{i:02d}')
            save(src, base + '.webp', 1800, 78)
            save(src, base + '-sm.webp', 720, 72)
        print('ok', slug, len(files))
    for name, rel in m['site'].items():
        src = os.path.join(SRC, rel)
        save(src, os.path.join(OUT, 'site', name + '.webp'), 2200, 80)
        save(src, os.path.join(OUT, 'site', name + '-sm.webp'), 800, 74)
    print('ok site', len(m['site']))


if __name__ == '__main__':
    sys.stdout.reconfigure(encoding='utf-8')
    main()
