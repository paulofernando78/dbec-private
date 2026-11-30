import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction: "Choose the answer. Use meaning, stance, and context—not only the grammar form.",
  questions: [
    {
      context: "A severe storm has caused flooding across the region.",
      question: "Why is the present perfect used here?",
      options: [
        "The result matters now and no finished time is given.",
        "The flooding happened many years ago.",
        "The storm has not reached the region yet.",
      ],
      answer: "The result matters now and no finished time is given.",
    },
    {
      context: "The storm reached the coast late last night.",
      question: "Why is the simple past used here?",
      options: [
        "The event is tied to a specific finished time.",
        "The event has no connection to the present.",
        "Reached is a present perfect form.",
      ],
      answer: "The event is tied to a specific finished time.",
    },
    {
      context: "Have they reported any casualties? — No, they haven’t.",
      question: "What does the question ask about?",
      options: [
        "The latest news up to now",
        "A period that ended last year",
        "A report that will appear next week",
      ],
      answer: "The latest news up to now",
    },
    {
      context: "Officials said this morning that the evacuation was complete.",
      question: "Why is said used instead of have said?",
      options: [
        "This morning is a specific finished time.",
        "The officials are still speaking.",
        "Said is always more formal than have said.",
      ],
      answer: "This morning is a specific finished time.",
    },
    {
      context: "A natural disaster is an event such as a flood, earthquake, or volcanic eruption.",
      question: "What does such as introduce?",
      options: [
        "Examples of the category",
        "The cause of the event",
        "A contrasting definition",
      ],
      answer: "Examples of the category",
    },
  ],
} satisfies ConceptCheckData;
