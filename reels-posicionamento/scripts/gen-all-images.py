#!/usr/bin/env python
"""Gera os 7 backdrops cinematográficos do reel via Pollinations (grátis).

Mood unificado: escritório editorial, luz âmbar/terracota, paleta FlowAI
(marrom espresso + areia + terracota), sem texto, sem UI.
"""
import os
import subprocess
import sys
import pathlib

MOOD = (
    "editorial cinematic photography, warm amber lighting, "
    "terracotta and cream color palette, deep espresso brown tones, "
    "shallow depth of field, film grain, moody atmosphere"
)

SCENES = [
    ("bg_01.png", f"modern editorial open office at dusk, rows of glowing desk lamps, long exposure light trails on brown walls, {MOOD}"),
    ("bg_02.png", f"abstract flowing copper data streams through warm brown fiber optics, macro detail, {MOOD}"),
    ("bg_03.png", f"single unique vintage brass key centered on burnt sienna velvet fabric, editorial still life, {MOOD}"),
    ("bg_04.png", f"architectural blueprint unrolled on warm walnut wooden desk, precision drafting tools, overhead view, {MOOD}"),
    ("bg_05.png", f"dawn sunlight breaking through tall windows into dark editorial interior room, golden god rays, terracotta accent wall, {MOOD}"),
    ("bg_06.png", f"split scene composition: dark sleeping night city on left, warm sunrise city on right, seamless blend, {MOOD}"),
    ("bg_08.png", f"soft warm hand gesture of open invitation reaching forward, blurred cream background, terracotta highlight, {MOOD}"),
]

ROOT = pathlib.Path(__file__).resolve().parents[1]
OUT_DIR = ROOT / "public" / "images"
OUT_DIR.mkdir(parents=True, exist_ok=True)

script = str(ROOT / "scripts" / "gen-image-polli.py")

for name, prompt in SCENES:
    out = str(OUT_DIR / name)
    if pathlib.Path(out).exists() and pathlib.Path(out).stat().st_size > 10000:
        print(f"SKIP {name} (já existe)")
        continue
    print(f"GEN  {name}")
    r = subprocess.run([sys.executable, script, out, prompt])
    if r.returncode != 0:
        print(f"FALHA em {name}")
        sys.exit(1)

print("OK — todas as imagens geradas.")
