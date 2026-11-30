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
              text: "The retailer ",
            },
            {
              blank: ["offered me a refund", "Offered me a refund"],
            },
            {
              text: ", but I asked them to ",
            },
            {
              blank: ["exchange the item", "Exchange the item"],
            },
            {
              text: " instead.",
            },
          ],
        },
        {
          block: [
            {
              text: "The assistant ",
            },
            {
              blank: [
                "explained the refund policy to me",
                "Explained the refund policy to me",
              ],
            },
            {
              text: " and ",
            },
            {
              blank: [
                "recommended a cheaper alternative",
                "Recommended a cheaper alternative",
              ],
            },
            {
              text: ".",
            },
          ],
        },
      ],
    },
    {
      exercise: "correct",
      items: [
        {
          sentence: "The retailer offered to me a refund.",
          answer: "The retailer offered me a refund.",
          explanation:
            "Offer + indirect object + direct object; no preposition before me.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: ["out.", "splash", "I", "before", "around", "shop", "I"],
          answer: ["I", "shop", "around", "before", "I", "splash", "out."],
        },
        {
          words: [
            "buy.",
            "to",
            "intended",
            "actually",
            "you",
            "something",
            "replaces",
            "bargain",
            "genuine",
            "A",
          ],
          answer: [
            "A",
            "genuine",
            "bargain",
            "replaces",
            "something",
            "you",
            "actually",
            "intended",
            "to",
            "buy.",
          ],
        },
      ],
    },
  ],
} satisfies TryItData;
