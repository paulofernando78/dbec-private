import type { ListenData } from "../../../lesson-step-types";
import { mark } from "@/helpers/content";

export const listen = {
  type: "listen",
  slug: "listen",
  label: "Listen",
  instruction: "Listen to two coworkers comparing their professional skills and preferences.",
  audio:
    "/media/audio/learn/course/a2-b1/unit-10/lesson-1-skills-at-work/listen/listen.mp3",
  dialogue: [
    ["A", ["We need to divide the tasks for next month's conference. What do you like doing?"]],
    ["B", ["I ", mark("enjoy organizing"), " events."]],
    ["A", [mark("So do I"), ". We can plan the schedule together."]],
    ["B", ["Great. I'm also ", mark("good at explaining"), " new procedures."]],
    ["A", [mark("I'm not"), ". You should lead the volunteer training on Monday."]],
    ["B", ["That's fine. I ", mark("don't mind answering"), " late emails either."]],
    ["A", ["Actually, ", mark("I do"), ". I turn off my work phone at eight."]],
    ["B", ["Fair enough. I'm ", mark("not interested in managing"), " the budget."]],
    ["A", [mark("Well, I am"), ". I can review the expenses every Friday."]],
    ["B", ["Perfect. One more thing: I ", mark("can't stand sitting"), " in long meetings."]],
    ["A", [mark("Neither can I"), ". Let's limit each planning meeting to thirty minutes."]],
    ["B", ["Deal. I think we'll make a good team."]],
  ],
  questionInstruction: "Listen for gist. Choose the correct answer.",
  question: "What are the speakers mainly doing?",
  options: [
    "Dividing tasks for an event",
    "Interviewing for a new job",
    "Planning a company party",
  ],
  answer: "Dividing tasks for an event",
  followUpInstruction: "Listen again for details. Answer the questions.",
  followUp: [
    {
      question: "What will speakers A and B plan together?",
      answer: "The conference schedule",
    },
    {
      question: "Who will lead the volunteer training?",
      answer: "Speaker B.",
    },
    {
      question: "Who will manage the budget?",
      answer: "Speaker A.",
    },
    {
      question: "How long will each planning meeting be?",
      answer: "Thirty minutes.",
    },
  ],
} satisfies ListenData;
