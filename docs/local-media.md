# Local media mirror

Files inside `local-media/` are served only by the Vite development server and
are ignored by Git. They are never copied to the production build.

Keep the path after the media type identical to the R2 object key:

```text
R2 image key:
images/learn/course/a1/unit-1/lesson-1-hello/get-ready/pic-1.avif

Local image:
local-media/images/learn/course/a1/unit-1/lesson-1-hello/get-ready/pic-1.avif

Local audio:
local-media/audio/learn/course/a1/unit-1/lesson-1-hello/get-ready/audio-1.mp3

Application image URL in both environments:
/media/images/learn/course/a1/unit-1/lesson-1-hello/get-ready/pic-1.avif
```

Images and audio are separated by media type. Keep everything after
`local-media/` identical to its R2 object key. In production, the existing
`/media/*` Cloudflare Function reads that key from the `MEDIA` R2 binding.

The same mapping is used for pronunciation audio. The Connected Speech page and
the audiobooks share the manual connected-speech collection, one folder per
first letter, with an optional recording number:

```text
Application URL:
/media/audio/language/pronunciation/connected-speech/f/for-a.mp3

Local file:
local-media/audio/language/pronunciation/connected-speech/f/for-a.mp3

R2 key:
audio/language/pronunciation/connected-speech/f/for-a.mp3
```
