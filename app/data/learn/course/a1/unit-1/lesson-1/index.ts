import { canYou } from "./can-you";
import { conceptCheck } from "./concept-check";
import { languageFocus } from "./language-focus";
import { listen } from "./listen";
import { tryIt } from "./try-it";
import { useIt } from "./use-it";
import { getReady } from "./get-ready";

export const a1Unit1Lesson1 = {
  level: "a1",
  unit: { number: 1, title: "Meeting People" },
  lesson: { number: 1, title: "Hello" },
  finalTask:
    "Meet a new classmate, exchange first and last names, and introduce that person to someone else.",
  successCriteria: [
    "greets the partner and says their name",
    "asks for and understands the partner’s name",
    "introduces the partner clearly",
  ],
  celtaPlan: {
    objective:
      "Meet a new classmate, exchange first and last names, and introduce that person to someone else.",
    evidence:
      "The learner completes the introduction and shows: Can you ask someone their name?",
    stages: [
      {
        name: "Context",
        interaction: "pairs",
        purpose: "Activate the situation and essential vocabulary.",
      },
      {
        name: "Input",
        interaction: "individual, then pairs",
        purpose: "Listen for gist and useful details.",
      },
      {
        name: "Language focus",
        interaction: "teacher-class, then individual",
        purpose: "Notice meaning, form, and pronunciation.",
      },
      {
        name: "Controlled practice",
        interaction: "individual",
        purpose: "Build accurate target-language sentences.",
      },
      {
        name: "Communicative task",
        interaction: "pairs",
        purpose: "Complete the final task with a real information gap.",
      },
      {
        name: "Feedback and retry",
        interaction: "teacher-class, then pairs",
        purpose: "Address one priority issue and repeat the task.",
      },
    ],
    feedbackFocus:
      "Prioritize intelligibility and the language needed to complete the task.",
  },
  steps: [
    getReady,
    listen,
    languageFocus,
    conceptCheck,
    tryIt,
    useIt,
    canYou,
  ],
};
