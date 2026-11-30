import type { ListenData } from "../../../lesson-step-types";
import { mark } from "@/helpers/content";

export const listen = {
  type: "listen",
  slug: "listen",
  label: "Listen",
  instruction:
    "Listen to a community organiser and a council officer reviewing a street redesign with local residents.",
  audio: "",
  hideImagePlaceholder: true,
  dialogue: [
    [
      "Ana",
      [
        "The consultation finished last night. People reacted ",
        mark("as if the proposal threatened their identities"),
        ", not merely their parking spaces.",
      ],
    ],
    [
      "Desmond",
      [
        "That’s not unusual. Any change to a street feels like a comment on how people live.",
      ],
    ],
    [
      "Ana",
      [
        "The chair approached the first meeting ",
        mark("as though uncertainty were a problem to be explored"),
        " rather than avoided, and that helped.",
      ],
    ],
    [
      "Desmond",
      [
        "It was wise. Most consultations run as though the decision had already been made.",
      ],
    ],
    [
      "Ana",
      [
        "Exactly. And the initiative changed ",
        mark("the way residents perceived"),
        " their capacity to influence local decisions.",
      ],
    ],
    ["Desmond", ["Did attendance hold up?"]],
    [
      "Ana",
      [
        "It grew. Once people saw their suggestions in the drawings, they behaved ",
        mark("as if the scheme were already theirs"),
        ".",
      ],
    ],
    [
      "Desmond",
      [
        "That’s the ",
        mark("turning point"),
        ", in my experience. Ownership arrives before agreement.",
      ],
    ],
    [
      "Ana",
      [
        "Meaningful change tends to endure when those affected help shape it ",
        mark("from the outset"),
        ".",
      ],
    ],
    ["Desmond", ["So what happens to the residents who still oppose it?"]],
    [
      "Ana",
      [
        "We keep the conversation open. A ",
        mark("change of heart"),
        " usually comes after the first tree is planted, not before.",
      ],
    ],
    ["Desmond", ["Then let’s plant the trees earlier than planned."]],
  ],
  questionInstruction: "Listen once. Choose the correct answer.",
  question: "What does Ana say made the consultation succeed?",
  options: [
    "The council reduced the cost of the redesign",
    "Residents began to feel the scheme belonged to them",
    "Opponents were excluded from the later meetings",
  ],
  answer: "Residents began to feel the scheme belonged to them",
  followUpInstruction:
    "Listen again. Answer in one short sentence, then compare with a partner.",
  followUp: [
    {
      question: "How did residents react to the proposal at first?",
      answer: "As if it threatened their identities.",
    },
    {
      question: "How did the chair treat uncertainty?",
      answer: "As a problem to be explored.",
    },
    {
      question: "What happened to attendance?",
      answer: "It grew.",
    },
    {
      question: "When does a change of heart usually come?",
      answer: "After the first tree is planted.",
    },
    {
      question: "What does Desmond suggest doing sooner?",
      answer: "Planting the trees.",
    },
  ],
} satisfies ListenData;
