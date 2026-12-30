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
      prose: `This is the story of Hapu. He lives in Ancient Egypt at the time of Queen Cleopatra. His father, Bak, has a small factory. He makes gold tables and chairs. Hapu helps him. He is a “fireboy”. Every day he pushes a long handle up and down. The work is hot and very hard. But what can he and his father do? They are poor people. They need to make money.`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-1", [
        // Sentence 1
        {
          segments: [
            { word: "This" },
            { word: "is" },
            { word: "the" },
            { word: "story" },
            { word: "of" },
            { word: "Hapu." },
          ],
          translation: "Esta é a história de Hapu.",
        },
        // Sentence 2
        {
          segments: [
            { word: "He" },
            { word: "lives" },
            { word: "in" },
            { word: "Ancient" },
            { word: "Egypt" },
            { word: "at" },
            { word: "the" },
            { word: "time" },
            { word: "of" },
            { word: "Queen" },
            { word: "Cleopatra." },
          ],
          translation: "Ele vive no Egito Antigo, na época da rainha Cleópatra.",
        },
        // Sentence 3
        {
          segments: [
            { word: "His" },
            { word: "father," },
            { word: "Bak," },
            { word: "has" },
            { word: "a" },
            { word: "small" },
            { word: "factory." },
          ],
          translation: "Seu pai, Bak, tem uma pequena oficina.",
        },
        // Sentence 4
        {
          segments: [
            { word: "He" },
            { word: "makes" },
            { word: "gold" },
            { word: "tables" },
            { word: "and" },
            { word: "chairs." },
          ],
          translation: "Ele faz mesas e cadeiras de ouro.",
        },
        // Sentence 5
        {
          segments: [
            { word: "Hapu" },
            { word: "helps" },
            { word: "him." },
          ],
          translation: "Hapu o ajuda.",
        },
        // Sentence 6
        {
          segments: [
            { word: "He" },
            { word: "is" },
            { word: "a" },
            { word: "“fireboy”." },
          ],
          translation: "Ele é um “menino do fogo”.",
        },
        // Sentence 7
        {
          segments: [
            { word: "Every" },
            { word: "day" },
            { word: "he" },
            { word: "pushes" },
            { word: "a" },
            { word: "long" },
            { word: "handle" },
            { word: "up" },
            { word: "and" },
            { word: "down." },
          ],
          translation: "Todos os dias, ele empurra uma haste comprida para cima e para baixo.",
        },
        // Sentence 8
        {
          segments: [
            { word: "The" },
            { word: "work" },
            { word: "is" },
            { word: "hot" },
            { word: "and" },
            { word: "very" },
            { word: "hard." },
          ],
          translation: "O trabalho é quente e muito pesado.",
        },
        // Sentence 9
        {
          segments: [
            { word: "But" },
            { word: "what" },
            { word: "can" },
            { word: "he" },
            { word: "and" },
            { word: "his" },
            { word: "father" },
            { word: "do?" },
          ],
          translation: "Mas o que ele e o pai podem fazer?",
        },
        // Sentence 10
        {
          segments: [
            { word: "They" },
            { word: "are" },
            { word: "poor" },
            { word: "people." },
          ],
          translation: "Eles são pobres.",
        },
        // Sentence 11
        {
          segments: [
            { word: "They" },
            { word: "need" },
            { word: "to" },
            { word: "make" },
            { word: "money." },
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
      prose: `Every evening they sit beside the Nile. Bak talks to his son about the factory, tomorrow's work—everything. “One day we're going to be very rich,” he tells Hapu. “Are we?” The fireboy looks into his father's tired eyes. “Yes,” Bak smiles. “I don't know how and I don't know when, but we are.” Then he stands up. “Come on,” he says. “It's late. Let's go home.”`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-2", [
        // Sentence 1
        {
          segments: [
            { word: "Every" },
            { word: "evening" },
            { word: "they" },
            { word: "sit" },
            { word: "beside" },
            { word: "the" },
            { word: "Nile." },
          ],
          translation: "Todas as noites, eles se sentam à beira do Nilo.",
        },
        // Sentence 2
        {
          segments: [
            { word: "Bak" },
            { word: "talks" },
            { word: "to" },
            { word: "his" },
            { word: "son" },
            { word: "about" },
            { word: "the" },
            { word: "factory," },
            { word: "tomorrow’s" },
            { word: "work—everything." },
          ],
          translation: "Bak conversa com o filho sobre a oficina, o trabalho do dia seguinte — tudo.",
        },
        // Sentence 3
        {
          segments: [
            { word: "“One" },
            { word: "day" },
            { word: "we’re" },
            { word: "going" },
            { word: "to" },
            { word: "be" },
            { word: "very" },
            { word: "rich,”" },
            { word: "he" },
            { word: "tells" },
            { word: "Hapu." },
          ],
          translation: "“Um dia nós vamos ser muito ricos”, ele diz a Hapu.",
        },
        // Sentence 4
        {
          segments: [
            { word: "“Are" },
            { word: "we?”" },
          ],
          translation: "“Será?”",
        },
        // Sentence 5
        {
          segments: [
            { word: "The" },
            { word: "fireboy" },
            { word: "looks" },
            { word: "into" },
            { word: "his" },
            { word: "father’s" },
            { word: "tired" },
            { word: "eyes." },
          ],
          translation: "O menino do fogo olha nos olhos cansados do pai.",
        },
        // Sentence 6
        {
          segments: [
            { word: "“Yes,”" },
            { word: "Bak" },
            { word: "smiles." },
          ],
          translation: "“Sim”, sorri Bak.",
        },
        // Sentence 7
        {
          segments: [
            { word: "“I" },
            { word: "don’t" },
            { word: "know" },
            { word: "how" },
            { word: "and" },
            { word: "I" },
            { word: "don’t" },
            { word: "know" },
            { word: "when," },
            { word: "but" },
            { word: "we" },
            { word: "are.”" },
          ],
          translation: "“Não sei como nem quando, mas vamos.”",
        },
        // Sentence 8
        {
          segments: [
            { word: "Then" },
            { word: "he" },
            { word: "stands" },
            { word: "up." },
          ],
          translation: "Então ele se levanta.",
        },
        // Sentence 9
        {
          segments: [
            { word: "“Come" },
            { word: "on,”" },
            { word: "he" },
            { word: "says." },
          ],
          translation: "“Vamos”, ele diz.",
        },
        // Sentence 10
        {
          segments: [
            { word: "“It’s" },
            { word: "late." },
            { word: "Let’s" },
            { word: "go" },
            { word: "home.”" },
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
      prose: `Three days later Hapu and Bak are making a table. It is very hot in the room. Suddenly, Bak stops work. “What is it, Father?” Hapu asks. “Is something wrong?” “I don't know,” Bak answers. He closes his eyes. “It's my head. I can't...” And then he falls on the ground. “Father!” Hapu runs to Bak and puts one hand under his head. “Father—are you all right?”`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-3", [
        // Sentence 1
        {
          segments: [
            { word: "Three" },
            { word: "days" },
            { word: "later" },
            { word: "Hapu" },
            { word: "and" },
            { word: "Bak" },
            { word: "are" },
            { word: "making" },
            { word: "a" },
            { word: "table." },
          ],
          translation: "Três dias depois, Hapu e Bak estão fazendo uma mesa.",
        },
        // Sentence 2
        {
          segments: [
            { word: "It" },
            { word: "is" },
            { word: "very" },
            { word: "hot" },
            { word: "in" },
            { word: "the" },
            { word: "room." },
          ],
          translation: "Está muito calor na sala.",
        },
        // Sentence 3
        {
          segments: [
            { word: "Suddenly," },
            { word: "Bak" },
            { word: "stops" },
            { word: "work." },
          ],
          translation: "De repente, Bak para de trabalhar.",
        },
        // Sentence 4
        {
          segments: [
            { word: "“What" },
            { word: "is" },
            { word: "it," },
            { word: "Father?”" },
            { word: "Hapu" },
            { word: "asks." },
          ],
          translation: "“O que foi, pai?”, pergunta Hapu.",
        },
        // Sentence 5
        {
          segments: [
            { word: "“Is" },
            { word: "something" },
            { word: "wrong?”" },
          ],
          translation: "“Aconteceu alguma coisa?”",
        },
        // Sentence 6
        {
          segments: [
            { word: "“I" },
            { word: "don’t" },
            { word: "know,”" },
            { word: "Bak" },
            { word: "answers." },
          ],
          translation: "“Não sei”, responde Bak.",
        },
        // Sentence 7
        {
          segments: [
            { word: "He" },
            { word: "closes" },
            { word: "his" },
            { word: "eyes." },
          ],
          translation: "Ele fecha os olhos.",
        },
        // Sentence 8
        {
          segments: [
            { word: "“It’s" },
            { word: "my" },
            { word: "head." },
            { word: "I" },
            { word: "can’t...”" },
          ],
          translation: "“É a minha cabeça. Eu não consigo...”",
        },
        // Sentence 9
        {
          segments: [
            { word: "And" },
            { word: "then" },
            { word: "he" },
            { word: "falls" },
            { word: "on" },
            { word: "the" },
            { word: "ground." },
          ],
          translation: "E então ele cai no chão.",
        },
        // Sentence 10
        {
          segments: [
            { word: "“Father!”" },
          ],
          translation: "“Pai!”",
        },
        // Sentence 11
        {
          segments: [
            { word: "Hapu" },
            { word: "runs" },
            { word: "to" },
            { word: "Bak" },
            { word: "and" },
            { word: "puts" },
            { word: "one" },
            { word: "hand" },
            { word: "under" },
            { word: "his" },
            { word: "head." },
          ],
          translation: "Hapu corre até Bak e coloca uma mão por baixo da cabeça dele.",
        },
        // Sentence 12
        {
          segments: [
            { word: "“Father—are" },
            { word: "you" },
            { word: "all" },
            { word: "right?”" },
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
      prose: `The next day Bak stays in bed. “I'm sorry, Hapu,” he says. “I want to work but I can't. I'm ill.” Hapu is very sad. “Father works too hard,” he thinks. “That's why he's ill. We need more money—but what can I do?” Then he has an idea. “Of course!” he thinks. “I must make something for somebody very rich. Somebody like... the Queen!”`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-4", [
        // Sentence 1
        {
          segments: [
            { word: "The" },
            { word: "next" },
            { word: "day" },
            { word: "Bak" },
            { word: "stays" },
            { word: "in" },
            { word: "bed." },
          ],
          translation: "No dia seguinte, Bak fica na cama.",
        },
        // Sentence 2
        {
          segments: [
            { word: "“I’m" },
            { word: "sorry," },
            { word: "Hapu,”" },
            { word: "he" },
            { word: "says." },
          ],
          translation: "“Desculpe, Hapu”, ele diz.",
        },
        // Sentence 3
        {
          segments: [
            { word: "“I" },
            { word: "want" },
            { word: "to" },
            { word: "work" },
            { word: "but" },
            { word: "I" },
            { word: "can’t." },
            { word: "I’m" },
            { word: "ill.”" },
          ],
          translation: "“Eu quero trabalhar, mas não consigo. Estou doente.”",
        },
        // Sentence 4
        {
          segments: [
            { word: "Hapu" },
            { word: "is" },
            { word: "very" },
            { word: "sad." },
          ],
          translation: "Hapu fica muito triste.",
        },
        // Sentence 5
        {
          segments: [
            { word: "“Father" },
            { word: "works" },
            { word: "too" },
            { word: "hard,”" },
            { word: "he" },
            { word: "thinks." },
          ],
          translation: "“O pai trabalha demais”, ele pensa.",
        },
        // Sentence 6
        {
          segments: [
            { word: "“That’s" },
            { word: "why" },
            { word: "he’s" },
            { word: "ill." },
            { word: "We" },
            { word: "need" },
            { word: "more" },
            { word: "money—but" },
            { word: "what" },
            { word: "can" },
            { word: "I" },
            { word: "do?”" },
          ],
          translation: "“É por isso que ele adoeceu. Precisamos de mais dinheiro — mas o que eu posso fazer?”",
        },
        // Sentence 7
        {
          segments: [
            { word: "Then" },
            { word: "he" },
            { word: "has" },
            { word: "an" },
            { word: "idea." },
          ],
          translation: "Então ele tem uma ideia.",
        },
        // Sentence 8
        {
          segments: [
            { word: "“Of" },
            { word: "course!”" },
            { word: "he" },
            { word: "thinks." },
          ],
          translation: "“Claro!”, ele pensa.",
        },
        // Sentence 9
        {
          segments: [
            { word: "“I" },
            { word: "must" },
            { word: "make" },
            { word: "something" },
            { word: "for" },
            { word: "somebody" },
            { word: "very" },
            { word: "rich." },
            { word: "Somebody" },
            { word: "like..." },
            { word: "the" },
            { word: "Queen!”" },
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
      prose: `Bak is ill for two weeks. In that time, Hapu makes a lot of tables and chairs. But not only tables and chairs. He makes a gold necklace, too. “There!” he thinks late one night. “It's ready.” He smiles. The necklace is very beautiful. “Queen Cleopatra is going to like this,” Hapu thinks. “She's going to pay a lot of money for it, too. I know she is.”`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-5", [
        // Sentence 1
        {
          segments: [
            { word: "Bak" },
            { word: "is" },
            { word: "ill" },
            { word: "for" },
            { word: "two" },
            { word: "weeks." },
          ],
          translation: "Bak fica doente por duas semanas.",
        },
        // Sentence 2
        {
          segments: [
            { word: "In" },
            { word: "that" },
            { word: "time," },
            { word: "Hapu" },
            { word: "makes" },
            { word: "a" },
            { word: "lot" },
            { word: "of" },
            { word: "tables" },
            { word: "and" },
            { word: "chairs." },
          ],
          translation: "Nesse período, Hapu faz muitas mesas e cadeiras.",
        },
        // Sentence 3
        {
          segments: [
            { word: "But" },
            { word: "not" },
            { word: "only" },
            { word: "tables" },
            { word: "and" },
            { word: "chairs." },
          ],
          translation: "Mas não só mesas e cadeiras.",
        },
        // Sentence 4
        {
          segments: [
            { word: "He" },
            { word: "makes" },
            { word: "a" },
            { word: "gold" },
            { word: "necklace," },
            { word: "too." },
          ],
          translation: "Ele também faz um colar de ouro.",
        },
        // Sentence 5
        {
          segments: [
            { word: "“There!”" },
            { word: "he" },
            { word: "thinks" },
            { word: "late" },
            { word: "one" },
            { word: "night." },
          ],
          translation: "“Pronto!”, ele pensa numa noite, já tarde.",
        },
        // Sentence 6
        {
          segments: [
            { word: "“It’s" },
            { word: "ready.”" },
          ],
          translation: "“Está pronto.”",
        },
        // Sentence 7
        {
          segments: [
            { word: "He" },
            { word: "smiles." },
          ],
          translation: "Ele sorri.",
        },
        // Sentence 8
        {
          segments: [
            { word: "The" },
            { word: "necklace" },
            { word: "is" },
            { word: "very" },
            { word: "beautiful." },
          ],
          translation: "O colar é muito bonito.",
        },
        // Sentence 9
        {
          segments: [
            { word: "“Queen" },
            { word: "Cleopatra" },
            { word: "is" },
            { word: "going" },
            { word: "to" },
            { word: "like" },
            { word: "this,”" },
            { word: "Hapu" },
            { word: "thinks." },
          ],
          translation: "“A rainha Cleópatra vai gostar disso”, pensa Hapu.",
        },
        // Sentence 10
        {
          segments: [
            { word: "“She’s" },
            { word: "going" },
            { word: "to" },
            { word: "pay" },
            { word: "a" },
            { word: "lot" },
            { word: "of" },
            { word: "money" },
            { word: "for" },
            { word: "it," },
            { word: "too." },
            { word: "I" },
            { word: "know" },
            { word: "she" },
            { word: "is.”" },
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
      prose: `The next morning he goes to Cleopatra's palace. The necklace is in a bag under his shirt. “What do you want?” asks a palace guard. There are two guards. Each one has a sword. “I want to see the Queen,” Hapu answers. Both guards laugh. “Go home, boy,” says one of them. “Queen Cleopatra doesn't see people like you.”`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-6", [
        // Sentence 1
        {
          segments: [
            { word: "The" },
            { word: "next" },
            { word: "morning" },
            { word: "he" },
            { word: "goes" },
            { word: "to" },
            { word: "Cleopatra’s" },
            { word: "palace." },
          ],
          translation: "Na manhã seguinte, ele vai ao palácio de Cleópatra.",
        },
        // Sentence 2
        {
          segments: [
            { word: "The" },
            { word: "necklace" },
            { word: "is" },
            { word: "in" },
            { word: "a" },
            { word: "bag" },
            { word: "under" },
            { word: "his" },
            { word: "shirt." },
          ],
          translation: "O colar está numa bolsa por baixo da camisa.",
        },
        // Sentence 3
        {
          segments: [
            { word: "“What" },
            { word: "do" },
            { word: "you" },
            { word: "want?”" },
            { word: "asks" },
            { word: "a" },
            { word: "palace" },
            { word: "guard." },
          ],
          translation: "“O que você quer?”, pergunta um guarda do palácio.",
        },
        // Sentence 4
        {
          segments: [
            { word: "There" },
            { word: "are" },
            { word: "two" },
            { word: "guards." },
          ],
          translation: "Há dois guardas.",
        },
        // Sentence 5
        {
          segments: [
            { word: "Each" },
            { word: "one" },
            { word: "has" },
            { word: "a" },
            { word: "sword." },
          ],
          translation: "Cada um tem uma espada.",
        },
        // Sentence 6
        {
          segments: [
            { word: "“I" },
            { word: "want" },
            { word: "to" },
            { word: "see" },
            { word: "the" },
            { word: "Queen,”" },
            { word: "Hapu" },
            { word: "answers." },
          ],
          translation: "“Quero ver a rainha”, responde Hapu.",
        },
        // Sentence 7
        {
          segments: [
            { word: "Both" },
            { word: "guards" },
            { word: "laugh." },
          ],
          translation: "Os dois guardas riem.",
        },
        // Sentence 8
        {
          segments: [
            { word: "“Go" },
            { word: "home," },
            { word: "boy,”" },
            { word: "says" },
            { word: "one" },
            { word: "of" },
            { word: "them." },
          ],
          translation: "“Vá para casa, menino”, diz um deles.",
        },
        // Sentence 9
        {
          segments: [
            { word: "“Queen" },
            { word: "Cleopatra" },
            { word: "doesn’t" },
            { word: "see" },
            { word: "people" },
            { word: "like" },
            { word: "you.”" },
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
      prose: `Hapu is very unhappy. “What do I do now?” he thinks. He leaves the palace and begins to walk home. But ten minutes later he passes two men in the market. “Cleopatra's women are coming here tomorrow morning,” says one. “They're arriving very early. They want to buy lots of new clothes for her.” “That's very good news,” Hapu thinks.`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-7", [
        // Sentence 1
        {
          segments: [
            { word: "Hapu" },
            { word: "is" },
            { word: "very" },
            { word: "unhappy." },
          ],
          translation: "Hapu fica muito infeliz.",
        },
        // Sentence 2
        {
          segments: [
            { word: "“What" },
            { word: "do" },
            { word: "I" },
            { word: "do" },
            { word: "now?”" },
            { word: "he" },
            { word: "thinks." },
          ],
          translation: "“E agora, o que eu faço?”, ele pensa.",
        },
        // Sentence 3
        {
          segments: [
            { word: "He" },
            { word: "leaves" },
            { word: "the" },
            { word: "palace" },
            { word: "and" },
            { word: "begins" },
            { word: "to" },
            { word: "walk" },
            { word: "home." },
          ],
          translation: "Ele sai do palácio e começa a voltar para casa.",
        },
        // Sentence 4
        {
          segments: [
            { word: "But" },
            { word: "ten" },
            { word: "minutes" },
            { word: "later" },
            { word: "he" },
            { word: "passes" },
            { word: "two" },
            { word: "men" },
            { word: "in" },
            { word: "the" },
            { word: "market." },
          ],
          translation: "Mas, dez minutos depois, ele passa por dois homens no mercado.",
        },
        // Sentence 5
        {
          segments: [
            { word: "“Cleopatra’s" },
            { word: "women" },
            { word: "are" },
            { word: "coming" },
            { word: "here" },
            { word: "tomorrow" },
            { word: "morning,”" },
            { word: "says" },
            { word: "one." },
          ],
          translation: "“As mulheres de Cleópatra vêm aqui amanhã de manhã”, diz um deles.",
        },
        // Sentence 6
        {
          segments: [
            { word: "“They’re" },
            { word: "arriving" },
            { word: "very" },
            { word: "early." },
            { word: "They" },
            { word: "want" },
            { word: "to" },
            { word: "buy" },
            { word: "lots" },
            { word: "of" },
            { word: "new" },
            { word: "clothes" },
            { word: "for" },
            { word: "her.”" },
          ],
          translation: "“Elas vão chegar bem cedo. Querem comprar muitas roupas novas para ela.”",
        },
        // Sentence 7
        {
          segments: [
            { word: "“That’s" },
            { word: "very" },
            { word: "good" },
            { word: "news,”" },
            { word: "Hapu" },
            { word: "thinks." },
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
      prose: `The next day the fireboy gets up very early. He makes a cup of sweet tea for Bak. Then he goes to the market. “I can give the necklace to Cleopatra's women,” he thinks. “They can give it to the Queen for me.” He waits and waits. For a long time, nothing happens. Then the music starts to play. A moment later Hapu sees a long line of people. They are coming from the palace.`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-8", [
        // Sentence 1
        {
          segments: [
            { word: "The" },
            { word: "next" },
            { word: "day" },
            { word: "the" },
            { word: "fireboy" },
            { word: "gets" },
            { word: "up" },
            { word: "very" },
            { word: "early." },
          ],
          translation: "No dia seguinte, o menino do fogo acorda bem cedo.",
        },
        // Sentence 2
        {
          segments: [
            { word: "He" },
            { word: "makes" },
            { word: "a" },
            { word: "cup" },
            { word: "of" },
            { word: "sweet" },
            { word: "tea" },
            { word: "for" },
            { word: "Bak." },
          ],
          translation: "Ele prepara uma xícara de chá adoçado para Bak.",
        },
        // Sentence 3
        {
          segments: [
            { word: "Then" },
            { word: "he" },
            { word: "goes" },
            { word: "to" },
            { word: "the" },
            { word: "market." },
          ],
          translation: "Depois, vai para o mercado.",
        },
        // Sentence 4
        {
          segments: [
            { word: "“I" },
            { word: "can" },
            { word: "give" },
            { word: "the" },
            { word: "necklace" },
            { word: "to" },
            { word: "Cleopatra’s" },
            { word: "women,”" },
            { word: "he" },
            { word: "thinks." },
          ],
          translation: "“Posso dar o colar às mulheres de Cleópatra”, ele pensa.",
        },
        // Sentence 5
        {
          segments: [
            { word: "“They" },
            { word: "can" },
            { word: "give" },
            { word: "it" },
            { word: "to" },
            { word: "the" },
            { word: "Queen" },
            { word: "for" },
            { word: "me.”" },
          ],
          translation: "“Elas podem entregá-lo à rainha para mim.”",
        },
        // Sentence 6
        {
          segments: [
            { word: "He" },
            { word: "waits" },
            { word: "and" },
            { word: "waits." },
          ],
          translation: "Ele espera e espera.",
        },
        // Sentence 7
        {
          segments: [
            { word: "For" },
            { word: "a" },
            { word: "long" },
            { word: "time," },
            { word: "nothing" },
            { word: "happens." },
          ],
          translation: "Por muito tempo, nada acontece.",
        },
        // Sentence 8
        {
          segments: [
            { word: "Then" },
            { word: "the" },
            { word: "music" },
            { word: "starts" },
            { word: "to" },
            { word: "play." },
          ],
          translation: "Então a música começa a tocar.",
        },
        // Sentence 9
        {
          segments: [
            { word: "A" },
            { word: "moment" },
            { word: "later" },
            { word: "Hapu" },
            { word: "sees" },
            { word: "a" },
            { word: "long" },
            { word: "line" },
            { word: "of" },
            { word: "people." },
          ],
          translation: "Um instante depois, Hapu vê uma longa fila de pessoas.",
        },
        // Sentence 10
        {
          segments: [
            { word: "They" },
            { word: "are" },
            { word: "coming" },
            { word: "from" },
            { word: "the" },
            { word: "palace." },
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
      prose: `Four men are carrying a very beautiful chair. A woman is sitting in it. Hapu puts one hand across his eyes. “It's the Queen!” he thinks. “She's coming, too!” A minute later Cleopatra arrives. Suddenly, everyone is very quiet. Then Hapu thinks, “This is the moment.” He runs in front of Cleopatra's chair. “Stop!” he says. “Please, stop!”`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-9", [
        // Sentence 1
        {
          segments: [
            { word: "Four" },
            { word: "men" },
            { word: "are" },
            { word: "carrying" },
            { word: "a" },
            { word: "very" },
            { word: "beautiful" },
            { word: "chair." },
          ],
          translation: "Quatro homens carregam uma cadeira muito bonita.",
        },
        // Sentence 2
        {
          segments: [
            { word: "A" },
            { word: "woman" },
            { word: "is" },
            { word: "sitting" },
            { word: "in" },
            { word: "it." },
          ],
          translation: "Uma mulher está sentada nela.",
        },
        // Sentence 3
        {
          segments: [
            { word: "Hapu" },
            { word: "puts" },
            { word: "one" },
            { word: "hand" },
            { word: "across" },
            { word: "his" },
            { word: "eyes." },
          ],
          translation: "Hapu põe uma mão sobre os olhos.",
        },
        // Sentence 4
        {
          segments: [
            { word: "“It’s" },
            { word: "the" },
            { word: "Queen!”" },
            { word: "he" },
            { word: "thinks." },
          ],
          translation: "“É a rainha!”, ele pensa.",
        },
        // Sentence 5
        {
          segments: [
            { word: "“She’s" },
            { word: "coming," },
            { word: "too!”" },
          ],
          translation: "“Ela também está vindo!”",
        },
        // Sentence 6
        {
          segments: [
            { word: "A" },
            { word: "minute" },
            { word: "later" },
            { word: "Cleopatra" },
            { word: "arrives." },
          ],
          translation: "Um minuto depois, Cleópatra chega.",
        },
        // Sentence 7
        {
          segments: [
            { word: "Suddenly," },
            { word: "everyone" },
            { word: "is" },
            { word: "very" },
            { word: "quiet." },
          ],
          translation: "De repente, todos ficam em silêncio.",
        },
        // Sentence 8
        {
          segments: [
            { word: "Then" },
            { word: "Hapu" },
            { word: "thinks," },
            { word: "“This" },
            { word: "is" },
            { word: "the" },
            { word: "moment.”" },
          ],
          translation: "Então Hapu pensa: “Este é o momento.”",
        },
        // Sentence 9
        {
          segments: [
            { word: "He" },
            { word: "runs" },
            { word: "in" },
            { word: "front" },
            { word: "of" },
            { word: "Cleopatra’s" },
            { word: "chair." },
          ],
          translation: "Ele corre para a frente da cadeira de Cleópatra.",
        },
        // Sentence 10
        {
          segments: [
            { word: "“Stop!”" },
            { word: "he" },
            { word: "says." },
          ],
          translation: "“Parem!”, ele diz.",
        },
        // Sentence 11
        {
          segments: [
            { word: "“Please," },
            { word: "stop!”" },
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
      prose: `The Queen looks at him. “What do you want?” she asks. Hapu gives her the necklace. “Is this really your work?” asks Cleopatra. “Yes, it is,” Hapu answers. “Guards!” says Cleopatra. “Give this boy some money.” She holds the necklace in her hands. “This is beautiful,” she says. Then she leaves.`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-10", [
        // Sentence 1
        {
          segments: [
            { word: "The" },
            { word: "Queen" },
            { word: "looks" },
            { word: "at" },
            { word: "him." },
          ],
          translation: "A rainha olha para ele.",
        },
        // Sentence 2
        {
          segments: [
            { word: "“What" },
            { word: "do" },
            { word: "you" },
            { word: "want?”" },
            { word: "she" },
            { word: "asks." },
          ],
          translation: "“O que você quer?”, pergunta ela.",
        },
        // Sentence 3
        {
          segments: [
            { word: "Hapu" },
            { word: "gives" },
            { word: "her" },
            { word: "the" },
            { word: "necklace." },
          ],
          translation: "Hapu entrega o colar a ela.",
        },
        // Sentence 4
        {
          segments: [
            { word: "“Is" },
            { word: "this" },
            { word: "really" },
            { word: "your" },
            { word: "work?”" },
            { word: "asks" },
            { word: "Cleopatra." },
          ],
          translation: "“Este trabalho é mesmo seu?”, pergunta Cleópatra.",
        },
        // Sentence 5
        {
          segments: [
            { word: "“Yes," },
            { word: "it" },
            { word: "is,”" },
            { word: "Hapu" },
            { word: "answers." },
          ],
          translation: "“Sim, é”, responde Hapu.",
        },
        // Sentence 6
        {
          segments: [
            { word: "“Guards!”" },
            { word: "says" },
            { word: "Cleopatra." },
          ],
          translation: "“Guardas!”, diz Cleópatra.",
        },
        // Sentence 7
        {
          segments: [
            { word: "“Give" },
            { word: "this" },
            { word: "boy" },
            { word: "some" },
            { word: "money.”" },
          ],
          translation: "“Deem algum dinheiro a este menino.”",
        },
        // Sentence 8
        {
          segments: [
            { word: "She" },
            { word: "holds" },
            { word: "the" },
            { word: "necklace" },
            { word: "in" },
            { word: "her" },
            { word: "hands." },
          ],
          translation: "Ela segura o colar nas mãos.",
        },
        // Sentence 9
        {
          segments: [
            { word: "“This" },
            { word: "is" },
            { word: "beautiful,”" },
            { word: "she" },
            { word: "says." },
          ],
          translation: "“Isto é lindo”, ela diz.",
        },
        // Sentence 10
        {
          segments: [
            { word: "Then" },
            { word: "she" },
            { word: "leaves." },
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
      prose: `Hapu runs home. He is very, very happy. Bak is in bed. “Look!” Hapu says. He shows the money from Cleopatra's necklace to his father. “But how...?” Bak closes his eyes, then opens them again. “I don't understand,” he says. Hapu smiles. He sits down and tells his father everything. At the end of the story, Bak says, “You're a good son, Hapu. Thank you.”`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-11", [
        // Sentence 1
        {
          segments: [
            { word: "Hapu" },
            { word: "runs" },
            { word: "home." },
          ],
          translation: "Hapu corre para casa.",
        },
        // Sentence 2
        {
          segments: [
            { word: "He" },
            { word: "is" },
            { word: "very," },
            { word: "very" },
            { word: "happy." },
          ],
          translation: "Ele está muito, muito feliz.",
        },
        // Sentence 3
        {
          segments: [
            { word: "Bak" },
            { word: "is" },
            { word: "in" },
            { word: "bed." },
          ],
          translation: "Bak está na cama.",
        },
        // Sentence 4
        {
          segments: [
            { word: "“Look!”" },
            { word: "Hapu" },
            { word: "says." },
          ],
          translation: "“Olha!”, diz Hapu.",
        },
        // Sentence 5
        {
          segments: [
            { word: "He" },
            { word: "shows" },
            { word: "the" },
            { word: "money" },
            { word: "from" },
            { word: "Cleopatra’s" },
            { word: "necklace" },
            { word: "to" },
            { word: "his" },
            { word: "father." },
          ],
          translation: "Ele mostra ao pai o dinheiro do colar de Cleópatra.",
        },
        // Sentence 6
        {
          segments: [
            { word: "“But" },
            { word: "how...?”" },
          ],
          translation: "“Mas como...?”",
        },
        // Sentence 7
        {
          segments: [
            { word: "Bak" },
            { word: "closes" },
            { word: "his" },
            { word: "eyes," },
            { word: "then" },
            { word: "opens" },
            { word: "them" },
            { word: "again." },
          ],
          translation: "Bak fecha os olhos e depois os abre de novo.",
        },
        // Sentence 8
        {
          segments: [
            { word: "“I" },
            { word: "don’t" },
            { word: "understand,”" },
            { word: "he" },
            { word: "says." },
          ],
          translation: "“Não estou entendendo”, ele diz.",
        },
        // Sentence 9
        {
          segments: [
            { word: "Hapu" },
            { word: "smiles." },
          ],
          translation: "Hapu sorri.",
        },
        // Sentence 10
        {
          segments: [
            { word: "He" },
            { word: "sits" },
            { word: "down" },
            { word: "and" },
            { word: "tells" },
            { word: "his" },
            { word: "father" },
            { word: "everything." },
          ],
          translation: "Ele se senta e conta tudo ao pai.",
        },
        // Sentence 11
        {
          segments: [
            { word: "At" },
            { word: "the" },
            { word: "end" },
            { word: "of" },
            { word: "the" },
            { word: "story," },
            { word: "Bak" },
            { word: "says," },
            { word: "“You’re" },
            { word: "a" },
            { word: "good" },
            { word: "son," },
            { word: "Hapu." },
            { word: "Thank" },
            { word: "you.”" },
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
      prose: `That night Hapu looks up at the stars. “Now I can pay for a doctor to visit Father,” he thinks. “Then, after Father is strong again...” But at that moment he stops. One of Cleopatra's guards is standing in front of him. He has a big sword. “Are you Hapu, son of Bak?” he asks. Hapu looks at him. “Yes. Yes, I am,” he answers.`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-12", [
        // Sentence 1
        {
          segments: [
            { word: "That" },
            { word: "night" },
            { word: "Hapu" },
            { word: "looks" },
            { word: "up" },
            { word: "at" },
            { word: "the" },
            { word: "stars." },
          ],
          translation: "Naquela noite, Hapu olha para as estrelas.",
        },
        // Sentence 2
        {
          segments: [
            { word: "“Now" },
            { word: "I" },
            { word: "can" },
            { word: "pay" },
            { word: "for" },
            { word: "a" },
            { word: "doctor" },
            { word: "to" },
            { word: "visit" },
            { word: "Father,”" },
            { word: "he" },
            { word: "thinks." },
          ],
          translation: "“Agora posso pagar um médico para atender o meu pai”, ele pensa.",
        },
        // Sentence 3
        {
          segments: [
            { word: "“Then," },
            { word: "after" },
            { word: "Father" },
            { word: "is" },
            { word: "strong" },
            { word: "again...”" },
          ],
          translation: "“Depois, quando o meu pai estiver forte de novo...”",
        },
        // Sentence 4
        {
          segments: [
            { word: "But" },
            { word: "at" },
            { word: "that" },
            { word: "moment" },
            { word: "he" },
            { word: "stops." },
          ],
          translation: "Mas, naquele instante, ele para.",
        },
        // Sentence 5
        {
          segments: [
            { word: "One" },
            { word: "of" },
            { word: "Cleopatra’s" },
            { word: "guards" },
            { word: "is" },
            { word: "standing" },
            { word: "in" },
            { word: "front" },
            { word: "of" },
            { word: "him." },
          ],
          translation: "Um dos guardas de Cleópatra está parado diante dele.",
        },
        // Sentence 6
        {
          segments: [
            { word: "He" },
            { word: "has" },
            { word: "a" },
            { word: "big" },
            { word: "sword." },
          ],
          translation: "Ele tem uma espada grande.",
        },
        // Sentence 7
        {
          segments: [
            { word: "“Are" },
            { word: "you" },
            { word: "Hapu," },
            { word: "son" },
            { word: "of" },
            { word: "Bak?”" },
            { word: "he" },
            { word: "asks." },
          ],
          translation: "“Você é Hapu, filho de Bak?”, pergunta ele.",
        },
        // Sentence 8
        {
          segments: [
            { word: "Hapu" },
            { word: "looks" },
            { word: "at" },
            { word: "him." },
          ],
          translation: "Hapu olha para ele.",
        },
        // Sentence 9
        {
          segments: [
            { word: "“Yes." },
            { word: "Yes," },
            { word: "I" },
            { word: "am,”" },
            { word: "he" },
            { word: "answers." },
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
      prose: `“Come with me,” says the guard. “Queen Cleopatra likes your work. She wants to give you a job at the palace.” “But I have a job,” Hapu says. “I work with my father. I can't leave him. You don't underst...” “No, you don't understand,” the guard says. “When the Queen gives you a job, you take it.” He puts one hand on his sword. “Now go and say goodbye to your father.”`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-13", [
        // Sentence 1
        {
          segments: [
            { word: "“Come" },
            { word: "with" },
            { word: "me,”" },
            { word: "says" },
            { word: "the" },
            { word: "guard." },
          ],
          translation: "“Venha comigo”, diz o guarda.",
        },
        // Sentence 2
        {
          segments: [
            { word: "“Queen" },
            { word: "Cleopatra" },
            { word: "likes" },
            { word: "your" },
            { word: "work." },
            { word: "She" },
            { word: "wants" },
            { word: "to" },
            { word: "give" },
            { word: "you" },
            { word: "a" },
            { word: "job" },
            { word: "at" },
            { word: "the" },
            { word: "palace.”" },
          ],
          translation: "“A rainha Cleópatra gostou do seu trabalho. Ela quer lhe dar um emprego no palácio.”",
        },
        // Sentence 3
        {
          segments: [
            { word: "“But" },
            { word: "I" },
            { word: "have" },
            { word: "a" },
            { word: "job,”" },
            { word: "Hapu" },
            { word: "says." },
          ],
          translation: "“Mas eu já tenho um trabalho”, diz Hapu.",
        },
        // Sentence 4
        {
          segments: [
            { word: "“I" },
            { word: "work" },
            { word: "with" },
            { word: "my" },
            { word: "father." },
            { word: "I" },
            { word: "can’t" },
            { word: "leave" },
            { word: "him." },
            { word: "You" },
            { word: "don’t" },
            { word: "underst...”" },
          ],
          translation: "“Eu trabalho com o meu pai. Não posso deixá-lo. Você não entende...”",
        },
        // Sentence 5
        {
          segments: [
            { word: "“No," },
            { word: "you" },
            { word: "don’t" },
            { word: "understand,”" },
            { word: "the" },
            { word: "guard" },
            { word: "says." },
          ],
          translation: "“Não, você é que não entende”, diz o guarda.",
        },
        // Sentence 6
        {
          segments: [
            { word: "“When" },
            { word: "the" },
            { word: "Queen" },
            { word: "gives" },
            { word: "you" },
            { word: "a" },
            { word: "job," },
            { word: "you" },
            { word: "take" },
            { word: "it.”" },
          ],
          translation: "“Quando a rainha oferece um trabalho, você aceita.”",
        },
        // Sentence 7
        {
          segments: [
            { word: "He" },
            { word: "puts" },
            { word: "one" },
            { word: "hand" },
            { word: "on" },
            { word: "his" },
            { word: "sword." },
          ],
          translation: "Ele coloca uma mão na espada.",
        },
        // Sentence 8
        {
          segments: [
            { word: "“Now" },
            { word: "go" },
            { word: "and" },
            { word: "say" },
            { word: "goodbye" },
            { word: "to" },
            { word: "your" },
            { word: "father.”" },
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
      prose: `At the palace, Cleopatra talks to Hapu. She is wearing his necklace. “I want you to live here and make lots of beautiful things for me,” she says. “Thank you, Queen of the Nile,” Hapu says. “But...” “But?” The Queen looks at Hapu. “But... I can't live here. You see, my father is very ill and...” Hapu tells the Queen everything.`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-14", [
        // Sentence 1
        {
          segments: [
            { word: "At" },
            { word: "the" },
            { word: "palace," },
            { word: "Cleopatra" },
            { word: "talks" },
            { word: "to" },
            { word: "Hapu." },
          ],
          translation: "No palácio, Cleópatra conversa com Hapu.",
        },
        // Sentence 2
        {
          segments: [
            { word: "She" },
            { word: "is" },
            { word: "wearing" },
            { word: "his" },
            { word: "necklace." },
          ],
          translation: "Ela está usando o colar dele.",
        },
        // Sentence 3
        {
          segments: [
            { word: "“I" },
            { word: "want" },
            { word: "you" },
            { word: "to" },
            { word: "live" },
            { word: "here" },
            { word: "and" },
            { word: "make" },
            { word: "lots" },
            { word: "of" },
            { word: "beautiful" },
            { word: "things" },
            { word: "for" },
            { word: "me,”" },
            { word: "she" },
            { word: "says." },
          ],
          translation: "“Quero que você more aqui e faça muitas coisas bonitas para mim”, ela diz.",
        },
        // Sentence 4
        {
          segments: [
            { word: "“Thank" },
            { word: "you," },
            { word: "Queen" },
            { word: "of" },
            { word: "the" },
            { word: "Nile,”" },
            { word: "Hapu" },
            { word: "says." },
          ],
          translation: "“Obrigado, rainha do Nilo”, diz Hapu.",
        },
        // Sentence 5
        {
          segments: [
            { word: "“But...”" },
          ],
          translation: "“Mas...”",
        },
        // Sentence 6
        {
          segments: [
            { word: "“But?”" },
          ],
          translation: "“Mas...?”",
        },
        // Sentence 7
        {
          segments: [
            { word: "The" },
            { word: "Queen" },
            { word: "looks" },
            { word: "at" },
            { word: "Hapu." },
          ],
          translation: "A rainha olha para Hapu.",
        },
        // Sentence 8
        {
          segments: [
            { word: "“But..." },
            { word: "I" },
            { word: "can’t" },
            { word: "live" },
            { word: "here." },
            { word: "You" },
            { word: "see," },
            { word: "my" },
            { word: "father" },
            { word: "is" },
            { word: "very" },
            { word: "ill" },
            { word: "and...”" },
          ],
          translation: "“Mas... eu não posso morar aqui. É que o meu pai está muito doente e...”",
        },
        // Sentence 9
        {
          segments: [
            { word: "Hapu" },
            { word: "tells" },
            { word: "the" },
            { word: "Queen" },
            { word: "everything." },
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
      prose: `At the end of Hapu's story, Cleopatra looks at him. “All right,” she says. “You can go home to your father. But...” “But?” asks Hapu. “But from today, the two of you work only for me. Do you understand?” “Oh, yes!” Hapu smiles. He is very happy. Now he and his father can make lots of beautiful things and be rich. “Yes, I understand.”`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-15", [
        // Sentence 1
        {
          segments: [
            { word: "At" },
            { word: "the" },
            { word: "end" },
            { word: "of" },
            { word: "Hapu’s" },
            { word: "story," },
            { word: "Cleopatra" },
            { word: "looks" },
            { word: "at" },
            { word: "him." },
          ],
          translation: "No fim da história de Hapu, Cleópatra olha para ele.",
        },
        // Sentence 2
        {
          segments: [
            { word: "“All" },
            { word: "right,”" },
            { word: "she" },
            { word: "says." },
          ],
          translation: "“Está bem”, ela diz.",
        },
        // Sentence 3
        {
          segments: [
            { word: "“You" },
            { word: "can" },
            { word: "go" },
            { word: "home" },
            { word: "to" },
            { word: "your" },
            { word: "father." },
            { word: "But...”" },
          ],
          translation: "“Você pode voltar para casa, para o seu pai. Mas...”",
        },
        // Sentence 4
        {
          segments: [
            { word: "“But?”" },
            { word: "asks" },
            { word: "Hapu." },
          ],
          translation: "“Mas...?”, pergunta Hapu.",
        },
        // Sentence 5
        {
          segments: [
            { word: "“But" },
            { word: "from" },
            { word: "today," },
            { word: "the" },
            { word: "two" },
            { word: "of" },
            { word: "you" },
            { word: "work" },
            { word: "only" },
            { word: "for" },
            { word: "me." },
            { word: "Do" },
            { word: "you" },
            { word: "understand?”" },
          ],
          translation: "“Mas, a partir de hoje, vocês dois trabalham só para mim. Entendeu?”",
        },
        // Sentence 6
        {
          segments: [
            { word: "“Oh," },
            { word: "yes!”" },
          ],
          translation: "“Ah, sim!”",
        },
        // Sentence 7
        {
          segments: [
            { word: "Hapu" },
            { word: "smiles." },
          ],
          translation: "Hapu sorri.",
        },
        // Sentence 8
        {
          segments: [
            { word: "He" },
            { word: "is" },
            { word: "very" },
            { word: "happy." },
          ],
          translation: "Ele está muito feliz.",
        },
        // Sentence 9
        {
          segments: [
            { word: "Now" },
            { word: "he" },
            { word: "and" },
            { word: "his" },
            { word: "father" },
            { word: "can" },
            { word: "make" },
            { word: "lots" },
            { word: "of" },
            { word: "beautiful" },
            { word: "things" },
            { word: "and" },
            { word: "be" },
            { word: "rich." },
          ],
          translation: "Agora ele e o pai podem fazer muitas coisas bonitas e ficar ricos.",
        },
        // Sentence 10
        {
          segments: [
            { word: "“Yes," },
            { word: "I" },
            { word: "understand.”" },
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
