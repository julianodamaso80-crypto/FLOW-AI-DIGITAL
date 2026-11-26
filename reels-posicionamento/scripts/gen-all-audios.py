#!/usr/bin/env python
"""Gera as 8 narrações do reel de posicionamento FlowAI via VoiSpark."""
import os
import subprocess
import sys
import pathlib

SCENES = [
    ("scene_01.wav", "A FlowAI tem doze squads com cento e vinte e nove agentes trabalhando vinte e quatro horas por dia pela sua empresa."),
    ("scene_02.wav", "Sem achismo. Só dados reais fluindo entre os agentes em tempo real."),
    ("scene_03.wav", "Cada negócio é único. Os agentes analisam o contexto da sua empresa individualmente, não template genérico."),
    ("scene_04.wav", "Tráfego, SEO, CRM, atendimento, vendas. Tudo conectado num plano de ação feito sob medida pro seu negócio."),
    ("scene_05.wav", "Chega de decidir no escuro. Você vê o que funciona antes de investir. Previsibilidade de verdade."),
    ("scene_06.wav", "Enquanto agência tradicional trabalha oito horas no achismo, o ecossistema FlowAI não para."),
    ("scene_07.wav", "Cento e vinte e nove agentes. Um ecossistema."),
    ("scene_08.wav", "Clica no botão abaixo e receba uma análise gratuita e personalizada da sua empresa."),
]

ROOT = pathlib.Path(__file__).resolve().parents[1]
OUT_DIR = ROOT / "public" / "voiceover"
OUT_DIR.mkdir(parents=True, exist_ok=True)

# carrega .env
env_path = ROOT / ".env"
if env_path.exists():
    for line in env_path.read_text(encoding="utf-8").splitlines():
        line = line.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        k, v = line.split("=", 1)
        os.environ.setdefault(k.strip(), v.strip())

script = str(ROOT / "scripts" / "gen-audio-voispark.py")

for name, text in SCENES:
    out = str(OUT_DIR / name)
    if pathlib.Path(out).exists() and pathlib.Path(out).stat().st_size > 1000:
        print(f"SKIP {name} (já existe)")
        continue
    print(f"GEN  {name}: {text[:60]}...")
    r = subprocess.run([sys.executable, script, out, text], env=os.environ)
    if r.returncode != 0:
        print(f"FALHA em {name}")
        sys.exit(1)

print("OK — todas as narrações geradas.")
