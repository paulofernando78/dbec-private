import type { ListenData } from "../../../lesson-step-types";
import { mark } from "@/helpers/content";

export const listen = {
  type: "listen",
  slug: "listen",
  label: "Listen",
  instruction: "Listen to two coworkers setting up a new work phone.",
  audio:
    "/media/audio/learn/course/a2-b1/unit-7/lesson-2-here-s-an-idea/listen/listen.mp3",
  dialogue: [
    ["A", ["I've just got my work phone and I have no idea where to start."]],
    ["B", ["Start with security. ", mark("Be sure to enable"), " two-factor authentication first."]],
    ["A", ["Done. What about my documents and photos?"]],
    ["B", [mark("Make sure to save"), " backup copies of your files every Friday. Phones get lost."]],
    ["A", ["True. And at the office — anything I should do?"]],
    ["B", [mark("Remember to lock"), " your screen when you leave your desk. People walk past all day."]],
    ["A", ["I'll do that. What about the apps?"]],
    ["B", [mark("Don't forget to check"), " your privacy settings once a month. Updates change them without asking."]],
    ["A", ["And is it safe to post where I am?"]],
    ["B", [mark("Try not to share"), " your location publicly. Send it privately, and only to someone you trust."]],
    ["A", ["Got it. I'll set everything up before tomorrow's meeting."]],
    ["B", ["Good. Then you can stop worrying about it."]],
  ],
  questionInstruction: "Listen for gist. Choose the correct answer.",
  question: "What is speaker B doing?",
  options: [
    "Giving suggestions about phone security",
    "Describing a phone he bought",
    "Reporting a problem with an app",
  ],
  answer: "Giving suggestions about phone security",
  followUpInstruction: "Listen again for details. Answer the questions.",
  followUp: [
    {
      question: "When should speaker A save backup copies?",
      answer: "Every Friday.",
    },
    {
      question: "What should speaker A do when leaving the desk?",
      answer: "Lock the phone's screen.",
    },
    {
      question: "How often should speaker A check the privacy settings?",
      answer: "Once a month.",
    },
    {
      question: "How should speaker A share a location when necessary?",
      answer: "Privately and only with someone they trust.",
    },
  ],
} satisfies ListenData;
