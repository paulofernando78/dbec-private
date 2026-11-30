import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction: "Choose the answer. Use meaning, stance, and context—not only the grammar form.",
  questions: [
    {
      context: "Even if I’m exhausted, I stay wide awake in bed.",
      question: "What does even if tell us?",
      options: [
        "Being exhausted does not change the result.",
        "He sleeps well when he is exhausted.",
        "He is exhausted only in the morning.",
      ],
      answer: "Being exhausted does not change the result.",
    },
    {
      context: "I can manage on five hours of sleep as long as I take a power nap, but that isn’t ideal.",
      question: "What does as long as introduce?",
      options: [
        "A condition the result depends on",
        "A reason for the result",
        "An exception to the result",
      ],
      answer: "A condition the result depends on",
    },
    {
      context: "Unless you create a proper bedtime routine, the problem may continue.",
      question: "What does unless mean here?",
      options: [
        "If you do not create a routine",
        "Whether or not you create a routine",
        "After you have created a routine",
      ],
      answer: "If you do not create a routine",
    },
    {
      context: "I silence my phone just in case a client calls.",
      question: "Why does he silence the phone?",
      options: [
        "To prepare for a possible call",
        "Because a client has already called",
        "Because he wants to call a client",
      ],
      answer: "To prepare for a possible call",
    },
    {
      context: "I wake up early only if I have somewhere to be.",
      question: "When does he wake up early?",
      options: [
        "Only when he has an appointment",
        "Every day, whatever happens",
        "When he has nothing to do",
      ],
      answer: "Only when he has an appointment",
    },
  ],
} satisfies ConceptCheckData;
