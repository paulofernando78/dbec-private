import { createSentenceTracks } from "../sentence-tracks";
import type { AudiobookSection } from "./a-new-zealand-adventure";

const imageBase =
  "/media/images/skills/listening/audiobooks/starter/newspaper-chase";
const localBase =
  "local-media/images/skills/listening/audiobooks/starter/newspaper-chase";

const audioBase =
  "/media/audio/skills/listening/audiobooks/starter/newspaper-chase";
const sentenceTracks = createSentenceTracks(audioBase);

export const newspaperChase = {
  slug: "newspaper-chase",
  title: "Newspaper Chase",
  audio: "",
  sections: [
    {
      id: "summary",
      title: "Summary",
      // LISTEN
      localMedia: `${localBase}/cover.avif`,
      r2: `${imageBase}/cover.avif`,
      imageAlt: "Cover of Newspaper Chase.",
      mediaPosition: "left",
      prose: "Newspaper Chase is a fictional story about a thief who steals a very expensive painting from an art gallery.",
    },
    {
      id: "page-1",
      title: "Page 1",
      // LISTEN
      localMedia: `${localBase}/page-1.avif`,
      r2: `${imageBase}/page-1.avif`,
      imageAlt: "Harry Black entering the art gallery at night.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-1", [
        // Sentence 1
        {
          segments: [
            { text: "The" },
            { text: "time" },
            { text: "is" },
            { text: "one" },
            { text: "o’clock" },
            { text: "in" },
            { text: "the" },
            { text: "morning." },
          ],
          translation: "É uma hora da manhã.",
        },
        // Sentence 2
        {
          segments: [
            { text: "The" },
            { text: "place" },
            { text: "is" },
            { text: "the" },
            { text: "Ritesville" },
            { text: "town" },
            { text: "art" },
            { text: "gallery." },
          ],
          translation: "O lugar é a galeria de arte da cidade de Ritesville.",
        },
        // Sentence 3
        {
          segments: [
            { text: "A" },
            { text: "window" },
            { text: "opens" },
            { text: "and" },
            { text: "a" },
            { text: "man" },
            { text: "comes" },
            { text: "in." },
          ],
          translation: "Uma janela se abre e um homem entra.",
        },
        // Sentence 4
        {
          segments: [
            { text: "His" },
            { text: "name" },
            { text: "is" },
            { text: "Harry" },
            { text: "Black," },
            { text: "and" },
            { text: "he" },
            { text: "is" },
            { text: "a" },
            { text: "thief." },
          ],
          translation: "O nome dele é Harry Black, e ele é um ladrão.",
        },
        // Sentence 5
        {
          segments: [
            { text: "It" },
            { text: "is" },
            { text: "dark" },
            { text: "in" },
            { text: "the" },
            { text: "art" },
            { text: "gallery," },
            { text: "but" },
            { text: "Harry" },
            { text: "has" },
            { text: "a" },
            { text: "light." },
          ],
          translation: "Está escuro na galeria de arte, mas Harry tem uma lanterna.",
        },
        // Sentence 6
        {
          segments: [
            { text: "He" },
            { text: "looks" },
            { text: "across" },
            { text: "the" },
            { text: "room" },
            { text: "at" },
            { text: "a" },
            { text: "painting." },
          ],
          translation: "Ele olha através da sala para um quadro.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“There" },
            { text: "it" },
            { text: "is!”" },
            { text: "he" },
            { text: "says." },
          ],
          translation: "“Ali está!”, ele diz.",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "Where is Harry Black?",
          options: [
            { option: "He is at the Ritesville bus station." },
            {
              option: "He is at the Ritesville town art gallery.",
              isCorrect: true,
            },
            { option: "He is at the Ritesville police station." },
          ],
        },
        {
          question: "What does he see?",
          options: [
            { option: "He sees a vase." },
            { option: "He sees a window." },
            { option: "He sees a painting.", isCorrect: true },
          ],
        },
        {
          question: "Why is he there?",
          options: [
            { option: "He is there to steal the painting.", isCorrect: true },
            { option: "He is there to visit a friend." },
            { option: "He is there to clean the gallery." },
          ],
        },
      ],
    },
    {
      id: "page-2",
      title: "Page 2",
      timestamp: "0:35",
      // LISTEN
      localMedia: `${localBase}/page-2.avif`,
      r2: `${imageBase}/page-2.avif`,
      imageAlt: "Harry cutting the painting from its frame.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-2", [
        // Sentence 1
        {
          segments: [
            { text: "Harry" },
            { text: "moves" },
            { text: "quickly" },
            { text: "across" },
            { text: "the" },
            { text: "room." },
          ],
          translation: "Harry atravessa a sala depressa.",
        },
        // Sentence 2
        {
          segments: [
            { text: "He" },
            { text: "stands" },
            { text: "and" },
            { text: "looks" },
            { text: "at" },
            { text: "the" },
            { text: "painting." },
          ],
          translation: "Ele para e fica olhando para o quadro.",
        },
        // Sentence 3
        {
          segments: [
            { text: "“A" },
            { text: "million" },
            { text: "dollars" },
            { text: "for" },
            { text: "this?”" },
            { text: "he" },
            { text: "thinks." },
          ],
          translation: "“Um milhão de dólares por isso?”, ele pensa.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“I" },
            { text: "don’t" },
            { text: "understand" },
            { text: "it.”" },
          ],
          translation: "“Não entendo isso.”",
        },
        // Sentence 5
        {
          segments: [
            { text: "But" },
            { text: "he" },
            { text: "takes" },
            { text: "a" },
            { text: "knife" },
            { text: "from" },
            { text: "his" },
            { text: "coat." },
          ],
          translation: "Mas ele tira uma faca do casaco.",
        },
        // Sentence 6
        {
          segments: [
            { text: "Then" },
            { text: "he" },
            { text: "takes" },
            { text: "the" },
            { text: "painting" },
            { text: "very," },
            { text: "very" },
            { text: "slowly" },
            { text: "from" },
            { text: "its" },
            { text: "frame." },
          ],
          translation: "Depois ele tira o quadro da moldura bem, bem devagar.",
        },
      ]),
      // ANSWER
      questions: [
        {
          question:
            "What does Harry use to remove the painting from its frame?",
          options: [
            { option: "He uses a pair of scissors." },
            { option: "He uses a knife.", isCorrect: true },
            { option: "He uses a screwdriver." },
          ],
        },
      ],
    },
    {
      id: "page-3",
      title: "Page 3",
      timestamp: "1:01",
      // LISTEN
      localMedia: `${localBase}/page-3.avif`,
      r2: `${imageBase}/page-3.avif`,
      imageAlt: "Harry standing beside the broken glass vase.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-3", [
        // Sentence 1
        {
          segments: [
            { text: "Harry" },
            { text: "goes" },
            { text: "back" },
            { text: "across" },
            { text: "the" },
            { text: "room" },
            { text: "to" },
            { text: "the" },
            { text: "window," },
            { text: "but" },
            { text: "he" },
            { text: "walks" },
            { text: "into" },
            { text: "a" },
            { text: "table." },
          ],
          translation: "Harry volta pela sala até a janela, mas esbarra numa mesa.",
        },
        // Sentence 2
        {
          segments: [
            { text: "There" },
            { text: "is" },
            { text: "a" },
            { text: "beautiful" },
            { text: "blue" },
            { text: "glass" },
            { text: "vase" },
            { text: "on" },
            { text: "the" },
            { text: "table." },
          ],
          translation: "Há um belo vaso de vidro azul sobre a mesa.",
        },
        // Sentence 3
        {
          segments: [
            { text: "It" },
            { text: "falls" },
            { text: "on" },
            { text: "the" },
            { text: "floor" },
            { text: "and" },
            { text: "breaks" },
            { text: "into" },
            { text: "a" },
            { text: "hundred" },
            { text: "pieces." },
          ],
          translation: "Ele cai no chão e se quebra em cem pedaços.",
        },
        // Sentence 4
        {
          segments: [
            { text: "Harry" },
            { text: "smiles." },
          ],
          translation: "Harry sorri.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“Is" },
            { text: "that" },
            { text: "a" },
            { text: "million-dollar" },
            { text: "vase?”" },
            { text: "he" },
            { text: "thinks." },
          ],
          translation: "“Esse é o vaso de um milhão de dólares?”, ele pensa.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“It" },
            { text: "isn’t" },
            { text: "now!”" },
          ],
          translation: "“Agora não é mais!”",
        },
        // Sentence 7
        {
          segments: [
            { text: "He" },
            { text: "runs" },
            { text: "across" },
            { text: "the" },
            { text: "pieces" },
            { text: "of" },
            { text: "glass" },
            { text: "to" },
            { text: "the" },
            { text: "window." },
          ],
          translation: "Ele corre por cima dos pedaços de vidro até a janela.",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "What falls on the floor and breaks?",
          options: [
            { option: "A window falls and breaks." },
            { option: "A chair falls and breaks." },
            {
              option: "The blue glass vase falls and breaks.",
              isCorrect: true,
            },
          ],
        },
        {
          question: "Does he stop after breaking it?",
          options: [
            { option: "Yes, he stops and cleans the glass." },
            { option: "No, he runs to the window.", isCorrect: true },
          ],
        },
      ],
    },
    {
      id: "page-4",
      title: "Page 4",
      timestamp: "1:33",
      // LISTEN
      localMedia: `${localBase}/page-4.avif`,
      r2: `${imageBase}/page-4.avif`,
      imageAlt: "Harry carrying the wrapped painting up the stairs.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-4", [
        // Sentence 1
        {
          segments: [
            { text: "Harry" },
            { text: "has" },
            { text: "a" },
            { text: "room" },
            { text: "in" },
            { text: "Mrs." },
            { text: "Allen’s" },
            { text: "rooming" },
            { text: "house." },
          ],
          translation: "Harry tem um quarto na pensão da Sra. Allen.",
        },
        // Sentence 2
        {
          segments: [
            { text: "He" },
            { text: "goes" },
            { text: "quietly" },
            { text: "up" },
            { text: "to" },
            { text: "his" },
            { text: "room" },
            { text: "and" },
            { text: "closes" },
            { text: "the" },
            { text: "door." },
          ],
          translation: "Ele sobe silenciosamente até o quarto e fecha a porta.",
        },
        // Sentence 3
        {
          segments: [
            { text: "Mrs." },
            { text: "Allen" },
            { text: "and" },
            { text: "her" },
            { text: "daughter," },
            { text: "Janey," },
            { text: "are" },
            { text: "sleeping." },
          ],
          translation: "A Sra. Allen e sua filha, Janey, estão dormindo.",
        },
        // Sentence 4
        {
          segments: [
            { text: "They" },
            { text: "don’t" },
            { text: "hear" },
            { text: "him." },
          ],
          translation: "Eles não o ouvem.",
        },
        // Sentence 5
        {
          segments: [
            { text: "In" },
            { text: "his" },
            { text: "room," },
            { text: "Harry" },
            { text: "takes" },
            { text: "the" },
            { text: "painting" },
            { text: "from" },
            { text: "his" },
            { text: "bag." },
          ],
          translation: "No quarto, Harry tira o quadro da bolsa.",
        },
        // Sentence 6
        {
          segments: [
            { text: "He" },
            { text: "puts" },
            { text: "it" },
            { text: "in" },
            { text: "a" },
            { text: "newspaper," },
            { text: "then" },
            { text: "he" },
            { text: "puts" },
            { text: "the" },
            { text: "newspaper" },
            { text: "under" },
            { text: "his" },
            { text: "bed." },
          ],
          translation: "Ele o coloca dentro de um jornal e depois põe o jornal debaixo da cama.",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "Where does Harry live?",
          options: [
            { option: "He lives in an art gallery." },
            { option: "He lives in a hotel." },
            {
              option: "He lives in Mrs. Allen’s rooming house.",
              isCorrect: true,
            },
          ],
        },
        {
          question: "Where does he hide the painting?",
          options: [
            { option: "He hides it in a box." },
            {
              option: "He hides it in a newspaper under his bed.",
              isCorrect: true,
            },
            { option: "He hides it in his bag." },
          ],
        },
      ],
    },
    {
      id: "page-5",
      title: "Page 5",
      timestamp: "2:04",
      // LISTEN
      localMedia: `${localBase}/page-5.avif`,
      r2: `${imageBase}/page-5.avif`,
      imageAlt: "Janey recycling bottles while watching the news.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-5", [
        // Sentence 1
        {
          segments: [
            { text: "In" },
            { text: "the" },
            { text: "morning," },
            { text: "Janey" },
            { text: "Allen" },
            { text: "is" },
            { text: "in" },
            { text: "the" },
            { text: "kitchen." },
          ],
          translation: "De manhã, Janey Allen está na cozinha.",
        },
        // Sentence 2
        {
          segments: [
            { text: "She" },
            { text: "is" },
            { text: "putting" },
            { text: "old" },
            { text: "bottles" },
            { text: "into" },
            { text: "a" },
            { text: "box." },
          ],
          translation: "Ela está colocando garrafas velhas numa caixa.",
        },
        // Sentence 3
        {
          segments: [
            { text: "“Recycling" },
            { text: "is" },
            { text: "important,”" },
            { text: "Janey" },
            { text: "thinks." },
          ],
          translation: "“Reciclar é importante”, pensa Janey.",
        },
        // Sentence 4
        {
          segments: [
            { text: "On" },
            { text: "the" },
            { text: "TV," },
            { text: "a" },
            { text: "reporter" },
            { text: "is" },
            { text: "at" },
            { text: "the" },
            { text: "Ritesville" },
            { text: "Art" },
            { text: "Gallery." },
          ],
          translation: "Na TV, um repórter está na Galeria de Arte de Ritesville.",
        },
        // Sentence 5
        {
          segments: [
            { text: "He" },
            { text: "is" },
            { text: "talking" },
            { text: "about" },
            { text: "the" },
            { text: "painting." },
          ],
          translation: "Ele está falando sobre o quadro.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“It’s" },
            { text: "a" },
            { text: "million-dollar" },
            { text: "painting,”" },
            { text: "he" },
            { text: "is" },
            { text: "saying." },
          ],
          translation: "“É um quadro de um milhão de dólares”, ele diz.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“Here’s" },
            { text: "a" },
            { text: "photo" },
            { text: "of" },
            { text: "it.”" },
          ],
          translation: "“Aqui está uma foto dele.”",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "What is Janey recycling?",
          options: [
            { option: "She is recycling old newspapers." },
            { option: "She is recycling old clothes." },
            { option: "She is recycling old bottles.", isCorrect: true },
          ],
        },
        {
          question: "What is the TV reporter talking about?",
          options: [
            {
              option: "He is talking about the stolen million-dollar painting.",
              isCorrect: true,
            },
            { option: "He is talking about the weather." },
            { option: "He is talking about the recycling truck." },
          ],
        },
      ],
    },
    {
      id: "page-6",
      title: "Page 6",
      timestamp: "2:33",
      // LISTEN
      localMedia: `${localBase}/page-6.avif`,
      r2: `${imageBase}/page-6.avif`,
      imageAlt: "Janey remembering that the recycling truck is coming.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-6", [
        // Sentence 1
        {
          segments: [
            { text: "Now" },
            { text: "the" },
            { text: "reporter" },
            { text: "is" },
            { text: "talking" },
            { text: "about" },
            { text: "the" },
            { text: "blue" },
            { text: "glass" },
            { text: "vase." },
          ],
          translation: "Agora o repórter está falando sobre o vaso de vidro azul.",
        },
        // Sentence 2
        {
          segments: [
            { text: "“It’s" },
            { text: "in" },
            { text: "a" },
            { text: "hundred" },
            { text: "pieces" },
            { text: "now,”" },
            { text: "he" },
            { text: "says." },
          ],
          translation: "“Agora ele está em cem pedaços”, ele diz.",
        },
        // Sentence 3
        {
          segments: [
            { text: "Janey" },
            { text: "looks" },
            { text: "at" },
            { text: "the" },
            { text: "photo" },
            { text: "of" },
            { text: "the" },
            { text: "vase," },
            { text: "then" },
            { text: "she" },
            { text: "asks" },
            { text: "her" },
            { text: "mother," },
            { text: "“Do" },
            { text: "you" },
            { text: "have" },
            { text: "any" },
            { text: "old" },
            { text: "bottles?”" },
          ],
          translation: "Janey olha para a foto do vaso e depois pergunta à mãe: “A senhora tem alguma garrafa velha?”",
        },
        // Sentence 4
        {
          segments: [
            { text: "“No,”" },
            { text: "Mrs." },
            { text: "Allen" },
            { text: "says." },
          ],
          translation: "“Não”, diz a Sra. Allen.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“That’s" },
            { text: "all," },
            { text: "Janey." },
            { text: "But" },
            { text: "the" },
            { text: "newspaper" },
            { text: "recycling" },
            { text: "truck" },
            { text: "is" },
            { text: "coming" },
            { text: "today.”" },
          ],
          translation: "“É só isso, Janey. Mas o caminhão de reciclagem de jornal vem hoje.”",
        },
        // Sentence 6
        {
          segments: [
            { text: "“Of" },
            { text: "course!”" },
            { text: "Janey" },
            { text: "says." },
          ],
          translation: "“Claro!”, diz Janey.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“It’s" },
            { text: "Friday!”" },
          ],
          translation: "“É sexta-feira!”",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "What happened to the blue vase?",
          options: [
            { option: "It is on the table in the art gallery." },
            { option: "It is in a hundred pieces now.", isCorrect: true },
            { option: "It is in Mrs. Allen’s kitchen." },
          ],
        },
        {
          question: "Why does Janey remember that it is Friday?",
          options: [
            { option: "Because she has a music lesson today." },
            {
              option: "Because the newspaper recycling truck is coming today.",
              isCorrect: true,
            },
            { option: "Because her mother asks her about the blue vase." },
          ],
        },
      ],
    },
    {
      id: "page-7",
      title: "Page 7",
      timestamp: "3:10",
      // LISTEN
      localMedia: `${localBase}/page-7.avif`,
      r2: `${imageBase}/page-7.avif`,
      imageAlt: "Harry arguing on the telephone.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-7", [
        // Sentence 1
        {
          segments: [
            { text: "Harry" },
            { text: "isn’t" },
            { text: "in" },
            { text: "his" },
            { text: "room." },
          ],
          translation: "Harry não está no quarto dele.",
        },
        // Sentence 2
        {
          segments: [
            { text: "He" },
            { text: "is" },
            { text: "talking" },
            { text: "on" },
            { text: "his" },
            { text: "telephone" },
            { text: "to" },
            { text: "a" },
            { text: "man" },
            { text: "in" },
            { text: "Seattle." },
          ],
          translation: "Ele está falando ao telefone com um homem em Seattle.",
        },
        // Sentence 3
        {
          segments: [
            { text: "The" },
            { text: "man" },
            { text: "wants" },
            { text: "the" },
            { text: "painting," },
            { text: "but" },
            { text: "Harry" },
            { text: "isn’t" },
            { text: "happy." },
          ],
          translation: "O homem quer o quadro, mas Harry não está satisfeito.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“Five" },
            { text: "thousand" },
            { text: "dollars?”" },
            { text: "Harry" },
            { text: "says." },
          ],
          translation: "“Cinco mil dólares?”, diz Harry.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“No!" },
            { text: "It’s" },
            { text: "a" },
            { text: "million-dollar" },
            { text: "painting!" },
            { text: "..." },
            { text: "What?" },
            { text: "..." },
            { text: "No," },
            { text: "I" },
            { text: "want" },
            { text: "fifty" },
            { text: "thousand," },
            { text: "not" },
            { text: "five!" },
            { text: "..." },
            { text: "What?" },
            { text: "..." },
            { text: "The" },
            { text: "painting?" },
            { text: "Yes," },
            { text: "I" },
            { text: "have" },
            { text: "it," },
            { text: "and" },
            { text: "it’s" },
            { text: "OK.”" },
          ],
          translation: "“Não! É um quadro de um milhão de dólares! ... O quê? ... Não, eu quero cinquenta mil, não cinco! ... O quê? ... O quadro? Sim, está comigo, e está tudo bem.”",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "Who is Harry talking to?",
          options: [
            { option: "He is talking to Mrs. Allen." },
            { option: "He is talking to a policeman." },
            { option: "He is talking to a man in Seattle.", isCorrect: true },
          ],
        },
        {
          question: "Why isn't he happy with the man's offer?",
          options: [
            { option: "The man offers $50,000, but Harry wants $5,000." },
            {
              option: "The man offers $5,000, but Harry wants $50,000.",
              isCorrect: true,
            },
            { option: "The man does not want to buy the painting." },
          ],
        },
      ],
    },
    {
      id: "page-8",
      title: "Page 8",
      timestamp: "3:54",
      // LISTEN
      localMedia: `${localBase}/page-8.avif`,
      r2: `${imageBase}/page-8.avif`,
      imageAlt: "Janey finding the newspaper under Harry's bed.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-8", [
        // Sentence 1
        {
          segments: [
            { text: "Janey" },
            { text: "is" },
            { text: "looking" },
            { text: "for" },
            { text: "old" },
            { text: "newspapers." },
          ],
          translation: "Janey está procurando jornais velhos.",
        },
        // Sentence 2
        {
          segments: [
            { text: "Early" },
            { text: "on" },
            { text: "Friday" },
            { text: "morning," },
            { text: "she" },
            { text: "takes" },
            { text: "them" },
            { text: "from" },
            { text: "every" },
            { text: "room" },
            { text: "in" },
            { text: "the" },
            { text: "house." },
          ],
          translation: "Bem cedo na sexta-feira, ela os tira de todos os quartos da casa.",
        },
        // Sentence 3
        {
          segments: [
            { text: "Then" },
            { text: "later," },
            { text: "the" },
            { text: "newspaper" },
            { text: "recycling" },
            { text: "truck" },
            { text: "arrives." },
          ],
          translation: "Mais tarde, o caminhão de reciclagem de jornal chega.",
        },
        // Sentence 4
        {
          segments: [
            { text: "Janey" },
            { text: "opens" },
            { text: "Harry’s" },
            { text: "door" },
            { text: "and" },
            { text: "looks" },
            { text: "into" },
            { text: "his" },
            { text: "room." },
          ],
          translation: "Janey abre a porta de Harry e olha para dentro do quarto dele.",
        },
        // Sentence 5
        {
          segments: [
            { text: "She" },
            { text: "always" },
            { text: "takes" },
            { text: "his" },
            { text: "old" },
            { text: "newspapers" },
            { text: "or" },
            { text: "bottles" },
            { text: "for" },
            { text: "recycling." },
          ],
          translation: "Ela sempre pega os jornais ou as garrafas velhas dele para reciclar.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“Ah!”" },
            { text: "she" },
            { text: "thinks." },
          ],
          translation: "“Ah!”, ela pensa.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“There’s" },
            { text: "a" },
            { text: "newspaper" },
            { text: "under" },
            { text: "Harry’s" },
            { text: "bed.”" },
          ],
          translation: "“Tem um jornal debaixo da cama do Harry.”",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "What is Janey looking for?",
          options: [
            { option: "She is looking for old newspapers.", isCorrect: true },
            { option: "She is looking for old bottles." },
            { option: "She is looking for Harry’s painting." },
          ],
        },
        {
          question: "What does she find under Harry's bed?",
          options: [
            { option: "She finds a box of old bottles." },
            { option: "She finds a knife." },
            {
              option: "She finds a newspaper under Harry’s bed.",
              isCorrect: true,
            },
          ],
        },
      ],
    },
    {
      id: "page-9",
      title: "Page 9",
      timestamp: "4:28",
      // LISTEN
      localMedia: `${localBase}/page-9.avif`,
      r2: `${imageBase}/page-9.avif`,
      imageAlt: "Janey handing the recycling box to a worker.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-9", [
        // Sentence 1
        {
          segments: [
            { text: "Janey" },
            { text: "puts" },
            { text: "the" },
            { text: "old" },
            { text: "newspapers" },
            { text: "into" },
            { text: "a" },
            { text: "black" },
            { text: "recycling" },
            { text: "box." },
          ],
          translation: "Janey coloca os jornais velhos numa caixa preta de reciclagem.",
        },
        // Sentence 2
        {
          segments: [
            { text: "She" },
            { text: "runs" },
            { text: "from" },
            { text: "the" },
            { text: "house" },
            { text: "and" },
            { text: "sees" },
            { text: "the" },
            { text: "truck." },
          ],
          translation: "Ela corre para fora de casa e vê o caminhão.",
        },
        // Sentence 3
        {
          segments: [
            { text: "“Wait!”" },
            { text: "she" },
            { text: "says." },
          ],
          translation: "“Espera!”, ela diz.",
        },
        // Sentence 4
        {
          segments: [
            { text: "And" },
            { text: "she" },
            { text: "quickly" },
            { text: "gives" },
            { text: "the" },
            { text: "box" },
            { text: "to" },
            { text: "one" },
            { text: "of" },
            { text: "the" },
            { text: "men." },
          ],
          translation: "E ela entrega rapidamente a caixa a um dos homens.",
        },
        // Sentence 5
        {
          segments: [
            { text: "Harry" },
            { text: "is" },
            { text: "coming" },
            { text: "back" },
            { text: "to" },
            { text: "the" },
            { text: "house." },
          ],
          translation: "Harry está voltando para casa.",
        },
        // Sentence 6
        {
          segments: [
            { text: "He" },
            { text: "sees" },
            { text: "the" },
            { text: "recycling" },
            { text: "truck," },
            { text: "and" },
            { text: "he" },
            { text: "sees" },
            { text: "Janey." },
          ],
          translation: "Ele vê o caminhão de reciclagem e vê Janey.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“It’s" },
            { text: "Friday!”" },
            { text: "he" },
            { text: "says." },
          ],
          translation: "“É sexta-feira!”, ele diz.",
        },
        // Sentence 8
        {
          segments: [
            { text: "“The" },
            { text: "newspaper—!" },
            { text: "Oh," },
            { text: "no!”" },
          ],
          translation: "“O jornal—! Ah, não!”",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "Who does Janey give the recycling box to?",
          options: [
            { option: "She gives it to her mother." },
            {
              option: "She gives it to a worker on the recycling truck.",
              isCorrect: true,
            },
            { option: "She gives it to Harry." },
          ],
        },
        {
          question: "Why does Harry say, 'Oh, no'?",
          options: [
            { option: "Because the recycling truck is late." },
            { option: "Because Janey is in the house." },
            {
              option:
                "Because the newspaper with his painting has gone into the truck.",
              isCorrect: true,
            },
          ],
        },
      ],
    },
    {
      id: "page-10",
      title: "Page 10",
      timestamp: "5:03",
      // LISTEN
      localMedia: `${localBase}/page-10.avif`,
      r2: `${imageBase}/page-10.avif`,
      imageAlt: "Harry chasing and jumping onto the recycling truck.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-10", [
        // Sentence 1
        {
          segments: [
            { text: "Harry" },
            { text: "chases" },
            { text: "after" },
            { text: "the" },
            { text: "truck." },
          ],
          translation: "Harry corre atrás do caminhão.",
        },
        // Sentence 2
        {
          segments: [
            { text: "“Wait!" },
            { text: "Wait!”" },
            { text: "he" },
            { text: "says." },
          ],
          translation: "“Espera! Espera!”, ele diz.",
        },
        // Sentence 3
        {
          segments: [
            { text: "Janey" },
            { text: "watches" },
            { text: "him." },
          ],
          translation: "Janey observa ele.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“What" },
            { text: "is" },
            { text: "he" },
            { text: "doing?”" },
            { text: "she" },
            { text: "thinks." },
          ],
          translation: "“O que ele está fazendo?”, ela pensa.",
        },
        // Sentence 5
        {
          segments: [
            { text: "Harry" },
            { text: "jumps" },
            { text: "into" },
            { text: "the" },
            { text: "back" },
            { text: "of" },
            { text: "the" },
            { text: "truck." },
          ],
          translation: "Harry pula na parte de trás do caminhão.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“I" },
            { text: "want" },
            { text: "my" },
            { text: "newspaper!”" },
            { text: "he" },
            { text: "says." },
          ],
          translation: "“Eu quero o meu jornal!”, ele diz.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“Where’s" },
            { text: "my" },
            { text: "newspaper?”" },
          ],
          translation: "“Cadê o meu jornal?”",
        },
        // Sentence 8
        {
          segments: [
            { text: "But" },
            { text: "there" },
            { text: "are" },
            { text: "thousands" },
            { text: "of" },
            { text: "newspapers" },
            { text: "in" },
            { text: "the" },
            { text: "truck." },
          ],
          translation: "Mas há milhares de jornais no caminhão.",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "Why does Harry jump into the recycling truck?",
          options: [
            {
              option: "He jumps in to find the newspaper with his painting.",
              isCorrect: true,
            },
            { option: "He jumps in to help the workers." },
            { option: "He jumps in to hide from the police." },
          ],
        },
        {
          question: "Is it easy to find his newspaper there?",
          options: [
            { option: "Yes, it is easy to find it." },
            {
              option: "No, there are thousands of newspapers in the truck.",
              isCorrect: true,
            },
          ],
        },
      ],
    },
    {
      id: "page-11",
      title: "Page 11",
      timestamp: "5:35",
      // LISTEN
      localMedia: `${localBase}/page-11.avif`,
      r2: `${imageBase}/page-11.avif`,
      imageAlt: "Janey noticing something in Harry's shoe.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-11", [
        // Sentence 1
        {
          segments: [
            { text: "Janey" },
            { text: "walks" },
            { text: "quickly" },
            { text: "from" },
            { text: "the" },
            { text: "house" },
            { text: "to" },
            { text: "the" },
            { text: "truck." },
          ],
          translation: "Janey caminha depressa de casa até o caminhão.",
        },
        // Sentence 2
        {
          segments: [
            { text: "“Why" },
            { text: "is" },
            { text: "your" },
            { text: "newspaper" },
            { text: "important," },
            { text: "Harry?”" },
            { text: "she" },
            { text: "asks." },
          ],
          translation: "“Por que o seu jornal é importante, Harry?”, ela pergunta.",
        },
        // Sentence 3
        {
          segments: [
            { text: "“It’s" },
            { text: "two" },
            { text: "days" },
            { text: "old.”" },
          ],
          translation: "“Ele já tem dois dias.”",
        },
        // Sentence 4
        {
          segments: [
            { text: "But" },
            { text: "Harry" },
            { text: "doesn’t" },
            { text: "hear" },
            { text: "her." },
          ],
          translation: "Mas Harry não a ouve.",
        },
        // Sentence 5
        {
          segments: [
            { text: "He" },
            { text: "is" },
            { text: "thinking," },
            { text: "“My" },
            { text: "million-dollar" },
            { text: "painting!" },
            { text: "Where" },
            { text: "is" },
            { text: "it?”" },
          ],
          translation: "Ele está pensando: “Meu quadro de um milhão de dólares! Onde ele está?”",
        },
        // Sentence 6
        {
          segments: [
            { text: "The" },
            { text: "men" },
            { text: "from" },
            { text: "the" },
            { text: "recycling" },
            { text: "truck" },
            { text: "are" },
            { text: "watching" },
            { text: "Harry," },
            { text: "too." },
          ],
          translation: "Os homens do caminhão de reciclagem também estão olhando para Harry.",
        },
        // Sentence 7
        {
          segments: [
            { text: "But" },
            { text: "now" },
            { text: "Janey" },
            { text: "is" },
            { text: "looking" },
            { text: "at" },
            { text: "Harry’s" },
            { text: "shoe." },
          ],
          translation: "Mas agora Janey está olhando para o sapato de Harry.",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "What does Janey ask Harry?",
          options: [
            { option: "She asks him where he is going." },
            { option: "She asks him about his shoe." },
            {
              option: "She asks him why his newspaper is important.",
              isCorrect: true,
            },
          ],
        },
        {
          question: "What is Harry thinking about?",
          options: [
            { option: "He is thinking about the recycling truck." },
            {
              option: "He is thinking about his million-dollar painting.",
              isCorrect: true,
            },
            { option: "He is thinking about the men from the truck." },
          ],
        },
        {
          question: "Where is Janey looking?",
          options: [
            { option: "She is looking at Harry’s shoe.", isCorrect: true },
            { option: "She is looking at the truck." },
            { option: "She is looking at the house." },
          ],
        },
      ],
    },
    {
      id: "page-12",
      title: "Page 12",
      timestamp: "6:06",
      // LISTEN
      localMedia: `${localBase}/page-12.avif`,
      r2: `${imageBase}/page-12.avif`,
      imageAlt: "Janey seeing a piece of blue glass in Harry's shoe.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-12", [
        // Sentence 1
        {
          segments: [
            { text: "“There’s" },
            { text: "some" },
            { text: "blue" },
            { text: "glass" },
            { text: "in" },
            { text: "Harry’s" },
            { text: "shoe,”" },
            { text: "Janey" },
            { text: "thinks." },
          ],
          translation: "“Tem um pouco de vidro azul no sapato do Harry”, pensa Janey.",
        },
        // Sentence 2
        {
          segments: [
            { text: "“Where—?" },
            { text: "Oh!”" },
          ],
          translation: "“De onde—? Ah!”",
        },
        // Sentence 3
        {
          segments: [
            { text: "Suddenly," },
            { text: "she" },
            { text: "remembers" },
            { text: "the" },
            { text: "photo" },
            { text: "of" },
            { text: "the" },
            { text: "blue" },
            { text: "glass" },
            { text: "vase" },
            { text: "on" },
            { text: "the" },
            { text: "TV." },
            { text: "She" },
            { text: "looks" },
            { text: "again" },
            { text: "at" },
            { text: "the" },
            { text: "piece" },
            { text: "of" },
            { text: "glass" },
            { text: "in" },
            { text: "Harry’s" },
            { text: "shoe." },
          ],
          translation: "De repente, ela se lembra da foto do vaso de vidro azul na TV. Ela olha de novo para o pedaço de vidro no sapato de Harry.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“Is" },
            { text: "it" },
            { text: "from" },
            { text: "the" },
            { text: "vase" },
            { text: "in" },
            { text: "the" },
            { text: "art" },
            { text: "gallery?”" },
            { text: "she" },
            { text: "thinks." },
          ],
          translation: "“Será que é do vaso da galeria de arte?”, ela pensa.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“Is" },
            { text: "Harry" },
            { text: "Black" },
            { text: "the" },
            { text: "thief?”" },
          ],
          translation: "“Será que Harry Black é o ladrão?”",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "What does Janey see in Harry's shoe?",
          options: [
            { option: "She sees a piece of newspaper." },
            {
              option: "She sees a piece of blue glass.",
              isCorrect: true,
            },
            { option: "She sees a knife." },
          ],
        },
        {
          question: "Why does it make her suspect Harry?",
          options: [
            { option: "Because Harry is a policeman." },
            { option: "Because Harry works at the art gallery." },
            {
              option:
                "Because the glass may come from the broken vase in the art gallery.",
              isCorrect: true,
            },
          ],
        },
      ],
    },
    {
      id: "page-13",
      title: "Page 13",
      timestamp: "6:37",
      // LISTEN
      localMedia: `${localBase}/page-13.avif`,
      r2: `${imageBase}/page-13.avif`,
      imageAlt:
        "Harry arguing with the recycling workers while Janey calls the police.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-13", [
        // Sentence 1
        {
          segments: [
            { text: "The" },
            { text: "men" },
            { text: "from" },
            { text: "the" },
            { text: "recycling" },
            { text: "truck" },
            { text: "are" },
            { text: "angry." },
          ],
          translation: "Os homens do caminhão de reciclagem estão com raiva.",
        },
        // Sentence 2
        {
          segments: [
            { text: "“We’re" },
            { text: "going" },
            { text: "now,”" },
            { text: "they" },
            { text: "are" },
            { text: "saying." },
          ],
          translation: "“A gente já vai indo”, eles dizem.",
        },
        // Sentence 3
        {
          segments: [
            { text: "“We’re" },
            { text: "late.”" },
          ],
          translation: "“Estamos atrasados.”",
        },
        // Sentence 4
        {
          segments: [
            { text: "“But" },
            { text: "I" },
            { text: "want" },
            { text: "my" },
            { text: "newspaper!”" },
            { text: "Harry" },
            { text: "says." },
          ],
          translation: "“Mas eu quero o meu jornal!”, diz Harry.",
        },
        // Sentence 5
        {
          segments: [
            { text: "In" },
            { text: "the" },
            { text: "house," },
            { text: "Janey" },
            { text: "is" },
            { text: "talking" },
            { text: "to" },
            { text: "the" },
            { text: "police" },
            { text: "on" },
            { text: "the" },
            { text: "telephone." },
          ],
          translation: "Em casa, Janey está falando com a polícia ao telefone.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“Maybe" },
            { text: "I’m" },
            { text: "wrong,”" },
            { text: "she" },
            { text: "is" },
            { text: "saying." },
          ],
          translation: "“Talvez eu esteja enganada”, ela diz.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“But" },
            { text: "there’s" },
            { text: "blue" },
            { text: "glass" },
            { text: "in" },
            { text: "his" },
            { text: "shoe" },
            { text: "..." },
            { text: "What?" },
            { text: "..." },
            { text: "Yes," },
            { text: "he’s" },
            { text: "looking" },
            { text: "for" },
            { text: "the" },
            { text: "newspaper" },
            { text: "now.”" },
          ],
          translation: "“Mas tem vidro azul no sapato dele... O quê? ... Sim, ele está procurando o jornal agora.”",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "Who does Janey call?",
          options: [
            { option: "She calls the police.", isCorrect: true },
            { option: "She calls her mother." },
            { option: "She calls the men from the recycling truck." },
          ],
        },
        {
          question: "What is Harry still looking for?",
          options: [
            { option: "He is still looking for his bag." },
            {
              option: "He is still looking for his newspaper.",
              isCorrect: true,
            },
          ],
        },
      ],
    },
    {
      id: "page-14",
      title: "Page 14",
      timestamp: "7:10",
      // LISTEN
      localMedia: `${localBase}/page-14.avif`,
      r2: `${imageBase}/page-14.avif`,
      imageAlt: "A policeman examining the blue glass from Harry's shoe.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-14", [
        // Sentence 1
        {
          segments: [
            { text: "Two" },
            { text: "policemen" },
            { text: "arrive" },
            { text: "quickly." },
          ],
          translation: "Dois policiais chegam depressa.",
        },
        // Sentence 2
        {
          segments: [
            { text: "“Let’s" },
            { text: "look" },
            { text: "at" },
            { text: "your" },
            { text: "shoe,”" },
            { text: "they" },
            { text: "say" },
            { text: "to" },
            { text: "Harry." },
          ],
          translation: "“Vamos dar uma olhada no seu sapato”, eles dizem a Harry.",
        },
        // Sentence 3
        {
          segments: [
            { text: "Harry" },
            { text: "doesn’t" },
            { text: "understand." },
          ],
          translation: "Harry não entende.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“What’s" },
            { text: "wrong?”" },
            { text: "he" },
            { text: "asks." },
          ],
          translation: "“O que há de errado?”, ele pergunta.",
        },
        // Sentence 5
        {
          segments: [
            { text: "One" },
            { text: "of" },
            { text: "the" },
            { text: "policemen" },
            { text: "takes" },
            { text: "the" },
            { text: "glass" },
            { text: "from" },
            { text: "Harry’s" },
            { text: "shoe." },
          ],
          translation: "Um dos policiais tira o vidro do sapato de Harry.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“This" },
            { text: "is" },
            { text: "a" },
            { text: "very" },
            { text: "expensive" },
            { text: "piece" },
            { text: "of" },
            { text: "glass,”" },
            { text: "he" },
            { text: "says." },
          ],
          translation: "“Este é um pedaço de vidro muito caro”, ele diz.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“From" },
            { text: "a" },
            { text: "very" },
            { text: "expensive" },
            { text: "vase." },
            { text: "Remember?”" },
          ],
          translation: "“De um vaso muito caro. Lembra?”",
        },
        // Sentence 8
        {
          segments: [
            { text: "Suddenly," },
            { text: "Harry" },
            { text: "understands." },
          ],
          translation: "De repente, Harry entende.",
        },
        // Sentence 9
        {
          segments: [
            { text: "“Oh," },
            { text: "no!”" },
            { text: "he" },
            { text: "says." },
          ],
          translation: "“Ah, não!”, ele diz.",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "What do the policemen take from Harry's shoe?",
          options: [
            { option: "They take out a newspaper." },
            { option: "They take out some money." },
            { option: "They take out a piece of blue glass.", isCorrect: true },
          ],
        },
        {
          question: "Where did it come from?",
          options: [
            {
              option: "It came from the expensive vase in the art gallery.",
              isCorrect: true,
            },
            { option: "It came from the recycling truck." },
            { option: "It came from Mrs. Allen’s house." },
          ],
        },
      ],
    },
    {
      id: "page-15",
      title: "Page 15",
      timestamp: "7:46",
      // LISTEN
      localMedia: `${localBase}/page-15.avif`,
      r2: `${imageBase}/page-15.avif`,
      imageAlt: "Janey speaking with a policeman after Harry is arrested.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-15", [
        // Sentence 1
        {
          segments: [
            { text: "Police" },
            { text: "cars" },
            { text: "and" },
            { text: "policemen" },
            { text: "arrive." },
          ],
          translation: "Carros de polícia e policiais chegam.",
        },
        // Sentence 2
        {
          segments: [
            { text: "The" },
            { text: "men" },
            { text: "look" },
            { text: "in" },
            { text: "the" },
            { text: "truck" },
            { text: "for" },
            { text: "the" },
            { text: "million-dollar" },
            { text: "painting." },
          ],
          translation: "Os homens procuram o quadro de um milhão de dólares no caminhão.",
        },
        // Sentence 3
        {
          segments: [
            { text: "Later," },
            { text: "they" },
            { text: "find" },
            { text: "the" },
            { text: "right" },
            { text: "newspaper" },
            { text: "—" },
            { text: "and" },
            { text: "they" },
            { text: "find" },
            { text: "the" },
            { text: "painting." },
          ],
          translation: "Mais tarde, eles encontram o jornal certo — e encontram o quadro.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“Good" },
            { text: "work," },
            { text: "Janey,”" },
            { text: "one" },
            { text: "of" },
            { text: "the" },
            { text: "policemen" },
            { text: "says." },
          ],
          translation: "“Bom trabalho, Janey”, diz um dos policiais.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“And" },
            { text: "there’s" },
            { text: "a" },
            { text: "reward.”" },
          ],
          translation: "“E tem uma recompensa.”",
        },
        // Sentence 6
        {
          segments: [
            { text: "“Maybe" },
            { text: "I" },
            { text: "can" },
            { text: "buy" },
            { text: "a" },
            { text: "painting" },
            { text: "with" },
            { text: "the" },
            { text: "reward!”" },
            { text: "Janey" },
            { text: "says." },
          ],
          translation: "“Talvez eu possa comprar um quadro com a recompensa!”, diz Janey.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“I" },
            { text: "like" },
            { text: "pictures!”" },
          ],
          translation: "“Eu gosto de quadros!”",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "What do the police find in the truck?",
          options: [
            { option: "They find a knife." },
            { option: "They find the stolen painting.", isCorrect: true },
            { option: "They find a blue vase." },
          ],
        },
        {
          question: "Who gets a reward?",
          options: [
            { option: "Harry gets a reward." },
            { option: "The men from the recycling truck get a reward." },
            { option: "Janey gets a reward.", isCorrect: true },
          ],
        },
        {
          question: "What does Janey want to buy?",
          options: [
            { option: "She wants to buy a painting.", isCorrect: true },
            { option: "She wants to buy a vase." },
            { option: "She wants to buy a newspaper." },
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
            alt: "Harry Black entering the art gallery at night.",
            summary:
              "Harry Black comes into the art gallery at night and sees the painting.",
          },
          {
            img: `${imageBase}/page-2.avif`,
            alt: "Harry cutting the painting from its frame.",
            summary:
              "Harry takes a knife and slowly takes the painting from its frame.",
          },
          {
            img: `${imageBase}/page-3.avif`,
            alt: "Harry standing beside the broken glass vase.",
            summary:
              "Harry walks into a table and the blue glass vase breaks on the floor.",
          },
          {
            img: `${imageBase}/page-4.avif`,
            alt: "Harry carrying the wrapped painting up the stairs.",
            summary:
              "Harry puts the painting in a newspaper and hides it under his bed.",
          },
          {
            img: `${imageBase}/page-5.avif`,
            alt: "Janey recycling bottles while watching the news.",
            summary:
              "Janey puts old bottles in a box and a reporter talks about the painting.",
          },
          {
            img: `${imageBase}/page-6.avif`,
            alt: "Janey remembering that the recycling truck is coming.",
            summary:
              "Mrs. Allen says the recycling truck is coming, so Janey remembers it is Friday.",
          },
          {
            img: `${imageBase}/page-7.avif`,
            alt: "Harry arguing on the telephone.",
            summary:
              "Harry talks on the telephone and asks a man for fifty thousand dollars.",
          },
          {
            img: `${imageBase}/page-8.avif`,
            alt: "Janey finding the newspaper under Harry's bed.",
            summary:
              "Janey finds a newspaper under Harry’s bed and takes it for recycling.",
          },
          {
            img: `${imageBase}/page-9.avif`,
            alt: "Janey handing the recycling box to a worker.",
            summary:
              "Janey gives the box of newspapers to a worker on the recycling truck.",
          },
          {
            img: `${imageBase}/page-10.avif`,
            alt: "Harry chasing and jumping onto the recycling truck.",
            summary:
              "Harry jumps into the recycling truck to look for his newspaper.",
          },
          {
            img: `${imageBase}/page-11.avif`,
            alt: "Janey noticing something in Harry's shoe.",
            summary:
              "Janey asks Harry about his newspaper and then looks at his shoe.",
          },
          {
            img: `${imageBase}/page-12.avif`,
            alt: "Janey seeing a piece of blue glass in Harry's shoe.",
            summary:
              "Janey sees blue glass in Harry’s shoe and thinks he is the thief.",
          },
          {
            img: `${imageBase}/page-13.avif`,
            alt: "Harry arguing with the recycling workers while Janey calls the police.",
            summary:
              "Janey calls the police and tells them about the blue glass in Harry’s shoe.",
          },
          {
            img: `${imageBase}/page-14.avif`,
            alt: "A policeman examining the blue glass from Harry's shoe.",
            summary:
              "Two policemen take the blue glass from Harry’s shoe and he understands.",
          },
          {
            img: `${imageBase}/page-15.avif`,
            alt: "Janey speaking with a policeman after Harry is arrested.",
            summary:
              "The police find the painting in the truck and Janey gets a reward.",
          },
        ],
      },
    },
  ] satisfies AudiobookSection[],
};
