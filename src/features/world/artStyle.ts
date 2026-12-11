// Pixel or 3D art for the Igbo world (user 12/07: "research sim and recreate it but 2d pixel style").
// Pixel pictures are made from the Blender renders by `python art/pixelize.py` into /world/igbo-px and
// /world/characters-px, same names and sizes, so every % coordinate stays valid. Pixel is the default;
// the choice is kept in localStorage `afroslang_art` and switching reloads the page.
export type ArtStyle = 'pixel' | '3d';

export const ART_KEY = 'afroslang_art';

export function getArtStyle(): ArtStyle {
  try { return localStorage.getItem(ART_KEY) === '3d' ? '3d' : 'pixel'; } catch { return 'pixel'; }
}

export function setArtStyle(style: ArtStyle) {
  localStorage.setItem(ART_KEY, style);
  window.location.reload();
}

/** The picture to show for an Igbo art path, in the chosen style. */
export function igboArt(path: string): string {
  if (getArtStyle() !== 'pixel') return path;
  return path.replace('/world/igbo/', '/world/igbo-px/').replace(/^\/world\/igbo(?=\/|$)/, '/world/igbo-px')
    .replace('/world/characters/guide_west', '/world/characters-px/guide_west');
}
