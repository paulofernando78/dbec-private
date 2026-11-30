import type { TryItData } from "../../../lesson-step-types";

export const tryIt = {
  type: "try-it",
  slug: "try-it",
  label: "Try it",
  instruction:
    "Complete the gaps, correct or rewrite the cue sentence, then rebuild two full sentences without support.",
  tasks: [
    {
      exercise: "gap-fill",
      blocks: [
        {
          block: [
            {
              text: "I ",
            },
            {
              blank: ["should have done", "Should have done"],
            },
            {
              text: " an internship while I was in college.",
            },
          ],
        },
        {
          block: [
            {
              text: "If I’d listened to my professors, I ",
            },
            {
              blank: ["would have taken", "Would have taken"],
            },
            {
              text: " additional courses.",
            },
          ],
        },
      ],
    },
    {
      exercise: "transform",
      items: [
        {
          sentence: "I didn’t take more time to consider my options.",
          cue: "Rewrite with wish and the past perfect.",
          answer: "I wish I had taken more time to consider my options.",
          explanation:
            "Wish + past perfect expresses regret about a past situation.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: [
            "loan.",
            "student",
            "a",
            "out",
            "taken",
            "have",
            "shouldn’t",
            "I",
          ],
          answer: [
            "I",
            "shouldn’t",
            "have",
            "taken",
            "out",
            "a",
            "student",
            "loan.",
          ],
        },
        {
          words: [
            "choice.",
            "different",
            "a",
            "made",
            "have",
            "might",
            "she",
            "advice,",
            "for",
            "asked",
            "had",
            "she",
            "If",
          ],
          answer: [
            "If",
            "she",
            "had",
            "asked",
            "for",
            "advice,",
            "she",
            "might",
            "have",
            "made",
            "a",
            "different",
            "choice.",
          ],
        },
      ],
    },
  ],
} satisfies TryItData;
