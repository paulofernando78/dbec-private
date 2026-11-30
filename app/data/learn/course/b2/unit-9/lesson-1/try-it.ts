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
            { blank: ["Unlike", "unlike"] },
            {
              text: " the previous school, this one encourages disagreement.",
            },
          ],
        },
        {
          block: [
            { text: "The groups behave similarly, " },
            {
              blank: [
                "except that one is more formal",
                "Except that one is more formal",
              ],
            },
            { text: "." },
          ],
        },
      ],
    },
    {
      exercise: "transform",
      items: [
        {
          sentence:
            "Students in one culture wait to be invited. Students in another speak freely.",
          cue: "Combine the two sentences with while.",
          answer:
            "While students in one culture wait to be invited, students in another speak freely.",
          explanation:
            "While introduces a contrasting clause in the same sentence.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: [
            "interactive.",
            "highly",
            "are",
            "seminars",
            "these",
            "classrooms,",
            "traditional",
            "to",
            "contrast",
            "In",
          ],
          answer: [
            "In",
            "contrast",
            "to",
            "traditional",
            "classrooms,",
            "these",
            "seminars",
            "are",
            "highly",
            "interactive.",
          ],
        },
        {
          words: [
            "newcomers.",
            "few",
            "a",
            "for",
            "except",
            "custom,",
            "the",
            "follow",
            "students",
            "Most",
          ],
          answer: [
            "Most",
            "students",
            "follow",
            "the",
            "custom,",
            "except",
            "for",
            "a",
            "few",
            "newcomers.",
          ],
        },
      ],
    },
  ],
} satisfies TryItData;
