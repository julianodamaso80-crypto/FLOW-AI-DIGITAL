#!/usr/bin/env python
"""
Gera audio via VoiSpark (MiniMax Speech).

Uso:
    python gen-audio-voispark.py <out_path.wav> <text>

Env necessarias:
    VOISPARK_API_KEY
    VOISPARK_PROJECT_ID
    VOISPARK_VARIANT_ID

Descobrir project/variant: GET /api/voices/projects (veja references/tts-providers.md).

Modelos validos: speech-2.6-hd, speech-2.6-turbo, speech-2.5-hd.
Nunca invente versoes superiores.

Preco ~$0.01/minuto gerado.
"""
import json
import os
import pathlib
import sys
import urllib.request
import urllib.error

API = "https://api.voispark.com/api/voices/generate"


def main() -> int:
    if len(sys.argv) < 3:
        print("uso: python gen-audio-voispark.py <out.wav> <text>")
        return 2

    out_path = sys.argv[1]
    text = sys.argv[2]

    key = os.environ.get("VOISPARK_API_KEY")
    proj = os.environ.get("VOISPARK_PROJECT_ID")
    variant = os.environ.get("VOISPARK_VARIANT_ID")
    if not (key and proj and variant):
        print("ERRO: defina VOISPARK_API_KEY, VOISPARK_PROJECT_ID, VOISPARK_VARIANT_ID")
        return 1

    body = json.dumps({
        "project_id": proj,
        "variant_id": variant,
        "text": text,
        "model": "speech-2.6-hd",
        "speed": 1.0,
        "emotion": "neutral",
    }).encode("utf-8")

    req = urllib.request.Request(
        API,
        data=body,
        headers={
            "Authorization": f"Bearer {key}",
            "Content-Type": "application/json",
        },
        method="POST",
    )

    try:
        with urllib.request.urlopen(req, timeout=180) as resp:
            data = json.loads(resp.read().decode("utf-8"))
    except urllib.error.HTTPError as e:
        print(f"ERRO HTTP {e.code}: {e.read().decode('utf-8', errors='ignore')[:500]}")
        return 1

    audio_url = data.get("audio_url") or data.get("url")
    if not audio_url:
        print(f"ERRO: resposta sem audio_url: {json.dumps(data)[:500]}")
        return 1

    dl = urllib.request.Request(audio_url, headers={"User-Agent": "Mozilla/5.0"})
    with urllib.request.urlopen(dl, timeout=120) as resp:
        audio = resp.read()

    pathlib.Path(out_path).parent.mkdir(parents=True, exist_ok=True)
    pathlib.Path(out_path).write_bytes(audio)
    print(f"OK -> {out_path} ({len(audio)} bytes)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
