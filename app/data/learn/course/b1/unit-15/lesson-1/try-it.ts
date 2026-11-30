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
              text: "Clubs ",
            },
            {
              blank: ["should be required", "Should be required"],
            },
            {
              text: " to install soundproof walls.",
            },
          ],
        },
        {
          block: [
            {
              text: "Riding a bike on the sidewalk ",
            },
            {
              blank: ["mustn’t be permitted", "Mustn’t be permitted"],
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
            "The city must design public spaces for people with disabilities.",
          cue: "Rewrite in the passive with must be.",
          answer:
            "Public spaces must be designed for people with disabilities.",
          explanation:
            "With a passive modal, be follows the modal and the main verb becomes a past participle.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: [
            "hubs.",
            "transportation",
            "near",
            "built",
            "be",
            "should",
            "housing",
            "affordable",
            "More",
          ],
          answer: [
            "More",
            "affordable",
            "housing",
            "should",
            "be",
            "built",
            "near",
            "transportation",
            "hubs.",
          ],
        },
        {
          words: [
            "schools.",
            "local",
            "to",
            "provided",
            "be",
            "could",
            "funding",
            "Additional",
          ],
          answer: [
            "Additional",
            "funding",
            "could",
            "be",
            "provided",
            "to",
            "local",
            "schools.",
          ],
        },
      ],
    },
  ],
} satisfies TryItData;
