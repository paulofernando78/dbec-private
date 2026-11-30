import type { UseItData } from "../../../lesson-step-types";

export const useIt = {
  type: "use-it",
  slug: "use-it",
  label: "Use it",
  instruction:
    "Work in pairs. Take turns describing a friendship problem and responding with advice. Read the model once, then cover it and use your own ideas.",
  prompts: [
    "Student A: describe a friendship problem in three or four sentences. Say what happened and what you have already tried.",
    "Student B: summarise A’s problem in one sentence before giving advice.",
    "Student B: give two pieces of advice using be worth + -ing, mean + -ing, or agree to + infinitive.",
    "Student A: respond politely. Use I take your point, though … and explain what you will or won’t do.",
    "Swap roles and repeat with a different problem.",
  ],
  model: [
    ["A", "My friend and I stopped calling each other after she moved abroad. I don’t want to drift apart, but I’m not sure she’ll reply."],
    ["B", "It’s worth reaching out first. A short message doesn’t demand much and can make reconnecting feel natural."],
    ["A", "I take your point, though I don’t want to seem desperate."],
    ["B", "Reaching out once isn’t desperate. Suggest a specific time to talk, and reassure her that you’re not expecting a long conversation."],
    ["A", "That sounds manageable. I’ll message her tonight and see what happens."],
    ["B", "Good. If a misunderstanding arises, revisiting the conversation usually prevents resentment from building."],
  ],
} satisfies UseItData;
