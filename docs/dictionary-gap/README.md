# Dictionary gap lists

Working lists used to grow the course dictionary. They contain headwords only;
all definitions, phonetics, examples and notes are written for this project.

- `oxford-3000-missing.txt` — leftover from the Oxford 3000 pass. It is empty
  now, which means every word in that list already exists in the dictionary.
- `oxford-5000-source.txt` — the Oxford 5000 headwords extracted from
  <https://github.com/tyypgzl/Oxford-5000-words> (`full-word.json`), deduplicated
  and lowercased. Used only as a coverage checklist.
- `oxford-5000-missing.txt` — words from the source list that are still missing.

## Checking coverage

```bash
node scripts/dictionary-gap.mjs --check
node scripts/dictionary-gap.mjs --list docs/dictionary-gap/oxford-5000-source.txt --out docs/dictionary-gap/oxford-5000-missing.txt
```

The script accepts British spellings when the American equivalent exists
(`colour`/`color`, `organise`/`organize`, `centre`/`center`) and understands
variants such as `frighten away/off`.

Regenerate the Scramble list after any dictionary change:

```bash
npm run lexicon:scramble
```
