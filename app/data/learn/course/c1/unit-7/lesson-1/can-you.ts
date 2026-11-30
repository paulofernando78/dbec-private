import type { CanYouData } from "../../../lesson-step-types";

export const canYou = {
  type: "can-you",
  slug: "can-you",
  label: "Your progress",
  instruction:
    "Tell the story again without the model. Check what you can do now, and give yourself one next step.",
  checks: [
    "Can you describe a lifestyle change using defining and non-defining relative clauses correctly?",
    "Can you explain when a relative pronoun can be left out and when it cannot?",
    "Can you use three prefixes to form antonyms (in-, un-, dis-) accurately?",
    "Can you compare how different groups experience the same social trend and support your view with an example?",
  ],
} satisfies CanYouData;
