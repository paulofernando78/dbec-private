// O navegador pode guardar a resposta, mas precisa revalidar sempre com o
// Worker antes de usar; a validação é pelo ETag atual do objeto no R2.
const browserCacheControl = "public, max-age=0, must-revalidate";
// O cache do Worker só guarda o corpo depois de conferir o ETag com o R2, então
// a cópia interna pode durar bastante sem risco de servir um arquivo trocado.
const cacheStorageControl = "public, max-age=31536000, immutable";

const getObjectKey = (path) =>
  (Array.isArray(path) ? path : [path])
    .filter(Boolean)
    .map((part) => decodeURIComponent(part))
    .join("/");

// Preserve existing R2 media while the navbar-based keys are populated.
const previousMediaPrefixes = [
  ["images/learn/course/", "images/course/"],
  ["audio/learn/course/", "audio/course/"],
  ["audio/language/pronunciation/", "audio/pronunciation/"],
  ["audio/skills/listening/audiobooks/starter/the-last-photo/the-last-photo.mp3", "audio/audiobooks/the-last-photo.mp3"],
  ["audio/skills/listening/audiobooks/", "audio/audiobooks/listening/audiobooks/"],
  ["images/skills/listening/audiobooks/starter/", "images/audiobooks/starter-beginner/"],
  ["images/learn/specific-purposes/travel/", "images/course/travel/"],
  ["images/skills/listening/audiobooks/", "images/audiobooks/"],
  ["images/learn/ted-ed/", "images/authentic-content/ted-ed/"],
  ["images/content/culture/history/", "images/culture/history/"],
  ["images/language/grammar-structures/punctuation/", "images/grammar/punctuation/"],
  ["images/content/games/old-pc-games/", "images/content/old-pc-games/"],
];

const getPreviousMediaKey = (key) => {
  const match = previousMediaPrefixes.find(([prefix]) => key.startsWith(prefix));
  return match ? match[1] + key.slice(match[0].length) : null;
};

const createHeaders = (object, cacheControl = browserCacheControl) => {
  const headers = new Headers();
  object.writeHttpMetadata(headers);
  headers.set("Accept-Ranges", "bytes");
  headers.set("Cache-Control", cacheControl);
  headers.set("ETag", object.httpEtag);
  return headers;
};

const normalizeEtag = (value) => value.trim().replace(/^W\//, "");

const matchesIfNoneMatch = (header, etag) => {
  if (!header) return false;
  if (header.trim() === "*") return true;
  const current = normalizeEtag(etag);
  return header
    .split(",")
    .some((candidate) => normalizeEtag(candidate) === current);
};

const matchesIfRange = (header, etag) =>
  Boolean(header) && header.trim() === etag;

const privatePrefixes = ["game-saves/", "tts-cache/"];

const getKeyFromContext = (context) => {
  const key = getObjectKey(context.params.path);
  const isPrivate = privatePrefixes.some((prefix) => key.startsWith(prefix));
  return key && !key.includes("..") && !isPrivate ? key : null;
};

const resolveObject = async (bucket, key) => {
  const current = await bucket.head(key);
  if (current) return { object: current, objectKey: key };

  const previousKey = getPreviousMediaKey(key);
  if (!previousKey) return null;

  const previous = await bucket.head(previousKey);
  return previous ? { object: previous, objectKey: previousKey } : null;
};

export async function onRequestHead(context) {
  if (!context.env.MEDIA) {
    return new Response(null, { status: 503 });
  }

  const key = getKeyFromContext(context);
  if (!key) return new Response(null, { status: 400 });

  const resolved = await resolveObject(context.env.MEDIA, key);
  if (!resolved) return new Response(null, { status: 404 });

  const { object, objectKey } = resolved;
  const isCurrentKey = objectKey === key;
  const headers = createHeaders(
    object,
    isCurrentKey ? browserCacheControl : "no-store",
  );

  if (
    isCurrentKey &&
    matchesIfNoneMatch(
      context.request.headers.get("If-None-Match"),
      object.httpEtag,
    )
  ) {
    return new Response(null, { status: 304, headers });
  }

  headers.set("Content-Length", String(object.size));
  return new Response(null, { status: 200, headers });
}

export async function onRequestGet(context) {
  if (!context.env.MEDIA) {
    return new Response("Media bucket is not configured.", { status: 503 });
  }

  const key = getKeyFromContext(context);
  if (!key) {
    return new Response("Invalid media path.", { status: 400 });
  }

  const { MEDIA } = context.env;
  const request = context.request;
  const cache = caches.default;

  const resolved = await resolveObject(MEDIA, key);
  if (!resolved) return new Response("Media not found.", { status: 404 });

  const { object: metadata, objectKey } = resolved;
  const isCurrentKey = objectKey === key;
  const cacheControl = isCurrentKey ? browserCacheControl : "no-store";

  if (
    isCurrentKey &&
    matchesIfNoneMatch(request.headers.get("If-None-Match"), metadata.httpEtag)
  ) {
    return new Response(null, { status: 304, headers: createHeaders(metadata) });
  }

  const ifRange = request.headers.get("If-Range");
  const useRange =
    request.headers.has("Range") &&
    (!ifRange || matchesIfRange(ifRange, metadata.httpEtag));

  if (useRange) {
    let object;

    try {
      object = await MEDIA.get(objectKey, { range: request.headers });
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      if (!message.includes("InvalidRange") && !message.includes("10039")) {
        throw error;
      }

      const headers = createHeaders(metadata, cacheControl);
      headers.set("Content-Range", `bytes */${metadata.size}`);
      return new Response("Requested range is not satisfiable.", {
        status: 416,
        headers,
      });
    }

    if (!object) return new Response("Media not found.", { status: 404 });

    const headers = createHeaders(object, cacheControl);

    if (object.range) {
      const { offset, length } = object.range;
      const end = offset + length - 1;
      headers.set("Content-Range", `bytes ${offset}-${end}/${object.size}`);
      headers.set("Content-Length", String(length));
      return new Response(object.body, { status: 206, headers });
    }

    headers.set("Content-Length", String(object.size));
    return new Response(object.body, { status: 200, headers });
  }

  // Antes de usar o corpo guardado no cache do Worker, confere o ETag atual no
  // R2. Assim um arquivo substituído com o mesmo nome/URL é lido na hora.
  if (isCurrentKey) {
    const cached = await cache.match(request);
    if (
      cached &&
      cached.status === 200 &&
      !cached.headers.has("Content-Range") &&
      cached.headers.get("ETag") === metadata.httpEtag
    ) {
      const headers = createHeaders(metadata, browserCacheControl);
      headers.set("Content-Length", String(metadata.size));
      return new Response(cached.body, { status: 200, headers });
    }
  }

  const object = await MEDIA.get(objectKey);
  if (!object) return new Response("Media not found.", { status: 404 });

  const headers = createHeaders(object, cacheControl);
  headers.set("Content-Length", String(object.size));
  const response = new Response(object.body, { status: 200, headers });

  if (isCurrentKey) {
    const cacheHeaders = createHeaders(object, cacheStorageControl);
    cacheHeaders.set("Content-Length", String(object.size));
    const cacheResponse = new Response(response.clone().body, {
      status: 200,
      headers: cacheHeaders,
    });
    context.waitUntil(cache.put(request, cacheResponse));
  }

  return response;
}
