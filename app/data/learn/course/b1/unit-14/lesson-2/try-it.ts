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
              text: "A game animator is someone ",
            },
            {
              blank: [
                "who creates movement for digital characters",
                "Who creates movement for digital characters",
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
              text: "The studio, ",
            },
            {
              blank: ["which opened last year", "Which opened last year"],
            },
            {
              text: ", develops educational games.",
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
            "My uncle works as an architect. He designs public buildings.",
          cue: "Combine the ideas with a non-defining relative clause.",
          answer:
            "My uncle, who works as an architect, designs public buildings.",
          explanation:
            "A non-defining clause goes between commas and adds extra information.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: [
            "crew.",
            "film",
            "a",
            "guide",
            "that",
            "drawings",
            "the",
            "creates",
            "artist",
            "storyboard",
            "A",
          ],
          answer: [
            "A",
            "storyboard",
            "artist",
            "creates",
            "the",
            "drawings",
            "that",
            "guide",
            "a",
            "film",
            "crew.",
          ],
        },
        {
          words: [
            "things.",
            "make",
            "people",
            "where",
            "place",
            "a",
            "is",
            "workshop",
            "A",
          ],
          answer: [
            "A",
            "workshop",
            "is",
            "a",
            "place",
            "where",
            "people",
            "make",
            "things.",
          ],
        },
      ],
    },
  ],
} satisfies TryItData;
