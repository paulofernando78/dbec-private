import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction:
    "Choose the answer that matches the meaning in context. Use the whole sentence, not only the highlighted words.",
  questions: [
    {
      context:
        "I tend to invest in understated pieces rather than follow the trend.",
      question: "What does the speaker usually do?",
      options: [
        "Buy whatever is fashionable that season.",
        "Avoid spending money on clothes at all.",
        "Buy restrained clothes that are worth the money.",
      ],
      answer: "Buy restrained clothes that are worth the money.",
    },
    {
      context:
        "People who claim to disregard fashion are still making a statement about identity.",
      question: "What does the speaker believe?",
      options: [
        "Ignoring fashion still communicates something.",
        "People who ignore fashion have no identity.",
        "Fashion means nothing to anyone.",
      ],
      answer: "Ignoring fashion still communicates something.",
    },
    {
      context:
        "Trends can be stimulating, provided they don’t become a substitute for personal judgment.",
      question: "What does provided introduce here?",
      options: [
        "A condition that must be met.",
        "A reason that explains the trend.",
        "A result that has already happened.",
      ],
      answer: "A condition that must be met.",
    },
    {
      context: "She has grown to appreciate tailored jackets.",
      question: "What does this tell us about her taste?",
      options: [
        "It ended suddenly last year.",
        "It changed gradually over time.",
        "It has never changed.",
      ],
      answer: "It changed gradually over time.",
    },
    {
      context: "I’d rather stand out than blend into the crowd.",
      question: "Which pattern does would rather follow?",
      options: [
        "would rather + bare infinitive + than + bare infinitive",
        "would rather + to infinitive + than + gerund",
        "would rather + gerund + than + past participle",
      ],
      answer: "would rather + bare infinitive + than + bare infinitive",
    },
  ],
} satisfies ConceptCheckData;
