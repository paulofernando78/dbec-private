# Scramble word list

The game uses the **ENABLE 2K** word list (Enhanced North American Benchmark
LExicon), a public-domain list created as an alternative to the official
Scrabble dictionaries. It is the second, millennial edition of ENABLE.

- Source: https://github.com/BartMassey/wordlists (`enable2k.txt.gz`)
- Original size: 173,528 words
- Local copy: `enable2k.txt`
- Filter used by the game: lowercase `a-z`, 2 to 15 letters, duplicates removed
- Result: 169,266 words
- Generated file: `shared/scramble/lexicon-data.mjs`
- Rebuild with: `npm run lexicon:scramble`

## Licence

ENABLE was formally released into the public domain by its authors. The
original notice asks users to credit the source:

> The ENABLE master word list, WORD.LST, is herewith formally released into the
> Public Domain. Anyone is free to use it or distribute it in any manner they
> see fit. … Please mention the source and credit us as originators of the list.

## Important

ENABLE 2K is a competitive-style list, but it is **not** the official North
American (NWL) or international (CSW) tournament list. Those lists are
copyrighted compilations. They can only be used with a licence, and the game
should not claim tournament validity for ENABLE words.

The lexicon is isolated behind `createStandardLexicon()`. If a licensed NWL or
CSW list becomes available, it can replace the ENABLE data without changing the
engine or the UI.
