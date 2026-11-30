import type { TryItData } from "../../../lesson-step-types";

export const tryIt = {
  type: "try-it",
  slug: "try-it",
  label: "Try it",
  instruction:
    "Complete the gaps, correct the sentence, then rebuild two full sentences without support.",
  tasks: [
    {
      exercise: "gap-fill",
      blocks: [
        {
          block: [
            { text: "We " },
            { blank: ["used to spend", "Used to spend"] },
            { text: " every evening together." },
          ],
        },
        {
          block: [
            {
              text: "A clear routine helps me stay awake, stay connected, and ",
            },
            { blank: ["stay out of trouble", "Stay out of trouble"] },
            { text: "." },
          ],
        },
      ],
    },
    {
      exercise: "correct",
      items: [
        {
          sentence: "I would be shy when I was a child.",
          answer: "I used to be shy when I was a child.",
          explanation:
            "Use used to, not habitual would, with the stative verb be.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: [
            "plans.",
            "our",
            "about",
            "talk",
            "and",
            "hours",
            "for",
            "outside",
            "sit",
            "would",
            "We",
          ],
          answer: [
            "We",
            "would",
            "sit",
            "outside",
            "for",
            "hours",
            "and",
            "talk",
            "about",
            "our",
            "plans.",
          ],
        },
        {
          words: [
            "events.",
            "current",
            "with",
            "up",
            "keep",
            "and",
            "touch",
            "in",
            "keep",
            "We",
          ],
          answer: [
            "We",
            "keep",
            "in",
            "touch",
            "and",
            "keep",
            "up",
            "with",
            "current",
            "events.",
          ],
        },
      ],
    },
  ],
} satisfies TryItData;
