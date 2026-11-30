import type { UseItData } from "../../../lesson-step-types";

export const useIt = {
  type: "use-it",
  slug: "use-it",
  label: "Use it",
  instruction:
    "Make small talk at a professional event and comment on social behavior. Read the model once. Then cover it and use your own ideas.",
  prompts: [
    "Describe one behavior that is rude or impolite at a social event, using it plus be plus an adjective and an infinitive.",
    "Express the same idea again with a gerund phrase as the subject, and say who the behavior affects.",
    "Open a conversation with a stranger using two different openers from the lesson, respond to your partner’s answer, and close politely with a reason and a farewell.",
    "Act out two contrasting networking scenarios, then record the opening and follow-up that worked best in each.",
  ],
  model: [
    ["A", "It’s rude to check your phone while someone is speaking to you."],
    ["B", "I agree. Ignoring your conversation partner is considered impolite."],
    ["A", "By the way, can you believe this weather? It’s unusual to have this much rain in October."],
    ["B", "I know! Sorry, I’ve got to run, but it was great meeting you."],
  ],
} satisfies UseItData;
