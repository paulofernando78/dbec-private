import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction: "Choose the answer. Use meaning, stance, and context—not only the grammar form.",
  questions: [
    {
      context: "If I hadn’t been so careless, I would still have my wallet.",
      question: "What is the time relationship in this sentence?",
      options: [
        "A past cause with a present result",
        "A present cause with a past result",
        "A future condition with a future result",
      ],
      answer: "A past cause with a present result",
    },
    {
      context: "If I’d researched the route properly, I wouldn’t be dealing with a replacement passport now.",
      question: "What does now signal?",
      options: [
        "The consequence is a present situation.",
        "The research happened this morning.",
        "The next trip will start soon.",
      ],
      answer: "The consequence is a present situation.",
    },
    {
      context: "And if someone hadn’t helped us, we’d probably still be trying to reach the hotel.",
      question: "What does would still be trying describe?",
      options: [
        "An activity that would be in progress now",
        "A journey that finished yesterday",
        "A plan for the next trip",
      ],
      answer: "An activity that would be in progress now",
    },
    {
      context: "A well-planned trip can still leave room for spontaneous, light-hearted experiences.",
      question: "What does light-hearted mean?",
      options: ["Relaxed and cheerful", "Carefully organized", "Financially cheap"],
      answer: "Relaxed and cheerful",
    },
    {
      context: "A good traveler is open-minded, nonjudgmental, and sometimes nonconforming.",
      question: "Which person is nonjudgmental?",
      options: [
        "Someone who does not criticize other people’s choices",
        "Someone who avoids every unfamiliar custom",
        "Someone who forms an opinion about everything quickly",
      ],
      answer: "Someone who does not criticize other people’s choices",
    },
  ],
} satisfies ConceptCheckData;
