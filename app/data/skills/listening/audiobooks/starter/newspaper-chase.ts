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
        {
          segments: [
            { text: "The time is", start: 0 },
            { text: "one o’clock in", start: 1.59 },
            { text: "the morning.", start: 3.3 },
          ],
          // Tradução
          translation: "É uma hora da manhã.",
        },
        {
          segments: [
            { text: "The place is", start: 0 },
            { text: "the Ritesville town", start: 1.65 },
            { text: "art gallery.", start: 3.72 },
          ],
          // Tradução
          translation: "O lugar é a galeria de arte da cidade de Ritesville.",
        },
        {
          segments: [
            { text: "A window opens", start: 0 },
            { text: "and a man", start: 1.77 },
            { text: "comes in.", start: 3.24 },
          ],
          // Tradução
          translation: "Uma janela se abre e um homem entra.",
        },
        {
          segments: [
            { text: "His name is", start: 0 },
            { text: "Harry Black, and", start: 1.59 },
            { text: "he is a", start: 3.42 },
            { text: "thief.", start: 4.77 },
          ],
          // Tradução
          translation: "O nome dele é Harry Black, e ele é um ladrão.",
        },
        {
          segments: [
            { text: "It is dark", start: 0 },
            { text: "in the art", start: 1.53 },
            { text: "gallery, but Harry", start: 3.06 },
            { text: "has a light.", start: 5.01 },
          ],
          // Tradução
          translation: "Está escuro na galeria de arte, mas Harry tem uma lanterna.",
        },
        {
          segments: [
            { text: "He looks across", start: 0 },
            { text: "the room at", start: 1.83 },
            { text: "a painting.", start: 3.42 },
          ],
          // Tradução
          translation: "Ele olha através da sala para um quadro.",
        },
        {
          segments: [
            { text: "“There it is!”", start: 0 },
            { text: "he says.", start: 1.59 },
          ],
          // Tradução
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
        {
          segments: [
            { text: "Harry moves quickly", start: 0 },
            { text: "across the room.", start: 2.07 },
          ],
          // Tradução
          translation: "Harry atravessa a sala depressa.",
        },
        {
          segments: [
            { text: "He stands and", start: 0 },
            { text: "looks at the", start: 1.71 },
            { text: "painting.", start: 3.36 },
          ],
          // Tradução
          translation: "Ele para e fica olhando para o quadro.",
        },
        {
          segments: [
            { text: "“A million dollars", start: 0 },
            { text: "for this?” he", start: 1.95 },
            { text: "thinks.", start: 3.54 },
          ],
          // Tradução
          translation: "“Um milhão de dólares por isso?”, ele pensa.",
        },
        {
          segments: [
            { text: "“I don’t understand", start: 0 },
            { text: "it.”", start: 1.95 },
          ],
          // Tradução
          translation: "“Não entendo isso.”",
        },
        {
          segments: [
            { text: "But he takes", start: 0 },
            { text: "a knife from", start: 1.65 },
            { text: "his coat.", start: 3.3 },
          ],
          // Tradução
          translation: "Mas ele tira uma faca do casaco.",
        },
        {
          segments: [
            { text: "Then he takes", start: 0 },
            { text: "the painting very,", start: 1.71 },
            { text: "very slowly from", start: 4.06 },
            { text: "its frame.", start: 5.95 },
          ],
          // Tradução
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
        {
          segments: [
            { text: "Harry goes back", start: 0 },
            { text: "across the room", start: 1.83 },
            { text: "to the window,", start: 3.66 },
            { text: "but he walks", start: 5.77 },
            { text: "into a table.", start: 7.42 },
          ],
          // Tradução
          translation: "Harry volta pela sala até a janela, mas esbarra numa mesa.",
        },
        {
          segments: [
            { text: "There is a", start: 0 },
            { text: "beautiful blue glass", start: 1.53 },
            { text: "vase on the", start: 3.66 },
            { text: "table.", start: 5.25 },
          ],
          // Tradução
          translation: "Há um belo vaso de vidro azul sobre a mesa.",
        },
        {
          segments: [
            { text: "It falls on", start: 0 },
            { text: "the floor and", start: 1.59 },
            { text: "breaks into a", start: 3.3 },
            { text: "hundred pieces.", start: 5.01 },
          ],
          // Tradução
          translation: "Ele cai no chão e se quebra em cem pedaços.",
        },
        {
          segments: [
            { text: "Harry smiles.", start: 0 },
          ],
          // Tradução
          translation: "Harry sorri.",
        },
        {
          segments: [
            { text: "“Is that a", start: 0 },
            { text: "million-dollar vase?” he", start: 1.47 },
            { text: "thinks.", start: 3.66 },
          ],
          // Tradução
          translation: "“Esse é o vaso de um milhão de dólares?”, ele pensa.",
        },
        {
          segments: [
            { text: "“It isn’t now!”", start: 0 },
          ],
          // Tradução
          translation: "“Agora não é mais!”",
        },
        {
          segments: [
            { text: "He runs across", start: 0 },
            { text: "the pieces of", start: 1.77 },
            { text: "glass to the", start: 3.48 },
            { text: "window.", start: 5.13 },
          ],
          // Tradução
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
        {
          segments: [
            { text: "Harry has a", start: 0 },
            { text: "room in Mrs.", start: 1.59 },
            { text: "Allen’s rooming house.", start: 3.53 },
          ],
          // Tradução
          translation: "Harry tem um quarto na pensão da Sra. Allen.",
        },
        {
          segments: [
            { text: "He goes quietly", start: 0 },
            { text: "up to his", start: 1.83 },
            { text: "room and closes", start: 3.3 },
            { text: "the door.", start: 5.13 },
          ],
          // Tradução
          translation: "Ele sobe silenciosamente até o quarto e fecha a porta.",
        },
        {
          segments: [
            { text: "Mrs. Allen and", start: 0 },
            { text: "her daughter, Janey,", start: 1.71 },
            { text: "are sleeping.", start: 4.12 },
          ],
          // Tradução
          translation: "A Sra. Allen e sua filha, Janey, estão dormindo.",
        },
        {
          segments: [
            { text: "They don’t hear", start: 0 },
            { text: "him.", start: 1.77 },
          ],
          // Tradução
          translation: "Eles não o ouvem.",
        },
        {
          segments: [
            { text: "In his room,", start: 0 },
            { text: "Harry takes the", start: 1.99 },
            { text: "painting from his", start: 3.82 },
            { text: "bag.", start: 5.77 },
          ],
          // Tradução
          translation: "No quarto, Harry tira o quadro da bolsa.",
        },
        {
          segments: [
            { text: "He puts it", start: 0 },
            { text: "in a newspaper,", start: 1.53 },
            { text: "then he puts", start: 3.7 },
            { text: "the newspaper under", start: 5.35 },
            { text: "his bed.", start: 7.42 },
          ],
          // Tradução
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
        {
          segments: [
            { text: "In the morning,", start: 0 },
            { text: "Janey Allen is", start: 2.17 },
            { text: "in the kitchen.", start: 3.94 },
          ],
          // Tradução
          translation: "De manhã, Janey Allen está na cozinha.",
        },
        {
          segments: [
            { text: "She is putting", start: 0 },
            { text: "old bottles into", start: 1.77 },
            { text: "a box.", start: 3.66 },
          ],
          // Tradução
          translation: "Ela está colocando garrafas velhas numa caixa.",
        },
        {
          segments: [
            { text: "“Recycling is important,”", start: 0 },
            { text: "Janey thinks.", start: 2.25 },
          ],
          // Tradução
          translation: "“Reciclar é importante”, pensa Janey.",
        },
        {
          segments: [
            { text: "On the TV,", start: 0 },
            { text: "a reporter is", start: 1.87 },
            { text: "at the Ritesville", start: 3.58 },
            { text: "Art Gallery.", start: 5.53 },
          ],
          // Tradução
          translation: "Na TV, um repórter está na Galeria de Arte de Ritesville.",
        },
        {
          segments: [
            { text: "He is talking", start: 0 },
            { text: "about the painting.", start: 1.71 },
          ],
          // Tradução
          translation: "Ele está falando sobre o quadro.",
        },
        {
          segments: [
            { text: "“It’s a million-dollar", start: 0 },
            { text: "painting,” he is", start: 2.07 },
            { text: "saying.", start: 3.84 },
          ],
          // Tradução
          translation: "“É um quadro de um milhão de dólares”, ele diz.",
        },
        {
          segments: [
            { text: "“Here’s a photo", start: 0 },
            { text: "of it.”", start: 1.71 },
          ],
          // Tradução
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
        {
          segments: [
            { text: "Now the reporter", start: 0 },
            { text: "is talking about", start: 1.89 },
            { text: "the blue glass", start: 3.78 },
            { text: "vase.", start: 5.55 },
          ],
          // Tradução
          translation: "Agora o repórter está falando sobre o vaso de vidro azul.",
        },
        {
          segments: [
            { text: "“It’s in a", start: 0 },
            { text: "hundred pieces now,”", start: 1.41 },
            { text: "he says.", start: 3.42 },
          ],
          // Tradução
          translation: "“Agora ele está em cem pedaços”, ele diz.",
        },
        {
          segments: [
            { text: "Janey looks at", start: 0 },
            { text: "the photo of", start: 1.77 },
            { text: "the vase, then", start: 3.42 },
            { text: "she asks her", start: 5.13 },
            { text: "mother, “Do you", start: 6.78 },
            { text: "have any old", start: 8.49 },
            { text: "bottles?”", start: 10.14 },
          ],
          // Tradução
          translation: "Janey olha para a foto do vaso e depois pergunta à mãe: “A senhora tem alguma garrafa velha?”",
        },
        {
          segments: [
            { text: "“No,” Mrs. Allen", start: 0 },
            { text: "says.", start: 1.65 },
          ],
          // Tradução
          translation: "“Não”, diz a Sra. Allen.",
        },
        {
          segments: [
            { text: "“That’s all, Janey.", start: 0 },
            { text: "But the newspaper", start: 2.18 },
            { text: "recycling truck is", start: 4.13 },
            { text: "coming today.”", start: 6.14 },
          ],
          // Tradução
          translation: "“É só isso, Janey. Mas o caminhão de reciclagem de jornal vem hoje.”",
        },
        {
          segments: [
            { text: "“Of course!” Janey", start: 0 },
            { text: "says.", start: 1.83 },
          ],
          // Tradução
          translation: "“Claro!”, diz Janey.",
        },
        {
          segments: [
            { text: "“It’s Friday!”", start: 0 },
          ],
          // Tradução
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
        {
          segments: [
            { text: "Harry isn’t in", start: 0 },
            { text: "his room.", start: 1.71 },
          ],
          // Tradução
          translation: "Harry não está no quarto dele.",
        },
        {
          segments: [
            { text: "He is talking", start: 0 },
            { text: "on his telephone", start: 1.71 },
            { text: "to a man", start: 3.6 },
            { text: "in Seattle.", start: 5.01 },
          ],
          // Tradução
          translation: "Ele está falando ao telefone com um homem em Seattle.",
        },
        {
          segments: [
            { text: "The man wants", start: 0 },
            { text: "the painting, but", start: 1.71 },
            { text: "Harry isn’t happy.", start: 3.6 },
          ],
          // Tradução
          translation: "O homem quer o quadro, mas Harry não está satisfeito.",
        },
        {
          segments: [
            { text: "“Five thousand dollars?”", start: 0 },
            { text: "Harry says.", start: 2.19 },
          ],
          // Tradução
          translation: "“Cinco mil dólares?”, diz Harry.",
        },
        {
          segments: [
            { text: "“No! It’s a", start: 0 },
            { text: "million-dollar painting! ...", start: 1.41 },
            { text: "What? ... No,", start: 4.07 },
            { text: "I want fifty", start: 5.88 },
            { text: "thousand, not five!", start: 7.53 },
            { text: "... What? ...", start: 9.83 },
            { text: "The painting? Yes,", start: 11.47 },
            { text: "I have it,", start: 13.76 },
            { text: "and it’s OK.”", start: 15.63 },
          ],
          // Tradução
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
        {
          segments: [
            { text: "Janey is looking", start: 0 },
            { text: "for old newspapers.", start: 1.89 },
          ],
          // Tradução
          translation: "Janey está procurando jornais velhos.",
        },
        {
          segments: [
            { text: "Early on Friday", start: 0 },
            { text: "morning, she takes", start: 1.83 },
            { text: "them from every", start: 3.78 },
            { text: "room in the", start: 5.61 },
            { text: "house.", start: 7.2 },
          ],
          // Tradução
          translation: "Bem cedo na sexta-feira, ela os tira de todos os quartos da casa.",
        },
        {
          segments: [
            { text: "Then later, the", start: 0 },
            { text: "newspaper recycling truck", start: 1.77 },
            { text: "arrives.", start: 4.2 },
          ],
          // Tradução
          translation: "Mais tarde, o caminhão de reciclagem de jornal chega.",
        },
        {
          segments: [
            { text: "Janey opens Harry’s", start: 0 },
            { text: "door and looks", start: 2.01 },
            { text: "into his room.", start: 3.78 },
          ],
          // Tradução
          translation: "Janey abre a porta de Harry e olha para dentro do quarto dele.",
        },
        {
          segments: [
            { text: "She always takes", start: 0 },
            { text: "his old newspapers", start: 1.89 },
            { text: "or bottles for", start: 3.9 },
            { text: "recycling.", start: 5.67 },
          ],
          // Tradução
          translation: "Ela sempre pega os jornais ou as garrafas velhas dele para reciclar.",
        },
        {
          segments: [
            { text: "“Ah!” she thinks.", start: 0 },
          ],
          // Tradução
          translation: "“Ah!”, ela pensa.",
        },
        {
          segments: [
            { text: "“There’s a newspaper", start: 0 },
            { text: "under Harry’s bed.”", start: 2.01 },
          ],
          // Tradução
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
        {
          segments: [
            { text: "Janey puts the", start: 0 },
            { text: "old newspapers into", start: 1.77 },
            { text: "a black recycling", start: 3.84 },
            { text: "box.", start: 5.79 },
          ],
          // Tradução
          translation: "Janey coloca os jornais velhos numa caixa preta de reciclagem.",
        },
        {
          segments: [
            { text: "She runs from", start: 0 },
            { text: "the house and", start: 1.71 },
            { text: "sees the truck.", start: 3.42 },
          ],
          // Tradução
          translation: "Ela corre para fora de casa e vê o caminhão.",
        },
        {
          segments: [
            { text: "“Wait!” she says.", start: 0 },
          ],
          // Tradução
          translation: "“Espera!”, ela diz.",
        },
        {
          segments: [
            { text: "And she quickly", start: 0 },
            { text: "gives the box", start: 1.83 },
            { text: "to one of", start: 3.54 },
            { text: "the men.", start: 5.01 },
          ],
          // Tradução
          translation: "E ela entrega rapidamente a caixa a um dos homens.",
        },
        {
          segments: [
            { text: "Harry is coming", start: 0 },
            { text: "back to the", start: 1.83 },
            { text: "house.", start: 3.42 },
          ],
          // Tradução
          translation: "Harry está voltando para casa.",
        },
        {
          segments: [
            { text: "He sees the", start: 0 },
            { text: "recycling truck, and", start: 1.59 },
            { text: "he sees Janey.", start: 3.66 },
          ],
          // Tradução
          translation: "Ele vê o caminhão de reciclagem e vê Janey.",
        },
        {
          segments: [
            { text: "“It’s Friday!” he", start: 0 },
            { text: "says.", start: 1.71 },
          ],
          // Tradução
          translation: "“É sexta-feira!”, ele diz.",
        },
        {
          segments: [
            { text: "“The newspaper—! Oh,", start: 0 },
            { text: "no!”", start: 2.29 },
          ],
          // Tradução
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
        {
          segments: [
            { text: "Harry chases after", start: 0 },
            { text: "the truck.", start: 2.01 },
          ],
          // Tradução
          translation: "Harry corre atrás do caminhão.",
        },
        {
          segments: [
            { text: "“Wait! Wait!” he", start: 0 },
            { text: "says.", start: 1.65 },
          ],
          // Tradução
          translation: "“Espera! Espera!”, ele diz.",
        },
        {
          segments: [
            { text: "Janey watches him.", start: 0 },
          ],
          // Tradução
          translation: "Janey observa ele.",
        },
        {
          segments: [
            { text: "“What is he", start: 0 },
            { text: "doing?” she thinks.", start: 1.53 },
          ],
          // Tradução
          translation: "“O que ele está fazendo?”, ela pensa.",
        },
        {
          segments: [
            { text: "Harry jumps into", start: 0 },
            { text: "the back of", start: 1.89 },
            { text: "the truck.", start: 3.48 },
          ],
          // Tradução
          translation: "Harry pula na parte de trás do caminhão.",
        },
        {
          segments: [
            { text: "“I want my", start: 0 },
            { text: "newspaper!” he says.", start: 1.47 },
          ],
          // Tradução
          translation: "“Eu quero o meu jornal!”, ele diz.",
        },
        {
          segments: [
            { text: "“Where’s my newspaper?”", start: 0 },
          ],
          // Tradução
          translation: "“Cadê o meu jornal?”",
        },
        {
          segments: [
            { text: "But there are", start: 0 },
            { text: "thousands of newspapers", start: 1.71 },
            { text: "in the truck.", start: 4.02 },
          ],
          // Tradução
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
        {
          segments: [
            { text: "Janey walks quickly", start: 0 },
            { text: "from the house", start: 2.07 },
            { text: "to the truck.", start: 3.84 },
          ],
          // Tradução
          translation: "Janey caminha depressa de casa até o caminhão.",
        },
        {
          segments: [
            { text: "“Why is your", start: 0 },
            { text: "newspaper important, Harry?”", start: 1.59 },
            { text: "she asks.", start: 4.02 },
          ],
          // Tradução
          translation: "“Por que o seu jornal é importante, Harry?”, ela pergunta.",
        },
        {
          segments: [
            { text: "“It’s two days", start: 0 },
            { text: "old.”", start: 1.65 },
          ],
          // Tradução
          translation: "“Ele já tem dois dias.”",
        },
        {
          segments: [
            { text: "But Harry doesn’t", start: 0 },
            { text: "hear her.", start: 1.89 },
          ],
          // Tradução
          translation: "Mas Harry não a ouve.",
        },
        {
          segments: [
            { text: "He is thinking,", start: 0 },
            { text: "“My million-dollar painting!", start: 2.17 },
            { text: "Where is it?”", start: 4.95 },
          ],
          // Tradução
          translation: "Ele está pensando: “Meu quadro de um milhão de dólares! Onde ele está?”",
        },
        {
          segments: [
            { text: "The men from", start: 0 },
            { text: "the recycling truck", start: 1.65 },
            { text: "are watching Harry,", start: 3.72 },
            { text: "too.", start: 6.13 },
          ],
          // Tradução
          translation: "Os homens do caminhão de reciclagem também estão olhando para Harry.",
        },
        {
          segments: [
            { text: "But now Janey", start: 0 },
            { text: "is looking at", start: 1.71 },
            { text: "Harry’s shoe.", start: 3.42 },
          ],
          // Tradução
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
        {
          segments: [
            { text: "“There’s some blue", start: 0 },
            { text: "glass in Harry’s", start: 1.89 },
            { text: "shoe,” Janey thinks.", start: 3.72 },
          ],
          // Tradução
          translation: "“Tem um pouco de vidro azul no sapato do Harry”, pensa Janey.",
        },
        {
          segments: [
            { text: "“Where—? Oh!”", start: 0 },
          ],
          // Tradução
          translation: "“De onde—? Ah!”",
        },
        {
          segments: [
            { text: "Suddenly, she remembers", start: 0 },
            { text: "the photo of", start: 2.25 },
            { text: "the blue glass", start: 3.9 },
            { text: "vase on the", start: 5.67 },
            { text: "TV. She looks", start: 7.26 },
            { text: "again at the", start: 8.91 },
            { text: "piece of glass", start: 10.56 },
            { text: "in Harry’s shoe.", start: 12.33 },
          ],
          // Tradução
          translation: "De repente, ela se lembra da foto do vaso de vidro azul na TV. Ela olha de novo para o pedaço de vidro no sapato de Harry.",
        },
        {
          segments: [
            { text: "“Is it from", start: 0 },
            { text: "the vase in", start: 1.53 },
            { text: "the art gallery?”", start: 3.12 },
            { text: "she thinks.", start: 4.95 },
          ],
          // Tradução
          translation: "“Será que é do vaso da galeria de arte?”, ela pensa.",
        },
        {
          segments: [
            { text: "“Is Harry Black", start: 0 },
            { text: "the thief?”", start: 1.77 },
          ],
          // Tradução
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
        {
          segments: [
            { text: "The men from", start: 0 },
            { text: "the recycling truck", start: 1.65 },
            { text: "are angry.", start: 3.72 },
          ],
          // Tradução
          translation: "Os homens do caminhão de reciclagem estão com raiva.",
        },
        {
          segments: [
            { text: "“We’re going now,”", start: 0 },
            { text: "they are saying.", start: 1.77 },
          ],
          // Tradução
          translation: "“A gente já vai indo”, eles dizem.",
        },
        {
          segments: [
            { text: "“We’re late.”", start: 0 },
          ],
          // Tradução
          translation: "“Estamos atrasados.”",
        },
        {
          segments: [
            { text: "“But I want", start: 0 },
            { text: "my newspaper!” Harry", start: 1.53 },
            { text: "says.", start: 3.54 },
          ],
          // Tradução
          translation: "“Mas eu quero o meu jornal!”, diz Harry.",
        },
        {
          segments: [
            { text: "In the house,", start: 0 },
            { text: "Janey is talking", start: 2.05 },
            { text: "to the police", start: 3.94 },
            { text: "on the telephone.", start: 5.65 },
          ],
          // Tradução
          translation: "Em casa, Janey está falando com a polícia ao telefone.",
        },
        {
          segments: [
            { text: "“Maybe I’m wrong,”", start: 0 },
            { text: "she is saying.", start: 1.77 },
          ],
          // Tradução
          translation: "“Talvez eu esteja enganada”, ela diz.",
        },
        {
          segments: [
            { text: "“But there’s blue", start: 0 },
            { text: "glass in his", start: 1.83 },
            { text: "shoe ... What?", start: 3.48 },
            { text: "... Yes, he’s", start: 5.36 },
            { text: "looking for the", start: 6.77 },
            { text: "newspaper now.”", start: 8.6 },
          ],
          // Tradução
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
        {
          segments: [
            { text: "Two policemen arrive", start: 0 },
            { text: "quickly.", start: 2.13 },
          ],
          // Tradução
          translation: "Dois policiais chegam depressa.",
        },
        {
          segments: [
            { text: "“Let’s look at", start: 0 },
            { text: "your shoe,” they", start: 1.65 },
            { text: "say to Harry.", start: 3.42 },
          ],
          // Tradução
          translation: "“Vamos dar uma olhada no seu sapato”, eles dizem a Harry.",
        },
        {
          segments: [
            { text: "Harry doesn’t understand.", start: 0 },
          ],
          // Tradução
          translation: "Harry não entende.",
        },
        {
          segments: [
            { text: "“What’s wrong?” he", start: 0 },
            { text: "asks.", start: 1.77 },
          ],
          // Tradução
          translation: "“O que há de errado?”, ele pergunta.",
        },
        {
          segments: [
            { text: "One of the", start: 0 },
            { text: "policemen takes the", start: 1.53 },
            { text: "glass from Harry’s", start: 3.6 },
            { text: "shoe.", start: 5.55 },
          ],
          // Tradução
          translation: "Um dos policiais tira o vidro do sapato de Harry.",
        },
        {
          segments: [
            { text: "“This is a", start: 0 },
            { text: "very expensive piece", start: 1.47 },
            { text: "of glass,” he", start: 3.6 },
            { text: "says.", start: 5.19 },
          ],
          // Tradução
          translation: "“Este é um pedaço de vidro muito caro”, ele diz.",
        },
        {
          segments: [
            { text: "“From a very", start: 0 },
            { text: "expensive vase. Remember?”", start: 1.59 },
          ],
          // Tradução
          translation: "“De um vaso muito caro. Lembra?”",
        },
        {
          segments: [
            { text: "Suddenly, Harry understands.", start: 0 },
          ],
          // Tradução
          translation: "De repente, Harry entende.",
        },
        {
          segments: [
            { text: "“Oh, no!” he", start: 0 },
            { text: "says.", start: 1.41 },
          ],
          // Tradução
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
        {
          segments: [
            { text: "Police cars and", start: 0 },
            { text: "policemen arrive.", start: 1.83 },
          ],
          // Tradução
          translation: "Carros de polícia e policiais chegam.",
        },
        {
          segments: [
            { text: "The men look", start: 0 },
            { text: "in the truck", start: 1.65 },
            { text: "for the million-dollar", start: 3.3 },
            { text: "painting.", start: 5.49 },
          ],
          // Tradução
          translation: "Os homens procuram o quadro de um milhão de dólares no caminhão.",
        },
        {
          segments: [
            { text: "Later, they find", start: 0 },
            { text: "the right newspaper", start: 1.83 },
            { text: "— and they", start: 3.9 },
            { text: "find the painting.", start: 5.37 },
          ],
          // Tradução
          translation: "Mais tarde, eles encontram o jornal certo — e encontram o quadro.",
        },
        {
          segments: [
            { text: "“Good work, Janey,”", start: 0 },
            { text: "one of the", start: 1.83 },
            { text: "policemen says.", start: 3.36 },
          ],
          // Tradução
          translation: "“Bom trabalho, Janey”, diz um dos policiais.",
        },
        {
          segments: [
            { text: "“And there’s a", start: 0 },
            { text: "reward.”", start: 1.65 },
          ],
          // Tradução
          translation: "“E tem uma recompensa.”",
        },
        {
          segments: [
            { text: "“Maybe I can", start: 0 },
            { text: "buy a painting", start: 1.59 },
            { text: "with the reward!”", start: 3.36 },
            { text: "Janey says.", start: 5.19 },
          ],
          // Tradução
          translation: "“Talvez eu possa comprar um quadro com a recompensa!”, diz Janey.",
        },
        {
          segments: [
            { text: "“I like pictures!”", start: 0 },
          ],
          // Tradução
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
