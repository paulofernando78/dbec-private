import type { ListenData } from "../../../lesson-step-types";
import { mark } from "@/helpers/content";

export const listen = {
  type: "listen",
  slug: "listen",
  label: "Listen",
  instruction:
    "Listen to two colleagues discussing a lucky jacket during a conference coffee break.",
  audio: "",
  hideImagePlaceholder: true,
  dialogue: [
    ["Mira", ["You’re wearing that jacket again. Don’t tell me you think it brings you luck."]],
    [
      "Tomas",
      [
        "I don’t, rationally. But I wore it the day I got this job, and now I can’t quite leave it at home.",
      ],
    ],
    [
      "Mira",
      [
        "That’s a textbook ",
        mark("illusion of control"),
        " — the sense that a small ritual influences something you can’t actually affect.",
      ],
    ],
    [
      "Tomas",
      [
        "It is often ",
        mark("claimed that"),
        " superstitions persist because they offer exactly that. Still, the ritual seems to steady me before a talk.",
      ],
    ],
    [
      "Mira",
      [
        "Research ",
        mark("suggests that"),
        " rituals can reduce anxiety even when people recognize their irrational basis. So the jacket may genuinely help — just not the way you think.",
      ],
    ],
    [
      "Tomas",
      [
        "That’s oddly reassuring. Where I grew up, nobody would have called it superstition. Knocking on wood was simply good manners.",
      ],
    ],
    [
      "Mira",
      [
        "What ",
        mark("counts as superstition"),
        " in one culture may be ",
        mark("regarded as"),
        " ordinary caution in another. My grandmother called it ",
        mark("tempting fate"),
        " to celebrate before anything was confirmed.",
      ],
    ],
    [
      "Tomas",
      [
        "And I’ve had remarkably ",
        mark("good luck"),
        " with chance opportunities — the job, the flat, even this conference — though I wouldn’t ",
        mark("attribute any of that to fate"),
        ".",
      ],
    ],
    [
      "Mira",
      [
        "Nor would I. But I’d hesitate to call all of it coincidence either. Some of it was preparation meeting an opening.",
      ],
    ],
    ["Tomas", ["Exactly. So the jacket stays. It’s a reminder to prepare, not a charm."]],
    [
      "Mira",
      ["Then it’s doing more good than most charms. Just don’t start negotiating with the weather."],
    ],
  ],
  questionInstruction: "Listen once. Choose the correct answer.",
  question: "What is Mira’s attitude toward Tomas’s jacket?",
  options: [
    "She dismisses the jacket as childish and refuses to discuss it",
    "She is convinced that the jacket brings him genuine luck",
    "She accepts that it may help him, though not for the reason he half believes",
  ],
  answer:
    "She accepts that it may help him, though not for the reason he half believes",
  followUpInstruction:
    "Listen again. Answer in one short sentence, then compare with a partner.",
  followUp: [
    {
      question: "Why does Tomas keep wearing the jacket?",
      answer: "He wore it the day he got his job.",
    },
    {
      question: "What does Mira call the belief that a ritual influences events?",
      answer: "An illusion of control.",
    },
    {
      question: "What does research apparently show about rituals?",
      answer: "They can reduce anxiety.",
    },
    {
      question: "How was knocking on wood regarded where Tomas grew up?",
      answer: "As ordinary good manners.",
    },
    {
      question: "How does Tomas explain his good fortune?",
      answer: "As preparation meeting an opening.",
    },
  ],
} satisfies ListenData;
