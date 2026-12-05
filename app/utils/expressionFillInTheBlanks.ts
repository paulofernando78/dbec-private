import type { ContentToken, ContentValue, RichContent } from "@/helpers/content";

type DialogueLine = {
  speaker?: string;
  line: RichContent;
};

type FillBlankBlockItem = {
  text?: string;
  blank?: string;
};

type FillBlankBlock = {
  lineBreak?: boolean;
  block?: FillBlankBlockItem[];
};

type FillInTheBlanksExercise = {
  blocks: FillBlankBlock[];
};

type ChoiceQuestion = {
  question: string | RichContent;
  options: { option: string; isCorrect?: boolean }[];
};

const isToken = (value: ContentValue): value is ContentToken =>
  typeof value === "object" && value !== null;

const tokenText = (value: ContentValue): string => {
  if (typeof value === "string") return value;

  return value.part ?? "";
};

const openBlock = (block: FillBlankBlockItem[]): FillBlankBlock[] =>
  block.length ? [{ block, lineBreak: true }] : [];

/**
 * Builds a typed fill-in-the-blank exercise from the expressions highlighted in
 * a dialogue. Every line that highlights an expression becomes one block, so
 * students retype the idioms they have just heard.
 */
export function fillInTheBlanksFromDialogue(
  lines: DialogueLine[],
): FillInTheBlanksExercise {
  const blocks = lines.flatMap(({ speaker, line }) => {
    if (speaker !== undefined && !speaker.trim()) return [];

    const highlighted = line.some(
      (value) => isToken(value) && value.type === "mark",
    );

    if (!highlighted) return [];

    const block: FillBlankBlockItem[] = [];
    let buffer = "";
    let pendingSpace = false;

    const flushText = () => {
      if (!buffer) return;

      block.push({ text: buffer });
      buffer = "";
    };

    for (let index = 0; index < line.length; index += 1) {
      const value = line[index];

      if (isToken(value) && value.type === "mark") {
        let raw = value.part ?? "";
        let nextIndex = index + 1;

        // Two highlights separated only by spaces are one expression, such as
        // "by hook or" + " " + "by crook".
        while (nextIndex + 1 < line.length) {
          const separator = line[nextIndex];
          const next = line[nextIndex + 1];

          if (
            typeof separator !== "string" ||
            separator.trim() !== "" ||
            !isToken(next) ||
            next.type !== "mark"
          ) {
            break;
          }

          raw = `${raw.trimEnd()} ${(next.part ?? "").trimStart()}`;
          nextIndex += 2;
        }

        index = nextIndex - 1;

        const expression = raw.trim();
        const punctuation = /[.,!?;:…]+$/.exec(expression)?.[0] ?? "";
        const answer = punctuation
          ? expression.slice(0, -punctuation.length)
          : expression;

        if (!answer) continue;

        if (raw !== raw.trimStart() && buffer && !buffer.endsWith(" ")) {
          buffer += " ";
        }

        flushText();
        block.push({ blank: answer });

        if (punctuation) {
          block.push({ text: punctuation });
        }

        pendingSpace = raw !== raw.trimEnd();

        continue;
      }

      const text = tokenText(value);

      if (pendingSpace && text && !text.startsWith(" ")) {
        buffer += " ";
      }

      pendingSpace = false;
      buffer += text;
    }

    flushText();

    return openBlock(block);
  });

  return { blocks };
}

/**
 * Builds a typed fill-in-the-blank exercise from review questions that already
 * mark the missing word with underscores, using the correct option as answer.
 */
export function fillInTheBlanksFromQuestions(
  questions: ChoiceQuestion[],
): FillInTheBlanksExercise {
  const blocks = questions.flatMap(({ question, options }) => {
    const text =
      typeof question === "string"
        ? question
        : question.map(tokenText).join("");

    const missing = [...text.matchAll(/_{3,}/g)];

    if (missing.length === 0) return [];

    const answer = options.find(({ isCorrect }) => isCorrect)?.option?.trim();

    if (!answer) return [];

    const answers = missing.length > 1
      ? answer.split(/\s*(?:…|\.\.\.)\s*/)
      : [answer];

    if (answers.length !== missing.length) return [];

    const block: FillBlankBlockItem[] = [];
    let cursor = 0;

    missing.forEach((match, index) => {
      block.push({ text: text.slice(cursor, match.index) });
      block.push({ blank: answers[index] });
      cursor = match.index + match[0].length;
    });

    block.push({ text: text.slice(cursor) });

    return openBlock(block);
  });

  return { blocks };
}

export const hasFillInTheBlanks = (exercise: FillInTheBlanksExercise) =>
  exercise.blocks.length > 0;
