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
              blank: [
                "What shapes a first impression",
                "what shapes a first impression",
              ],
            },
            {
              text: " is often the ",
            },
            {
              blank: ["coherence", "Coherence"],
            },
            {
              text: " between appearance, posture, and speech.",
            },
          ],
        },
        {
          block: [
            {
              blank: ["What struck me wasn’t", "what struck me wasn’t"],
            },
            {
              text: " how formally she was dressed, ",
            },
            {
              blank: ["but", "But"],
            },
            {
              text: " how completely ",
            },
            {
              blank: ["at ease", "At ease"],
            },
            {
              text: " she seemed.",
            },
          ],
        },
      ],
    },
    {
      exercise: "transform",
      items: [
        {
          sentence: "The thing that struck me was her posture.",
          cue: "Rewrite as a what-cleft.",
          answer: "What struck me was her posture.",
          explanation:
            "A what-cleft puts the focus on the information after what.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: [
            "assurance.",
            "it’s",
            "authority;",
            "create",
            "that",
            "clothes",
            "expensive",
            "isn’t",
            "It",
          ],
          answer: [
            "It",
            "isn’t",
            "expensive",
            "clothes",
            "that",
            "create",
            "authority;",
            "it’s",
            "assurance.",
          ],
        },
        {
          words: [
            "worn.",
            "is",
            "it",
            "which",
            "with",
            "confidence",
            "the",
            "is",
            "remember",
            "people",
            "What",
          ],
          answer: [
            "What",
            "people",
            "remember",
            "is",
            "the",
            "confidence",
            "with",
            "which",
            "it",
            "is",
            "worn.",
          ],
        },
      ],
    },
  ],
} satisfies TryItData;
