import type { UseItData } from "../../../lesson-step-types";

export const useIt = {
  type: "use-it",
  slug: "use-it",
  label: "Use it",
  instruction:
    "Work in pairs. Student A has an event and a wardrobe; Student B has a budget and one unbreakable rule from the host. Plan an outfit together. Read the model once, then cover it and use your own details.",
  prompts: [
    "Student A: describe the event, the dress code, and two garments you already own. Say which one you trust and which one worries you.",
    "Student B: keep your budget to yourself for now. Ask A two questions about the venue, the guests, and how A wants to be seen.",
    "Student B: recommend one combination using at least two expressions from this lesson, then reveal your budget and the host’s rule.",
    "Student A: accept, adapt, or reject the recommendation, and explain what it would say about you.",
    "Together: agree on one outfit and one detail that neither of you is willing to compromise on.",
  ],
  model: [
    [
      "A",
      "It’s a gallery opening, and the invitation says “smart, but not formal”. I have a navy suit and a very bright green jacket I love.",
    ],
    [
      "B",
      "Who will be there, and do you want to be noticed or to observe quietly?",
    ],
    [
      "A",
      "Mostly curators and two people I want to work with. I’d like to stand out without looking as if I’m trying to.",
    ],
    [
      "B",
      "Then wear the navy trousers with the green jacket. It’s expressive, but the cut is understated.",
    ],
    [
      "A",
      "I’d rather not spend anything. The jacket needs a plain shirt, though, and mine is a bit loud.",
    ],
    [
      "B",
      "I can lend you one, provided you return it on Monday — and no trainers, because the host is strict about that.",
    ],
  ],
} satisfies UseItData;
