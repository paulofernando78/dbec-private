import type { ListenData } from "../../../lesson-step-types";
import { mark } from "@/helpers/content";

export const listen = {
  type: "listen",
  slug: "listen",
  label: "Listen",
  instruction: "Listen to an experienced traveller giving advice for a first international trip.",
  audio:
    "/media/audio/learn/course/a2-b1/unit-5/lesson-2-smart-travel/listen/listen.mp3",
  dialogue: [
    ["A", ["I'm flying to Vietnam next month, and it's my first international trip. I'm a bit nervous."]],
    ["B", ["That's exciting. First, you ", mark("must check"), " the visa requirements — it can take a few weeks."]],
    ["A", ["I didn't know that. How early should I get to the airport?"]],
    ["B", ["You ", mark("need to arrive"), " three hours early. International queues are slow."]],
    ["A", ["What about my passport and money?"]],
    ["B", ["You ", mark("have to keep"), " your passport accessible, but you ", mark("don't have to exchange"), " all your money before you go. Cards work almost everywhere now."]],
    ["A", ["Good. Is there anything useful for my phone?"]],
    ["B", ["You", mark("'d better download"), " an offline map. And you ", mark("ought to register"), " your trip with your embassy — it's free, and it helps if something goes wrong."]],
    ["A", ["I didn't know about that either. What else?"]],
    ["B", ["You ", mark("should pack"), " a light rain jacket; it's the rainy season. And you ", mark("shouldn't keep"), " your valuables in your back pocket."]],
    ["A", ["Noted. Thanks — I feel much better about the trip."]],
    ["B", ["You'll be fine. Send me a message when you land."]],
  ],
  questionInstruction: "Listen for gist. Choose the correct answer.",
  question: "What is speaker B doing?",
  options: [
    "Giving travel advice",
    "Booking a flight",
    "Describing a past trip",
  ],
  answer: "Giving travel advice",
  followUpInstruction: "Listen again for details. Answer the questions.",
  followUp: [
    {
      question: "How early does speaker A need to arrive at the airport?",
      answer: "Three hours early.",
    },
    {
      question: "What document does speaker A have to keep accessible?",
      answer: "A passport.",
    },
    {
      question: "What should speaker A download?",
      answer: "An offline map.",
    },
    {
      question: "Where shouldn't speaker A keep valuables?",
      answer: "In a back pocket.",
    },
  ],
} satisfies ListenData;
