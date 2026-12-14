#!/usr/bin/env node
// Gera imagens pela Image API do OpenRouter com controle de proporção, resolução e seed —
// parâmetros que a ferramenta interna do agente não expõe.
//
// Uso:
//   export OPENROUTER_API_KEY=sk-or-...
//   node scripts/gen-image.mjs \
//     --model bytedance-seed/seedream-5-5 \
//     --aspect 16:9 --resolution 2K \
//     --prompt "a cosy cafe scene, 2D semi-realistic illustration" \
//     --refs local-media/images/.../laura.avif \
//     --out local-media/images/learn/course/.../cafe-seedream.png
//
// Opções:
//   --model <slug>        slug do OpenRouter (obrigatório)
//   --prompt <texto>      prompt (obrigatório, ou --prompt-file)
//   --prompt-file <path>  lê o prompt de um arquivo
//   --aspect <r:w>        aspect_ratio: 1:1, 16:9, 9:16, 4:3, 3:2, 21:9…
//   --resolution <tier>   512 | 768 | 1K | 1.5K | 2K | 2.5K | 3.5K | 4K | 8K
//   --size <WxH|tier>     tamanho explícito, quando o provedor aceita pixels
//   --quality <q>         auto | low | medium | high | xhigh | max
//   --seed <int>          geração determinística (onde suportado)
//   --refs <path...>      imagens de referência (até o limite do modelo)
//   --out <path>          arquivo de saída (obrigatório)
//   --note                mostra o custo e os parâmetros finais, sem gravar nada
//
// Não é usado pela aplicação; é ferramenta de produção de assets.

import fs from "node:fs";
import path from "node:path";
import os from "node:os";

const API = "https://openrouter.ai/api/v1/images";

const MIME = {
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".gif": "image/gif",
};

function parseArgs(argv) {
  const args = { refs: [] };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (!a.startsWith("--")) continue;
    const key = a.slice(2);
    if (key === "note") {
      args.note = true;
      continue;
    }
    if (key === "refs") {
      while (argv[i + 1] && !argv[i + 1].startsWith("--")) {
        args.refs.push(argv[++i]);
      }
      continue;
    }
    const value = argv[i + 1];
    if (value === undefined || value.startsWith("--")) {
      throw new Error(`Falta o valor de --${key}`);
    }
    args[key] = value;
    i++;
  }
  return args;
}

function toDataUrl(file) {
  const ext = path.extname(file).toLowerCase();
  const mime = MIME[ext];
  if (!mime) throw new Error(`Formato de referência não suportado: ${file}`);
  return `data:${mime};base64,${fs.readFileSync(file).toString("base64")}`;
}

function readKey() {
  if (process.env.OPENROUTER_API_KEY) return process.env.OPENROUTER_API_KEY.trim();
  const home = os.homedir();
  for (const file of [
    path.join(home, ".config/openrouter/api-key"),
    path.join(home, ".openrouter/api-key"),
  ]) {
    try {
      const value = fs.readFileSync(file, "utf8").trim();
      if (value) return value;
    } catch {
      // ignora: arquivo ausente ou sem permissão
    }
  }
  return null;
}

async function main() {
  const args = parseArgs(process.argv.slice(2));

  const prompt = args.prompt ?? (args["prompt-file"] ? fs.readFileSync(args["prompt-file"], "utf8").trim() : null);
  if (!args.model) throw new Error("--model é obrigatório");
  if (!prompt) throw new Error("--prompt ou --prompt-file é obrigatório");
  if (!args.note && !args.out) throw new Error("--out é obrigatório");

  const body = { model: args.model, prompt };
  for (const field of ["aspect", "resolution", "size", "quality"]) {
    const value = args[field];
    if (value === undefined) continue;
    body[field === "aspect" ? "aspect_ratio" : field] = value;
  }
  if (args.seed !== undefined) body.seed = Number(args.seed);
  if (args.refs.length > 0) {
    body.input_references = args.refs.map((file) => ({
      type: "image_url",
      image_url: { url: toDataUrl(file) },
    }));
  }

  if (args.note) {
    const preview = {
      ...body,
      prompt: `${prompt.slice(0, 80)}…`,
      ...(body.input_references
        ? {
            input_references: body.input_references.map((ref) => ({
              type: ref.type,
              image_url: { url: `<data URL, ${Math.round(ref.image_url.url.length / 1024)} KB>` },
            })),
          }
        : {}),
    };
    console.log(JSON.stringify(preview, null, 2));
    return;
  }

  const key = readKey();
  if (!key) throw new Error("Defina OPENROUTER_API_KEY ou grave a chave em ~/.config/openrouter/api-key");

  const response = await fetch(API, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ ...body, response_format: "b64_json" }),
  });

  if (!response.ok) {
    const text = await response.text().catch(() => "");
    throw new Error(`HTTP ${response.status}: ${text.slice(0, 400)}`);
  }

  const result = await response.json();
  const image = result.data?.[0];
  if (!image) throw new Error("Resposta sem imagem");

  const out = path.resolve(args.out);
  fs.mkdirSync(path.dirname(out), { recursive: true });

  if (image.b64_json) {
    fs.writeFileSync(out, Buffer.from(image.b64_json, "base64"));
  } else if (image.url) {
    const download = await fetch(image.url);
    if (!download.ok) throw new Error(`Falha ao baixar a imagem: HTTP ${download.status}`);
    fs.writeFileSync(out, Buffer.from(await download.arrayBuffer()));
  } else {
    throw new Error("Resposta sem b64_json nem url");
  }

  const usage = result.usage ?? {};
  console.log(`ok ${path.relative(process.cwd(), out)}`);
  console.log(`media_type ${image.media_type ?? "desconhecido"}`);
  if (usage.cost !== undefined) console.log(`custo ~$${usage.cost}`);
}

main().catch((error) => {
  console.error(`erro: ${error.message}`);
  process.exit(1);
});
