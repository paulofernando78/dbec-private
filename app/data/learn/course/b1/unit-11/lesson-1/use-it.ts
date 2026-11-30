import type { UseItData } from "../../../lesson-step-types";

export const useIt = {
  type: "use-it",
  slug: "use-it",
  label: "Use it",
  instruction:
    "Tell the story of four milestones in your life. Read the model once. Then cover it and use your own ideas.",
  prompts: [
    "Name four milestones in order.",
    "Connect them with before, after, once, and as soon as.",
    "Use the past perfect for what had already happened.",
    "Present the timeline and check the order with your partner.",
  ],
  model: [
    ["A", "Before I graduated, I had never worked."],
    ["B", "What did you do after you finished school?"],
    ["A", "As soon as I got my first job, I moved out of my parents’ house."],
    ["B", "By the time I was twenty-five, I had already changed careers twice."],
  ],
} satisfies UseItData;
