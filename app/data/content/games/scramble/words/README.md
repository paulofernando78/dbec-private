# Scramble word list

The game accepts general English words, not only the course vocabulary.

- Base: `enable2k.txt`, the ENABLE 2K list (public domain, credited to its
  authors), filtered to single words with letters `a-z` only, 2 to 15
  characters, lowercased and deduplicated
- Modern words: `shared/scramble/lexicon-extras.mjs` adds current vocabulary
  that ENABLE 2K predates (`selfie`, `podcast`, `emoji`, `vlog`, `qi`, `za`)
- Course words: every entry in `app/data/dictionary/*.json` is always accepted
- Inflections: ENABLE 2K already lists the common forms (`played`, `studies`,
  `bigger`). For a dictionary headword that neither ENABLE 2K nor the extras
  list knows, regular plural, third person, `-ing`, past and comparatives are
  generated, plus a table of irregular forms
- Generated file: `shared/scramble/lexicon-data.mjs`
- Rebuild with: `npm run lexicon:scramble`

Regenerate the list after adding, renaming or removing dictionary entries so the
board, the bot and the move preview all validate against the same vocabulary.
The Scramble test suite fails when the generated list is out of date or drops a
dictionary word.
