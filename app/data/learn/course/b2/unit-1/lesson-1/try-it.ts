import type { TryItData } from "../../../lesson-step-types";

export const tryIt = {
  type: "try-it",
  slug: "try-it",
  label: "Try it",
  instruction:
    "Complete the gaps, correct the sentence, then rebuild two full sentences without support.",
  tasks: [
    {
      exercise: "gap-fill",
      blocks: [
        {
          block: [
            {
              text: "I’m friendly and outgoing, but my sister is ",
            },
            {
              blank: ["shy and reserved", "Shy and reserved"],
            },
            {
              text: ".",
            },
          ],
        },
        {
          block: [
            {
              text: "I ",
            },
            {
              blank: ["enjoy meeting", "Enjoy meeting"],
            },
            {
              text: " new people.",
            },
          ],
        },
      ],
    },
    {
      exercise: "correct",
      items: [
        {
          sentence: "I avoid to express my feelings in public.",
          answer: "I avoid expressing my feelings in public.",
          explanation: "Avoid is followed by a gerund.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: [
            "job.",
            "new",
            "my",
            "started",
            "I",
            "since",
            "outgoing",
            "more",
            "become",
            "I’ve",
          ],
          answer: [
            "I’ve",
            "become",
            "more",
            "outgoing",
            "since",
            "I",
            "started",
            "my",
            "new",
            "job.",
          ],
        },
        {
          words: [
            "outgoing.",
            "more",
            "become",
            "I’ve",
            "but",
            "reserved,",
            "be",
            "to",
            "used",
            "I",
          ],
          answer: [
            "I",
            "used",
            "to",
            "be",
            "reserved,",
            "but",
            "I’ve",
            "become",
            "more",
            "outgoing.",
          ],
        },
      ],
    },
  ],
} satisfies TryItData;
