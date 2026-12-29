//! Layout tokens
// icons
// audio
// bullet
// lineBreak

//! Content tokens`
// bold
// italic
// mark
// underline
// boldMark
// phonetics
// portuguese
// example

//! Builders
// baseToken
// content

export type TokenType =
  | "bold"
  | "strong"
  | "italic"
  | "stressed"
  | "mark"
  | "attentionMark"
  | "answerMark"
  | "underline"
  | "bold-mark"
  | "partOfSpeech"
  | "phonetics"
  | "portuguese"
  | "bold-portuguese"
  | "portuguese-bold"
  | "connector";

export type ContentToken = {
  part?: string;
  /** Conteúdo formatado dentro de um token, como um `answerMark` que envolve `mark`/`underline`. */
  parts?: ContentValue[];
  type?: TokenType;
  icons?: string[];
  audio?: string;
  bullet?: boolean;
  lineBreak?: boolean;
  /** Número mostrado no selo de um `answerMark` (número da pergunta). */
  number?: number;
};

export type ContentValue = string | ContentToken;
export type RichContent = ContentValue[];

export type BaseTokenProps = {
  icons?: string[];
  audio?: string;
  audioSrc?: string;
  bullet?: boolean;
  parts?: ContentValue[];
  phonetics?: string;
  connector?: string;
  lineBreak?: boolean;
};

//! Layout tokens
export function baseToken({
  icons = [],
  audio,
  audioSrc,
  bullet = true,
  parts = [],
  phonetics,
  connector,
  lineBreak,
}: BaseTokenProps): ContentValue[] {
  const blocks: ContentValue[] = [];

  if (icons.length) {
    blocks.push({ icons });
  }

  if (audio || audioSrc) {
    blocks.push({ audio: audio ?? audioSrc });
  }

  if (bullet) {
    blocks.push({ bullet: true });
  }

  blocks.push(...parts);

  if (phonetics) {
    blocks.push({ part: phonetics, type: "phonetics" });
    blocks.push({ part: " " });
  }

  if (connector) {
    blocks.push({ part: connector, type: "connector" });
  }

  if (lineBreak) {
    blocks.push({ lineBreak: true });
  }

  return blocks;
}

//! Tokens

// Icon
export const icon = (name: string): ContentToken => ({
  icons: [name],
});

// audio
export const audio = (src: string): ContentToken => ({
  audio: src,
});

export const wordAudio = (file: string): string => {
  const first = file?.[0]?.toLowerCase();

  if (!first || !/[a-z]/.test(first)) {
    return `/media/audio/dictionary/${file}`;
  }

  return `/media/audio/dictionary/${first}/${file}`;
};

// bold
export const bold = (text: string): ContentToken => ({
  part: text,
  type: "bold",
});

// bold
export const italic = (text: string): ContentToken => ({
  part: text,
  type: "italic",
});

// mark
export const stressed = (text: string): ContentToken => ({
  part: text,
  type: "stressed",
});

// mark
export const mark = (text: string): ContentToken => ({
  part: text,
  type: "mark",
});

export const attentionMark = (text: string): ContentToken => ({
  part: text,
  type: "attentionMark",
});

// answer mark
export const answerMark = (
  text: string | RichContent,
  number?: number,
): ContentToken =>
  typeof text === "string"
    ? { part: text, type: "answerMark", number }
    : { parts: text, type: "answerMark", number };

// underline
export const underline = (text: string): ContentToken => ({
  part: text,
  type: "underline",
});

// bold mark
export const boldMark = (text: string): ContentToken => ({
  part: text,
  type: "bold-mark",
});

// phonetics
export const phonetics = (text: string): ContentToken => ({
  part: text,
  type: "phonetics",
});

export const example = (text: string): ContentToken => ({
  part: ` ${text}`,
  bullet: true,
});

// portuguese
export const portuguese = (text: string): ContentToken => ({
  part: text,
  type: "portuguese",
});

// portuguese
export const connector = (text: string): ContentToken => ({
  part: text,
  type: "connector",
});

//! Builders
export const content = ({
  icons = [],
  ...opts
}: BaseTokenProps): ContentValue[] =>
  baseToken({
    icons,
    ...opts,
    bullet: false,
  });

export const attention = ({
  icons = [],
  ...opts
}: BaseTokenProps): ContentValue[] =>
  baseToken({
    ...opts,
    icons: ["attention", ...icons],
    bullet: false,
  });

export const word = (opts: BaseTokenProps): ContentValue[] =>
  baseToken({
    ...opts,
  });

export const wordRowList = (opts: BaseTokenProps): ContentValue[] =>
  baseToken({
    bullet: true,
    ...opts,
  });

export const wordColumnList = (opts: BaseTokenProps): ContentValue[] =>
  baseToken({
    ...opts,
    bullet: false,
  });

export type WordComparisonProps = {
  left: BaseTokenProps;
  right: BaseTokenProps;
};

export const wordVariant = ({
  left,
  right,
}: WordComparisonProps): ContentValue[] => [
  ...wordRowList({ ...left, bullet: false }),
  {
    part: "or ",
    type: "connector",
  },
  ...wordRowList({ ...right, bullet: false }),
];
export const wordComparison = ({
  left,
  right,
}: WordComparisonProps): ContentValue[] => [
  ...wordRowList({ ...left, bullet: false }),
  {
    part: "vs. ",
    type: "connector",
  },
  ...wordRowList({ ...right, bullet: false }),
];

export const dictionary = (file: string): string => {
  const first = file?.[0]?.toLowerCase();

  return `/media/images/dictionary/${first}/${file}`;
};

export const lineBreak = (): ContentToken => ({
  lineBreak: true,
});

export const spacer = () =>
  ({
    type: "spacer",
  }) as const;
