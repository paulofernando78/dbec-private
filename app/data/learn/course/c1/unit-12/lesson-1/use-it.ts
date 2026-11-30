import type { UseItData } from "../../../lesson-step-types";

export const useIt = {
  type: "use-it",
  slug: "use-it",
  label: "Use it",
  instruction:
    "Work in pairs. One of you presents a growth decision from a brief; the other challenges it as an investor. Read the model once, then cover it and use your own brief.",
  prompts: [
    "Student A: describe the company and the opportunity in three or four sentences. Include one number that makes the offer attractive.",
    "Student B: ask two questions about risk before you comment on the proposal. Do not repeat the information A has already given.",
    "Student B: raise one condition under which the plan would fail, using Were … to … or Should … .",
    "Student A: respond with the likely consequence using Had we … or a result clause, then name one safeguard.",
    "Swap roles and repeat with a different brief.",
  ],
  model: [
    [
      "A",
      "We’ve been approached by a distributor who wants our entire output for two years. It would double our revenue and give us three new markets.",
    ],
    [
      "B",
      "Before I comment, what happens to your other customers if you accept? And who sets the price after the first year?",
    ],
    [
      "A",
      "We’d keep a small direct channel, and prices are renegotiated annually.",
    ],
    [
      "B",
      "Then my concern is exposure. Should the distributor withdraw, you would lose most of your volume in a single quarter.",
    ],
    [
      "A",
      "That’s fair. Had we taken a deal like this three years ago, we would have had no capacity to serve anyone else.",
    ],
    [
      "B",
      "So keep the direct channel alive and work toward a shared forecast before you sign. I’d support that version.",
    ],
  ],
} satisfies UseItData;
