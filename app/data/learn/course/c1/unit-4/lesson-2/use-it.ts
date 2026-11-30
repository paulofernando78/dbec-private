import type { UseItData } from "../../../lesson-step-types";

export const useIt = {
  type: "use-it",
  slug: "use-it",
  label: "Use it",
  instruction:
    "Work in pairs. Each of you has a card describing an unusual claim: one is probably true, one is probably false. Present your claim, question your partner’s, and decide which story you would publish. Read the model once, then cover it and use your own ideas.",
  prompts: [
    "Student A: present the claim on your card in three or four sentences. Give the details that make it striking, but do not say whether you believe it.",
    "Student B: ask two questions about the source. Who first reported it, and has anyone independent confirmed it?",
    "Student B: say which parts of the story sound credible and which sound fabricated, and explain why.",
    "Student A: report what supporters of the claim say, using it is claimed that, it has been suggested that, or the witness was alleged to have ….",
    "Together: decide which of the two claims you would publish and what you would add to protect your readers, then swap cards and present the claim you have not presented yet.",
  ],
  model: [
    ["A", "A hotel in the mountains says a guest vanished from a locked room in 1998. The footage from the corridor is believed to have been recorded the same night."],
    ["B", "Who released the footage, and has the family ever confirmed the date?"],
    ["A", "It has been suggested that a local journalist found it in an archive. The family has never commented."],
    ["B", "Then the date is unsubstantiated. The story could still be true, but the detail that makes it convincing is the one nobody has corroborated."],
    ["A", "The guest was also alleged to have left a note that nobody has produced."],
    ["B", "That settles it for me. We can publish the disappearance, not the locked room."],
  ],
} satisfies UseItData;
