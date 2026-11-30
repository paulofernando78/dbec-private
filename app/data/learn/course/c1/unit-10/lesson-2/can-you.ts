import type { CanYouData } from "../../../lesson-step-types";

export const canYou = {
  type: "can-you",
  slug: "can-you",
  label: "Your progress",
  instruction:
    "Do the comparison again without the model, using the second pair of messages. Check what you can do now, and give yourself one next step.",
  checks: [
    "Can you describe how English varies between contexts and say why variation is not the same as carelessness?",
    "Can you judge whether a wording suits its audience, and explain what you would change for a formal reader?",
    "Can you use a great deal of, neither … nor, the majority of, and the number of with correct subject-verb agreement?",
    "Can you use two idioms about language (speak the same language, lost in translation, call a spade a spade, in plain English) naturally in an argument?",
  ],
} satisfies CanYouData;
