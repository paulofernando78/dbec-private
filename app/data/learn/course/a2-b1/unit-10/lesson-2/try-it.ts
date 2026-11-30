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
            {
              text: "I’d make a good event planner ",
            },
            {
              blank: [
                "because I’m highly organized",
                "Because I’m highly organized",
              ],
            },
            {
              text: ".",
            },
          ],
        },
        {
          block: [
            {
              text: "I could be a park ranger ",
            },
            {
              blank: [
                "because I enjoy working outdoors",
                "Because I enjoy working outdoors",
              ],
            },
            {
              text: ".",
            },
          ],
        },
      ],
    },
    {
      exercise: "transform",
      items: [
        {
          sentence:
            "I wouldn’t want to be a surgeon. I dislike working under pressure.",
          cue: "Combine the ideas with because.",
          answer:
            "I wouldn’t want to be a surgeon because I dislike working under pressure.",
          explanation: "Because introduces the reason for the preference.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: [
            "names.",
            "remembering",
            "trouble",
            "have",
            "I",
            "because",
            "guide",
            "tour",
            "a",
            "be",
            "never",
            "could",
            "I",
          ],
          answer: [
            "I",
            "could",
            "never",
            "be",
            "a",
            "tour",
            "guide",
            "because",
            "I",
            "have",
            "trouble",
            "remembering",
            "names.",
          ],
        },
        {
          words: [
            "nature.",
            "love",
            "I",
            "because",
            "ranger",
            "park",
            "a",
            "be",
            "could",
            "I",
            "Yes,",
          ],
          answer: [
            "Yes,",
            "I",
            "could",
            "be",
            "a",
            "park",
            "ranger",
            "because",
            "I",
            "love",
            "nature.",
          ],
        },
      ],
    },
  ],
} satisfies TryItData;
