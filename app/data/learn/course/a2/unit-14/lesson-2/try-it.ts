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
      showWordBank: true,
      blocks: [
        {
          block: [
            { text: "How far " },
            { blank: ["is the airport", "Is the airport"] },
            { text: "?" },
          ],
        },
        {
          block: [
            { text: "How high " },
            { blank: ["is that mountain", "Is that mountain"] },
            { text: "?" },
          ],
        },
      ],
    },
    {
      exercise: "transform",
      items: [
        {
          sentence: "The Grand Canyon is about 1,828 meters deep.",
          cue: "Rewrite as a question with How deep.",
          answer: "How deep is the Grand Canyon?",
          explanation:
            "Use How + adjective + be + subject? to ask about a measurement.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: ["away.", "kilometers", "fifteen", "about", "It’s"],
          answer: ["It’s", "about", "fifteen", "kilometers", "away."],
        },
        {
          words: ["high.", "meters", "thousand", "two", "nearly", "It’s"],
          answer: ["It’s", "nearly", "two", "thousand", "meters", "high."],
        },
      ],
    },
  ],
} satisfies TryItData;
