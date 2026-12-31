import { createSentenceTracks } from "../sentence-tracks";
import type { AudiobookSection } from "./a-new-zealand-adventure";

const imageBase =
  "/media/images/skills/listening/audiobooks/starter/the-fireboy";
const localBase =
  "local-media/images/skills/listening/audiobooks/starter/the-fireboy";

const audioBase =
  "/media/audio/skills/listening/audiobooks/starter/the-fireboy";
const sentenceTracks = createSentenceTracks(audioBase);

export const theFireboy = {
  slug: "the-fireboy",
  title: "The Fireboy",
  audio: "",
  sections: [
    {
      id: "summary",
      title: "Summary",
      // LISTEN
      localMedia: `${localBase}/cover.avif`,
      r2: `${imageBase}/cover.avif`,
      imageAlt: "Cover of The Fireboy.",
      mediaPosition: "left",
      prose: "This is the story of Hapu, who lives in Ancient Egypt. Hapu works with his father, a goldsmith. They work long, hard hours making gold tables and chairs, but they are poor. Then one day Hapu has an idea that will change their lives: he decides to make a beautiful gold necklace for Queen Cleopatra.",
    },
    {
      id: "page-1",
      title: "Page 1",
      // LISTEN
      localMedia: `${localBase}/page-1.avif`,
      r2: `${imageBase}/page-1.avif`,
      imageAlt: "Hapu working as a fireboy in his father's factory.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-1", [
        // Sentence 1
        {
          segments: [
            { text: "This" },
            { text: "is" },
            { text: "the" },
            { text: "story" },
            { text: "of" },
            { text: "Hapu." },
          ],
          translation: "Esta é a história de Hapu.",
        },
        // Sentence 2
        {
          segments: [
            { text: "He" },
            { text: "lives" },
            { text: "in" },
            { text: "Ancient" },
            { text: "Egypt" },
            { text: "at" },
            { text: "the" },
            { text: "time" },
            { text: "of" },
            { text: "Queen" },
            { text: "Cleopatra." },
          ],
          translation: "Ele vive no Egito Antigo, na época da rainha Cleópatra.",
        },
        // Sentence 3
        {
          segments: [
            { text: "His" },
            { text: "father," },
            { text: "Bak," },
            { text: "has" },
            { text: "a" },
            { text: "small" },
            { text: "factory." },
          ],
          translation: "Seu pai, Bak, tem uma pequena oficina.",
        },
        // Sentence 4
        {
          segments: [
            { text: "He" },
            { text: "makes" },
            { text: "gold" },
            { text: "tables" },
            { text: "and" },
            { text: "chairs." },
          ],
          translation: "Ele faz mesas e cadeiras de ouro.",
        },
        // Sentence 5
        {
          segments: [
            { text: "Hapu" },
            { text: "helps" },
            { text: "him." },
          ],
          translation: "Hapu o ajuda.",
        },
        // Sentence 6
        {
          segments: [
            { text: "He" },
            { text: "is" },
            { text: "a" },
            { text: "“fireboy”." },
          ],
          translation: "Ele é um “menino do fogo”.",
        },
        // Sentence 7
        {
          segments: [
            { text: "Every" },
            { text: "day" },
            { text: "he" },
            { text: "pushes" },
            { text: "a" },
            { text: "long" },
            { text: "handle" },
            { text: "up" },
            { text: "and" },
            { text: "down." },
          ],
          translation: "Todos os dias, ele empurra uma haste comprida para cima e para baixo.",
        },
        // Sentence 8
        {
          segments: [
            { text: "The" },
            { text: "work" },
            { text: "is" },
            { text: "hot" },
            { text: "and" },
            { text: "very" },
            { text: "hard." },
          ],
          translation: "O trabalho é quente e muito pesado.",
        },
        // Sentence 9
        {
          segments: [
            { text: "But" },
            { text: "what" },
            { text: "can" },
            { text: "he" },
            { text: "and" },
            { text: "his" },
            { text: "father" },
            { text: "do?" },
          ],
          translation: "Mas o que ele e o pai podem fazer?",
        },
        // Sentence 10
        {
          segments: [
            { text: "They" },
            { text: "are" },
            { text: "poor" },
            { text: "people." },
          ],
          translation: "Eles são pobres.",
        },
        // Sentence 11
        {
          segments: [
            { text: "They" },
            { text: "need" },
            { text: "to" },
            { text: "make" },
            { text: "money." },
          ],
          translation: "Eles precisam ganhar dinheiro.",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "Where does Hapu live?",
          options: [
            { option: "He lives in Ancient Rome." },
            { option: "He lives in Ancient Egypt.", isCorrect: true },
            { option: "He lives in Ancient Greece." },
          ],
        },
        {
          question: "What work does he do?",
          options: [
            { option: "He is a teacher at the palace." },
            {
              option: "He is a fireboy in his father’s factory.",
              isCorrect: true,
            },
          ],
        },
        {
          question: "Why must he and his father work hard?",
          options: [
            { option: "They want to build a bigger factory." },
            { option: "They owe money to Queen Cleopatra." },
            { option: "They are poor and need money.", isCorrect: true },
          ],
        },
      ],
    },
    {
      id: "page-2",
      title: "Page 2",
      timestamp: "0:52",
      // LISTEN
      localMedia: `${localBase}/page-2.avif`,
      r2: `${imageBase}/page-2.avif`,
      imageAlt: "Hapu and Bak talking beside the Nile.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-2", [
        // Sentence 1
        {
          segments: [
            { text: "Every" },
            { text: "evening" },
            { text: "they" },
            { text: "sit" },
            { text: "beside" },
            { text: "the" },
            { text: "Nile." },
          ],
          translation: "Todas as noites, eles se sentam à beira do Nilo.",
        },
        // Sentence 2
        {
          segments: [
            { text: "Bak" },
            { text: "talks" },
            { text: "to" },
            { text: "his" },
            { text: "son" },
            { text: "about" },
            { text: "the" },
            { text: "factory," },
            { text: "tomorrow’s" },
            { text: "work—everything." },
          ],
          translation: "Bak conversa com o filho sobre a oficina, o trabalho do dia seguinte — tudo.",
        },
        // Sentence 3
        {
          segments: [
            { text: "“One" },
            { text: "day" },
            { text: "we’re" },
            { text: "going" },
            { text: "to" },
            { text: "be" },
            { text: "very" },
            { text: "rich,”" },
            { text: "he" },
            { text: "tells" },
            { text: "Hapu." },
          ],
          translation: "“Um dia nós vamos ser muito ricos”, ele diz a Hapu.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“Are" },
            { text: "we?”" },
          ],
          translation: "“Será?”",
        },
        // Sentence 5
        {
          segments: [
            { text: "The" },
            { text: "fireboy" },
            { text: "looks" },
            { text: "into" },
            { text: "his" },
            { text: "father’s" },
            { text: "tired" },
            { text: "eyes." },
          ],
          translation: "O menino do fogo olha nos olhos cansados do pai.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“Yes,”" },
            { text: "Bak" },
            { text: "smiles." },
          ],
          translation: "“Sim”, sorri Bak.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“I" },
            { text: "don’t" },
            { text: "know" },
            { text: "how" },
            { text: "and" },
            { text: "I" },
            { text: "don’t" },
            { text: "know" },
            { text: "when," },
            { text: "but" },
            { text: "we" },
            { text: "are.”" },
          ],
          translation: "“Não sei como nem quando, mas vamos.”",
        },
        // Sentence 8
        {
          segments: [
            { text: "Then" },
            { text: "he" },
            { text: "stands" },
            { text: "up." },
          ],
          translation: "Então ele se levanta.",
        },
        // Sentence 9
        {
          segments: [
            { text: "“Come" },
            { text: "on,”" },
            { text: "he" },
            { text: "says." },
          ],
          translation: "“Vamos”, ele diz.",
        },
        // Sentence 10
        {
          segments: [
            { text: "“It’s" },
            { text: "late." },
            { text: "Let’s" },
            { text: "go" },
            { text: "home.”" },
          ],
          translation: "“Está tarde. Vamos para casa.”",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "Where do Hapu and Bak sit every evening?",
          options: [
            { option: "They sit beside the Nile.", isCorrect: true },
            { option: "They sit in the palace." },
            { option: "They sit in the market." },
          ],
        },
        {
          question: "What does Bak say about their future?",
          options: [
            { option: "He says they will never have money." },
            {
              option: "He says they are going to be very rich.",
              isCorrect: true,
            },
          ],
        },
      ],
    },
    {
      id: "page-3",
      title: "Page 3",
      timestamp: "1:44",
      // LISTEN
      localMedia: `${localBase}/page-3.avif`,
      r2: `${imageBase}/page-3.avif`,
      imageAlt: "Hapu helping Bak after he falls in the factory.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-3", [
        // Sentence 1
        {
          segments: [
            { text: "Three" },
            { text: "days" },
            { text: "later" },
            { text: "Hapu" },
            { text: "and" },
            { text: "Bak" },
            { text: "are" },
            { text: "making" },
            { text: "a" },
            { text: "table." },
          ],
          translation: "Três dias depois, Hapu e Bak estão fazendo uma mesa.",
        },
        // Sentence 2
        {
          segments: [
            { text: "It" },
            { text: "is" },
            { text: "very" },
            { text: "hot" },
            { text: "in" },
            { text: "the" },
            { text: "room." },
          ],
          translation: "Está muito calor na sala.",
        },
        // Sentence 3
        {
          segments: [
            { text: "Suddenly," },
            { text: "Bak" },
            { text: "stops" },
            { text: "work." },
          ],
          translation: "De repente, Bak para de trabalhar.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“What" },
            { text: "is" },
            { text: "it," },
            { text: "Father?”" },
            { text: "Hapu" },
            { text: "asks." },
          ],
          translation: "“O que foi, pai?”, pergunta Hapu.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“Is" },
            { text: "something" },
            { text: "wrong?”" },
          ],
          translation: "“Aconteceu alguma coisa?”",
        },
        // Sentence 6
        {
          segments: [
            { text: "“I" },
            { text: "don’t" },
            { text: "know,”" },
            { text: "Bak" },
            { text: "answers." },
          ],
          translation: "“Não sei”, responde Bak.",
        },
        // Sentence 7
        {
          segments: [
            { text: "He" },
            { text: "closes" },
            { text: "his" },
            { text: "eyes." },
          ],
          translation: "Ele fecha os olhos.",
        },
        // Sentence 8
        {
          segments: [
            { text: "“It’s" },
            { text: "my" },
            { text: "head." },
            { text: "I" },
            { text: "can’t...”" },
          ],
          translation: "“É a minha cabeça. Eu não consigo...”",
        },
        // Sentence 9
        {
          segments: [
            { text: "And" },
            { text: "then" },
            { text: "he" },
            { text: "falls" },
            { text: "on" },
            { text: "the" },
            { text: "ground." },
          ],
          translation: "E então ele cai no chão.",
        },
        // Sentence 10
        {
          segments: [
            { text: "“Father!”" },
          ],
          translation: "“Pai!”",
        },
        // Sentence 11
        {
          segments: [
            { text: "Hapu" },
            { text: "runs" },
            { text: "to" },
            { text: "Bak" },
            { text: "and" },
            { text: "puts" },
            { text: "one" },
            { text: "hand" },
            { text: "under" },
            { text: "his" },
            { text: "head." },
          ],
          translation: "Hapu corre até Bak e coloca uma mão por baixo da cabeça dele.",
        },
        // Sentence 12
        {
          segments: [
            { text: "“Father—are" },
            { text: "you" },
            { text: "all" },
            { text: "right?”" },
          ],
          translation: "“Pai... você está bem?”",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "What happens to Bak while he is working?",
          options: [
            { option: "He falls asleep at the table." },
            {
              option: "He feels ill and falls to the ground.",
              isCorrect: true,
            },
            { option: "He leaves the factory to find a doctor." },
          ],
        },
        {
          question: "How does Hapu help him?",
          options: [
            {
              option: "He runs to him and puts a hand under his head.",
              isCorrect: true,
            },
            { option: "He carries him home on his back." },
          ],
        },
      ],
    },
    {
      id: "page-4",
      title: "Page 4",
      timestamp: "2:40",
      // LISTEN
      localMedia: `${localBase}/page-4.avif`,
      r2: `${imageBase}/page-4.avif`,
      imageAlt: "Hapu speaking to his ill father in bed.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-4", [
        // Sentence 1
        {
          segments: [
            { text: "The" },
            { text: "next" },
            { text: "day" },
            { text: "Bak" },
            { text: "stays" },
            { text: "in" },
            { text: "bed." },
          ],
          translation: "No dia seguinte, Bak fica na cama.",
        },
        // Sentence 2
        {
          segments: [
            { text: "“I’m" },
            { text: "sorry," },
            { text: "Hapu,”" },
            { text: "he" },
            { text: "says." },
          ],
          translation: "“Desculpe, Hapu”, ele diz.",
        },
        // Sentence 3
        {
          segments: [
            { text: "“I" },
            { text: "want" },
            { text: "to" },
            { text: "work" },
            { text: "but" },
            { text: "I" },
            { text: "can’t." },
            { text: "I’m" },
            { text: "ill.”" },
          ],
          translation: "“Eu quero trabalhar, mas não consigo. Estou doente.”",
        },
        // Sentence 4
        {
          segments: [
            { text: "Hapu" },
            { text: "is" },
            { text: "very" },
            { text: "sad." },
          ],
          translation: "Hapu fica muito triste.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“Father" },
            { text: "works" },
            { text: "too" },
            { text: "hard,”" },
            { text: "he" },
            { text: "thinks." },
          ],
          translation: "“O pai trabalha demais”, ele pensa.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“That’s" },
            { text: "why" },
            { text: "he’s" },
            { text: "ill." },
            { text: "We" },
            { text: "need" },
            { text: "more" },
            { text: "money—but" },
            { text: "what" },
            { text: "can" },
            { text: "I" },
            { text: "do?”" },
          ],
          translation: "“É por isso que ele adoeceu. Precisamos de mais dinheiro — mas o que eu posso fazer?”",
        },
        // Sentence 7
        {
          segments: [
            { text: "Then" },
            { text: "he" },
            { text: "has" },
            { text: "an" },
            { text: "idea." },
          ],
          translation: "Então ele tem uma ideia.",
        },
        // Sentence 8
        {
          segments: [
            { text: "“Of" },
            { text: "course!”" },
            { text: "he" },
            { text: "thinks." },
          ],
          translation: "“Claro!”, ele pensa.",
        },
        // Sentence 9
        {
          segments: [
            { text: "“I" },
            { text: "must" },
            { text: "make" },
            { text: "something" },
            { text: "for" },
            { text: "somebody" },
            { text: "very" },
            { text: "rich." },
            { text: "Somebody" },
            { text: "like..." },
            { text: "the" },
            { text: "Queen!”" },
          ],
          translation: "“Preciso fazer algo para alguém muito rico. Alguém como... a rainha!”",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "Why is Bak in bed?",
          options: [
            { option: "He is ill.", isCorrect: true },
            { option: "He is angry with Hapu." },
            { option: "He is making a necklace." },
          ],
        },
        {
          question: "What idea does Hapu have?",
          options: [
            { option: "He decides to leave his father and go away." },
            {
              option:
                "He decides to make something for somebody very rich, like the Queen.",
              isCorrect: true,
            },
          ],
        },
      ],
    },
    {
      id: "page-5",
      title: "Page 5",
      timestamp: "3:30",
      // LISTEN
      localMedia: `${localBase}/page-5.avif`,
      r2: `${imageBase}/page-5.avif`,
      imageAlt: "Hapu holding the gold necklace he made.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-5", [
        // Sentence 1
        {
          segments: [
            { text: "Bak" },
            { text: "is" },
            { text: "ill" },
            { text: "for" },
            { text: "two" },
            { text: "weeks." },
          ],
          translation: "Bak fica doente por duas semanas.",
        },
        // Sentence 2
        {
          segments: [
            { text: "In" },
            { text: "that" },
            { text: "time," },
            { text: "Hapu" },
            { text: "makes" },
            { text: "a" },
            { text: "lot" },
            { text: "of" },
            { text: "tables" },
            { text: "and" },
            { text: "chairs." },
          ],
          translation: "Nesse período, Hapu faz muitas mesas e cadeiras.",
        },
        // Sentence 3
        {
          segments: [
            { text: "But" },
            { text: "not" },
            { text: "only" },
            { text: "tables" },
            { text: "and" },
            { text: "chairs." },
          ],
          translation: "Mas não só mesas e cadeiras.",
        },
        // Sentence 4
        {
          segments: [
            { text: "He" },
            { text: "makes" },
            { text: "a" },
            { text: "gold" },
            { text: "necklace," },
            { text: "too." },
          ],
          translation: "Ele também faz um colar de ouro.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“There!”" },
            { text: "he" },
            { text: "thinks" },
            { text: "late" },
            { text: "one" },
            { text: "night." },
          ],
          translation: "“Pronto!”, ele pensa numa noite, já tarde.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“It’s" },
            { text: "ready.”" },
          ],
          translation: "“Está pronto.”",
        },
        // Sentence 7
        {
          segments: [
            { text: "He" },
            { text: "smiles." },
          ],
          translation: "Ele sorri.",
        },
        // Sentence 8
        {
          segments: [
            { text: "The" },
            { text: "necklace" },
            { text: "is" },
            { text: "very" },
            { text: "beautiful." },
          ],
          translation: "O colar é muito bonito.",
        },
        // Sentence 9
        {
          segments: [
            { text: "“Queen" },
            { text: "Cleopatra" },
            { text: "is" },
            { text: "going" },
            { text: "to" },
            { text: "like" },
            { text: "this,”" },
            { text: "Hapu" },
            { text: "thinks." },
          ],
          translation: "“A rainha Cleópatra vai gostar disso”, pensa Hapu.",
        },
        // Sentence 10
        {
          segments: [
            { text: "“She’s" },
            { text: "going" },
            { text: "to" },
            { text: "pay" },
            { text: "a" },
            { text: "lot" },
            { text: "of" },
            { text: "money" },
            { text: "for" },
            { text: "it," },
            { text: "too." },
            { text: "I" },
            { text: "know" },
            { text: "she" },
            { text: "is.”" },
          ],
          translation: "“Ela também vai pagar muito dinheiro por ele. Eu sei que vai.”",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "What does Hapu make?",
          options: [
            { option: "He makes a gold table." },
            { option: "He makes a gold necklace.", isCorrect: true },
            { option: "He makes a sword for the guards." },
          ],
        },
        {
          question: "Who is it for?",
          options: [
            { option: "It is for his father, Bak." },
            { option: "It is for one of the palace guards." },
            { option: "It is for Queen Cleopatra.", isCorrect: true },
          ],
        },
        {
          question: "What does he hope to receive for it?",
          options: [
            { option: "He hopes to receive a lot of money.", isCorrect: true },
            { option: "He hopes to receive a job in the market." },
          ],
        },
      ],
    },
    {
      id: "page-6",
      title: "Page 6",
      timestamp: "4:15",
      // LISTEN
      localMedia: `${localBase}/page-6.avif`,
      r2: `${imageBase}/page-6.avif`,
      imageAlt: "The palace guards refusing to let Hapu see Cleopatra.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-6", [
        // Sentence 1
        {
          segments: [
            { text: "The" },
            { text: "next" },
            { text: "morning" },
            { text: "he" },
            { text: "goes" },
            { text: "to" },
            { text: "Cleopatra’s" },
            { text: "palace." },
          ],
          translation: "Na manhã seguinte, ele vai ao palácio de Cleópatra.",
        },
        // Sentence 2
        {
          segments: [
            { text: "The" },
            { text: "necklace" },
            { text: "is" },
            { text: "in" },
            { text: "a" },
            { text: "bag" },
            { text: "under" },
            { text: "his" },
            { text: "shirt." },
          ],
          translation: "O colar está numa bolsa por baixo da camisa.",
        },
        // Sentence 3
        {
          segments: [
            { text: "“What" },
            { text: "do" },
            { text: "you" },
            { text: "want?”" },
            { text: "asks" },
            { text: "a" },
            { text: "palace" },
            { text: "guard." },
          ],
          translation: "“O que você quer?”, pergunta um guarda do palácio.",
        },
        // Sentence 4
        {
          segments: [
            { text: "There" },
            { text: "are" },
            { text: "two" },
            { text: "guards." },
          ],
          translation: "Há dois guardas.",
        },
        // Sentence 5
        {
          segments: [
            { text: "Each" },
            { text: "one" },
            { text: "has" },
            { text: "a" },
            { text: "sword." },
          ],
          translation: "Cada um tem uma espada.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“I" },
            { text: "want" },
            { text: "to" },
            { text: "see" },
            { text: "the" },
            { text: "Queen,”" },
            { text: "Hapu" },
            { text: "answers." },
          ],
          translation: "“Quero ver a rainha”, responde Hapu.",
        },
        // Sentence 7
        {
          segments: [
            { text: "Both" },
            { text: "guards" },
            { text: "laugh." },
          ],
          translation: "Os dois guardas riem.",
        },
        // Sentence 8
        {
          segments: [
            { text: "“Go" },
            { text: "home," },
            { text: "boy,”" },
            { text: "says" },
            { text: "one" },
            { text: "of" },
            { text: "them." },
          ],
          translation: "“Vá para casa, menino”, diz um deles.",
        },
        // Sentence 9
        {
          segments: [
            { text: "“Queen" },
            { text: "Cleopatra" },
            { text: "doesn’t" },
            { text: "see" },
            { text: "people" },
            { text: "like" },
            { text: "you.”" },
          ],
          translation: "“A rainha Cleópatra não recebe gente como você.”",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "Why does Hapu go to the palace?",
          options: [
            {
              option: "He goes to see Queen Cleopatra with the necklace.",
              isCorrect: true,
            },
            { option: "He goes to buy a sword from the guards." },
            { option: "He goes to look for his father." },
          ],
        },
        {
          question: "Do the guards let him see the Queen?",
          options: [
            { option: "No, they do not.", isCorrect: true },
            { option: "Yes, they do." },
          ],
        },
      ],
    },
    {
      id: "page-7",
      title: "Page 7",
      timestamp: "4:56",
      // LISTEN
      localMedia: `${localBase}/page-7.avif`,
      r2: `${imageBase}/page-7.avif`,
      imageAlt: "Hapu hearing two men talk in the market.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-7", [
        // Sentence 1
        {
          segments: [
            { text: "Hapu" },
            { text: "is" },
            { text: "very" },
            { text: "unhappy." },
          ],
          translation: "Hapu fica muito infeliz.",
        },
        // Sentence 2
        {
          segments: [
            { text: "“What" },
            { text: "do" },
            { text: "I" },
            { text: "do" },
            { text: "now?”" },
            { text: "he" },
            { text: "thinks." },
          ],
          translation: "“E agora, o que eu faço?”, ele pensa.",
        },
        // Sentence 3
        {
          segments: [
            { text: "He" },
            { text: "leaves" },
            { text: "the" },
            { text: "palace" },
            { text: "and" },
            { text: "begins" },
            { text: "to" },
            { text: "walk" },
            { text: "home." },
          ],
          translation: "Ele sai do palácio e começa a voltar para casa.",
        },
        // Sentence 4
        {
          segments: [
            { text: "But" },
            { text: "ten" },
            { text: "minutes" },
            { text: "later" },
            { text: "he" },
            { text: "passes" },
            { text: "two" },
            { text: "men" },
            { text: "in" },
            { text: "the" },
            { text: "market." },
          ],
          translation: "Mas, dez minutos depois, ele passa por dois homens no mercado.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“Cleopatra’s" },
            { text: "women" },
            { text: "are" },
            { text: "coming" },
            { text: "here" },
            { text: "tomorrow" },
            { text: "morning,”" },
            { text: "says" },
            { text: "one." },
          ],
          translation: "“As mulheres de Cleópatra vêm aqui amanhã de manhã”, diz um deles.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“They’re" },
            { text: "arriving" },
            { text: "very" },
            { text: "early." },
            { text: "They" },
            { text: "want" },
            { text: "to" },
            { text: "buy" },
            { text: "lots" },
            { text: "of" },
            { text: "new" },
            { text: "clothes" },
            { text: "for" },
            { text: "her.”" },
          ],
          translation: "“Elas vão chegar bem cedo. Querem comprar muitas roupas novas para ela.”",
        },
        // Sentence 7
        {
          segments: [
            { text: "“That’s" },
            { text: "very" },
            { text: "good" },
            { text: "news,”" },
            { text: "Hapu" },
            { text: "thinks." },
          ],
          translation: "“Essa é uma ótima notícia”, pensa Hapu.",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "What does Hapu hear in the market?",
          options: [
            { option: "He hears that the guards are looking for him." },
            {
              option:
                "He hears that Cleopatra’s women are coming to the market the next morning.",
              isCorrect: true,
            },
            { option: "He hears that Queen Cleopatra is ill." },
          ],
        },
        {
          question: "Why is it good news for him?",
          options: [
            { option: "He can sell the necklace to the guards." },
            {
              option: "He can give them the necklace for the Queen.",
              isCorrect: true,
            },
          ],
        },
      ],
    },
    {
      id: "page-8",
      title: "Page 8",
      timestamp: "5:39",
      // LISTEN
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-8", [
        // Sentence 1
        {
          segments: [
            { text: "The" },
            { text: "next" },
            { text: "day" },
            { text: "the" },
            { text: "fireboy" },
            { text: "gets" },
            { text: "up" },
            { text: "very" },
            { text: "early." },
          ],
          translation: "No dia seguinte, o menino do fogo acorda bem cedo.",
        },
        // Sentence 2
        {
          segments: [
            { text: "He" },
            { text: "makes" },
            { text: "a" },
            { text: "cup" },
            { text: "of" },
            { text: "sweet" },
            { text: "tea" },
            { text: "for" },
            { text: "Bak." },
          ],
          translation: "Ele prepara uma xícara de chá adoçado para Bak.",
        },
        // Sentence 3
        {
          segments: [
            { text: "Then" },
            { text: "he" },
            { text: "goes" },
            { text: "to" },
            { text: "the" },
            { text: "market." },
          ],
          translation: "Depois, vai para o mercado.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“I" },
            { text: "can" },
            { text: "give" },
            { text: "the" },
            { text: "necklace" },
            { text: "to" },
            { text: "Cleopatra’s" },
            { text: "women,”" },
            { text: "he" },
            { text: "thinks." },
          ],
          translation: "“Posso dar o colar às mulheres de Cleópatra”, ele pensa.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“They" },
            { text: "can" },
            { text: "give" },
            { text: "it" },
            { text: "to" },
            { text: "the" },
            { text: "Queen" },
            { text: "for" },
            { text: "me.”" },
          ],
          translation: "“Elas podem entregá-lo à rainha para mim.”",
        },
        // Sentence 6
        {
          segments: [
            { text: "He" },
            { text: "waits" },
            { text: "and" },
            { text: "waits." },
          ],
          translation: "Ele espera e espera.",
        },
        // Sentence 7
        {
          segments: [
            { text: "For" },
            { text: "a" },
            { text: "long" },
            { text: "time," },
            { text: "nothing" },
            { text: "happens." },
          ],
          translation: "Por muito tempo, nada acontece.",
        },
        // Sentence 8
        {
          segments: [
            { text: "Then" },
            { text: "the" },
            { text: "music" },
            { text: "starts" },
            { text: "to" },
            { text: "play." },
          ],
          translation: "Então a música começa a tocar.",
        },
        // Sentence 9
        {
          segments: [
            { text: "A" },
            { text: "moment" },
            { text: "later" },
            { text: "Hapu" },
            { text: "sees" },
            { text: "a" },
            { text: "long" },
            { text: "line" },
            { text: "of" },
            { text: "people." },
          ],
          translation: "Um instante depois, Hapu vê uma longa fila de pessoas.",
        },
        // Sentence 10
        {
          segments: [
            { text: "They" },
            { text: "are" },
            { text: "coming" },
            { text: "from" },
            { text: "the" },
            { text: "palace." },
          ],
          translation: "Eles estão vindo do palácio.",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "What does Hapu make for Bak?",
          options: [
            { option: "He makes a cup of sweet tea.", isCorrect: true },
            { option: "He makes a new table for the factory." },
            { option: "He makes a second gold necklace." },
          ],
        },
        {
          question: "What is Hapu waiting for in the market?",
          options: [
            { option: "He is waiting for his father." },
            { option: "He is waiting for the palace guards." },
            { option: "He is waiting for Cleopatra’s women.", isCorrect: true },
          ],
        },
      ],
    },
    {
      id: "page-9",
      title: "Page 9",
      timestamp: "6:36",
      // LISTEN
      localMedia: `${localBase}/page-8-9.avif`,
      r2: `${imageBase}/page-8-9.avif`,
      imageAlt:
        "Hapu stepping in front of Queen Cleopatra's procession in the market.",
      mediaPosition: "bottom",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-9", [
        // Sentence 1
        {
          segments: [
            { text: "Four" },
            { text: "men" },
            { text: "are" },
            { text: "carrying" },
            { text: "a" },
            { text: "very" },
            { text: "beautiful" },
            { text: "chair." },
          ],
          translation: "Quatro homens carregam uma cadeira muito bonita.",
        },
        // Sentence 2
        {
          segments: [
            { text: "A" },
            { text: "woman" },
            { text: "is" },
            { text: "sitting" },
            { text: "in" },
            { text: "it." },
          ],
          translation: "Uma mulher está sentada nela.",
        },
        // Sentence 3
        {
          segments: [
            { text: "Hapu" },
            { text: "puts" },
            { text: "one" },
            { text: "hand" },
            { text: "across" },
            { text: "his" },
            { text: "eyes." },
          ],
          translation: "Hapu põe uma mão sobre os olhos.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“It’s" },
            { text: "the" },
            { text: "Queen!”" },
            { text: "he" },
            { text: "thinks." },
          ],
          translation: "“É a rainha!”, ele pensa.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“She’s" },
            { text: "coming," },
            { text: "too!”" },
          ],
          translation: "“Ela também está vindo!”",
        },
        // Sentence 6
        {
          segments: [
            { text: "A" },
            { text: "minute" },
            { text: "later" },
            { text: "Cleopatra" },
            { text: "arrives." },
          ],
          translation: "Um minuto depois, Cleópatra chega.",
        },
        // Sentence 7
        {
          segments: [
            { text: "Suddenly," },
            { text: "everyone" },
            { text: "is" },
            { text: "very" },
            { text: "quiet." },
          ],
          translation: "De repente, todos ficam em silêncio.",
        },
        // Sentence 8
        {
          segments: [
            { text: "Then" },
            { text: "Hapu" },
            { text: "thinks," },
            { text: "“This" },
            { text: "is" },
            { text: "the" },
            { text: "moment.”" },
          ],
          translation: "Então Hapu pensa: “Este é o momento.”",
        },
        // Sentence 9
        {
          segments: [
            { text: "He" },
            { text: "runs" },
            { text: "in" },
            { text: "front" },
            { text: "of" },
            { text: "Cleopatra’s" },
            { text: "chair." },
          ],
          translation: "Ele corre para a frente da cadeira de Cleópatra.",
        },
        // Sentence 10
        {
          segments: [
            { text: "“Stop!”" },
            { text: "he" },
            { text: "says." },
          ],
          translation: "“Parem!”, ele diz.",
        },
        // Sentence 11
        {
          segments: [
            { text: "“Please," },
            { text: "stop!”" },
          ],
          translation: "“Por favor, parem!”",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "Who arrives at the market?",
          options: [
            {
              option: "Queen Cleopatra arrives at the market.",
              isCorrect: true,
            },
            { option: "Bak arrives at the market." },
            { option: "The palace guards arrive without the Queen." },
          ],
        },
        {
          question: "How does Hapu stop her?",
          options: [
            { option: "He calls to the guards to stop the chair." },
            {
              option: "He runs in front of her chair and asks her to stop.",
              isCorrect: true,
            },
          ],
        },
      ],
    },
    {
      id: "page-10",
      title: "Page 10",
      timestamp: "7:30",
      // LISTEN
      localMedia: `${localBase}/page-10.avif`,
      r2: `${imageBase}/page-10.avif`,
      imageAlt: "Hapu giving his necklace to Queen Cleopatra.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-10", [
        // Sentence 1
        {
          segments: [
            { text: "The" },
            { text: "Queen" },
            { text: "looks" },
            { text: "at" },
            { text: "him." },
          ],
          translation: "A rainha olha para ele.",
        },
        // Sentence 2
        {
          segments: [
            { text: "“What" },
            { text: "do" },
            { text: "you" },
            { text: "want?”" },
            { text: "she" },
            { text: "asks." },
          ],
          translation: "“O que você quer?”, pergunta ela.",
        },
        // Sentence 3
        {
          segments: [
            { text: "Hapu" },
            { text: "gives" },
            { text: "her" },
            { text: "the" },
            { text: "necklace." },
          ],
          translation: "Hapu entrega o colar a ela.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“Is" },
            { text: "this" },
            { text: "really" },
            { text: "your" },
            { text: "work?”" },
            { text: "asks" },
            { text: "Cleopatra." },
          ],
          translation: "“Este trabalho é mesmo seu?”, pergunta Cleópatra.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“Yes," },
            { text: "it" },
            { text: "is,”" },
            { text: "Hapu" },
            { text: "answers." },
          ],
          translation: "“Sim, é”, responde Hapu.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“Guards!”" },
            { text: "says" },
            { text: "Cleopatra." },
          ],
          translation: "“Guardas!”, diz Cleópatra.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“Give" },
            { text: "this" },
            { text: "boy" },
            { text: "some" },
            { text: "money.”" },
          ],
          translation: "“Deem algum dinheiro a este menino.”",
        },
        // Sentence 8
        {
          segments: [
            { text: "She" },
            { text: "holds" },
            { text: "the" },
            { text: "necklace" },
            { text: "in" },
            { text: "her" },
            { text: "hands." },
          ],
          translation: "Ela segura o colar nas mãos.",
        },
        // Sentence 9
        {
          segments: [
            { text: "“This" },
            { text: "is" },
            { text: "beautiful,”" },
            { text: "she" },
            { text: "says." },
          ],
          translation: "“Isto é lindo”, ela diz.",
        },
        // Sentence 10
        {
          segments: [
            { text: "Then" },
            { text: "she" },
            { text: "leaves." },
          ],
          translation: "Depois, ela vai embora.",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "What does Hapu give Cleopatra?",
          options: [
            { option: "He gives her a cup of sweet tea." },
            { option: "He gives her his gold necklace.", isCorrect: true },
            { option: "He gives her a gold table and chairs." },
          ],
        },
        {
          question: "How does she reward him?",
          options: [
            {
              option: "She tells the guards to give him some money.",
              isCorrect: true,
            },
            { option: "She gives him a job in the market." },
            { option: "She gives him one of her own necklaces." },
          ],
        },
      ],
    },
    {
      id: "page-11",
      title: "Page 11",
      timestamp: "8:18",
      // LISTEN
      localMedia: `${localBase}/page-11.avif`,
      r2: `${imageBase}/page-11.avif`,
      imageAlt: "Hapu showing Cleopatra's money to his father.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-11", [
        // Sentence 1
        {
          segments: [
            { text: "Hapu" },
            { text: "runs" },
            { text: "home." },
          ],
          translation: "Hapu corre para casa.",
        },
        // Sentence 2
        {
          segments: [
            { text: "He" },
            { text: "is" },
            { text: "very," },
            { text: "very" },
            { text: "happy." },
          ],
          translation: "Ele está muito, muito feliz.",
        },
        // Sentence 3
        {
          segments: [
            { text: "Bak" },
            { text: "is" },
            { text: "in" },
            { text: "bed." },
          ],
          translation: "Bak está na cama.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“Look!”" },
            { text: "Hapu" },
            { text: "says." },
          ],
          translation: "“Olha!”, diz Hapu.",
        },
        // Sentence 5
        {
          segments: [
            { text: "He" },
            { text: "shows" },
            { text: "the" },
            { text: "money" },
            { text: "from" },
            { text: "Cleopatra’s" },
            { text: "necklace" },
            { text: "to" },
            { text: "his" },
            { text: "father." },
          ],
          translation: "Ele mostra ao pai o dinheiro do colar de Cleópatra.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“But" },
            { text: "how...?”" },
          ],
          translation: "“Mas como...?”",
        },
        // Sentence 7
        {
          segments: [
            { text: "Bak" },
            { text: "closes" },
            { text: "his" },
            { text: "eyes," },
            { text: "then" },
            { text: "opens" },
            { text: "them" },
            { text: "again." },
          ],
          translation: "Bak fecha os olhos e depois os abre de novo.",
        },
        // Sentence 8
        {
          segments: [
            { text: "“I" },
            { text: "don’t" },
            { text: "understand,”" },
            { text: "he" },
            { text: "says." },
          ],
          translation: "“Não estou entendendo”, ele diz.",
        },
        // Sentence 9
        {
          segments: [
            { text: "Hapu" },
            { text: "smiles." },
          ],
          translation: "Hapu sorri.",
        },
        // Sentence 10
        {
          segments: [
            { text: "He" },
            { text: "sits" },
            { text: "down" },
            { text: "and" },
            { text: "tells" },
            { text: "his" },
            { text: "father" },
            { text: "everything." },
          ],
          translation: "Ele se senta e conta tudo ao pai.",
        },
        // Sentence 11
        {
          segments: [
            { text: "At" },
            { text: "the" },
            { text: "end" },
            { text: "of" },
            { text: "the" },
            { text: "story," },
            { text: "Bak" },
            { text: "says," },
            { text: "“You’re" },
            { text: "a" },
            { text: "good" },
            { text: "son," },
            { text: "Hapu." },
            { text: "Thank" },
            { text: "you.”" },
          ],
          translation: "No fim da história, Bak diz: “Você é um bom filho, Hapu. Obrigado.”",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "What does Hapu show Bak?",
          options: [
            { option: "He shows him a new table from the factory." },
            { option: "He shows him the palace guard’s sword." },
            {
              option: "He shows him the money from Cleopatra’s necklace.",
              isCorrect: true,
            },
          ],
        },
        {
          question: "What does Bak say to his son?",
          options: [
            {
              option: "He says Hapu is a good son and thanks him.",
              isCorrect: true,
            },
            { option: "He says Hapu must go back to the market." },
          ],
        },
      ],
    },
    {
      id: "page-12",
      title: "Page 12",
      timestamp: "9:15",
      // LISTEN
      localMedia: `${localBase}/page-12.avif`,
      r2: `${imageBase}/page-12.avif`,
      imageAlt: "A palace guard finding Hapu beneath the night sky.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-12", [
        // Sentence 1
        {
          segments: [
            { text: "That" },
            { text: "night" },
            { text: "Hapu" },
            { text: "looks" },
            { text: "up" },
            { text: "at" },
            { text: "the" },
            { text: "stars." },
          ],
          translation: "Naquela noite, Hapu olha para as estrelas.",
        },
        // Sentence 2
        {
          segments: [
            { text: "“Now" },
            { text: "I" },
            { text: "can" },
            { text: "pay" },
            { text: "for" },
            { text: "a" },
            { text: "doctor" },
            { text: "to" },
            { text: "visit" },
            { text: "Father,”" },
            { text: "he" },
            { text: "thinks." },
          ],
          translation: "“Agora posso pagar um médico para atender o meu pai”, ele pensa.",
        },
        // Sentence 3
        {
          segments: [
            { text: "“Then," },
            { text: "after" },
            { text: "Father" },
            { text: "is" },
            { text: "strong" },
            { text: "again...”" },
          ],
          translation: "“Depois, quando o meu pai estiver forte de novo...”",
        },
        // Sentence 4
        {
          segments: [
            { text: "But" },
            { text: "at" },
            { text: "that" },
            { text: "moment" },
            { text: "he" },
            { text: "stops." },
          ],
          translation: "Mas, naquele instante, ele para.",
        },
        // Sentence 5
        {
          segments: [
            { text: "One" },
            { text: "of" },
            { text: "Cleopatra’s" },
            { text: "guards" },
            { text: "is" },
            { text: "standing" },
            { text: "in" },
            { text: "front" },
            { text: "of" },
            { text: "him." },
          ],
          translation: "Um dos guardas de Cleópatra está parado diante dele.",
        },
        // Sentence 6
        {
          segments: [
            { text: "He" },
            { text: "has" },
            { text: "a" },
            { text: "big" },
            { text: "sword." },
          ],
          translation: "Ele tem uma espada grande.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“Are" },
            { text: "you" },
            { text: "Hapu," },
            { text: "son" },
            { text: "of" },
            { text: "Bak?”" },
            { text: "he" },
            { text: "asks." },
          ],
          translation: "“Você é Hapu, filho de Bak?”, pergunta ele.",
        },
        // Sentence 8
        {
          segments: [
            { text: "Hapu" },
            { text: "looks" },
            { text: "at" },
            { text: "him." },
          ],
          translation: "Hapu olha para ele.",
        },
        // Sentence 9
        {
          segments: [
            { text: "“Yes." },
            { text: "Yes," },
            { text: "I" },
            { text: "am,”" },
            { text: "he" },
            { text: "answers." },
          ],
          translation: "“Sim. Sim, sou eu”, responde ele.",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "What does Hapu want to use the money for?",
          options: [
            { option: "He wants to buy a bigger factory." },
            {
              option: "He wants to pay for a doctor for his father.",
              isCorrect: true,
            },
            { option: "He wants to buy a necklace for the Queen." },
          ],
        },
        {
          question: "Who comes to find him?",
          options: [
            {
              option: "One of Cleopatra’s guards comes to find him.",
              isCorrect: true,
            },
            { option: "His father comes to find him." },
            { option: "Two men from the market come to find him." },
          ],
        },
      ],
    },
    {
      id: "page-13",
      title: "Page 13",
      timestamp: "10:06",
      // LISTEN
      localMedia: `${localBase}/page-13.avif`,
      r2: `${imageBase}/page-13.avif`,
      imageAlt: "The guard ordering Hapu to come to the palace.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-13", [
        // Sentence 1
        {
          segments: [
            { text: "“Come" },
            { text: "with" },
            { text: "me,”" },
            { text: "says" },
            { text: "the" },
            { text: "guard." },
          ],
          translation: "“Venha comigo”, diz o guarda.",
        },
        // Sentence 2
        {
          segments: [
            { text: "“Queen" },
            { text: "Cleopatra" },
            { text: "likes" },
            { text: "your" },
            { text: "work." },
            { text: "She" },
            { text: "wants" },
            { text: "to" },
            { text: "give" },
            { text: "you" },
            { text: "a" },
            { text: "job" },
            { text: "at" },
            { text: "the" },
            { text: "palace.”" },
          ],
          translation: "“A rainha Cleópatra gostou do seu trabalho. Ela quer lhe dar um emprego no palácio.”",
        },
        // Sentence 3
        {
          segments: [
            { text: "“But" },
            { text: "I" },
            { text: "have" },
            { text: "a" },
            { text: "job,”" },
            { text: "Hapu" },
            { text: "says." },
          ],
          translation: "“Mas eu já tenho um trabalho”, diz Hapu.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“I" },
            { text: "work" },
            { text: "with" },
            { text: "my" },
            { text: "father." },
            { text: "I" },
            { text: "can’t" },
            { text: "leave" },
            { text: "him." },
            { text: "You" },
            { text: "don’t" },
            { text: "underst...”" },
          ],
          translation: "“Eu trabalho com o meu pai. Não posso deixá-lo. Você não entende...”",
        },
        // Sentence 5
        {
          segments: [
            { text: "“No," },
            { text: "you" },
            { text: "don’t" },
            { text: "understand,”" },
            { text: "the" },
            { text: "guard" },
            { text: "says." },
          ],
          translation: "“Não, você é que não entende”, diz o guarda.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“When" },
            { text: "the" },
            { text: "Queen" },
            { text: "gives" },
            { text: "you" },
            { text: "a" },
            { text: "job," },
            { text: "you" },
            { text: "take" },
            { text: "it.”" },
          ],
          translation: "“Quando a rainha oferece um trabalho, você aceita.”",
        },
        // Sentence 7
        {
          segments: [
            { text: "He" },
            { text: "puts" },
            { text: "one" },
            { text: "hand" },
            { text: "on" },
            { text: "his" },
            { text: "sword." },
          ],
          translation: "Ele coloca uma mão na espada.",
        },
        // Sentence 8
        {
          segments: [
            { text: "“Now" },
            { text: "go" },
            { text: "and" },
            { text: "say" },
            { text: "goodbye" },
            { text: "to" },
            { text: "your" },
            { text: "father.”" },
          ],
          translation: "“Agora vá se despedir do seu pai.”",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "What does the guard tell Hapu about the Queen?",
          options: [
            {
              option:
                "He tells him that the Queen wants to give him a job at the palace.",
              isCorrect: true,
            },
            {
              option:
                "He tells him that the Queen wants to buy a gold necklace.",
            },
            {
              option:
                "He tells him that the Queen wants him to work in the market.",
            },
          ],
        },
        {
          question: "Why doesn’t he want to leave his current job?",
          options: [
            {
              option: "He does not want to leave his father.",
              isCorrect: true,
            },
            { option: "He does not like the Queen’s necklace." },
          ],
        },
      ],
    },
    {
      id: "page-14",
      title: "Page 14",
      timestamp: "10:58",
      // LISTEN
      localMedia: `${localBase}/page-14.avif`,
      r2: `${imageBase}/page-14.avif`,
      imageAlt: "Hapu explaining his father's illness to Cleopatra.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-14", [
        // Sentence 1
        {
          segments: [
            { text: "At" },
            { text: "the" },
            { text: "palace," },
            { text: "Cleopatra" },
            { text: "talks" },
            { text: "to" },
            { text: "Hapu." },
          ],
          translation: "No palácio, Cleópatra conversa com Hapu.",
        },
        // Sentence 2
        {
          segments: [
            { text: "She" },
            { text: "is" },
            { text: "wearing" },
            { text: "his" },
            { text: "necklace." },
          ],
          translation: "Ela está usando o colar dele.",
        },
        // Sentence 3
        {
          segments: [
            { text: "“I" },
            { text: "want" },
            { text: "you" },
            { text: "to" },
            { text: "live" },
            { text: "here" },
            { text: "and" },
            { text: "make" },
            { text: "lots" },
            { text: "of" },
            { text: "beautiful" },
            { text: "things" },
            { text: "for" },
            { text: "me,”" },
            { text: "she" },
            { text: "says." },
          ],
          translation: "“Quero que você more aqui e faça muitas coisas bonitas para mim”, ela diz.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“Thank" },
            { text: "you," },
            { text: "Queen" },
            { text: "of" },
            { text: "the" },
            { text: "Nile,”" },
            { text: "Hapu" },
            { text: "says." },
          ],
          translation: "“Obrigado, rainha do Nilo”, diz Hapu.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“But...”" },
          ],
          translation: "“Mas...”",
        },
        // Sentence 6
        {
          segments: [
            { text: "“But?”" },
          ],
          translation: "“Mas...?”",
        },
        // Sentence 7
        {
          segments: [
            { text: "The" },
            { text: "Queen" },
            { text: "looks" },
            { text: "at" },
            { text: "Hapu." },
          ],
          translation: "A rainha olha para Hapu.",
        },
        // Sentence 8
        {
          segments: [
            { text: "“But..." },
            { text: "I" },
            { text: "can’t" },
            { text: "live" },
            { text: "here." },
            { text: "You" },
            { text: "see," },
            { text: "my" },
            { text: "father" },
            { text: "is" },
            { text: "very" },
            { text: "ill" },
            { text: "and...”" },
          ],
          translation: "“Mas... eu não posso morar aqui. É que o meu pai está muito doente e...”",
        },
        // Sentence 9
        {
          segments: [
            { text: "Hapu" },
            { text: "tells" },
            { text: "the" },
            { text: "Queen" },
            { text: "everything." },
          ],
          translation: "Hapu conta tudo à rainha.",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "Where does Cleopatra want Hapu to live?",
          options: [
            { option: "She wants him to live in the market." },
            { option: "She wants him to live in his father’s factory." },
            {
              option:
                "She wants him to live at the palace, making beautiful things for her.",
              isCorrect: true,
            },
          ],
        },
        {
          question: "Why does he say he cannot live there?",
          options: [
            { option: "His father is very ill.", isCorrect: true },
            { option: "He has no money for the palace." },
            { option: "He wants to work only in the market." },
          ],
        },
      ],
    },
    {
      id: "page-15",
      title: "Page 15",
      timestamp: "11:42",
      // LISTEN
      localMedia: `${localBase}/page-15.avif`,
      r2: `${imageBase}/page-15.avif`,
      imageAlt: "Hapu smiling after Cleopatra gives him and his father work.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-15", [
        // Sentence 1
        {
          segments: [
            { text: "At" },
            { text: "the" },
            { text: "end" },
            { text: "of" },
            { text: "Hapu’s" },
            { text: "story," },
            { text: "Cleopatra" },
            { text: "looks" },
            { text: "at" },
            { text: "him." },
          ],
          translation: "No fim da história de Hapu, Cleópatra olha para ele.",
        },
        // Sentence 2
        {
          segments: [
            { text: "“All" },
            { text: "right,”" },
            { text: "she" },
            { text: "says." },
          ],
          translation: "“Está bem”, ela diz.",
        },
        // Sentence 3
        {
          segments: [
            { text: "“You" },
            { text: "can" },
            { text: "go" },
            { text: "home" },
            { text: "to" },
            { text: "your" },
            { text: "father." },
            { text: "But...”" },
          ],
          translation: "“Você pode voltar para casa, para o seu pai. Mas...”",
        },
        // Sentence 4
        {
          segments: [
            { text: "“But?”" },
            { text: "asks" },
            { text: "Hapu." },
          ],
          translation: "“Mas...?”, pergunta Hapu.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“But" },
            { text: "from" },
            { text: "today," },
            { text: "the" },
            { text: "two" },
            { text: "of" },
            { text: "you" },
            { text: "work" },
            { text: "only" },
            { text: "for" },
            { text: "me." },
            { text: "Do" },
            { text: "you" },
            { text: "understand?”" },
          ],
          translation: "“Mas, a partir de hoje, vocês dois trabalham só para mim. Entendeu?”",
        },
        // Sentence 6
        {
          segments: [
            { text: "“Oh," },
            { text: "yes!”" },
          ],
          translation: "“Ah, sim!”",
        },
        // Sentence 7
        {
          segments: [
            { text: "Hapu" },
            { text: "smiles." },
          ],
          translation: "Hapu sorri.",
        },
        // Sentence 8
        {
          segments: [
            { text: "He" },
            { text: "is" },
            { text: "very" },
            { text: "happy." },
          ],
          translation: "Ele está muito feliz.",
        },
        // Sentence 9
        {
          segments: [
            { text: "Now" },
            { text: "he" },
            { text: "and" },
            { text: "his" },
            { text: "father" },
            { text: "can" },
            { text: "make" },
            { text: "lots" },
            { text: "of" },
            { text: "beautiful" },
            { text: "things" },
            { text: "and" },
            { text: "be" },
            { text: "rich." },
          ],
          translation: "Agora ele e o pai podem fazer muitas coisas bonitas e ficar ricos.",
        },
        // Sentence 10
        {
          segments: [
            { text: "“Yes," },
            { text: "I" },
            { text: "understand.”" },
          ],
          translation: "“Sim, eu entendo.”",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "What solution does Cleopatra offer?",
          options: [
            {
              option:
                "Hapu can go home, and both he and his father will work only for her.",
              isCorrect: true,
            },
            {
              option:
                "Hapu can go home, but he must never make necklaces again.",
            },
            { option: "Hapu must stay at the palace and forget his father." },
          ],
        },
        {
          question: "How does Hapu feel?",
          options: [
            { option: "He feels very angry." },
            { option: "He feels very happy.", isCorrect: true },
            { option: "He feels very tired." },
          ],
        },
      ],
    },
    {
      id: "retell-the-story",
      title: "Retell the Story",
      retell: {
        cards: [
          {
            img: `${imageBase}/page-1.avif`,
            alt: "Hapu working as a fireboy in his father's factory.",
            summary:
              "Hapu is a fireboy in his father’s small factory in Egypt.",
          },
          {
            img: `${imageBase}/page-2.avif`,
            alt: "Hapu and Bak talking beside the Nile.",
            summary:
              "Hapu and Bak sit beside the Nile and talk about becoming rich.",
          },
          {
            img: `${imageBase}/page-3.avif`,
            alt: "Hapu helping Bak after he falls in the factory.",
            summary: "Bak feels ill and falls down in the hot factory.",
          },
          {
            img: `${imageBase}/page-4.avif`,
            alt: "Hapu speaking to his ill father in bed.",
            summary: "Bak is ill in bed, so Hapu has an idea.",
          },
          {
            img: `${imageBase}/page-5.avif`,
            alt: "Hapu holding the gold necklace he made.",
            summary: "Hapu makes a beautiful gold necklace for the Queen.",
          },
          {
            img: `${imageBase}/page-6.avif`,
            alt: "The palace guards refusing to let Hapu see Cleopatra.",
            summary:
              "The palace guards laugh and do not let Hapu see the Queen.",
          },
          {
            img: `${imageBase}/page-7.avif`,
            alt: "Hapu hearing two men talk in the market.",
            summary:
              "Hapu hears in the market that Cleopatra’s women are coming tomorrow.",
          },
          {
            img: `${imageBase}/page-8-9.avif`,
            alt: "Hapu stepping in front of Queen Cleopatra's procession in the market.",
            summary:
              "Hapu waits in the market, then runs in front of Cleopatra’s chair.",
          },
          {
            img: `${imageBase}/page-10.avif`,
            alt: "Hapu giving his necklace to Queen Cleopatra.",
            summary:
              "Hapu gives Cleopatra his necklace, and she pays him money.",
          },
          {
            img: `${imageBase}/page-11.avif`,
            alt: "Hapu showing Cleopatra's money to his father.",
            summary: "Hapu runs home and shows his father the money.",
          },
          {
            img: `${imageBase}/page-12.avif`,
            alt: "A palace guard finding Hapu beneath the night sky.",
            summary: "That night a palace guard comes to find Hapu.",
          },
          {
            img: `${imageBase}/page-13.avif`,
            alt: "The guard ordering Hapu to come to the palace.",
            summary: "A guard tells Hapu that he must work at the palace.",
          },
          {
            img: `${imageBase}/page-14.avif`,
            alt: "Hapu explaining his father's illness to Cleopatra.",
            summary:
              "Cleopatra asks Hapu to live at the palace and work for her.",
          },
          {
            img: `${imageBase}/page-15.avif`,
            alt: "Hapu smiling after Cleopatra gives him and his father work.",
            summary:
              "Cleopatra lets Hapu go home, and he and his father work for her.",
          },
        ],
      },
    },
  ] satisfies AudiobookSection[],
};
