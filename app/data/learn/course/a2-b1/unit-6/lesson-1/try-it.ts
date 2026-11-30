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
            { text: "Turn off the kitchen light. — Turn the kitchen light " },
            { blank: ["off", "Off"] },
            { text: ". Pick up the packages. — Pick the packages " },
            { blank: ["up", "Up"] },
            { text: "." },
          ],
        },
        {
          block: [
            { text: "Turn " },
            { blank: ["it", "It"] },
            { text: " off. — Pick " },
            { blank: ["them", "Them"] },
            { text: " up." },
          ],
        },
      ],
    },
    {
      exercise: "transform",
      items: [
        {
          sentence: "Could you turn off the kitchen light?",
          cue: "Rewrite with the pronoun it.",
          answer: "Could you turn it off?",
          explanation:
            "With a pronoun object, place it between the verb and the particle.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: ["up.", "them", "pick", "I’ll"],
          answer: ["I’ll", "pick", "them", "up."],
        },
        {
          words: ["packages.", "the", "up", "pick", "Please"],
          answer: ["Please", "pick", "up", "the", "packages."],
        },
      ],
    },
  ],
} satisfies TryItData;
