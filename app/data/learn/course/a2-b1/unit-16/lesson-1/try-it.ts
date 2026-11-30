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
              text: "She ",
            },
            {
              blank: ["asked me to submit", "Asked me to submit"],
            },
            {
              text: " the report before noon.",
            },
          ],
        },
        {
          block: [
            {
              text: "He ",
            },
            {
              blank: ["told me not to share", "Told me not to share"],
            },
            {
              text: " the access code.",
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
            "“Could you reserve the conference room?” the manager asked.",
          cue: "Report the request with asked me to.",
          answer: "The manager asked me to reserve the conference room.",
          explanation:
            "Report a polite request as ask + object + to + base verb.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: [
            "noon.",
            "before",
            "report",
            "the",
            "submit",
            "to",
            "me",
            "told",
            "She",
          ],
          answer: [
            "She",
            "told",
            "me",
            "to",
            "submit",
            "the",
            "report",
            "before",
            "noon.",
          ],
        },
        {
          words: [
            "code.",
            "access",
            "the",
            "share",
            "to",
            "not",
            "me",
            "asked",
            "He",
          ],
          answer: [
            "He",
            "asked",
            "me",
            "not",
            "to",
            "share",
            "the",
            "access",
            "code.",
          ],
        },
      ],
    },
  ],
} satisfies TryItData;
