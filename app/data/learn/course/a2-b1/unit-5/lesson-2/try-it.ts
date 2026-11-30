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
            { text: "You " },
            { blank: ["must check", "Must check"] },
            { text: " the visa requirements. You " },
            { blank: ["need to arrive", "Need to arrive"] },
            { text: " at the airport three hours early." },
          ],
        },
        {
          block: [
            { text: "You " },
            { blank: ["don’t have to exchange", "Don’t have to exchange"] },
            { text: " all your money before the trip. You " },
            { blank: ["ought to download", "Ought to download"] },
            { text: " an offline map." },
          ],
        },
      ],
    },
    {
      exercise: "transform",
      items: [
        {
          sentence: "It is necessary for you to keep your passport accessible.",
          cue: "Rewrite with have to.",
          answer: "You have to keep your passport accessible.",
          explanation: "Have to expresses a practical obligation.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: [
            "money.",
            "your",
            "all",
            "exchange",
            "to",
            "have",
            "don’t",
            "You",
          ],
          answer: [
            "You",
            "don’t",
            "have",
            "to",
            "exchange",
            "all",
            "your",
            "money.",
          ],
        },
        {
          words: ["jacket.", "rain", "light", "a", "pack", "should", "You"],
          answer: ["You", "should", "pack", "a", "light", "rain", "jacket."],
        },
      ],
    },
  ],
} satisfies TryItData;
