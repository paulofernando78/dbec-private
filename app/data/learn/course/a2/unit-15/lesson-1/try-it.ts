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
            { text: "I’m " },
            { blank: ["meeting Carla", "Meeting Carla"] },
            { text: " tomorrow morning." },
          ],
        },
        {
          block: [
            { text: "We’re " },
            { blank: ["going to discuss", "Going to discuss"] },
            { text: " the new project." },
          ],
        },
      ],
    },
    {
      exercise: "transform",
      items: [
        {
          sentence: "She watches a film at home tomorrow.",
          cue: "Rewrite with be going to.",
          answer: "She’s going to watch a film at home tomorrow.",
          explanation:
            "Use am/is/are + going to + base verb for an intention or plan.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: ["tonight?", "doing", "you", "are", "What"],
          answer: ["What", "are", "you", "doing", "tonight?"],
        },
        {
          words: ["Friday.", "on", "musical", "a", "seeing", "I’m"],
          answer: ["I’m", "seeing", "a", "musical", "on", "Friday."],
        },
      ],
    },
  ],
} satisfies TryItData;
