import type { TryItData } from "../../../lesson-step-types";

export const tryIt = {
  type: "try-it",
  slug: "try-it",
  label: "Try it",
  instruction:
    "Complete the gaps, rewrite the sentence as a mixed conditional, then rebuild two full sentences without support.",
  tasks: [
    {
      exercise: "gap-fill",
      blocks: [
        {
          block: [
            {
              text: "If I ",
            },
            {
              blank: ["hadn’t been", "Hadn’t been"],
            },
            {
              text: " so careless, I ",
            },
            {
              blank: ["would still have", "Would still have"],
            },
            {
              text: " my wallet.",
            },
          ],
        },
        {
          block: [
            {
              text: "The experience made me more ",
            },
            {
              blank: ["self-reliant", "Self-reliant"],
            },
            {
              text: ", self-assured, and culturally aware.",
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
            "Because I didn’t research the route, I’m dealing with a replacement passport now.",
          cue: "Rewrite with an unreal past condition and its present result.",
          answer:
            "If I’d researched the route, I wouldn’t be dealing with a replacement passport now.",
          explanation:
            "Use if plus the past perfect for the past cause and would be + verb-ing for the present result.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: [
            "now.",
            "passport",
            "replacement",
            "a",
            "with",
            "dealing",
            "be",
            "wouldn’t",
            "I",
            "properly,",
            "route",
            "the",
            "researched",
            "I’d",
            "If",
          ],
          answer: [
            "If",
            "I’d",
            "researched",
            "the",
            "route",
            "properly,",
            "I",
            "wouldn’t",
            "be",
            "dealing",
            "with",
            "a",
            "replacement",
            "passport",
            "now.",
          ],
        },
        {
          words: [
            "wallet.",
            "my",
            "have",
            "still",
            "would",
            "I",
            "careless,",
            "so",
            "been",
            "hadn’t",
            "I",
            "If",
          ],
          answer: [
            "If",
            "I",
            "hadn’t",
            "been",
            "so",
            "careless,",
            "I",
            "would",
            "still",
            "have",
            "my",
            "wallet.",
          ],
        },
      ],
    },
  ],
} satisfies TryItData;
