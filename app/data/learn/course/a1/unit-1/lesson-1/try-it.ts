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
            { text: "Hi, " },
            { blank: ["my name’s", "My name’s"] },
            { text: " Laura." },
          ],
        },
        {
          block: [
            { text: "How are you? I’m Tony. I’m " },
            { blank: ["the manager", "The manager"] },
            { text: "." },
          ],
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: ["receptionist.", "the", "I’m"],
          answer: ["I’m", "the", "receptionist."],
        },
        {
          words: ["going?", "it", "How’s"],
          answer: ["How’s", "it", "going?"],
        },
      ],
    },
  ],
} satisfies TryItData;
