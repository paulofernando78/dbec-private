# Workflow & Token Efficiency

- Before creating a new lesson or data file, inspect only one existing sibling file as a structural reference instead of scanning the entire directory.
- Do not run broad searches across `local-media/` unless verifying a specific target path.
- Read only the relevant character sections from [docs/characters.md](docs/characters.md) for the characters actually appearing in the requested scene.

# Content punctuation

- Use typographic double quotation marks (`“...”`) for dialogue and quoted words, phrases, or examples in content. Use the typographic apostrophe (`’`) in contractions and possessives. Never use guillemets (Unicode U+00AB and U+00BB).

# Songs

- In song lyrics and listening exercises, one data line must match one complete sung line in the official video. Do not split a sung line into separate exercise items merely because the written lyrics or a caption wraps it across text rows.
- Check each line against the official video's accessible captions and the audio. If one caption contains a complete sung line assembled from multiple existing data lines, combine those lines and their translations, then update the exercise's line indexes and start/end times so playback pauses after the complete sung line.

# Tailwind CSS

- When the user asks for a button, use the shared `Button` component with its standard `default` variant and appearance. Do not substitute a styled link, a plain icon, or the `list` variant for the requested button. If the button navigates to a URL or page anchor, use the `Button` component's `href` support so it remains a semantic link.
- Links accompanied by a button-style icon must not underline their labels, including on hover or keyboard focus. Preserve a visible keyboard focus outline. Apply this pattern consistently throughout the project.
- Collection lists (`ProgressCollectionCard`, `ActionTextRow`) use the shared `Button` at its default size (`size-10`). Do not enlarge it with `size-15` and do not draw connector lines between rows.

# Navigation

- Back/return links such as “Voltar para …” always use the shared `SequenceNavigation` component instead of a plain link, even when there is only the previous action: omit `nextLabel` and `onNext` to render just the left chevron (`<`).

# Confirmation dialogs

- Every "are you sure?" step in the app uses the shared `ConfirmDialog` (`app/components/ui/ConfirmDialog.tsx`): centered title, gray sentence, and two side-by-side buttons — the cancel action on the left and the action on the right. Never hand-roll a confirmation overlay or reuse `Modal` for one.
- The right button uses `tone="danger"` (red) for anything that deletes or abandons work, `tone="warning"` (amber) for actions that only unlink or detach, and `tone="primary"` (blue) for harmless actions. The left button stays the default `Button` appearance.
- Label both buttons with the action itself ("Remove"), not "Yes"/"No", and pass `isPending` so the confirm button shows a spinner while the action runs. The shared leave-room confirmation (`LeaveGameDialog`) is the exception: its buttons read "No" (stay) and "Yes" (leave).

# Audiobook questions

- Every audiobook section with comprehension questions must use the shared `AudiobookQuestions` component, including future additions.
- Every audiobook section with comprehension questions uses the multiple-choice format: the `Radio` component with 2–3 options per question and exactly one option marked `isCorrect`. Every option must be a complete sentence so the student practises answering in full sentences, for example “They are going to New Zealand.”
- Options are shuffled on every page load by the component, so author them in any order as long as exactly one option per question is marked `isCorrect`.
- Do not keep an `answers` array on a section that has multiple-choice questions; the Radio shows correctness itself. The plain-string questions plus `answers` fallback in `AudiobookQuestions` exists only for blank templates and drafts not yet migrated.

# Audiobook sentence tracks and chunked text

- Sections with `sentences` derive their Listen prose automatically from the sentence texts, so do not duplicate it in `prose:`. Mark a paragraph break on the sentence that starts a new paragraph with `newParagraph: true`. Keep `prose:` only as an override when the Listen text needs rich formatting that the sentences cannot express (for example italics in Tinkers Island); sections without sentences (such as Summary) still use `prose:`. The chunks for the “Sentence by sentence” player live in `sentences: sentenceTracks("page-1", [ ... ])`, one markup string per sentence: `'"Sarah and Jessica", "are going to", "New Zealand"'`.
- The sentence helper is `createSentenceTracks(audioBase)` in `app/data/skills/listening/audiobooks/sentence-tracks.ts`; it turns each sentence into a track with the fast clip at `/{section}/sentence-{n}.mp3` (root of the page, used by the continuous prose player and the rabbit icon) and the slow clip at `/{section}/sentence-by-sentence/sentence-{n}.mp3` (turtle icon).
- Dialogue keeps its typographic quotes (`“ ”`) inside the chunk text, never as markup: `'"“But", "we’re", "late,”", "Sarah", "answers."'`. A quotation that closes inside a chunk stays there (`"late,”"`), and one that spans chunks opens in the first and closes in the last.
- Text outside the straight quotes is only allowed as the `,` separator; if anything else is left outside, `textChunks` treats the sentence as plain text so no word is dropped. Every word of a sentence must be inside a quoted chunk.
- The rule lives once in `shared/text-chunks.mjs` (`textChunks` / `chunkText`) and is used by the app and by `scripts/generate-audiobook-audio.mjs`, so the narration MP3 is never generated with the markup quotes spoken.
- `app/components/content/AudioSequencePlayer.tsx` is the “Sentence by sentence” card: sentence pills navigate the sentences, `AudioChunks` renders only the clickable chunk buttons (no turtle/slow player), and the natural sentence MP3 sits in a plain player above the buttons (no rabbit icon). `AudioChunks` runs the buttons in one inline flow, like a paragraph: no title. Clicking a sentence segment plays its existing MP3: single words come from `/media/audio/dictionary/...`, while linking groups and phrases come from `/media/audio/language/pronunciation/connected-speech/...`; if the file is missing the browser voice speaks it, because these buttons are never synthesized on the server.
- The Connected Speech page (`/pronunciation/connected-speech`, data in `app/data/language/pronunciation/connected-speech.ts`) and the audiobook linking panels share the manual collection at `audio/language/pronunciation/connected-speech/{letter}/{name}.mp3`; `/pronunciation/linking-sounds` redirects to `/pronunciation/connected-speech`. In the STARTER audiobooks the linking-sounds panel is titled “Connected Speech”; other levels keep the “Linking Sounds” title. The names come from the same slug used for TTS (`ttsAudioName`), and a numbered variant (`for-it-1.mp3`, `for-it-2.mp3`) becomes its own button, because `app/data/language/pronunciation/connected-speech-audio.ts` lists the numbered files and returns one URL per recording.
- A chunk that is a single word (after stripping surrounding punctuation/quotes, lowercased) plays the existing dictionary MP3 at `audio/dictionary/{letter}/{word}.mp3`. Phrases and linking groups use manual MP3s stored under `audio/language/pronunciation/connected-speech/{letter}/{name}.mp3`; a multi-word dictionary entry such as “New Zealand” may fall back to `audio/dictionary/{letter}/{name}.mp3`. Nothing here is synthesized on demand, and when no file exists the browser voice speaks the text.
- In sections with `sentences`, the continuous prose audio is the sequence of fast clips at `audio/skills/listening/audiobooks/{level}/{book}/{section}/sentence-N.mp3` (same files the rabbit icon plays); the turtle clips live in `audio/skills/listening/audiobooks/{level}/{book}/{section}/sentence-by-sentence/sentence-N.mp3`. Sections without sentences (for example Summary) keep one MP3 per section, at `audio/skills/listening/audiobooks/{level}/{book}/{section}.mp3`. `npm run audiobooks:audio` generates the missing root `sentence-N.mp3` clips and section MP3s.

# Audiobook retell

- Close every audiobook with per-page images with a “Retell the Story” section built with the shared `FlipCards` component. Each card shows one page image on the front and, on the back, one short summary sentence (maximum 14 words, 18 for a card that covers two pages) of what the student should say.
- The summary is a reminder, not a retelling: one main event per card, present tense, simple A1–A2 English, no dialogue quotes and no secondary details.
- The retell intro lives once in `app/routes/audiobook-builder.tsx` (`retellIntro`): “Look at each picture and retell that part of the story, then flip the card to check.” Never repeat that text in the audiobook data files; each retell section only declares `id`, `title` and `retell.cards`.
- When two pages share a single image (for example `page-8-9.avif`), create one card for that image with a summary covering both pages; never repeat the same image on two cards.
- The retell section is a speaking exercise: it has no narration audio, so do not expect a player above the cards.

- Use Tailwind's spacing scale for dimensions and spacing instead of arbitrary pixel values. For example, use `min-h-17` for `68px` and `w-15` for `60px` at the default root font size. When the scale cannot express the intended value, use an equivalent relative unit such as `rem`.

# Which One? illustrations

- Use one illustrated scene per word, arranged in equal panels with the same typography and visual scale. Use the A1 Unit 1 Lesson 1 illustration style and create distinct characters for the vocabulary scenes.
- Show only the English word in each panel. Keep definitions, translations, example sentences and exercises in the page content.

# Dictionary inflections

- Every inflected form in the dictionary shows its base word: `teeth` appears as “plural of tooth” and the `tooth` entry follows it. Generated forms are built at runtime from `shared/scrabble/inflections.mjs` plus `app/data/dictionary/irregular-verbs.json`; never add a raw entry that only repeats an inflection.
- Older entries that already describe an inflection in `partOfSpeech` or `enDefinition` (“past tense of ask”) get `baseWord` derived automatically, so a new inflection entry only needs the headword, `baseWord`, phonetics, part of speech, definitions and examples.
- Every uncountable noun declares `"uncountable": true` right after `partOfSpeech`; the card then omits the plural row and the inflection generator does not add `-s`. Countable nouns need no flag, except when the note itself mentions “uncountable”/“incontável”: a noun that still has a plural (another countable sense or a usage note) declares `"uncountable": false`. `audit:dictionary` requires one of the two in that case.
- Every stative verb (a verb not normally used in the progressive/continuous, such as `fear`, `know`, `believe` or `belong`) declares `"stative": true` right after `partOfSpeech`; the `-ing` form still exists as a gerund or present participle (`fearing`, `knowing`), so the card labels that row “gerund / participle” instead of “progressive” and the inflection generator still creates the form. Dynamic verbs need no flag, except when the note itself says the verb is stative or not used in the progressive: then declare `"stative": false`. `audit:dictionary` requires one of the two in that case, and requires `"stative": true` only on verb entries.
- After changing `shared/scrabble/inflections.mjs`, run `npm run lexicon:scrabble`, `npm run test:scrabble` and `npm run typecheck`.
- A dictionary entry declares `imgs` after `ptDefinition` (before `examples`) or after `seeAlso`; both positions are accepted, and the card renders the gallery in the matching position (after the definitions, or after the “see also” row and before the notes). `imgs` accepts either one image object (`"imgs": { "src": "", "alt": "" }`, one image per word) or the older array for words with more than one image; read it through `dictionaryImages()` from `app/utils/loadDictionaryWord.ts`. Each example keeps its own single `img`.
- Whenever an entry has a British spelling, British pronunciation, or British equivalent word or phrase, declare it in `ukSpelling` right after `partOfSpeech` (`{ "word": "…" }` and/or `{ "phonetics": "…" }`), so the card shows the “UK …” row at the top under the part of speech. Never repeat that UK form in `notes`; `notes` is only for other interesting or useful information when there is something else to say.
- When a word has several meanings, separate each meaning and give one or two examples for each; never cram unrelated meanings into one `;`-separated definition. Different pronunciations or lexical parts of speech always go in separate cards/entries, ordered noun, verb, then the remaining classes, each with its own phonetics, definitions, examples, synonyms and antonyms (for example `row` /roʊ/ “line” and `row` /raʊ/ “argument” are separate cards, as are the `row` /roʊ/ “to row a boat” and `row` /raʊ/ “to argue” verb cards; `use` /juːs/ noun and /juːz/ verb and `present` /ˈprez.ənt/ noun and /prɪˈzent/ verb are also separate). When meanings share the same pronunciation and part of speech, keep one entry and list each meaning in `senses` (`{ "enDefinition", "ptDefinition", "examples": [...] }`, one or two examples per sense), which the card renders as bullet points. Synonyms that merely restate one meaning stay together in that sense and do not become separate senses.
- Expressions and idioms always get their own dictionary card/entry (`partOfSpeech: "idiom"` or `"expression"`), never a `notes` note inside another word's entry. For example, “kick someone to the curb” is its own idiom entry, and the `curb` entry can link to it through `seeAlso`.

# Content data

- Organize page-specific data under `app/data/` using the navbar hierarchy. For example, Language → Vocabulary → Which One? → Accept vs. Except belongs in `app/data/language/vocabulary/which-one/accept-except.ts`.

# History content

- Everything in History is bilingual: every entry and page includes both the English text and the Portuguese translation for all shown content (descriptions, paragraphs, headings, timeline entries and image alt text). Show the English version as the main text and the Portuguese translation below it, controlled by the shared `LanguageVariantControls` “Translation” toggle (Portuguese visible by default). Use the shared `HistoryHeading`, `HistoryParagraph` and `HistoryTimeline` helpers from `app/components/content/HistoryArticleParts.tsx`, and store the text as `{ en, pt }` objects.

# Project image style

- Organize new page-specific images under `local-media/images/` using the full navigation breadcrumb as lowercase, hyphenated folders. For example, Language → Vocabulary → Which One? maps to `local-media/images/language/vocabulary/which-one/`. Use the same hierarchy for lesson audio under `local-media/audio/`. The shared dictionary uses the same letter folders across data, images, and audio.

- For every generated course illustration, use the images from A1 Unit 1, Lesson 1 as the mandatory visual reference.
- Preserve their established look: polished 2D semi-realistic digital illustration, clean drawn contours, gently stylized faces, warm colors, soft painterly shading, and detailed environments.
- Keep recurring characters visually consistent with Laura and Eric from that lesson when they reappear.
- Do not generate photorealistic or photographic-looking course art.
- Do not use generic flat-vector or SVG-style artwork as a substitute for lesson images.
- Final course images should be raster assets in AVIF unless the task explicitly requires another format.
- Convert generated source images to AVIF before wiring them into course data; do not leave PNG, JPEG, or SVG as the final lesson asset.
- Encode AVIF assets with Sharp (using the bundled workspace runtime when needed) and verify by decoding them with Sharp after writing; do not use macOS `sips` for AVIF because its output may fail in Chrome.
- Store lesson-specific images only in `local-media/`, inside that lesson's own folder and grouped by the step that consumes them (for example, `local-media/images/learn/course/a1/unit-1/lesson-2-stay-in-touch/get-ready/`). Do not create course assets under `public/media/`.
- Keep everything after `local-media/` identical to its R2 object key. The `media:upload` command uploads `local-media/` to R2, while application code references the asset through `/media/...` (for example, `local-media/images/learn/course/.../image.avif` maps to `/media/images/learn/course/.../image.avif`).
- Before finishing an image task, verify that the file exists under `local-media/` and that its application URL `/media/...` maps to the same relative R2 key.
- Media responses revalidate by ETag in `functions/media/[[path]].js`, so replacing an image or MP3 under the same filename is picked up automatically; a cache-version query is no longer required. Only reuse a version bump if a browser still holds an older copy cached under the previous `immutable` header.
- Store reusable vocabulary images in the dictionary image collection instead of a lesson folder, using the existing first-letter routing: `/media/images/dictionary/{first-letter}/{filename}.avif`.
- Before adding an image, decide whether it is lesson-specific or reusable vocabulary content and choose the destination accordingly.

## Media folders follow the sequence

- Whenever a unit, step or sentence changes position, rename its media folders and files in the same change so the paths keep matching the order shown on the page.
- Unit folders carry the number the page displays (`unit-{n}-{slug}/`), and step files carry the two-digit card index (`{accent}-{speed}/01.mp3`). Reordering, inserting, merging or removing a unit or step means renumbering every path after it — images and audio alike.
- A moved step keeps its content but lives in the folder of its new unit, with the index of its new position.
- Missing media is expected while a lesson is being written: the `Audio` component falls back to the browser voice and the page keeps working. Wire the path for the correct position now instead of leaving the old one, and note in the handoff which files still need to be recorded or generated.
- The numbering shown to the student ("Unit 5", the step's `05`) is the source of truth. If a path and the displayed number disagree, fix the path.
- Renaming a path changes its R2 key: mention that `media:upload` for the new path plus `media:delete` for the old one is required before production matches development.

## Generated TTS audio

- Only the dictionary (the headword and its examples) is synthesized on the server, using Fish Audio. Connected speech files under `audio/language/pronunciation/connected-speech/{letter}` are manual MP3s and are never synthesized on the server; a missing file falls back to the browser voice. Everyday Activities use curated MP3s stored under `audio/learn/specific-purposes/everyday-activities/...`; the endpoint serves those files as-is and never synthesizes lesson audio, so a missing file falls back to the browser voice. Every other page also speaks with the browser voice, and the server rejects any other folder.
- The slow button plays the same natural-pace audio at `playbackRate 0.75` (pitch preserved) instead of generating a second slow file. If a truly separate slow recording is ever needed, generate it offline with ffmpeg `atempo=0.75` and store it under `slow/`.
- Dictionary TTS keeps one fixed Fish Audio voice, model and speed (`FISH_DICTIONARY_VOICE_ID` holding the voice `reference_id`, `FISH_MODEL_ID` default `s3-pro-free`, and `FISH_DICTIONARY_SPEED` default `1`), with no provider or model fallback, so the whole dictionary always sounds the same. The British pronunciation uses `FISH_DICTIONARY_UK_VOICE_ID` when configured (otherwise the same dictionary voice) and the same model/speed. Without the configured `FISH_API_KEY` and voice, synthesis fails and the browser voice speaks instead.
- TTS audio is stored as MP3 and mirrors the navigation under `audio/`: `audio/dictionary/{letter}/{word}.mp3`, `audio/skills/listening/audiobooks/{level}/{book}/{section}.mp3` and `audio/learn/course/{level}/unit-{n}/lesson-{n}/{step}/{name}.mp3`.
- In development the generated file lands in `local-media/audio/...`; in production the same key is written straight to R2. Keep names stable and readable, and let the `?h=` text hash in the request URL handle cache invalidation.
- Both dictionary and audiobook narration use Fish Audio, which returns MP3 directly (`format: mp3`, 64 kbps, 44,1 kHz): no conversion step, no WAV stored. `TTS_MP3` and `functions/_mp3.mjs` remain only as a WAV fallback for the server route.
- Every dictionary request carries `kind=word` or `kind=example`: the kind is part of the `voiceTag`, so the same text as a word and as an example never shares a file.
- When the spoken text changes for the same name, the stored `textHash` no longer matches and the next play regenerates the file, overwriting the previous MP3; leftover files of another extension are deleted. Renaming a word changes its slug, so the previous file stays in R2 and is removed with `media:delete`.
- Dictionary audio is generated on demand: the first play of a word or example pays for it, later plays come from R2. Exhausted quota or a failed request only falls back to the browser voice for that play; nothing is cached as broken, so the next play retries.
- The free `s3-pro-free` model cannot change prosody speed (only `1.0` is accepted); its usage is subject to Fish Audio fair-use limits. Replacing `FISH_DICTIONARY_VOICE_ID` later changes the `voiceTag`, so every file generated with the old voice is regenerated on its next play: the dictionary pays once more per word and temporarily plays two timbres.
- Every Fish Audio synthesis — dictionary and the offline audiobook narration generated by `npm run audiobooks:audio` — uses the same single dictionary voice (`FISH_DICTIONARY_VOICE_ID`), model (`FISH_MODEL_ID`, default `s3-pro-free`) and speed (`FISH_DICTIONARY_SPEED`). The only exception is the British pronunciation row in the dictionary (`accent=uk`), which uses `FISH_DICTIONARY_UK_VOICE_ID` when configured and stores its file as `audio/dictionary/{letter}/{word}-uk.mp3`. There is no separate audiobook voice, model or speed setting. The resolved voice, model, accent and speed are part of the cache identity, so changing any of them discards previously synthesized audio automatically.
- Audiobook audio must keep a single voice from start to finish: it uses only the configured Fish Audio dictionary voice/model and never falls back to another model or provider. Failing loudly is better than mixing voices inside one book.
- Media is revalidated by ETag, so replacing or regenerating audiobook audio under the same R2 key no longer requires bumping `audioVersion` in `app/data/skills/listening/audiobooks/index.ts`; bump it only to discard a copy already cached by a browser under an old `immutable` response.
- A generated file that exists without stored TTS metadata (no text hash) is authoritative: replace or edit it by hand and the app keeps serving it instead of regenerating.
- `media:upload` skips files that have a sidecar in `.local-tts-cache/meta` (written by the dev server), because uploading them with rclone strips the `textHash` and freezes the audio. Use `--list-generated` to inspect and `--include-generated` to upload anyway.
- `npm run media:diff` compares `local-media/` with R2 and, with `--download`, fetches only what is missing or has a different size. `--prune-local` moves files that no longer exist in R2 to `.local-media-pruned/<timestamp>/` instead of deleting them.
- `npm run media:delete -- <path>` removes a file (or a `path/` prefix) from both `local-media/` and R2; it also accepts `--remote-only` (useful to force the TTS fallback in production) and `--local-only`.
- `npm run media:upload -- --delete` switches copy to sync: files missing locally are removed from R2. Private prefixes and TTS files with a sidecar stay untouched; `--dry-run` previews the deletions.

## Recurring character continuity

- Use [docs/characters.md](docs/characters.md) as the per-character reference guide, including the generated portrait references. Keep those documentation images in `docs/characters/references/`; they are not lesson assets and must not be uploaded to R2.
- Treat the following descriptions as the canonical character designs for all future course illustrations. When an existing course image is supplied as an identity reference, preserve these traits even if that reference is imperfect.
- Pedro always has naturally black, curly hair, dark-brown eyes, warm medium-tan skin, and a rounded friendly face. He is always clean-shaven: do not give him a mustache, goatee, beard, chin hair, or visible beard shadow. His expressions and posture are open, energetic, and relaxed. A green cap is appropriate in casual outdoor scenes, but it is not mandatory in every context.
- Eric must remain immediately distinguishable from Pedro. Eric has light-brown, slightly wavy hair—never black—blue-green eyes, fair skin with a subtle cool undertone, a longer and narrower face, finer cheekbones, a straighter and narrower nose, and a neat, close-trimmed medium-brown beard (unlike Pedro, who is always clean-shaven).
- Give Eric a contemporary British visual character without caricature. Prefer restrained, polished clothing in navy, dark green, burgundy, charcoal, or other muted colors; suitable pieces include a neat overshirt, sweater, waxed jacket, or overcoat.
- Do not make Pedro and Eric share the same hair color, face shape, skin tone, or overall silhouette. Pedro must remain clean-shaven and should read as warmer, rounder, and more expressive; Eric keeps his close-trimmed beard and should read as cooler, narrower, and slightly more reserved or polished.
- Match each recurring character's clothing to the scene instead of defaulting to office or work attire. In leisure, travel, neighborhood, or outdoor scenes, use varied casual outfits and avoid repeating clothing from earlier lessons unless continuity explicitly requires it. Do not add work accessories such as ID badges, lanyards, tablets, or formal uniforms outside a professional context.
