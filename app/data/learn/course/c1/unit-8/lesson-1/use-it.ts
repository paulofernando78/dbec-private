import type { UseItData } from "../../../lesson-step-types";

export const useIt = {
  type: "use-it",
  slug: "use-it",
  label: "Use it",
  instruction:
    "Work in pairs. Take the parts of a customer and a shop assistant and resolve a return. Student A knows what went wrong and what they want; Student B knows the store policy. Read the model once, then cover it and use your own details.",
  prompts: [
    "Student A: describe what you bought, what is wrong with it, and what you want the shop to do.",
    "Student B: ask two questions to establish the facts, then explain the store’s policy to A instead of simply refusing.",
    "Student A: respond to the policy. Accept it, ask for an alternative, or explain why it does not fit your case.",
    "Student B: offer A one solution and recommend one alternative, keeping the direct and indirect objects in the right order.",
    "Swap roles and repeat with a different item and a different policy.",
  ],
  model: [
    ["A", "I bought this jacket last Saturday, and the zip has already broken. I’d like you to exchange it for the same model in a larger size."],
    ["B", "Do you have the receipt with you? And was the jacket worn outdoors?"],
    ["A", "Here it is. I wore it twice, but the fault appeared the first time."],
    ["B", "Thank you. I can offer you a replacement today, though I should explain the policy to you first: faulty items can be exchanged within thirty days."],
    ["A", "That works for me. Could you also recommend a coat that’s warm without being bulky?"],
    ["B", "Certainly. I’ll show you two options and send the details to your email."],
  ],
} satisfies UseItData;
