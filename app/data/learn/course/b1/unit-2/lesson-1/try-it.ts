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
              blank: ["Playing games all day", "playing games all day"],
            },
            {
              text: " would be lots of fun.",
            },
          ],
        },
        {
          block: [
            {
              text: "She’d be good at ",
            },
            {
              blank: ["testing games", "Testing games"],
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
          sentence: "It is interesting to solve complex problems.",
          cue: "Rewrite with a gerund phrase as the subject.",
          answer: "Solving complex problems is interesting.",
          explanation: "A gerund phrase can be the subject of the sentence.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: [
            "interesting.",
            "job",
            "my",
            "keeps",
            "problems",
            "complex",
            "Solving",
          ],
          answer: [
            "Solving",
            "complex",
            "problems",
            "keeps",
            "my",
            "job",
            "interesting.",
          ],
        },
        {
          words: [
            "role.",
            "the",
            "of",
            "parts",
            "best",
            "the",
            "of",
            "one",
            "is",
            "skills",
            "new",
            "Learning",
          ],
          answer: [
            "Learning",
            "new",
            "skills",
            "is",
            "one",
            "of",
            "the",
            "best",
            "parts",
            "of",
            "the",
            "role.",
          ],
        },
      ],
    },
  ],
} satisfies TryItData;
