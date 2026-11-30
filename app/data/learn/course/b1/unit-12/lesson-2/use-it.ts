import type { UseItData } from "../../../lesson-step-types";

export const useIt = {
  type: "use-it",
  slug: "use-it",
  label: "Use it",
  instruction:
    "Explain why three things happened. Read the model once. Then cover it and use your own ideas.",
  prompts: [
    "Name the first event and its result.",
    "Give a reason with because or since.",
    "Give a reason with because of, due to, or for.",
    "Record the three events in a cause-and-result diagram.",
  ],
  model: [
    ["A", "The event was postponed because the venue was unavailable."],
    ["B", "Why did demand increase?"],
    ["A", "Since the campaign was popular, more people booked tickets."],
    ["B", "The main reason for the delay was the weather."],
  ],
} satisfies UseItData;
