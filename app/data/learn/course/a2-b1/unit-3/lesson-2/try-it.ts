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
            { text: "I live with two roommates. — I wish I " },
            { blank: ["didn’t live", "Didn’t live"] },
            { text: " with roommates. I wish I " },
            { blank: ["had", "Had"] },
            { text: " a place of my own." },
          ],
        },
        {
          block: [
            { text: "My job is exhausting. — I wish it " },
            { blank: ["were", "Were"] },
            { text: " less stressful. I wish my boss " },
            { blank: ["weren’t", "Weren’t"] },
            { text: " so demanding." },
          ],
        },
      ],
    },
    {
      exercise: "transform",
      items: [
        {
          sentence: "I can’t afford a studio.",
          cue: "Rewrite as a wish with could.",
          answer: "I wish I could afford a studio.",
          explanation:
            "Use wish plus could for a present ability you do not have.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: ["work.", "to", "closer", "lived", "I", "wish", "I"],
          answer: ["I", "wish", "I", "lived", "closer", "to", "work."],
        },
        {
          words: [
            "elevator.",
            "the",
            "fix",
            "would",
            "landlord",
            "my",
            "wish",
            "I",
          ],
          answer: [
            "I",
            "wish",
            "my",
            "landlord",
            "would",
            "fix",
            "the",
            "elevator.",
          ],
        },
      ],
    },
  ],
} satisfies TryItData;
