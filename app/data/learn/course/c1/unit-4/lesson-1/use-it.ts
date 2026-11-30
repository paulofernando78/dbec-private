import type { UseItData } from "../../../lesson-step-types";

export const useIt = {
  type: "use-it",
  slug: "use-it",
  label: "Use it",
  instruction:
    "Work in pairs. Each of you has a card describing a belief from your own background. Interview each other about it, then decide together what an outsider might misunderstand. Read the model once, then cover it and use your own ideas.",
  prompts: [
    "Student A: describe a belief or ritual from your family or region. Say what people do, when they do it, and what it is meant to prevent or bring about.",
    "Student B: ask at least three questions to find out what the practice means to the people who follow it, rather than only what it looks like.",
    "Student B: say how the practice might look to an outsider. Is it superstition, caution, tradition, or something else?",
    "Student A: agree, nuance, or reject that reading. Use a reporting clause such as it is often claimed that, research suggests that, or people maintain that.",
    "Together: choose one sentence that both of you can accept and one point you still disagree about, then swap cards and repeat with the belief you have not discussed yet.",
  ],
  model: [
    ["A", "In my grandmother’s village, people leave a small dish of salt by the door when someone is ill. It’s meant to keep the illness from settling in the house."],
    ["B", "Who does the ritual, and does everyone in the family take it seriously?"],
    ["A", "Mostly the older generation, though my aunt does it too. I’d call it a way of showing care rather than a belief in magic."],
    ["B", "From outside, it would look like superstition. But if it gives the family an illusion of control at an anxious time, it may be doing real work."],
    ["A", "It is often claimed that rituals persist because they offer comfort, and I think that’s true here."],
    ["B", "Then we agree on the comfort and disagree on the salt."],
  ],
} satisfies UseItData;
