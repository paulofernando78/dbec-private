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
        "I wouldn’t want to be a surgeon because I dislike working under pressure.",
      question: "Why doesn’t the speaker want to be a surgeon?",
      options: [
        "Because the job requires long training.",
        "Because the speaker dislikes working under pressure.",
        "Because the speaker prefers working outdoors.",
      ],
      answer: "Because the speaker dislikes working under pressure.",
    },
    {
      context:
        "I could never be a tour guide because I have trouble remembering names.",
      question: "What does this sentence explain?",
      options: [
        "Why the speaker would not be suited to that job",
        "Why the speaker is a good tour guide",
        "Why the speaker could be a tour guide next year",
      ],
      answer: "Why the speaker would not be suited to that job",
    },
    {
      context: "I could be a park ranger ___ I enjoy working outdoors.",
      question: "Which word completes the sentence?",
      options: ["so", "although", "because"],
      answer: "because",
    },
    {
      context:
        "You want to give the reason first and your opinion about the job second.",
      question: "Which sentence is appropriate?",
      options: [
        "Because I’m highly organized, I’d make a good event planner.",
        "I’m highly organized because I’d make a good event planner.",
        "Because I’m highly organized, so I’d make a good event planner.",
      ],
      answer: "Because I’m highly organized, I’d make a good event planner.",
    },
  ],
} satisfies ConceptCheckData;
