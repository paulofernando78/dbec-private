import { createSentenceTracks } from "../sentence-tracks";
import type { AudiobookSection } from "./a-new-zealand-adventure";

const imageBase =
  "/media/images/skills/listening/audiobooks/starter/marcel-and-the-white-star";
const localBase =
  "local-media/images/skills/listening/audiobooks/starter/marcel-and-the-white-star";

const audioBase =
  "/media/audio/skills/listening/audiobooks/starter/marcel-and-the-white-star";
const sentenceTracks = createSentenceTracks(audioBase);

export const marcelAndTheWhiteStar = {
  slug: "marcel-and-the-white-star",
  title: "Marcel and the White Star",
  audio: "",
  sections: [
    {
      id: "summary",
      title: "Summary",
      // LISTEN
      localMedia: `${localBase}/cover.avif`,
      r2: `${imageBase}/cover.avif`,
      imageAlt: "Cover of Marcel and the White Star.",
      mediaPosition: "left",
      prose: `Marcel is a mouse and a famous detective. He lives in Paris. One evening, two thieves steal a very expensive diamond ring — the “White Star”. Then they steal a car. Marcel follows them across Paris to a café. Can he get the “White Star” and bring it back?`,
    },
    {
      id: "page-1",
      title: "Page 1",
      // LISTEN
      localMedia: `${localBase}/page-1.avif`,
      r2: `${imageBase}/page-1.avif`,
      imageAlt: "Marcel leaving his home on an old boat in Paris.",
      mediaPosition: "left",
      prose: `Marcel is a French mouse. He lives on a beautiful old boat in Paris. (His home is under the kitchen floor.) He likes books, restaurants and old films. He likes the opera, too. One evening in June, Marcel finishes a detective story. Then he goes to have dinner with some friends. They live in the metro station at the Louvre.`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-1", [
        // Sentence 1
        {
          segments: [
            { text: "Marcel is a", start: 0 },
            { text: "French mouse.", start: 1.59 },
          ],
          translation: "Marcel é um rato francês.",
        },
        // Sentence 2
        {
          segments: [
            { text: "He lives on", start: 0 },
            { text: "a beautiful old", start: 1.59 },
            { text: "boat in Paris.", start: 3.42 },
            { text: "(His home is", start: 5.48 },
            { text: "under the kitchen", start: 7.07 },
            { text: "floor.)", start: 9.02 },
          ],
          translation: "Ele mora num belo barco antigo em Paris. (A casa dele fica debaixo do chão da cozinha.)",
        },
        // Sentence 3
        {
          segments: [
            { text: "He likes books,", start: 0 },
            { text: "restaurants and old", start: 2.17 },
            { text: "films.", start: 4.24 },
          ],
          translation: "Ele gosta de livros, restaurantes e filmes antigos.",
        },
        // Sentence 4
        {
          segments: [
            { text: "He likes the", start: 0 },
            { text: "opera, too.", start: 1.65 },
          ],
          translation: "Ele também gosta de ópera.",
        },
        // Sentence 5
        {
          segments: [
            { text: "One evening in", start: 0 },
            { text: "June, Marcel finishes", start: 1.77 },
            { text: "a detective story.", start: 3.9 },
          ],
          translation: "Certa noite de junho, Marcel termina de ler uma história policial.",
        },
        // Sentence 6
        {
          segments: [
            { text: "Then he goes", start: 0 },
            { text: "to have dinner", start: 1.65 },
            { text: "with some friends.", start: 3.42 },
          ],
          translation: "Depois, vai jantar com uns amigos.",
        },
        // Sentence 7
        {
          segments: [
            { text: "They live in", start: 0 },
            { text: "the metro station", start: 1.65 },
            { text: "at the Louvre.", start: 3.6 },
          ],
          translation: "Eles moram na estação de metrô do Louvre.",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "What kind of animal is Marcel?",
          options: [
            { option: "He is a French cat." },
            { option: "He is a French mouse.", isCorrect: true },
            { option: "He is a French dog." },
          ],
        },
        {
          question: "Where does he live?",
          options: [
            {
              option:
                "He lives on an old boat in Paris, under the kitchen floor.",
              isCorrect: true,
            },
            { option: "He lives in the metro station at the Louvre." },
            { option: "He lives in a house next to Zaza’s house." },
          ],
        },
        {
          question: "What does he enjoy doing?",
          options: [
            { option: "He enjoys cooking, gardening and sailing." },
            { option: "He enjoys working, shopping and travelling." },
            {
              option: "He enjoys books, restaurants, old films and the opera.",
              isCorrect: true,
            },
          ],
        },
      ],
    },
    {
      id: "page-2",
      title: "Page 2",
      timestamp: "0:34",
      // LISTEN
      localMedia: `${localBase}/page-2.avif`,
      r2: `${imageBase}/page-2.avif`,
      imageAlt: "Two suspicious men reading a magazine at the Louvre station.",
      mediaPosition: "left",
      prose: `After dinner, Marcel waits at the station. He sees two men standing next to him. The tall one is reading a magazine. “Look,” he says, “here she is: ‘Opera star Miss Zaza Dupont with her beautiful one million pound diamond ring — the White Star.’” “Her beautiful diamond ring?” The short man looks at the photo and laughs. “Not after tonight,” he says.`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-2", [
        // Sentence 1
        {
          segments: [
            { text: "After dinner, Marcel", start: 0 },
            { text: "waits at the", start: 2.07 },
            { text: "station.", start: 3.72 },
          ],
          translation: "Depois do jantar, Marcel espera na estação.",
        },
        // Sentence 2
        {
          segments: [
            { text: "He sees two", start: 0 },
            { text: "men standing next", start: 1.59 },
            { text: "to him.", start: 3.54 },
          ],
          translation: "Ele vê dois homens parados ao seu lado.",
        },
        // Sentence 3
        {
          segments: [
            { text: "The tall one", start: 0 },
            { text: "is reading a", start: 1.65 },
            { text: "magazine.", start: 3.3 },
          ],
          translation: "O alto está lendo uma revista.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“Look,” he says,", start: 0 },
            { text: "“here she is:", start: 2.05 },
            { text: "‘Opera star Miss", start: 4.04 },
            { text: "Zaza Dupont with", start: 5.87 },
            { text: "her beautiful one", start: 7.76 },
            { text: "million pound diamond", start: 9.71 },
            { text: "ring — the", start: 11.9 },
            { text: "White Star.’”", start: 13.37 },
          ],
          translation: "“Olha,” ele diz, “aqui está ela: ‘A estrela da ópera, senhorita Zaza Dupont, com seu lindo anel de diamante de um milhão de libras — a Estrela Branca.’”",
        },
        // Sentence 5
        {
          segments: [
            { text: "“Her beautiful diamond", start: 0 },
            { text: "ring?”", start: 2.19 },
          ],
          translation: "“Seu lindo anel de diamante?”",
        },
        // Sentence 6
        {
          segments: [
            { text: "The short man", start: 0 },
            { text: "looks at the", start: 1.71 },
            { text: "photo and laughs.", start: 3.36 },
          ],
          translation: "O homem baixo olha a foto e ri.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“Not after tonight,”", start: 0 },
            { text: "he says.", start: 1.95 },
          ],
          translation: "“Não depois de hoje à noite,” ele diz.",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "Where is Marcel waiting?",
          options: [
            { option: "He is waiting at a café in Paris." },
            { option: "He is waiting at the metro station.", isCorrect: true },
            { option: "He is waiting outside the opera house." },
          ],
        },
        {
          question: "What is the White Star?",
          options: [
            {
              option:
                "It is Zaza Dupont’s diamond ring, worth one million pounds.",
              isCorrect: true,
            },
            { option: "It is a beautiful old boat in Paris." },
            { option: "It is a magazine about the opera." },
          ],
        },
      ],
    },
    {
      id: "page-3",
      title: "Page 3",
      timestamp: "1:16",
      // LISTEN
      localMedia: `${localBase}/page-3.avif`,
      r2: `${imageBase}/page-3.avif`,
      imageAlt: "Zaza Dupont wearing the White Star at the opera.",
      mediaPosition: "left",
      prose: `Marcel's mouth opens. “What?! Are the men going to steal Zaza Dupont's diamond?” He remembers an evening at the opera two weeks before. Zaza's green dress. The music. The beautiful White Star on her finger. No! They can't steal it! The train comes and the men get on. Marcel pulls down his hat and follows them.`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-3", [
        // Sentence 1
        {
          segments: [
            { text: "Marcel’s mouth opens.", start: 0 },
          ],
          translation: "A boca de Marcel se abre.",
        },
        // Sentence 2
        {
          segments: [
            { text: "“What?! Are the", start: 0 },
            { text: "men going to", start: 1.65 },
            { text: "steal Zaza Dupont’s", start: 3.3 },
            { text: "diamond?”", start: 5.31 },
          ],
          translation: "“O quê?! Os homens vão roubar o diamante de Zaza Dupont?”",
        },
        // Sentence 3
        {
          segments: [
            { text: "He remembers an", start: 0 },
            { text: "evening at the", start: 1.83 },
            { text: "opera two weeks", start: 3.6 },
            { text: "before.", start: 5.43 },
          ],
          translation: "Ele se lembra de uma noite na ópera, duas semanas antes.",
        },
        // Sentence 4
        {
          segments: [
            { text: "Zaza’s green dress.", start: 0 },
          ],
          translation: "O vestido verde de Zaza.",
        },
        // Sentence 5
        {
          segments: [
            { text: "The music.", start: 0 },
          ],
          translation: "A música.",
        },
        // Sentence 6
        {
          segments: [
            { text: "The beautiful White", start: 0 },
            { text: "Star on her", start: 2.07 },
            { text: "finger.", start: 3.66 },
          ],
          translation: "A linda Estrela Branca no dedo dela.",
        },
        // Sentence 7
        {
          segments: [
            { text: "No!", start: 0 },
          ],
          translation: "Não!",
        },
        // Sentence 8
        {
          segments: [
            { text: "They can’t steal", start: 0 },
            { text: "it!", start: 1.83 },
          ],
          translation: "Eles não podem roubá-la!",
        },
        // Sentence 9
        {
          segments: [
            { text: "The train comes", start: 0 },
            { text: "and the men", start: 1.83 },
            { text: "get on.", start: 3.42 },
          ],
          translation: "O trem chega e os homens entram.",
        },
        // Sentence 10
        {
          segments: [
            { text: "Marcel pulls down", start: 0 },
            { text: "his hat and", start: 1.95 },
            { text: "follows them.", start: 3.54 },
          ],
          translation: "Marcel puxa a aba do chapéu e segue os dois.",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "What do the men want to steal?",
          options: [
            { option: "They want to steal Marcel’s hat." },
            { option: "They want to steal a magazine from the station." },
            {
              option: "They want to steal Zaza Dupont’s diamond ring.",
              isCorrect: true,
            },
          ],
        },
        {
          question: "Why does Marcel follow them?",
          options: [
            { option: "He wants to go home to his boat." },
            {
              option: "He wants to stop them stealing the ring.",
              isCorrect: true,
            },
            { option: "He wants to buy a ticket for the opera." },
          ],
        },
      ],
    },
    {
      id: "page-4",
      title: "Page 4",
      timestamp: "1:56",
      // LISTEN
      localMedia: `${localBase}/page-4.avif`,
      r2: `${imageBase}/page-4.avif`,
      imageAlt:
        "Marcel looking through the window while Zaza calls the police.",
      mediaPosition: "left",
      prose: `Half an hour later he gets off again at La Mouette station. But there are hundreds of people, and Marcel loses the two men. Then he sees an old mouse. “Excuse me,” he says. “Do you know where Zaza Dupont lives?” But when Marcel finds Zaza's house, it is too late. “Yes — two men,” she is telling the police on the telephone. “And they've got the White Star.”`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-4", [
        // Sentence 1
        {
          segments: [
            { text: "Half an hour", start: 0 },
            { text: "later he gets", start: 1.65 },
            { text: "off again at", start: 3.36 },
            { text: "La Mouette station.", start: 5.01 },
          ],
          translation: "Meia hora depois, ele desce na estação La Mouette.",
        },
        // Sentence 2
        {
          segments: [
            { text: "But there are", start: 0 },
            { text: "hundreds of people,", start: 1.71 },
            { text: "and Marcel loses", start: 4.12 },
            { text: "the two men.", start: 6.01 },
          ],
          translation: "Mas há centenas de pessoas, e Marcel perde os dois homens de vista.",
        },
        // Sentence 3
        {
          segments: [
            { text: "Then he sees", start: 0 },
            { text: "an old mouse.", start: 1.65 },
          ],
          translation: "Então ele vê um rato velho.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“Excuse me,” he", start: 0 },
            { text: "says.", start: 1.65 },
          ],
          translation: "“Com licença,” ele diz.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“Do you know", start: 0 },
            { text: "where Zaza Dupont", start: 1.59 },
            { text: "lives?”", start: 3.54 },
          ],
          translation: "“Você sabe onde Zaza Dupont mora?”",
        },
        // Sentence 6
        {
          segments: [
            { text: "But when Marcel", start: 0 },
            { text: "finds Zaza’s house,", start: 1.83 },
            { text: "it is too", start: 4.18 },
            { text: "late.", start: 5.65 },
          ],
          translation: "Mas quando Marcel encontra a casa de Zaza, já é tarde demais.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“Yes — two", start: 0 },
            { text: "men,” she is", start: 1.41 },
            { text: "telling the police", start: 2.94 },
            { text: "on the telephone.", start: 4.95 },
          ],
          translation: "“Sim — dois homens,” ela está dizendo à polícia ao telefone.",
        },
        // Sentence 8
        {
          segments: [
            { text: "“And they’ve got", start: 0 },
            { text: "the White Star.”", start: 1.77 },
          ],
          translation: "“E eles estão com a Estrela Branca.”",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "Why does Marcel lose the men?",
          options: [
            { option: "The men run into Zaza’s house." },
            {
              option: "There are hundreds of people at the station.",
              isCorrect: true,
            },
            { option: "The train is too fast for him." },
          ],
        },
        {
          question: "What does Zaza tell the police?",
          options: [
            {
              option: "She tells them that two men have stolen the White Star.",
              isCorrect: true,
            },
            { option: "She tells them that a mouse has her ring." },
            {
              option:
                "She tells them that the thieves have brought the ring back.",
            },
          ],
        },
      ],
    },
    {
      id: "page-5",
      title: "Page 5",
      timestamp: "2:32",
      // LISTEN
      localMedia: `${localBase}/page-5.avif`,
      r2: `${imageBase}/page-5.avif`,
      imageAlt: "The thieves escaping in a black car.",
      mediaPosition: "left",
      prose: `At that moment Marcel hears a motor start. “Where's that coming from?” he thinks. Then he sees something at the end of the road. It's them! It's the thieves and they're stealing a car! He runs across Zaza's garden and down the street. He can see the car's number-plate. It's near. Very near. “Can I...?” he thinks, and he jumps.`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-5", [
        // Sentence 1
        {
          segments: [
            { text: "At that moment", start: 0 },
            { text: "Marcel hears a", start: 1.77 },
            { text: "motor start.", start: 3.54 },
          ],
          translation: "Naquele instante, Marcel ouve um motor ligar.",
        },
        // Sentence 2
        {
          segments: [
            { text: "“Where’s that coming", start: 0 },
            { text: "from?” he thinks.", start: 2.01 },
          ],
          translation: "“De onde vem esse som?” ele pensa.",
        },
        // Sentence 3
        {
          segments: [
            { text: "Then he sees", start: 0 },
            { text: "something at the", start: 1.65 },
            { text: "end of the", start: 3.54 },
            { text: "road.", start: 5.07 },
          ],
          translation: "Então ele vê alguma coisa no fim da rua.",
        },
        // Sentence 4
        {
          segments: [
            { text: "It’s them!", start: 0 },
          ],
          translation: "São eles!",
        },
        // Sentence 5
        {
          segments: [
            { text: "It’s the thieves", start: 0 },
            { text: "and they’re stealing", start: 1.83 },
            { text: "a car!", start: 3.9 },
          ],
          translation: "São os ladrões, e estão roubando um carro!",
        },
        // Sentence 6
        {
          segments: [
            { text: "He runs across", start: 0 },
            { text: "Zaza’s garden and", start: 1.77 },
            { text: "down the street.", start: 3.66 },
          ],
          translation: "Ele corre pelo jardim de Zaza e desce a rua.",
        },
        // Sentence 7
        {
          segments: [
            { text: "He can see", start: 0 },
            { text: "the car’s number-plate.", start: 1.53 },
          ],
          translation: "Ele consegue ver a placa do carro.",
        },
        // Sentence 8
        {
          segments: [
            { text: "It’s near.", start: 0 },
          ],
          translation: "Está perto.",
        },
        // Sentence 9
        {
          segments: [
            { text: "Very near.", start: 0 },
          ],
          translation: "Muito perto.",
        },
        // Sentence 10
        {
          segments: [
            { text: "“Can I...?” he", start: 0 },
            { text: "thinks, and he", start: 1.41 },
            { text: "jumps.", start: 3.12 },
          ],
          translation: "“Será que eu consigo...?” ele pensa, e pula.",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "What are the thieves stealing?",
          options: [
            { option: "They are stealing a car.", isCorrect: true },
            { option: "They are stealing a boat." },
            { option: "They are stealing a magazine." },
          ],
        },
        {
          question: "How does Marcel follow their car?",
          options: [
            { option: "He runs behind the car all the way." },
            { option: "He takes the metro to the café." },
            {
              option: "He jumps onto its number-plate.",
              isCorrect: true,
            },
          ],
        },
      ],
    },
    {
      id: "page-6",
      title: "Page 6",
      timestamp: "3:11",
      // LISTEN
      localMedia: `${localBase}/page-6.avif`,
      r2: `${imageBase}/page-6.avif`,
      imageAlt: "The thieves arriving at a Paris café.",
      mediaPosition: "left",
      prose: `Yes! Marcel sits on the number-plate. “Good,” he thinks. Then, after a second or two... “But what happens now?” The thieves drive across Paris very fast. Marcel can hear them in the car. They are laughing and talking. But Marcel is not laughing. He is very, very angry. After half an hour the car stops next to a café.`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-6", [
        // Sentence 1
        {
          segments: [
            { text: "Yes!", start: 0 },
          ],
          translation: "Sim!",
        },
        // Sentence 2
        {
          segments: [
            { text: "Marcel sits on", start: 0 },
            { text: "the number-plate.", start: 1.77 },
          ],
          translation: "Marcel se senta na placa.",
        },
        // Sentence 3
        {
          segments: [
            { text: "“Good,” he thinks.", start: 0 },
          ],
          translation: "“Ótimo,” ele pensa.",
        },
        // Sentence 4
        {
          segments: [
            { text: "Then, after a", start: 0 },
            { text: "second or two...", start: 1.65 },
          ],
          translation: "Então, depois de um segundo ou dois...",
        },
        // Sentence 5
        {
          segments: [
            { text: "“But what happens", start: 0 },
            { text: "now?”", start: 1.89 },
          ],
          translation: "“Mas e agora? O que vai acontecer?”",
        },
        // Sentence 6
        {
          segments: [
            { text: "The thieves drive", start: 0 },
            { text: "across Paris very", start: 1.95 },
            { text: "fast.", start: 3.9 },
          ],
          translation: "Os ladrões atravessam Paris bem rápido.",
        },
        // Sentence 7
        {
          segments: [
            { text: "Marcel can hear", start: 0 },
            { text: "them in the", start: 1.83 },
            { text: "car.", start: 3.42 },
          ],
          translation: "Marcel consegue ouvi-los dentro do carro.",
        },
        // Sentence 8
        {
          segments: [
            { text: "They are laughing", start: 0 },
            { text: "and talking.", start: 1.95 },
          ],
          translation: "Eles estão rindo e conversando.",
        },
        // Sentence 9
        {
          segments: [
            { text: "But Marcel is", start: 0 },
            { text: "not laughing.", start: 1.71 },
          ],
          translation: "Mas Marcel não está rindo.",
        },
        // Sentence 10
        {
          segments: [
            { text: "He is very,", start: 0 },
            { text: "very angry.", start: 1.93 },
          ],
          translation: "Ele está muito, muito furioso.",
        },
        // Sentence 11
        {
          segments: [
            { text: "After half an", start: 0 },
            { text: "hour the car", start: 1.71 },
            { text: "stops next to", start: 3.36 },
            { text: "a café.", start: 5.07 },
          ],
          translation: "Depois de meia hora, o carro para ao lado de um café.",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "Where is Marcel sitting?",
          options: [
            { option: "He is sitting on the car’s roof." },
            { option: "He is sitting under the car’s seat." },
            {
              option: "He is sitting on the car’s number-plate.",
              isCorrect: true,
            },
          ],
        },
        {
          question: "Where does the car stop?",
          options: [
            { option: "It stops next to the opera house." },
            { option: "It stops next to a café.", isCorrect: true },
            { option: "It stops next to Zaza’s house." },
          ],
        },
      ],
    },
    {
      id: "page-7",
      title: "Page 7",
      timestamp: "3:48",
      // LISTEN
      localMedia: `${localBase}/page-7.avif`,
      r2: `${imageBase}/page-7.avif`,
      imageAlt: "The thieves showing the White Star to a woman in the café.",
      mediaPosition: "left",
      prose: `It is late and the café is quiet. In one corner there is a woman. The thieves sit at her table. Marcel sits under the table and listens. “Have you got it?” the woman asks. The tall man takes a box from his jacket. Then he opens it. “Look,” he says. “Ahhh!” The woman puts a hand to her mouth. “What a beautiful diamond!” “This is it,” thinks Marcel. “This is the moment.”`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-7", [
        // Sentence 1
        {
          segments: [
            { text: "It is late", start: 0 },
            { text: "and the café", start: 1.53 },
            { text: "is quiet.", start: 3.12 },
          ],
          translation: "É tarde e o café está silencioso.",
        },
        // Sentence 2
        {
          segments: [
            { text: "In one corner", start: 0 },
            { text: "there is a", start: 1.71 },
            { text: "woman.", start: 3.24 },
          ],
          translation: "Num canto, há uma mulher.",
        },
        // Sentence 3
        {
          segments: [
            { text: "The thieves sit", start: 0 },
            { text: "at her table.", start: 1.83 },
          ],
          translation: "Os ladrões se sentam à mesa dela.",
        },
        // Sentence 4
        {
          segments: [
            { text: "Marcel sits under", start: 0 },
            { text: "the table and", start: 1.95 },
            { text: "listens.", start: 3.66 },
          ],
          translation: "Marcel se esconde debaixo da mesa e escuta.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“Have you got", start: 0 },
            { text: "it?” the woman", start: 1.65 },
            { text: "asks.", start: 3.3 },
          ],
          translation: "“Vocês estão com ele?” a mulher pergunta.",
        },
        // Sentence 6
        {
          segments: [
            { text: "The tall man", start: 0 },
            { text: "takes a box", start: 1.65 },
            { text: "from his jacket.", start: 3.24 },
          ],
          translation: "O homem alto tira uma caixa do paletó.",
        },
        // Sentence 7
        {
          segments: [
            { text: "Then he opens", start: 0 },
            { text: "it.", start: 1.71 },
          ],
          translation: "Depois ele a abre.",
        },
        // Sentence 8
        {
          segments: [
            { text: "“Look,” he says.", start: 0 },
          ],
          translation: "“Olha,” ele diz.",
        },
        // Sentence 9
        {
          segments: [
            { text: "“Ahhh!”", start: 0 },
          ],
          translation: "“Aaah!”",
        },
        // Sentence 10
        {
          segments: [
            { text: "The woman puts", start: 0 },
            { text: "a hand to", start: 1.77 },
            { text: "her mouth.", start: 3.24 },
          ],
          translation: "A mulher leva a mão à boca.",
        },
        // Sentence 11
        {
          segments: [
            { text: "“What a beautiful", start: 0 },
            { text: "diamond!”", start: 1.89 },
          ],
          translation: "“Que diamante lindo!”",
        },
        // Sentence 12
        {
          segments: [
            { text: "“This is it,”", start: 0 },
            { text: "thinks Marcel.", start: 1.53 },
          ],
          translation: "“É agora,” pensa Marcel.",
        },
        // Sentence 13
        {
          segments: [
            { text: "“This is the", start: 0 },
            { text: "moment.”", start: 1.59 },
          ],
          translation: "“É o momento certo.”",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "Where are the thieves sitting?",
          options: [
            {
              option: "They are sitting at the woman’s table in the corner.",
              isCorrect: true,
            },
            { option: "They are sitting at a table near the door." },
            { option: "They are sitting outside the café." },
          ],
        },
        {
          question: "Who is with them?",
          options: [
            { option: "A waiter is with them." },
            { option: "A woman is with them.", isCorrect: true },
            { option: "Zaza Dupont is with them." },
          ],
        },
        {
          question: "What is inside the box?",
          options: [
            { option: "A magazine is inside the box." },
            { option: "Some soap is inside the box." },
            { option: "The White Star is inside the box.", isCorrect: true },
          ],
        },
      ],
    },
    {
      id: "page-8",
      title: "Page 8",
      timestamp: "4:30",
      // LISTEN
      prose: `He bites the tall man's leg very hard. “Aiiieee!” The tall man throws up his arms. The box and the White Star fly across the room. “What's that on the floor?” one waiter asks. “I don't know,” says another. “Is it...? No, it can't be a diam...” But before he can finish, Marcel runs across the room. He puts the White Star around his neck. Then he runs to the door.`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-8", [
        // Sentence 1
        {
          segments: [
            { text: "He bites the", start: 0 },
            { text: "tall man’s leg", start: 1.65 },
            { text: "very hard.", start: 3.36 },
          ],
          translation: "Ele morde a perna do homem alto com muita força.",
        },
        // Sentence 2
        {
          segments: [
            { text: "“Aiiieee!”", start: 0 },
          ],
          translation: "“Aiiieee!”",
        },
        // Sentence 3
        {
          segments: [
            { text: "The tall man", start: 0 },
            { text: "throws up his", start: 1.65 },
            { text: "arms.", start: 3.36 },
          ],
          translation: "O homem alto ergue os braços.",
        },
        // Sentence 4
        {
          segments: [
            { text: "The box and", start: 0 },
            { text: "the White Star", start: 1.59 },
            { text: "fly across the", start: 3.36 },
            { text: "room.", start: 5.13 },
          ],
          translation: "A caixa e a Estrela Branca voam pelo salão.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“What’s that on", start: 0 },
            { text: "the floor?” one", start: 1.71 },
            { text: "waiter asks.", start: 3.42 },
          ],
          translation: "“O que é aquilo no chão?” pergunta um garçom.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“I don’t know,”", start: 0 },
            { text: "says another.", start: 1.59 },
          ],
          translation: "“Não sei,” diz outro.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“Is it...? No,", start: 0 },
            { text: "it can’t be", start: 1.81 },
            { text: "a diam...”", start: 3.34 },
          ],
          translation: "“Será que é...? Não, não pode ser um dia...”",
        },
        // Sentence 8
        {
          segments: [
            { text: "But before he", start: 0 },
            { text: "can finish, Marcel", start: 1.71 },
            { text: "runs across the", start: 3.66 },
            { text: "room.", start: 5.49 },
          ],
          translation: "Mas antes que ele termine, Marcel corre pelo salão.",
        },
        // Sentence 9
        {
          segments: [
            { text: "He puts the", start: 0 },
            { text: "White Star around", start: 1.59 },
            { text: "his neck.", start: 3.54 },
          ],
          translation: "Ele coloca a Estrela Branca no pescoço.",
        },
        // Sentence 10
        {
          segments: [
            { text: "Then he runs", start: 0 },
            { text: "to the door.", start: 1.65 },
          ],
          translation: "Depois corre para a porta.",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "How does Marcel make the man drop the White Star?",
          options: [
            { option: "He shouts at the tall man." },
            { option: "He bites the tall man’s leg.", isCorrect: true },
            { option: "He pushes the box off the table." },
          ],
        },
        {
          question: "What does Marcel do with the ring?",
          options: [
            {
              option: "He puts it around his neck and runs to the door.",
              isCorrect: true,
            },
            {
              option: "He puts it in his hat and waits under the table.",
            },
            { option: "He gives it back to the woman." },
          ],
        },
      ],
    },
    {
      id: "page-9",
      title: "Page 9",
      timestamp: "5:15",
      // LISTEN
      localMedia: `${localBase}/page-8-9.avif`,
      r2: `${imageBase}/page-8-9.avif`,
      imageAlt: "Marcel escaping through the crowded café with the White Star.",
      mediaPosition: "bottom",
      prose: `The thieves jump up and follow him. Suddenly, there are tables and chairs everywhere. “What's happening?” an old man asks. “I don't know,” his wife answers. “Who can understand young people these days?” “Stop that mouse!” says the tall man. “Shut the door!” says the short one. But they are too late. Marcel runs out of the café and does not look back.`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-9", [
        // Sentence 1
        {
          segments: [
            { text: "The thieves jump", start: 0 },
            { text: "up and follow", start: 1.89 },
            { text: "him.", start: 3.6 },
          ],
          translation: "Os ladrões pulam e vão atrás dele.",
        },
        // Sentence 2
        {
          segments: [
            { text: "Suddenly, there are", start: 0 },
            { text: "tables and chairs", start: 2.01 },
            { text: "everywhere.", start: 3.96 },
          ],
          translation: "De repente, há mesas e cadeiras para todo lado.",
        },
        // Sentence 3
        {
          segments: [
            { text: "“What’s happening?” an", start: 0 },
            { text: "old man asks.", start: 2.01 },
          ],
          translation: "“O que está acontecendo?” pergunta um velho.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“I don’t know,”", start: 0 },
            { text: "his wife answers.", start: 1.59 },
          ],
          translation: "“Não sei,” responde a esposa.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“Who can understand", start: 0 },
            { text: "young people these", start: 2.01 },
            { text: "days?”", start: 4.02 },
          ],
          translation: "“Quem consegue entender os jovens hoje em dia?”",
        },
        // Sentence 6
        {
          segments: [
            { text: "“Stop that mouse!”", start: 0 },
            { text: "says the tall", start: 1.83 },
            { text: "man.", start: 3.54 },
          ],
          translation: "“Pega esse rato!” diz o homem alto.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“Shut the door!”", start: 0 },
            { text: "says the short", start: 1.71 },
            { text: "one.", start: 3.48 },
          ],
          translation: "“Fecha a porta!” diz o baixinho.",
        },
        // Sentence 8
        {
          segments: [
            { text: "But they are", start: 0 },
            { text: "too late.", start: 1.65 },
          ],
          translation: "Mas é tarde demais.",
        },
        // Sentence 9
        {
          segments: [
            { text: "Marcel runs out", start: 0 },
            { text: "of the café", start: 1.83 },
            { text: "and does not", start: 3.36 },
            { text: "look back.", start: 5.01 },
          ],
          translation: "Marcel corre para fora do café e não olha para trás.",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "Who follows Marcel?",
          options: [
            { option: "The waiters follow him." },
            { option: "The police follow him." },
            { option: "The thieves follow him.", isCorrect: true },
          ],
        },
        {
          question: "Does he escape from the café?",
          options: [
            { option: "No, he does not." },
            { option: "Yes, he does.", isCorrect: true },
          ],
        },
      ],
    },
    {
      id: "page-10",
      title: "Page 10",
      timestamp: "5:58",
      // LISTEN
      localMedia: `${localBase}/page-10.avif`,
      r2: `${imageBase}/page-10.avif`,
      imageAlt: "Marcel entering Zaza's bedroom while she sleeps.",
      mediaPosition: "left",
      prose: `After ten minutes he stops. There is nobody following him, but... where is he? Marcel looks right and left. Then he sees a big, white church. “Ah! — the Sacré Coeur,” he thinks. “Now I know where I am.” It is late and there are no metro trains, but Marcel is not tired. He walks back to Zaza's house. When he gets there, she is asleep in bed.`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-10", [
        // Sentence 1
        {
          segments: [
            { text: "After ten minutes", start: 0 },
            { text: "he stops.", start: 1.95 },
          ],
          translation: "Depois de dez minutos, ele para.",
        },
        // Sentence 2
        {
          segments: [
            { text: "There is nobody", start: 0 },
            { text: "following him, but...", start: 1.83 },
            { text: "where is he?", start: 4.13 },
          ],
          translation: "Ninguém o está seguindo, mas... onde ele está?",
        },
        // Sentence 3
        {
          segments: [
            { text: "Marcel looks right", start: 0 },
            { text: "and left.", start: 2.01 },
          ],
          translation: "Marcel olha para a direita e para a esquerda.",
        },
        // Sentence 4
        {
          segments: [
            { text: "Then he sees", start: 0 },
            { text: "a big, white", start: 1.65 },
            { text: "church.", start: 3.24 },
          ],
          translation: "Então ele vê uma igreja grande e branca.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“Ah! — the", start: 0 },
            { text: "Sacré Coeur,” he", start: 1.35 },
            { text: "thinks.", start: 3.06 },
          ],
          translation: "“Ah! — o Sacré Coeur,” ele pensa.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“Now I know", start: 0 },
            { text: "where I am.”", start: 1.53 },
          ],
          translation: "“Agora eu sei onde estou.”",
        },
        // Sentence 7
        {
          segments: [
            { text: "It is late", start: 0 },
            { text: "and there are", start: 1.53 },
            { text: "no metro trains,", start: 3.24 },
            { text: "but Marcel is", start: 5.47 },
            { text: "not tired.", start: 7.18 },
          ],
          translation: "É tarde e não há trens de metrô, mas Marcel não está cansado.",
        },
        // Sentence 8
        {
          segments: [
            { text: "He walks back", start: 0 },
            { text: "to Zaza’s house.", start: 1.71 },
          ],
          translation: "Ele volta a pé para a casa de Zaza.",
        },
        // Sentence 9
        {
          segments: [
            { text: "When he gets", start: 0 },
            { text: "there, she is", start: 1.65 },
            { text: "asleep in bed.", start: 3.3 },
          ],
          translation: "Quando ele chega lá, ela está dormindo.",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "What church does Marcel see?",
          options: [
            { option: "He sees the Sacré Coeur.", isCorrect: true },
            { option: "He sees Notre-Dame." },
            { option: "He sees the church at the Louvre." },
          ],
        },
        {
          question: "Where does he go next?",
          options: [
            { option: "He goes back to the café." },
            { option: "He takes the metro to his boat." },
            {
              option: "He walks back to Zaza’s house.",
              isCorrect: true,
            },
          ],
        },
      ],
    },
    {
      id: "page-11",
      title: "Page 11",
      timestamp: "6:39",
      // LISTEN
      localMedia: `${localBase}/page-11.avif`,
      r2: `${imageBase}/page-11.avif`,
      imageAlt: "Marcel on Zaza's dressing table trying to remove the ring.",
      mediaPosition: "left",
      prose: `There is a table next to the window. On it, Marcel can see lots of photographs, boxes, and perfume bottles. He runs across the floor and up one leg of the table. “Now...” he thinks, “...it's time to take off the White Star. In the morning Zaza is going to be very...” Then Marcel stops. Oh, no! He can't take the ring off. He pulls and pulls, but nothing happens.`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-11", [
        // Sentence 1
        {
          segments: [
            { text: "There is a", start: 0 },
            { text: "table next to", start: 1.53 },
            { text: "the window.", start: 3.24 },
          ],
          translation: "Há uma mesa perto da janela.",
        },
        // Sentence 2
        {
          segments: [
            { text: "On it, Marcel", start: 0 },
            { text: "can see lots", start: 1.65 },
            { text: "of photographs, boxes,", start: 3.3 },
            { text: "and perfume bottles.", start: 5.83 },
          ],
          translation: "Em cima dela, Marcel vê muitas fotografias, caixas e frascos de perfume.",
        },
        // Sentence 3
        {
          segments: [
            { text: "He runs across", start: 0 },
            { text: "the floor and", start: 1.77 },
            { text: "up one leg", start: 3.48 },
            { text: "of the table.", start: 5.01 },
          ],
          translation: "Ele corre pelo chão e sobe por uma das pernas da mesa.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“Now...” he thinks,", start: 0 },
            { text: "“...it’s time to", start: 2.11 },
            { text: "take off the", start: 3.7 },
            { text: "White Star. In", start: 5.35 },
            { text: "the morning Zaza", start: 7.06 },
            { text: "is going to", start: 8.95 },
            { text: "be very...”", start: 10.54 },
          ],
          translation: "“Agora...” ele pensa, “...é hora de tirar a Estrela Branca. De manhã, Zaza vai ficar muito...”",
        },
        // Sentence 5
        {
          segments: [
            { text: "Then Marcel stops.", start: 0 },
          ],
          translation: "Então Marcel para.",
        },
        // Sentence 6
        {
          segments: [
            { text: "Oh, no!", start: 0 },
          ],
          translation: "Ah, não!",
        },
        // Sentence 7
        {
          segments: [
            { text: "He can’t take", start: 0 },
            { text: "the ring off.", start: 1.65 },
          ],
          translation: "Ele não consegue tirar o anel.",
        },
        // Sentence 8
        {
          segments: [
            { text: "He pulls and", start: 0 },
            { text: "pulls, but nothing", start: 1.65 },
            { text: "happens.", start: 3.6 },
          ],
          translation: "Ele puxa e puxa, mas nada acontece.",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "What does Marcel try to remove?",
          options: [
            { option: "He tries to remove a photograph from the table." },
            {
              option: "He tries to remove the White Star from his neck.",
              isCorrect: true,
            },
            {
              option: "He tries to remove a perfume bottle from the table.",
            },
          ],
        },
        {
          question: "Why does he have a problem?",
          options: [
            { option: "The ring will not come off.", isCorrect: true },
            { option: "The soap is too wet." },
            { option: "Zaza wakes up and sees him." },
          ],
        },
      ],
    },
    {
      id: "page-12",
      title: "Page 12",
      timestamp: "7:20",
      // LISTEN
      localMedia: `${localBase}/page-12.avif`,
      r2: `${imageBase}/page-12.avif`,
      imageAlt: "Marcel using soap to remove the diamond ring.",
      mediaPosition: "left",
      prose: `“Now what?” he thinks. Then... “Of course! Some soap!” He runs down the table leg and across the floor. Zaza's bathroom door is open. Marcel goes in and looks up. A soap dish is above his head. Ten seconds later he is sitting in it. He puts some soap on his neck. Then he closes his eyes and pulls again. Yes! This time the diamond ring comes off!`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-12", [
        // Sentence 1
        {
          segments: [
            { text: "“Now what?” he", start: 0 },
            { text: "thinks.", start: 1.59 },
          ],
          translation: "“E agora?” ele pensa.",
        },
        // Sentence 2
        {
          segments: [
            { text: "Then...", start: 0 },
          ],
          translation: "Então...",
        },
        // Sentence 3
        {
          segments: [
            { text: "“Of course! Some", start: 0 },
            { text: "soap!”", start: 1.77 },
          ],
          translation: "“Claro! Um pouco de sabão!”",
        },
        // Sentence 4
        {
          segments: [
            { text: "He runs down", start: 0 },
            { text: "the table leg", start: 1.65 },
            { text: "and across the", start: 3.36 },
            { text: "floor.", start: 5.13 },
          ],
          translation: "Ele desce pela perna da mesa e atravessa o chão.",
        },
        // Sentence 5
        {
          segments: [
            { text: "Zaza’s bathroom door", start: 0 },
            { text: "is open.", start: 2.07 },
          ],
          translation: "A porta do banheiro de Zaza está aberta.",
        },
        // Sentence 6
        {
          segments: [
            { text: "Marcel goes in", start: 0 },
            { text: "and looks up.", start: 1.77 },
          ],
          translation: "Marcel entra e olha para cima.",
        },
        // Sentence 7
        {
          segments: [
            { text: "A soap dish", start: 0 },
            { text: "is above his", start: 1.59 },
            { text: "head.", start: 3.24 },
          ],
          translation: "Uma saboneteira está acima da cabeça dele.",
        },
        // Sentence 8
        {
          segments: [
            { text: "Ten seconds later", start: 0 },
            { text: "he is sitting", start: 1.95 },
            { text: "in it.", start: 3.66 },
          ],
          translation: "Dez segundos depois, ele está sentado nela.",
        },
        // Sentence 9
        {
          segments: [
            { text: "He puts some", start: 0 },
            { text: "soap on his", start: 1.65 },
            { text: "neck.", start: 3.24 },
          ],
          translation: "Ele põe um pouco de sabão no pescoço.",
        },
        // Sentence 10
        {
          segments: [
            { text: "Then he closes", start: 0 },
            { text: "his eyes and", start: 1.77 },
            { text: "pulls again.", start: 3.42 },
          ],
          translation: "Depois fecha os olhos e puxa de novo.",
        },
        // Sentence 11
        {
          segments: [
            { text: "Yes!", start: 0 },
          ],
          translation: "Sim!",
        },
        // Sentence 12
        {
          segments: [
            { text: "This time the", start: 0 },
            { text: "diamond ring comes", start: 1.71 },
            { text: "off!", start: 3.72 },
          ],
          translation: "Dessa vez, o anel de diamante sai!",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "What does Marcel use to remove the ring?",
          options: [
            { option: "He uses some water from the bathroom." },
            { option: "He uses a perfume bottle." },
            { option: "He uses some soap.", isCorrect: true },
          ],
        },
        {
          question: "Does it work?",
          options: [
            { option: "Yes, it does.", isCorrect: true },
            { option: "No, it does not." },
          ],
        },
      ],
    },
    {
      id: "page-13",
      title: "Page 13",
      timestamp: "8:02",
      // LISTEN
      localMedia: `${localBase}/page-13.avif`,
      r2: `${imageBase}/page-13.avif`,
      imageAlt: "Zaza finding the White Star on her bedroom table.",
      mediaPosition: "left",
      prose: `In the morning Zaza finds the White Star. It is on her bedroom table between two perfume bottles. “But... I don't understand,” she says. “Thieves don't bring things back. How...?” She looks at the ring. Then she looks at her face in the mirror. Then she looks at the ring again. “And why is there soap on it?” She telephones the police.`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-13", [
        // Sentence 1
        {
          segments: [
            { text: "In the morning", start: 0 },
            { text: "Zaza finds the", start: 1.77 },
            { text: "White Star.", start: 3.54 },
          ],
          translation: "De manhã, Zaza encontra a Estrela Branca.",
        },
        // Sentence 2
        {
          segments: [
            { text: "It is on", start: 0 },
            { text: "her bedroom table", start: 1.41 },
            { text: "between two perfume", start: 3.36 },
            { text: "bottles.", start: 5.43 },
          ],
          translation: "Está na mesinha do quarto, entre dois frascos de perfume.",
        },
        // Sentence 3
        {
          segments: [
            { text: "“But... I don’t", start: 0 },
            { text: "understand,” she says.", start: 1.53 },
          ],
          translation: "“Mas... eu não entendo,” ela diz.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“Thieves don’t bring", start: 0 },
            { text: "things back. How...?”", start: 2.01 },
          ],
          translation: "“Ladrões não devolvem as coisas. Como...?”",
        },
        // Sentence 5
        {
          segments: [
            { text: "She looks at", start: 0 },
            { text: "the ring.", start: 1.65 },
          ],
          translation: "Ela olha para o anel.",
        },
        // Sentence 6
        {
          segments: [
            { text: "Then she looks", start: 0 },
            { text: "at her face", start: 1.77 },
            { text: "in the mirror.", start: 3.36 },
          ],
          translation: "Depois olha para o próprio rosto no espelho.",
        },
        // Sentence 7
        {
          segments: [
            { text: "Then she looks", start: 0 },
            { text: "at the ring", start: 1.77 },
            { text: "again.", start: 3.36 },
          ],
          translation: "Depois olha para o anel de novo.",
        },
        // Sentence 8
        {
          segments: [
            { text: "“And why is", start: 0 },
            { text: "there soap on", start: 1.53 },
            { text: "it?”", start: 3.24 },
          ],
          translation: "“E por que tem sabão nele?”",
        },
        // Sentence 9
        {
          segments: [
            { text: "She telephones the", start: 0 },
            { text: "police.", start: 2.01 },
          ],
          translation: "Ela telefona para a polícia.",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "Where does Zaza find the White Star?",
          options: [
            {
              option:
                "She finds it on her bedroom table between two perfume bottles.",
              isCorrect: true,
            },
            { option: "She finds it in her bathroom near the soap." },
            { option: "She finds it in the pocket of her green dress." },
          ],
        },
        {
          question: "What does Zaza do after she finds the White Star?",
          options: [
            { option: "She telephones the police.", isCorrect: true },
            { option: "She goes to the café to look for the thieves." },
            { option: "She puts the ring back on the table." },
          ],
        },
      ],
    },
    {
      id: "page-14",
      title: "Page 14",
      timestamp: "8:38",
      // LISTEN
      prose: `Next day, Zaza's story is in all the newspapers. “Opera star's £1,000,000 ring is safe” says one. “Thieves bring back Dupont diamond” says another. “Now police ask, ‘Why?’” And there are lots of photos of Zaza with the White Star. At home. At the opera house. Standing in front of the Eiffel Tower. She looks very happy in all of them.`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-14", [
        // Sentence 1
        {
          segments: [
            { text: "Next day, Zaza’s", start: 0 },
            { text: "story is in", start: 1.77 },
            { text: "all the newspapers.", start: 3.36 },
          ],
          translation: "No dia seguinte, a história de Zaza está em todos os jornais.",
        },
        // Sentence 2
        {
          segments: [
            { text: "“Opera star’s £1,000,000", start: 0 },
            { text: "ring is safe”", start: 4.17 },
            { text: "says one.", start: 5.82 },
          ],
          translation: "“O anel de £1.000.000 da estrela da ópera está a salvo,” diz um.",
        },
        // Sentence 3
        {
          segments: [
            { text: "“Thieves bring back", start: 0 },
            { text: "Dupont diamond” says", start: 2.01 },
            { text: "another.", start: 4.08 },
          ],
          translation: "“Ladrões devolvem o diamante de Dupont,” diz outro.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“Now police ask,", start: 0 },
            { text: "‘Why?’”", start: 2.17 },
          ],
          translation: "“Agora a polícia pergunta: ‘Por quê?’”",
        },
        // Sentence 5
        {
          segments: [
            { text: "And there are", start: 0 },
            { text: "lots of photos", start: 1.71 },
            { text: "of Zaza with", start: 3.48 },
            { text: "the White Star.", start: 5.13 },
          ],
          translation: "E há muitas fotos de Zaza com a Estrela Branca.",
        },
        // Sentence 6
        {
          segments: [
            { text: "At home.", start: 0 },
          ],
          translation: "Em casa.",
        },
        // Sentence 7
        {
          segments: [
            { text: "At the opera", start: 0 },
            { text: "house.", start: 1.65 },
          ],
          translation: "Na ópera.",
        },
        // Sentence 8
        {
          segments: [
            { text: "Standing in front", start: 0 },
            { text: "of the Eiffel", start: 1.95 },
            { text: "Tower.", start: 3.66 },
          ],
          translation: "Em pé diante da Torre Eiffel.",
        },
        // Sentence 9
        {
          segments: [
            { text: "She looks very", start: 0 },
            { text: "happy in all", start: 1.77 },
            { text: "of them.", start: 3.42 },
          ],
          translation: "Ela parece muito feliz em todas elas.",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "What do the newspapers say?",
          options: [
            {
              option: "They say that Zaza has lost her ring at the opera.",
            },
            {
              option:
                "They say that the ring is safe and the thieves have brought it back.",
              isCorrect: true,
            },
            {
              option: "They say that the police have found the two thieves.",
            },
          ],
        },
        {
          question: "How does Zaza look in the photos?",
          options: [
            { option: "She looks very tired." },
            { option: "She looks angry and afraid." },
            { option: "She looks very happy.", isCorrect: true },
          ],
        },
      ],
    },
    {
      id: "page-15",
      title: "Page 15",
      timestamp: "9:13",
      // LISTEN
      localMedia: `${localBase}/page-14-15.avif`,
      r2: `${imageBase}/page-14-15.avif`,
      imageAlt: "Marcel relaxing on his boat after returning the White Star.",
      mediaPosition: "bottom",
      prose: `Marcel is happy, too. Back on his boat, he reads the newspaper stories. Then he looks in the mirror. There is a thin, red line on his neck. “What a night!” he says. After that, he washes, has breakfast and opens the window. It is a beautiful, warm morning. Marcel looks up at the blue sky and smiles. “Now...” he thinks, “what's going to happen today?”`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-15", [
        // Sentence 1
        {
          segments: [
            { text: "Marcel is happy,", start: 0 },
            { text: "too.", start: 2.23 },
          ],
          translation: "Marcel também está feliz.",
        },
        // Sentence 2
        {
          segments: [
            { text: "Back on his", start: 0 },
            { text: "boat, he reads", start: 1.59 },
            { text: "the newspaper stories.", start: 3.3 },
          ],
          translation: "De volta ao seu barco, ele lê as matérias do jornal.",
        },
        // Sentence 3
        {
          segments: [
            { text: "Then he looks", start: 0 },
            { text: "in the mirror.", start: 1.71 },
          ],
          translation: "Depois olha no espelho.",
        },
        // Sentence 4
        {
          segments: [
            { text: "There is a", start: 0 },
            { text: "thin, red line", start: 1.53 },
            { text: "on his neck.", start: 3.24 },
          ],
          translation: "Há uma linha fina e vermelha no pescoço dele.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“What a night!”", start: 0 },
            { text: "he says.", start: 1.65 },
          ],
          translation: "“Que noite!” ele diz.",
        },
        // Sentence 6
        {
          segments: [
            { text: "After that, he", start: 0 },
            { text: "washes, has breakfast", start: 1.71 },
            { text: "and opens the", start: 3.84 },
            { text: "window.", start: 5.55 },
          ],
          translation: "Depois disso, ele se lava, toma café da manhã e abre a janela.",
        },
        // Sentence 7
        {
          segments: [
            { text: "It is a", start: 0 },
            { text: "beautiful, warm morning.", start: 1.35 },
          ],
          translation: "É uma manhã linda e quente.",
        },
        // Sentence 8
        {
          segments: [
            { text: "Marcel looks up", start: 0 },
            { text: "at the blue", start: 1.83 },
            { text: "sky and smiles.", start: 3.42 },
          ],
          translation: "Marcel olha para o céu azul e sorri.",
        },
        // Sentence 9
        {
          segments: [
            { text: "“Now...” he thinks,", start: 0 },
            { text: "“what’s going to", start: 2.11 },
            { text: "happen today?”", start: 3.88 },
          ],
          translation: "“Agora...” ele pensa, “o que será que vai acontecer hoje?”",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "What is on Marcel’s neck?",
          options: [
            {
              option: "There is a thin red line on his neck.",
              isCorrect: true,
            },
            { option: "There is some soap on his neck." },
            { option: "There is a diamond ring on his neck." },
          ],
        },
        {
          question: "What does he wonder about?",
          options: [
            { option: "He wonders where the thieves are now." },
            {
              option: "He wonders what is going to happen that day.",
              isCorrect: true,
            },
            { option: "He wonders who has his newspaper." },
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
            alt: "Marcel leaving his home on an old boat in Paris.",
            summary:
              "Marcel is a French mouse and he lives on an old boat in Paris.",
          },
          {
            img: `${imageBase}/page-2.avif`,
            alt: "Two suspicious men reading a magazine at the Louvre station.",
            summary:
              "At the metro station, Marcel hears two men talking about Zaza’s diamond ring.",
          },
          {
            img: `${imageBase}/page-3.avif`,
            alt: "Zaza Dupont wearing the White Star at the opera.",
            summary:
              "Marcel remembers the White Star and follows the two men onto the train.",
          },
          {
            img: `${imageBase}/page-4.avif`,
            alt: "Marcel looking through the window while Zaza calls the police.",
            summary:
              "Marcel loses the men, and Zaza is already telephoning the police.",
          },
          {
            img: `${imageBase}/page-5.avif`,
            alt: "The thieves escaping in a black car.",
            summary:
              "Marcel sees the thieves stealing a car and jumps onto its number-plate.",
          },
          {
            img: `${imageBase}/page-6.avif`,
            alt: "The thieves arriving at a Paris café.",
            summary:
              "Marcel rides on the number-plate until the car stops next to a café.",
          },
          {
            img: `${imageBase}/page-7.avif`,
            alt: "The thieves showing the White Star to a woman in the café.",
            summary: "In the café, the thieves show the White Star to a woman.",
          },
          {
            img: `${imageBase}/page-8-9.avif`,
            alt: "Marcel escaping through the crowded café with the White Star.",
            summary:
              "Marcel bites the man’s leg, takes the White Star and runs out of the café.",
          },
          {
            img: `${imageBase}/page-10.avif`,
            alt: "Marcel entering Zaza's bedroom while she sleeps.",
            summary:
              "Marcel sees the Sacré Coeur and walks back to Zaza’s house.",
          },
          {
            img: `${imageBase}/page-11.avif`,
            alt: "Marcel on Zaza's dressing table trying to remove the ring.",
            summary:
              "Marcel climbs onto Zaza’s table, but he cannot take the ring off.",
          },
          {
            img: `${imageBase}/page-12.avif`,
            alt: "Marcel using soap to remove the diamond ring.",
            summary:
              "Marcel uses soap, and the diamond ring comes off his neck.",
          },
          {
            img: `${imageBase}/page-13.avif`,
            alt: "Zaza finding the White Star on her bedroom table.",
            summary:
              "In the morning, Zaza finds the White Star and telephones the police.",
          },
          {
            img: `${imageBase}/page-14-15.avif`,
            alt: "Marcel relaxing on his boat after returning the White Star.",
            summary:
              "The newspapers say the ring is safe, and Marcel reads the story on his boat.",
          },
        ],
      },
    },
  ] satisfies AudiobookSection[],
};
