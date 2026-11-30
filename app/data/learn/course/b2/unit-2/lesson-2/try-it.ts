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
            { text: "They " },
            { blank: ["must have seen", "Must have seen"] },
            { text: " something unusual." },
          ],
        },
        {
          block: [
            { text: "They " },
            { blank: ["might have been testing", "Might have been testing"] },
            { text: " military equipment." },
          ],
        },
      ],
    },
    {
      exercise: "transform",
      items: [
        {
          sentence: "Perhaps the video was edited before it was posted.",
          cue: "Rewrite with a modal perfect passive (might have been + past participle).",
          answer: "The video might have been edited before it was posted.",
          explanation:
            "Use might have been plus a past participle to speculate about a past passive event.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: [
            "show.",
            "drone",
            "a",
            "from",
            "come",
            "have",
            "could",
            "lights",
            "The",
          ],
          answer: [
            "The",
            "lights",
            "could",
            "have",
            "come",
            "from",
            "a",
            "drone",
            "show.",
          ],
        },
        {
          words: [
            "area.",
            "the",
            "into",
            "people",
            "allowed",
            "have",
            "shouldn’t",
            "organizers",
            "The",
          ],
          answer: [
            "The",
            "organizers",
            "shouldn’t",
            "have",
            "allowed",
            "people",
            "into",
            "the",
            "area.",
          ],
        },
      ],
    },
  ],
} satisfies TryItData;
