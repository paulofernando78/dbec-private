import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction:
    "Choose the answer that matches the meaning in context. Use the whole sentence, not only the highlighted words.",
  questions: [
    {
      context: "Whoever takes responsibility for an animal must meet its needs.",
      question: "Who must meet the animal’s needs?",
      options: [
        "Any person who takes responsibility for it.",
        "Whoever found it, for the first year.",
        "Only the person who owns it legally.",
      ],
      answer: "Any person who takes responsibility for it.",
    },
    {
      context:
        "Whatever intelligence we recognize in other species should influence how we use them.",
      question: "What is the subject of should influence?",
      options: [
        "Other species.",
        "The clause Whatever intelligence we recognize in other species.",
        "We.",
      ],
      answer: "The clause Whatever intelligence we recognize in other species.",
    },
    {
      context: "Animals classified as pests may nonetheless be indispensable.",
      question: "What does indispensable mean here?",
      options: [
        "Easy to remove.",
        "Harmful and unwanted.",
        "Impossible to replace in that ecosystem.",
      ],
      answer: "Impossible to replace in that ecosystem.",
    },
    {
      context:
        "Ethical conservation balances individual welfare against population survival.",
      question: "What does this involve?",
      options: [
        "Weighing two interests that can conflict.",
        "Protecting individuals at all costs.",
        "Choosing one interest and ignoring the other.",
      ],
      answer: "Weighing two interests that can conflict.",
    },
    {
      context:
        "Captive-bred animals retained the behaviours they will need in the wild.",
      question: "What does this suggest about the breeding programme?",
      options: [
        "It kept the animals permanently in zoos.",
        "It reduced the species’ population.",
        "It prepared the animals for release.",
      ],
      answer: "It prepared the animals for release.",
    },
  ],
} satisfies ConceptCheckData;
