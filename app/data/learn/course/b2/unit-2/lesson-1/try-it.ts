import type { TryItData } from "../../../lesson-step-types";

export const tryIt = {
  type: "try-it",
  slug: "try-it",
  label: "Try it",
  instruction:
    "Complete the gaps, rewrite the cue sentence, then rebuild two full sentences without support.",
  tasks: [
    {
      exercise: "gap-fill",
      blocks: [
        {
          block: [
            { text: "I " },
            { blank: ["should have checked", "Should have checked"] },
            { text: " the final file." },
          ],
        },
        {
          block: [
            { text: "We " },
            { blank: ["were supposed to test", "Were supposed to test"] },
            { text: " the video first." },
          ],
        },
      ],
    },
    {
      exercise: "transform",
      items: [
        {
          sentence: "It was a mistake that I didn’t check the final file.",
          cue: "Rewrite with should have + past participle.",
          answer: "I should have checked the final file.",
          explanation:
            "Use should have plus a past participle for past advice or regret.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: [
            "did.",
            "nobody",
            "but",
            "arrived,",
            "clients",
            "the",
            "before",
            "video",
            "the",
            "test",
            "to",
            "supposed",
            "were",
            "We",
          ],
          answer: [
            "We",
            "were",
            "supposed",
            "to",
            "test",
            "the",
            "video",
            "before",
            "the",
            "clients",
            "arrived,",
            "but",
            "nobody",
            "did.",
          ],
        },
        {
          words: [
            "it.",
            "mention",
            "to",
            "permission",
            "manager’s",
            "the",
            "for",
            "wait",
            "to",
            "need",
            "didn’t",
            "I",
          ],
          answer: [
            "I",
            "didn’t",
            "need",
            "to",
            "wait",
            "for",
            "the",
            "manager’s",
            "permission",
            "to",
            "mention",
            "it.",
          ],
        },
      ],
    },
  ],
} satisfies TryItData;
