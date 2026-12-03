export type DictionaryExample = {
  enExample?: string;
  ptExample?: string;
};

export type DictionaryNote = {
  enNote?: string;
  ptNote?: string;
};

export type DictionaryImage = {
  src?: string;
  alt?: string;
};

export type DictionaryDefinition = {
  word: string;
  phonetics?: string;
  partOfSpeech?: string;
  enDefinition?: string;
  ptDefinition?: string;
  examples?: DictionaryExample[];
  synonyms?: string[] | string;
  antonyms?: string[] | string;
  seeAlso?: string[] | string;
  notes?: DictionaryNote[];
  imgs?: DictionaryImage[];
};

type DictionaryEntry = {
  definitions?: DictionaryDefinition[];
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
  const baseData = await loadData();
  const supplementalDefinitions = [
    ...flattenDictionaryDefinitions(businessOneDictionary),
    ...flattenDictionaryDefinitions(expressionsDictionary),
  ].filter((definition) =>
    definition.word.toLowerCase().startsWith(normalizedLetter),
  );

  return [
    ...(Array.isArray(baseData) ? baseData : [baseData]),
    { definitions: supplementalDefinitions },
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
    );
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

