import type { UseItData } from "../../../lesson-step-types";

export const useIt = {
  type: "use-it",
  slug: "use-it",
  label: "Use it",
  instruction:
    "Work in pairs. Student A describes someone whose lifestyle changed; Student B works out who the person is and what the change cost them. Read the model once, then cover it and use your own ideas.",
  prompts: [
    "Student A: describe someone you know who changed their lifestyle significantly. Do not give the name or the profession; offer three details instead.",
    "Student B: ask three questions to find out who the person is, what changed, and what they gave up.",
    "Student A: answer using at least two relative clauses, including one where the pronoun could be omitted.",
    "Student B: summarise the story in two sentences, using who, where, or the ones.",
    "Together: decide whether the change was liberating or simply precarious, and give one reason each.",
  ],
  model: [
    [
      "A",
      "Someone I know left a job that paid well to run a small café in a town where nothing stays open after eight.",
    ],
    ["B", "Was the decision about money, or about the hours she was working?"],
    [
      "A",
      "Both. The routine that she had built her twenties around stopped making sense after her second child.",
    ],
    ["B", "So she traded security for control. What does she miss?"],
    [
      "A",
      "The colleagues whose expertise she relied on. She says the work is more meaningful and the income far less predictable.",
    ],
    [
      "B",
      "That sounds like the changes affecting my own generation — the ones our parents still find incomprehensible.",
    ],
  ],
} satisfies UseItData;
