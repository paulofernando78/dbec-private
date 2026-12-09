# Scramble real-time setup

Scramble uses a separate Durable Object class in the existing real-time Worker.

Deploy the Worker from the repository root:

```bash
npx wrangler deploy --config workers/notes-realtime/wrangler.jsonc
```

Migration `v4` creates `ScrambleRoom`. In the `dbec-private` Cloudflare Pages project, add a Durable Object binding named `SCRAMBLE_REALTIME` to Worker `dbec-notes-realtime`, class `ScrambleRoom`, then redeploy Pages.

Authenticated players use `/games/scramble`. The host creates a room, chooses how many bots join (`0` to `3`) and the bot level, and shares the five-digit code. Humans take the open seats; bots fill the remaining seats chosen by the host.

The server is authoritative: the client sends the placements of a move, and the Durable Object revalidates geometry, words, cross words and score with the shared engine before changing the game. Bots run in the Durable Object, including when a human seat is disconnected.

The word list is ENABLE 2K, stored in `app/data/content/games/scramble/words/enable2k.txt` and generated into `shared/scramble/lexicon-data.mjs` with `npm run lexicon:scramble`.
