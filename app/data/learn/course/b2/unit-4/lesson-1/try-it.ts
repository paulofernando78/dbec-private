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
            { blank: ["After finishing", "after finishing"] },
            { text: " my workout, I head to the office." },
          ],
        },
        {
          block: [
            { text: "I’m not very approachable " },
            { blank: ["right after waking up", "Right after waking up"] },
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
            "Before I return to work, I take a few minutes to calm down.",
          cue: "Reduce the time clause.",
          answer:
            "Before returning to work, I take a few minutes to calm down.",
          explanation:
            "When both clauses share the subject, before + subject + verb becomes before + verb-ing.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: [
            "report.",
            "tomorrow’s",
            "prepare",
            "to",
            "up",
            "stayed",
            "I",
            "work,",
            "regular",
            "my",
            "finishing",
            "After",
          ],
          answer: [
            "After",
            "finishing",
            "my",
            "regular",
            "work,",
            "I",
            "stayed",
            "up",
            "to",
            "prepare",
            "tomorrow’s",
            "report.",
          ],
        },
        {
          words: [
            "nap.",
            "five-minute",
            "a",
            "sneak",
            "often",
            "I",
            "break,",
            "lunch",
            "my",
            "taking",
            "While",
          ],
          answer: [
            "While",
            "taking",
            "my",
            "lunch",
            "break,",
            "I",
            "often",
            "sneak",
            "a",
            "five-minute",
            "nap.",
          ],
        },
      ],
    },
  ],
} satisfies TryItData;
