import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction: "Choose the answer. Use meaning, stance, and context—not only the grammar form.",
  questions: [
    {
      context: "I’d take it to the police, even if I really needed the money.",
      question: "What does even if add here?",
      options: [
        "His need for money would not change his decision.",
        "He would keep the money because he needs it.",
        "He is unsure whether he really needs the money.",
      ],
      answer: "His need for money would not change his decision.",
    },
    {
      context: "I still wouldn’t keep it unless there were absolutely no way to find the owner.",
      question: "In which situation would he keep the wallet?",
      options: [
        "If identifying the owner were completely impossible",
        "If the owner offered him a reward",
        "If the wallet contained no cash at all",
      ],
      answer: "If identifying the owner were completely impossible",
    },
    {
      context: "Only if the owner genuinely wanted to offer one.",
      question: "What does only if emphasize?",
      options: [
        "That this condition is necessary for him to accept",
        "That he expects a reward every time he helps",
        "That the owner has already offered him a reward",
      ],
      answer: "That this condition is necessary for him to accept",
    },
    {
      context: "If I were in that situation, I would report it.",
      question: "Why is were used rather than was?",
      options: [
        "It presents an unreal situation in careful, formal style.",
        "It refers to a real event that happened in the past.",
        "It shows that the reporting has already taken place.",
      ],
      answer: "It presents an unreal situation in careful, formal style.",
    },
    {
      context: "Keeping the wallet would be unethical, dishonest, illegal, and irresponsible.",
      question: "Which word is the opposite of responsible?",
      options: ["Irresponsible", "Unresponsible", "Disresponsible"],
      answer: "Irresponsible",
    },
  ],
} satisfies ConceptCheckData;
