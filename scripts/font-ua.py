#!/usr/bin/env python3
"""Sofia Sans Condensed (OFL 1.1, no Reserved Font Name) ships Bulgarian lowercase forms by default
(д like g, в like β, т like m); the standard Ukrainian/Russian shapes exist only behind `locl` for RUS,
which a browser applies only for lang="ru". This script makes a copy of the Cyrillic subset whose cmap
points straight at those standard glyphs, so the page keeps lang="uk" and still renders standard forms.

Run once after updating @fontsource-variable/sofia-sans-condensed (needs fonttools + brotli):
  python scripts/font-ua.py
Output: src/assets/fonts/sofia-sans-condensed-cyrillic-ua.woff2 (variable wght axis kept).
"""
from pathlib import Path
from fontTools.ttLib import TTFont

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "node_modules/@fontsource-variable/sofia-sans-condensed/files/sofia-sans-condensed-cyrillic-wght-normal.woff2"
OUT = ROOT / "src/assets/fonts/sofia-sans-condensed-cyrillic-ua.woff2"

font = TTFont(SRC)
glyphs = set(font.getGlyphOrder())
changed = 0
for table in font["cmap"].tables:
    if not table.isUnicode():
        continue
    for code, name in list(table.cmap.items()):
        alt = f"{name}.loclRUS"
        if alt in glyphs:
            table.cmap[code] = alt
            changed += 1
font.flavor = "woff2"
OUT.parent.mkdir(parents=True, exist_ok=True)
font.save(OUT)
print(f"remapped {changed} cmap entries -> {OUT.relative_to(ROOT)}")
