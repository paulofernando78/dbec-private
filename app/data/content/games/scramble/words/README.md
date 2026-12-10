# Scramble word list

The game accepts only words from the course dictionary.

- Source: every entry in `app/data/dictionary/*.json`
- Filter: single words with letters `a-z` only, 2 to 15 characters, lowercased and deduplicated
- Generated file: `shared/scramble/lexicon-data.mjs`
- Rebuild with: `npm run lexicon:scramble`

Regenerate the list after adding, renaming or removing dictionary entries so the
board, the bot and the move preview all validate against the same vocabulary
the student can look up.

`enable2k.txt` is the old ENABLE 2K list (public domain, credited to its
authors). It is no longer read by the game; it stays here only until the
remaining references are retired.
