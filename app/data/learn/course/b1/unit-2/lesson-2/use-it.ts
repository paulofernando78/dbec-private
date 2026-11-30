import type { UseItData } from "../../../lesson-step-types";

export const useIt = {
  type: "use-it",
  slug: "use-it",
  label: "Use it",
  instruction:
    "Compare two jobs you know well. Read the model once. Then cover it and use your own ideas.",
  prompts: [
    "Name the two jobs you are comparing.",
    "Compare the salary and the working hours.",
    "Compare how demanding or creative each job is.",
    "Choose one job and give three reasons, using sequencing words.",
  ],
  model: [
    ["A", "I’m comparing a project manager role with a software developer role."],
    ["B", "Which one pays better?"],
    ["A", "The project manager job is slightly better paid, but it has longer hours."],
    ["B", "First of all, developers have more flexible schedules. However, the salary is lower. In conclusion, the developer role suits me better."],
  ],
} satisfies UseItData;
