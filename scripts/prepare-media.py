"""Generate web delivery copies; originals remain untouched.
Usage: python scripts/prepare-media.py SOURCE_DIRECTORY
Requires Pillow 12.3 and imageio-ffmpeg 0.8.2 (authoring only).
"""
import hashlib
import json
import subprocess
import sys
from pathlib import Path
from PIL import Image, ImageOps
import imageio_ffmpeg

source = Path(sys.argv[1])
Path('artifacts/media').mkdir(parents=True, exist_ok=True)
output = Path('public/images/content')
output.mkdir(parents=True, exist_ok=True)
mapping = [('INFRAESTRUTURA', 'facility', 3), ('PROGRAMAS', 'service', 5),
           ('LIDERANÇA', 'team', 1), ('TECNOLOGIA', 'technology', 1)]
manifest = []
for prefix, stem, count in mapping:
    originals = sorted(source.glob(prefix + '*.jpg'))
    if len(originals) != count:
        raise ValueError(f'{prefix}: expected {count} files')
    for index, original in enumerate(originals, 1):
        name = f'{stem}-{index}' if count > 1 else stem
        with Image.open(original) as im:
            im = ImageOps.exif_transpose(im).convert('RGB')
            for width in [640, 1280]:
                copy = im.copy()
                copy.thumbnail((width, width * 2), Image.Resampling.LANCZOS)
                copy.save(output / f'{name}-{width}.webp', quality=85, method=6)
        manifest.append({'source': original.name, 'sha256': hashlib.sha256(original.read_bytes()).hexdigest(), 'asset': name})

video = source / 'hero-section.mp4'
ffmpeg = imageio_ffmpeg.get_ffmpeg_exe()
Path('public/video').mkdir(exist_ok=True)
subprocess.run([ffmpeg, '-hide_banner', '-loglevel', 'error', '-y', '-i', str(video),
                '-vf', 'scale=1280:-2', '-c:v', 'libx264', '-preset', 'slow', '-crf', '25',
                '-an', '-movflags', '+faststart', '-map_metadata', '-1', 'public/video/hero.mp4'], check=True)
subprocess.run([ffmpeg, '-hide_banner', '-loglevel', 'error', '-y', '-ss', '0', '-i', str(video),
                '-frames:v', '1', '-vf', 'scale=1600:-2', 'artifacts/media/poster.png'], check=True)
with Image.open('artifacts/media/poster.png') as im:
    im.save(output / 'hero-poster.webp', quality=86, method=6)
manifest.append({'source': video.name, 'sha256': hashlib.sha256(video.read_bytes()).hexdigest(), 'asset': 'hero.mp4'})
Path('docs/evidence/media').mkdir(parents=True, exist_ok=True)
Path('docs/evidence/media/sources.json').write_text(json.dumps(manifest, ensure_ascii=False, indent=2), encoding='utf-8')
