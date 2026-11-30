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
            {
              blank: ["The thing I can’t stand", "the thing I can’t stand"],
            },
            { text: " is coworkers who leave their phones ringing." },
          ],
        },
        {
          block: [
            { text: "Loud calls " },
            { blank: ["drive me crazy", "Drive me crazy"] },
            { text: ", and repeated alerts get on my nerves." },
          ],
        },
      ],
    },
    {
      exercise: "transform",
      items: [
        {
          sentence: "My friends don’t arrive on time. That bothers me.",
          cue: "Rewrite as one sentence with the thing that … is when.",
          answer:
            "The thing that bothers me is when my friends don’t arrive on time.",
          explanation:
            "Use is when before a noun clause that names the annoying situation.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: [
            "bins.",
            "recycling",
            "the",
            "beside",
            "trash",
            "leave",
            "people",
            "when",
            "is",
            "wall",
            "the",
            "up",
            "me",
            "drives",
            "that",
            "thing",
            "The",
          ],
          answer: [
            "The",
            "thing",
            "that",
            "drives",
            "me",
            "up",
            "the",
            "wall",
            "is",
            "when",
            "people",
            "leave",
            "trash",
            "beside",
            "the",
            "recycling",
            "bins.",
          ],
        },
        {
          words: [
            "seats.",
            "two",
            "up",
            "take",
            "who",
            "people",
            "is",
            "me",
            "bugs",
            "that",
            "Something",
          ],
          answer: [
            "Something",
            "that",
            "bugs",
            "me",
            "is",
            "people",
            "who",
            "take",
            "up",
            "two",
            "seats.",
          ],
        },
      ],
    },
  ],
} satisfies TryItData;
