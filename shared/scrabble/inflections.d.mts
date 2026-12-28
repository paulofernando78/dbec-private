export type InflectedFormDetailKind =
  | "plural"
  | "third-person singular"
  | "present participle"
  | "past"
  | "past participle"
  | "comparative"
  | "superlative";

export type InflectedFormOptions = {
  // Substantivo incontável no sentido do verbete: não gera plural.
  uncountable?: boolean;
};

export function inflectedFormDetails(
  word: string,
  partOfSpeech?: string,
  knownWords?: ReadonlySet<string>,
  options?: InflectedFormOptions,
): InflectedFormDetail[];

export function inflectedForms(
  word: string,
  partOfSpeech?: string,
  knownWords?: ReadonlySet<string>,
  options?: InflectedFormOptions,
): string[];
