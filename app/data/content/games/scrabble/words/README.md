# Scrabble word list

The game accepts general English words, not only the course vocabulary. Every
word lives in `app/data/dictionary/*.json`, so there is no separate word list
file.

- General English: each `[a-z].json` file ends with a group marked
  `"source": "enable2k"` with the ENABLE 2K list (public domain, credited to its
  authors), filtered to single words with letters `a-z` only, 2 to 15
  characters, lowercased and deduplicated
- Course words: every single-word entry in `app/data/dictionary/*.json` is
  always accepted, including modern words absent from the general list
  (`selfie`, `podcast`, `emoji`, `vlog`, `qi`, `za`)
- Inflections: the general list already includes the common forms (`played`,
  `studies`, `bigger`). For a dictionary headword not in the general list,
  regular plural, third person, `-ing`, past and comparatives are generated,
  plus a table of irregular forms
- Generated file: `shared/scrabble/lexicon-data.mjs`
- Rebuild with: `npm run lexicon:scrabble`

Regenerate the list after adding, renaming or removing dictionary entries so the
board, the bot and the move preview all validate against the same vocabulary.
The Scrabble test suite fails when the generated list is out of date or drops a
dictionary word.
