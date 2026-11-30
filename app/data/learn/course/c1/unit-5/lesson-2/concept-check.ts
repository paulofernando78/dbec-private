import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction:
    "Choose the answer that matches the meaning in context. Use the whole sentence, not only the highlighted words.",
  questions: [
    {
      context: "The show was so gripping that I watched it twice.",
      question: "What does the sentence explain?",
      options: [
        "How long each episode lasted.",
        "The result of how gripping the show was.",
        "The reason the show was commissioned.",
      ],
      answer: "The result of how gripping the show was.",
    },
    {
      context: "It had such a convoluted plot that viewers gave up.",
      question: "Which pattern does the sentence use?",
      options: [
        "so + adjective + that",
        "such + adjective + that",
        "such + a + adjective + noun + that",
      ],
      answer: "such + a + adjective + noun + that",
    },
    {
      context: "The format gives familiarity while leaving uncertainty.",
      question: "What does the format balance?",
      options: [
        "Recognizable conventions and unanswered questions.",
        "Comedy and tragedy in equal measure.",
        "A large budget and a small cast.",
      ],
      answer: "Recognizable conventions and unanswered questions.",
    },
    {
      context: "The audience can alter the outcome of the final episode.",
      question: "What can the audience change?",
      options: [
        "The actors’ contracts.",
        "How the story ends.",
        "When the episode is broadcast.",
      ],
      answer: "How the story ends.",
    },
    {
      context: "The series is a co-production between two studios.",
      question: "What does that mean?",
      options: [
        "Two companies make and fund it together.",
        "It is a repeat of an older series.",
        "It has two presenters.",
      ],
      answer: "Two companies make and fund it together.",
    },
  ],
} satisfies ConceptCheckData;
