import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");

const envText = fs.readFileSync(path.join(root, ".env"), "utf8");
const API_KEY = envText.split("\n").find((l) => l.startsWith("VOISPARK_API_KEY=")).split("=")[1].trim();

const VOICE_ID = "Portuguese_ThoughtfulMan";
const MODEL = "speech-2.6-hd";

const SCENES = [
  { n: "01", text: "A FlowAI tem doze squads com cento e vinte e nove agentes trabalhando vinte e quatro horas por dia pela sua empresa." },
  { n: "02", text: "Sem achismo. Só dados reais fluindo entre os agentes em tempo real." },
  { n: "03", text: "Cada negócio é único. Os agentes analisam o contexto da sua empresa individualmente, não template genérico." },
  { n: "04", text: "Tráfego, SEO, CRM, atendimento, vendas. Tudo conectado num plano de ação feito sob medida pro seu negócio." },
  { n: "05", text: "Para ter previsibilidade, você precisa rastrear cada clique até a venda. A IA cuida disso sozinha, unificando tudo num só lugar." },
  { n: "06", text: "Chega de decidir no escuro. Você vê o que funciona antes de investir. Previsibilidade de verdade." },
  { n: "07", text: "Nossa jornada é simples. Do diagnóstico gratuito até sua operação rodando vinte e quatro horas por dia com cento e vinte e nove agentes." },
  { n: "08", text: "Cento e vinte e nove agentes. Um ecossistema." },
  { n: "09", text: "Clica no botão abaixo e receba uma análise gratuita e personalizada da sua empresa." },
];

const outDir = path.join(root, "public/voiceover");
fs.mkdirSync(outDir, { recursive: true });

async function genOne(scene) {
  const body = {
    provider: "minimax",
    model_id: MODEL,
    voice: {
      type: "preset",
      voice_id: VOICE_ID,
    },
    text: scene.text,
    language_boost: "Portuguese",
    text_normalization: true,
    speed: 1.0,
    emotion: "neutral",
    output_format: "wav",
    sample_rate: 44100,
    sync: true,
  };

  const res = await fetch("https://api.voispark.com/api/tts/generate", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const err = await res.text();
    throw new Error(`Scene ${scene.n} failed: ${res.status} ${err}`);
  }

  const json = await res.json();
  if (json.code !== 0) {
    throw new Error(`Scene ${scene.n} error: ${JSON.stringify(json)}`);
  }

  const url = json.data?.details?.url;
  if (!url) throw new Error(`Scene ${scene.n} no url in response`);

  const audioRes = await fetch(url);
  const buf = Buffer.from(await audioRes.arrayBuffer());
  const outPath = path.join(outDir, `scene_${scene.n}.wav`);
  fs.writeFileSync(outPath, buf);
  console.log(`OK scene_${scene.n}.wav (${(buf.length / 1024).toFixed(1)} KB)`);
}

for (const s of SCENES) {
  await genOne(s);
}

console.log("\nAll 8 voiceovers generated.");
