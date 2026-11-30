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
            { text: "He called this morning. Please call " },
            { blank: ["him", "Him"] },
            { text: " back." },
          ],
        },
        {
          block: [
            { text: "They are in a meeting. Send " },
            { blank: ["them", "Them"] },
            { text: " an email." },
          ],
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: ["message.", "a", "left", "She"],
          answer: ["She", "left", "a", "message."],
        },
        {
          words: ["later.", "her", "called", "I"],
          answer: ["I", "called", "her", "later."],
        },
      ],
    },
  ],
} satisfies TryItData;
