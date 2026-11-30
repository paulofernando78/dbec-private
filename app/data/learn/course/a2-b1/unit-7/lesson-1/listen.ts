import type { ListenData } from "../../../lesson-step-types";
import { mark } from "@/helpers/content";

export const listen = {
  type: "listen",
  slug: "listen",
  label: "Listen",
  instruction: "Listen to a customer asking about different devices in a shop.",
  audio:
    "/media/audio/learn/course/a2-b1/unit-7/lesson-1-what-is-it-for/listen/listen.mp3",
  dialogue: [
    ["A", ["I'm looking for something to help me with my training. What do people usually use a smartwatch for?"]],
    ["B", ["Most people use one ", mark("to track"), " their workouts. It records your activity all day."]],
    ["A", ["So it's ", mark("useful for tracking"), " progress over time?"]],
    ["B", ["Exactly. Some runners also use it ", mark("to follow"), " training plans."]],
    ["A", ["Good. And what about a tablet? Do you use one?"]],
    ["B", ["Yes, I use mine ", mark("to read"), " digital magazines and books — especially when I travel."]],
    ["A", ["That's what I need. Is it good for long journeys too?"]],
    ["B", ["Very. It's light, and the battery lasts all day."]],
    ["A", ["Great. And what do people use this speaker for?"]],
    ["B", ["They use it ", mark("to listen"), " to podcasts or music. The sound is very clear, even in a large room."]],
    ["A", ["It sounds ", mark("perfect for listening"), " on the train."]],
    ["B", ["It is. And it's small enough to carry in a bag."]],
  ],
  questionInstruction: "Listen for gist. Choose the correct answer.",
  question: "What are the speakers mainly discussing?",
  options: [
    "What different devices are used for",
    "Where to buy a new tablet",
    "How to repair a speaker",
  ],
  answer: "What different devices are used for",
  followUpInstruction: "Listen again for details. Answer the questions.",
  followUp: [
    {
      question: "What does speaker B use a smartwatch to track?",
      answer: "Workouts",
    },
    {
      question: "What does speaker B use a tablet to read?",
      answer: "Digital magazines",
    },
    {
      question: "When does speaker B say a tablet is especially useful?",
      answer: "When traveling",
    },
    {
      question: "What does speaker B listen to on the wireless speaker?",
      answer: "Podcasts",
    },
  ],
} satisfies ListenData;
