import type { LessonContent } from "../../../a1/skeleton-lessons";
import { canYou } from "./can-you";
import { conceptCheck } from "./concept-check";
import { getReady } from "./get-ready";
import { languageFocus } from "./language-focus";
import { listen } from "./listen";
import { tryIt } from "./try-it";
import { useIt } from "./use-it";

export const c1Unit3Lesson2: LessonContent = {
  level: "c1",
  unit: { number: 3, title: "Progress and Digital Life" },
  lesson: { number: 2, title: "Living with Technology" },
  finalTask:
    "Audit a piece of everyday technology with a partner, compare your attitudes, and agree on the terms under which it earns its place.",
  successCriteria: [
    "describes a device, its benefits, and its failures with accurate -ing clauses",
    "states an attitude with a precise collocation rather than a simple like or dislike",
    "negotiates one function to keep under human control and justifies the limit",
  ],
  celtaPlan: {
    objective:
      "Describe technology problems, discuss attitudes toward new technology, and evaluate its impact on everyday life using -ing clauses and collocations that express different attitudes.",
    evidence:
      "Learners describe a device, respond to a partner’s complaint with a nuanced attitude, and agree on one function that should remain manual.",
    stages: [
      {
        name: "Lead-in (5 min)",
        interaction: "pairs, then class",
        purpose:
          "Interpret the picture and elicit when a tool stops being useful and starts being intrusive.",
      },
      {
        name: "Listening for gist and stance (10 min)",
        interaction: "individual, then pairs",
        purpose:
          "Identify the disagreement about the smart lock and the compromise both speakers accept.",
      },
      {
        name: "Language analysis (15 min)",
        interaction: "teacher-class, then pairs",
        purpose:
          "Clarify perfect and passive -ing clauses and six collocations for attitudes toward technology.",
      },
      {
        name: "Controlled practice (10 min)",
        interaction: "individual, then pairs",
        purpose:
          "Rebuild sentences, attending to the participle form and the position of the -ing clause.",
      },
      {
        name: "Communicative task (15 min)",
        interaction: "pairs",
        purpose:
          "Exchange first-hand experience and a complaint, then negotiate what the device may control.",
      },
      {
        name: "Feedback and retry (5 min)",
        interaction: "teacher-class, then pairs",
        purpose:
          "Correct one priority error, then repeat the audit with a different device and a different complaint.",
      },
    ],
    feedbackFocus:
      "Prioritize the form of perfect and passive -ing clauses (having outsourced, being prompted) and the collocation rather than plus parallel nouns.",
  },
  steps: [getReady, listen, languageFocus, conceptCheck, tryIt, useIt, canYou],
};
