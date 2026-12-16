# Scrabble real-time setup

Scrabble uses a separate Durable Object class in the existing real-time Worker.

Deploy the Worker from the repository root:

```bash
npx wrangler deploy --config workers/notes-realtime/wrangler.jsonc
```

Migration `v4` created the original `ScrambleRoom` class and `v5` renames it to `ScrabbleRoom`. In the `dbec-private` Cloudflare Pages project, add a Durable Object binding named `SCRABBLE_REALTIME` to Worker `dbec-notes-realtime`, class `ScrabbleRoom`, then redeploy Pages.

Authenticated players use `/games/scrabble`. The host creates a room and shares the five-digit code. Humans take the open seats, and the host fills the remaining seats with bots (`0` to `3`) and picks their level from the room lobby.

The server is authoritative: the client sends the placements of a move, and the Durable Object revalidates geometry, words, cross words and score with the shared engine before changing the game. Bots run in the Durable Object, including when a human seat is disconnected.

The word list is general English and lives in `app/data/dictionary/*.json`. Each letter file ends with a group marked `"source": "enable2k"` containing the ENABLE 2K list (public domain), and the course dictionary entries live in the same files. `scripts/build-scrabble-lexicon.mjs` reads every single-word entry from those files plus the generated inflections of dictionary words that are not in the general list. Regenerate it with `npm run lexicon:scrabble` after changing the dictionary, then redeploy the Worker so the bot and the server-side validation use the same list.
