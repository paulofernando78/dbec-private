import type { ListenData } from "../../../lesson-step-types";
import { mark } from "@/helpers/content";

export const listen = {
  type: "listen",
  slug: "listen",
  label: "Listen",
  instruction: "Listen to two friends discussing customs at a family dinner.",
  audio:
    "/media/audio/learn/course/a2-b1/unit-8/lesson-2-customs-and-traditions/listen/listen.mp3",
  dialogue: [
    ["A", ["I'm having dinner with your family on Saturday. Is there anything I should know?"]],
    ["B", [mark("When guests enter the house"), ", they take off their shoes and leave them by the door."]],
    ["A", ["That's easy. What happens when we go to the dining room?"]],
    ["B", [mark("After everyone sits down"), ", the host serves tea. My grandmother is the host this time."]],
    ["A", ["Should I start eating as soon as the food arrives?"]],
    ["B", ["Not yet. ", mark("Before the meal begins"), ", the family expresses gratitude for about one minute."]],
    ["A", ["And how long does dinner usually last?"]],
    ["B", ["People usually stay ", mark("until"), " the host serves dessert. Then everyone helps with the dishes."]],
    ["A", ["Thanks for explaining. Should I bring anything?"]],
    ["B", ["You can bring fruit. We usually share it after dinner."]],
    ["A", ["Great. I'll bring some oranges, and I'll arrive at seven."]],
    ["B", ["Perfect. Everyone will be happy to meet you."]],
  ],
  questionInstruction: "Listen for gist. Choose the correct answer.",
  question: "What is speaker B explaining?",
  options: [
    "Customs for a family dinner",
    "A recipe for a family dinner",
    "Directions to speaker B’s house",
  ],
  answer: "Customs for a family dinner",
  followUpInstruction: "Listen again for details. Answer the questions.",
  followUp: [
    {
      question: "Where do guests leave their shoes?",
      answer: "By the door",
    },
    {
      question: "Who serves tea after everyone sits down?",
      answer: "The host, speaker B's grandmother.",
    },
    {
      question: "What does the family do before the meal begins?",
      answer: "They express gratitude.",
    },
    {
      question: "How long do guests usually stay?",
      answer: "Until the host serves dessert.",
    },
  ],
} satisfies ListenData;
