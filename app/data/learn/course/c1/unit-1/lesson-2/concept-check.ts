import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction:
    "Choose the answer that matches the meaning in context. Use the whole sentence, not only the highlighted words.",
  questions: [
    {
      context: "Maintaining a friendship often means making room for it.",
      question: "What does maintaining a friendship require?",
      options: [
        "Avoiding difficult conversations.",
        "Deliberately creating time for it.",
        "Waiting until you have free time.",
      ],
      answer: "Deliberately creating time for it.",
    },
    {
      context: "Reconnecting after years apart can feel natural.",
      question: "What does reconnecting mean?",
      options: [
        "Ending a friendship permanently.",
        "Moving to a new city.",
        "Meeting again after a period apart.",
      ],
      answer: "Meeting again after a period apart.",
    },
    {
      context:
        "Learning to disagree without becoming defensive is essential to sustaining trust.",
      question: "What is essential?",
      options: [
        "Disagreeing while staying open to the other person.",
        "Avoiding disagreement completely.",
        "Winning every argument.",
      ],
      answer: "Disagreeing while staying open to the other person.",
    },
    {
      context: "Revisiting the conversation prevented resentment from building.",
      question: "What did revisiting the conversation do?",
      options: [
        "It ended the friendship.",
        "It stopped bad feelings from growing.",
        "It made the argument worse.",
      ],
      answer: "It stopped bad feelings from growing.",
    },
    {
      context: "It’s worth reaching out first.",
      question: "What does this mean?",
      options: [
        "You must wait for the other person to contact you.",
        "The friendship has no value.",
        "It is a good idea to contact the person first.",
      ],
      answer: "It is a good idea to contact the person first.",
    },
    {
      context: "We agreed to rebuild the habit of calling each other.",
      question: "Which pattern follows agree?",
      options: [
        "agree + to + infinitive",
        "agree + gerund",
        "agree + past participle",
      ],
      answer: "agree + to + infinitive",
    },
  ],
} satisfies ConceptCheckData;
