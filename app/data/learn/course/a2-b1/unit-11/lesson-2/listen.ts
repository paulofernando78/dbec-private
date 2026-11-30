import type { ListenData } from "../../../lesson-step-types";
import { mark } from "@/helpers/content";

export const listen = {
  type: "listen",
  slug: "listen",
  label: "Listen",
  instruction: "Listen to two students preparing facts for an international fair.",
  audio:
    "/media/audio/learn/course/a2-b1/unit-11/lesson-2-countries-in-focus/listen/listen.mp3",
  dialogue: [
    ["A", ["We need three facts for our international fair display. Which country should we start with?"]],
    ["B", ["Brazil. Portuguese ", mark("is spoken"), " there, and more than two hundred million people live in the country."]],
    ["A", ["That's a good one. What about our second country?"]],
    ["B", ["Colombia. Coffee ", mark("is grown"), " there, especially in the central region."]],
    ["A", ["Right. And for the last one?"]],
    ["B", ["Iceland. Geothermal energy ", mark("is used"), " in many Icelandic homes; it heats buildings and water."]],
    ["A", ["That's an interesting mix. I'll print a map for each country this afternoon."]],
    ["B", ["Great. And I'll add the facts to the display before class tomorrow."]],
  ],
  questionInstruction: "Listen for gist. Choose the correct answer.",
  question: "What are the speakers mainly doing?",
  options: [
    "Preparing facts for an international fair",
    "Planning a trip to Iceland",
    "Writing a report about farming",
  ],
  answer: "Preparing facts for an international fair",
  followUpInstruction: "Listen again for details. Answer the questions.",
  followUp: [
    {
      question: "How many people live in Brazil according to speaker B?",
      answer: "More than two hundred million.",
    },
    {
      question: "What product is grown in Colombia?",
      answer: "Coffee.",
    },
    {
      question: "In which part of Colombia is coffee especially grown?",
      answer: "In the central region.",
    },
    {
      question: "What is geothermal energy used to heat in Iceland?",
      answer: "Buildings and water.",
    },
  ],
} satisfies ListenData;
