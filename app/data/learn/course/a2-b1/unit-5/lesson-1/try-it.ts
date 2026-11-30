import type { TryItData } from "../../../lesson-step-types";

export const tryIt = {
  type: "try-it",
  slug: "try-it",
  label: "Try it",
  instruction:
    "Complete the gaps, rewrite the cue sentence, then build two sentences.",
  tasks: [
    {
      exercise: "gap-fill",
      blocks: [
        {
          block: [
            { text: "What are you " },
            { blank: ["going to do", "Going to do"] },
            { text: " during spring break? — I’m " },
            { blank: ["going to visit", "Going to visit"] },
            { text: " my cousin in Florianópolis." },
          ],
        },
        {
          block: [
            { text: "What " },
            { blank: ["will", "Will"] },
            {
              text: " you do there? — I think we’ll hike on Saturday, but we probably ",
            },
            { blank: ["won’t rent", "Won’t rent"] },
            { text: " a car." },
          ],
        },
      ],
    },
    {
      exercise: "transform",
      items: [
        {
          sentence: "I’m going to visit my cousin in Florianópolis.",
          cue: "Rewrite as a question with be going to.",
          answer: "Are you going to visit your cousin in Florianópolis?",
          explanation:
            "Move be before the subject to form a question with be going to.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: [
            "break?",
            "spring",
            "during",
            "do",
            "to",
            "going",
            "you",
            "are",
            "What",
          ],
          answer: [
            "What",
            "are",
            "you",
            "going",
            "to",
            "do",
            "during",
            "spring",
            "break?",
          ],
        },
        {
          words: [
            "car.",
            "a",
            "rent",
            "won’t",
            "probably",
            "we",
            "but",
            "Saturday,",
            "on",
            "hike",
            "we’ll",
            "think",
            "I",
          ],
          answer: [
            "I",
            "think",
            "we’ll",
            "hike",
            "on",
            "Saturday,",
            "but",
            "we",
            "probably",
            "won’t",
            "rent",
            "a",
            "car.",
          ],
        },
      ],
    },
  ],
} satisfies TryItData;
