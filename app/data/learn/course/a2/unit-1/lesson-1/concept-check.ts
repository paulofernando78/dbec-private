import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction:
    "Check the meaning. Choose the answer that matches the situation.",
  questions: [
    {
      context: "A: I’m Maya. I’m from Brazil. B: He’s my classmate, Leo.",
      question: "Where is Maya from?",
      options: ["Brazil", "Mexico", "Spain"],
      answer: "Brazil",
    },
    {
      context: "This is my class. Ana is our teacher.",
      question: "Who is Ana?",
      options: ["Maya’s classmate", "The teacher", "Maya’s sister"],
      answer: "The teacher",
    },
    {
      context: "___ name’s Leo. (He)",
      question: "Which word completes the sentence?",
      options: ["His", "Her", "Their"],
      answer: "His",
    },
    {
      context: "You meet a new student and want to know their name.",
      question: "Which question do you ask?",
      options: [
        "Where are you from?",
        "What’s your name?",
        "Who’s your friend?",
      ],
      answer: "What’s your name?",
    },
  ],
} satisfies ConceptCheckData;
