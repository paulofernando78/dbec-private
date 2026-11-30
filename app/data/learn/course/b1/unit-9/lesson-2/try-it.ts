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
              text: "We need to ",
            },
            {
              blank: ["come up with", "Come up with"],
            },
            {
              text: " a more practical solution.",
            },
          ],
        },
        {
          block: [
            {
              text: "We could ",
            },
            {
              blank: ["look into", "Look into"],
            },
            {
              text: " hiring temporary staff and ",
            },
            {
              blank: ["cut down on", "Cut down on"],
            },
            {
              text: " unnecessary meetings.",
            },
          ],
        },
      ],
    },
    {
      exercise: "correct",
      items: [
        {
          sentence: "I can’t keep up to all these new requests.",
          answer: "I can’t keep up with all these new requests.",
          explanation:
            "Keep up with is the complete phrasal verb; keep up to is not used with requests.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: [
            "meetings?",
            "unnecessary",
            "on",
            "down",
            "cut",
            "we",
            "don’t",
            "Why",
          ],
          answer: [
            "Why",
            "don’t",
            "we",
            "cut",
            "down",
            "on",
            "unnecessary",
            "meetings?",
          ],
        },
        {
          words: ["club.", "a", "join", "to", "is", "option", "One"],
          answer: ["One", "option", "is", "to", "join", "a", "club."],
        },
      ],
    },
  ],
} satisfies TryItData;
