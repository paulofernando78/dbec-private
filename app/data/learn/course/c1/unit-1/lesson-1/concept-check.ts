import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction:
    "Choose the answer that matches the meaning in context. Use the whole sentence, not only the highlighted words.",
  questions: [
    {
      context: "I can fall back on Maya when things go wrong.",
      question: "What does this tell us about Maya?",
      options: [
        "She is someone the speaker can rely on.",
        "She avoids helping the speaker.",
        "She is a new acquaintance.",
      ],
      answer: "She is someone the speaker can rely on.",
    },
    {
      context: "He takes his friends for granted.",
      question: "How does he treat his friends?",
      options: [
        "He assumes their support will always be there.",
        "He rarely sees them.",
        "He appreciates their support.",
      ],
      answer: "He assumes their support will always be there.",
    },
    {
      context: "We don’t always see eye to eye.",
      question: "What do the speakers do?",
      options: [
        "They never speak to each other.",
        "They avoid eye contact.",
        "They sometimes disagree.",
      ],
      answer: "They sometimes disagree.",
    },
    {
      context: "Their friendship became an exercise in keeping score.",
      question: "What is the problem?",
      options: [
        "They have stopped seeing each other.",
        "They share too many interests.",
        "They focus on who has done more for whom.",
      ],
      answer: "They focus on who has done more for whom.",
    },
    {
      context: "After university, we drifted apart.",
      question: "What happened to the friendship?",
      options: [
        "It became stronger over time.",
        "It became gradually less close.",
        "It ended suddenly after an argument.",
      ],
      answer: "It became gradually less close.",
    },
    {
      context: "She spoke frankly about the problem.",
      question: "How did she speak?",
      options: [
        "Angrily and loudly.",
        "Directly and honestly.",
        "Vaguely and politely.",
      ],
      answer: "Directly and honestly.",
    },
  ],
} satisfies ConceptCheckData;
