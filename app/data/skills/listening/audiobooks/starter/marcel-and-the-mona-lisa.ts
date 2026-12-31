import { createSentenceTracks } from "../sentence-tracks";
import type { AudiobookSection } from "./a-new-zealand-adventure";

const imageBase =
  "/media/images/skills/listening/audiobooks/starter/marcel-and-the-mona-lisa";
const localBase =
  "local-media/images/skills/listening/audiobooks/starter/marcel-and-the-mona-lisa";

const audioBase =
  "/media/audio/skills/listening/audiobooks/starter/marcel-and-the-mona-lisa";
const sentenceTracks = createSentenceTracks(audioBase);

export const marcelAndTheMonaLisa = {
  slug: "marcel-and-the-mona-lisa",
  title: "Marcel and the Mona Lisa",
  audio: "",
  sections: [
    {
      id: "summary",
      title: "Summary",
      // LISTEN
      localMedia: `${localBase}/cover.avif`,
      r2: `${imageBase}/cover.avif`,
      imageAlt: "Cover of Marcel and the Mona Lisa.",
      mediaPosition: "left",
      prose: "Marcel is a French mouse, and a detective. One evening, at the Louvre museum, he sees a man steal a famous painting — the Mona Lisa. Marcel follows the thief to Venice and risks his life to get the painting back again.",
    },
    {
      id: "page-1",
      title: "Page 1",
      // LISTEN
      localMedia: `${localBase}/page-1.avif`,
      r2: `${imageBase}/page-1.avif`,
      imageAlt: "Marcel arriving at the Louvre with flowers.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-1", [
        // Sentence 1
        {
          segments: [
            { text: "Marcel" },
            { text: "is" },
            { text: "a" },
            { text: "French" },
            { text: "mouse," },
            { text: "and" },
            { text: "a" },
            { text: "detective." },
          ],
          translation: "Marcel é um rato francês e detetive.",
        },
        // Sentence 2
        {
          segments: [
            { text: "He" },
            { text: "has" },
            { text: "lots" },
            { text: "of" },
            { text: "friends" },
            { text: "in" },
            { text: "Paris." },
          ],
          translation: "Ele tem muitos amigos em Paris.",
        },
        // Sentence 3
        {
          segments: [
            { text: "One" },
            { text: "of" },
            { text: "them" },
            { text: "is" },
            { text: "Céline." },
          ],
          translation: "Uma delas é Céline.",
        },
        // Sentence 4
        {
          segments: [
            { text: "She" },
            { text: "paints" },
            { text: "pictures" },
            { text: "and" },
            { text: "is" },
            { text: "very" },
            { text: "beautiful." },
          ],
          translation: "Ela pinta quadros e é muito bonita.",
        },
        // Sentence 5
        {
          segments: [
            { text: "Céline’s" },
            { text: "home" },
            { text: "is" },
            { text: "at" },
            { text: "the" },
            { text: "Louvre." },
          ],
          translation: "A casa de Céline fica no Louvre.",
        },
        // Sentence 6
        {
          segments: [
            { text: "Marcel" },
            { text: "often" },
            { text: "goes" },
            { text: "there" },
            { text: "for" },
            { text: "dinner." },
          ],
          translation: "Marcel costuma ir lá para jantar.",
        },
        // Sentence 7
        {
          segments: [
            { text: "One" },
            { text: "evening" },
            { text: "in" },
            { text: "May" },
            { text: "he" },
            { text: "arrives" },
            { text: "with" },
            { text: "some" },
            { text: "pink" },
            { text: "flowers." },
          ],
          translation: "Numa noite de maio, ele chega com algumas flores cor-de-rosa.",
        },
        // Sentence 8
        {
          segments: [
            { text: "There" },
            { text: "is" },
            { text: "a" },
            { text: "guard" },
            { text: "at" },
            { text: "the" },
            { text: "door." },
          ],
          translation: "Há um guarda na porta.",
        },
        // Sentence 9
        {
          segments: [
            { text: "“I" },
            { text: "don’t" },
            { text: "know" },
            { text: "him,”" },
            { text: "Marcel" },
            { text: "thinks." },
          ],
          translation: "“Não conheço ele”, pensa Marcel.",
        },
        // Sentence 10
        {
          segments: [
            { text: "“He" },
            { text: "must" },
            { text: "be" },
            { text: "new.”" },
          ],
          translation: "“Deve ser novo aqui.”",
        },
        // Sentence 11
        {
          segments: [
            { text: "Then" },
            { text: "he" },
            { text: "walks" },
            { text: "inside." },
          ],
          translation: "Depois, ele entra.",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "Where does Céline live?",
          options: [
            { option: "She lives in New York." },
            { option: "She lives at the Louvre.", isCorrect: true },
            { option: "She lives in a small village in Italy." },
          ],
        },
        {
          question: "Why does Marcel think the guard is new?",
          options: [
            {
              option:
                "He thinks the guard is new because he does not know him.",
              isCorrect: true,
            },
            {
              option:
                "He thinks the guard is new because Céline tells him about a new guard.",
            },
          ],
        },
      ],
    },
    {
      id: "page-2",
      title: "Page 2",
      // LISTEN
      localMedia: `${localBase}/page-2.avif`,
      r2: `${imageBase}/page-2.avif`,
      imageAlt: "Marcel and Céline talking in her home at the Louvre.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-2", [
        // Sentence 1
        {
          segments: [
            { text: "The" },
            { text: "two" },
            { text: "friends" },
            { text: "eat," },
            { text: "drink" },
            { text: "and" },
            { text: "talk" },
            { text: "all" },
            { text: "evening." },
          ],
          translation: "Os dois amigos comem, bebem e conversam a noite toda.",
        },
        // Sentence 2
        {
          segments: [
            { text: "Céline" },
            { text: "shows" },
            { text: "Marcel" },
            { text: "her" },
            { text: "new" },
            { text: "paintings." },
          ],
          translation: "Céline mostra a Marcel os seus novos quadros.",
        },
        // Sentence 3
        {
          segments: [
            { text: "They" },
            { text: "talk" },
            { text: "about" },
            { text: "their" },
            { text: "summer" },
            { text: "holiday" },
            { text: "in" },
            { text: "New" },
            { text: "York." },
          ],
          translation: "Eles conversam sobre as férias de verão em Nova York.",
        },
        // Sentence 4
        {
          segments: [
            { text: "They" },
            { text: "laugh," },
            { text: "play" },
            { text: "jazz" },
            { text: "records" },
            { text: "and" },
            { text: "tell" },
            { text: "lots" },
            { text: "of" },
            { text: "stories." },
          ],
          translation: "Eles riem, tocam discos de jazz e contam muitas histórias.",
        },
        // Sentence 5
        {
          segments: [
            { text: "Then" },
            { text: "at" },
            { text: "11" },
            { text: "o’clock" },
            { text: "Marcel" },
            { text: "puts" },
            { text: "on" },
            { text: "his" },
            { text: "coat." },
          ],
          translation: "Então, às 11 horas, Marcel veste o casaco.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“It’s" },
            { text: "late,”" },
            { text: "he" },
            { text: "says." },
          ],
          translation: "“Já é tarde”, ele diz.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“I" },
            { text: "must" },
            { text: "go" },
            { text: "home.”" },
          ],
          translation: "“Preciso ir para casa.”",
        },
        // Sentence 8
        {
          segments: [
            { text: "Two" },
            { text: "minutes" },
            { text: "later" },
            { text: "he" },
            { text: "leaves." },
          ],
          translation: "Dois minutos depois, ele vai embora.",
        },
        // Sentence 9
        {
          segments: [
            { text: "“Good" },
            { text: "night,”" },
            { text: "says" },
            { text: "Céline." },
          ],
          translation: "“Boa noite”, diz Céline.",
        },
        // Sentence 10
        {
          segments: [
            { text: "Then" },
            { text: "she" },
            { text: "closes" },
            { text: "her" },
            { text: "front" },
            { text: "door." },
          ],
          translation: "Depois, ela fecha a porta da frente.",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "What do Marcel and Céline talk about?",
          options: [
            { option: "They talk about a train journey to Italy." },
            { option: "They talk about the cats in Céline’s house." },
            {
              option: "They talk about their summer holiday in New York.",
              isCorrect: true,
            },
          ],
        },
        {
          question: "What time does Marcel leave?",
          options: [
            { option: "He leaves at nine o’clock." },
            { option: "He leaves at eleven o’clock.", isCorrect: true },
            { option: "He leaves at midnight." },
          ],
        },
      ],
    },
    {
      id: "page-3",
      title: "Page 3",
      // LISTEN
      localMedia: `${localBase}/page-3.avif`,
      r2: `${imageBase}/page-3.avif`,
      imageAlt: "Marcel watching the guard steal the Mona Lisa.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-3", [
        // Sentence 1
        {
          segments: [
            { text: "Marcel" },
            { text: "walks" },
            { text: "across" },
            { text: "the" },
            { text: "floor." },
          ],
          translation: "Marcel caminha pelo chão.",
        },
        // Sentence 2
        {
          segments: [
            { text: "He" },
            { text: "is" },
            { text: "very" },
            { text: "happy." },
          ],
          translation: "Ele está muito feliz.",
        },
        // Sentence 3
        {
          segments: [
            { text: "Then" },
            { text: "he" },
            { text: "stops." },
          ],
          translation: "Então ele para.",
        },
        // Sentence 4
        {
          segments: [
            { text: "The" },
            { text: "room" },
            { text: "is" },
            { text: "dark," },
            { text: "but" },
            { text: "he" },
            { text: "can" },
            { text: "see" },
            { text: "something." },
          ],
          translation: "A sala está escura, mas ele consegue ver alguma coisa.",
        },
        // Sentence 5
        {
          segments: [
            { text: "What" },
            { text: "is" },
            { text: "it?" },
          ],
          translation: "O que é aquilo?",
        },
        // Sentence 6
        {
          segments: [
            { text: "A" },
            { text: "man?" },
          ],
          translation: "Um homem?",
        },
        // Sentence 7
        {
          segments: [
            { text: "A" },
            { text: "man" },
            { text: "with" },
            { text: "a" },
            { text: "long" },
            { text: "knife?" },
          ],
          translation: "Um homem com uma faca comprida?",
        },
        // Sentence 8
        {
          segments: [
            { text: "Yes!" },
          ],
          translation: "Sim!",
        },
        // Sentence 9
        {
          segments: [
            { text: "Suddenly" },
            { text: "Marcel’s" },
            { text: "mouth" },
            { text: "is" },
            { text: "very" },
            { text: "dry." },
          ],
          translation: "De repente, a boca de Marcel fica muito seca.",
        },
        // Sentence 10
        {
          segments: [
            { text: "He" },
            { text: "runs" },
            { text: "to" },
            { text: "the" },
            { text: "wall." },
          ],
          translation: "Ele corre até a parede.",
        },
        // Sentence 11
        {
          segments: [
            { text: "Then," },
            { text: "after" },
            { text: "five" },
            { text: "seconds" },
            { text: "he" },
            { text: "looks" },
            { text: "again." },
          ],
          translation: "Então, depois de cinco segundos, ele olha de novo.",
        },
        // Sentence 12
        {
          segments: [
            { text: "This" },
            { text: "time" },
            { text: "he" },
            { text: "can" },
            { text: "see" },
            { text: "the" },
            { text: "man’s" },
            { text: "face." },
          ],
          translation: "Dessa vez, ele consegue ver o rosto do homem.",
        },
        // Sentence 13
        {
          segments: [
            { text: "“It’s" },
            { text: "that" },
            { text: "new" },
            { text: "guard,”" },
            { text: "he" },
            { text: "thinks." },
          ],
          translation: "“É aquele guarda novo”, ele pensa.",
        },
        // Sentence 14
        {
          segments: [
            { text: "“And" },
            { text: "he’s..." },
            { text: "he’s" },
            { text: "stealing" },
            { text: "the" },
            { text: "Mona" },
            { text: "Lisa!”" },
          ],
          translation: "“E ele... ele está roubando a Mona Lisa!”",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "What does Marcel see in the dark room?",
          options: [
            { option: "He sees a cat near the wall." },
            { option: "He sees a man with a long knife.", isCorrect: true },
            { option: "He sees a black bag on the table." },
          ],
        },
        {
          question: "What is the man stealing?",
          options: [
            { option: "He is stealing the Mona Lisa.", isCorrect: true },
            { option: "He is stealing a newspaper." },
            { option: "He is stealing some flowers." },
          ],
        },
      ],
    },
    {
      id: "page-4",
      title: "Page 4",
      // LISTEN
      localMedia: `${localBase}/page-4.avif`,
      r2: `${imageBase}/page-4.avif`,
      imageAlt: "The thief putting the painting into a black bag.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-4", [
        // Sentence 1
        {
          segments: [
            { text: "Next" },
            { text: "to" },
            { text: "the" },
            { text: "thief" },
            { text: "there" },
            { text: "is" },
            { text: "a" },
            { text: "black" },
            { text: "bag." },
          ],
          translation: "Ao lado do ladrão, há uma bolsa preta.",
        },
        // Sentence 2
        {
          segments: [
            { text: "Two" },
            { text: "minutes" },
            { text: "later" },
            { text: "the" },
            { text: "Mona" },
            { text: "Lisa" },
            { text: "is" },
            { text: "inside" },
            { text: "it." },
          ],
          translation: "Dois minutos depois, a Mona Lisa está dentro dela.",
        },
        // Sentence 3
        {
          segments: [
            { text: "The" },
            { text: "thief" },
            { text: "smiles" },
            { text: "and" },
            { text: "picks" },
            { text: "up" },
            { text: "the" },
            { text: "bag." },
          ],
          translation: "O ladrão sorri e pega a bolsa.",
        },
        // Sentence 4
        {
          segments: [
            { text: "But" },
            { text: "a" },
            { text: "second" },
            { text: "later" },
            { text: "he" },
            { text: "puts" },
            { text: "it" },
            { text: "down" },
            { text: "again." },
          ],
          translation: "Mas, um segundo depois, ele a coloca no chão de novo.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“Car" },
            { text: "keys,”" },
            { text: "he" },
            { text: "says," },
            { text: "and" },
            { text: "begins" },
            { text: "to" },
            { text: "look" },
            { text: "in" },
            { text: "all" },
            { text: "his" },
            { text: "pockets." },
          ],
          translation: "“As chaves do carro”, ele diz, e começa a revistar todos os bolsos.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“All" },
            { text: "right" },
            { text: "—" },
            { text: "this" },
            { text: "is" },
            { text: "it,”" },
            { text: "Marcel" },
            { text: "thinks." },
          ],
          translation: "“Muito bem — é agora”, pensa Marcel.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“It’s" },
            { text: "now" },
            { text: "or" },
            { text: "never.”" },
          ],
          translation: "“É agora ou nunca.”",
        },
        // Sentence 8
        {
          segments: [
            { text: "He" },
            { text: "runs" },
            { text: "along" },
            { text: "the" },
            { text: "wall" },
            { text: "very" },
            { text: "fast," },
            { text: "climbs" },
            { text: "up" },
            { text: "the" },
            { text: "tall," },
            { text: "black" },
            { text: "bag," },
            { text: "and" },
            { text: "jumps" },
            { text: "inside" },
            { text: "it." },
          ],
          translation: "Ele corre bem rápido pela parede, sobe pela bolsa preta e comprida e salta para dentro dela.",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "What does the thief put the painting into?",
          options: [
            { option: "He puts the painting into a car." },
            {
              option: "He puts the painting into a black bag.",
              isCorrect: true,
            },
            { option: "He puts the painting into his coat." },
          ],
        },
        {
          question: "Why does the thief put the bag down again?",
          options: [
            {
              option: "He puts the bag down because he needs his car keys.",
              isCorrect: true,
            },
            {
              option: "He puts the bag down because the bag is very heavy.",
            },
            { option: "He puts the bag down because he sees Marcel." },
          ],
        },
      ],
    },
    {
      id: "page-5",
      title: "Page 5",
      // LISTEN
      localMedia: `${localBase}/page-5.avif`,
      r2: `${imageBase}/page-5.avif`,
      imageAlt: "Marcel hidden in the bag with the Mona Lisa.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-5", [
        // Sentence 1
        {
          segments: [
            { text: "At" },
            { text: "the" },
            { text: "bottom" },
            { text: "of" },
            { text: "the" },
            { text: "bag" },
            { text: "Marcel" },
            { text: "can" },
            { text: "see" },
            { text: "a" },
            { text: "face." },
          ],
          translation: "No fundo da bolsa, Marcel consegue ver um rosto.",
        },
        // Sentence 2
        {
          segments: [
            { text: "The" },
            { text: "Mona" },
            { text: "Lisa’s" },
            { text: "face." },
          ],
          translation: "O rosto da Mona Lisa.",
        },
        // Sentence 3
        {
          segments: [
            { text: "She" },
            { text: "is" },
            { text: "smiling" },
            { text: "at" },
            { text: "him." },
          ],
          translation: "Ela está sorrindo para ele.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“Now" },
            { text: "what?”" },
            { text: "he" },
            { text: "asks" },
            { text: "her." },
          ],
          translation: "“E agora?”, ele pergunta a ela.",
        },
        // Sentence 5
        {
          segments: [
            { text: "There" },
            { text: "is" },
            { text: "no" },
            { text: "answer," },
            { text: "but" },
            { text: "at" },
            { text: "that" },
            { text: "moment" },
            { text: "the" },
            { text: "bag" },
            { text: "starts" },
            { text: "to" },
            { text: "move." },
          ],
          translation: "Não há resposta, mas naquele momento a bolsa começa a se mexer.",
        },
        // Sentence 6
        {
          segments: [
            { text: "Marcel" },
            { text: "can" },
            { text: "hear" },
            { text: "lots" },
            { text: "of" },
            { text: "noises:" },
            { text: "a" },
            { text: "motor" },
            { text: "starts" },
            { text: "—" },
            { text: "traffic" },
            { text: "goes" },
            { text: "by" },
            { text: "—" },
            { text: "a" },
            { text: "radio" },
            { text: "plays." },
          ],
          translation: "Marcel ouve um monte de barulhos: um motor liga — o trânsito passa — um rádio toca.",
        },
        // Sentence 7
        {
          segments: [
            { text: "Then" },
            { text: "the" },
            { text: "bag" },
            { text: "suddenly" },
            { text: "stops." },
          ],
          translation: "Então a bolsa para de repente.",
        },
        // Sentence 8
        {
          segments: [
            { text: "Marcel" },
            { text: "climbs" },
            { text: "the" },
            { text: "painting" },
            { text: "and" },
            { text: "looks" },
            { text: "out." },
          ],
          translation: "Marcel sobe pelo quadro e olha para fora.",
        },
        // Sentence 9
        {
          segments: [
            { text: "“A" },
            { text: "railway" },
            { text: "station!”" },
          ],
          translation: "“Uma estação de trem!”",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "Whose face does Marcel see at the bottom of the bag?",
          options: [
            { option: "He sees Céline’s face." },
            { option: "He sees the new guard’s face." },
            { option: "He sees the Mona Lisa’s face.", isCorrect: true },
          ],
        },
        {
          question: "Where does the bag stop?",
          options: [
            { option: "The bag stops at the Louvre." },
            { option: "The bag stops at a railway station.", isCorrect: true },
            { option: "The bag stops in a quiet street." },
          ],
        },
      ],
    },
    {
      id: "page-6",
      title: "Page 6",
      // LISTEN
      localMedia: `${localBase}/page-6.avif`,
      r2: `${imageBase}/page-6.avif`,
      imageAlt: "The two thieves talking on the train.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-6", [
        // Sentence 1
        {
          segments: [
            { text: "Five" },
            { text: "minutes" },
            { text: "later" },
            { text: "the" },
            { text: "Louvre" },
            { text: "“guard”" },
            { text: "gets" },
            { text: "on" },
            { text: "a" },
            { text: "train." },
          ],
          translation: "Cinco minutos depois, o “guarda” do Louvre embarca num trem.",
        },
        // Sentence 2
        {
          segments: [
            { text: "He" },
            { text: "sits" },
            { text: "next" },
            { text: "to" },
            { text: "a" },
            { text: "thin" },
            { text: "man" },
            { text: "in" },
            { text: "sunglasses" },
            { text: "and" },
            { text: "a" },
            { text: "white" },
            { text: "jacket." },
          ],
          translation: "Ele se senta ao lado de um homem magro, de óculos de sol e paletó branco.",
        },
        // Sentence 3
        {
          segments: [
            { text: "“Have" },
            { text: "you" },
            { text: "got" },
            { text: "it," },
            { text: "Antoine?”" },
            { text: "the" },
            { text: "thin" },
            { text: "man" },
            { text: "asks." },
          ],
          translation: "“Você está com ela, Antoine?”, pergunta o homem magro.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“Yes,”" },
            { text: "the" },
            { text: "guard" },
            { text: "answers." },
          ],
          translation: "“Sim”, responde o guarda.",
        },
        // Sentence 5
        {
          segments: [
            { text: "After" },
            { text: "that" },
            { text: "the" },
            { text: "train" },
            { text: "starts" },
            { text: "and" },
            { text: "there" },
            { text: "is" },
            { text: "a" },
            { text: "lot" },
            { text: "of" },
            { text: "noise." },
          ],
          translation: "Depois disso, o trem parte e há muito barulho.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“Oh" },
            { text: "no!" },
            { text: "Now" },
            { text: "I" },
            { text: "can’t" },
            { text: "hear" },
            { text: "them,”" },
            { text: "Marcel" },
            { text: "thinks." },
          ],
          translation: "“Ah, não! Agora não consigo ouvi-los”, pensa Marcel.",
        },
        // Sentence 7
        {
          segments: [
            { text: "But" },
            { text: "he" },
            { text: "can" },
            { text: "hear" },
            { text: "one" },
            { text: "or" },
            { text: "two" },
            { text: "words." },
          ],
          translation: "Mas ele consegue ouvir uma ou duas palavras.",
        },
        // Sentence 8
        {
          segments: [
            { text: "“Italy”," },
            { text: "for" },
            { text: "example," },
            { text: "and" },
            { text: "“all" },
            { text: "those" },
            { text: "cats”." },
          ],
          translation: "“Itália”, por exemplo, e “todos aqueles gatos”.",
        },
        // Sentence 9
        {
          segments: [
            { text: "Then" },
            { text: "he" },
            { text: "goes" },
            { text: "to" },
            { text: "sleep" },
            { text: "and" },
            { text: "has" },
            { text: "a" },
            { text: "very" },
            { text: "bad" },
            { text: "dream." },
          ],
          translation: "Depois ele adormece e tem um sonho muito ruim.",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "Who does the guard sit next to on the train?",
          options: [
            { option: "He sits next to an old woman." },
            {
              option:
                "He sits next to a thin man in sunglasses and a white jacket.",
              isCorrect: true,
            },
            { option: "He sits next to a policeman." },
          ],
        },
        {
          question: "Which words does Marcel hear?",
          options: [
            {
              option: "He hears the words “Italy” and “all those cats”.",
              isCorrect: true,
            },
            { option: "He hears the words “Venice” and “Rome”." },
            { option: "He hears the words “Paris” and “New York”." },
          ],
        },
      ],
    },
    {
      id: "page-7",
      title: "Page 7",
      // LISTEN
      localMedia: `${localBase}/page-7.avif`,
      r2: `${imageBase}/page-7.avif`,
      imageAlt: "Marcel looking worried at the Mona Lisa.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-7", [
        // Sentence 1
        {
          segments: [
            { text: "“Cats!”" },
          ],
          translation: "“Gatos!”",
        },
        // Sentence 2
        {
          segments: [
            { text: "Marcel" },
            { text: "looks" },
            { text: "at" },
            { text: "the" },
            { text: "Mona" },
            { text: "Lisa." },
          ],
          translation: "Marcel olha para a Mona Lisa.",
        },
        // Sentence 3
        {
          segments: [
            { text: "His" },
            { text: "eyes" },
            { text: "are" },
            { text: "two" },
            { text: "big" },
            { text: "saucers." },
          ],
          translation: "Os olhos dele estão arregalados como dois pires.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“But" },
            { text: "cats" },
            { text: "kill" },
            { text: "mice,”" },
            { text: "he" },
            { text: "thinks." },
          ],
          translation: "“Mas gatos matam ratos”, ele pensa.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“They" },
            { text: "eat" },
            { text: "them." },
            { text: "And" },
            { text: "where" },
            { text: "are" },
            { text: "we" },
            { text: "going" },
            { text: "in" },
            { text: "Italy?" },
            { text: "Rome?" },
            { text: "Milan?" },
            { text: "Naples?" },
            { text: "...”" },
          ],
          translation: "“Eles comem os ratos. E para onde estamos indo na Itália? Roma? Milão? Nápoles?...”",
        },
        // Sentence 6
        {
          segments: [
            { text: "But" },
            { text: "at" },
            { text: "that" },
            { text: "moment" },
            { text: "Antoine" },
            { text: "puts" },
            { text: "the" },
            { text: "bag" },
            { text: "under" },
            { text: "the" },
            { text: "seat." },
          ],
          translation: "Mas, naquele momento, Antoine põe a bolsa debaixo do assento.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“Now" },
            { text: "I" },
            { text: "really" },
            { text: "can’t" },
            { text: "hear,”" },
            { text: "Marcel" },
            { text: "thinks." },
          ],
          translation: "“Agora eu não consigo ouvir mesmo”, pensa Marcel.",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "Why is Marcel afraid of cats?",
          options: [
            {
              option: "He is afraid of cats because they kill and eat mice.",
              isCorrect: true,
            },
            { option: "He is afraid of cats because they are very big." },
            {
              option: "He is afraid of cats because they make a lot of noise.",
            },
          ],
        },
        {
          question: "Why can't Marcel hear any more?",
          options: [
            { option: "He cannot hear any more because he goes to sleep." },
            {
              option:
                "He cannot hear any more because the Mona Lisa is talking.",
            },
            {
              option:
                "He cannot hear any more because Antoine puts the bag under the seat.",
              isCorrect: true,
            },
          ],
        },
      ],
    },
    {
      id: "page-8",
      title: "Page 8",
      // LISTEN
      localMedia: `${localBase}/page-8.avif`,
      r2: `${imageBase}/page-8.avif`,
      imageAlt: "Marcel looking out of the train window.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-8", [
        // Sentence 1
        {
          segments: [
            { text: "Early" },
            { text: "next" },
            { text: "morning" },
            { text: "the" },
            { text: "sun" },
            { text: "is" },
            { text: "shining." },
          ],
          translation: "Na manhã seguinte, bem cedo, o sol está brilhando.",
        },
        // Sentence 2
        {
          segments: [
            { text: "Marcel" },
            { text: "opens" },
            { text: "his" },
            { text: "eyes" },
            { text: "and" },
            { text: "sees" },
            { text: "the" },
            { text: "Mona" },
            { text: "Lisa." },
          ],
          translation: "Marcel abre os olhos e vê a Mona Lisa.",
        },
        // Sentence 3
        {
          segments: [
            { text: "Then" },
            { text: "he" },
            { text: "remembers" },
            { text: "where" },
            { text: "he" },
            { text: "is." },
          ],
          translation: "Então ele lembra onde está.",
        },
        // Sentence 4
        {
          segments: [
            { text: "He" },
            { text: "runs" },
            { text: "up" },
            { text: "the" },
            { text: "painting" },
            { text: "and" },
            { text: "looks" },
            { text: "at" },
            { text: "Antoine" },
            { text: "and" },
            { text: "Henri." },
          ],
          translation: "Ele sobe correndo pelo quadro e olha para Antoine e Henri.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“Good,”" },
            { text: "he" },
            { text: "thinks." },
          ],
          translation: "“Ótimo”, pensa ele.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“They’re" },
            { text: "asleep.”" },
          ],
          translation: "“Eles estão dormindo.”",
        },
        // Sentence 7
        {
          segments: [
            { text: "Ten" },
            { text: "seconds" },
            { text: "later," },
            { text: "Marcel" },
            { text: "is" },
            { text: "standing" },
            { text: "at" },
            { text: "the" },
            { text: "window." },
          ],
          translation: "Dez segundos depois, Marcel está parado na janela.",
        },
        // Sentence 8
        {
          segments: [
            { text: "He" },
            { text: "can" },
            { text: "see" },
            { text: "a" },
            { text: "small" },
            { text: "village" },
            { text: "and" },
            { text: "some" },
            { text: "mountains." },
          ],
          translation: "Ele consegue ver uma pequena vila e algumas montanhas.",
        },
        // Sentence 9
        {
          segments: [
            { text: "Then" },
            { text: "a" },
            { text: "sign" },
            { text: "goes" },
            { text: "by:" },
            { text: "a" },
            { text: "hundred" },
            { text: "and" },
            { text: "eighty" },
            { text: "kilometres" },
            { text: "to" },
            { text: "Venice!" },
          ],
          translation: "Então passa uma placa: cento e oitenta quilômetros até Veneza!",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "Where are Antoine and Henri going?",
          options: [
            { option: "They are going to Rome." },
            { option: "They are going to Venice.", isCorrect: true },
            { option: "They are going to Paris." },
          ],
        },
        {
          question: "How far is it to Venice?",
          options: [
            { option: "It is eighty kilometres to Venice." },
            {
              option: "It is a hundred and eighty kilometres to Venice.",
              isCorrect: true,
            },
            { option: "It is three hundred kilometres to Venice." },
          ],
        },
      ],
    },
    {
      id: "page-9",
      title: "Page 9",
      // LISTEN
      localMedia: `${localBase}/page-9.avif`,
      r2: `${imageBase}/page-9.avif`,
      imageAlt: "The thieves in a gondola in Venice.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-9", [
        // Sentence 1
        {
          segments: [
            { text: "Two" },
            { text: "hours" },
            { text: "later" },
            { text: "Antoine" },
            { text: "and" },
            { text: "Henri" },
            { text: "are" },
            { text: "on" },
            { text: "a" },
            { text: "gondola." },
          ],
          translation: "Duas horas depois, Antoine e Henri estão numa gôndola.",
        },
        // Sentence 2
        {
          segments: [
            { text: "“Look,”" },
            { text: "says" },
            { text: "Antoine" },
            { text: "and" },
            { text: "laughs." },
          ],
          translation: "“Olha só”, diz Antoine, rindo.",
        },
        // Sentence 3
        {
          segments: [
            { text: "He" },
            { text: "shows" },
            { text: "Henri" },
            { text: "a" },
            { text: "newspaper" },
            { text: "story." },
          ],
          translation: "Ele mostra a Henri uma notícia de jornal.",
        },
        // Sentence 4
        {
          segments: [
            { text: "It" },
            { text: "says," },
            { text: "“THIEVES" },
            { text: "TAKE" },
            { text: "DA" },
            { text: "VINCI" },
            { text: "PAINTING.”" },
          ],
          translation: "Ela diz: “LADRÕES ROUBAM QUADRO DE DA VINCI”.",
        },
        // Sentence 5
        {
          segments: [
            { text: "Henri" },
            { text: "says," },
            { text: "“Be" },
            { text: "quiet!”" },
            { text: "and" },
            { text: "turns" },
            { text: "to" },
            { text: "the" },
            { text: "boatman." },
          ],
          translation: "Henri diz “Fica quieto!” e se vira para o barqueiro.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“Do" },
            { text: "you" },
            { text: "see" },
            { text: "that" },
            { text: "big" },
            { text: "palace" },
            { text: "on" },
            { text: "the" },
            { text: "left?”" },
          ],
          translation: "“Está vendo aquele palácio enorme à esquerda?”",
        },
        // Sentence 7
        {
          segments: [
            { text: "“Signor" },
            { text: "Spandini’s" },
            { text: "house?”" },
          ],
          translation: "“A casa do senhor Spandini?”",
        },
        // Sentence 8
        {
          segments: [
            { text: "“Yes." },
            { text: "Stop" },
            { text: "there.”" },
          ],
          translation: "“Sim. Pare ali.”",
        },
        // Sentence 9
        {
          segments: [
            { text: "Inside" },
            { text: "the" },
            { text: "bag" },
            { text: "Marcel" },
            { text: "hears" },
            { text: "every" },
            { text: "word." },
          ],
          translation: "Dentro da bolsa, Marcel ouve cada palavra.",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "What does the newspaper story say?",
          options: [
            {
              option: "It says that the police find the Mona Lisa.",
            },
            {
              option: "It says that thieves take a Da Vinci painting.",
              isCorrect: true,
            },
            { option: "It says that the Louvre is closed." },
          ],
        },
        {
          question: "Where do the thieves stop?",
          options: [
            {
              option: "They stop at Signor Spandini’s house.",
              isCorrect: true,
            },
            { option: "They stop at a railway station." },
            { option: "They stop at the Louvre." },
          ],
        },
      ],
    },
    {
      id: "page-10",
      title: "Page 10",
      // LISTEN
      localMedia: `${localBase}/page-10.avif`,
      r2: `${imageBase}/page-10.avif`,
      imageAlt: "The thieves meeting Signor Spandini.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-10", [
        // Sentence 1
        {
          segments: [
            { text: "An" },
            { text: "old" },
            { text: "woman" },
            { text: "answers" },
            { text: "the" },
            { text: "front" },
            { text: "door." },
          ],
          translation: "Uma senhora idosa atende à porta da frente.",
        },
        // Sentence 2
        {
          segments: [
            { text: "“Come" },
            { text: "in,”" },
            { text: "she" },
            { text: "says" },
            { text: "to" },
            { text: "the" },
            { text: "two" },
            { text: "thieves." },
          ],
          translation: "“Entrem”, ela diz aos dois ladrões.",
        },
        // Sentence 3
        {
          segments: [
            { text: "“Signor" },
            { text: "Spandini" },
            { text: "is" },
            { text: "waiting" },
            { text: "for" },
            { text: "you.”" },
          ],
          translation: "“O senhor Spandini está esperando vocês.”",
        },
        // Sentence 4
        {
          segments: [
            { text: "She" },
            { text: "takes" },
            { text: "them" },
            { text: "to" },
            { text: "a" },
            { text: "big," },
            { text: "dark" },
            { text: "room." },
          ],
          translation: "Ela os leva a uma sala grande e escura.",
        },
        // Sentence 5
        {
          segments: [
            { text: "A" },
            { text: "fat" },
            { text: "man" },
            { text: "is" },
            { text: "sitting" },
            { text: "behind" },
            { text: "a" },
            { text: "desk." },
          ],
          translation: "Um homem gordo está sentado atrás de uma escrivaninha.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“Have" },
            { text: "you" },
            { text: "got" },
            { text: "it?”" },
            { text: "he" },
            { text: "asks." },
          ],
          translation: "“Vocês estão com ela?”, ele pergunta.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“Yes," },
            { text: "Boss,”" },
            { text: "Henri" },
            { text: "answers." },
          ],
          translation: "“Sim, chefe”, responde Henri.",
        },
        // Sentence 8
        {
          segments: [
            { text: "The" },
            { text: "bag" },
            { text: "is" },
            { text: "beside" },
            { text: "him." },
          ],
          translation: "A bolsa está ao lado dele.",
        },
        // Sentence 9
        {
          segments: [
            { text: "“I" },
            { text: "can’t" },
            { text: "stay" },
            { text: "in" },
            { text: "here,”" },
            { text: "Marcel" },
            { text: "thinks." },
          ],
          translation: "“Não posso ficar aqui dentro”, pensa Marcel.",
        },
        // Sentence 10
        {
          segments: [
            { text: "He" },
            { text: "jumps" },
            { text: "out" },
            { text: "of" },
            { text: "the" },
            { text: "bag" },
            { text: "and" },
            { text: "hides" },
            { text: "behind" },
            { text: "a" },
            { text: "chair." },
          ],
          translation: "Ele pula para fora da bolsa e se esconde atrás de uma cadeira.",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "Who opens the front door?",
          options: [
            { option: "Signor Spandini opens the front door." },
            { option: "A policeman opens the front door." },
            { option: "An old woman opens the front door.", isCorrect: true },
          ],
        },
        {
          question: "Where does Marcel hide?",
          options: [
            { option: "He hides behind a chair.", isCorrect: true },
            { option: "He hides under the desk." },
            { option: "He hides in the black bag." },
          ],
        },
      ],
    },
    {
      id: "page-11",
      title: "Page 11",
      // LISTEN
      localMedia: `${localBase}/page-11.avif`,
      r2: `${imageBase}/page-11.avif`,
      imageAlt: "Marcel climbing a red curtain away from the cats.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-11", [
        // Sentence 1
        {
          segments: [
            { text: "“Good,”" },
            { text: "he" },
            { text: "thinks." },
          ],
          translation: "“Ótimo”, pensa ele.",
        },
        // Sentence 2
        {
          segments: [
            { text: "“Now" },
            { text: "I" },
            { text: "can...”" },
          ],
          translation: "“Agora eu posso...”",
        },
        // Sentence 3
        {
          segments: [
            { text: "But" },
            { text: "then" },
            { text: "he" },
            { text: "goes" },
            { text: "cold." },
          ],
          translation: "Mas, então, ele gela.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“Cats!”" },
          ],
          translation: "“Gatos!”",
        },
        // Sentence 5
        {
          segments: [
            { text: "There" },
            { text: "are" },
            { text: "seven," },
            { text: "eight" },
            { text: "—" },
            { text: "no" },
            { text: "nine" },
            { text: "of" },
            { text: "them" },
            { text: "in" },
            { text: "the" },
            { text: "room." },
          ],
          translation: "Há sete, oito — não, nove deles na sala.",
        },
        // Sentence 6
        {
          segments: [
            { text: "Suddenly" },
            { text: "Marcel" },
            { text: "remembers" },
            { text: "Henri’s" },
            { text: "words" },
            { text: "—" },
            { text: "“all" },
            { text: "those" },
            { text: "cats.”" },
          ],
          translation: "De repente, Marcel lembra das palavras de Henri — “todos aqueles gatos”.",
        },
        // Sentence 7
        {
          segments: [
            { text: "Then" },
            { text: "he" },
            { text: "remembers" },
            { text: "his" },
            { text: "dream" },
            { text: "on" },
            { text: "the" },
            { text: "train." },
          ],
          translation: "Depois ele lembra do sonho que teve no trem.",
        },
        // Sentence 8
        {
          segments: [
            { text: "What" },
            { text: "can" },
            { text: "he" },
            { text: "do?" },
          ],
          translation: "O que ele pode fazer?",
        },
        // Sentence 9
        {
          segments: [
            { text: "Where" },
            { text: "can" },
            { text: "he" },
            { text: "go?" },
          ],
          translation: "Para onde ele pode ir?",
        },
        // Sentence 10
        {
          segments: [
            { text: "But" },
            { text: "it" },
            { text: "is" },
            { text: "too" },
            { text: "late." },
          ],
          translation: "Mas é tarde demais.",
        },
        // Sentence 11
        {
          segments: [
            { text: "One" },
            { text: "of" },
            { text: "the" },
            { text: "cats" },
            { text: "sees" },
            { text: "him." },
          ],
          translation: "Um dos gatos o vê.",
        },
        // Sentence 12
        {
          segments: [
            { text: "“Help!”" },
            { text: "Marcel" },
            { text: "thinks" },
            { text: "and" },
            { text: "climbs" },
            { text: "up" },
            { text: "a" },
            { text: "red" },
            { text: "curtain." },
          ],
          translation: "“Socorro!”, pensa Marcel, e sobe por uma cortina vermelha.",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "How many cats are in the room?",
          options: [
            { option: "There are seven cats in the room." },
            { option: "There are eight cats in the room." },
            { option: "There are nine cats in the room.", isCorrect: true },
          ],
        },
        {
          question: "Where does Marcel climb?",
          options: [
            { option: "He climbs up a window." },
            { option: "He climbs up a red curtain.", isCorrect: true },
            { option: "He climbs up a tall black bag." },
          ],
        },
      ],
    },
    {
      id: "page-12",
      title: "Page 12",
      // LISTEN
      localMedia: `${localBase}/page-12.avif`,
      r2: `${imageBase}/page-12.avif`,
      imageAlt: "Marcel pushing the candles off the bookcase.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-12", [
        // Sentence 1
        {
          segments: [
            { text: "A" },
            { text: "moment" },
            { text: "later" },
            { text: "the" },
            { text: "cat" },
            { text: "starts" },
            { text: "climbing," },
            { text: "too." },
          ],
          translation: "Um instante depois, o gato começa a subir também.",
        },
        // Sentence 2
        {
          segments: [
            { text: "Marcel" },
            { text: "can" },
            { text: "hear" },
            { text: "it" },
            { text: "below" },
            { text: "him." },
          ],
          translation: "Marcel consegue ouvi-lo logo abaixo.",
        },
        // Sentence 3
        {
          segments: [
            { text: "He" },
            { text: "has" },
            { text: "to" },
            { text: "do" },
            { text: "something" },
            { text: "—" },
            { text: "and" },
            { text: "fast!" },
          ],
          translation: "Ele precisa fazer alguma coisa — e depressa!",
        },
        // Sentence 4
        {
          segments: [
            { text: "But" },
            { text: "what?" },
          ],
          translation: "Mas o quê?",
        },
        // Sentence 5
        {
          segments: [
            { text: "Then" },
            { text: "he" },
            { text: "sees" },
            { text: "two" },
            { text: "candles" },
            { text: "above" },
            { text: "his" },
            { text: "head." },
          ],
          translation: "Então ele vê duas velas acima da cabeça.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“That’s" },
            { text: "the" },
            { text: "answer,”" },
            { text: "he" },
            { text: "thinks." },
          ],
          translation: "“É essa a solução”, ele pensa.",
        },
        // Sentence 7
        {
          segments: [
            { text: "He" },
            { text: "jumps" },
            { text: "onto" },
            { text: "the" },
            { text: "bookcase" },
            { text: "and" },
            { text: "starts" },
            { text: "to" },
            { text: "push" },
            { text: "the" },
            { text: "candles" },
            { text: "over." },
          ],
          translation: "Ele pula para a estante e começa a empurrar as velas para derrubá-las.",
        },
        // Sentence 8
        {
          segments: [
            { text: "They" },
            { text: "are" },
            { text: "very" },
            { text: "heavy," },
            { text: "but" },
            { text: "in" },
            { text: "the" },
            { text: "end" },
            { text: "he" },
            { text: "does" },
            { text: "it." },
          ],
          translation: "Elas são muito pesadas, mas no fim ele consegue.",
        },
        // Sentence 9
        {
          segments: [
            { text: "Below" },
            { text: "him" },
            { text: "he" },
            { text: "hears," },
            { text: "“Yeeooowwwww!”" },
          ],
          translation: "Lá embaixo, ele ouve: “Miiiaaauuuu!”",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "What does Marcel push over?",
          options: [
            { option: "He pushes a chair over." },
            { option: "He pushes the Mona Lisa over." },
            { option: "He pushes two candles over.", isCorrect: true },
          ],
        },
        {
          question: "What does Marcel hear below him?",
          options: [
            { option: "He hears the cat cry out loudly.", isCorrect: true },
            { option: "He hears the thieves singing." },
            { option: "He hears a radio playing jazz." },
          ],
        },
      ],
    },
    {
      id: "page-13",
      title: "Page 13",
      // LISTEN
      localMedia: `${localBase}/page-13.avif`,
      r2: `${imageBase}/page-13.avif`,
      imageAlt: "The carpet on fire while Marcel takes the painting.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-13", [
        // Sentence 1
        {
          segments: [
            { text: "“What’s" },
            { text: "all" },
            { text: "that" },
            { text: "noise?”" },
            { text: "asks" },
            { text: "Antoine." },
          ],
          translation: "“Que barulho é esse?”, pergunta Antoine.",
        },
        // Sentence 2
        {
          segments: [
            { text: "“Look!" },
            { text: "The" },
            { text: "carpet’s" },
            { text: "on" },
            { text: "fire!”" },
            { text: "says" },
            { text: "Henri." },
          ],
          translation: "“Olha! O tapete está pegando fogo!”, diz Henri.",
        },
        // Sentence 3
        {
          segments: [
            { text: "Spandini" },
            { text: "stands" },
            { text: "up." },
          ],
          translation: "Spandini se levanta.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“Angelina!" },
            { text: "Quick," },
            { text: "bring" },
            { text: "some" },
            { text: "water.”" },
          ],
          translation: "“Angelina! Depressa, traga um pouco de água.”",
        },
        // Sentence 5
        {
          segments: [
            { text: "Marcel" },
            { text: "looks" },
            { text: "over" },
            { text: "the" },
            { text: "bookcase." },
          ],
          translation: "Marcel olha por cima da estante.",
        },
        // Sentence 6
        {
          segments: [
            { text: "He" },
            { text: "can" },
            { text: "see" },
            { text: "the" },
            { text: "Mona" },
            { text: "Lisa" },
            { text: "on" },
            { text: "Spandini’s" },
            { text: "desk." },
          ],
          translation: "Ele consegue ver a Mona Lisa sobre a escrivaninha de Spandini.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“OK,”" },
            { text: "he" },
            { text: "thinks." },
          ],
          translation: "“Certo”, pensa ele.",
        },
        // Sentence 8
        {
          segments: [
            { text: "“This" },
            { text: "is" },
            { text: "it.”" },
          ],
          translation: "“É agora.”",
        },
        // Sentence 9
        {
          segments: [
            { text: "After" },
            { text: "that" },
            { text: "he" },
            { text: "runs" },
            { text: "down" },
            { text: "the" },
            { text: "curtain," },
            { text: "across" },
            { text: "Spandini’s" },
            { text: "desk," },
            { text: "picks" },
            { text: "up" },
            { text: "the" },
            { text: "Mona" },
            { text: "Lisa," },
            { text: "and" },
            { text: "runs" },
            { text: "out" },
            { text: "of" },
            { text: "the" },
            { text: "room." },
          ],
          translation: "Depois disso, ele desce correndo pela cortina, atravessa a escrivaninha de Spandini, pega a Mona Lisa e sai correndo da sala.",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "Who tells Angelina to bring water?",
          options: [
            { option: "Henri tells Angelina to bring water." },
            {
              option: "Spandini tells Angelina to bring water.",
              isCorrect: true,
            },
            { option: "Antoine tells Angelina to bring water." },
          ],
        },
        {
          question: "What does Marcel do with the painting?",
          options: [
            {
              option: "He picks it up and runs out of the room.",
              isCorrect: true,
            },
            { option: "He puts it back on Spandini’s desk." },
            { option: "He hides it behind a chair." },
          ],
        },
      ],
    },
    {
      id: "page-14",
      title: "Page 14",
      // LISTEN
      localMedia: `${localBase}/page-14.avif`,
      r2: `${imageBase}/page-14.avif`,
      imageAlt: "Marcel pushing the painting through a letter-box.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-14", [
        // Sentence 1
        {
          segments: [
            { text: "Marcel" },
            { text: "runs" },
            { text: "for" },
            { text: "a" },
            { text: "long" },
            { text: "time." },
          ],
          translation: "Marcel corre por um longo tempo.",
        },
        // Sentence 2
        {
          segments: [
            { text: "He" },
            { text: "thinks," },
            { text: "“I" },
            { text: "want" },
            { text: "to" },
            { text: "leave" },
            { text: "the" },
            { text: "Mona" },
            { text: "Lisa" },
            { text: "somewhere" },
            { text: "safe." },
            { text: "But" },
            { text: "where?”" },
          ],
          translation: "Ele pensa: “Quero deixar a Mona Lisa num lugar seguro. Mas onde?”",
        },
        // Sentence 3
        {
          segments: [
            { text: "Then," },
            { text: "after" },
            { text: "twenty" },
            { text: "minutes," },
            { text: "he" },
            { text: "stops" },
            { text: "in" },
            { text: "a" },
            { text: "quiet" },
            { text: "street." },
          ],
          translation: "Então, depois de vinte minutos, ele para numa rua tranquila.",
        },
        // Sentence 4
        {
          segments: [
            { text: "In" },
            { text: "front" },
            { text: "of" },
            { text: "him" },
            { text: "there" },
            { text: "is" },
            { text: "a" },
            { text: "police" },
            { text: "station." },
          ],
          translation: "Na frente dele, há uma delegacia de polícia.",
        },
        // Sentence 5
        {
          segments: [
            { text: "The" },
            { text: "front" },
            { text: "door" },
            { text: "has" },
            { text: "a" },
            { text: "letter-box." },
          ],
          translation: "A porta da frente tem uma caixa de correio.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“Of" },
            { text: "course!”" },
            { text: "Marcel" },
            { text: "thinks." },
          ],
          translation: "“Claro!”, pensa Marcel.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“That’s" },
            { text: "it.”" },
          ],
          translation: "“É isso.”",
        },
        // Sentence 8
        {
          segments: [
            { text: "He" },
            { text: "stands" },
            { text: "up" },
            { text: "tall." },
          ],
          translation: "Ele se estica para ficar bem alto.",
        },
        // Sentence 9
        {
          segments: [
            { text: "Then" },
            { text: "he" },
            { text: "pushes" },
            { text: "the" },
            { text: "Mona" },
            { text: "Lisa" },
            { text: "through" },
            { text: "the" },
            { text: "letter-box." },
          ],
          translation: "Então ele enfia a Mona Lisa pela caixa de correio.",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "Where does Marcel leave the painting?",
          options: [
            { option: "He leaves it on a train." },
            { option: "He leaves it in Signor Spandini’s house." },
            {
              option: "He leaves it in the letter-box of a police station.",
              isCorrect: true,
            },
          ],
        },
        {
          question: "Why does he choose that place?",
          options: [
            {
              option:
                "He chooses it because he wants to leave the painting somewhere safe.",
              isCorrect: true,
            },
            {
              option: "He chooses it because the police are looking for him.",
            },
            { option: "He chooses it because Céline lives there." },
          ],
        },
      ],
    },
    {
      id: "page-15",
      title: "Page 15",
      // LISTEN
      localMedia: `${localBase}/page-15.avif`,
      r2: `${imageBase}/page-15.avif`,
      imageAlt: "Marcel back in Paris telling Céline the story.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-15", [
        // Sentence 1
        {
          segments: [
            { text: "Two" },
            { text: "days" },
            { text: "later" },
            { text: "Marcel" },
            { text: "is" },
            { text: "in" },
            { text: "Paris" },
            { text: "again." },
          ],
          translation: "Dois dias depois, Marcel está em Paris de novo.",
        },
        // Sentence 2
        {
          segments: [
            { text: "At" },
            { text: "the" },
            { text: "station" },
            { text: "he" },
            { text: "sees" },
            { text: "a" },
            { text: "newspaper." },
          ],
          translation: "Na estação, ele vê um jornal.",
        },
        // Sentence 3
        {
          segments: [
            { text: "It" },
            { text: "says," },
            { text: "“ITALIAN" },
            { text: "POLICE" },
            { text: "FIND" },
            { text: "THE" },
            { text: "MONA" },
            { text: "LISA”." },
          ],
          translation: "O jornal diz: “POLÍCIA ITALIANA ENCONTRA A MONA LISA”.",
        },
        // Sentence 4
        {
          segments: [
            { text: "Then" },
            { text: "he" },
            { text: "goes" },
            { text: "to" },
            { text: "the" },
            { text: "Louvre" },
            { text: "and" },
            { text: "tells" },
            { text: "Céline" },
            { text: "everything." },
          ],
          translation: "Depois ele vai ao Louvre e conta tudo a Céline.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“Nine" },
            { text: "cats!”" },
            { text: "she" },
            { text: "says." },
          ],
          translation: "“Nove gatos!”, ela diz.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“Oh" },
            { text: "Marcel," },
            { text: "are" },
            { text: "you" },
            { text: "all" },
            { text: "right?”" },
          ],
          translation: "“Oh, Marcel, você está bem?”",
        },
        // Sentence 7
        {
          segments: [
            { text: "“Yes," },
            { text: "I’m" },
            { text: "fine,”" },
            { text: "Marcel" },
            { text: "answers." },
          ],
          translation: "“Sim, estou bem”, responde Marcel.",
        },
        // Sentence 8
        {
          segments: [
            { text: "He" },
            { text: "goes" },
            { text: "to" },
            { text: "Céline’s" },
            { text: "window." },
          ],
          translation: "Ele vai até a janela de Céline.",
        },
        // Sentence 9
        {
          segments: [
            { text: "“And" },
            { text: "the" },
            { text: "Mona" },
            { text: "Lisa’s" },
            { text: "fine," },
            { text: "too." },
            { text: "Look," },
            { text: "Céline." },
            { text: "She’s" },
            { text: "smiling.”" },
          ],
          translation: "“E a Mona Lisa também está bem. Olha, Céline. Ela está sorrindo.”",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "What does the newspaper say?",
          options: [
            { option: "It says that thieves take a Da Vinci painting." },
            {
              option: "It says that the Italian police find the Mona Lisa.",
              isCorrect: true,
            },
            { option: "It says that Marcel is a detective." },
          ],
        },
        {
          question: "How does Céline react?",
          options: [
            { option: "She is angry and tells Marcel to leave." },
            { option: "She laughs and says the cats are friendly." },
            {
              option: "She is surprised and asks if Marcel is all right.",
              isCorrect: true,
            },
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
            alt: "Marcel arriving at the Louvre with flowers.",
            summary:
              "Marcel goes to Céline’s home at the Louvre and sees a new guard.",
          },
          {
            img: `${imageBase}/page-2.avif`,
            alt: "Marcel and Céline talking in her home at the Louvre.",
            summary:
              "Marcel and Céline eat, drink and talk, and then Marcel goes home.",
          },
          {
            img: `${imageBase}/page-3.avif`,
            alt: "Marcel watching the guard steal the Mona Lisa.",
            summary: "Marcel sees the new guard stealing the Mona Lisa.",
          },
          {
            img: `${imageBase}/page-4.avif`,
            alt: "The thief putting the painting into a black bag.",
            summary:
              "The thief puts the Mona Lisa in a black bag, and Marcel jumps in.",
          },
          {
            img: `${imageBase}/page-5.avif`,
            alt: "Marcel hidden in the bag with the Mona Lisa.",
            summary:
              "Marcel is inside the bag when it stops at a railway station.",
          },
          {
            img: `${imageBase}/page-6.avif`,
            alt: "The two thieves talking on the train.",
            summary:
              "The guard gets on a train and sits next to another thief.",
          },
          {
            img: `${imageBase}/page-7.avif`,
            alt: "Marcel looking worried at the Mona Lisa.",
            summary: "Marcel is very afraid of cats on the train.",
          },
          {
            img: `${imageBase}/page-8.avif`,
            alt: "Marcel looking out of the train window.",
            summary:
              "Marcel looks out of the window and sees a sign for Venice.",
          },
          {
            img: `${imageBase}/page-9.avif`,
            alt: "The thieves in a gondola in Venice.",
            summary:
              "In Venice the thieves take a gondola to Signor Spandini’s house.",
          },
          {
            img: `${imageBase}/page-10.avif`,
            alt: "The thieves meeting Signor Spandini.",
            summary: "Marcel jumps out of the bag and hides behind a chair.",
          },
          {
            img: `${imageBase}/page-11.avif`,
            alt: "Marcel climbing a red curtain away from the cats.",
            summary:
              "One of the nine cats sees Marcel, so he climbs a red curtain.",
          },
          {
            img: `${imageBase}/page-12.avif`,
            alt: "Marcel pushing the candles off the bookcase.",
            summary:
              "Marcel jumps onto a bookcase and pushes two heavy candles over.",
          },
          {
            img: `${imageBase}/page-13.avif`,
            alt: "The carpet on fire while Marcel takes the painting.",
            summary:
              "The carpet catches fire, and Marcel runs out with the painting.",
          },
          {
            img: `${imageBase}/page-14.avif`,
            alt: "Marcel pushing the painting through a letter-box.",
            summary:
              "Marcel pushes the Mona Lisa through the letter-box of a police station.",
          },
          {
            img: `${imageBase}/page-15.avif`,
            alt: "Marcel back in Paris telling Céline the story.",
            summary:
              "In Paris Marcel tells Céline the story, and the Mona Lisa is safe.",
          },
        ],
      },
    },
  ] satisfies AudiobookSection[],
};
