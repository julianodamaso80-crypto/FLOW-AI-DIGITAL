#!/usr/bin/env node
/**
 * Le os WAVs em public/voiceover/ e gera src/durations-data.json com
 * as duracoes reais em frames (@30fps), transicoes e playbackRate.
 *
 * Uso:
 *   node scripts/read-durations.mjs [--fps 30] [--playback 1.0] [--transitions 12,12,15,18]
 *
 * Padroes:
 *   fps = 30
 *   playbackRate = 1.0
 *   transitions = array default de 12 pra cada gap (pode customizar)
 *
 * Rodar SEMPRE apos regenerar audios.
 */
import fs from "node:fs";
import path from "node:path";

const argv = process.argv.slice(2);
function arg(name, def) {
  const i = argv.indexOf(`--${name}`);
  return i >= 0 ? argv[i + 1] : def;
}

const FPS = Number(arg("fps", 30));
const PLAYBACK = Number(arg("playback", 1.0));
const TRANS_OVERRIDE = arg("transitions", null);

const cwd = process.cwd();
const voDir = path.join(cwd, "public", "voiceover");
const outFile = path.join(cwd, "src", "durations-data.json");

if (!fs.existsSync(voDir)) {
  console.error(`ERRO: pasta nao encontrada: ${voDir}`);
  process.exit(1);
}

const files = fs
  .readdirSync(voDir)
  .filter((f) => /^scene_\d+\.(wav|mp3)$/i.test(f))
  .sort();

if (!files.length) {
  console.error(`ERRO: nenhum scene_XX.wav em ${voDir}`);
  process.exit(1);
}

function readWavDuration(file) {
  const buf = fs.readFileSync(file);
  if (buf.slice(0, 4).toString() !== "RIFF") {
    // fallback: assume mp3 ou nao-wav, estima via tamanho (grosseiro).
    // em producao prefira sempre WAV.
    return null;
  }
  // procura fmt chunk
  let offset = 12;
  let sampleRate = 0,
    byteRate = 0,
    channels = 0,
    bitsPerSample = 0,
    dataSize = 0;
  while (offset < buf.length) {
    const chunkId = buf.slice(offset, offset + 4).toString();
    const chunkSize = buf.readUInt32LE(offset + 4);
    if (chunkId === "fmt ") {
      channels = buf.readUInt16LE(offset + 10);
      sampleRate = buf.readUInt32LE(offset + 12);
      byteRate = buf.readUInt32LE(offset + 16);
      bitsPerSample = buf.readUInt16LE(offset + 22);
    } else if (chunkId === "data") {
      dataSize = chunkSize;
      break;
    }
    offset += 8 + chunkSize;
  }
  if (!byteRate && sampleRate && channels && bitsPerSample) {
    byteRate = (sampleRate * channels * bitsPerSample) / 8;
  }
  if (!byteRate || !dataSize) return null;
  return dataSize / byteRate; // seconds
}

const seconds = files.map((f) => {
  const p = path.join(voDir, f);
  const s = readWavDuration(p);
  if (s == null) {
    console.warn(`AVISO: nao li duracao de ${f}, usando 3s fallback`);
    return 3;
  }
  return s;
});

// frames por cena, ajustados por playbackRate
const perScene = seconds.map((s) => Math.round((s / PLAYBACK) * FPS));

// transicoes
let transitions;
if (TRANS_OVERRIDE) {
  transitions = TRANS_OVERRIDE.split(",").map((n) => parseInt(n.trim(), 10));
} else {
  transitions = perScene.slice(0, -1).map(() => 12);
}

const compositionDurationInFrames =
  perScene.reduce((a, b) => a + b, 0) - transitions.reduce((a, b) => a + b, 0);

const out = {
  playbackRate: PLAYBACK,
  perScene,
  transitions,
  compositionDurationInFrames,
  _source: {
    files,
    seconds,
    fps: FPS,
  },
};

fs.mkdirSync(path.dirname(outFile), { recursive: true });
fs.writeFileSync(outFile, JSON.stringify(out, null, 2));
console.log(`OK -> ${outFile}`);
console.log(`  ${perScene.length} cenas, ${seconds.reduce((a, b) => a + b, 0).toFixed(1)}s audio, ${compositionDurationInFrames} frames total (@${FPS}fps)`);
