import type { UseItData } from "../../../lesson-step-types";

export const useIt = {
  type: "use-it",
  slug: "use-it",
  label: "Use it",
  instruction:
    "Describe a creative person you know and the work they would suit. Read the model once. Then cover it and use your own ideas.",
  prompts: [
    "Name two qualities of a creative person you know, using both the noun and the adjective form.",
    "Describe the kind of work that person would suit, using a reduced relative clause instead of who is.",
    "Explain which qualification matters most for that work and why, using a quality noun.",
    "Recommend the best candidate for a creative role to your partner and justify your choice in three sentences.",
  ],
  model: [
    ["A", "My cousin is a curious, resourceful person able to learn new software in a week."],
    ["B", "That sounds like someone suited to product design, which needs both patience and originality."],
    ["A", "She also has the discipline to finish what she starts, and that matters more than raw talent."],
    ["B", "Then she’s the candidate I’d hire, because a designer combining curiosity with discipline brings real innovation."],
  ],
} satisfies UseItData;
