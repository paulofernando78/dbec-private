const imageBase =
  "/media/images/learn/specific-purposes/everyday-activities/section-1-starting-the-day/unit-1-first-thing-in-the-morning";
const audioBase =
  "/media/audio/learn/specific-purposes/everyday-activities/section-1-starting-the-day/unit-1-first-thing-in-the-morning";

export const morningSteps = [
  {
    id: "wake-up",
    sentence: "His alarm clock rings, and he wakes up.",
    translation: "O despertador toca, e ele acorda.",
    image: `${imageBase}/wake-up.avif?v=1`,
    audio: `${audioBase}/wake-up.mp3`,
    alt: "A man wakes up as his alarm clock rings.",
  },
  {
    id: "get-out-of-bed",
    sentence: "He gets out of bed.",
    translation: "Ele sai da cama.",
    image: `${imageBase}/get-out-of-bed.avif?v=1`,
    audio: `${audioBase}/get-out-of-bed.mp3`,
    alt: "The man sits on the edge of his bed and gets up.",
  },
  {
    id: "wash-hands",
    sentence: "He washes his hands.",
    translation: "Ele lava as mãos.",
    image: `${imageBase}/wash-hands.avif?v=1`,
    audio: `${audioBase}/wash-hands.mp3`,
    alt: "The man washes his hands at the bathroom sink.",
  },
  {
    id: "brush-teeth",
    sentence: "He brushes his teeth.",
    translation: "Ele escova os dentes.",
    image: `${imageBase}/brush-teeth.avif?v=1`,
    audio: `${audioBase}/brush-teeth.mp3`,
    alt: "The man brushes his teeth in the bathroom.",
  },
  {
    id: "get-dressed",
    sentence: "He gets dressed.",
    translation: "Ele se veste.",
    image: `${imageBase}/get-dressed.avif?v=1`,
    audio: `${audioBase}/get-dressed.mp3`,
    alt: "The man puts on his clothes for the day.",
  },
  {
    id: "make-breakfast",
    sentence: "He makes breakfast.",
    translation: "Ele prepara o café da manhã.",
    image: `${imageBase}/make-breakfast.avif?v=1`,
    audio: `${audioBase}/make-breakfast.mp3`,
    alt: "The man prepares breakfast in his kitchen.",
  },
  {
    id: "leave-home",
    sentence: "He leaves home.",
    translation: "Ele sai de casa.",
    image: `${imageBase}/leave-home.avif?v=1`,
    audio: `${audioBase}/leave-home.mp3`,
    alt: "The man leaves his home to begin the day.",
  },
] as const;
