import type { ListenData } from "../../../lesson-step-types";
import { mark } from "@/helpers/content";

export const listen = {
  type: "listen",
  slug: "listen",
  label: "Listen",
  instruction: "Listen to two friends imagining what they would do with a free plane ticket.",
  audio:
    "/media/audio/learn/course/a2-b1/unit-15/lesson-1-what-would-you-do/listen/listen.mp3",
  dialogue: [
    ["A", ["A travel website is giving away a free plane ticket. What would you do if you won?"]],
    ["B", ["I", mark("'d visit"), " New Zealand. I've wanted to go for years."]],
    ["A", ["Why New Zealand?"]],
    ["B", ["I ", mark("could explore"), " both islands, and I ", mark("wouldn't spend"), " most of my savings on the flight."]],
    ["A", ["How long would you stay?"]],
    ["B", ["I ", mark("might stay"), " for three weeks. I'd spend the first week in Auckland."]],
    ["A", ["Would you go alone?"]],
    ["B", ["No. If I won it, I", mark("'d invite"), " my brother — he's never been abroad."]],
    ["A", ["What would you most like to see?"]],
    ["B", ["Milford Sound, definitely. And I'd hike near Queenstown."]],
    ["A", ["That sounds like an amazing imaginary trip."]],
    ["B", ["It does. Now I just need to win that ticket."]],
  ],
  questionInstruction: "Listen for gist. Choose the correct answer.",
  question: "What are the speakers mainly discussing?",
  options: [
    "An imaginary trip",
    "A real trip to New Zealand",
    "A problem with a travel website",
  ],
  answer: "An imaginary trip",
  followUpInstruction: "Listen again for details. Answer the questions.",
  followUp: [
    {
      question: "What could speaker B explore?",
      answer: "Both islands.",
    },
    {
      question: "How long might speaker B stay?",
      answer: "For three weeks.",
    },
    {
      question: "Who would speaker B invite?",
      answer: "The brother.",
    },
    {
      question: "Which two places would speaker B like to see?",
      answer: "Milford Sound and Queenstown.",
    },
  ],
} satisfies ListenData;
