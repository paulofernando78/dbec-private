import { readFile, rename, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { PDFDocument } from "pdf-lib";

const root = fileURLToPath(new URL("../..", import.meta.url)).replace(/\/$/, "");
const path = `${root}/local-media/games/sierra/kings-quest-iv/kq-manual.pdf`;
const temporaryPath = `${path}.reordered`;

// Running this twice would scramble the pages, so it needs an explicit opt-in.
if (!process.argv.includes("--force")) {
  console.error(
    [
      "This script turns the booklet-printed scan into reading order and is not idempotent.",
      "The copy stored in R2 is already reordered, so running it again would break it.",
      "",
      "To apply it to a fresh booklet-printed scan:",
      "  npm run pdf:manual-reorder -- --force",
    ].join("\n"),
  );
  process.exit(1);
}

const source = await PDFDocument.load(await readFile(path));
const reordered = await PDFDocument.create();

// The scan is arranged for booklet printing. This is the normal reading order.
const readingOrder = [1, 2, 3, 4, 5, 15, 7, 13, 9, 10, 11, 12, 8, 14, 6, 16, 17, 18, 19, 20];
const pages = await reordered.copyPages(source, readingOrder.map((page) => page - 1));
for (const page of pages) reordered.addPage(page);

await writeFile(temporaryPath, await reordered.save({ useObjectStreams: false }));
await rename(temporaryPath, path);
console.log(`Reordered ${pages.length} pages in ${path}`);
