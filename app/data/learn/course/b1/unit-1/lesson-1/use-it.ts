import type { UseItData } from "../../../lesson-step-types";

export const useIt = {
  type: "use-it",
  slug: "use-it",
  label: "Use it",
  instruction:
    "Describe the kind of people you get on with. Read the model once. Then cover it and use your own ideas.",
  prompts: [
    "Say two qualities you look for in a friend or partner.",
    "Say one quality you find difficult, using who or that.",
    "Ask your partner which quality matters most to them.",
    "List four qualities, agree on your top quality, and explain why it matters.",
  ],
  model: [
    ["A", "I like people who are honest and easy to talk to."],
    ["B", "Me too. I want someone who I can have fun with."],
    ["A", "I find it hard to be close to people that never listen."],
    ["B", "Then honesty is our top quality, because you can't listen well without it."],
  ],
} satisfies UseItData;
