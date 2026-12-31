import {
  inflectedFormDetails,
  type InflectedFormDetailKind,
} from "../../shared/scrabble/inflections.mjs";

export type DictionaryExample = {
  enExample?: string;
  ptExample?: string;
  img?: DictionaryImage;
};

export type DictionaryNote = {
  enNote?: string;
  ptNote?: string;
};

export type DictionarySense = {
  enDefinition?: string;
  ptDefinition?: string;
  examples?: DictionaryExample[];
};

export type DictionaryImage = {
  src?: string;
  alt?: string;
};

// O verbete aceita uma imagem única (`"imgs": { "src": "", "alt": "" }`,
// declarada depois de `ptDefinition` e antes de `examples`, ou depois de
// `seeAlso`) ou a lista usada pelos verbetes que têm mais de uma imagem.
export type DictionaryImages = DictionaryImage | DictionaryImage[];

// `seeAlso` normalmente é só a lista de termos (string ou string[]). Também
// aceita um objeto com os termos em `words` e uma galeria própria em `imgs`,
// exibida logo abaixo da linha “see also”.
export type DictionarySeeAlso =
  | string
  | string[]
  | {
      words?: string | string[];
      imgs?: DictionaryImages;
    };

// Normaliza `imgs` para lista, já que o mesmo campo aparece nos dois formatos.
export const dictionaryImages = (
  entry?: { imgs?: DictionaryImages } | null,
): DictionaryImage[] => {
  const images = entry?.imgs;
  if (!images) return [];
  return Array.isArray(images) ? images.filter(Boolean) : [images];
};

export const dictionarySeeAlsoWords = (
  entry?: Pick<DictionaryDefinition, "seeAlso"> | null,
): string[] => {
  const seeAlso = entry?.seeAlso;
  if (!seeAlso) return [];

  const words =
    typeof seeAlso === "string" || Array.isArray(seeAlso)
      ? seeAlso
      : seeAlso.words;

  if (Array.isArray(words)) return words.filter(Boolean);
  return words ? [words] : [];
};

export const dictionarySeeAlsoImages = (
  entry?: Pick<DictionaryDefinition, "seeAlso"> | null,
): DictionaryImage[] => {
  const seeAlso = entry?.seeAlso;
  if (!seeAlso || typeof seeAlso === "string" || Array.isArray(seeAlso)) {
    return [];
  }
  return dictionaryImages({ imgs: seeAlso.imgs });
};

export type DictionaryInflections = Partial<
  Record<InflectedFormDetailKind, string>
>;

// Flexões regulares/irregulares do verbete para exibir no card (plural dos
// substantivos; 3ª pessoa, progressivo, passado e particípio dos verbos).
export const dictionaryInflections = (
  entry?: Pick<
    DictionaryDefinition,
    "word" | "partOfSpeech" | "uncountable"
  > | null,
): DictionaryInflections => {
  if (!entry?.word) return {};

  const byKind = new Map<InflectedFormDetailKind, string[]>();

  for (const detail of inflectedFormDetails(
    entry.word,
    entry.partOfSpeech ?? "",
    undefined,
    { uncountable: entry.uncountable },
  )) {
    for (const kind of detail.kinds) {
      const forms = byKind.get(kind);
      if (!forms) byKind.set(kind, [detail.form]);
      else if (!forms.includes(detail.form)) forms.push(detail.form);
    }
  }

  return Object.fromEntries(
    [...byKind.entries()].map(([kind, forms]) => [kind, forms.join(", ")]),
  ) as DictionaryInflections;
};

export type DictionaryUkSpelling = {
  word?: string;
  phonetics?: string;
};

export type DictionaryDefinition = {
  word: string;
  // Quando o verbete é uma flexão (“took”, “taken”), guarda o verbo base
  // (“take”) para a busca também exibir o significado completo dele.
  baseWord?: string;
  phonetics?: string;
  partOfSpeech?: string;
  // Substantivo incontável no sentido do verbete: não gera plural.
  uncountable?: boolean;
  // Verbo estativo (stative): não gera o present participle/progressive.
  stative?: boolean;
  // Grafia ou pronúncia britânica quando difere da palavra principal,
  // exibida no card (“UK colour /ˈkʌl.ə/” ou “UK /ˈɡær.ɑːʒ/”).
  ukSpelling?: DictionaryUkSpelling;
  enDefinition?: string;
  ptDefinition?: string;
  // Significados diferentes da mesma palavra com a mesma pronúncia e classe
  // gramatical. Cada sentido é exibido como um item de lista com os próprios
  // exemplos; pronúncias ou classes diferentes viram verbetes separados.
  senses?: DictionarySense[];
  examples?: DictionaryExample[];
  synonyms?: string[] | string;
  antonyms?: string[] | string;
  seeAlso?: DictionarySeeAlso;
  notes?: DictionaryNote[];
  imgs?: DictionaryImages;
};

// Ordem de exibição quando a mesma palavra tem mais de um verbete: substantivo,
// verbo e depois as demais classes. Variações como “plural noun”, “phrasal
// verb” ou “modal verb” contam pela classe principal.
const dictionaryPartOfSpeechOrder = [
  ["noun"],
  ["verb", "verbs"],
  ["adjective"],
  ["adverb"],
  ["pronoun"],
  ["determiner"],
  ["article"],
  ["number"],
  ["preposition"],
  ["conjunction"],
  ["interjection", "exclamation"],
  ["prefix"],
  ["abbreviation"],
  ["phrase"],
  ["expression"],
  ["idiom"],
  ["proverb"],
];

export const dictionaryPartOfSpeechRank = (partOfSpeech?: string): number => {
  const tokens = (partOfSpeech ?? "")
    .toLowerCase()
    .split(/[^a-z]+/)
    .filter(Boolean);

  const rank = dictionaryPartOfSpeechOrder.findIndex((group) =>
    group.some((term) => tokens.includes(term)),
  );

  return rank === -1 ? dictionaryPartOfSpeechOrder.length : rank;
};

export const compareDictionaryPartOfSpeech = (
  a: Pick<DictionaryDefinition, "partOfSpeech">,
  b: Pick<DictionaryDefinition, "partOfSpeech">,
): number =>
  dictionaryPartOfSpeechRank(a.partOfSpeech) -
    dictionaryPartOfSpeechRank(b.partOfSpeech) ||
  (a.partOfSpeech ?? "").localeCompare(b.partOfSpeech ?? "", "en");

type DictionaryEntry = {
  source?: string;
  definitions?: DictionaryDefinition[];
};

// Os grupos marcados com source "enable2k" guardam a lista de palavras gerais
// usada pelo Scrabble. Elas não têm definição nem tradução, então ficam fora
// das telas e buscas do dicionário do curso.
const WORD_LIST_SOURCE = "enable2k";

const withoutWordListGroups = (data: unknown): unknown[] => {
  const groups = (Array.isArray(data) ? data : [data]) as DictionaryEntry[];
  return groups.filter((group) => group?.source !== WORD_LIST_SOURCE);
};

const normalizeDictionaryWord = (word: string) =>
  word
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();

const dictionaryLetters = import.meta.glob<unknown>(
  "../data/dictionary/[a-z].json",
  { import: "default" },
) as Record<string, () => Promise<unknown>>;

type IrregularVerbFormData = {
  form?: string;
  kind?: string;
  phonetics?: string;
};

type IrregularVerbData = {
  base?: string;
  forms?: IrregularVerbFormData[];
};

const inflectionKindOrder: InflectedFormDetailKind[] = [
  "plural",
  "third-person singular",
  "present participle",
  "past",
  "past participle",
  "comparative",
  "superlative",
];

const inflectionLabels: Record<
  InflectedFormDetailKind,
  {
    partOfSpeech: string;
    en: string;
    pt: string;
    enNoun: "verb" | "adjective" | null;
    ptNoun: "verbo" | "adjetivo" | null;
  }
> = {
  plural: {
    partOfSpeech: "plural",
    en: "plural",
    pt: "o plural",
    enNoun: null,
    ptNoun: null,
  },
  "third-person singular": {
    partOfSpeech: "third-person singular",
    en: "third-person singular",
    pt: "a terceira pessoa do singular",
    enNoun: "verb",
    ptNoun: "verbo",
  },
  "present participle": {
    partOfSpeech: "present participle",
    en: "present participle",
    pt: "o particípio presente",
    enNoun: "verb",
    ptNoun: "verbo",
  },
  past: {
    partOfSpeech: "past tense",
    en: "past tense",
    pt: "o passado",
    enNoun: "verb",
    ptNoun: "verbo",
  },
  "past participle": {
    partOfSpeech: "past participle",
    en: "past participle",
    pt: "o particípio passado",
    enNoun: "verb",
    ptNoun: "verbo",
  },
  comparative: {
    partOfSpeech: "comparative",
    en: "comparative",
    pt: "o comparativo",
    enNoun: "adjective",
    ptNoun: "adjetivo",
  },
  superlative: {
    partOfSpeech: "superlative",
    en: "superlative",
    pt: "o superlativo",
    enNoun: "adjective",
    ptNoun: "adjetivo",
  },
};

const capitalize = (value: string) =>
  value ? `${value[0].toUpperCase()}${value.slice(1)}` : value;

const joinWith = (items: readonly string[], conjunction: string) =>
  items.length <= 1
    ? (items[0] ?? "")
    : `${items.slice(0, -1).join(", ")} ${conjunction} ${items.at(-1)}`;

// Constrói verbetes de flexão (“teeth — plural of tooth”, “took — past tense
// of take”) sempre com `baseWord`, para a busca exibir também a palavra-base.
const buildInflectionDefinition = ({
  word,
  baseWord,
  kinds,
  phonetics,
}: {
  word: string;
  baseWord: string;
  kinds: readonly InflectedFormDetailKind[];
  phonetics?: string;
}): DictionaryDefinition => {
  const sortedKinds = inflectionKindOrder.filter((kind) =>
    kinds.includes(kind),
  );
  const labels = sortedKinds.map((kind) => inflectionLabels[kind]);
  const en = joinWith(
    labels.map((label) => label.en),
    "and",
  );
  const pt = joinWith(
    labels.map((label) => label.pt),
    "e",
  );
  const sameNoun = (key: "enNoun" | "ptNoun") => {
    const noun = labels[0]?.[key];
    return Boolean(noun) && labels.every((label) => label[key] === noun);
  };
  const enNoun = sameNoun("enNoun") ? labels[0].enNoun : null;
  const ptNoun = sameNoun("ptNoun") ? labels[0].ptNoun : null;

  return {
    word,
    baseWord,
    ...(phonetics ? { phonetics } : {}),
    partOfSpeech: `${en} of “${baseWord}”`,
    enDefinition: `The ${en} ${enNoun ? `of the ${enNoun} ` : "of "}“${baseWord}”.`,
    ptDefinition: `${capitalize(pt)} ${ptNoun ? `do ${ptNoun} ` : "de "}“${baseWord}”.`,
    seeAlso: [baseWord],
  };
};

const inflectionKey = (word: string, baseWord: string) =>
  `${normalizeDictionaryWord(word)}|${normalizeDictionaryWord(baseWord)}`;

// Constrói, a partir da tabela de verbos irregulares, verbetes como “took —
// past tense of take”, com a transcrição fonética e o tempo verbal exatos.
const buildIrregularVerbDefinitions = (
  groups: readonly IrregularVerbData[],
): DictionaryDefinition[] => {
  const byForm = new Map<
    string,
    {
      word: string;
      base: string;
      kinds: Set<"past" | "past participle">;
      phonetics?: string;
    }
  >();

  for (const group of groups) {
    const base = group.base?.trim().toLowerCase();
    if (!base) continue;

    for (const form of group.forms ?? []) {
      const word = form.form?.trim().toLowerCase();
      if (!word || word === base) continue;

      const kind =
        form.kind === "past participle" ? "past participle" : "past";
      const key = inflectionKey(word, base);
      const current = byForm.get(key);

      if (current) {
        current.kinds.add(kind);
        current.phonetics ||= form.phonetics;
        continue;
      }

      byForm.set(key, {
        word,
        base,
        kinds: new Set([kind]),
        phonetics: form.phonetics,
      });
    }
  }

  return [...byForm.values()].map(({ word, base, kinds, phonetics }) =>
    buildInflectionDefinition({
      word,
      baseWord: base,
      kinds: [...kinds],
      phonetics,
    }),
  );
};

const irregularInflectionDefinitions = buildIrregularVerbDefinitions(
  irregularVerbs as IrregularVerbData[],
);

const irregularInflectionKeys = new Set(
  irregularInflectionDefinitions.map((definition) =>
    inflectionKey(definition.word, definition.baseWord ?? ""),
  ),
);

const irregularInflectionsByLetter = new Map<
  string,
  DictionaryDefinition[]
>();

const irregularInflectionsForLetter = (letter: string) => {
  let definitions = irregularInflectionsByLetter.get(letter);
  if (!definitions) {
    definitions = irregularInflectionDefinitions.filter((definition) =>
      definition.word.startsWith(letter),
    );
    irregularInflectionsByLetter.set(letter, definitions);
  }
  return definitions;
};

const inflectionBasePattern =
  /\b(?:plural|past|past tense|past and past participle|past participle|third-person singular|present participle|comparative|superlative)\s+of\s+(?:the\s+)?(?:verb\s+|adjective\s+|noun\s+)?[“"']?([a-z][a-z'-]*)/i;

const looksLikeInflectionDefinition = (definition: DictionaryDefinition) =>
  Boolean(definition.baseWord) ||
  inflectionBasePattern.test(definition.partOfSpeech ?? "") ||
  inflectionBasePattern.test(definition.enDefinition ?? "");

// Muitos verbetes antigos já descrevem uma flexão no texto (“past tense of
// ask”) sem declarar a palavra-base. A busca usa `baseWord` para mostrar o
// verbete completo, então ele é extraído aqui uma vez.
const withDerivedBaseWord = (
  definition: DictionaryDefinition,
): DictionaryDefinition => {
  if (definition.baseWord) return definition;

  const match =
    inflectionBasePattern.exec(`${definition.partOfSpeech ?? ""} `) ??
    inflectionBasePattern.exec(definition.enDefinition ?? "");
  if (!match?.[1]) return definition;

  const baseWord = match[1].toLowerCase();
  return baseWord === normalizeDictionaryWord(definition.word)
    ? definition
    : { ...definition, baseWord };
};

const generatedInflectionsByLetter = new Map<
  string,
  DictionaryDefinition[]
>();

const generatedInflectionsForLetter = (
  letter: string,
  baseData: unknown,
): DictionaryDefinition[] => {
  const cached = generatedInflectionsByLetter.get(letter);
  if (cached) return cached;

  const rawDefinitions = flattenDictionaryDefinitions(baseData);
  const knownWords = new Set(
    rawDefinitions
      .map((definition) => normalizeDictionaryWord(definition.word))
      .filter(Boolean),
  );
  const rawInflectionKeys = new Set(
    rawDefinitions
      .filter((definition) => definition.baseWord)
      .map((definition) =>
        inflectionKey(definition.word, definition.baseWord ?? ""),
      ),
  );
  const generated = new Map<string, DictionaryDefinition>();

  for (const definition of irregularInflectionsForLetter(letter)) {
    const key = inflectionKey(definition.word, definition.baseWord ?? "");
    if (rawInflectionKeys.has(key) || generated.has(key)) continue;
    generated.set(key, definition);
  }

  for (const definition of rawDefinitions) {
    if (
      definition.baseWord ||
      looksLikeInflectionDefinition(definition) ||
      definition.word.includes(" ")
    ) {
      continue;
    }

    const base = definition.word.trim().toLowerCase();
    for (const detail of inflectedFormDetails(
      base,
      definition.partOfSpeech,
      knownWords,
      { uncountable: definition.uncountable },
    )) {
      // Forma que já tem verbete próprio não recebe um segundo cartão igual.
      if (knownWords.has(detail.form)) continue;

      const key = inflectionKey(detail.form, base);
      if (
        rawInflectionKeys.has(key) ||
        irregularInflectionKeys.has(key) ||
        generated.has(key)
      ) {
        continue;
      }
      generated.set(
        key,
        buildInflectionDefinition({
          word: detail.form,
          baseWord: base,
          kinds: detail.kinds,
        }),
      );
    }
  }

  const definitions = [...generated.values()];
  generatedInflectionsByLetter.set(letter, definitions);
  return definitions;
};

export const nonAlphabeticDictionaryDefinitions = () => [
  ...flattenDictionaryDefinitions(businessOneDictionary),
  ...flattenDictionaryDefinitions(expressionsDictionary),
].filter((definition) => !/^[a-z]/i.test(definition.word));

export const loadDictionaryLetter = async (
  letter: string,
): Promise<unknown> => {
  const normalizedLetter = letter.toLowerCase();
  const loadData = dictionaryLetters[`../data/dictionary/${normalizedLetter}.json`];

  if (!loadData) throw new Error(`Dictionary letter not found: ${normalizedLetter}`);
  const visibleBaseData = withoutWordListGroups(await loadData());
  const supplementalDefinitions = [
    ...flattenDictionaryDefinitions(businessOneDictionary),
    ...flattenDictionaryDefinitions(expressionsDictionary),
  ].filter((definition) =>
    definition.word.toLowerCase().startsWith(normalizedLetter),
  );
  const inflections = generatedInflectionsForLetter(
    normalizedLetter,
    visibleBaseData,
  );

  return [
    ...visibleBaseData,
    { definitions: supplementalDefinitions },
    ...(inflections.length ? [{ definitions: inflections }] : []),
  ];
};

export const flattenDictionaryDefinitions = (
  data: unknown,
): DictionaryDefinition[] => {
  const entries = (Array.isArray(data) ? data : [data]) as DictionaryEntry[];

  return entries
    .flatMap((entry) => entry?.definitions || [])
    .filter(
      (definition): definition is DictionaryDefinition =>
        typeof definition?.word === "string",
    )
    .map(withDerivedBaseWord);
};

const dictionaryAlphabet = [..."abcdefghijklmnopqrstuvwxyz"];

// Todo o material de consulta de um termo: a letra inicial e, quando vale a
// pena, as outras letras. A regra de “carregar o dicionário inteiro” vive aqui,
// num lugar só, para a busca e a página da palavra não divergirem.
export const loadDictionarySearchSpace = async (
  term: string,
): Promise<DictionaryDefinition[]> => {
  const firstLetter = term[0];

  if (!firstLetter) return [];

  const initialLetter = /[a-z]/.test(firstLetter) ? firstLetter : "a";
  const definitions = flattenDictionaryDefinitions(
    await loadDictionaryLetter(initialLetter),
  );

  // Busca de 1–2 letras fica na letra inicial: carregar as 26 para cada tecla
  // não compensa.
  if (term.length < 3 && initialLetter === firstLetter) return definitions;

  const otherLetters = await Promise.allSettled(
    dictionaryAlphabet
      .filter((letter) => letter !== initialLetter)
      .map(loadDictionaryLetter),
  );

  for (const result of otherLetters) {
    if (result.status === "fulfilled") {
      definitions.push(...flattenDictionaryDefinitions(result.value));
    }
  }

  if (initialLetter !== firstLetter) {
    definitions.push(...nonAlphabeticDictionaryDefinitions());
  }

  return definitions;
};

export const loadDictionaryWord = async (
  word: string,
): Promise<DictionaryDefinition | null> => {
  if (!word) return null;

  const normalizedWord = normalizeDictionaryWord(word);
  const firstLetter = normalizedWord[0];
  if (!firstLetter) return null;

  const findWord = (value: unknown) => flattenDictionaryDefinitions(value).find(
    (item) => normalizeDictionaryWord(item.word) === normalizedWord,
  );
  const hasLetterFile = /[a-z]/.test(firstLetter);
  if (!hasLetterFile) {
    const supplementalMatch = [
      ...flattenDictionaryDefinitions(businessOneDictionary),
      ...flattenDictionaryDefinitions(expressionsDictionary),
    ].find((item) => normalizeDictionaryWord(item.word) === normalizedWord);
    if (supplementalMatch) return supplementalMatch;
  }

  if (hasLetterFile) {
    const match = findWord(await loadDictionaryLetter(firstLetter));
    if (match) return match;
  }

  // Some older entries live in a letter file that does not match their first word.
  const otherLetters = await Promise.all(
    dictionaryAlphabet
      .filter((letter) => !hasLetterFile || letter !== firstLetter)
      .map(loadDictionaryLetter),
  );
  return otherLetters.map(findWord).find(Boolean) || null;
};

const dictionaryDefinitionsByLetter = new Map<
  string,
  Promise<DictionaryDefinition[]>
>();

const loadDictionaryDefinitionsForLetter = (letter: string) => {
  const normalizedLetter = letter.toLowerCase();
  let definitions = dictionaryDefinitionsByLetter.get(normalizedLetter);
  if (!definitions) {
    definitions = loadDictionaryLetter(normalizedLetter).then(
      flattenDictionaryDefinitions,
    );
    dictionaryDefinitionsByLetter.set(normalizedLetter, definitions);
  }
  return definitions;
};

const dictionaryPhoneticsCache = new Map<
  string,
  Promise<string | undefined>
>();

const findDictionaryPhonetics = async (
  normalizedWord: string,
): Promise<string | undefined> => {
  const firstLetter = normalizedWord[0];
  if (!firstLetter) return undefined;

  const findIn = (definitions: readonly DictionaryDefinition[]) =>
    definitions.find(
      (item) => normalizeDictionaryWord(item.word) === normalizedWord,
    )?.phonetics;

  if (/[a-z]/.test(firstLetter)) {
    return findIn(await loadDictionaryDefinitionsForLetter(firstLetter));
  }

  return findIn([
    ...flattenDictionaryDefinitions(businessOneDictionary),
    ...flattenDictionaryDefinitions(expressionsDictionary),
  ]);
};

/**
 * Procura a transcrição fonética de uma palavra no dicionário. Diferente de
 * `loadDictionaryWord`, não varre as 26 letras quando não encontra: a busca de
 * phonetics do player de audiobooks só precisa da letra inicial.
 */
export const loadDictionaryPhonetics = (
  word: string,
): Promise<string | undefined> => {
  const normalizedWord = normalizeDictionaryWord(word);
  if (!normalizedWord) return Promise.resolve(undefined);

  let phonetics = dictionaryPhoneticsCache.get(normalizedWord);
  if (!phonetics) {
    phonetics = findDictionaryPhonetics(normalizedWord).catch(() => undefined);
    dictionaryPhoneticsCache.set(normalizedWord, phonetics);
  }
  return phonetics;
};
import businessOneDictionary from "@/data/dictionary/business-1.generated.json";
import expressionsDictionary from "@/data/dictionary/expressions.generated.json";
import irregularVerbs from "@/data/dictionary/irregular-verbs.json";

