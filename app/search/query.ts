import {
  compareDictionaryPartOfSpeech,
  type DictionaryDefinition,
} from "@/utils/loadDictionaryWord";

import { inflectedFormDetails } from "../../shared/scrabble/inflections.mjs";

import type { SearchItem, SearchResult } from "./types";

export const normalize = (value: string) =>
  value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

export const normalizeDictionaryTerm = (value: string) =>
  normalize(value)
    .replace(/[’‘]/g, "'")
    .replace(/[^a-z0-9']+/g, " ")
    .trim();

// Formas prováveis de uma palavra (plural, passado, gerúndio). É um stemmer
// mínimo, só para casar “planned” com “plan” e “studies” com “study”.
export const wordForms = (word: string) => {
  const forms = new Set([word]);
  if (!/^[a-z]{3,}$/.test(word)) return forms;
  const consonantY = /[^aeiou]y$/.test(word);
  forms.add(
    consonantY
      ? `${word.slice(0, -1)}ies`
      : /(?:s|x|z|ch|sh)$/.test(word)
        ? `${word}es`
        : `${word}s`,
  );
  forms.add(
    consonantY
      ? `${word.slice(0, -1)}ied`
      : word.endsWith("e")
        ? `${word}d`
        : `${word}ed`,
  );
  const ingBase = /[^eoy]e$/.test(word) ? word.slice(0, -1) : word;
  forms.add(`${ingBase}ing`);
  if (
    /[aeiou][^aeiouwxy]$/.test(word) &&
    /[^aeiou][aeiou][^aeiouwxy]$/.test(word)
  ) {
    forms.add(`${word}${word.at(-1)}ing`);
    forms.add(`${word}${word.at(-1)}ed`);
  }
  return forms;
};

export const searchWords = (text: string) =>
  [...text.matchAll(/[\p{L}\p{M}\p{N}]+(?:['’‘][\p{L}\p{M}\p{N}]+)*/gu)].map(
    (match) => ({
      index: match.index,
      text: match[0],
      word: normalizeDictionaryTerm(match[0]).replace(/'s$/, ""),
    }),
  );

const createSnippet = (text: string, forms: ReadonlySet<string>) => {
  const matchAt =
    searchWords(text).find(({ word }) => forms.has(word))?.index ?? 0;
  const start = Math.max(0, matchAt - 70);
  const end = Math.min(text.length, matchAt + 150);
  const prefix = start > 0 ? "…" : "";
  const suffix = end < text.length ? "…" : "";

  return `${prefix}${text.slice(start, end).trim()}${suffix}`;
};

export const searchSite = (
  query: string,
  index: readonly SearchItem[],
  limit = 12,
): SearchResult[] => {
  const terms = searchWords(query).map(({ word }) => word);
  if (!terms.length) return [];

  const phrase = terms.join(" ");
  const forms = terms.map(wordForms);
  const highlightForms = new Set(forms.flatMap((termForms) => [...termForms]));
  const titleRank = ({ title }: SearchItem) => {
    const normalizedTitle = searchWords(title)
      .map(({ word }) => word)
      .join(" ");
    if (normalizedTitle === phrase) return 0;
    if (` ${normalizedTitle} `.includes(` ${phrase} `)) return 1;
    return 2;
  };

  return index
    .filter((item) => {
      const words = new Set(
        searchWords(
          `${item.title} ${item.category} ${item.fullText ?? item.description} ${item.keywords ?? ""}`,
        ).map(({ word }) => word),
      );

      return forms.every((termForms) =>
        [...termForms].some((form) => words.has(form)),
      );
    })
    .sort((first, second) => titleRank(first) - titleRank(second))
    .slice(0, limit)
    .map((item) => ({
      ...item,
      snippet: createSnippet(
        item.fullText ?? `${item.description} ${item.keywords ?? ""}`,
        highlightForms,
      ),
    }));
};

// Entradas do dicionário para o termo digitado, nesta ordem:
// 1. palavra exata (os sentidos de “hit”, por exemplo);
// 2. phrasal verb que começa com o termo (“hit up”);
// 3. demais expressões que começam com o termo;
// 4. termo no meio de uma expressão;
// 5. formas flexionadas (plural/passado/gerúndio).
// Dentro de cada faixa a ordem é alfabética.
export const rankDictionaryMatches = (
  definitions: readonly DictionaryDefinition[],
  searchedWord: string,
  query: string,
  limit = Number.POSITIVE_INFINITY,
): DictionaryDefinition[] => {
  const forms = searchWords(query)
    .map(({ word }) => word)
    .map(wordForms);

  // Flexões (“lumps”, “took”) não viram card próprio: o card da palavra-base
  // já mostra plural, passado etc. Resolvemos a flexão para o verbete-base
  // (preferindo a classe de palavra cuja flexão gera essa forma). Se a base
  // não estiver no espaço carregado, mantemos o card da flexão.
  const resolveBase = (entry: DictionaryDefinition) => {
    if (!entry.baseWord) return entry;

    // Flexões com conteúdo próprio (sentidos, exemplos ou notas) aparecem
    // como card próprio; o card da palavra-base é acrescentado logo depois.
    if (entry.senses?.length || entry.examples?.length || entry.notes?.length) {
      return entry;
    }

    const baseWord = normalizeDictionaryTerm(entry.baseWord);
    const word = normalizeDictionaryTerm(entry.word);
    const candidates = definitions.filter(
      (item) =>
        !item.baseWord && normalizeDictionaryTerm(item.word) === baseWord,
    );
    if (!candidates.length) return entry;

    const matching = candidates.find((candidate) =>
      inflectedFormDetails(
        candidate.word,
        candidate.partOfSpeech ?? "",
        undefined,
        { uncountable: candidate.uncountable },
      ).some((detail) => detail.form === word),
    );
    return matching ?? candidates[0];
  };

  const matches = definitions
    .flatMap((entry) => {
      const word = normalizeDictionaryTerm(entry.word);
      const paddedWord = ` ${word} `;
      if (word === searchedWord) return [{ entry, rank: 0 }];
      if (word.startsWith(`${searchedWord} `)) {
        const isPhrasalVerb = normalize(entry.partOfSpeech ?? "").includes(
          "phrasal verb",
        );
        return [{ entry, rank: isPhrasalVerb ? 1 : 2 }];
      }
      if (paddedWord.includes(` ${searchedWord} `))
        return [{ entry, rank: 3 }];

      const words = searchWords(entry.word);
      if (
        forms.length > 0 &&
        words.some((_, index) =>
          forms.every((termForms, offset) =>
            termForms.has(words[index + offset]?.word ?? ""),
          ),
        )
      ) {
        return [{ entry, rank: 4 }];
      }

      return [];
    })
    .map(({ entry, rank }) => ({ entry: resolveBase(entry), rank }));

  matches.sort(
    (a, b) =>
      a.rank - b.rank ||
      a.entry.word.localeCompare(b.entry.word, "en") ||
      compareDictionaryPartOfSpeech(a.entry, b.entry),
  );

  const unique = new Map<string, DictionaryDefinition>();
  // O mesmo verbete pode ter mais de um sentido (ou mais de uma classe, como
  // “dollop” noun/verb) e uma flexão pode dividir a grafia com uma palavra
  // comum (“saw”), por isso a chave inclui classe de palavra e verbo base.
  // A pronúncia também entra na chave: “row” /roʊ/ e “row” /raʊ/ são cards
  // diferentes, mesmo com a mesma classe gramatical.
  const entryKey = (entry: DictionaryDefinition) => {
    const word = normalize(entry.word);
    const pronunciation = normalize(entry.phonetics ?? "");
    const partOfSpeech = normalize(entry.partOfSpeech ?? "");
    return entry.baseWord
      ? `${word}|${pronunciation}|${normalizeDictionaryTerm(entry.baseWord)}|${partOfSpeech}`
      : `${word}|${pronunciation}|${partOfSpeech}`;
  };

  for (const { entry } of matches) {
    const key = entryKey(entry);
    if (!unique.has(key)) unique.set(key, entry);
  }

  // Uma flexão (“took”) aponta para a palavra-base (“take”): o verbete do
  // base entra logo depois dela, para o aluno ver o significado completo antes
  // de qualquer outro resultado e sem depender do limite de cartões.
  const ordered: DictionaryDefinition[] = [];
  const emitted = new Set<string>();

  for (const entry of unique.values()) {
    const key = entryKey(entry);
    if (emitted.has(key)) continue;

    emitted.add(key);
    ordered.push(entry);

    if (!entry.baseWord) continue;

    const base = definitions.find(
      (item) =>
        normalizeDictionaryTerm(item.word) ===
        normalizeDictionaryTerm(entry.baseWord ?? ""),
    );
    if (!base) continue;

    const baseKey = entryKey(base);
    if (emitted.has(baseKey)) continue;

    emitted.add(baseKey);
    ordered.push(base);
  }

  return ordered.slice(0, limit);
};
