import type { UseItData } from "../../../lesson-step-types";

export const useIt = {
  type: "use-it",
  slug: "use-it",
  label: "Use it",
  instruction:
    "Work in pairs. Student A has a short informal message; Student B has the formal version of the same announcement. Compare them, then defend one wording to a sceptical reader.",
  prompts: [
    "Student A: read your message aloud exactly as written and describe who it is for.",
    "Student B: read your formal version and note three changes in register, not just in vocabulary.",
    "Together, decide which version is appropriate for the app, for an email to customers, and for a regulator. Justify each choice.",
    "Student B: argue that one informal feature is systematic rather than careless. Use agreement with a quantifier to support the claim.",
    "Student A: challenge the choice, then agree on a final wording. Swap roles with the second message.",
  ],
  model: [
    ["A", "My message says: “We’re gonna sort the refunds this week — hang tight.” It’s for people waiting on small refunds."],
    ["B", "For the app, that works. The tone matches the relationship and the wait is short."],
    ["A", "But a regulator would see it as sloppy, wouldn’t they?"],
    ["B", "A great deal of informal language is systematic, yet it still has to suit the genre. I’d keep the warmth and drop the slang."],
    ["A", "So: “We’re processing refunds this week and will confirm each one by Friday.”"],
    ["B", "That’s it. The majority of readers want a date, not an apology, and neither the slang nor the vagueness helps them."],
  ],
} satisfies UseItData;
