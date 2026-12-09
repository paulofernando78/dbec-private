import { readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const sourcePath = resolve(
  "app/data/content/games/scramble/words/enable2k.txt",
);
const targetPath = resolve("shared/scramble/lexicon-data.mjs");

const raw = await readFile(sourcePath, "utf8");
const words = [
  ...new Set(
    raw
      .split(/\s+/)
      .map((word) => word.trim().toLowerCase())
      .filter((word) => /^[a-z]{2,15}$/.test(word)),
  ),
].sort();

const body = words.join("\n");
const output = `// Gerado por scripts/build-scramble-lexicon.mjs. Não editar à mão.
// Fonte: ENABLE 2K (Enhanced North American Benchmark LExicon), domínio público.
// https://github.com/BartMassey/wordlists
export const SCRAMBLE_WORDS = \`
${body}
\`;
export const SCRAMBLE_WORD_COUNT = ${words.length};
`;

await writeFile(targetPath, output, "utf8");
console.log(
  `Scramble lexicon: ${words.length} words written to ${targetPath}.`,
);
