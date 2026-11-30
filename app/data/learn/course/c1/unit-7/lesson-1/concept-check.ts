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
        "The flexibility that previous employees rarely requested is now expected.",
      question: "Can that be left out?",
      options: [
        "Yes, because the clause is non-defining.",
        "Yes, because it is the object of requested.",
        "No, because it is the subject of the clause.",
      ],
      answer: "Yes, because it is the object of requested.",
    },
    {
      context: "A lifestyle that looks liberating may involve insecurity.",
      question: "Why can’t that be removed?",
      options: [
        "It is the object of involve.",
        "It is the subject of looks.",
        "It introduces a non-defining clause.",
      ],
      answer: "It is the subject of looks.",
    },
    {
      context:
        "My parents, who worked the same hours for thirty years, find this incomprehensible.",
      question: "What do the commas tell us?",
      options: [
        "The clause identifies which parents are meant.",
        "The clause adds extra information about parents who are already identified.",
        "The clause describes the thirty years rather than the parents.",
      ],
      answer:
        "The clause adds extra information about parents who are already identified.",
    },
    {
      context: "The assumptions on which the policy rested were unsustainable.",
      question: "How does on which compare with which … on?",
      options: [
        "It is more formal and typical of written English.",
        "It is more informal and typical of speech.",
        "It means something completely different.",
      ],
      answer: "It is more formal and typical of written English.",
    },
    {
      context: "He became disillusioned with the project after the first year.",
      question: "What happened to his attitude?",
      options: [
        "He became more enthusiastic about it.",
        "He lost the belief he originally had in it.",
        "He never formed an opinion about it.",
      ],
      answer: "He lost the belief he originally had in it.",
    },
  ],
} satisfies ConceptCheckData;
