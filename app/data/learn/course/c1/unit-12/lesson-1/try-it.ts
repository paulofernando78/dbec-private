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
              blank: [
                "Had the founders scaled more aggressively",
                "had the founders scaled more aggressively",
              ],
            },
            {
              text: ", the company might have sacrificed the trust that distinguished it.",
            },
          ],
        },
        {
          block: [
            {
              blank: [
                "Were demand to fall suddenly",
                "were demand to fall suddenly",
              ],
            },
            {
              text: ", their dependence on a single market would become a serious liability.",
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
            "If the founders had scaled more aggressively, the company might have sacrificed trust.",
          cue: "Rewrite with subject-verb inversion.",
          answer:
            "Had the founders scaled more aggressively, the company might have sacrificed trust.",
          explanation:
            "Had + subject + past participle replaces if in a formal conditional.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: [
            "plan.",
            "a",
            "need",
            "will",
            "we",
            "proceed,",
            "deal",
            "the",
            "Should",
          ],
          answer: [
            "Should",
            "the",
            "deal",
            "proceed,",
            "we",
            "will",
            "need",
            "a",
            "plan.",
          ],
        },
        {
          words: [
            "design.",
            "a",
            "at",
            "arriving",
            "before",
            "prototypes",
            "several",
            "through",
            "worked",
            "team",
            "The",
          ],
          answer: [
            "The",
            "team",
            "worked",
            "through",
            "several",
            "prototypes",
            "before",
            "arriving",
            "at",
            "a",
            "design.",
          ],
        },
      ],
    },
  ],
} satisfies TryItData;
