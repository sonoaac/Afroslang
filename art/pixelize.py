"""2D pixel-art version of the Igbo world (user 12/07: "research sim and recreate it but 2d pixel style").

    python art/pixelize.py            # public/world/igbo/** -> public/world/igbo-px/**, guide_west* -> characters-px

Method (research notes in notes/pixel-style.md): the Blender renders are the "high-res render" of the
render-high-then-downscale pipeline. Each picture is
  1. box-downscaled to a pixel grid (cell size per kind: scenes 4, world map 6, sprites 4),
  2. alpha snapped to hard edges (no half-transparent pixels),
  3. mapped (no dither) onto a shared palette per set of pictures shown together (k-means in OKLab: the
     village map, the people, the room's six states...; 28-40 colours each; a little extra saturation and contrast so it reads as pixel art),
  4. given a 1px outline around cut-outs (sprites, houses) in a darker shade of the colour it touches
     ("selective outline", not black),
  5. nearest-neighbour upscaled back to the original size, so every % coordinate (tap boxes, walk paths,
     speaker spots, the village layout JSON) still lines up. Saved as lossless WebP.
"""
import sys, json
from pathlib import Path
import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
SRC = ROOT / 'public' / 'world' / 'igbo'
DST = ROOT / 'public' / 'world' / 'igbo-px'
CHAR_SRC = ROOT / 'public' / 'world' / 'characters'
CHAR_DST = ROOT / 'public' / 'world' / 'characters-px'
OUTLINE = np.array([0x2b, 0x17, 0x1f]) / 255   # warm near-black for sprite outlines
SHADOW = np.array([0x3a, 0x22, 0x18]) / 255    # cast shadows of houses and trees (drawn at 35 %)


def group_of(path: Path) -> tuple[str, int]:
    """Pictures that are shown together share a palette (the room's six states never shift colour)."""
    size = Image.open(path).size
    if path.name == 'ground.webp' or path.name.startswith('place_ig-'):
        return 'map', 32
    if is_person(path, size):
        return 'people', 40
    if path.parent.name == 'backdrop':
        return 'backdrop', 32
    if path.name.startswith('ball_'):
        return 'ball', 28
    return path.parent.name + '/' + path.stem.split('_')[0], 48


def is_person(path: Path, size) -> bool:
    """Character sprites (300 x 360 renders and the lesson guides) get the people treatment."""
    return tuple(size) == (300, 360) or path.name.startswith('guide_')


def cell_for(path: Path, size) -> int:
    w, h = size
    if path.name == 'ground.webp' or path.name.startswith('place_ig-'):
        return 6                     # the village map is shown zoomed out: bigger cells
    if w >= 1100:
        return 5                     # 1200 x 525 lesson backdrops
    if is_person(path, size):
        return 3                     # people: a finer grid so faces keep eyes and a mouth
    return 4                         # 960-wide scenes


# ── colour maths (OKLab) ────────────────────────────────────────────────────
def srgb_to_lin(c):
    return np.where(c <= 0.04045, c / 12.92, ((c + 0.055) / 1.055) ** 2.4)


def lin_to_srgb(c):
    c = np.clip(c, 0, 1)
    return np.where(c <= 0.0031308, c * 12.92, 1.055 * c ** (1 / 2.4) - 0.055)


def to_oklab(rgb):                      # rgb 0..1 sRGB, (..., 3)
    l = srgb_to_lin(rgb)
    lms = l @ np.array([[0.4122214708, 0.2119034982, 0.0883024619],
                        [0.5363325363, 0.6806995451, 0.2817188376],
                        [0.0514459929, 0.1073969566, 0.6299787005]])
    lms = np.cbrt(lms)
    return lms @ np.array([[0.2104542553, 1.9779984951, 0.0259040371],
                           [0.7936177850, -2.4285922050, 0.7827717662],
                           [-0.0040720468, 0.4505937099, -0.8086757660]])


def from_oklab(lab):
    lms = lab @ np.linalg.inv(np.array([[0.2104542553, 1.9779984951, 0.0259040371],
                                        [0.7936177850, -2.4285922050, 0.7827717662],
                                        [-0.0040720468, 0.4505937099, -0.8086757660]]))
    lms = lms ** 3
    l = lms @ np.linalg.inv(np.array([[0.4122214708, 0.2119034982, 0.0883024619],
                                      [0.5363325363, 0.6806995451, 0.2817188376],
                                      [0.0514459929, 0.1073969566, 0.6299787005]]))
    return lin_to_srgb(l)


def kmeans(x, k, iters=25, seed=7):
    rng = np.random.default_rng(seed)
    c = x[rng.choice(len(x), 1)]
    for _ in range(k - 1):                                   # k-means++ start
        d = ((x[:, None] - c[None]) ** 2).sum(-1).min(1)
        c = np.vstack([c, x[rng.choice(len(x), 1, p=d / d.sum())]])
    for _ in range(iters):
        lab = ((x[:, None] - c[None]) ** 2).sum(-1).argmin(1)
        for j in range(k):
            m = lab == j
            if m.any():
                c[j] = x[m].mean(0)
    return c


def nearest(lab_px, pal):
    out = np.empty(len(lab_px), dtype=np.int32)
    for i in range(0, len(lab_px), 65536):
        out[i:i + 65536] = ((lab_px[i:i + 65536, None] - pal[None]) ** 2).sum(-1).argmin(1)
    return out


# ── per picture ─────────────────────────────────────────────────────────────
def downscale(img: Image.Image, cell: int, salient=False):
    w, h = img.size
    gw, gh = max(1, round(w / cell)), max(1, round(h / cell))
    a = np.asarray(img.convert('RGBA')).astype(np.float64) / 255
    alpha = a[..., 3:4]
    prem = Image.fromarray((np.concatenate([a[..., :3] * alpha, alpha], -1) * 255).astype(np.uint8), 'RGBA')
    small = np.asarray(prem.resize((gw, gh), Image.BOX)).astype(np.float64) / 255
    sa = small[..., 3]
    rgb = np.where(sa[..., None] > 1e-3, small[..., :3] / np.maximum(sa[..., None], 1e-3), 0)
    if salient:
        # people: a cell whose pixels differ a lot keeps its most different pixel (eyes, mouth, belt)
        # instead of the average, which would melt a 2-pixel eye into the skin
        big = np.asarray(img.convert('RGBA').resize((gw * cell, gh * cell), Image.NEAREST)).astype(np.float64) / 255
        blocks = big[..., :3].reshape(gh, cell, gw, cell, 3).transpose(0, 2, 1, 3, 4).reshape(gh, gw, cell * cell, 3)
        ba = big[..., 3].reshape(gh, cell, gw, cell).transpose(0, 2, 1, 3).reshape(gh, gw, cell * cell)
        lab = to_oklab(blocks)
        mean = to_oklab(np.clip(rgb, 0, 1))[:, :, None]
        dist = np.where(ba > 0.5, np.sqrt(((lab - mean) ** 2).sum(-1)), 0)
        far = dist.argmax(-1)
        pick = np.take_along_axis(blocks, far[..., None, None], 2)[:, :, 0]
        use = (dist.max(-1) > 0.22) & (sa > 0.5)
        rgb = np.where(use[..., None], pick, rgb)
    return np.clip(rgb, 0, 1), sa


def despeckle(idx, alpha, passes=2):
    """A cell that matches none of its 4 neighbours takes the commonest neighbour colour (no lone pixels)."""
    idx = idx.copy()
    for _ in range(passes):
        nb = np.stack([np.roll(np.roll(idx, dy, 0), dx, 1) for dy, dx in ((-1, 0), (1, 0), (0, -1), (0, 1))])
        lone = (nb != idx).all(0) & alpha
        if not lone.any():
            break
        ys, xs = np.nonzero(lone)
        for y, x in zip(ys, xs):
            v, c = np.unique(nb[:, y, x], return_counts=True)
            idx[y, x] = v[c.argmax()]
    return idx


def pixelize(path: Path, out: Path, pal_lab, pal_rgb):
    img = Image.open(path)
    has_alpha = img.mode == 'RGBA' and np.asarray(img)[..., 3].min() < 250
    cell = cell_for(path, img.size)
    rgb, sa = downscale(img, cell, salient=is_person(path, img.size))
    gh, gw = sa.shape
    idx = nearest(to_oklab(rgb.reshape(-1, 3)), pal_lab).reshape(gh, gw)
    person = is_person(path, img.size)
    alpha = (sa > 0.5) if has_alpha else np.ones_like(sa, bool)
    shade = np.ones_like(sa)
    if has_alpha and not person:
        # houses / village pieces: their Blender shadow is half see-through; keep it as one flat
        # 45 % step instead of solid black, and no outline (they sit on another picture)
        alpha = sa > 0.15
        lum = rgb @ np.array([0.2126, 0.7152, 0.0722])
        shadow = (sa < 0.7) | ((sa < 0.98) & (lum < 0.12))   # the shadow catcher's dark, half-clear pixels
        solid = alpha & ~shadow                               # dark specks on the rim of a piece go too
        open_n = sum(~np.roll(np.roll(solid, dy, 0), dx, 1) for dy, dx in ((-1, 0), (1, 0), (0, -1), (0, 1)))
        shadow |= solid & (lum < 0.18) & (open_n >= 2)
        shade = np.where(shadow, 0.35, 1.0)
    if has_alpha:                                         # drop specks of 0-1 opaque neighbours
        n = sum(np.roll(np.roll(alpha, dy, 0), dx, 1) for dy, dx in ((-1, 0), (1, 0), (0, -1), (0, 1)))
        alpha &= n >= 2
    idx = despeckle(idx, alpha)
    px = pal_rgb[idx]
    if has_alpha:
        # selective outline: transparent cells next to an opaque one take a darker shade of that colour
        ring = np.zeros_like(alpha)
        for dy, dx in ((-1, 0), (1, 0), (0, -1), (0, 1)):
            ring |= np.roll(np.roll(alpha, dy, 0), dx, 1) & ~alpha
        alpha = alpha | ring
    else:
        ring = np.zeros_like(alpha)
    rgba = np.concatenate([px, (alpha * shade)[..., None].astype(float)], -1)
    rgba[..., :3] = np.where(ring[..., None], OUTLINE, rgba[..., :3]) if has_alpha and person else rgba[..., :3]
    if has_alpha and not person:                          # the see-through shadow step is one flat warm dark
        rgba[..., :3] = np.where((shade < 1)[..., None], SHADOW, rgba[..., :3])
    small = Image.fromarray((rgba * 255).round().astype(np.uint8), 'RGBA')
    big = small.resize((gw * cell, gh * cell), Image.NEAREST).resize(img.size, Image.NEAREST)
    if not has_alpha:
        big = big.convert('RGB')
    out.parent.mkdir(parents=True, exist_ok=True)
    big.save(out, 'WEBP', lossless=True, method=6)
    return cell, (gw, gh)


def main():
    pics = sorted(p for p in SRC.rglob('*.webp'))
    pics += sorted(CHAR_SRC.glob('guide_west*.webp'))
    only = sys.argv[1] if len(sys.argv) > 1 else ''          # optional: only pictures whose path contains this
    if only:
        pics = [p for p in pics if only in p.as_posix()]
    groups = {}
    for p in pics:
        groups.setdefault(group_of(p), []).append(p)
    pal_of = {}
    for (g, k), members in groups.items():
        samples = []
        for p in members:
            im = Image.open(p)
            rgb, sa = downscale(im, cell_for(p, im.size))
            keep = rgb[sa > 0.5]
            if len(keep):
                samples.append(keep[np.random.default_rng(1).choice(len(keep), min(len(keep), 6000), replace=False)])
        pal = kmeans(to_oklab(np.vstack(samples)), k)
        pal[:, 1:] *= 1.15                                   # a little more colour
        pal[:, 0] = 0.5 + (pal[:, 0] - 0.5) * 1.06           # and contrast
        rgbp = np.clip(from_oklab(pal), 0, 1)
        for p in members:
            pal_of[p] = (to_oklab(rgbp), rgbp)
    for p in pics:
        out = (CHAR_DST / p.name) if p.parent == CHAR_SRC else DST / p.relative_to(SRC)
        cell, grid = pixelize(p, out, *pal_of[p])
        print(f'{out.relative_to(ROOT)}  cell {cell}  grid {grid[0]}x{grid[1]}  {out.stat().st_size // 1024} KB')
    for j in SRC.rglob('*.json'):                            # room hotspots etc. stay valid as they are
        o = DST / j.relative_to(SRC); o.parent.mkdir(parents=True, exist_ok=True); o.write_bytes(j.read_bytes())


if __name__ == '__main__':
    main()
