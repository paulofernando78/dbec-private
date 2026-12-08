import type { AudiobookSentenceSegment } from "../index";

export const theBigBagMistakeSegments: Partial<
  Record<string, readonly (readonly AudiobookSentenceSegment[] | undefined)[]>
> = {};
