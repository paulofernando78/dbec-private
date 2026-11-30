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
            { text: "Someone " },
            { blank: ["able to think quickly", "Able to think quickly"] },
            { text: " could be a good surgeon." },
          ],
        },
        {
          block: [
            { text: "A person " },
            { blank: ["with a good voice", "With a good voice"] },
            { text: " could be a presenter." },
          ],
        },
      ],
    },
    {
      exercise: "transform",
      items: [
        {
          sentence:
            "A person who is looking for adventure might enjoy investigative work.",
          cue: "Rewrite with a reduced relative clause.",
          answer:
            "A person looking for adventure might enjoy investigative work.",
          explanation:
            "Drop who or that and the verb be to reduce the relative clause.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: [
            "surgeon.",
            "good",
            "a",
            "be",
            "could",
            "quickly",
            "think",
            "to",
            "able",
            "Someone",
          ],
          answer: [
            "Someone",
            "able",
            "to",
            "think",
            "quickly",
            "could",
            "be",
            "a",
            "good",
            "surgeon.",
          ],
        },
        {
          words: [
            "team.",
            "the",
            "to",
            "innovation",
            "real",
            "bring",
            "could",
            "discipline",
            "with",
            "curiosity",
            "combining",
            "designer",
            "A",
          ],
          answer: [
            "A",
            "designer",
            "combining",
            "curiosity",
            "with",
            "discipline",
            "could",
            "bring",
            "real",
            "innovation",
            "to",
            "the",
            "team.",
          ],
        },
      ],
    },
  ],
} satisfies TryItData;
