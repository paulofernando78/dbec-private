import type { UseItData } from "../../../lesson-step-types";

export const useIt = {
  type: "use-it",
  slug: "use-it",
  label: "Use it",
  instruction:
    "Comment on how a past problem was handled. Read the model once. Then cover it and use your own ideas.",
  prompts: [
    "Describe what happened and what the person did.",
    "Criticise one action with should or shouldn’t have.",
    "Offer an alternative with could have or would have.",
    "Record two criticisms and two alternative actions.",
  ],
  model: [
    ["A", "Drew forgot our anniversary. He should have written the date down."],
    ["B", "He could have set a reminder on his phone."],
    ["A", "And he made an excuse instead of apologising."],
    ["B", "I would have admitted the mistake and planned a special dinner."],
  ],
} satisfies UseItData;
