import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction:
    "Check the meaning. Choose the answer that matches the situation.",
  questions: [
    {
      context:
        "What are you going to do on New Year’s Eve? — I’m going to watch fireworks.",
      question: "What is the plan?",
      options: ["To watch fireworks", "To stay home", "To visit cousins"],
      answer: "To watch fireworks",
    },
    {
      context:
        "Where are they going to celebrate? — They’re going to celebrate at home.",
      question: "What does where ask about?",
      options: ["A time", "A place", "A person"],
      answer: "A place",
    },
    {
      context:
        "___ is Mia going to get to the party? — She’s going to take a taxi.",
      question: "Which word completes the question?",
      options: ["When", "Who", "How"],
      answer: "How",
    },
    {
      context: "The party is at eight.",
      question: "You want to know the time. Which question do you ask?",
      options: [
        "Where is the party going to start?",
        "When is the party going to start?",
        "Who is going to come to the party?",
      ],
      answer: "When is the party going to start?",
    },
  ],
} satisfies ConceptCheckData;
