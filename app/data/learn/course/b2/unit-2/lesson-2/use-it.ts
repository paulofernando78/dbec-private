import type { UseItData } from "../../../lesson-step-types";

export const useIt = {
  type: "use-it",
  slug: "use-it",
  label: "Use it",
  instruction:
    "Rank three explanations for a mystery and identify the evidence you still need. Read the model once. Then cover it and use your own ideas.",
  prompts: [
    "Describe the event and say how certain the witnesses are, using a verb of belief.",
    "Offer two possible explanations with might have, could have, or may have.",
    "Reject one explanation with can’t have or couldn’t have, and give your reason.",
    "Rank your three explanations from most to least likely and say what evidence is missing.",
  ],
  model: [
    ["A", "Witnesses are positive they saw lights above the harbor, but nobody knows for a fact what they were."],
    ["B", "They could have been part of a drone show, although no event was scheduled that night."],
    ["A", "They can’t have been military tests, because the authorities would have announced them."],
    ["B", "Then a drone show is the most likely explanation, but we still need the flight records to confirm it."],
  ],
} satisfies UseItData;
