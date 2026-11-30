import type { ListenData } from "../../../lesson-step-types";
import { mark } from "@/helpers/content";

export const listen = {
  type: "listen",
  slug: "listen",
  label: "Listen",
  instruction: "Listen to two students planning a presentation about famous works.",
  audio:
    "/media/audio/learn/course/a2-b1/unit-11/lesson-1-built-by-genius/listen/listen.mp3",
  dialogue: [
    ["A", ["Which famous work should we put first in our presentation?"]],
    ["B", ["The Mona Lisa. It ", mark("was painted by"), " Leonardo da Vinci, and it's displayed in the Louvre in Paris."]],
    ["A", ["Good. Then the Eiffel Tower — it ", mark("was built by"), " Gustave Eiffel's company for the 1889 World's Fair."]],
    ["B", ["Right. For something modern, how about the Louvre Pyramid?"]],
    ["A", ["Perfect. It ", mark("was designed by"), " I. M. Pei."]],
    ["B", ["It was completed in 1989, wasn't it?"]],
    ["A", ["Yes, that's right. So we have an old painting, an old tower, and a modern pyramid."]],
    ["B", ["Nice contrast. I'll write the captions if you prepare the images."]],
    ["A", ["Deal. We'll finish tonight."]],
  ],
  questionInstruction: "Listen for gist. Choose the correct answer.",
  question: "What are the speakers mainly doing?",
  options: [
    "Preparing a presentation about famous works",
    "Visiting a museum in Paris",
    "Reading about Leonardo da Vinci",
  ],
  answer: "Preparing a presentation about famous works",
  followUpInstruction: "Listen again for details. Answer the questions.",
  followUp: [
    {
      question: "Where is the Mona Lisa displayed?",
      answer: "In the Louvre Museum in Paris.",
    },
    {
      question: "Who built the Eiffel Tower?",
      answer: "Gustave Eiffel's company.",
    },
    {
      question: "What event was the Eiffel Tower built for?",
      answer: "The 1889 World's Fair.",
    },
    {
      question: "Who designed the Louvre Pyramid?",
      answer: "I. M. Pei.",
    },
  ],
} satisfies ListenData;
