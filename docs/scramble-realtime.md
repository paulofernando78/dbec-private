# Scramble real-time setup

Scramble uses a separate Durable Object class in the existing real-time Worker.

Deploy the Worker from the repository root:

```bash
npx wrangler deploy --config workers/notes-realtime/wrangler.jsonc
```

Migration `v4` creates `ScrambleRoom`. In the `dbec-private` Cloudflare Pages project, add a Durable Object binding named `SCRAMBLE_REALTIME` to Worker `dbec-notes-realtime`, class `ScrambleRoom`, then redeploy Pages.

Authenticated players use `/games/scramble`. The host creates a room and shares the five-digit code. Humans take the open seats, and the host fills the remaining seats with bots (`0` to `3`) and picks their level from the room lobby.

The server is authoritative: the client sends the placements of a move, and the Durable Object revalidates geometry, words, cross words and score with the shared engine before changing the game. Bots run in the Durable Object, including when a human seat is disconnected.

The word list comes from the course dictionary: every single-word entry in `app/data/dictionary/*.json` is accepted, together with its regular inflections (plural, third person, `-ing`, past, comparatives). Regenerate it with `npm run lexicon:scramble` after changing the dictionary, then redeploy the Worker so the bot and the server-side validation use the same list.
