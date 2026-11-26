#!/usr/bin/env python
"""
Gera imagem 9:16 via Pollinations (Flux) - GRATIS, sem cadastro.

Uso:
    python gen-image-polli.py <out.png> <prompt> [seed]

Rate-limited: RODAR EM SERIE (nao em paralelo). Este script ja faz
backoff exponencial em 429.
"""
import hashlib
import pathlib
import sys
import time
import urllib.parse
import urllib.request
import urllib.error

W, H = 768, 1344  # ~9:16, Pollinations aceita ate 2048


def main() -> int:
    if len(sys.argv) < 3:
        print("uso: python gen-image-polli.py <out.png> <prompt> [seed]")
        return 2

    out_path = sys.argv[1]
    prompt = sys.argv[2]
    if len(sys.argv) > 3:
        seed = int(sys.argv[3])
    else:
        seed = int(hashlib.md5(prompt.encode("utf-8")).hexdigest()[:8], 16)

    full_prompt = (
        prompt
        + ", cinematic lighting, 9:16 vertical composition, strictly no text, no words, no letters, no typography, no UI, no icons"
    )

    url = (
        "https://image.pollinations.ai/prompt/"
        + urllib.parse.quote(full_prompt)
        + f"?width={W}&height={H}&nologo=true&seed={seed}&model=flux"
    )

    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})

    for attempt in range(6):
        try:
            with urllib.request.urlopen(req, timeout=240) as resp:
                img = resp.read()
            break
        except urllib.error.HTTPError as e:
            if e.code == 429:
                wait = 10 + attempt * 10
                print(f"429 rate limit, aguardando {wait}s (tentativa {attempt+1}/6)")
                time.sleep(wait)
                continue
            print(f"ERRO HTTP {e.code}")
            return 1
        except urllib.error.URLError as e:
            wait = 5 + attempt * 5
            print(f"URLError {e}, aguardando {wait}s")
            time.sleep(wait)
            continue
    else:
        print("ERRO: esgotou tentativas")
        return 1

    pathlib.Path(out_path).parent.mkdir(parents=True, exist_ok=True)
    pathlib.Path(out_path).write_bytes(img)
    print(f"OK -> {out_path} ({len(img)} bytes)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
