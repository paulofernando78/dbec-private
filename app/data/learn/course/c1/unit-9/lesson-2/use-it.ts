import type { UseItData } from "../../../lesson-step-types";

export const useIt = {
  type: "use-it",
  slug: "use-it",
  label: "Use it",
  instruction:
    "Work in pairs. Student A is a careers adviser; Student B is choosing between two environmentally focused paths. A knows the conditions of each placement, B knows their own constraints. Read the model once, then cover it and use your own options.",
  prompts: [
    "Student A: present the two options with their conditions — time away, pay, location, and contract length.",
    "Student B: ask two questions about working conditions before you react to either option.",
    "Student B: describe one fear with whenever or wherever, and one fixed condition with when or where.",
    "Student A: respond with a compromise and recommend one option, giving a reason.",
    "Swap roles and repeat with a different pair of careers.",
  ],
  model: [
    ["A", "You’ve narrowed it to two options: a coastal survey placement and a policy internship in the city."],
    ["B", "The survey sounds fascinating, but I get seasick and I’d be away for months."],
    ["A", "Then be honest about that. Wherever field researchers work, they have to adapt, and no one expects you to enjoy every condition."],
    ["B", "The policy role is safer, but I’d miss the fieldwork."],
    ["A", "Whenever students split their time between the two, they tend to build stronger networks. Could you negotiate a hybrid?"],
    ["B", "Maybe. When funding becomes uncertain, versatility matters, so a mixed profile might protect me either way."],
  ],
} satisfies UseItData;
