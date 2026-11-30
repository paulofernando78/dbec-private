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
            { text: "Please tell her " },
            { blank: ["to bring them", "To bring them"] },
            { text: "." },
          ],
        },
        {
          block: [
            { text: "Please ask her to " },
            { blank: ["take a picture", "Take a picture"] },
            { text: " of the board." },
          ],
        },
      ],
    },
    {
      exercise: "transform",
      items: [
        {
          sentence: "Class starts at seven.",
          cue: "Rewrite as a message with tell him that.",
          answer: "Please tell him that class starts at seven.",
          explanation:
            "Use tell + person + that + statement to relay information.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: ["me?", "call", "to", "him", "ask", "you", "Can"],
          answer: ["Can", "you", "ask", "him", "to", "call", "me?"],
        },
        {
          words: ["message.", "the", "her", "give", "I’ll"],
          answer: ["I’ll", "give", "her", "the", "message."],
        },
      ],
    },
  ],
} satisfies TryItData;
