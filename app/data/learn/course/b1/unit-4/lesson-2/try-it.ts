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
              text: "When I ",
            },
            {
              blank: ["came back", "Came back"],
            },
            {
              text: ", someone ",
            },
            {
              blank: ["had stolen", "Had stolen"],
            },
            {
              text: " my bike.",
            },
          ],
        },
        {
          block: [
            {
              text: "By the time the police ",
            },
            {
              blank: ["arrived", "Arrived"],
            },
            {
              text: ", the thief ",
            },
            {
              blank: ["had disappeared", "Had disappeared"],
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
          sentence: "She left the tickets at home. Then she realized it.",
          cue: "Rewrite with the past perfect.",
          answer: "She realized that she had left the tickets at home.",
          explanation:
            "The past perfect shows which past event happened first.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: [
            "started.",
            "already",
            "had",
            "concert",
            "the",
            "arrived,",
            "we",
            "time",
            "the",
            "By",
          ],
          answer: [
            "By",
            "the",
            "time",
            "we",
            "arrived,",
            "the",
            "concert",
            "had",
            "already",
            "started.",
          ],
        },
        {
          words: [
            "before.",
            "crowded",
            "so",
            "venue",
            "the",
            "seen",
            "never",
            "had",
            "We",
          ],
          answer: [
            "We",
            "had",
            "never",
            "seen",
            "the",
            "venue",
            "so",
            "crowded",
            "before.",
          ],
        },
      ],
    },
  ],
} satisfies TryItData;
