import type { ListenData } from "../../../lesson-step-types";
import { mark } from "@/helpers/content";

export const listen = {
  type: "listen",
  slug: "listen",
  label: "Listen",
  instruction:
    "Listen to two friends comparing a new album in a record shop, and notice how they describe the music.",
  audio: "",
  hideImagePlaceholder: true,
  dialogue: [
    [
      "Mira",
      [
        "I’ve played the album three times now, and ",
        mark("the more closely I listen to the arrangement"),
        ", ",
        mark("the more deliberate"),
        " it seems.",
      ],
    ],
    [
      "Tomas",
      [
        "That’s exactly my reaction. The production is polished, but nothing sounds ",
        mark("overworked"),
        ".",
      ],
    ],
    [
      "Mira",
      [
        "The ",
        mark("stripped-back"),
        " middle section surprised me. It’s ",
        mark("emotionally direct"),
        " without ever becoming sentimental.",
      ],
    ],
    [
      "Tomas",
      [
        "And the rhythm is far less predictable than on their earlier records. ",
        mark("The less obvious the beat is"),
        ", ",
        mark("the more actively you have to listen"),
        ".",
      ],
    ],
    [
      "Mira",
      [
        "Which is why it took me two plays to appreciate it. It ",
        mark("grows on you"),
        " rather than announcing itself.",
      ],
    ],
    [
      "Tomas",
      [
        "Their last album was easier, though. Do you think they’ve deliberately narrowed their audience?",
      ],
    ],
    [
      "Mira",
      [
        "Not necessarily. My taste has become ",
        mark("increasingly eclectic"),
        " as streaming has weakened traditional ",
        mark("genre boundaries"),
        ", and I suspect theirs has too.",
      ],
    ],
    [
      "Tomas",
      [
        "Fair point. The songs are ",
        mark("structurally sophisticated"),
        ", but they never feel like exercises.",
      ],
    ],
    [
      "Mira",
      ["That balance is rare. Most bands that aim for complexity end up sounding cold."],
    ],
    [
      "Tomas",
      [
        "Agreed. I’ll lend it to my brother — he’ll probably dismiss it at first and then change his mind within a month.",
      ],
    ],
  ],
  questionInstruction: "Listen once. Choose the correct answer.",
  question: "What do Mira and Tomas mainly agree about?",
  options: [
    "The album rewards close listening more than the band’s earlier work",
    "The production sounds unfinished and careless",
    "The band has deliberately become more commercial",
  ],
  answer: "The album rewards close listening more than the band’s earlier work",
  followUpInstruction:
    "Listen again. Answer in one short sentence, then compare with a partner.",
  followUp: [
    {
      question: "How many times has Mira played the album?",
      answer: "Three times.",
    },
    {
      question: "What surprised her about the middle section?",
      answer: "How stripped back and direct it is.",
    },
    {
      question: "Why did the album take two plays to appreciate?",
      answer: "It grows on you rather than announcing itself.",
    },
    {
      question: "What has happened to Mira’s taste?",
      answer: "It has become increasingly eclectic.",
    },
    {
      question: "What does Tomas plan to do?",
      answer: "Lend the album to his brother.",
    },
  ],
} satisfies ListenData;
