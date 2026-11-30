import type { UseItData } from "../../../lesson-step-types";

export const useIt = {
  type: "use-it",
  slug: "use-it",
  label: "Use it",
  instruction:
    "Work in pairs. Each of you has a different nominee for a community award, but neither card shows why the person deserves it. Interview each other, then agree on one nominee.",
  prompts: [
    "Student A: describe your nominee without naming the award. Give the facts on your card but keep the strongest reason to yourself until B asks.",
    "Student B: ask three questions that test whether the person’s contribution is sustained rather than merely visible.",
    "Student B: present your own nominee in the same way, then answer A’s questions.",
    "Together, compare the two people. Use at least two phrasal verbs (look up to, step up, own up to, come across as, back down) and two compound adjectives.",
    "Agree on one nominee and justify the choice to the class in two sentences. Explain what the other person would have been praised for in public.",
  ],
  model: [
    ["A", "My nominee has run a night shelter for nine years. She has never given an interview."],
    ["B", "Does she step up only when the council fails, or is she there every week?"],
    ["A", "Every week, including the winters when funding collapsed."],
    ["B", "That’s what I’d call everyday heroism. My nominee, by contrast, comes across as impressive but has been involved for eighteen months."],
    ["A", "I look up to both of them, but I’d rather reward the person nobody would notice losing."],
    ["B", "Agreed. I won’t back down on that, even though the other candidate is better known."],
  ],
} satisfies UseItData;
