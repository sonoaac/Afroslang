"""Player character layers -> pixel art (same method as the village: art/pixelize.py).

    python art/avatar_px.py [filter]     # art/avatar_raw/**.png -> public/world/avatar/**.webp (+ kit.json)

Each 300 x 360 Blender layer (art/blender/avatar_kit.py) becomes a 100 x 120 pixel sprite (3 px cells, like the
villagers): salient downscale (eyes and mouths survive), hard alpha, its own small OKLab palette, lone specks
removed, and a 1 px warm near-black outline around the layer. The app stacks the layers with
`image-rendering: pixelated`, so they line up cell for cell.
"""
import sys, json, shutil
from pathlib import Path
import numpy as np
from PIL import Image

sys.path.insert(0, str(Path(__file__).resolve().parent))
from pixelize import downscale, to_oklab, from_oklab, kmeans, nearest, despeckle, OUTLINE  # noqa: E402

ROOT = Path(__file__).resolve().parents[1]
SRC = ROOT / 'art' / 'avatar_raw'
DST = ROOT / 'public' / 'world' / 'avatar'
CELL = 3


def convert(src: Path, out: Path, colours: int):
    img = Image.open(src).convert('RGBA')
    rgb, sa = downscale(img, CELL, salient=True)
    alpha = sa > 0.5
    n = sum(np.roll(np.roll(alpha, dy, 0), dx, 1) for dy, dx in ((-1, 0), (1, 0), (0, -1), (0, 1)))
    alpha &= n >= 2
    if not alpha.any():
        print('empty', src); return
    keep = rgb[alpha]
    k = min(colours, max(2, len(np.unique((keep * 255).round().astype(np.uint8), axis=0))))
    pal = kmeans(to_oklab(keep[np.random.default_rng(1).choice(len(keep), min(len(keep), 5000), replace=False)]), k)
    pal[:, 1:] *= 1.1                                         # a little more colour, like the village
    pal_rgb = np.clip(from_oklab(pal), 0, 1)
    gh, gw = sa.shape
    idx = nearest(to_oklab(rgb.reshape(-1, 3)), to_oklab(pal_rgb)).reshape(gh, gw)
    idx = despeckle(idx, alpha)
    px = pal_rgb[idx]
    ring = np.zeros_like(alpha)
    for dy, dx in ((-1, 0), (1, 0), (0, -1), (0, 1)):
        ring |= np.roll(np.roll(alpha, dy, 0), dx, 1) & ~alpha
    a = alpha | ring
    px = np.where(ring[..., None], OUTLINE, px)
    rgba = np.concatenate([px, a[..., None].astype(float)], -1)
    out.parent.mkdir(parents=True, exist_ok=True)
    Image.fromarray((rgba * 255).round().astype(np.uint8), 'RGBA').save(out, 'WEBP', lossless=True, method=6)


def main():
    flt = sys.argv[1] if len(sys.argv) > 1 else None
    pngs = sorted(SRC.rglob('*.png'))
    for p in pngs:
        rel = p.relative_to(SRC)
        if flt and flt not in str(rel).replace('\\', '/'):
            continue
        convert(p, DST / rel.with_suffix('.webp'), 20 if rel.parts[0] == 'body' else 16)
    if (SRC / 'kit.json').exists():
        shutil.copy(SRC / 'kit.json', DST / 'kit.json')
    total = sum(f.stat().st_size for f in DST.rglob('*.webp'))
    print(f'{len(list(DST.rglob("*.webp")))} sprites, {total // 1024} KB in {DST.relative_to(ROOT)}')


if __name__ == '__main__':
    main()
