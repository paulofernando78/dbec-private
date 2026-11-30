import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction:
    "Choose the answer that matches the meaning in context. Read the whole sentence, not only the highlighted words.",
  questions: [
    {
      context: "I look up to people who remain principled when doing so costs them.",
      question: "What does the speaker admire?",
      options: [
        "People who keep their values even when it is costly.",
        "People who change their values to avoid difficulty.",
        "People who never state an opinion.",
      ],
      answer: "People who keep their values even when it is costly.",
    },
    {
      context: "She is clear-sighted yet warm-hearted.",
      question: "Which pair of qualities does this describe?",
      options: [
        "Accurate judgment combined with kindness.",
        "Ambition combined with shyness.",
        "Cautiousness combined with coldness.",
      ],
      answer: "Accurate judgment combined with kindness.",
    },
    {
      context:
        "Everyday heroism often consists of stepping up repeatedly when recognition is unlikely.",
      question: "What does stepping up involve here?",
      options: [
        "Waiting for a promotion before acting.",
        "Speaking about your achievements publicly.",
        "Taking responsibility without waiting to be asked.",
      ],
      answer: "Taking responsibility without waiting to be asked.",
    },
    {
      context:
        "An effective role model acknowledges mistakes instead of constructing an image of effortless perfection.",
      question: "What is being criticised?",
      options: [
        "Making too many mistakes in public.",
        "Refusing to accept any responsibility.",
        "Managing an image rather than admitting error.",
      ],
      answer: "Managing an image rather than admitting error.",
    },
    {
      context: "She comes across as level-headed, but she will not back down on a principle.",
      question: "What does back down mean?",
      options: [
        "Support someone else’s argument.",
        "Give up a position under pressure.",
        "Return to an earlier job.",
      ],
      answer: "Give up a position under pressure.",
    },
  ],
} satisfies ConceptCheckData;
