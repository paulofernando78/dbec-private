# Draw & Guess real-time setup

Draw & Guess uses a separate Durable Object class in the existing real-time Worker.

Deploy the Worker from the repository root:

```bash
npx wrangler deploy --config workers/notes-realtime/wrangler.jsonc
```

Migration `v3` creates `DrawRoom`. In the `dbec-private` Cloudflare Pages project, add a Durable Object binding named `DRAW_REALTIME` to Worker `dbec-notes-realtime`, class `DrawRoom`, then redeploy Pages.

Authenticated players use `/games/draw`. The host chooses a theme, creates a room, and shares the five-digit code. Two connected players are required to start. The server selects each word, hides it from guessers, validates drawing and guesses, and awards 10 points to the first correct guesser and 5 to the artist.
