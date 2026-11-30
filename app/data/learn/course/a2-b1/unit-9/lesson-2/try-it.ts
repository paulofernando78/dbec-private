import type { TryItData } from "../../../lesson-step-types";

export const tryIt = {
  type: "try-it",
  slug: "try-it",
  label: "Try it",
  instruction:
    "Complete the gaps, rewrite the cue sentence, then build two sentences.",
  tasks: [
    {
      exercise: "gap-fill",
      blocks: [
        {
          block: [
            {
              text: "If I get the internship, I ",
            },
            {
              blank: ["may work", "May work"],
            },
            {
              text: " with an international team.",
            },
          ],
        },
        {
          block: [
            {
              text: "If my English improves, I ",
            },
            {
              blank: ["might apply", "Might apply"],
            },
            {
              text: " for a position abroad.",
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
            "If I complete the design course, I qualify for an internship.",
          cue: "Rewrite with will in the result clause.",
          answer:
            "If I complete the design course, I’ll qualify for an internship.",
          explanation:
            "Use will + base verb in the result clause for a likely future consequence.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: [
            "day.",
            "every",
            "English",
            "practice",
            "I’ll",
            "team,",
            "that",
            "with",
            "work",
            "I",
            "If",
          ],
          answer: [
            "If",
            "I",
            "work",
            "with",
            "that",
            "team,",
            "I’ll",
            "practice",
            "English",
            "every",
            "day.",
          ],
        },
        {
          words: [
            "often.",
            "as",
            "family",
            "my",
            "see",
            "won’t",
            "I",
            "abroad,",
            "move",
            "I",
            "If",
          ],
          answer: [
            "If",
            "I",
            "move",
            "abroad,",
            "I",
            "won’t",
            "see",
            "my",
            "family",
            "as",
            "often.",
          ],
        },
      ],
    },
  ],
} satisfies TryItData;
