import type { UseItData } from "../../../lesson-step-types";

export const useIt = {
  type: "use-it",
  slug: "use-it",
  label: "Use it",
  instruction:
    "Work in pairs. Describe a friendship dilemma and respond with advice. Read the model once, then cover it and use your own ideas.",
  prompts: [
    "Student A: describe a real or invented friendship problem in three or four sentences. Say what the person did and how it made you feel.",
    "Student B: ask two clarifying questions before you give any advice.",
    "Student B: respond with advice using at least two expressions from this lesson (fall back on, take for granted, keep score, speak frankly, see eye to eye).",
    "Student A: accept, qualify, or reject the advice, and give a reason.",
    "Swap roles and repeat with a different dilemma.",
  ],
  model: [
    ["A", "I’m worried about my friendship with Leo. He cancels plans constantly, and I’m starting to feel I can’t count on him."],
    ["B", "That sounds frustrating. Have you told him how it affects you, or have you been keeping score in silence?"],
    ["A", "I haven’t said anything. I don’t want to seem judgmental."],
    ["B", "You can be perceptive without being judgmental. Tell him what you’ve noticed and ask what’s going on."],
    ["A", "I take your point, though I’m afraid he’ll think I’m demanding."],
    ["B", "Then say it frankly but kindly. A friend who values reciprocity will listen."],
  ],
} satisfies UseItData;
