# Scramble word list

The game accepts only words from the course dictionary.

- Source: every entry in `app/data/dictionary/*.json`
- Filter: single words with letters `a-z` only, 2 to 15 characters, lowercased and deduplicated
- Inflections: regular plural, third person, `-ing`, past and comparatives are added
  from the headword (`played`, `studies`, `bigger`), plus a table of irregular forms
- Generated file: `shared/scramble/lexicon-data.mjs`
- Rebuild with: `npm run lexicon:scramble`

Regenerate the list after adding, renaming or removing dictionary entries so the
board, the bot and the move preview all validate against the same vocabulary
the student can look up. The Scramble test suite fails when the generated list
is out of date.

`enable2k.txt` is the old ENABLE 2K list (public domain, credited to its
authors). It is no longer read by the game; it stays here only until the
remaining references are retired.
