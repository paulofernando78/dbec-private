import type { UseItData } from "../../../lesson-step-types";

export const useIt = {
  type: "use-it",
  slug: "use-it",
  label: "Use it",
  instruction:
    "Discuss a travel mishap and decide how to plan the next trip. Read the model once. Then cover it and use your own ideas.",
  prompts: [
    "Describe a journey that went wrong and name one decision that caused the problem.",
    "Explain a present consequence with a mixed conditional: if I had …, I would … now.",
    "Describe how the experience changed you, using two compound adjectives.",
    "Recommend an itinerary for the next trip and evaluate one alternative with your partner.",
  ],
  model: [
    ["A", "Our flight was cancelled and we lost a day in Lisbon because nobody had checked the connection."],
    ["B", "If you’d booked a longer stopover, you wouldn’t be rushing through the city now."],
    ["A", "True, and the experience has made me more self-reliant and culturally aware."],
    ["B", "Then let’s choose a well-planned, open-ended route with fewer tight connections."],
  ],
} satisfies UseItData;
