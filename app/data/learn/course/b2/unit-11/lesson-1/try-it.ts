import type { TryItData } from "../../../lesson-step-types";

export const tryIt = {
  type: "try-it",
  slug: "try-it",
  label: "Try it",
  instruction:
    "Complete the gaps, rewrite the condition with “unless”, then rebuild two full sentences without support.",
  tasks: [
    {
      exercise: "gap-fill",
      blocks: [
        {
          block: [
            {
              text: "I wouldn’t keep it ",
            },
            {
              blank: ["unless there were", "Unless there were"],
            },
            {
              text: " no way to find the owner.",
            },
          ],
        },
        {
          block: [
            {
              text: "I would accept a reward ",
            },
            {
              blank: ["only if", "Only if"],
            },
            {
              text: " the owner genuinely offered one.",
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
            "I would keep the wallet if there were no way to find the owner.",
          cue: "Rewrite with “unless” and keep the same meaning.",
          answer:
            "I wouldn’t keep the wallet unless there were no way to find the owner.",
          explanation:
            "Unless means if not, so the result clause becomes negative.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: [
            "money.",
            "the",
            "needed",
            "really",
            "I",
            "if",
            "even",
            "police,",
            "the",
            "to",
            "it",
            "take",
            "I’d",
          ],
          answer: [
            "I’d",
            "take",
            "it",
            "to",
            "the",
            "police,",
            "even",
            "if",
            "I",
            "really",
            "needed",
            "the",
            "money.",
          ],
        },
        {
          words: [
            "owner.",
            "the",
            "find",
            "to",
            "way",
            "no",
            "were",
            "there",
            "unless",
            "it",
            "keep",
            "wouldn’t",
            "I",
          ],
          answer: [
            "I",
            "wouldn’t",
            "keep",
            "it",
            "unless",
            "there",
            "were",
            "no",
            "way",
            "to",
            "find",
            "the",
            "owner.",
          ],
        },
      ],
    },
  ],
} satisfies TryItData;
