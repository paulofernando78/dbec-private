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
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-1", [
        // Sentence 1
        {
          segments: [
            { text: "Marcel" },
            { text: "is" },
            { text: "a" },
            { text: "French" },
            { text: "mouse." },
          ],
          translation: "Marcel é um rato francês.",
        },
        // Sentence 2
        {
          segments: [
            { text: "He" },
            { text: "lives" },
            { text: "on" },
            { text: "a" },
            { text: "beautiful" },
            { text: "old" },
            { text: "boat" },
            { text: "in" },
            { text: "Paris." },
            { text: "(His" },
            { text: "home" },
            { text: "is" },
            { text: "under" },
            { text: "the" },
            { text: "kitchen" },
            { text: "floor.)" },
          ],
          translation: "Ele mora num belo barco antigo em Paris. (A casa dele fica debaixo do chão da cozinha.)",
        },
        // Sentence 3
        {
          segments: [
            { text: "He" },
            { text: "likes" },
            { text: "books," },
            { text: "restaurants" },
            { text: "and" },
            { text: "old" },
            { text: "films." },
          ],
          translation: "Ele gosta de livros, restaurantes e filmes antigos.",
        },
        // Sentence 4
        {
          segments: [
            { text: "He" },
            { text: "likes" },
            { text: "the" },
            { text: "opera," },
            { text: "too." },
          ],
          translation: "Ele também gosta de ópera.",
        },
        // Sentence 5
        {
          segments: [
            { text: "One" },
            { text: "evening" },
            { text: "in" },
            { text: "June," },
            { text: "Marcel" },
            { text: "finishes" },
            { text: "a" },
            { text: "detective" },
            { text: "story." },
          ],
          translation: "Certa noite de junho, Marcel termina de ler uma história policial.",
        },
        // Sentence 6
        {
          segments: [
            { text: "Then" },
            { text: "he" },
            { text: "goes" },
            { text: "to" },
            { text: "have" },
            { text: "dinner" },
            { text: "with" },
            { text: "some" },
            { text: "friends." },
          ],
          translation: "Depois, vai jantar com uns amigos.",
        },
        // Sentence 7
        {
          segments: [
            { text: "They" },
            { text: "live" },
            { text: "in" },
            { text: "the" },
            { text: "metro" },
            { text: "station" },
            { text: "at" },
            { text: "the" },
            { text: "Louvre." },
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
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-2", [
        // Sentence 1
        {
          segments: [
            { text: "After" },
            { text: "dinner," },
            { text: "Marcel" },
            { text: "waits" },
            { text: "at" },
            { text: "the" },
            { text: "station." },
          ],
          translation: "Depois do jantar, Marcel espera na estação.",
        },
        // Sentence 2
        {
          segments: [
            { text: "He" },
            { text: "sees" },
            { text: "two" },
            { text: "men" },
            { text: "standing" },
            { text: "next" },
            { text: "to" },
            { text: "him." },
          ],
          translation: "Ele vê dois homens parados ao seu lado.",
        },
        // Sentence 3
        {
          segments: [
            { text: "The" },
            { text: "tall" },
            { text: "one" },
            { text: "is" },
            { text: "reading" },
            { text: "a" },
            { text: "magazine." },
          ],
          translation: "O alto está lendo uma revista.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“Look,”" },
            { text: "he" },
            { text: "says," },
            { text: "“here" },
            { text: "she" },
            { text: "is:" },
            { text: "‘Opera" },
            { text: "star" },
            { text: "Miss" },
            { text: "Zaza" },
            { text: "Dupont" },
            { text: "with" },
            { text: "her" },
            { text: "beautiful" },
            { text: "one" },
            { text: "million" },
            { text: "pound" },
            { text: "diamond" },
            { text: "ring" },
            { text: "—" },
            { text: "the" },
            { text: "White" },
            { text: "Star.’”" },
          ],
          translation: "“Olha,” ele diz, “aqui está ela: ‘A estrela da ópera, senhorita Zaza Dupont, com seu lindo anel de diamante de um milhão de libras — a Estrela Branca.’”",
        },
        // Sentence 5
        {
          segments: [
            { text: "“Her" },
            { text: "beautiful" },
            { text: "diamond" },
            { text: "ring?”" },
          ],
          translation: "“Seu lindo anel de diamante?”",
        },
        // Sentence 6
        {
          segments: [
            { text: "The" },
            { text: "short" },
            { text: "man" },
            { text: "looks" },
            { text: "at" },
            { text: "the" },
            { text: "photo" },
            { text: "and" },
            { text: "laughs." },
          ],
          translation: "O homem baixo olha a foto e ri.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“Not" },
            { text: "after" },
            { text: "tonight,”" },
            { text: "he" },
            { text: "says." },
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
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-3", [
        // Sentence 1
        {
          segments: [
            { text: "Marcel’s" },
            { text: "mouth" },
            { text: "opens." },
          ],
          translation: "A boca de Marcel se abre.",
        },
        // Sentence 2
        {
          segments: [
            { text: "“What?!" },
            { text: "Are" },
            { text: "the" },
            { text: "men" },
            { text: "going" },
            { text: "to" },
            { text: "steal" },
            { text: "Zaza" },
            { text: "Dupont’s" },
            { text: "diamond?”" },
          ],
          translation: "“O quê?! Os homens vão roubar o diamante de Zaza Dupont?”",
        },
        // Sentence 3
        {
          segments: [
            { text: "He" },
            { text: "remembers" },
            { text: "an" },
            { text: "evening" },
            { text: "at" },
            { text: "the" },
            { text: "opera" },
            { text: "two" },
            { text: "weeks" },
            { text: "before." },
          ],
          translation: "Ele se lembra de uma noite na ópera, duas semanas antes.",
        },
        // Sentence 4
        {
          segments: [
            { text: "Zaza’s" },
            { text: "green" },
            { text: "dress." },
          ],
          translation: "O vestido verde de Zaza.",
        },
        // Sentence 5
        {
          segments: [
            { text: "The" },
            { text: "music." },
          ],
          translation: "A música.",
        },
        // Sentence 6
        {
          segments: [
            { text: "The" },
            { text: "beautiful" },
            { text: "White" },
            { text: "Star" },
            { text: "on" },
            { text: "her" },
            { text: "finger." },
          ],
          translation: "A linda Estrela Branca no dedo dela.",
        },
        // Sentence 7
        {
          segments: [
            { text: "No!" },
          ],
          translation: "Não!",
        },
        // Sentence 8
        {
          segments: [
            { text: "They" },
            { text: "can’t" },
            { text: "steal" },
            { text: "it!" },
          ],
          translation: "Eles não podem roubá-la!",
        },
        // Sentence 9
        {
          segments: [
            { text: "The" },
            { text: "train" },
            { text: "comes" },
            { text: "and" },
            { text: "the" },
            { text: "men" },
            { text: "get" },
            { text: "on." },
          ],
          translation: "O trem chega e os homens entram.",
        },
        // Sentence 10
        {
          segments: [
            { text: "Marcel" },
            { text: "pulls" },
            { text: "down" },
            { text: "his" },
            { text: "hat" },
            { text: "and" },
            { text: "follows" },
            { text: "them." },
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
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-4", [
        // Sentence 1
        {
          segments: [
            { text: "Half" },
            { text: "an" },
            { text: "hour" },
            { text: "later" },
            { text: "he" },
            { text: "gets" },
            { text: "off" },
            { text: "again" },
            { text: "at" },
            { text: "La" },
            { text: "Mouette" },
            { text: "station." },
          ],
          translation: "Meia hora depois, ele desce na estação La Mouette.",
        },
        // Sentence 2
        {
          segments: [
            { text: "But" },
            { text: "there" },
            { text: "are" },
            { text: "hundreds" },
            { text: "of" },
            { text: "people," },
            { text: "and" },
            { text: "Marcel" },
            { text: "loses" },
            { text: "the" },
            { text: "two" },
            { text: "men." },
          ],
          translation: "Mas há centenas de pessoas, e Marcel perde os dois homens de vista.",
        },
        // Sentence 3
        {
          segments: [
            { text: "Then" },
            { text: "he" },
            { text: "sees" },
            { text: "an" },
            { text: "old" },
            { text: "mouse." },
          ],
          translation: "Então ele vê um rato velho.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“Excuse" },
            { text: "me,”" },
            { text: "he" },
            { text: "says." },
          ],
          translation: "“Com licença,” ele diz.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“Do" },
            { text: "you" },
            { text: "know" },
            { text: "where" },
            { text: "Zaza" },
            { text: "Dupont" },
            { text: "lives?”" },
          ],
          translation: "“Você sabe onde Zaza Dupont mora?”",
        },
        // Sentence 6
        {
          segments: [
            { text: "But" },
            { text: "when" },
            { text: "Marcel" },
            { text: "finds" },
            { text: "Zaza’s" },
            { text: "house," },
            { text: "it" },
            { text: "is" },
            { text: "too" },
            { text: "late." },
          ],
          translation: "Mas quando Marcel encontra a casa de Zaza, já é tarde demais.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“Yes" },
            { text: "—" },
            { text: "two" },
            { text: "men,”" },
            { text: "she" },
            { text: "is" },
            { text: "telling" },
            { text: "the" },
            { text: "police" },
            { text: "on" },
            { text: "the" },
            { text: "telephone." },
          ],
          translation: "“Sim — dois homens,” ela está dizendo à polícia ao telefone.",
        },
        // Sentence 8
        {
          segments: [
            { text: "“And" },
            { text: "they’ve" },
            { text: "got" },
            { text: "the" },
            { text: "White" },
            { text: "Star.”" },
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
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-5", [
        // Sentence 1
        {
          segments: [
            { text: "At" },
            { text: "that" },
            { text: "moment" },
            { text: "Marcel" },
            { text: "hears" },
            { text: "a" },
            { text: "motor" },
            { text: "start." },
          ],
          translation: "Naquele instante, Marcel ouve um motor ligar.",
        },
        // Sentence 2
        {
          segments: [
            { text: "“Where’s" },
            { text: "that" },
            { text: "coming" },
            { text: "from?”" },
            { text: "he" },
            { text: "thinks." },
          ],
          translation: "“De onde vem esse som?” ele pensa.",
        },
        // Sentence 3
        {
          segments: [
            { text: "Then" },
            { text: "he" },
            { text: "sees" },
            { text: "something" },
            { text: "at" },
            { text: "the" },
            { text: "end" },
            { text: "of" },
            { text: "the" },
            { text: "road." },
          ],
          translation: "Então ele vê alguma coisa no fim da rua.",
        },
        // Sentence 4
        {
          segments: [
            { text: "It’s" },
            { text: "them!" },
          ],
          translation: "São eles!",
        },
        // Sentence 5
        {
          segments: [
            { text: "It’s" },
            { text: "the" },
            { text: "thieves" },
            { text: "and" },
            { text: "they’re" },
            { text: "stealing" },
            { text: "a" },
            { text: "car!" },
          ],
          translation: "São os ladrões, e estão roubando um carro!",
        },
        // Sentence 6
        {
          segments: [
            { text: "He" },
            { text: "runs" },
            { text: "across" },
            { text: "Zaza’s" },
            { text: "garden" },
            { text: "and" },
            { text: "down" },
            { text: "the" },
            { text: "street." },
          ],
          translation: "Ele corre pelo jardim de Zaza e desce a rua.",
        },
        // Sentence 7
        {
          segments: [
            { text: "He" },
            { text: "can" },
            { text: "see" },
            { text: "the" },
            { text: "car’s" },
            { text: "number-plate." },
          ],
          translation: "Ele consegue ver a placa do carro.",
        },
        // Sentence 8
        {
          segments: [
            { text: "It’s" },
            { text: "near." },
          ],
          translation: "Está perto.",
        },
        // Sentence 9
        {
          segments: [
            { text: "Very" },
            { text: "near." },
          ],
          translation: "Muito perto.",
        },
        // Sentence 10
        {
          segments: [
            { text: "“Can" },
            { text: "I...?”" },
            { text: "he" },
            { text: "thinks," },
            { text: "and" },
            { text: "he" },
            { text: "jumps." },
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
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-6", [
        // Sentence 1
        {
          segments: [
            { text: "Yes!" },
          ],
          translation: "Sim!",
        },
        // Sentence 2
        {
          segments: [
            { text: "Marcel" },
            { text: "sits" },
            { text: "on" },
            { text: "the" },
            { text: "number-plate." },
          ],
          translation: "Marcel se senta na placa.",
        },
        // Sentence 3
        {
          segments: [
            { text: "“Good,”" },
            { text: "he" },
            { text: "thinks." },
          ],
          translation: "“Ótimo,” ele pensa.",
        },
        // Sentence 4
        {
          segments: [
            { text: "Then," },
            { text: "after" },
            { text: "a" },
            { text: "second" },
            { text: "or" },
            { text: "two..." },
          ],
          translation: "Então, depois de um segundo ou dois...",
        },
        // Sentence 5
        {
          segments: [
            { text: "“But" },
            { text: "what" },
            { text: "happens" },
            { text: "now?”" },
          ],
          translation: "“Mas e agora? O que vai acontecer?”",
        },
        // Sentence 6
        {
          segments: [
            { text: "The" },
            { text: "thieves" },
            { text: "drive" },
            { text: "across" },
            { text: "Paris" },
            { text: "very" },
            { text: "fast." },
          ],
          translation: "Os ladrões atravessam Paris bem rápido.",
        },
        // Sentence 7
        {
          segments: [
            { text: "Marcel" },
            { text: "can" },
            { text: "hear" },
            { text: "them" },
            { text: "in" },
            { text: "the" },
            { text: "car." },
          ],
          translation: "Marcel consegue ouvi-los dentro do carro.",
        },
        // Sentence 8
        {
          segments: [
            { text: "They" },
            { text: "are" },
            { text: "laughing" },
            { text: "and" },
            { text: "talking." },
          ],
          translation: "Eles estão rindo e conversando.",
        },
        // Sentence 9
        {
          segments: [
            { text: "But" },
            { text: "Marcel" },
            { text: "is" },
            { text: "not" },
            { text: "laughing." },
          ],
          translation: "Mas Marcel não está rindo.",
        },
        // Sentence 10
        {
          segments: [
            { text: "He" },
            { text: "is" },
            { text: "very," },
            { text: "very" },
            { text: "angry." },
          ],
          translation: "Ele está muito, muito furioso.",
        },
        // Sentence 11
        {
          segments: [
            { text: "After" },
            { text: "half" },
            { text: "an" },
            { text: "hour" },
            { text: "the" },
            { text: "car" },
            { text: "stops" },
            { text: "next" },
            { text: "to" },
            { text: "a" },
            { text: "café." },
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
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-7", [
        // Sentence 1
        {
          segments: [
            { text: "It" },
            { text: "is" },
            { text: "late" },
            { text: "and" },
            { text: "the" },
            { text: "café" },
            { text: "is" },
            { text: "quiet." },
          ],
          translation: "É tarde e o café está silencioso.",
        },
        // Sentence 2
        {
          segments: [
            { text: "In" },
            { text: "one" },
            { text: "corner" },
            { text: "there" },
            { text: "is" },
            { text: "a" },
            { text: "woman." },
          ],
          translation: "Num canto, há uma mulher.",
        },
        // Sentence 3
        {
          segments: [
            { text: "The" },
            { text: "thieves" },
            { text: "sit" },
            { text: "at" },
            { text: "her" },
            { text: "table." },
          ],
          translation: "Os ladrões se sentam à mesa dela.",
        },
        // Sentence 4
        {
          segments: [
            { text: "Marcel" },
            { text: "sits" },
            { text: "under" },
            { text: "the" },
            { text: "table" },
            { text: "and" },
            { text: "listens." },
          ],
          translation: "Marcel se esconde debaixo da mesa e escuta.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“Have" },
            { text: "you" },
            { text: "got" },
            { text: "it?”" },
            { text: "the" },
            { text: "woman" },
            { text: "asks." },
          ],
          translation: "“Vocês estão com ele?” a mulher pergunta.",
        },
        // Sentence 6
        {
          segments: [
            { text: "The" },
            { text: "tall" },
            { text: "man" },
            { text: "takes" },
            { text: "a" },
            { text: "box" },
            { text: "from" },
            { text: "his" },
            { text: "jacket." },
          ],
          translation: "O homem alto tira uma caixa do paletó.",
        },
        // Sentence 7
        {
          segments: [
            { text: "Then" },
            { text: "he" },
            { text: "opens" },
            { text: "it." },
          ],
          translation: "Depois ele a abre.",
        },
        // Sentence 8
        {
          segments: [
            { text: "“Look,”" },
            { text: "he" },
            { text: "says." },
          ],
          translation: "“Olha,” ele diz.",
        },
        // Sentence 9
        {
          segments: [
            { text: "“Ahhh!”" },
          ],
          translation: "“Aaah!”",
        },
        // Sentence 10
        {
          segments: [
            { text: "The" },
            { text: "woman" },
            { text: "puts" },
            { text: "a" },
            { text: "hand" },
            { text: "to" },
            { text: "her" },
            { text: "mouth." },
          ],
          translation: "A mulher leva a mão à boca.",
        },
        // Sentence 11
        {
          segments: [
            { text: "“What" },
            { text: "a" },
            { text: "beautiful" },
            { text: "diamond!”" },
          ],
          translation: "“Que diamante lindo!”",
        },
        // Sentence 12
        {
          segments: [
            { text: "“This" },
            { text: "is" },
            { text: "it,”" },
            { text: "thinks" },
            { text: "Marcel." },
          ],
          translation: "“É agora,” pensa Marcel.",
        },
        // Sentence 13
        {
          segments: [
            { text: "“This" },
            { text: "is" },
            { text: "the" },
            { text: "moment.”" },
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
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-8", [
        // Sentence 1
        {
          segments: [
            { text: "He" },
            { text: "bites" },
            { text: "the" },
            { text: "tall" },
            { text: "man’s" },
            { text: "leg" },
            { text: "very" },
            { text: "hard." },
          ],
          translation: "Ele morde a perna do homem alto com muita força.",
        },
        // Sentence 2
        {
          segments: [
            { text: "“Aiiieee!”" },
          ],
          translation: "“Aiiieee!”",
        },
        // Sentence 3
        {
          segments: [
            { text: "The" },
            { text: "tall" },
            { text: "man" },
            { text: "throws" },
            { text: "up" },
            { text: "his" },
            { text: "arms." },
          ],
          translation: "O homem alto ergue os braços.",
        },
        // Sentence 4
        {
          segments: [
            { text: "The" },
            { text: "box" },
            { text: "and" },
            { text: "the" },
            { text: "White" },
            { text: "Star" },
            { text: "fly" },
            { text: "across" },
            { text: "the" },
            { text: "room." },
          ],
          translation: "A caixa e a Estrela Branca voam pelo salão.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“What’s" },
            { text: "that" },
            { text: "on" },
            { text: "the" },
            { text: "floor?”" },
            { text: "one" },
            { text: "waiter" },
            { text: "asks." },
          ],
          translation: "“O que é aquilo no chão?” pergunta um garçom.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“I" },
            { text: "don’t" },
            { text: "know,”" },
            { text: "says" },
            { text: "another." },
          ],
          translation: "“Não sei,” diz outro.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“Is" },
            { text: "it...?" },
            { text: "No," },
            { text: "it" },
            { text: "can’t" },
            { text: "be" },
            { text: "a" },
            { text: "diam...”" },
          ],
          translation: "“Será que é...? Não, não pode ser um dia...”",
        },
        // Sentence 8
        {
          segments: [
            { text: "But" },
            { text: "before" },
            { text: "he" },
            { text: "can" },
            { text: "finish," },
            { text: "Marcel" },
            { text: "runs" },
            { text: "across" },
            { text: "the" },
            { text: "room." },
          ],
          translation: "Mas antes que ele termine, Marcel corre pelo salão.",
        },
        // Sentence 9
        {
          segments: [
            { text: "He" },
            { text: "puts" },
            { text: "the" },
            { text: "White" },
            { text: "Star" },
            { text: "around" },
            { text: "his" },
            { text: "neck." },
          ],
          translation: "Ele coloca a Estrela Branca no pescoço.",
        },
        // Sentence 10
        {
          segments: [
            { text: "Then" },
            { text: "he" },
            { text: "runs" },
            { text: "to" },
            { text: "the" },
            { text: "door." },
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
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-9", [
        // Sentence 1
        {
          segments: [
            { text: "The" },
            { text: "thieves" },
            { text: "jump" },
            { text: "up" },
            { text: "and" },
            { text: "follow" },
            { text: "him." },
          ],
          translation: "Os ladrões pulam e vão atrás dele.",
        },
        // Sentence 2
        {
          segments: [
            { text: "Suddenly," },
            { text: "there" },
            { text: "are" },
            { text: "tables" },
            { text: "and" },
            { text: "chairs" },
            { text: "everywhere." },
          ],
          translation: "De repente, há mesas e cadeiras para todo lado.",
        },
        // Sentence 3
        {
          segments: [
            { text: "“What’s" },
            { text: "happening?”" },
            { text: "an" },
            { text: "old" },
            { text: "man" },
            { text: "asks." },
          ],
          translation: "“O que está acontecendo?” pergunta um velho.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“I" },
            { text: "don’t" },
            { text: "know,”" },
            { text: "his" },
            { text: "wife" },
            { text: "answers." },
          ],
          translation: "“Não sei,” responde a esposa.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“Who" },
            { text: "can" },
            { text: "understand" },
            { text: "young" },
            { text: "people" },
            { text: "these" },
            { text: "days?”" },
          ],
          translation: "“Quem consegue entender os jovens hoje em dia?”",
        },
        // Sentence 6
        {
          segments: [
            { text: "“Stop" },
            { text: "that" },
            { text: "mouse!”" },
            { text: "says" },
            { text: "the" },
            { text: "tall" },
            { text: "man." },
          ],
          translation: "“Pega esse rato!” diz o homem alto.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“Shut" },
            { text: "the" },
            { text: "door!”" },
            { text: "says" },
            { text: "the" },
            { text: "short" },
            { text: "one." },
          ],
          translation: "“Fecha a porta!” diz o baixinho.",
        },
        // Sentence 8
        {
          segments: [
            { text: "But" },
            { text: "they" },
            { text: "are" },
            { text: "too" },
            { text: "late." },
          ],
          translation: "Mas é tarde demais.",
        },
        // Sentence 9
        {
          segments: [
            { text: "Marcel" },
            { text: "runs" },
            { text: "out" },
            { text: "of" },
            { text: "the" },
            { text: "café" },
            { text: "and" },
            { text: "does" },
            { text: "not" },
            { text: "look" },
            { text: "back." },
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
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-10", [
        // Sentence 1
        {
          segments: [
            { text: "After" },
            { text: "ten" },
            { text: "minutes" },
            { text: "he" },
            { text: "stops." },
          ],
          translation: "Depois de dez minutos, ele para.",
        },
        // Sentence 2
        {
          segments: [
            { text: "There" },
            { text: "is" },
            { text: "nobody" },
            { text: "following" },
            { text: "him," },
            { text: "but..." },
            { text: "where" },
            { text: "is" },
            { text: "he?" },
          ],
          translation: "Ninguém o está seguindo, mas... onde ele está?",
        },
        // Sentence 3
        {
          segments: [
            { text: "Marcel" },
            { text: "looks" },
            { text: "right" },
            { text: "and" },
            { text: "left." },
          ],
          translation: "Marcel olha para a direita e para a esquerda.",
        },
        // Sentence 4
        {
          segments: [
            { text: "Then" },
            { text: "he" },
            { text: "sees" },
            { text: "a" },
            { text: "big," },
            { text: "white" },
            { text: "church." },
          ],
          translation: "Então ele vê uma igreja grande e branca.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“Ah!" },
            { text: "—" },
            { text: "the" },
            { text: "Sacré" },
            { text: "Coeur,”" },
            { text: "he" },
            { text: "thinks." },
          ],
          translation: "“Ah! — o Sacré Coeur,” ele pensa.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“Now" },
            { text: "I" },
            { text: "know" },
            { text: "where" },
            { text: "I" },
            { text: "am.”" },
          ],
          translation: "“Agora eu sei onde estou.”",
        },
        // Sentence 7
        {
          segments: [
            { text: "It" },
            { text: "is" },
            { text: "late" },
            { text: "and" },
            { text: "there" },
            { text: "are" },
            { text: "no" },
            { text: "metro" },
            { text: "trains," },
            { text: "but" },
            { text: "Marcel" },
            { text: "is" },
            { text: "not" },
            { text: "tired." },
          ],
          translation: "É tarde e não há trens de metrô, mas Marcel não está cansado.",
        },
        // Sentence 8
        {
          segments: [
            { text: "He" },
            { text: "walks" },
            { text: "back" },
            { text: "to" },
            { text: "Zaza’s" },
            { text: "house." },
          ],
          translation: "Ele volta a pé para a casa de Zaza.",
        },
        // Sentence 9
        {
          segments: [
            { text: "When" },
            { text: "he" },
            { text: "gets" },
            { text: "there," },
            { text: "she" },
            { text: "is" },
            { text: "asleep" },
            { text: "in" },
            { text: "bed." },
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
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-11", [
        // Sentence 1
        {
          segments: [
            { text: "There" },
            { text: "is" },
            { text: "a" },
            { text: "table" },
            { text: "next" },
            { text: "to" },
            { text: "the" },
            { text: "window." },
          ],
          translation: "Há uma mesa perto da janela.",
        },
        // Sentence 2
        {
          segments: [
            { text: "On" },
            { text: "it," },
            { text: "Marcel" },
            { text: "can" },
            { text: "see" },
            { text: "lots" },
            { text: "of" },
            { text: "photographs," },
            { text: "boxes," },
            { text: "and" },
            { text: "perfume" },
            { text: "bottles." },
          ],
          translation: "Em cima dela, Marcel vê muitas fotografias, caixas e frascos de perfume.",
        },
        // Sentence 3
        {
          segments: [
            { text: "He" },
            { text: "runs" },
            { text: "across" },
            { text: "the" },
            { text: "floor" },
            { text: "and" },
            { text: "up" },
            { text: "one" },
            { text: "leg" },
            { text: "of" },
            { text: "the" },
            { text: "table." },
          ],
          translation: "Ele corre pelo chão e sobe por uma das pernas da mesa.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“Now...”" },
            { text: "he" },
            { text: "thinks," },
            { text: "“...it’s" },
            { text: "time" },
            { text: "to" },
            { text: "take" },
            { text: "off" },
            { text: "the" },
            { text: "White" },
            { text: "Star." },
            { text: "In" },
            { text: "the" },
            { text: "morning" },
            { text: "Zaza" },
            { text: "is" },
            { text: "going" },
            { text: "to" },
            { text: "be" },
            { text: "very...”" },
          ],
          translation: "“Agora...” ele pensa, “...é hora de tirar a Estrela Branca. De manhã, Zaza vai ficar muito...”",
        },
        // Sentence 5
        {
          segments: [
            { text: "Then" },
            { text: "Marcel" },
            { text: "stops." },
          ],
          translation: "Então Marcel para.",
        },
        // Sentence 6
        {
          segments: [
            { text: "Oh," },
            { text: "no!" },
          ],
          translation: "Ah, não!",
        },
        // Sentence 7
        {
          segments: [
            { text: "He" },
            { text: "can’t" },
            { text: "take" },
            { text: "the" },
            { text: "ring" },
            { text: "off." },
          ],
          translation: "Ele não consegue tirar o anel.",
        },
        // Sentence 8
        {
          segments: [
            { text: "He" },
            { text: "pulls" },
            { text: "and" },
            { text: "pulls," },
            { text: "but" },
            { text: "nothing" },
            { text: "happens." },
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
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-12", [
        // Sentence 1
        {
          segments: [
            { text: "“Now" },
            { text: "what?”" },
            { text: "he" },
            { text: "thinks." },
          ],
          translation: "“E agora?” ele pensa.",
        },
        // Sentence 2
        {
          segments: [
            { text: "Then..." },
          ],
          translation: "Então...",
        },
        // Sentence 3
        {
          segments: [
            { text: "“Of" },
            { text: "course!" },
            { text: "Some" },
            { text: "soap!”" },
          ],
          translation: "“Claro! Um pouco de sabão!”",
        },
        // Sentence 4
        {
          segments: [
            { text: "He" },
            { text: "runs" },
            { text: "down" },
            { text: "the" },
            { text: "table" },
            { text: "leg" },
            { text: "and" },
            { text: "across" },
            { text: "the" },
            { text: "floor." },
          ],
          translation: "Ele desce pela perna da mesa e atravessa o chão.",
        },
        // Sentence 5
        {
          segments: [
            { text: "Zaza’s" },
            { text: "bathroom" },
            { text: "door" },
            { text: "is" },
            { text: "open." },
          ],
          translation: "A porta do banheiro de Zaza está aberta.",
        },
        // Sentence 6
        {
          segments: [
            { text: "Marcel" },
            { text: "goes" },
            { text: "in" },
            { text: "and" },
            { text: "looks" },
            { text: "up." },
          ],
          translation: "Marcel entra e olha para cima.",
        },
        // Sentence 7
        {
          segments: [
            { text: "A" },
            { text: "soap" },
            { text: "dish" },
            { text: "is" },
            { text: "above" },
            { text: "his" },
            { text: "head." },
          ],
          translation: "Uma saboneteira está acima da cabeça dele.",
        },
        // Sentence 8
        {
          segments: [
            { text: "Ten" },
            { text: "seconds" },
            { text: "later" },
            { text: "he" },
            { text: "is" },
            { text: "sitting" },
            { text: "in" },
            { text: "it." },
          ],
          translation: "Dez segundos depois, ele está sentado nela.",
        },
        // Sentence 9
        {
          segments: [
            { text: "He" },
            { text: "puts" },
            { text: "some" },
            { text: "soap" },
            { text: "on" },
            { text: "his" },
            { text: "neck." },
          ],
          translation: "Ele põe um pouco de sabão no pescoço.",
        },
        // Sentence 10
        {
          segments: [
            { text: "Then" },
            { text: "he" },
            { text: "closes" },
            { text: "his" },
            { text: "eyes" },
            { text: "and" },
            { text: "pulls" },
            { text: "again." },
          ],
          translation: "Depois fecha os olhos e puxa de novo.",
        },
        // Sentence 11
        {
          segments: [
            { text: "Yes!" },
          ],
          translation: "Sim!",
        },
        // Sentence 12
        {
          segments: [
            { text: "This" },
            { text: "time" },
            { text: "the" },
            { text: "diamond" },
            { text: "ring" },
            { text: "comes" },
            { text: "off!" },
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
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-13", [
        // Sentence 1
        {
          segments: [
            { text: "In" },
            { text: "the" },
            { text: "morning" },
            { text: "Zaza" },
            { text: "finds" },
            { text: "the" },
            { text: "White" },
            { text: "Star." },
          ],
          translation: "De manhã, Zaza encontra a Estrela Branca.",
        },
        // Sentence 2
        {
          segments: [
            { text: "It" },
            { text: "is" },
            { text: "on" },
            { text: "her" },
            { text: "bedroom" },
            { text: "table" },
            { text: "between" },
            { text: "two" },
            { text: "perfume" },
            { text: "bottles." },
          ],
          translation: "Está na mesinha do quarto, entre dois frascos de perfume.",
        },
        // Sentence 3
        {
          segments: [
            { text: "“But..." },
            { text: "I" },
            { text: "don’t" },
            { text: "understand,”" },
            { text: "she" },
            { text: "says." },
          ],
          translation: "“Mas... eu não entendo,” ela diz.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“Thieves" },
            { text: "don’t" },
            { text: "bring" },
            { text: "things" },
            { text: "back." },
            { text: "How...?”" },
          ],
          translation: "“Ladrões não devolvem as coisas. Como...?”",
        },
        // Sentence 5
        {
          segments: [
            { text: "She" },
            { text: "looks" },
            { text: "at" },
            { text: "the" },
            { text: "ring." },
          ],
          translation: "Ela olha para o anel.",
        },
        // Sentence 6
        {
          segments: [
            { text: "Then" },
            { text: "she" },
            { text: "looks" },
            { text: "at" },
            { text: "her" },
            { text: "face" },
            { text: "in" },
            { text: "the" },
            { text: "mirror." },
          ],
          translation: "Depois olha para o próprio rosto no espelho.",
        },
        // Sentence 7
        {
          segments: [
            { text: "Then" },
            { text: "she" },
            { text: "looks" },
            { text: "at" },
            { text: "the" },
            { text: "ring" },
            { text: "again." },
          ],
          translation: "Depois olha para o anel de novo.",
        },
        // Sentence 8
        {
          segments: [
            { text: "“And" },
            { text: "why" },
            { text: "is" },
            { text: "there" },
            { text: "soap" },
            { text: "on" },
            { text: "it?”" },
          ],
          translation: "“E por que tem sabão nele?”",
        },
        // Sentence 9
        {
          segments: [
            { text: "She" },
            { text: "telephones" },
            { text: "the" },
            { text: "police." },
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
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-14", [
        // Sentence 1
        {
          segments: [
            { text: "Next" },
            { text: "day," },
            { text: "Zaza’s" },
            { text: "story" },
            { text: "is" },
            { text: "in" },
            { text: "all" },
            { text: "the" },
            { text: "newspapers." },
          ],
          translation: "No dia seguinte, a história de Zaza está em todos os jornais.",
        },
        // Sentence 2
        {
          segments: [
            { text: "“Opera" },
            { text: "star’s" },
            { text: "£1,000,000" },
            { text: "ring" },
            { text: "is" },
            { text: "safe”" },
            { text: "says" },
            { text: "one." },
          ],
          translation: "“O anel de £1.000.000 da estrela da ópera está a salvo,” diz um.",
        },
        // Sentence 3
        {
          segments: [
            { text: "“Thieves" },
            { text: "bring" },
            { text: "back" },
            { text: "Dupont" },
            { text: "diamond”" },
            { text: "says" },
            { text: "another." },
          ],
          translation: "“Ladrões devolvem o diamante de Dupont,” diz outro.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“Now" },
            { text: "police" },
            { text: "ask," },
            { text: "‘Why?’”" },
          ],
          translation: "“Agora a polícia pergunta: ‘Por quê?’”",
        },
        // Sentence 5
        {
          segments: [
            { text: "And" },
            { text: "there" },
            { text: "are" },
            { text: "lots" },
            { text: "of" },
            { text: "photos" },
            { text: "of" },
            { text: "Zaza" },
            { text: "with" },
            { text: "the" },
            { text: "White" },
            { text: "Star." },
          ],
          translation: "E há muitas fotos de Zaza com a Estrela Branca.",
        },
        // Sentence 6
        {
          segments: [
            { text: "At" },
            { text: "home." },
          ],
          translation: "Em casa.",
        },
        // Sentence 7
        {
          segments: [
            { text: "At" },
            { text: "the" },
            { text: "opera" },
            { text: "house." },
          ],
          translation: "Na ópera.",
        },
        // Sentence 8
        {
          segments: [
            { text: "Standing" },
            { text: "in" },
            { text: "front" },
            { text: "of" },
            { text: "the" },
            { text: "Eiffel" },
            { text: "Tower." },
          ],
          translation: "Em pé diante da Torre Eiffel.",
        },
        // Sentence 9
        {
          segments: [
            { text: "She" },
            { text: "looks" },
            { text: "very" },
            { text: "happy" },
            { text: "in" },
            { text: "all" },
            { text: "of" },
            { text: "them." },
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
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-15", [
        // Sentence 1
        {
          segments: [
            { text: "Marcel" },
            { text: "is" },
            { text: "happy," },
            { text: "too." },
          ],
          translation: "Marcel também está feliz.",
        },
        // Sentence 2
        {
          segments: [
            { text: "Back" },
            { text: "on" },
            { text: "his" },
            { text: "boat," },
            { text: "he" },
            { text: "reads" },
            { text: "the" },
            { text: "newspaper" },
            { text: "stories." },
          ],
          translation: "De volta ao seu barco, ele lê as matérias do jornal.",
        },
        // Sentence 3
        {
          segments: [
            { text: "Then" },
            { text: "he" },
            { text: "looks" },
            { text: "in" },
            { text: "the" },
            { text: "mirror." },
          ],
          translation: "Depois olha no espelho.",
        },
        // Sentence 4
        {
          segments: [
            { text: "There" },
            { text: "is" },
            { text: "a" },
            { text: "thin," },
            { text: "red" },
            { text: "line" },
            { text: "on" },
            { text: "his" },
            { text: "neck." },
          ],
          translation: "Há uma linha fina e vermelha no pescoço dele.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“What" },
            { text: "a" },
            { text: "night!”" },
            { text: "he" },
            { text: "says." },
          ],
          translation: "“Que noite!” ele diz.",
        },
        // Sentence 6
        {
          segments: [
            { text: "After" },
            { text: "that," },
            { text: "he" },
            { text: "washes," },
            { text: "has" },
            { text: "breakfast" },
            { text: "and" },
            { text: "opens" },
            { text: "the" },
            { text: "window." },
          ],
          translation: "Depois disso, ele se lava, toma café da manhã e abre a janela.",
        },
        // Sentence 7
        {
          segments: [
            { text: "It" },
            { text: "is" },
            { text: "a" },
            { text: "beautiful," },
            { text: "warm" },
            { text: "morning." },
          ],
          translation: "É uma manhã linda e quente.",
        },
        // Sentence 8
        {
          segments: [
            { text: "Marcel" },
            { text: "looks" },
            { text: "up" },
            { text: "at" },
            { text: "the" },
            { text: "blue" },
            { text: "sky" },
            { text: "and" },
            { text: "smiles." },
          ],
          translation: "Marcel olha para o céu azul e sorri.",
        },
        // Sentence 9
        {
          segments: [
            { text: "“Now...”" },
            { text: "he" },
            { text: "thinks," },
            { text: "“what’s" },
            { text: "going" },
            { text: "to" },
            { text: "happen" },
            { text: "today?”" },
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
