import type { UseItData } from "../../../lesson-step-types";

export const useIt = {
  type: "use-it",
  slug: "use-it",
  label: "Use it",
  instruction:
    "Work in pairs. Each of you holds a job offer the other cannot see. Compare the two workplaces and decide together which offer is better. Read the model once, then cover it and use your own notes.",
  prompts: [
    "Student A: describe your offer in four sentences. Include the salary, the level of autonomy, and one condition attached to it.",
    "Student B: describe your offer in four sentences. Include the management style and how performance is measured.",
    "Student B: ask A one question that tests whether the autonomy is genuine, using provided that or unless.",
    "Student A: answer, then name one advantage of B’s offer that yours does not have.",
    "Together: recommend one offer for a person who wants to develop quickly, and justify the choice.",
  ],
  model: [
    [
      "A",
      "My offer pays slightly more and comes with full ownership of a product line. Autonomy starts after three months, and I report to the founder.",
    ],
    [
      "B",
      "Mine pays less, but the team sets its own targets and reviews outcomes every quarter. Nobody is judged on hours.",
    ],
    [
      "B",
      "Provided that your targets are agreed in writing, that autonomy sounds genuine. Is the review based on outcomes or on visibility?",
    ],
    [
      "A",
      "Outcomes, apparently, though the founder still likes to see people in the office.",
    ],
    [
      "B",
      "Then your offer develops you faster, unless you need a manager who protects your time.",
    ],
    [
      "A",
      "I’d take yours. A resilient workplace succeeds insofar as people can challenge decisions, and yours already invites that.",
    ],
  ],
} satisfies UseItData;
