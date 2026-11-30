import type { LessonContent } from "../../../a1/skeleton-lessons";
import { canYou } from "./can-you";
import { conceptCheck } from "./concept-check";
import { getReady } from "./get-ready";
import { languageFocus } from "./language-focus";
import { listen } from "./listen";
import { tryIt } from "./try-it";
import { useIt } from "./use-it";

export const c1Unit10Lesson1: LessonContent = {
  level: "c1",
  unit: { number: 10, title: "Language, Influence, and Expression" },
  lesson: { number: 1, title: "Speaking with Impact" },
  finalTask:
    "Prepare and deliver a two-minute persuasive pitch to a partner’s audience profile, acknowledging uncertainty and responding to feedback using passive structures and discourse markers.",
  successCriteria: [
    "frames the message around the audience’s concerns rather than the speaker’s expertise",
    "uses at least three passive structures accurately, including one modal passive",
    "marks the decisive point with a discourse marker and states the consequence of ignoring it",
  ],
  celtaPlan: {
    objective:
      "Identify the qualities of effective communicators, compare attitudes toward public speaking, and give advice for persuasive presentations using passive structures and discourse markers.",
    evidence:
      "Learners deliver a two-minute pitch to a specific audience profile, use at least three passive structures accurately, and name one moment that built credibility and one that risked alienating the listeners.",
    stages: [
      {
        name: "Lead-in (5 min)",
        interaction: "pairs, then class",
        purpose:
          "Interpret the speaker’s delivery and elicit beliefs about clarity, conviction, and uncertainty.",
      },
      {
        name: "Listening for gist and stance (10 min)",
        interaction: "individual, then pairs",
        purpose:
          "Identify Clara’s central advice, Ravi’s objection, and the reason uncertainty should come early.",
      },
      {
        name: "Language analysis (15 min)",
        interaction: "teacher-class, then pairs",
        purpose:
          "Clarify meaning, form, and pronunciation of passive structures, participle clauses, and discourse markers; check meaning.",
      },
      {
        name: "Controlled practice (10 min)",
        interaction: "individual, then pairs",
        purpose:
          "Rebuild key sentences, attending to modal + be + past participle and by + -ing.",
      },
      {
        name: "Communicative task (15 min)",
        interaction: "pairs",
        purpose:
          "Exchange an audience profile and a message, reframe the opening, and deliver the pitch.",
      },
      {
        name: "Feedback and retry (5 min)",
        interaction: "teacher-class, then pairs",
        purpose:
          "Correct one priority error, then repeat the pitch with a different audience profile.",
      },
    ],
    feedbackFocus:
      "Prioritize the be + past participle form after modals, the omission or inclusion of the agent, and the placement of discourse markers such as crucially and otherwise.",
  },
  steps: [getReady, listen, languageFocus, conceptCheck, tryIt, useIt, canYou],
};
