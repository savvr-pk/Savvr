"""Draws the round bag stickers and the big stage lettering from the open-licence heading font.

    python3 -m venv .venv && .venv/bin/pip install fonttools brotli
    .venv/bin/python scripts/make-lettering.py

Run it again after renaming a bag or adding a letter. It writes:
    public/savvr/badges/<id>.svg
    src/content/glyphs.ts
"""
import json, math, re
from pathlib import Path
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen

ROOT = Path(__file__).resolve().parent.parent
FONT = instantiateVariableFont(TTFont(ROOT / "public/fonts/sofia-sans-condensed-latin.woff2"), {"wght": 1000})
GLYPHS, CMAP = FONT.getGlyphSet(), FONT.getBestCmap()
CAP = FONT["OS/2"].sCapHeight
INK = "#013900"

BAGS = [  # id, big word, what's in it, ring colour, face colour
    ("crusty", "CRUSTY", "NAAN & BREAD", "#f57a00", "#ffdc13"),
    ("flaky", "FLAKY", "CROISSANT & PASTRY", "#d79a00", "#fff0b0"),
    ("savoury", "SAVOURY", "CAFÉ SAVOURIES", "#4aa512", "#b6fe00"),
    ("sweet", "SWEET", "MITHAI & CAKE", "#d63c20", "#ffc3b3"),
    ("gooey", "GOOEY", "BROWNIE & DESSERT", "#3444c2", "#c5c1ff"),
    ("cosy", "COSY", "CHAI & BAKES", "#157aa8", "#a5e6ff"),
]


def path(ch, t=(1, 0, 0, 1, 0, 0)):
    pen = SVGPathPen(GLYPHS, ntos=lambda n: f"{n:.1f}".rstrip("0").rstrip("."))
    GLYPHS[CMAP[ord(ch)]].draw(TransformPen(pen, t))
    return pen.getCommands()


def advance(ch):
    return GLYPHS[CMAP[ord(ch)]].width


def line(text, cx, base, size, track=0.0):
    """Straight text, centred on cx. size is the cap height."""
    k = size / CAP
    width = sum(advance(c) * k + track for c in text) - track
    x, out = cx - width / 2, []
    for c in text:
        out.append(path(c, (k, 0, 0, -k, x, base)))
        x += advance(c) * k + track
    return "".join(out), width


def arc(text, cx, cy, r, size, track=1.0):
    """Text along the bottom of a circle, reading left to right."""
    k = size / CAP
    total = sum(advance(c) * k + track for c in text) - track
    a, out = math.pi / 2 + total / 2 / r, []
    for c in text:
        w = advance(c) * k
        mid = a - w / 2 / r
        x, y, rot = cx + math.cos(mid) * r, cy + math.sin(mid) * r, mid - math.pi / 2
        co, si = math.cos(rot) * k, math.sin(rot) * k
        out.append(path(c, (co, si, si, -co, x - co * advance(c) / 2, y - si * advance(c) / 2)))
        a -= (w + track) / r
    return "".join(out)


mark = (ROOT / "public/savvr/mark.svg").read_text()
body, tape = re.findall(r' d="([^"]+)"', mark)
for key, word, inside, ring, face in BAGS:
    size = 92.0
    while line(word, 200, 0, size, 1)[1] > 262:
        size -= 1
    big = line(word, 200, 212 + size / 2, size, 1)[0]
    small = line("SURPRISE BAG", 200, 212 + size / 2 + 38, 21, 1.4)[0]
    (ROOT / f"public/savvr/badges/{key}.svg").write_text(
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400"><circle cx="200" cy="200" r="200" fill="{ring}"/>'
        f'<circle cx="200" cy="184" r="156" fill="{face}"/>'
        f'<g transform="translate(161 {146 - size / 2 - 38:.1f}) scale(.39)"><path fill="{INK}" fill-rule="evenodd" d="{body}"/><path fill="#fff" d="{tape}"/></g>'
        f'<path fill="{INK}" d="{big}{small}"/><path fill="#fff" d="{arc(inside, 200, 200, 184, 23, 1.6)}"/></svg>\n')

table = {}
for ch in sorted(set("THE" + "".join(b[1] for b in BAGS))):
    pen = BoundsPen(GLYPHS)
    GLYPHS[CMAP[ord(ch)]].draw(pen)
    x0, y0, x1, y1 = pen.bounds
    k = 220 / CAP  # letters are drawn 220 units tall on the stage
    table[ch] = {"w": round((x1 - x0) * k), "h": round((y1 - y0) * k), "drop": round(-y0 * k), "d": path(ch, (1, 0, 0, -1, -x0, y1)), "box": f"0 0 {x1 - x0:g} {y1 - y0:g}"}
(ROOT / "src/content/glyphs.ts").write_text(
    "/* Written by scripts/make-lettering.py. Outlines of the letters used on the product stage. */\n\n"
    "export interface Glyph { w: number; h: number; drop: number; d: string; box: string }\n\n"
    f"export const GLYPHS: Record<string, Glyph> = {json.dumps(table, indent=2)};\n")
print(len(table), "letters,", len(BAGS), "badges")
