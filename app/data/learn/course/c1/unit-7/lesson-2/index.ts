import type { LessonContent } from "../../../a1/skeleton-lessons";
import { canYou } from "./can-you";
import { conceptCheck } from "./concept-check";
import { getReady } from "./get-ready";
import { languageFocus } from "./language-focus";
import { listen } from "./listen";
import { tryIt } from "./try-it";
import { useIt } from "./use-it";

export const c1Unit7Lesson2: LessonContent = {
  level: "c1",
  unit: { number: 7, title: "Life in Transition" },
  lesson: { number: 2, title: "Change with Purpose" },
  finalTask:
    "Present a proposed change to a sceptical partner, describe its effect on how people behave, and negotiate one condition that would win their support.",
  successCriteria: [
    "presents a proposal with a reason and a timetable in under a minute",
    "uses as if or as though with an accurate hypothetical verb form",
    "uses the way correctly and two change collocations before offering a concession",
  ],
  celtaPlan: {
    objective:
      "Express nuanced attitudes toward change, discuss ways of coping with transitions, and evaluate initiatives that improve people’s lives using as if, as though, as, the way, and like and collocations with change.",
    evidence:
      "Learners present a proposal, describe a stakeholder’s reaction with as if or as though, and reach agreement by offering or accepting one specific condition.",
    stages: [
      {
        name: "Lead-in (5 min)",
        interaction: "pairs, then class",
        purpose:
          "Interpret the residents’ reactions in the picture and elicit what makes a change feel imposed rather than shared.",
      },
      {
        name: "Listening for gist and stance (10 min)",
        interaction: "individual, then pairs",
        purpose:
          "Identify why the consultation succeeded and how Ana reframes the residents who still oppose the scheme.",
      },
      {
        name: "Language analysis (15 min)",
        interaction: "teacher-class, then pairs",
        purpose:
          "Clarify meaning, form, and pronunciation of as if, as though, the way, as, like, and change collocations, then check meaning.",
      },
      {
        name: "Controlled practice (10 min)",
        interaction: "individual, then pairs",
        purpose:
          "Rebuild key sentences, selecting the correct verb form after as if and as though.",
      },
      {
        name: "Communicative task (15 min)",
        interaction: "pairs",
        purpose:
          "Propose a change, voice scepticism, and negotiate a condition for support.",
      },
      {
        name: "Feedback and retry (5 min)",
        interaction: "teacher-class, then pairs",
        purpose:
          "Correct one priority error in hypothetical forms, then repeat the negotiation with a new proposal.",
      },
    ],
    feedbackFocus:
      "Prioritize were after as though, past forms after as if for unreal comparisons, and the omission of how after the way.",
  },
  steps: [getReady, listen, languageFocus, conceptCheck, tryIt, useIt, canYou],
};
