import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction:
    "Choose the answer that matches the meaning in context. Use the whole sentence, not only the highlighted words.",
  questions: [
    {
      context: "It is often claimed that athletes perform better in their lucky socks.",
      question: "What does the sentence tell us about the claim?",
      options: [
        "It has been confirmed by controlled studies.",
        "Nobody has ever made this claim.",
        "It is repeated widely but not presented as proved.",
      ],
      answer: "It is repeated widely but not presented as proved.",
    },
    {
      context: "The ritual gives her an illusion of control before exams.",
      question: "What does the ritual actually give her?",
      options: [
        "A feeling of influence over an uncertain outcome.",
        "A guarantee of better results.",
        "A reason to stop preparing.",
      ],
      answer: "A feeling of influence over an uncertain outcome.",
    },
    {
      context: "He wouldn’t attribute his success to fate.",
      question: "How does he explain his success?",
      options: [
        "As a subject he refuses to discuss.",
        "As the result of something other than destiny.",
        "As pure destiny.",
      ],
      answer: "As the result of something other than destiny.",
    },
    {
      context: "In her village, leaving food out for the spirits is ordinary caution.",
      question: "How is the practice seen there?",
      options: [
        "As a dangerous irrational habit.",
        "As a recent fashion among young people.",
        "As a sensible precaution rather than superstition.",
      ],
      answer: "As a sensible precaution rather than superstition.",
    },
    {
      context: "They say the show will be cancelled.",
      question: "Which sentence reports the same idea without naming a source?",
      options: [
        "It is said that the show will be cancelled.",
        "It says that the show will be cancelled.",
        "The show is said to cancel itself.",
      ],
      answer: "It is said that the show will be cancelled.",
    },
  ],
} satisfies ConceptCheckData;
