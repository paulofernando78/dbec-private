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
            { text: "Were you born in Buenos Aires? — No, I " },
            { blank: ["wasn’t", "Wasn’t"] },
            { text: ". I " },
            { blank: ["was", "Was"] },
            { text: " born in Córdoba." },
          ],
        },
        {
          block: [
            { text: "When " },
            { blank: ["did", "Did"] },
            { text: " you move to Los Angeles? — I " },
            { blank: ["moved", "Moved"] },
            { text: " here ten years ago." },
          ],
        },
      ],
    },
    {
      exercise: "transform",
      items: [
        {
          sentence: "I take English classes in Argentina.",
          cue: "Rewrite in the past simple.",
          answer: "I took English classes in Argentina.",
          explanation: "Take has the irregular past form took.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: ["Argentina.", "Córdoba,", "in", "born", "was", "I"],
          answer: ["I", "was", "born", "in", "Córdoba,", "Argentina."],
        },
        {
          words: ["Angeles?", "Los", "to", "move", "you", "did", "When"],
          answer: ["When", "did", "you", "move", "to", "Los", "Angeles?"],
        },
      ],
    },
  ],
} satisfies TryItData;
