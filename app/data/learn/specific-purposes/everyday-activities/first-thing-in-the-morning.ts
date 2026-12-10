import { underline } from "@/helpers/content";

export const morningSteps = [
  // 01
  {
    id: "alarm-rings",
    sentence: "Eric’s alarm clock rings.",
    translation: "O despertador do Eric toca.",
    image:
      "/media/images/learn/specific-purposes/everyday-activities/section-1-starting-the-day/unit-1-first-thing-in-the-morning/alarm-rings.avif?v=1",
    audio:
      "/media/audio/learn/specific-purposes/everyday-activities/unit-1-first-thing-in-the-morning/us/01.mp3",
    alt: "An alarm clock rings beside the bed.",
  },
  // 02
  {
    id: "wake-up",
    sentence: ["...and he wake", underline("s u"), "p"],
    translation: "Ele acorda.",
    image:
      "/media/images/learn/specific-purposes/everyday-activities/section-1-starting-the-day/unit-1-first-thing-in-the-morning/wake-up.avif?v=2",
    audio:
      "/media/audio/learn/specific-purposes/everyday-activities/unit-1-first-thing-in-the-morning/us/02.mp3",
    alt: "Eric wakes up in bed.",
  },
  // 03
  {
    id: "get-out-of-bed",
    sentence: ["He gets ", underline("out o"), "f bed."],
    translation: "Ele sai da cama.",
    image:
      "/media/images/learn/specific-purposes/everyday-activities/section-1-starting-the-day/unit-1-first-thing-in-the-morning/get-out-of-bed.avif?v=2",
    audio:
      "/media/audio/learn/specific-purposes/everyday-activities/unit-1-first-thing-in-the-morning/us/03.mp3",
    alt: "Eric gets out of bed.",
  },
  // 04
  {
    id: "go-into-bathroom",
    sentence: "He goes into the bathroom.",
    translation: "Ele entra no banheiro.",
    image:
      "/media/images/learn/specific-purposes/everyday-activities/section-1-starting-the-day/unit-1-first-thing-in-the-morning/go-into-bathroom.avif?v=2",
    audio:
      "/media/audio/learn/specific-purposes/everyday-activities/unit-1-first-thing-in-the-morning/us/04.mp3",
    alt: "Eric enters the bathroom.",
  },
  // 05
  {
    id: "flush-toilet",
    sentence: "After using the toilet and flushing it,... ",
    translation: "Ele dá descarga.",
    image:
      "/media/images/learn/specific-purposes/everyday-activities/section-1-starting-the-day/unit-1-first-thing-in-the-morning/flush-toilet.avif?v=2",
    audio:
      "/media/audio/learn/specific-purposes/everyday-activities/unit-1-first-thing-in-the-morning/us/05.mp3",
    alt: "Eric flushes the toilet.",
  },
  // 06
  {
    id: "wash-hands",
    sentence: "...he washes his hands.",
    translation: "Ele lava as mãos.",
    image:
      "/media/images/learn/specific-purposes/everyday-activities/section-1-starting-the-day/unit-1-first-thing-in-the-morning/wash-hands.avif?v=2",
    audio:
      "/media/audio/learn/specific-purposes/everyday-activities/unit-1-first-thing-in-the-morning/us/06.mp3",
    alt: "Eric washes his hands at the sink.",
  },
  // 07
  {
    id: "shave",
    sentence: "Then, he shaves.",
    translation: "Ele faz a barba.",
    image:
      "/media/images/learn/specific-purposes/everyday-activities/section-1-starting-the-day/unit-1-first-thing-in-the-morning/shave.avif?v=2",
    audio:
      "/media/audio/learn/specific-purposes/everyday-activities/unit-1-first-thing-in-the-morning/us/07.mp3",
    alt: "Eric shaves in front of a mirror.",
  },
];

/**
 * Fill in the blanks: só os verbos de cada passo ficam em lacuna.
 * As frases seguem exatamente as mesmas de `morningSteps`.
 */
export const morningVerbBlanks = {
  instruction: "Complete the routine with the verbs in the box.",
  blocks: [
    {
      block: [
        { text: "Eric’s alarm clock " },
        { blank: "rings" },
        { text: "." },
      ],
    },
    {
      block: [
        { text: "...and he " },
        { blank: "wakes" },
        { text: " up" },
      ],
    },
    {
      block: [
        { text: "He " },
        { blank: "gets" },
        { text: " out of bed." },
      ],
    },
    {
      block: [
        { text: "He " },
        { blank: "goes" },
        { text: " into the bathroom." },
      ],
    },
    {
      block: [
        { text: "After " },
        { blank: "using" },
        { text: " the toilet and " },
        { blank: "flushing" },
        { text: " it,..." },
      ],
    },
    {
      block: [
        { text: "...he " },
        { blank: "washes" },
        { text: " his hands." },
      ],
    },
    {
      block: [
        { text: "Then, he " },
        { blank: "shaves" },
        { text: "." },
      ],
    },
  ],
};
