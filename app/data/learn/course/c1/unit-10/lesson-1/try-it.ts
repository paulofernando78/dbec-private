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
              text: "A persuasive argument is ",
            },
            {
              blank: [
                "strengthened by being framed",
                "Strengthened by being framed",
              ],
            },
            {
              text: " around the audience’s concerns rather than the speaker’s expertise.",
            },
          ],
        },
        {
          block: [
            {
              text: "Complex findings ",
            },
            {
              blank: ["should be communicated", "Should be communicated"],
            },
            {
              text: " accurately without ",
            },
            {
              blank: ["being buried", "Being buried"],
            },
            {
              text: " beneath technical terminology.",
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
            "Framing it around the audience’s concerns strengthens a persuasive argument.",
          cue: "Rewrite in the passive.",
          answer:
            "A persuasive argument is strengthened by framing it around the audience’s concerns.",
          explanation:
            "The passive with by + -ing focuses on the argument, not the speaker.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: [
            "openly.",
            "disagreed",
            "she",
            "ground,",
            "common",
            "established",
            "Having",
          ],
          answer: [
            "Having",
            "established",
            "common",
            "ground,",
            "she",
            "disagreed",
            "openly.",
          ],
        },
        {
          words: [
            "at.",
            "lectured",
            "than",
            "rather",
            "think,",
            "to",
            "invited",
            "be",
            "must",
            "audience",
            "the",
            "Crucially,",
          ],
          answer: [
            "Crucially,",
            "the",
            "audience",
            "must",
            "be",
            "invited",
            "to",
            "think,",
            "rather",
            "than",
            "lectured",
            "at.",
          ],
        },
      ],
    },
  ],
} satisfies TryItData;
