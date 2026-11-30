import type { ListenData } from "../../../lesson-step-types";
import { mark } from "@/helpers/content";

export const listen = {
  type: "listen",
  slug: "listen",
  label: "Listen",
  instruction:
    "Listen to a journalist interviewing a researcher about a diagnostic tool that a hospital wants to adopt.",
  audio: "",
  hideImagePlaceholder: true,
  dialogue: [
    [
      "Ben",
      [
        "You’ve spent six years on this diagnostic tool. Is it as revolutionary as the press release suggests?",
      ],
    ],
    [
      "Amara",
      [
        mark("The potential"),
        " is ",
        mark("immense"),
        ", but I’d be careful with the word revolutionary. The ",
        mark("ethical safeguards"),
        " remain ",
        mark("unevenly developed"),
        ".",
      ],
    ],
    ["Ben", ["Meaning what, in practice?"]],
    [
      "Amara",
      [
        "Innovation is not ",
        mark("inherently beneficial"),
        ". Its value depends on who controls it and who ",
        mark("bears the risk"),
        ".",
      ],
    ],
    ["Ben", ["And who bears the risk at the moment?"]],
    [
      "Amara",
      [
        "Patients, mostly. ",
        mark("A breakthrough"),
        " may solve one problem while creating consequences that cannot readily be ",
        mark("reversed"),
        ".",
      ],
    ],
    ["Ben", ["So would you pause the rollout?"]],
    [
      "Amara",
      [
        mark("Caution need not impede"),
        " progress if uncertainty is ",
        mark("acknowledged rather than strategically minimized"),
        ". ",
        mark("A pilot study is not the same as a guarantee"),
        ".",
      ],
    ],
    ["Ben", ["The hospital seems to think it is."]],
    [
      "Amara",
      [
        "Then the hospital should publish its error rates. ",
        mark("An algorithm trained on biased data"),
        " will reproduce the biases it was given.",
      ],
    ],
    ["Ben", ["That’s a sobering note to end on."]],
    [
      "Amara",
      [
        "It’s a necessary one. Enthusiasm without scrutiny is how promising tools become expensive mistakes.",
      ],
    ],
  ],
  questionInstruction: "Listen once. Choose the correct answer.",
  question: "What is Amara’s attitude toward the diagnostic tool?",
  options: [
    "She believes it should be withdrawn permanently",
    "She thinks the press release understated its value",
    "She values it but wants its risks examined in public",
  ],
  answer: "She values it but wants its risks examined in public",
  followUpInstruction:
    "Listen again. Answer in one short sentence, then compare with a partner.",
  followUp: [
    {
      question: "How long has Amara worked on the tool?",
      answer: "Six years.",
    },
    {
      question: "Who does she say bears most of the risk?",
      answer: "Patients.",
    },
    {
      question: "What does she ask the hospital to publish?",
      answer: "Its error rates.",
    },
    {
      question: "What happens to an algorithm trained on biased data?",
      answer: "It reproduces those biases.",
    },
    {
      question: "What does she call enthusiasm without scrutiny?",
      answer: "How promising tools become expensive mistakes.",
    },
  ],
} satisfies ListenData;
