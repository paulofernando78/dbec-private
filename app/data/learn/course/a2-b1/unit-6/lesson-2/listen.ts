import type { ListenData } from "../../../lesson-step-types";
import { mark } from "@/helpers/content";

export const listen = {
  type: "listen",
  slug: "listen",
  label: "Listen",
  instruction: "Listen to two roommates making polite requests about their shared home.",
  audio:
    "/media/audio/learn/course/a2-b1/unit-6/lesson-2-would-you-mind/listen/listen.mp3",
  dialogue: [
    ["A", ["The kitchen is a mess again, and the bins are still outside. ", mark("Can"), " you ", mark("bring"), " the recycling bins inside, please?"]],
    ["B", ["Sure, I'll do it tonight. And ", mark("Could"), " you ", mark("turn down"), " the television after ten? I can hear it in my room."]],
    ["A", ["No problem. ", mark("Would"), " you please ", mark("move"), " your shoes away from the doorway? People keep tripping on them."]],
    ["B", ["Sorry — I'll put them in my room. And ", mark("Would you mind not leaving"), " your bike in the hall? I couldn't get a box through yesterday."]],
    ["A", ["Fair enough. Shall we put a short list on the fridge so everyone remembers?"]],
    ["B", ["Good idea. ", mark("Would you mind writing"), " it? Your handwriting is much better than mine."]],
    ["A", ["No, ", mark("not at all"), ". I'll do it now, short and polite."]],
    ["B", ["Perfect. Thanks for sorting it out."]],
  ],
  questionInstruction: "Listen for gist. Choose the correct answer.",
  question: "What are the speakers mainly doing?",
  options: [
    "Making polite requests about shared spaces",
    "Complaining about a neighbour",
    "Planning a party",
  ],
  answer: "Making polite requests about shared spaces",
  followUpInstruction: "Listen again for details. Answer the questions.",
  followUp: [
    {
      question: "What does speaker A ask speaker B to bring inside?",
      answer: "The recycling bins.",
    },
    {
      question: "What does speaker B ask speaker A to turn down?",
      answer: "The television.",
    },
    {
      question: "What does speaker B ask speaker A not to leave in the hall?",
      answer: "A bike.",
    },
    {
      question: "Where will they put the list?",
      answer: "On the fridge.",
    },
  ],
} satisfies ListenData;
