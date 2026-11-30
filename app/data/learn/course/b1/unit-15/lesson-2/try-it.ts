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
              text: "Everything is really expensive nowadays, ",
            },
            {
              blank: ["isn’t it", "Isn’t it"],
            },
            {
              text: "?",
            },
          ],
        },
        {
          block: [
            {
              text: "It isn’t easy to find a nice apartment, ",
            },
            {
              blank: ["is it", "Is it"],
            },
            {
              text: "?",
            },
          ],
        },
      ],
    },
    {
      exercise: "transform",
      items: [
        {
          sentence: "The proposal sounds reasonable.",
          cue: "Add a tag question that invites agreement.",
          answer: "The proposal sounds reasonable, doesn’t it?",
          explanation:
            "An affirmative statement takes a negative tag with the same auxiliary and pronoun.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: [
            "we?",
            "should",
            "costs,",
            "long-term",
            "the",
            "ignore",
            "shouldn’t",
            "We",
          ],
          answer: [
            "We",
            "shouldn’t",
            "ignore",
            "the",
            "long-term",
            "costs,",
            "should",
            "we?",
          ],
        },
        {
          words: [
            "they?",
            "don’t",
            "service,",
            "the",
            "to",
            "access",
            "deserves",
            "Everyone",
          ],
          answer: [
            "Everyone",
            "deserves",
            "access",
            "to",
            "the",
            "service,",
            "don’t",
            "they?",
          ],
        },
      ],
    },
  ],
} satisfies TryItData;
