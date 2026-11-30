import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction: "Choose the answer. Use meaning, stance, and context—not only the grammar form.",
  questions: [
    {
      context: "After finishing my regular work, I stayed up to prepare tomorrow’s report.",
      question: "Who finished the regular work?",
      options: [
        "The same person who stayed up",
        "A colleague in the same office",
        "Nobody, because the work was postponed",
      ],
      answer: "The same person who stayed up",
    },
    {
      context: "Whenever I feel sleepy, I race off outside for ten minutes.",
      question: "What does race off mean?",
      options: ["Leave quickly", "Fall asleep", "Slow down"],
      answer: "Leave quickly",
    },
    {
      context: "I sometimes doze off after lunch, but a short walk helps me perk up.",
      question: "What happens after the short walk?",
      options: [
        "He gains energy again.",
        "He falls asleep at his desk.",
        "He leaves the office for the day.",
      ],
      answer: "He gains energy again.",
    },
    {
      context: "I’m not very approachable right after waking up.",
      question: "When is the speaker unfriendly?",
      options: [
        "Immediately after getting up",
        "Shortly before going to bed",
        "During the whole morning",
      ],
      answer: "Immediately after getting up",
    },
    {
      context: "While taking my lunch break, I often sneak a five-minute nap.",
      question: "What does while taking mean here?",
      options: [
        "During the lunch break",
        "After the lunch break",
        "Instead of taking a lunch break",
      ],
      answer: "During the lunch break",
    },
  ],
} satisfies ConceptCheckData;
