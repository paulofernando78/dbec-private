import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction:
    "Choose the answer that matches the meaning in context. Use the whole sentence, not only the highlighted words.",
  questions: [
    {
      context: "Admittedly, the score is beautiful; dramatically, however, the film is thin.",
      question: "What is the speaker doing?",
      options: [
        "Refusing to comment on the music.",
        "Conceding one strength before naming a weakness.",
        "Praising the film without reservation.",
      ],
      answer: "Conceding one strength before naming a weakness.",
    },
    {
      context: "The film is unsettling without being sensationalist.",
      question: "How does the film treat its disturbing subject?",
      options: [
        "It avoids the subject entirely.",
        "It disturbs quietly rather than shocking the audience.",
        "It exaggerates every detail for shock value.",
      ],
      answer: "It disturbs quietly rather than shocking the audience.",
    },
    {
      context: "Curiously, the sequel outsold the original.",
      question: "What does Curiously signal?",
      options: [
        "The result is surprising to the speaker.",
        "The result was entirely predictable.",
        "The speaker is asking a question.",
      ],
      answer: "The result is surprising to the speaker.",
    },
    {
      context: "What I found most compelling was its refusal to explain.",
      question: "What held the speaker’s attention?",
      options: [
        "The decision not to explain anything.",
        "The explanation offered at the end.",
        "The music in the final scene.",
      ],
      answer: "The decision not to explain anything.",
    },
    {
      context: "Which sentence comments on the story rather than the images?",
      question: "Which sentence is correctly formed?",
      options: [
        "Narratively, the film loses its way.",
        "The film is narratively.",
        "Narrative, however the film loses.",
      ],
      answer: "Narratively, the film loses its way.",
    },
  ],
} satisfies ConceptCheckData;
