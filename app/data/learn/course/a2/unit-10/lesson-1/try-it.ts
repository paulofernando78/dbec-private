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
            { text: "They’ve " },
            { blank: ["already eaten", "Already eaten"] },
            { text: "." },
          ],
        },
        {
          block: [
            { text: "She hasn’t tried it " },
            { blank: ["yet", "Yet"] },
            { text: "." },
          ],
        },
      ],
    },
    {
      exercise: "transform",
      items: [
        {
          sentence: "Carlos visited the theme parks.",
          cue: "Rewrite in the present perfect with has.",
          answer: "Carlos has visited the theme parks.",
          explanation:
            "Use has + past participle with he, she, it, or one person.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: ["report?", "the", "finished", "you", "Have"],
          answer: ["Have", "you", "finished", "the", "report?"],
        },
        {
          words: ["dinner.", "eaten", "already", "We’ve"],
          answer: ["We’ve", "already", "eaten", "dinner."],
        },
      ],
    },
  ],
} satisfies TryItData;
