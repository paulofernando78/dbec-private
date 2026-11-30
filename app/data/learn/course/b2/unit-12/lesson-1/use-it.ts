import type { UseItData } from "../../../lesson-step-types";

export const useIt = {
  type: "use-it",
  slug: "use-it",
  label: "Use it",
  instruction:
    "Plan how you will adapt to a new country, job, or course. Read the model once. Then cover it and use your own ideas.",
  prompts: [
    "Name the situation you are preparing for and say what you are excited about and scared of.",
    "Predict one achievement you will have completed by a fixed future date, using the future perfect.",
    "Say how long you will have been doing an activity by then, using the future perfect continuous.",
    "Describe the support and routines that will help you adjust, then give your forecast to a partner.",
  ],
  model: [
    ["A", "I’m excited about starting my master’s in Toronto, but I’m scared of speaking in seminars."],
    ["B", "By December, you’ll have given several presentations, and your confidence will have grown."],
    ["A", "I hope so. By then I’ll have been living there for six months, so daily life should feel easier."],
    ["B", "Once you’ve become accustomed to the pace, you’ll wonder why you worried so much."],
  ],
} satisfies UseItData;
