# Dictionary gap lists

Working lists used to grow the course dictionary. They contain headwords only;
all definitions, phonetics, examples and notes are written for this project.

- `oxford-3000-missing.txt` and `oxford-5000-missing.txt` are no longer kept in
  the repository: both lists are at zero, so an empty file was only noise. If
  the check ever finds missing words again, they are written to
  `docs/dictionary-gap/oxford-5000-missing.txt`.
- `oxford-5000-source.txt` — the Oxford 5000 headwords extracted from
  <https://github.com/tyypgzl/Oxford-5000-words> (`full-word.json`), deduplicated
  and lowercased. Used only as a coverage checklist.

## Checking coverage

```bash
node scripts/dictionary-gap.mjs --check
node scripts/dictionary-gap.mjs --list docs/dictionary-gap/oxford-5000-source.txt --out docs/dictionary-gap/oxford-5000-missing.txt
```

`--check` prints the count only; without it the missing words are written to
`docs/dictionary-gap/oxford-5000-missing.txt`.

The script accepts British spellings when the American equivalent exists
(`colour`/`color`, `organise`/`organize`, `centre`/`center`) and understands
variants such as `frighten away/off`.

Regenerate the Scrabble list after any dictionary change:

```bash
npm run lexicon:scrabble
```
