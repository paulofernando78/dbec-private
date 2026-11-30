import type { UseItData } from "../../../lesson-step-types";

export const useIt = {
  type: "use-it",
  slug: "use-it",
  label: "Use it",
  instruction:
    "Pass on two messages to a third person. Read the model once. Then cover it and use your own ideas.",
  prompts: [
    "Tell your partner a fact to relay.",
    "Add a request with tell + person + (not) to + verb.",
    "Relay a question with ask + if/whether or a wh-word.",
    "Compare the relayed message with the original and correct one detail.",
  ],
  model: [
    ["A", "Could you tell Marco that the meeting has moved to Thursday?"],
    ["B", "Sure. Anything else?"],
    ["A", "Please ask him if he can bring the budget report."],
    ["B", "OK. And can you tell him not to wait for me?"],
  ],
} satisfies UseItData;
