import type { UseItData } from "../../../lesson-step-types";

export const useIt = {
  type: "use-it",
  slug: "use-it",
  label: "Use it",
  instruction:
    "Tell a story about a problem you had. Read the model once. Then cover it and use your own ideas.",
  prompts: [
    "Say what you discovered when you arrived.",
    "Explain what had happened before that.",
    "Add what had happened by the time someone else arrived.",
    "Finish the story and say how it ended.",
  ],
  model: [
    ["A", "When I got to the station, my train had already left."],
    ["B", "Had you checked the time?"],
    ["A", "I had, but the app had shown the old timetable."],
    ["B", "By the time you realized, the next train had probably filled up."],
  ],
} satisfies UseItData;
