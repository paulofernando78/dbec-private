// Léxico é o conjunto de palavras aceitas pelo jogo. Ele é separado do
// dicionário do curso, que só fornece definições e pronúncia.
export const normalizeWord = (value) =>
  String(value ?? "")
    .trim()
    .toUpperCase();

export const parseWordList = (text) => {
  const words = new Set();

  for (const token of String(text ?? "").split(/\s+/)) {
    const word = normalizeWord(token);
    if (/^[A-Z]{2,15}$/.test(word)) words.add(word);
  }

  return [...words];
};

export const createWordChecker = (words) => {
  const source = typeof words === "string" ? parseWordList(words) : words;
  const entries = new Set();

  for (const word of source) {
    const normalized = normalizeWord(word);
    if (/^[A-Z]{2,15}$/.test(normalized)) entries.add(normalized);
  }

  return Object.freeze({
    hasWord: (word) => entries.has(normalizeWord(word)),
  });
};

export const createWordCheckerFromText = (text) =>
  createWordChecker(parseWordList(text));

// Índice ordenado para o bot: hasPrefix e wordsWithPrefix usam busca binária,
// sem construir um trie gigante na memória do Worker.
export const createWordIndex = (words) => {
  const source = typeof words === "string" ? parseWordList(words) : words;
  const entries = [
    ...new Set(
      [...source]
        .map((word) => normalizeWord(word))
        .filter((word) => /^[A-Z]{2,15}$/.test(word)),
    ),
  ].sort();

  const lowerBound = (prefix) => {
    let low = 0;
    let high = entries.length;

    while (low < high) {
      const middle = (low + high) >>> 1;
      if (entries[middle] < prefix) low = middle + 1;
      else high = middle;
    }

    return low;
  };

  const hasWord = (word) => {
    const normalized = normalizeWord(word);
    return entries[lowerBound(normalized)] === normalized;
  };

  const hasPrefix = (prefix) => {
    const normalized = normalizeWord(prefix);
    if (!normalized) return entries.length > 0;
    const index = lowerBound(normalized);
    return index < entries.length && entries[index].startsWith(normalized);
  };

  const wordsWithPrefix = (prefix) => {
    const normalized = normalizeWord(prefix);
    const start = lowerBound(normalized);
    const matches = [];

    for (
      let index = start;
      index < entries.length && entries[index].startsWith(normalized);
      index += 1
    ) {
      matches.push(entries[index]);
    }

    return matches;
  };

  return Object.freeze({
    hasWord,
    hasPrefix,
    wordsWithPrefix,
    words: entries,
  });
};

