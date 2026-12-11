"""Hand-drawn pixel sprites for the village encounters (12/07, game layer: notes/game-design.md).

    python art/pixel_items.py     # -> public/world/igbo-px/items/<name>.png (16 x 16 cells, saved x4 = 64 px)

Each sprite is a grid of letters; '.' is clear. Same warm palette family as art/pixelize.py, 1 px dark outline.
"""
from pathlib import Path
from PIL import Image

OUT = Path(__file__).resolve().parents[1] / 'public' / 'world' / 'igbo-px' / 'items'
PAL = {
    'o': (43, 23, 31),      # outline (same as the people sprites)
    'w': (246, 240, 226),   # white
    'g': (200, 196, 186),   # light grey
    'G': (140, 132, 124),   # grey
    'b': (122, 74, 44),     # brown
    'B': (84, 48, 30),      # dark brown
    't': (196, 132, 80),    # tan
    'T': (226, 172, 112),   # light tan
    'r': (196, 48, 40),     # red
    'y': (244, 186, 64),    # yellow
    'k': (150, 82, 44),     # clay
    'K': (186, 108, 60),    # light clay
    'u': (88, 150, 210),    # water blue
    'U': (150, 200, 236),   # light water
    'p': (232, 150, 150),   # pink
    'n': (20, 14, 16),      # eye
}

SPRITES = {
    'ewu': [  # goat
        '................',
        '..oo............',
        '.oGo..oo........',
        '.oGGooggo.......',
        '..oggggngo......',
        '...ogggggo......',
        '...ogggo.oooooo.',
        '..oogggooggggggo',
        '..oggggggggggggo',
        '..ogggggggggggo.',
        '...oggggggggggo.',
        '...oogooooogoo..',
        '....ogo...ogo...',
        '....oGo...oGo...',
        '....ooo...ooo...',
        '................',
    ],
    'okuko': [  # chicken
        '................',
        '.....orro.......',
        '....orrro.......',
        '....owwwwo......',
        '...owwnwwo......',
        '..oyywwwwo......',
        '...oorwwwwo..oo.',
        '.....owwwwwoorro',
        '.....owwwwwwwwro',
        '....owwwwwgwwwo.',
        '....owwwwggwwwo.',
        '.....owwwwwwwo..',
        '......ooooooo...',
        '.......oy.oy....',
        '......oyy.yyo...',
        '................',
    ],
    'ji': [  # yam tuber
        '................',
        '.......oo.......',
        '......obbo......',
        '.....obttbo.....',
        '....obttttbo....',
        '....obtTttbo....',
        '...obttTtttbo...',
        '...obttttttbo...',
        '...obtttTttbo...',
        '...obttttttbo...',
        '....obtttttbo...',
        '....obttttbo....',
        '.....obbbbo.....',
        '......oBBo......',
        '.......oo.......',
        '................',
    ],
    'ite': [  # clay water pot
        '................',
        '.....oooooo.....',
        '....ouUUUuuo....',
        '....oKkkkkKo....',
        '.....okkkko.....',
        '....okKKkkko....',
        '...okKKkkkkko...',
        '..okKKkkkkkkko..',
        '..okKkkkkkkkko..',
        '..okkkkkkkkkko..',
        '..okkkkkkkkkko..',
        '...okkkkkkkko...',
        '....okkkkkko....',
        '.....oooooo.....',
        '................',
        '................',
    ],
    'nkita': [  # dog
        '................',
        '................',
        '.oo.............',
        'obbo.oo.........',
        'obtoobbo........',
        '.ottttbo........',
        '.otntttboooooo..',
        'ooTtttttttttttoo',
        'onTtTttttttttto.',
        '.ooTotttttttto..',
        '...ottttttttto..',
        '...ottoooootto..',
        '...oto.....oto..',
        '...oBo.....oBo..',
        '...ooo.....ooo..',
        '................',
    ],
    'akpati': [  # the wooden chest (closed)
        '................',
        '................',
        '................',
        '..oooooooooooo..',
        '.obbbbbbbbbbbbo.',
        '.obtttttttttbbo.',
        '.oBBBBByyBBBBBo.',
        '.ooooooyyoooooo.',
        '.obbbbbyybbbbbo.',
        '.obttttoottttbo.',
        '.obttttttttttbo.',
        '.obbbbbbbbbbbbo.',
        '.oBBBBBBBBBBBBo.',
        '..oooooooooooo..',
        '................',
        '................',
    ],
    'akpati_open': [  # open, with treasure
        '..oooooooooooo..',
        '.obbbbbbbbbbbbo.',
        '.obtttttttttbbo.',
        '.oBBBBBBBBBBBBo.',
        '..oooooooooooo..',
        '...oyyywyyyywo..',
        '..oyywyyyyyyyyo.',
        '.ooooooyyoooooo.',
        '.obbbbbyybbbbbo.',
        '.obttttoottttbo.',
        '.obttttttttttbo.',
        '.obbbbbbbbbbbbo.',
        '.oBBBBBBBBBBBBo.',
        '..oooooooooooo..',
        '................',
        '................',
    ],
}


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    for name, rows in SPRITES.items():
        assert all(len(r) == 16 for r in rows) and len(rows) == 16, name
        im = Image.new('RGBA', (16, 16), (0, 0, 0, 0))
        for y, row in enumerate(rows):
            for x, c in enumerate(row):
                if c != '.':
                    im.putpixel((x, y), PAL[c] + (255,))
        im.resize((64, 64), Image.NEAREST).save(OUT / f'{name}.png')
        print('item', name)


if __name__ == '__main__':
    main()
