import type { TryItData } from "../../../lesson-step-types";

export const tryIt = {
  type: "try-it",
  slug: "try-it",
  label: "Try it",
  instruction:
    "Complete the gaps, correct or rewrite the cue sentence, then rebuild two full sentences without support.",
  tasks: [
    {
      exercise: "gap-fill",
      blocks: [
        {
          block: [
            {
              text: "I’d rather ",
            },
            {
              blank: ["not take", "Not take"],
            },
            {
              text: " either. I’d rather take a language course than study art.",
            },
          ],
        },
        {
          block: [
            {
              text: "I’d prefer ",
            },
            {
              blank: ["not to", "Not to"],
            },
            {
              text: " make a decision until tomorrow.",
            },
          ],
        },
      ],
    },
    {
      exercise: "transform",
      items: [
        {
          sentence:
            "I would like to work from home instead of commuting every day.",
          cue: "Rewrite with would rather … than …",
          answer: "I’d rather work from home than commute every day.",
          explanation:
            "Would rather + base verb + than + base verb contrasts two preferences.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: [
            "notes?",
            "take",
            "or",
            "discussion",
            "the",
            "lead",
            "rather",
            "you",
            "Would",
          ],
          answer: [
            "Would",
            "you",
            "rather",
            "lead",
            "the",
            "discussion",
            "or",
            "take",
            "notes?",
          ],
        },
        {
          words: [
            "hour.",
            "rush",
            "before",
            "finish",
            "and",
            "earlier",
            "start",
            "to",
            "prefer",
            "I’d",
          ],
          answer: [
            "I’d",
            "prefer",
            "to",
            "start",
            "earlier",
            "and",
            "finish",
            "before",
            "rush",
            "hour.",
          ],
        },
      ],
    },
  ],
} satisfies TryItData;
