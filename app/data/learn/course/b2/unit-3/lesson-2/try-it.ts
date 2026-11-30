import type { TryItData } from "../../../lesson-step-types";

export const tryIt = {
  type: "try-it",
  slug: "try-it",
  label: "Try it",
  instruction:
    "Complete the gaps, rewrite the cue sentence, then rebuild two full sentences without support.",
  tasks: [
    {
      exercise: "gap-fill",
      blocks: [
        {
          block: [
            { text: "Harbor Point is a busy " },
            { blank: ["port town", "Port town"] },
            { text: ", while Greenfield is a quiet " },
            { blank: ["suburban town", "Suburban town"] },
            { text: "." },
          ],
        },
        {
          block: [
            { text: "It’s an " },
            { blank: ["exciting large modern", "Exciting large modern"] },
            { text: " city with excellent public transportation." },
          ],
        },
      ],
    },
    {
      exercise: "transform",
      items: [
        {
          sentence:
            "It’s a resort little picturesque town with year-round outdoor activities.",
          cue: "Put the modifiers before town in the correct order.",
          answer:
            "It’s a picturesque little resort town with year-round outdoor activities.",
          explanation: "Opinion comes before size, then type, then the noun.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: [
            "activities.",
            "outdoor",
            "year-round",
            "with",
            "town",
            "resort",
            "little",
            "picturesque",
            "a",
            "It’s",
          ],
          answer: [
            "It’s",
            "a",
            "picturesque",
            "little",
            "resort",
            "town",
            "with",
            "year-round",
            "outdoor",
            "activities.",
          ],
        },
        {
          words: [
            "life.",
            "of",
            "quality",
            "better",
            "a",
            "offers",
            "Greenfield",
            "size,",
            "smaller",
            "its",
            "Despite",
          ],
          answer: [
            "Despite",
            "its",
            "smaller",
            "size,",
            "Greenfield",
            "offers",
            "a",
            "better",
            "quality",
            "of",
            "life.",
          ],
        },
      ],
    },
  ],
} satisfies TryItData;
