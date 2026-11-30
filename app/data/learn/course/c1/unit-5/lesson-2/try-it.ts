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
              text: "The premise was ",
            },
            {
              blank: ["so adaptable that", "So adaptable that"],
            },
            {
              text: " it generated entirely different stories each season.",
            },
          ],
        },
        {
          block: [
            {
              text: "It featured ",
            },
            {
              blank: [
                "such morally ambiguous characters that",
                "Such morally ambiguous characters that",
              ],
            },
            {
              text: " viewers constantly reassessed their loyalties.",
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
            "The premise was very adaptable. It generated entirely different stories each season.",
          cue: "Combine with so … that.",
          answer:
            "The premise was so adaptable that it generated entirely different stories each season.",
          explanation: "So + adjective + that introduces the result.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: [
            "stopped.",
            "I",
            "that",
            "slow",
            "so",
            "was",
            "pacing",
            "The",
          ],
          answer: [
            "The",
            "pacing",
            "was",
            "so",
            "slow",
            "that",
            "I",
            "stopped.",
          ],
        },
        {
          words: [
            "loyalties.",
            "their",
            "rethought",
            "viewers",
            "that",
            "characters",
            "ambiguous",
            "such",
            "featured",
            "It",
          ],
          answer: [
            "It",
            "featured",
            "such",
            "ambiguous",
            "characters",
            "that",
            "viewers",
            "rethought",
            "their",
            "loyalties.",
          ],
        },
      ],
    },
  ],
} satisfies TryItData;
