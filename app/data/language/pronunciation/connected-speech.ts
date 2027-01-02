import { underline } from "@/helpers/content";
import { connectedSpeechFolder } from "@/utils/tts-audio-url";
import { phoneticsMedia } from "./phonetics";
import type { PronunciationSection } from "./types";

const media = (path: string) =>
  `/media/${connectedSpeechFolder}/${path}`;

export const pronunciationSections: PronunciationSection[] = [
  {
    title: "Vowel + Vowel",
    items: [
      // /w/
      {
        phoneme: "/w/",
        audio: phoneticsMedia("consonants", "w"),
        group: [
          // Go on.
          {
            english: ["G", underline("o o"), "n."],
            translation: "Vá em frente.",
            audio: media("g/go-on.mp3"),
          },
          // Do it again.
          {
            english: ["D", underline("o i"), "t again."],
            translation: "Faça novamente.",
            audio: media("d/do-it-again.mp3"),
          },
          // Get used to it.
          {
            english: ["Ge(t) used t", underline("o i"), "(t)"],
            translation: "Se acostumar.",
            audio: media("g/get-used-to-it.mp3"),
          },
        ],
      },
      // /j/
      {
        phoneme: "/j/",
        audio: phoneticsMedia("consonants", "j"),
        group: [
          // I agree wth you.
          {
            english: [underline("I a"), "gree with you."],
            translation: "Eu concordo com você.",
            audio: media("i/i-agree-with-you.mp3"),
          },
          // She asked me a question.
          {
            english: [
              "Sh",
              underline("e a"),
              "sked m",
              underline("e a"),
              " question.",
            ],
            translation: "Ela me fez uma pergunta.",
            audio: media("s/she-asked-me-a-question.mp3"),
          },
        ],
      },
    ],
  },
  // Consonanet + Vowel
  {
    title: "Consonant + Vowel",
    items: [
      // /k/ + /ə/
      {
        phoneme: ["/k/", "/ə/"],
        audio: [
          phoneticsMedia("consonants", "k"),
          phoneticsMedia("vowels", "ə"),
        ],
        group: [
          // Take a look!
          {
            english: ["Ta", underline("k(e) a"), " look!"],
            translation: "Dê uma olhada.",
            audio: media("t/take-a-look.mp3"),
          },
        ],
      },
      // /k/ + /ɪ/
      {
        phoneme: "/k/ + /ɪ/",
        audio: [
          phoneticsMedia("consonants", "k"),
          phoneticsMedia("vowels", "ɪ"),
        ],
        group: [
          // I like it.
          {
            english: ["I lik", underline("(e) i"), "(t)."],
            translation: "Eu gosto.",
            audio: media("i/i-like-it.mp3"),
          },
            // Make it.
          {
            english: ["Mak", underline("(e) i"), "(t)."],
            translation: "Faça",
            audio: media("m/make-it.mp3"),
          },
          // Pick it up.
          {
            english: ["Pic", underline("k i"), "t u(p)."],
            translation: "Pegue.",
            audio: media("p/pick-it-up.mp3"),
          },
        ],
      },
      // /n/ + /ɑː/
      {
        phoneme: "/n/ + /ɑː/",
        audio: [
          phoneticsMedia("consonants", "n"),
          phoneticsMedia("vowels", "ɑ"),
        ],
        group: [
          // Turn off the lights.
          {
            english: ["Tur", underline("n o"), "ff the lights."],
            translation: "Apague as luzes.",
            audio: media("t/turn-off-the-lights.mp3"),
          },
        ],
      },
      // /n/ + /iː/
      {
        phoneme: "/n/ + /iː/",
        audio: [
          phoneticsMedia("consonants", "n"),
          phoneticsMedia("vowels", "i"),
        ],
        group: [
          // It doesn’t even matter.
          {
            english: ["i(t) does", underline("n’t e"), "ven matter."],
            translation: "Não importa.",
            audio: media("i/it-doesnt-even-matter.mp3"),
          },
          // An easy task.
          {
            english: ["A", underline("n ea"), "sy task."],
            translation: "Uma tarefa fácil.",
            audio: media("a/an-easy-task.mp3"),
          },
        ],
      },
      // /n/ + /ɪ/
      {
        phoneme: ["/n/", "/ɪ/"],
        audio: [
          phoneticsMedia("consonants", "n"),
          phoneticsMedia("vowels", "ɪ"),
        ],
        group: [
          // An incredibe memory.
          {
            english: ["A", underline("n i"), "ncredibl(e) memory."],
            translation: "Uma memória incrível.",
            audio: media("a/an-incredible-memory.mp3"),
          },
        ],
      },
      // /m/ + /aʊ/
      {
        phoneme: "/m/ + /aʊ/",
        audio: [
          phoneticsMedia("consonants", "m"),
          phoneticsMedia("vowels", "aʊ"),
        ],
        group: [
          {
            english: ["I’", underline("m o"), "u(t)."],
            translation: "Estou fora.",
            audio: media("i/im-out.mp3"),
          },
        ],
      },
      // /z/ + /ɪ/
      {
        phoneme: "/z/ + /ɪ/",
        audio: [
          phoneticsMedia("consonants", "z"),
          phoneticsMedia("vowels", "ɪ"),
        ],
        group: [
          // Use it.
          {
            english: ["U", underline("s(e) i"), "(t)."],
            translation: "Use.",
            audio: media("u/use-it.mp3"),
          },
        ],
      },
      // /v/ + /ə/
      {
        phoneme: "/v/ + /ə/",
        audio: [
          phoneticsMedia("consonants", "v"),
          phoneticsMedia("vowels", "ə"),
        ],
        group: [
          // Have a seat, please.
          {
            english: ["Ha", underline("v(e) a"), " sea(t), please."],
            translation: "Sente-se, por favor.",
            audio: media("h/have-a-seat-please.mp3"),
          },
          // I've always wanted it.
          {
            english: ["I’", underline("v(e) a"), "lways wanted it."],
            translation: "Eu sempre quis.",
            audio: media("i/ive-always-wanted-it.mp3"),
          },
        ],
      },
      // /v/ + /ɪ/
      {
        phoneme: "/v/ + /ɪ/",
        audio: [
          phoneticsMedia("consonants", "v"),
          phoneticsMedia("vowels", "ɪ"),
        ],
        group: [
          // Have a seat, please.
          {
            english: ["I lo", underline("v(e) i"), " (t)."],
            translation: "Eu amo.",
            audio: media("i/i-love-it.mp3"),
          }
        ],
      },
      // Flap T - /t/ + /ə/
      {
        title: "Flat T",
        phoneme: "/t/ + /ə/",
        audio: [
          phoneticsMedia("consonants", "t"),
          phoneticsMedia("vowels", "ə"),
        ],
        group: [
          // I like it a lot.
          {
            english: ["I lik(e) i", underline("t a"), " lo(t)."],
            translation: "Eu gosto muito.",
            audio: media("i/i-like-it-a-lot.mp3"),
          },
          // I’m out of time.
          {
            english: ["I’m ou", underline("t o"), "f tim(e)."],
            translation: "Estou sem tempo.",
            audio: media("i/im-out-of-time.mp3"),
          },
          // Get a job.
          {
            english: ["Ge", underline("t a"), " jo(b)."],
            translation: "Arranje um emprego.",
            audio: media("g/get-a-job.mp3"),
          },
          // Pick it up.
          {
            english: ["Pick i", underline("t u"), "(p)."],
            translation: "Pegue.",
            audio: media("p/pick-it-up.mp3"),
          },
        ],
      },
    ],
  },
  // d + y
  {
    title: "d + y",
    items: [
      // /dʒ/
      {
        phoneme: "/dʒ/",
        audio: phoneticsMedia("consonants", "dʒ"),
        group: [
          // Did you like i(t)?
          {
            english: ["Di", underline("d y"), "ou like i(t)?"],
            translation: "Você gostou?",
            audio: media("d/did-you-like-it.mp3"),
          },
          // Did you eat?
          {
            english: ["Di", underline("d y"), "ou ea(t)?"],
            translation: "Você comeu?",
            audio: media("d/did-you-eat.mp3"),
          },
          // Do you know what I mean?
          {
            english: [underline("D(o) y"), "ou know what I mean?"],
            translation: "Você me entende?",
            audio: media("d/do-you-know-what-i-mean.mp3"),
          },
          // Would you like i(t)?
          {
            english: ["Woul", underline("d y"), "ou like i(t)?"],
            translation: "Você gostaria?",
            audio: media("w/would-you-like-it.mp3"),
          },
        ],
      },
    ],
  },
  // t + y
  {
    title: "t + y",
    items: [
      {
        phoneme: "/tʃ/",
        audio: phoneticsMedia("consonants", "tʃ"),
        group: [
          // What’s your name?
          {
            english: ["Wha", underline("t’(s) y"), "our name?"],
            translation: "Qual é o seu nome?",
            audio: media("w/whats-your-name.mp3"),
          },
          // Dont’t you like it?
          {
            english: ["Don’", underline("t y"), "ou like it?"],
            translation: "Você não gosta?",
            audio: media("d/dont-you-like-it.mp3"),
          },
          // Dont’t you want it?
          {
            english: ["Don’", underline("t y"), "ou want it?"],
            translation: "Você não quer?",
            audio: media("d/dont-you-want-it.mp3"),
          },
          // Didn’t you like it?
          {
            english: ["Didn’", underline("t y"), "ou like it?"],
            translation: "Você não gostou?",
            audio: media("d/didnt-you-like-it.mp3"),
          },
        ],
      },
    ],
  },
  // s + y
  {
    title: "s + y",
    items: [
      {
        phoneme: "/ʃ/",
        audio: phoneticsMedia("consonants", "ʃ"),
        group: [
          // This year I wanna learn Spanish.
          {
            english: ["Thi", underline("s y"), "ear I wanna learn Spanish."],
            translation: "Este ano eu quero aprender espanhol.",
            audio: media("t/this-year-i-wanna-learn-spanish.mp3"),
          },
        ],
      },
      // /ʒ/
      {
        phoneme: "/ʒ/",
        audio: phoneticsMedia("consonants", "ʒ"),
        group: [
          // How’s your family?
          {
            english: ["How’", underline("s y"), "our family?"],
            translation: "Como está a sua família?",
            audio: media("h/hows-your-family.mp3"),
          },
          // Where’s your phone?
          {
            english: ["Where’", underline("s y"), "our phone?"],
            translation: "Cadê o seu telefone?",
            audio: media("w/wheres-your-phone.mp3"),
          },
        ],
      },
    ],
  },
  // Multiple Linking
  {
    title: "Multiple Linking",
    items: [
      {
        group: [
          // All it takes is an upload.
          {
            english: ["Al", underline("l it t"), "ak(e)s ", "i", underline("s an u"), "pload."],
            translation: "Basta fazer um upload.",
            audio: media("a/all-it-takes-is-an-upload.mp3"),
          },
          // I work in an office.
          {
            english: ["I wor", underline("k in an o"), "ffic(e)."],
            translation: "Trabalho em um escritório.",
            audio: media("i/i-work-in-an-office.mp3"),
          },
          // He works n an office.
          {
            english: ["He work", underline("s in an o"), "ffic(e)."],
            translation: "Ele trabalha em um escritório.",
            audio: media("h/he-works-in-an-office.mp3"),
          },
          // He’s on an adventure.
          {
            english: ["He’", underline("s on an a"), "dventure."],
            translation: "Ele está em uma aventura.",
            audio: media("h/hes-on-an-adventure.mp3"),
          },
        ],
      },
    ],
  },
];
