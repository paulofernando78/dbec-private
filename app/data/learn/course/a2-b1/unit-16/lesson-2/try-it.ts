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
            {
              text: "She said that she ",
            },
            {
              blank: ["was working", "Was working"],
            },
            {
              text: " from home that day.",
            },
          ],
        },
        {
          block: [
            {
              text: "He said he ",
            },
            {
              blank: ["had finished", "Had finished"],
            },
            {
              text: " the budget.",
            },
          ],
        },
      ],
    },
    {
      exercise: "transform",
      items: [
        {
          sentence: "“I’ll send the invitations tomorrow,” he said.",
          cue: "Report the statement with would.",
          answer: "He said he would send the invitations the following day.",
          explanation:
            "Change will to would and tomorrow to the following day.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: [
            "before.",
            "day",
            "the",
            "restaurant",
            "the",
            "booked",
            "had",
            "she",
            "said",
            "She",
          ],
          answer: [
            "She",
            "said",
            "she",
            "had",
            "booked",
            "the",
            "restaurant",
            "the",
            "day",
            "before.",
          ],
        },
        {
          words: [
            "Friday.",
            "on",
            "attend",
            "couldn’t",
            "they",
            "that",
            "me",
            "told",
            "They",
          ],
          answer: [
            "They",
            "told",
            "me",
            "that",
            "they",
            "couldn’t",
            "attend",
            "on",
            "Friday.",
          ],
        },
      ],
    },
  ],
} satisfies TryItData;
