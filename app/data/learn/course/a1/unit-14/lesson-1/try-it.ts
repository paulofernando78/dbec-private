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
            { text: "I " },
            { blank: ["visited", "Visited"] },
            { text: " a museum." },
          ],
        },
        {
          block: [
            { text: "She " },
            { blank: ["didn’t dance", "Didn’t dance"] },
            { text: " at home." },
          ],
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: ["bags.", "the", "carried", "We"],
          answer: ["We", "carried", "the", "bags."],
        },
        {
          words: ["picnic.", "a", "planned", "They"],
          answer: ["They", "planned", "a", "picnic."],
        },
      ],
    },
  ],
} satisfies TryItData;
