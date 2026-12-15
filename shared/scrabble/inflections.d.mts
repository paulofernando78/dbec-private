export type InflectedFormDetailKind =
  | "plural"
  | "third-person singular"
  | "present participle"
  | "past"
  | "past participle"
  | "comparative"
  | "superlative";

export type InflectedFormDetail = {
  form: string;
  kinds: InflectedFormDetailKind[];
};

export function inflectedFormDetails(
  word: string,
  partOfSpeech?: string,
  knownWords?: ReadonlySet<string>,
): InflectedFormDetail[];

export function inflectedForms(
  word: string,
  partOfSpeech?: string,
  knownWords?: ReadonlySet<string>,
): string[];
