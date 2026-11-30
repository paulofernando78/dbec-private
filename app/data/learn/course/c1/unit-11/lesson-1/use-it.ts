import type { UseItData } from "../../../lesson-step-types";

export const useIt = {
  type: "use-it",
  slug: "use-it",
  label: "Use it",
  instruction:
    "Work in pairs. Student A has a timeline of events; Student B has the outcomes those events produced. Rebuild the story in the right order, then present it as a short case study.",
  prompts: [
    "Student A: read your timeline aloud in the order printed, without explaining what any event led to.",
    "Student B: read the outcomes and decide which event produced each one. Ask A for the missing links.",
    "Together, reorder the story so that each cause comes before its effect. Mark the sequence with only after, by the time, or having + past participle.",
    "Student B: present the case study in ninety seconds. Describe the achievement with at least two compound adjectives and one superlative compound adjective.",
    "Student A: challenge one claim. Ask whether the achievement came from collaboration or individual brilliance, and demand evidence. Swap roles.",
  ],
  model: [
    ["A", "The first entry is 2004: a local survey with forty households. Then nothing until 2009."],
    ["B", "The gap matters. Having spent five years collecting evidence, the team could finally approach the council with something credible."],
    ["A", "So the 2009 meeting is the turning point, not the 2014 award."],
    ["B", "Exactly. Only after years of incremental progress did the scheme gain national attention."],
    ["A", "And the founder is usually described as a lone visionary."],
    ["B", "That’s the part I’d challenge. It was a long-term, evidence-based effort, and the most far-reaching results came from a coalition of tenants and researchers."],
  ],
} satisfies UseItData;
