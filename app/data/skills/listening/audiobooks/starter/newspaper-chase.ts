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
      prose: `The time is one o'clock in the morning. The place is the Ritesville town art gallery. A window opens and a man comes in. His name is Harry Black, and he is a thief. It is dark in the art gallery, but Harry has a light. He looks across the room at a painting. “There it is!” he says.`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-1", [
        // Sentence 1
        {
          segments: [
            { word: "The" },
            { word: "time" },
            { word: "is" },
            { word: "one" },
            { word: "o’clock" },
            { word: "in" },
            { word: "the" },
            { word: "morning." },
          ],
          translation: "É uma hora da manhã.",
        },
        // Sentence 2
        {
          segments: [
            { word: "The" },
            { word: "place" },
            { word: "is" },
            { word: "the" },
            { word: "Ritesville" },
            { word: "town" },
            { word: "art" },
            { word: "gallery." },
          ],
          translation: "O lugar é a galeria de arte da cidade de Ritesville.",
        },
        // Sentence 3
        {
          segments: [
            { word: "A" },
            { word: "window" },
            { word: "opens" },
            { word: "and" },
            { word: "a" },
            { word: "man" },
            { word: "comes" },
            { word: "in." },
          ],
          translation: "Uma janela se abre e um homem entra.",
        },
        // Sentence 4
        {
          segments: [
            { word: "His" },
            { word: "name" },
            { word: "is" },
            { word: "Harry" },
            { word: "Black," },
            { word: "and" },
            { word: "he" },
            { word: "is" },
            { word: "a" },
            { word: "thief." },
          ],
          translation: "O nome dele é Harry Black, e ele é um ladrão.",
        },
        // Sentence 5
        {
          segments: [
            { word: "It" },
            { word: "is" },
            { word: "dark" },
            { word: "in" },
            { word: "the" },
            { word: "art" },
            { word: "gallery," },
            { word: "but" },
            { word: "Harry" },
            { word: "has" },
            { word: "a" },
            { word: "light." },
          ],
          translation: "Está escuro na galeria de arte, mas Harry tem uma lanterna.",
        },
        // Sentence 6
        {
          segments: [
            { word: "He" },
            { word: "looks" },
            { word: "across" },
            { word: "the" },
            { word: "room" },
            { word: "at" },
            { word: "a" },
            { word: "painting." },
          ],
          translation: "Ele olha através da sala para um quadro.",
        },
        // Sentence 7
        {
          segments: [
            { word: "“There" },
            { word: "it" },
            { word: "is!”" },
            { word: "he" },
            { word: "says." },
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
      prose: `Harry moves quickly across the room. He stands and looks at the painting. “A million dollars for this?” he thinks. “I don't understand it.” But he takes a knife from his coat. Then he takes the painting very, very slowly from its frame.`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-2", [
        // Sentence 1
        {
          segments: [
            { word: "Harry" },
            { word: "moves" },
            { word: "quickly" },
            { word: "across" },
            { word: "the" },
            { word: "room." },
          ],
          translation: "Harry atravessa a sala depressa.",
        },
        // Sentence 2
        {
          segments: [
            { word: "He" },
            { word: "stands" },
            { word: "and" },
            { word: "looks" },
            { word: "at" },
            { word: "the" },
            { word: "painting." },
          ],
          translation: "Ele para e fica olhando para o quadro.",
        },
        // Sentence 3
        {
          segments: [
            { word: "“A" },
            { word: "million" },
            { word: "dollars" },
            { word: "for" },
            { word: "this?”" },
            { word: "he" },
            { word: "thinks." },
          ],
          translation: "“Um milhão de dólares por isso?”, ele pensa.",
        },
        // Sentence 4
        {
          segments: [
            { word: "“I" },
            { word: "don’t" },
            { word: "understand" },
            { word: "it.”" },
          ],
          translation: "“Não entendo isso.”",
        },
        // Sentence 5
        {
          segments: [
            { word: "But" },
            { word: "he" },
            { word: "takes" },
            { word: "a" },
            { word: "knife" },
            { word: "from" },
            { word: "his" },
            { word: "coat." },
          ],
          translation: "Mas ele tira uma faca do casaco.",
        },
        // Sentence 6
        {
          segments: [
            { word: "Then" },
            { word: "he" },
            { word: "takes" },
            { word: "the" },
            { word: "painting" },
            { word: "very," },
            { word: "very" },
            { word: "slowly" },
            { word: "from" },
            { word: "its" },
            { word: "frame." },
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
      prose: `Harry goes back across the room to the window, but he walks into a table. There is a beautiful blue glass vase on the table. It falls on the floor and breaks into a hundred pieces. Harry smiles. “Is that a million-dollar vase?” he thinks. “It isn't now!” He runs across the pieces of glass to the window.`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-3", [
        // Sentence 1
        {
          segments: [
            { word: "Harry" },
            { word: "goes" },
            { word: "back" },
            { word: "across" },
            { word: "the" },
            { word: "room" },
            { word: "to" },
            { word: "the" },
            { word: "window," },
            { word: "but" },
            { word: "he" },
            { word: "walks" },
            { word: "into" },
            { word: "a" },
            { word: "table." },
          ],
          translation: "Harry volta pela sala até a janela, mas esbarra numa mesa.",
        },
        // Sentence 2
        {
          segments: [
            { word: "There" },
            { word: "is" },
            { word: "a" },
            { word: "beautiful" },
            { word: "blue" },
            { word: "glass" },
            { word: "vase" },
            { word: "on" },
            { word: "the" },
            { word: "table." },
          ],
          translation: "Há um belo vaso de vidro azul sobre a mesa.",
        },
        // Sentence 3
        {
          segments: [
            { word: "It" },
            { word: "falls" },
            { word: "on" },
            { word: "the" },
            { word: "floor" },
            { word: "and" },
            { word: "breaks" },
            { word: "into" },
            { word: "a" },
            { word: "hundred" },
            { word: "pieces." },
          ],
          translation: "Ele cai no chão e se quebra em cem pedaços.",
        },
        // Sentence 4
        {
          segments: [
            { word: "Harry" },
            { word: "smiles." },
          ],
          translation: "Harry sorri.",
        },
        // Sentence 5
        {
          segments: [
            { word: "“Is" },
            { word: "that" },
            { word: "a" },
            { word: "million-dollar" },
            { word: "vase?”" },
            { word: "he" },
            { word: "thinks." },
          ],
          translation: "“Esse é o vaso de um milhão de dólares?”, ele pensa.",
        },
        // Sentence 6
        {
          segments: [
            { word: "“It" },
            { word: "isn’t" },
            { word: "now!”" },
          ],
          translation: "“Agora não é mais!”",
        },
        // Sentence 7
        {
          segments: [
            { word: "He" },
            { word: "runs" },
            { word: "across" },
            { word: "the" },
            { word: "pieces" },
            { word: "of" },
            { word: "glass" },
            { word: "to" },
            { word: "the" },
            { word: "window." },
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
      prose: `Harry has a room in Mrs. Allen's rooming house. He goes quietly up to his room and closes the door. Mrs. Allen and her daughter, Janey, are sleeping. They don't hear him. In his room, Harry takes the painting from his bag. He puts it in a newspaper, then he puts the newspaper under his bed.`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-4", [
        // Sentence 1
        {
          segments: [
            { word: "Harry" },
            { word: "has" },
            { word: "a" },
            { word: "room" },
            { word: "in" },
            { word: "Mrs." },
            { word: "Allen’s" },
            { word: "rooming" },
            { word: "house." },
          ],
          translation: "Harry tem um quarto na pensão da Sra. Allen.",
        },
        // Sentence 2
        {
          segments: [
            { word: "He" },
            { word: "goes" },
            { word: "quietly" },
            { word: "up" },
            { word: "to" },
            { word: "his" },
            { word: "room" },
            { word: "and" },
            { word: "closes" },
            { word: "the" },
            { word: "door." },
          ],
          translation: "Ele sobe silenciosamente até o quarto e fecha a porta.",
        },
        // Sentence 3
        {
          segments: [
            { word: "Mrs." },
            { word: "Allen" },
            { word: "and" },
            { word: "her" },
            { word: "daughter," },
            { word: "Janey," },
            { word: "are" },
            { word: "sleeping." },
          ],
          translation: "A Sra. Allen e sua filha, Janey, estão dormindo.",
        },
        // Sentence 4
        {
          segments: [
            { word: "They" },
            { word: "don’t" },
            { word: "hear" },
            { word: "him." },
          ],
          translation: "Eles não o ouvem.",
        },
        // Sentence 5
        {
          segments: [
            { word: "In" },
            { word: "his" },
            { word: "room," },
            { word: "Harry" },
            { word: "takes" },
            { word: "the" },
            { word: "painting" },
            { word: "from" },
            { word: "his" },
            { word: "bag." },
          ],
          translation: "No quarto, Harry tira o quadro da bolsa.",
        },
        // Sentence 6
        {
          segments: [
            { word: "He" },
            { word: "puts" },
            { word: "it" },
            { word: "in" },
            { word: "a" },
            { word: "newspaper," },
            { word: "then" },
            { word: "he" },
            { word: "puts" },
            { word: "the" },
            { word: "newspaper" },
            { word: "under" },
            { word: "his" },
            { word: "bed." },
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
      prose: `In the morning, Janey Allen is in the kitchen. She is putting old bottles into a box. “Recycling is important,” Janey thinks. On the TV, a reporter is at the Ritesville Art Gallery. He is talking about the painting. “It's a million-dollar painting,” he is saying. “Here's a photo of it.”`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-5", [
        // Sentence 1
        {
          segments: [
            { word: "In" },
            { word: "the" },
            { word: "morning," },
            { word: "Janey" },
            { word: "Allen" },
            { word: "is" },
            { word: "in" },
            { word: "the" },
            { word: "kitchen." },
          ],
          translation: "De manhã, Janey Allen está na cozinha.",
        },
        // Sentence 2
        {
          segments: [
            { word: "She" },
            { word: "is" },
            { word: "putting" },
            { word: "old" },
            { word: "bottles" },
            { word: "into" },
            { word: "a" },
            { word: "box." },
          ],
          translation: "Ela está colocando garrafas velhas numa caixa.",
        },
        // Sentence 3
        {
          segments: [
            { word: "“Recycling" },
            { word: "is" },
            { word: "important,”" },
            { word: "Janey" },
            { word: "thinks." },
          ],
          translation: "“Reciclar é importante”, pensa Janey.",
        },
        // Sentence 4
        {
          segments: [
            { word: "On" },
            { word: "the" },
            { word: "TV," },
            { word: "a" },
            { word: "reporter" },
            { word: "is" },
            { word: "at" },
            { word: "the" },
            { word: "Ritesville" },
            { word: "Art" },
            { word: "Gallery." },
          ],
          translation: "Na TV, um repórter está na Galeria de Arte de Ritesville.",
        },
        // Sentence 5
        {
          segments: [
            { word: "He" },
            { word: "is" },
            { word: "talking" },
            { word: "about" },
            { word: "the" },
            { word: "painting." },
          ],
          translation: "Ele está falando sobre o quadro.",
        },
        // Sentence 6
        {
          segments: [
            { word: "“It’s" },
            { word: "a" },
            { word: "million-dollar" },
            { word: "painting,”" },
            { word: "he" },
            { word: "is" },
            { word: "saying." },
          ],
          translation: "“É um quadro de um milhão de dólares”, ele diz.",
        },
        // Sentence 7
        {
          segments: [
            { word: "“Here’s" },
            { word: "a" },
            { word: "photo" },
            { word: "of" },
            { word: "it.”" },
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
      prose: `Now the reporter is talking about the blue glass vase. “It's in a hundred pieces now,” he says. Janey looks at the photo of the vase, then she asks her mother, “Do you have any old bottles?” “No,” Mrs. Allen says. “That's all, Janey. But the newspaper recycling truck is coming today.” “Of course!” Janey says. “It's Friday!”`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-6", [
        // Sentence 1
        {
          segments: [
            { word: "Now" },
            { word: "the" },
            { word: "reporter" },
            { word: "is" },
            { word: "talking" },
            { word: "about" },
            { word: "the" },
            { word: "blue" },
            { word: "glass" },
            { word: "vase." },
          ],
          translation: "Agora o repórter está falando sobre o vaso de vidro azul.",
        },
        // Sentence 2
        {
          segments: [
            { word: "“It’s" },
            { word: "in" },
            { word: "a" },
            { word: "hundred" },
            { word: "pieces" },
            { word: "now,”" },
            { word: "he" },
            { word: "says." },
          ],
          translation: "“Agora ele está em cem pedaços”, ele diz.",
        },
        // Sentence 3
        {
          segments: [
            { word: "Janey" },
            { word: "looks" },
            { word: "at" },
            { word: "the" },
            { word: "photo" },
            { word: "of" },
            { word: "the" },
            { word: "vase," },
            { word: "then" },
            { word: "she" },
            { word: "asks" },
            { word: "her" },
            { word: "mother," },
            { word: "“Do" },
            { word: "you" },
            { word: "have" },
            { word: "any" },
            { word: "old" },
            { word: "bottles?”" },
          ],
          translation: "Janey olha para a foto do vaso e depois pergunta à mãe: “A senhora tem alguma garrafa velha?”",
        },
        // Sentence 4
        {
          segments: [
            { word: "“No,”" },
            { word: "Mrs." },
            { word: "Allen" },
            { word: "says." },
          ],
          translation: "“Não”, diz a Sra. Allen.",
        },
        // Sentence 5
        {
          segments: [
            { word: "“That’s" },
            { word: "all," },
            { word: "Janey." },
            { word: "But" },
            { word: "the" },
            { word: "newspaper" },
            { word: "recycling" },
            { word: "truck" },
            { word: "is" },
            { word: "coming" },
            { word: "today.”" },
          ],
          translation: "“É só isso, Janey. Mas o caminhão de reciclagem de jornal vem hoje.”",
        },
        // Sentence 6
        {
          segments: [
            { word: "“Of" },
            { word: "course!”" },
            { word: "Janey" },
            { word: "says." },
          ],
          translation: "“Claro!”, diz Janey.",
        },
        // Sentence 7
        {
          segments: [
            { word: "“It’s" },
            { word: "Friday!”" },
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
      prose: `Harry isn't in his room. He is talking on his telephone to a man in Seattle. The man wants the painting, but Harry isn't happy. “Five thousand dollars?” Harry says. “No! It's a million-dollar painting! ... What? ... No, I want fifty thousand, not five! ... What? ... The painting? Yes, I have it, and it's OK.”`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-7", [
        // Sentence 1
        {
          segments: [
            { word: "Harry" },
            { word: "isn’t" },
            { word: "in" },
            { word: "his" },
            { word: "room." },
          ],
          translation: "Harry não está no quarto dele.",
        },
        // Sentence 2
        {
          segments: [
            { word: "He" },
            { word: "is" },
            { word: "talking" },
            { word: "on" },
            { word: "his" },
            { word: "telephone" },
            { word: "to" },
            { word: "a" },
            { word: "man" },
            { word: "in" },
            { word: "Seattle." },
          ],
          translation: "Ele está falando ao telefone com um homem em Seattle.",
        },
        // Sentence 3
        {
          segments: [
            { word: "The" },
            { word: "man" },
            { word: "wants" },
            { word: "the" },
            { word: "painting," },
            { word: "but" },
            { word: "Harry" },
            { word: "isn’t" },
            { word: "happy." },
          ],
          translation: "O homem quer o quadro, mas Harry não está satisfeito.",
        },
        // Sentence 4
        {
          segments: [
            { word: "“Five" },
            { word: "thousand" },
            { word: "dollars?”" },
            { word: "Harry" },
            { word: "says." },
          ],
          translation: "“Cinco mil dólares?”, diz Harry.",
        },
        // Sentence 5
        {
          segments: [
            { word: "“No!" },
            { word: "It’s" },
            { word: "a" },
            { word: "million-dollar" },
            { word: "painting!" },
            { word: "..." },
            { word: "What?" },
            { word: "..." },
            { word: "No," },
            { word: "I" },
            { word: "want" },
            { word: "fifty" },
            { word: "thousand," },
            { word: "not" },
            { word: "five!" },
            { word: "..." },
            { word: "What?" },
            { word: "..." },
            { word: "The" },
            { word: "painting?" },
            { word: "Yes," },
            { word: "I" },
            { word: "have" },
            { word: "it," },
            { word: "and" },
            { word: "it’s" },
            { word: "OK.”" },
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
      prose: `Janey is looking for old newspapers. Early on Friday morning, she takes them from every room in the house. Then later, the newspaper recycling truck arrives. Janey opens Harry's door and looks into his room. She always takes his old newspapers or bottles for recycling. “Ah!” she thinks. “There's a newspaper under Harry's bed.”`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-8", [
        // Sentence 1
        {
          segments: [
            { word: "Janey" },
            { word: "is" },
            { word: "looking" },
            { word: "for" },
            { word: "old" },
            { word: "newspapers." },
          ],
          translation: "Janey está procurando jornais velhos.",
        },
        // Sentence 2
        {
          segments: [
            { word: "Early" },
            { word: "on" },
            { word: "Friday" },
            { word: "morning," },
            { word: "she" },
            { word: "takes" },
            { word: "them" },
            { word: "from" },
            { word: "every" },
            { word: "room" },
            { word: "in" },
            { word: "the" },
            { word: "house." },
          ],
          translation: "Bem cedo na sexta-feira, ela os tira de todos os quartos da casa.",
        },
        // Sentence 3
        {
          segments: [
            { word: "Then" },
            { word: "later," },
            { word: "the" },
            { word: "newspaper" },
            { word: "recycling" },
            { word: "truck" },
            { word: "arrives." },
          ],
          translation: "Mais tarde, o caminhão de reciclagem de jornal chega.",
        },
        // Sentence 4
        {
          segments: [
            { word: "Janey" },
            { word: "opens" },
            { word: "Harry’s" },
            { word: "door" },
            { word: "and" },
            { word: "looks" },
            { word: "into" },
            { word: "his" },
            { word: "room." },
          ],
          translation: "Janey abre a porta de Harry e olha para dentro do quarto dele.",
        },
        // Sentence 5
        {
          segments: [
            { word: "She" },
            { word: "always" },
            { word: "takes" },
            { word: "his" },
            { word: "old" },
            { word: "newspapers" },
            { word: "or" },
            { word: "bottles" },
            { word: "for" },
            { word: "recycling." },
          ],
          translation: "Ela sempre pega os jornais ou as garrafas velhas dele para reciclar.",
        },
        // Sentence 6
        {
          segments: [
            { word: "“Ah!”" },
            { word: "she" },
            { word: "thinks." },
          ],
          translation: "“Ah!”, ela pensa.",
        },
        // Sentence 7
        {
          segments: [
            { word: "“There’s" },
            { word: "a" },
            { word: "newspaper" },
            { word: "under" },
            { word: "Harry’s" },
            { word: "bed.”" },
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
      prose: `Janey puts the old newspapers into a black recycling box. She runs from the house and sees the truck. “Wait!” she says. And she quickly gives the box to one of the men. Harry is coming back to the house. He sees the recycling truck, and he sees Janey. “It's Friday!” he says. “The newspaper—! Oh, no!”`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-9", [
        // Sentence 1
        {
          segments: [
            { word: "Janey" },
            { word: "puts" },
            { word: "the" },
            { word: "old" },
            { word: "newspapers" },
            { word: "into" },
            { word: "a" },
            { word: "black" },
            { word: "recycling" },
            { word: "box." },
          ],
          translation: "Janey coloca os jornais velhos numa caixa preta de reciclagem.",
        },
        // Sentence 2
        {
          segments: [
            { word: "She" },
            { word: "runs" },
            { word: "from" },
            { word: "the" },
            { word: "house" },
            { word: "and" },
            { word: "sees" },
            { word: "the" },
            { word: "truck." },
          ],
          translation: "Ela corre para fora de casa e vê o caminhão.",
        },
        // Sentence 3
        {
          segments: [
            { word: "“Wait!”" },
            { word: "she" },
            { word: "says." },
          ],
          translation: "“Espera!”, ela diz.",
        },
        // Sentence 4
        {
          segments: [
            { word: "And" },
            { word: "she" },
            { word: "quickly" },
            { word: "gives" },
            { word: "the" },
            { word: "box" },
            { word: "to" },
            { word: "one" },
            { word: "of" },
            { word: "the" },
            { word: "men." },
          ],
          translation: "E ela entrega rapidamente a caixa a um dos homens.",
        },
        // Sentence 5
        {
          segments: [
            { word: "Harry" },
            { word: "is" },
            { word: "coming" },
            { word: "back" },
            { word: "to" },
            { word: "the" },
            { word: "house." },
          ],
          translation: "Harry está voltando para casa.",
        },
        // Sentence 6
        {
          segments: [
            { word: "He" },
            { word: "sees" },
            { word: "the" },
            { word: "recycling" },
            { word: "truck," },
            { word: "and" },
            { word: "he" },
            { word: "sees" },
            { word: "Janey." },
          ],
          translation: "Ele vê o caminhão de reciclagem e vê Janey.",
        },
        // Sentence 7
        {
          segments: [
            { word: "“It’s" },
            { word: "Friday!”" },
            { word: "he" },
            { word: "says." },
          ],
          translation: "“É sexta-feira!”, ele diz.",
        },
        // Sentence 8
        {
          segments: [
            { word: "“The" },
            { word: "newspaper—!" },
            { word: "Oh," },
            { word: "no!”" },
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
      prose: `Harry chases after the truck. “Wait! Wait!” he says. Janey watches him. “What is he doing?” she thinks. Harry jumps into the back of the truck. “I want my newspaper!” he says. “Where's my newspaper?” But there are thousands of newspapers in the truck.`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-10", [
        // Sentence 1
        {
          segments: [
            { word: "Harry" },
            { word: "chases" },
            { word: "after" },
            { word: "the" },
            { word: "truck." },
          ],
          translation: "Harry corre atrás do caminhão.",
        },
        // Sentence 2
        {
          segments: [
            { word: "“Wait!" },
            { word: "Wait!”" },
            { word: "he" },
            { word: "says." },
          ],
          translation: "“Espera! Espera!”, ele diz.",
        },
        // Sentence 3
        {
          segments: [
            { word: "Janey" },
            { word: "watches" },
            { word: "him." },
          ],
          translation: "Janey observa ele.",
        },
        // Sentence 4
        {
          segments: [
            { word: "“What" },
            { word: "is" },
            { word: "he" },
            { word: "doing?”" },
            { word: "she" },
            { word: "thinks." },
          ],
          translation: "“O que ele está fazendo?”, ela pensa.",
        },
        // Sentence 5
        {
          segments: [
            { word: "Harry" },
            { word: "jumps" },
            { word: "into" },
            { word: "the" },
            { word: "back" },
            { word: "of" },
            { word: "the" },
            { word: "truck." },
          ],
          translation: "Harry pula na parte de trás do caminhão.",
        },
        // Sentence 6
        {
          segments: [
            { word: "“I" },
            { word: "want" },
            { word: "my" },
            { word: "newspaper!”" },
            { word: "he" },
            { word: "says." },
          ],
          translation: "“Eu quero o meu jornal!”, ele diz.",
        },
        // Sentence 7
        {
          segments: [
            { word: "“Where’s" },
            { word: "my" },
            { word: "newspaper?”" },
          ],
          translation: "“Cadê o meu jornal?”",
        },
        // Sentence 8
        {
          segments: [
            { word: "But" },
            { word: "there" },
            { word: "are" },
            { word: "thousands" },
            { word: "of" },
            { word: "newspapers" },
            { word: "in" },
            { word: "the" },
            { word: "truck." },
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
      prose: `Janey walks quickly from the house to the truck. “Why is your newspaper important, Harry?” she asks. “It's two days old.” But Harry doesn't hear her. He is thinking, “My million-dollar painting! Where is it?” The men from the recycling truck are watching Harry, too. But now Janey is looking at Harry's shoe.`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-11", [
        // Sentence 1
        {
          segments: [
            { word: "Janey" },
            { word: "walks" },
            { word: "quickly" },
            { word: "from" },
            { word: "the" },
            { word: "house" },
            { word: "to" },
            { word: "the" },
            { word: "truck." },
          ],
          translation: "Janey caminha depressa de casa até o caminhão.",
        },
        // Sentence 2
        {
          segments: [
            { word: "“Why" },
            { word: "is" },
            { word: "your" },
            { word: "newspaper" },
            { word: "important," },
            { word: "Harry?”" },
            { word: "she" },
            { word: "asks." },
          ],
          translation: "“Por que o seu jornal é importante, Harry?”, ela pergunta.",
        },
        // Sentence 3
        {
          segments: [
            { word: "“It’s" },
            { word: "two" },
            { word: "days" },
            { word: "old.”" },
          ],
          translation: "“Ele já tem dois dias.”",
        },
        // Sentence 4
        {
          segments: [
            { word: "But" },
            { word: "Harry" },
            { word: "doesn’t" },
            { word: "hear" },
            { word: "her." },
          ],
          translation: "Mas Harry não a ouve.",
        },
        // Sentence 5
        {
          segments: [
            { word: "He" },
            { word: "is" },
            { word: "thinking," },
            { word: "“My" },
            { word: "million-dollar" },
            { word: "painting!" },
            { word: "Where" },
            { word: "is" },
            { word: "it?”" },
          ],
          translation: "Ele está pensando: “Meu quadro de um milhão de dólares! Onde ele está?”",
        },
        // Sentence 6
        {
          segments: [
            { word: "The" },
            { word: "men" },
            { word: "from" },
            { word: "the" },
            { word: "recycling" },
            { word: "truck" },
            { word: "are" },
            { word: "watching" },
            { word: "Harry," },
            { word: "too." },
          ],
          translation: "Os homens do caminhão de reciclagem também estão olhando para Harry.",
        },
        // Sentence 7
        {
          segments: [
            { word: "But" },
            { word: "now" },
            { word: "Janey" },
            { word: "is" },
            { word: "looking" },
            { word: "at" },
            { word: "Harry’s" },
            { word: "shoe." },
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
      prose: `“There's some blue glass in Harry's shoe,” Janey thinks. “Where—? Oh!” Suddenly, she remembers the photo of the blue glass vase on the TV. She looks again at the piece of glass in Harry's shoe. “Is it from the vase in the art gallery?” she thinks. “Is Harry Black the thief?”`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-12", [
        // Sentence 1
        {
          segments: [
            { word: "“There’s" },
            { word: "some" },
            { word: "blue" },
            { word: "glass" },
            { word: "in" },
            { word: "Harry’s" },
            { word: "shoe,”" },
            { word: "Janey" },
            { word: "thinks." },
          ],
          translation: "“Tem um pouco de vidro azul no sapato do Harry”, pensa Janey.",
        },
        // Sentence 2
        {
          segments: [
            { word: "“Where—?" },
            { word: "Oh!”" },
          ],
          translation: "“De onde—? Ah!”",
        },
        // Sentence 3
        {
          segments: [
            { word: "Suddenly," },
            { word: "she" },
            { word: "remembers" },
            { word: "the" },
            { word: "photo" },
            { word: "of" },
            { word: "the" },
            { word: "blue" },
            { word: "glass" },
            { word: "vase" },
            { word: "on" },
            { word: "the" },
            { word: "TV." },
            { word: "She" },
            { word: "looks" },
            { word: "again" },
            { word: "at" },
            { word: "the" },
            { word: "piece" },
            { word: "of" },
            { word: "glass" },
            { word: "in" },
            { word: "Harry’s" },
            { word: "shoe." },
          ],
          translation: "De repente, ela se lembra da foto do vaso de vidro azul na TV. Ela olha de novo para o pedaço de vidro no sapato de Harry.",
        },
        // Sentence 4
        {
          segments: [
            { word: "“Is" },
            { word: "it" },
            { word: "from" },
            { word: "the" },
            { word: "vase" },
            { word: "in" },
            { word: "the" },
            { word: "art" },
            { word: "gallery?”" },
            { word: "she" },
            { word: "thinks." },
          ],
          translation: "“Será que é do vaso da galeria de arte?”, ela pensa.",
        },
        // Sentence 5
        {
          segments: [
            { word: "“Is" },
            { word: "Harry" },
            { word: "Black" },
            { word: "the" },
            { word: "thief?”" },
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
      prose: `The men from the recycling truck are angry. “We're going now,” they are saying. “We're late.” “But I want my newspaper!” Harry says. In the house, Janey is talking to the police on the telephone. “Maybe I'm wrong,” she is saying. “But there's blue glass in his shoe ... What? ... Yes, he's looking for the newspaper now.”`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-13", [
        // Sentence 1
        {
          segments: [
            { word: "The" },
            { word: "men" },
            { word: "from" },
            { word: "the" },
            { word: "recycling" },
            { word: "truck" },
            { word: "are" },
            { word: "angry." },
          ],
          translation: "Os homens do caminhão de reciclagem estão com raiva.",
        },
        // Sentence 2
        {
          segments: [
            { word: "“We’re" },
            { word: "going" },
            { word: "now,”" },
            { word: "they" },
            { word: "are" },
            { word: "saying." },
          ],
          translation: "“A gente já vai indo”, eles dizem.",
        },
        // Sentence 3
        {
          segments: [
            { word: "“We’re" },
            { word: "late.”" },
          ],
          translation: "“Estamos atrasados.”",
        },
        // Sentence 4
        {
          segments: [
            { word: "“But" },
            { word: "I" },
            { word: "want" },
            { word: "my" },
            { word: "newspaper!”" },
            { word: "Harry" },
            { word: "says." },
          ],
          translation: "“Mas eu quero o meu jornal!”, diz Harry.",
        },
        // Sentence 5
        {
          segments: [
            { word: "In" },
            { word: "the" },
            { word: "house," },
            { word: "Janey" },
            { word: "is" },
            { word: "talking" },
            { word: "to" },
            { word: "the" },
            { word: "police" },
            { word: "on" },
            { word: "the" },
            { word: "telephone." },
          ],
          translation: "Em casa, Janey está falando com a polícia ao telefone.",
        },
        // Sentence 6
        {
          segments: [
            { word: "“Maybe" },
            { word: "I’m" },
            { word: "wrong,”" },
            { word: "she" },
            { word: "is" },
            { word: "saying." },
          ],
          translation: "“Talvez eu esteja enganada”, ela diz.",
        },
        // Sentence 7
        {
          segments: [
            { word: "“But" },
            { word: "there’s" },
            { word: "blue" },
            { word: "glass" },
            { word: "in" },
            { word: "his" },
            { word: "shoe" },
            { word: "..." },
            { word: "What?" },
            { word: "..." },
            { word: "Yes," },
            { word: "he’s" },
            { word: "looking" },
            { word: "for" },
            { word: "the" },
            { word: "newspaper" },
            { word: "now.”" },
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
      prose: `Two policemen arrive quickly. “Let's look at your shoe,” they say to Harry. Harry doesn't understand. “What's wrong?” he asks. One of the policemen takes the glass from Harry's shoe. “This is a very expensive piece of glass,” he says. “From a very expensive vase. Remember?” Suddenly, Harry understands. “Oh, no!” he says.`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-14", [
        // Sentence 1
        {
          segments: [
            { word: "Two" },
            { word: "policemen" },
            { word: "arrive" },
            { word: "quickly." },
          ],
          translation: "Dois policiais chegam depressa.",
        },
        // Sentence 2
        {
          segments: [
            { word: "“Let’s" },
            { word: "look" },
            { word: "at" },
            { word: "your" },
            { word: "shoe,”" },
            { word: "they" },
            { word: "say" },
            { word: "to" },
            { word: "Harry." },
          ],
          translation: "“Vamos dar uma olhada no seu sapato”, eles dizem a Harry.",
        },
        // Sentence 3
        {
          segments: [
            { word: "Harry" },
            { word: "doesn’t" },
            { word: "understand." },
          ],
          translation: "Harry não entende.",
        },
        // Sentence 4
        {
          segments: [
            { word: "“What’s" },
            { word: "wrong?”" },
            { word: "he" },
            { word: "asks." },
          ],
          translation: "“O que há de errado?”, ele pergunta.",
        },
        // Sentence 5
        {
          segments: [
            { word: "One" },
            { word: "of" },
            { word: "the" },
            { word: "policemen" },
            { word: "takes" },
            { word: "the" },
            { word: "glass" },
            { word: "from" },
            { word: "Harry’s" },
            { word: "shoe." },
          ],
          translation: "Um dos policiais tira o vidro do sapato de Harry.",
        },
        // Sentence 6
        {
          segments: [
            { word: "“This" },
            { word: "is" },
            { word: "a" },
            { word: "very" },
            { word: "expensive" },
            { word: "piece" },
            { word: "of" },
            { word: "glass,”" },
            { word: "he" },
            { word: "says." },
          ],
          translation: "“Este é um pedaço de vidro muito caro”, ele diz.",
        },
        // Sentence 7
        {
          segments: [
            { word: "“From" },
            { word: "a" },
            { word: "very" },
            { word: "expensive" },
            { word: "vase." },
            { word: "Remember?”" },
          ],
          translation: "“De um vaso muito caro. Lembra?”",
        },
        // Sentence 8
        {
          segments: [
            { word: "Suddenly," },
            { word: "Harry" },
            { word: "understands." },
          ],
          translation: "De repente, Harry entende.",
        },
        // Sentence 9
        {
          segments: [
            { word: "“Oh," },
            { word: "no!”" },
            { word: "he" },
            { word: "says." },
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
      prose: `Police cars and policemen arrive. The men look in the truck for the million-dollar painting. Later, they find the right newspaper — and they find the painting. “Good work, Janey,” one of the policemen says. “And there's a reward.” “Maybe I can buy a painting with the reward!” Janey says. “I like pictures!”`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-15", [
        // Sentence 1
        {
          segments: [
            { word: "Police" },
            { word: "cars" },
            { word: "and" },
            { word: "policemen" },
            { word: "arrive." },
          ],
          translation: "Carros de polícia e policiais chegam.",
        },
        // Sentence 2
        {
          segments: [
            { word: "The" },
            { word: "men" },
            { word: "look" },
            { word: "in" },
            { word: "the" },
            { word: "truck" },
            { word: "for" },
            { word: "the" },
            { word: "million-dollar" },
            { word: "painting." },
          ],
          translation: "Os homens procuram o quadro de um milhão de dólares no caminhão.",
        },
        // Sentence 3
        {
          segments: [
            { word: "Later," },
            { word: "they" },
            { word: "find" },
            { word: "the" },
            { word: "right" },
            { word: "newspaper" },
            { word: "—" },
            { word: "and" },
            { word: "they" },
            { word: "find" },
            { word: "the" },
            { word: "painting." },
          ],
          translation: "Mais tarde, eles encontram o jornal certo — e encontram o quadro.",
        },
        // Sentence 4
        {
          segments: [
            { word: "“Good" },
            { word: "work," },
            { word: "Janey,”" },
            { word: "one" },
            { word: "of" },
            { word: "the" },
            { word: "policemen" },
            { word: "says." },
          ],
          translation: "“Bom trabalho, Janey”, diz um dos policiais.",
        },
        // Sentence 5
        {
          segments: [
            { word: "“And" },
            { word: "there’s" },
            { word: "a" },
            { word: "reward.”" },
          ],
          translation: "“E tem uma recompensa.”",
        },
        // Sentence 6
        {
          segments: [
            { word: "“Maybe" },
            { word: "I" },
            { word: "can" },
            { word: "buy" },
            { word: "a" },
            { word: "painting" },
            { word: "with" },
            { word: "the" },
            { word: "reward!”" },
            { word: "Janey" },
            { word: "says." },
          ],
          translation: "“Talvez eu possa comprar um quadro com a recompensa!”, diz Janey.",
        },
        // Sentence 7
        {
          segments: [
            { word: "“I" },
            { word: "like" },
            { word: "pictures!”" },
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
