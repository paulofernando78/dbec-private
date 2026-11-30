import type { TryItData } from "../../../lesson-step-types";

export const tryIt = {
  type: "try-it",
  slug: "try-it",
  label: "Try it",
  instruction:
    "Complete the gaps with the words in the box, then build two sentences.",
  tasks: [
    {
      exercise: "gap-fill",
      showWordBank: true,
      blocks: [
        {
          block: [
            { text: "What are you " },
            { blank: ["going to do", "Going to do"] },
            { text: " on New Year’s Eve?" },
          ],
        },
        {
          block: [
            { text: "She " },
            { blank: ["isn’t going to", "Isn’t going to"] },
            { text: " drive." },
          ],
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: ["celebrate?", "to", "going", "they", "are", "Where"],
          answer: ["Where", "are", "they", "going", "to", "celebrate?"],
        },
        {
          words: ["start?", "to", "going", "party", "the", "is", "When"],
          answer: ["When", "is", "the", "party", "going", "to", "start?"],
        },
      ],
    },
  ],
} satisfies TryItData;
