import type { ListenData } from "../../../lesson-step-types";
import { mark } from "@/helpers/content";

export const listen = {
  type: "listen",
  slug: "listen",
  label: "Listen",
  instruction: "Listen to a visitor asking a museum employee about the rules.",
  audio:
    "/media/audio/learn/course/a2-b1/unit-14/lesson-2-signs-and-rules/listen/listen.mp3",
  dialogue: [
    ["A", ["Excuse me, can I take a picture near the entrance?"]],
    ["B", ["Yes, you ", mark("can take"), " photos in the lobby, but photography isn't permitted inside the special exhibition."]],
    ["A", ["All right. Where can I put my bag?"]],
    ["B", ["You're ", mark("allowed to use"), " the free lockers next to the information desk."]],
    ["A", ["Do I need to put this backpack there?"]],
    ["B", ["Yes. You ", mark("have to leave"), " large backpacks downstairs."]],
    ["A", ["What about this small camera bag?"]],
    ["B", ["You ", mark("don't have to leave"), " a small bag at the desk, but please keep it with you."]],
    ["A", ["Can I throw my ticket away after I enter?"]],
    ["B", ["No. You've ", mark("got to keep"), " your ticket until you exit because the guard may check it."]],
    ["A", ["Understood. Are there any other important rules?"]],
    ["B", ["You ", mark("can't touch"), " the exhibits, and drinks ", mark("aren't allowed"), " in the galleries."]],
    ["A", ["No problem. The café is upstairs, right?"]],
    ["B", ["Yes, it's on the second floor and closes at five thirty."]],
  ],
  questionInstruction: "Listen for gist. Choose the correct answer.",
  question: "Why is the visitor talking to the employee?",
  options: [
    "To learn about the museum’s rules",
    "To buy a ticket for the exhibition",
    "To complain about the café",
  ],
  answer: "To learn about the museum’s rules",
  followUpInstruction: "Listen again for details. Answer the questions.",
  followUp: [
    {
      question: "Where can visitors take photos?",
      answer: "In the lobby",
    },
    {
      question: "Do visitors have to leave small bags at the desk?",
      answer: "No, they don't have to.",
    },
    {
      question: "Where do visitors have to leave large backpacks?",
      answer: "Downstairs.",
    },
    {
      question: "What two things are prohibited in the galleries?",
      answer: "Touching the exhibits and bringing drinks.",
    },
  ],
} satisfies ListenData;
