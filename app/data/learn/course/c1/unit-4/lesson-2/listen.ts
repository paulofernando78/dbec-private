import type { ListenData } from "../../../lesson-step-types";
import { mark } from "@/helpers/content";

export const listen = {
  type: "listen",
  slug: "listen",
  label: "Listen",
  instruction:
    "Listen to a social media editor and a fact-checker discussing a viral video.",
  audio: "",
  hideImagePlaceholder: true,
  dialogue: [
    [
      "Callum",
      ["That video of the flooded motorway has been shared forty thousand times since yesterday."],
    ],
    [
      "Ruth",
      [
        "I saw it. The footage ",
        mark("is believed to have been manipulated"),
        " before it circulated online.",
      ],
    ],
    [
      "Callum",
      ["Manipulated how? The caption says a lorry driver filmed it on his phone."],
    ],
    [
      "Ruth",
      [
        "The water rises faster than the car does, which usually means two clips have been ",
        mark("spliced together"),
        ". And nobody has produced the original file.",
      ],
    ],
    [
      "Callum",
      [
        "The witness ",
        mark("was alleged to have invented"),
        " key details in order to attract publicity.",
      ],
    ],
    [
      "Ruth",
      [
        "It ",
        mark("has been suggested that"),
        " the hoax succeeded because it confirmed what people already suspected about the council’s flood defences.",
      ],
    ],
    [
      "Callum",
      ["That’s the part that worries me. It looked convincing because I wanted it to be true."],
    ],
    [
      "Ruth",
      [
        "That’s how most of these stories work. The claim is ",
        mark("widely regarded as fabricated"),
        ", although its cultural influence has proved remarkably ",
        mark("durable"),
        ".",
      ],
    ],
    ["Callum", ["So even debunking it keeps it alive."]],
    [
      "Ruth",
      ["More or less. Delete the post if you like, but say why. Silence looks like embarrassment."],
    ],
    [
      "Callum",
      ["I’ll add a correction and link to the fact-check. Next time I’ll wait a day."],
    ],
    ["Ruth", ["A day is usually enough for the original to surface."]],
  ],
  questionInstruction: "Listen once. Choose the correct answer.",
  question: "Why did the video convince Callum?",
  options: [
    "Ruth had sent it to him with a warning",
    "It confirmed something he already suspected",
    "He recognised the lorry driver in it",
  ],
  answer: "It confirmed something he already suspected",
  followUpInstruction:
    "Listen again. Answer in one short sentence, then compare with a partner.",
  followUp: [
    {
      question: "How many times has the video been shared?",
      answer: "Forty thousand times.",
    },
    {
      question: "What detail suggests that two clips were joined?",
      answer: "The water rises faster than the car.",
    },
    {
      question: "What has nobody produced?",
      answer: "The original file.",
    },
    {
      question: "What did the hoax confirm?",
      answer: "People’s suspicions about the council’s flood defences.",
    },
    {
      question: "What will Callum add to his post?",
      answer: "A correction and a link to the fact-check.",
    },
  ],
} satisfies ListenData;
