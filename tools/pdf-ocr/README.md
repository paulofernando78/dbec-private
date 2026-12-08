# PDF/OCR tools

Isolated environment for the one-off scripts that edit PDF page order and run OCR
over scanned game manuals. Nothing in `app/` imports these packages, so the
app build does not need them.

Keeping them here means the site's `node_modules` stays free of `tesseract.js`
and `pdf-lib`, and the OCR toolchain has its own `package.json` and lockfile.

## Requirements

- Node.js (same version as the app)
- Poppler for `pdftoppm`, used to rasterise PDF pages:

  ```sh
  brew install poppler
  ```

Language data for `tesseract.js` is downloaded on first run, so no
`eng.traineddata` file needs to stay in the repository.

## Install

```sh
npm --prefix ./tools/pdf-ocr install
```

## Usage

Both scripts work on files in `local-media/`, which is not tracked by Git and is
not fully present locally. Download the file you need first, for example:

```sh
rclone copy r2:dbec-media/games/sierra/kings-quest-iv/kq-manual.pdf \
  local-media/games/sierra/kings-quest-iv/
```

Run from the repository root so the scripts find `local-media/` and `app/data/`:

```sh
npm run ocr:manual-search              # OCR a manual into a search JSON
npm run pdf:manual-reorder -- --force   # Reorder booklet-scanned PDF pages
```

`pdf:manual-reorder` is destructive and not idempotent. The copy in R2 is already
in reading order, so it only accepts a fresh booklet-printed scan and requires
`--force` to run.

Both scripts resolve paths from the repository root, so they work no matter
which directory you run them from. The `tools/pdf-ocr` scripts
(`manual:search`, `manual:reorder`) run them standalone with this folder as the
working directory.

## Adding a script

Put the `.mjs` file in this folder, resolve the repository root with

```js
const root = fileURLToPath(new URL("../..", import.meta.url));
```

and add an entry to `scripts` in `package.json` plus a matching
`"<name>": "node ./tools/pdf-ocr/<file>.mjs"` in the root `package.json`
(call `node` directly so flags like `--force` reach the script).
