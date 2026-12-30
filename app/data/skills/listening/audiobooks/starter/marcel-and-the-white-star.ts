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
            { word: "Marcel" },
            { word: "is" },
            { word: "a" },
            { word: "French" },
            { word: "mouse." },
          ],
          translation: "Marcel é um rato francês.",
        },
        // Sentence 2
        {
          segments: [
            { word: "He" },
            { word: "lives" },
            { word: "on" },
            { word: "a" },
            { word: "beautiful" },
            { word: "old" },
            { word: "boat" },
            { word: "in" },
            { word: "Paris." },
            { word: "(His" },
            { word: "home" },
            { word: "is" },
            { word: "under" },
            { word: "the" },
            { word: "kitchen" },
            { word: "floor.)" },
          ],
          translation: "Ele mora num belo barco antigo em Paris. (A casa dele fica debaixo do chão da cozinha.)",
        },
        // Sentence 3
        {
          segments: [
            { word: "He" },
            { word: "likes" },
            { word: "books," },
            { word: "restaurants" },
            { word: "and" },
            { word: "old" },
            { word: "films." },
          ],
          translation: "Ele gosta de livros, restaurantes e filmes antigos.",
        },
        // Sentence 4
        {
          segments: [
            { word: "He" },
            { word: "likes" },
            { word: "the" },
            { word: "opera," },
            { word: "too." },
          ],
          translation: "Ele também gosta de ópera.",
        },
        // Sentence 5
        {
          segments: [
            { word: "One" },
            { word: "evening" },
            { word: "in" },
            { word: "June," },
            { word: "Marcel" },
            { word: "finishes" },
            { word: "a" },
            { word: "detective" },
            { word: "story." },
          ],
          translation: "Certa noite de junho, Marcel termina de ler uma história policial.",
        },
        // Sentence 6
        {
          segments: [
            { word: "Then" },
            { word: "he" },
            { word: "goes" },
            { word: "to" },
            { word: "have" },
            { word: "dinner" },
            { word: "with" },
            { word: "some" },
            { word: "friends." },
          ],
          translation: "Depois, vai jantar com uns amigos.",
        },
        // Sentence 7
        {
          segments: [
            { word: "They" },
            { word: "live" },
            { word: "in" },
            { word: "the" },
            { word: "metro" },
            { word: "station" },
            { word: "at" },
            { word: "the" },
            { word: "Louvre." },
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
            { word: "After" },
            { word: "dinner," },
            { word: "Marcel" },
            { word: "waits" },
            { word: "at" },
            { word: "the" },
            { word: "station." },
          ],
          translation: "Depois do jantar, Marcel espera na estação.",
        },
        // Sentence 2
        {
          segments: [
            { word: "He" },
            { word: "sees" },
            { word: "two" },
            { word: "men" },
            { word: "standing" },
            { word: "next" },
            { word: "to" },
            { word: "him." },
          ],
          translation: "Ele vê dois homens parados ao seu lado.",
        },
        // Sentence 3
        {
          segments: [
            { word: "The" },
            { word: "tall" },
            { word: "one" },
            { word: "is" },
            { word: "reading" },
            { word: "a" },
            { word: "magazine." },
          ],
          translation: "O alto está lendo uma revista.",
        },
        // Sentence 4
        {
          segments: [
            { word: "“Look,”" },
            { word: "he" },
            { word: "says," },
            { word: "“here" },
            { word: "she" },
            { word: "is:" },
            { word: "‘Opera" },
            { word: "star" },
            { word: "Miss" },
            { word: "Zaza" },
            { word: "Dupont" },
            { word: "with" },
            { word: "her" },
            { word: "beautiful" },
            { word: "one" },
            { word: "million" },
            { word: "pound" },
            { word: "diamond" },
            { word: "ring" },
            { word: "—" },
            { word: "the" },
            { word: "White" },
            { word: "Star.’”" },
          ],
          translation: "“Olha,” ele diz, “aqui está ela: ‘A estrela da ópera, senhorita Zaza Dupont, com seu lindo anel de diamante de um milhão de libras — a Estrela Branca.’”",
        },
        // Sentence 5
        {
          segments: [
            { word: "“Her" },
            { word: "beautiful" },
            { word: "diamond" },
            { word: "ring?”" },
          ],
          translation: "“Seu lindo anel de diamante?”",
        },
        // Sentence 6
        {
          segments: [
            { word: "The" },
            { word: "short" },
            { word: "man" },
            { word: "looks" },
            { word: "at" },
            { word: "the" },
            { word: "photo" },
            { word: "and" },
            { word: "laughs." },
          ],
          translation: "O homem baixo olha a foto e ri.",
        },
        // Sentence 7
        {
          segments: [
            { word: "“Not" },
            { word: "after" },
            { word: "tonight,”" },
            { word: "he" },
            { word: "says." },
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
            { word: "Marcel’s" },
            { word: "mouth" },
            { word: "opens." },
          ],
          translation: "A boca de Marcel se abre.",
        },
        // Sentence 2
        {
          segments: [
            { word: "“What?!" },
            { word: "Are" },
            { word: "the" },
            { word: "men" },
            { word: "going" },
            { word: "to" },
            { word: "steal" },
            { word: "Zaza" },
            { word: "Dupont’s" },
            { word: "diamond?”" },
          ],
          translation: "“O quê?! Os homens vão roubar o diamante de Zaza Dupont?”",
        },
        // Sentence 3
        {
          segments: [
            { word: "He" },
            { word: "remembers" },
            { word: "an" },
            { word: "evening" },
            { word: "at" },
            { word: "the" },
            { word: "opera" },
            { word: "two" },
            { word: "weeks" },
            { word: "before." },
          ],
          translation: "Ele se lembra de uma noite na ópera, duas semanas antes.",
        },
        // Sentence 4
        {
          segments: [
            { word: "Zaza’s" },
            { word: "green" },
            { word: "dress." },
          ],
          translation: "O vestido verde de Zaza.",
        },
        // Sentence 5
        {
          segments: [
            { word: "The" },
            { word: "music." },
          ],
          translation: "A música.",
        },
        // Sentence 6
        {
          segments: [
            { word: "The" },
            { word: "beautiful" },
            { word: "White" },
            { word: "Star" },
            { word: "on" },
            { word: "her" },
            { word: "finger." },
          ],
          translation: "A linda Estrela Branca no dedo dela.",
        },
        // Sentence 7
        {
          segments: [
            { word: "No!" },
          ],
          translation: "Não!",
        },
        // Sentence 8
        {
          segments: [
            { word: "They" },
            { word: "can’t" },
            { word: "steal" },
            { word: "it!" },
          ],
          translation: "Eles não podem roubá-la!",
        },
        // Sentence 9
        {
          segments: [
            { word: "The" },
            { word: "train" },
            { word: "comes" },
            { word: "and" },
            { word: "the" },
            { word: "men" },
            { word: "get" },
            { word: "on." },
          ],
          translation: "O trem chega e os homens entram.",
        },
        // Sentence 10
        {
          segments: [
            { word: "Marcel" },
            { word: "pulls" },
            { word: "down" },
            { word: "his" },
            { word: "hat" },
            { word: "and" },
            { word: "follows" },
            { word: "them." },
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
            { word: "Half" },
            { word: "an" },
            { word: "hour" },
            { word: "later" },
            { word: "he" },
            { word: "gets" },
            { word: "off" },
            { word: "again" },
            { word: "at" },
            { word: "La" },
            { word: "Mouette" },
            { word: "station." },
          ],
          translation: "Meia hora depois, ele desce na estação La Mouette.",
        },
        // Sentence 2
        {
          segments: [
            { word: "But" },
            { word: "there" },
            { word: "are" },
            { word: "hundreds" },
            { word: "of" },
            { word: "people," },
            { word: "and" },
            { word: "Marcel" },
            { word: "loses" },
            { word: "the" },
            { word: "two" },
            { word: "men." },
          ],
          translation: "Mas há centenas de pessoas, e Marcel perde os dois homens de vista.",
        },
        // Sentence 3
        {
          segments: [
            { word: "Then" },
            { word: "he" },
            { word: "sees" },
            { word: "an" },
            { word: "old" },
            { word: "mouse." },
          ],
          translation: "Então ele vê um rato velho.",
        },
        // Sentence 4
        {
          segments: [
            { word: "“Excuse" },
            { word: "me,”" },
            { word: "he" },
            { word: "says." },
          ],
          translation: "“Com licença,” ele diz.",
        },
        // Sentence 5
        {
          segments: [
            { word: "“Do" },
            { word: "you" },
            { word: "know" },
            { word: "where" },
            { word: "Zaza" },
            { word: "Dupont" },
            { word: "lives?”" },
          ],
          translation: "“Você sabe onde Zaza Dupont mora?”",
        },
        // Sentence 6
        {
          segments: [
            { word: "But" },
            { word: "when" },
            { word: "Marcel" },
            { word: "finds" },
            { word: "Zaza’s" },
            { word: "house," },
            { word: "it" },
            { word: "is" },
            { word: "too" },
            { word: "late." },
          ],
          translation: "Mas quando Marcel encontra a casa de Zaza, já é tarde demais.",
        },
        // Sentence 7
        {
          segments: [
            { word: "“Yes" },
            { word: "—" },
            { word: "two" },
            { word: "men,”" },
            { word: "she" },
            { word: "is" },
            { word: "telling" },
            { word: "the" },
            { word: "police" },
            { word: "on" },
            { word: "the" },
            { word: "telephone." },
          ],
          translation: "“Sim — dois homens,” ela está dizendo à polícia ao telefone.",
        },
        // Sentence 8
        {
          segments: [
            { word: "“And" },
            { word: "they’ve" },
            { word: "got" },
            { word: "the" },
            { word: "White" },
            { word: "Star.”" },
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
            { word: "At" },
            { word: "that" },
            { word: "moment" },
            { word: "Marcel" },
            { word: "hears" },
            { word: "a" },
            { word: "motor" },
            { word: "start." },
          ],
          translation: "Naquele instante, Marcel ouve um motor ligar.",
        },
        // Sentence 2
        {
          segments: [
            { word: "“Where’s" },
            { word: "that" },
            { word: "coming" },
            { word: "from?”" },
            { word: "he" },
            { word: "thinks." },
          ],
          translation: "“De onde vem esse som?” ele pensa.",
        },
        // Sentence 3
        {
          segments: [
            { word: "Then" },
            { word: "he" },
            { word: "sees" },
            { word: "something" },
            { word: "at" },
            { word: "the" },
            { word: "end" },
            { word: "of" },
            { word: "the" },
            { word: "road." },
          ],
          translation: "Então ele vê alguma coisa no fim da rua.",
        },
        // Sentence 4
        {
          segments: [
            { word: "It’s" },
            { word: "them!" },
          ],
          translation: "São eles!",
        },
        // Sentence 5
        {
          segments: [
            { word: "It’s" },
            { word: "the" },
            { word: "thieves" },
            { word: "and" },
            { word: "they’re" },
            { word: "stealing" },
            { word: "a" },
            { word: "car!" },
          ],
          translation: "São os ladrões, e estão roubando um carro!",
        },
        // Sentence 6
        {
          segments: [
            { word: "He" },
            { word: "runs" },
            { word: "across" },
            { word: "Zaza’s" },
            { word: "garden" },
            { word: "and" },
            { word: "down" },
            { word: "the" },
            { word: "street." },
          ],
          translation: "Ele corre pelo jardim de Zaza e desce a rua.",
        },
        // Sentence 7
        {
          segments: [
            { word: "He" },
            { word: "can" },
            { word: "see" },
            { word: "the" },
            { word: "car’s" },
            { word: "number-plate." },
          ],
          translation: "Ele consegue ver a placa do carro.",
        },
        // Sentence 8
        {
          segments: [
            { word: "It’s" },
            { word: "near." },
          ],
          translation: "Está perto.",
        },
        // Sentence 9
        {
          segments: [
            { word: "Very" },
            { word: "near." },
          ],
          translation: "Muito perto.",
        },
        // Sentence 10
        {
          segments: [
            { word: "“Can" },
            { word: "I...?”" },
            { word: "he" },
            { word: "thinks," },
            { word: "and" },
            { word: "he" },
            { word: "jumps." },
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
            { word: "Yes!" },
          ],
          translation: "Sim!",
        },
        // Sentence 2
        {
          segments: [
            { word: "Marcel" },
            { word: "sits" },
            { word: "on" },
            { word: "the" },
            { word: "number-plate." },
          ],
          translation: "Marcel se senta na placa.",
        },
        // Sentence 3
        {
          segments: [
            { word: "“Good,”" },
            { word: "he" },
            { word: "thinks." },
          ],
          translation: "“Ótimo,” ele pensa.",
        },
        // Sentence 4
        {
          segments: [
            { word: "Then," },
            { word: "after" },
            { word: "a" },
            { word: "second" },
            { word: "or" },
            { word: "two..." },
          ],
          translation: "Então, depois de um segundo ou dois...",
        },
        // Sentence 5
        {
          segments: [
            { word: "“But" },
            { word: "what" },
            { word: "happens" },
            { word: "now?”" },
          ],
          translation: "“Mas e agora? O que vai acontecer?”",
        },
        // Sentence 6
        {
          segments: [
            { word: "The" },
            { word: "thieves" },
            { word: "drive" },
            { word: "across" },
            { word: "Paris" },
            { word: "very" },
            { word: "fast." },
          ],
          translation: "Os ladrões atravessam Paris bem rápido.",
        },
        // Sentence 7
        {
          segments: [
            { word: "Marcel" },
            { word: "can" },
            { word: "hear" },
            { word: "them" },
            { word: "in" },
            { word: "the" },
            { word: "car." },
          ],
          translation: "Marcel consegue ouvi-los dentro do carro.",
        },
        // Sentence 8
        {
          segments: [
            { word: "They" },
            { word: "are" },
            { word: "laughing" },
            { word: "and" },
            { word: "talking." },
          ],
          translation: "Eles estão rindo e conversando.",
        },
        // Sentence 9
        {
          segments: [
            { word: "But" },
            { word: "Marcel" },
            { word: "is" },
            { word: "not" },
            { word: "laughing." },
          ],
          translation: "Mas Marcel não está rindo.",
        },
        // Sentence 10
        {
          segments: [
            { word: "He" },
            { word: "is" },
            { word: "very," },
            { word: "very" },
            { word: "angry." },
          ],
          translation: "Ele está muito, muito furioso.",
        },
        // Sentence 11
        {
          segments: [
            { word: "After" },
            { word: "half" },
            { word: "an" },
            { word: "hour" },
            { word: "the" },
            { word: "car" },
            { word: "stops" },
            { word: "next" },
            { word: "to" },
            { word: "a" },
            { word: "café." },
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
            { word: "It" },
            { word: "is" },
            { word: "late" },
            { word: "and" },
            { word: "the" },
            { word: "café" },
            { word: "is" },
            { word: "quiet." },
          ],
          translation: "É tarde e o café está silencioso.",
        },
        // Sentence 2
        {
          segments: [
            { word: "In" },
            { word: "one" },
            { word: "corner" },
            { word: "there" },
            { word: "is" },
            { word: "a" },
            { word: "woman." },
          ],
          translation: "Num canto, há uma mulher.",
        },
        // Sentence 3
        {
          segments: [
            { word: "The" },
            { word: "thieves" },
            { word: "sit" },
            { word: "at" },
            { word: "her" },
            { word: "table." },
          ],
          translation: "Os ladrões se sentam à mesa dela.",
        },
        // Sentence 4
        {
          segments: [
            { word: "Marcel" },
            { word: "sits" },
            { word: "under" },
            { word: "the" },
            { word: "table" },
            { word: "and" },
            { word: "listens." },
          ],
          translation: "Marcel se esconde debaixo da mesa e escuta.",
        },
        // Sentence 5
        {
          segments: [
            { word: "“Have" },
            { word: "you" },
            { word: "got" },
            { word: "it?”" },
            { word: "the" },
            { word: "woman" },
            { word: "asks." },
          ],
          translation: "“Vocês estão com ele?” a mulher pergunta.",
        },
        // Sentence 6
        {
          segments: [
            { word: "The" },
            { word: "tall" },
            { word: "man" },
            { word: "takes" },
            { word: "a" },
            { word: "box" },
            { word: "from" },
            { word: "his" },
            { word: "jacket." },
          ],
          translation: "O homem alto tira uma caixa do paletó.",
        },
        // Sentence 7
        {
          segments: [
            { word: "Then" },
            { word: "he" },
            { word: "opens" },
            { word: "it." },
          ],
          translation: "Depois ele a abre.",
        },
        // Sentence 8
        {
          segments: [
            { word: "“Look,”" },
            { word: "he" },
            { word: "says." },
          ],
          translation: "“Olha,” ele diz.",
        },
        // Sentence 9
        {
          segments: [
            { word: "“Ahhh!”" },
          ],
          translation: "“Aaah!”",
        },
        // Sentence 10
        {
          segments: [
            { word: "The" },
            { word: "woman" },
            { word: "puts" },
            { word: "a" },
            { word: "hand" },
            { word: "to" },
            { word: "her" },
            { word: "mouth." },
          ],
          translation: "A mulher leva a mão à boca.",
        },
        // Sentence 11
        {
          segments: [
            { word: "“What" },
            { word: "a" },
            { word: "beautiful" },
            { word: "diamond!”" },
          ],
          translation: "“Que diamante lindo!”",
        },
        // Sentence 12
        {
          segments: [
            { word: "“This" },
            { word: "is" },
            { word: "it,”" },
            { word: "thinks" },
            { word: "Marcel." },
          ],
          translation: "“É agora,” pensa Marcel.",
        },
        // Sentence 13
        {
          segments: [
            { word: "“This" },
            { word: "is" },
            { word: "the" },
            { word: "moment.”" },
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
            { word: "He" },
            { word: "bites" },
            { word: "the" },
            { word: "tall" },
            { word: "man’s" },
            { word: "leg" },
            { word: "very" },
            { word: "hard." },
          ],
          translation: "Ele morde a perna do homem alto com muita força.",
        },
        // Sentence 2
        {
          segments: [
            { word: "“Aiiieee!”" },
          ],
          translation: "“Aiiieee!”",
        },
        // Sentence 3
        {
          segments: [
            { word: "The" },
            { word: "tall" },
            { word: "man" },
            { word: "throws" },
            { word: "up" },
            { word: "his" },
            { word: "arms." },
          ],
          translation: "O homem alto ergue os braços.",
        },
        // Sentence 4
        {
          segments: [
            { word: "The" },
            { word: "box" },
            { word: "and" },
            { word: "the" },
            { word: "White" },
            { word: "Star" },
            { word: "fly" },
            { word: "across" },
            { word: "the" },
            { word: "room." },
          ],
          translation: "A caixa e a Estrela Branca voam pelo salão.",
        },
        // Sentence 5
        {
          segments: [
            { word: "“What’s" },
            { word: "that" },
            { word: "on" },
            { word: "the" },
            { word: "floor?”" },
            { word: "one" },
            { word: "waiter" },
            { word: "asks." },
          ],
          translation: "“O que é aquilo no chão?” pergunta um garçom.",
        },
        // Sentence 6
        {
          segments: [
            { word: "“I" },
            { word: "don’t" },
            { word: "know,”" },
            { word: "says" },
            { word: "another." },
          ],
          translation: "“Não sei,” diz outro.",
        },
        // Sentence 7
        {
          segments: [
            { word: "“Is" },
            { word: "it...?" },
            { word: "No," },
            { word: "it" },
            { word: "can’t" },
            { word: "be" },
            { word: "a" },
            { word: "diam...”" },
          ],
          translation: "“Será que é...? Não, não pode ser um dia...”",
        },
        // Sentence 8
        {
          segments: [
            { word: "But" },
            { word: "before" },
            { word: "he" },
            { word: "can" },
            { word: "finish," },
            { word: "Marcel" },
            { word: "runs" },
            { word: "across" },
            { word: "the" },
            { word: "room." },
          ],
          translation: "Mas antes que ele termine, Marcel corre pelo salão.",
        },
        // Sentence 9
        {
          segments: [
            { word: "He" },
            { word: "puts" },
            { word: "the" },
            { word: "White" },
            { word: "Star" },
            { word: "around" },
            { word: "his" },
            { word: "neck." },
          ],
          translation: "Ele coloca a Estrela Branca no pescoço.",
        },
        // Sentence 10
        {
          segments: [
            { word: "Then" },
            { word: "he" },
            { word: "runs" },
            { word: "to" },
            { word: "the" },
            { word: "door." },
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
            { word: "The" },
            { word: "thieves" },
            { word: "jump" },
            { word: "up" },
            { word: "and" },
            { word: "follow" },
            { word: "him." },
          ],
          translation: "Os ladrões pulam e vão atrás dele.",
        },
        // Sentence 2
        {
          segments: [
            { word: "Suddenly," },
            { word: "there" },
            { word: "are" },
            { word: "tables" },
            { word: "and" },
            { word: "chairs" },
            { word: "everywhere." },
          ],
          translation: "De repente, há mesas e cadeiras para todo lado.",
        },
        // Sentence 3
        {
          segments: [
            { word: "“What’s" },
            { word: "happening?”" },
            { word: "an" },
            { word: "old" },
            { word: "man" },
            { word: "asks." },
          ],
          translation: "“O que está acontecendo?” pergunta um velho.",
        },
        // Sentence 4
        {
          segments: [
            { word: "“I" },
            { word: "don’t" },
            { word: "know,”" },
            { word: "his" },
            { word: "wife" },
            { word: "answers." },
          ],
          translation: "“Não sei,” responde a esposa.",
        },
        // Sentence 5
        {
          segments: [
            { word: "“Who" },
            { word: "can" },
            { word: "understand" },
            { word: "young" },
            { word: "people" },
            { word: "these" },
            { word: "days?”" },
          ],
          translation: "“Quem consegue entender os jovens hoje em dia?”",
        },
        // Sentence 6
        {
          segments: [
            { word: "“Stop" },
            { word: "that" },
            { word: "mouse!”" },
            { word: "says" },
            { word: "the" },
            { word: "tall" },
            { word: "man." },
          ],
          translation: "“Pega esse rato!” diz o homem alto.",
        },
        // Sentence 7
        {
          segments: [
            { word: "“Shut" },
            { word: "the" },
            { word: "door!”" },
            { word: "says" },
            { word: "the" },
            { word: "short" },
            { word: "one." },
          ],
          translation: "“Fecha a porta!” diz o baixinho.",
        },
        // Sentence 8
        {
          segments: [
            { word: "But" },
            { word: "they" },
            { word: "are" },
            { word: "too" },
            { word: "late." },
          ],
          translation: "Mas é tarde demais.",
        },
        // Sentence 9
        {
          segments: [
            { word: "Marcel" },
            { word: "runs" },
            { word: "out" },
            { word: "of" },
            { word: "the" },
            { word: "café" },
            { word: "and" },
            { word: "does" },
            { word: "not" },
            { word: "look" },
            { word: "back." },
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
            { word: "After" },
            { word: "ten" },
            { word: "minutes" },
            { word: "he" },
            { word: "stops." },
          ],
          translation: "Depois de dez minutos, ele para.",
        },
        // Sentence 2
        {
          segments: [
            { word: "There" },
            { word: "is" },
            { word: "nobody" },
            { word: "following" },
            { word: "him," },
            { word: "but..." },
            { word: "where" },
            { word: "is" },
            { word: "he?" },
          ],
          translation: "Ninguém o está seguindo, mas... onde ele está?",
        },
        // Sentence 3
        {
          segments: [
            { word: "Marcel" },
            { word: "looks" },
            { word: "right" },
            { word: "and" },
            { word: "left." },
          ],
          translation: "Marcel olha para a direita e para a esquerda.",
        },
        // Sentence 4
        {
          segments: [
            { word: "Then" },
            { word: "he" },
            { word: "sees" },
            { word: "a" },
            { word: "big," },
            { word: "white" },
            { word: "church." },
          ],
          translation: "Então ele vê uma igreja grande e branca.",
        },
        // Sentence 5
        {
          segments: [
            { word: "“Ah!" },
            { word: "—" },
            { word: "the" },
            { word: "Sacré" },
            { word: "Coeur,”" },
            { word: "he" },
            { word: "thinks." },
          ],
          translation: "“Ah! — o Sacré Coeur,” ele pensa.",
        },
        // Sentence 6
        {
          segments: [
            { word: "“Now" },
            { word: "I" },
            { word: "know" },
            { word: "where" },
            { word: "I" },
            { word: "am.”" },
          ],
          translation: "“Agora eu sei onde estou.”",
        },
        // Sentence 7
        {
          segments: [
            { word: "It" },
            { word: "is" },
            { word: "late" },
            { word: "and" },
            { word: "there" },
            { word: "are" },
            { word: "no" },
            { word: "metro" },
            { word: "trains," },
            { word: "but" },
            { word: "Marcel" },
            { word: "is" },
            { word: "not" },
            { word: "tired." },
          ],
          translation: "É tarde e não há trens de metrô, mas Marcel não está cansado.",
        },
        // Sentence 8
        {
          segments: [
            { word: "He" },
            { word: "walks" },
            { word: "back" },
            { word: "to" },
            { word: "Zaza’s" },
            { word: "house." },
          ],
          translation: "Ele volta a pé para a casa de Zaza.",
        },
        // Sentence 9
        {
          segments: [
            { word: "When" },
            { word: "he" },
            { word: "gets" },
            { word: "there," },
            { word: "she" },
            { word: "is" },
            { word: "asleep" },
            { word: "in" },
            { word: "bed." },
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
            { word: "There" },
            { word: "is" },
            { word: "a" },
            { word: "table" },
            { word: "next" },
            { word: "to" },
            { word: "the" },
            { word: "window." },
          ],
          translation: "Há uma mesa perto da janela.",
        },
        // Sentence 2
        {
          segments: [
            { word: "On" },
            { word: "it," },
            { word: "Marcel" },
            { word: "can" },
            { word: "see" },
            { word: "lots" },
            { word: "of" },
            { word: "photographs," },
            { word: "boxes," },
            { word: "and" },
            { word: "perfume" },
            { word: "bottles." },
          ],
          translation: "Em cima dela, Marcel vê muitas fotografias, caixas e frascos de perfume.",
        },
        // Sentence 3
        {
          segments: [
            { word: "He" },
            { word: "runs" },
            { word: "across" },
            { word: "the" },
            { word: "floor" },
            { word: "and" },
            { word: "up" },
            { word: "one" },
            { word: "leg" },
            { word: "of" },
            { word: "the" },
            { word: "table." },
          ],
          translation: "Ele corre pelo chão e sobe por uma das pernas da mesa.",
        },
        // Sentence 4
        {
          segments: [
            { word: "“Now...”" },
            { word: "he" },
            { word: "thinks," },
            { word: "“...it’s" },
            { word: "time" },
            { word: "to" },
            { word: "take" },
            { word: "off" },
            { word: "the" },
            { word: "White" },
            { word: "Star." },
            { word: "In" },
            { word: "the" },
            { word: "morning" },
            { word: "Zaza" },
            { word: "is" },
            { word: "going" },
            { word: "to" },
            { word: "be" },
            { word: "very...”" },
          ],
          translation: "“Agora...” ele pensa, “...é hora de tirar a Estrela Branca. De manhã, Zaza vai ficar muito...”",
        },
        // Sentence 5
        {
          segments: [
            { word: "Then" },
            { word: "Marcel" },
            { word: "stops." },
          ],
          translation: "Então Marcel para.",
        },
        // Sentence 6
        {
          segments: [
            { word: "Oh," },
            { word: "no!" },
          ],
          translation: "Ah, não!",
        },
        // Sentence 7
        {
          segments: [
            { word: "He" },
            { word: "can’t" },
            { word: "take" },
            { word: "the" },
            { word: "ring" },
            { word: "off." },
          ],
          translation: "Ele não consegue tirar o anel.",
        },
        // Sentence 8
        {
          segments: [
            { word: "He" },
            { word: "pulls" },
            { word: "and" },
            { word: "pulls," },
            { word: "but" },
            { word: "nothing" },
            { word: "happens." },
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
            { word: "“Now" },
            { word: "what?”" },
            { word: "he" },
            { word: "thinks." },
          ],
          translation: "“E agora?” ele pensa.",
        },
        // Sentence 2
        {
          segments: [
            { word: "Then..." },
          ],
          translation: "Então...",
        },
        // Sentence 3
        {
          segments: [
            { word: "“Of" },
            { word: "course!" },
            { word: "Some" },
            { word: "soap!”" },
          ],
          translation: "“Claro! Um pouco de sabão!”",
        },
        // Sentence 4
        {
          segments: [
            { word: "He" },
            { word: "runs" },
            { word: "down" },
            { word: "the" },
            { word: "table" },
            { word: "leg" },
            { word: "and" },
            { word: "across" },
            { word: "the" },
            { word: "floor." },
          ],
          translation: "Ele desce pela perna da mesa e atravessa o chão.",
        },
        // Sentence 5
        {
          segments: [
            { word: "Zaza’s" },
            { word: "bathroom" },
            { word: "door" },
            { word: "is" },
            { word: "open." },
          ],
          translation: "A porta do banheiro de Zaza está aberta.",
        },
        // Sentence 6
        {
          segments: [
            { word: "Marcel" },
            { word: "goes" },
            { word: "in" },
            { word: "and" },
            { word: "looks" },
            { word: "up." },
          ],
          translation: "Marcel entra e olha para cima.",
        },
        // Sentence 7
        {
          segments: [
            { word: "A" },
            { word: "soap" },
            { word: "dish" },
            { word: "is" },
            { word: "above" },
            { word: "his" },
            { word: "head." },
          ],
          translation: "Uma saboneteira está acima da cabeça dele.",
        },
        // Sentence 8
        {
          segments: [
            { word: "Ten" },
            { word: "seconds" },
            { word: "later" },
            { word: "he" },
            { word: "is" },
            { word: "sitting" },
            { word: "in" },
            { word: "it." },
          ],
          translation: "Dez segundos depois, ele está sentado nela.",
        },
        // Sentence 9
        {
          segments: [
            { word: "He" },
            { word: "puts" },
            { word: "some" },
            { word: "soap" },
            { word: "on" },
            { word: "his" },
            { word: "neck." },
          ],
          translation: "Ele põe um pouco de sabão no pescoço.",
        },
        // Sentence 10
        {
          segments: [
            { word: "Then" },
            { word: "he" },
            { word: "closes" },
            { word: "his" },
            { word: "eyes" },
            { word: "and" },
            { word: "pulls" },
            { word: "again." },
          ],
          translation: "Depois fecha os olhos e puxa de novo.",
        },
        // Sentence 11
        {
          segments: [
            { word: "Yes!" },
          ],
          translation: "Sim!",
        },
        // Sentence 12
        {
          segments: [
            { word: "This" },
            { word: "time" },
            { word: "the" },
            { word: "diamond" },
            { word: "ring" },
            { word: "comes" },
            { word: "off!" },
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
            { word: "In" },
            { word: "the" },
            { word: "morning" },
            { word: "Zaza" },
            { word: "finds" },
            { word: "the" },
            { word: "White" },
            { word: "Star." },
          ],
          translation: "De manhã, Zaza encontra a Estrela Branca.",
        },
        // Sentence 2
        {
          segments: [
            { word: "It" },
            { word: "is" },
            { word: "on" },
            { word: "her" },
            { word: "bedroom" },
            { word: "table" },
            { word: "between" },
            { word: "two" },
            { word: "perfume" },
            { word: "bottles." },
          ],
          translation: "Está na mesinha do quarto, entre dois frascos de perfume.",
        },
        // Sentence 3
        {
          segments: [
            { word: "“But..." },
            { word: "I" },
            { word: "don’t" },
            { word: "understand,”" },
            { word: "she" },
            { word: "says." },
          ],
          translation: "“Mas... eu não entendo,” ela diz.",
        },
        // Sentence 4
        {
          segments: [
            { word: "“Thieves" },
            { word: "don’t" },
            { word: "bring" },
            { word: "things" },
            { word: "back." },
            { word: "How...?”" },
          ],
          translation: "“Ladrões não devolvem as coisas. Como...?”",
        },
        // Sentence 5
        {
          segments: [
            { word: "She" },
            { word: "looks" },
            { word: "at" },
            { word: "the" },
            { word: "ring." },
          ],
          translation: "Ela olha para o anel.",
        },
        // Sentence 6
        {
          segments: [
            { word: "Then" },
            { word: "she" },
            { word: "looks" },
            { word: "at" },
            { word: "her" },
            { word: "face" },
            { word: "in" },
            { word: "the" },
            { word: "mirror." },
          ],
          translation: "Depois olha para o próprio rosto no espelho.",
        },
        // Sentence 7
        {
          segments: [
            { word: "Then" },
            { word: "she" },
            { word: "looks" },
            { word: "at" },
            { word: "the" },
            { word: "ring" },
            { word: "again." },
          ],
          translation: "Depois olha para o anel de novo.",
        },
        // Sentence 8
        {
          segments: [
            { word: "“And" },
            { word: "why" },
            { word: "is" },
            { word: "there" },
            { word: "soap" },
            { word: "on" },
            { word: "it?”" },
          ],
          translation: "“E por que tem sabão nele?”",
        },
        // Sentence 9
        {
          segments: [
            { word: "She" },
            { word: "telephones" },
            { word: "the" },
            { word: "police." },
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
            { word: "Next" },
            { word: "day," },
            { word: "Zaza’s" },
            { word: "story" },
            { word: "is" },
            { word: "in" },
            { word: "all" },
            { word: "the" },
            { word: "newspapers." },
          ],
          translation: "No dia seguinte, a história de Zaza está em todos os jornais.",
        },
        // Sentence 2
        {
          segments: [
            { word: "“Opera" },
            { word: "star’s" },
            { word: "£1,000,000" },
            { word: "ring" },
            { word: "is" },
            { word: "safe”" },
            { word: "says" },
            { word: "one." },
          ],
          translation: "“O anel de £1.000.000 da estrela da ópera está a salvo,” diz um.",
        },
        // Sentence 3
        {
          segments: [
            { word: "“Thieves" },
            { word: "bring" },
            { word: "back" },
            { word: "Dupont" },
            { word: "diamond”" },
            { word: "says" },
            { word: "another." },
          ],
          translation: "“Ladrões devolvem o diamante de Dupont,” diz outro.",
        },
        // Sentence 4
        {
          segments: [
            { word: "“Now" },
            { word: "police" },
            { word: "ask," },
            { word: "‘Why?’”" },
          ],
          translation: "“Agora a polícia pergunta: ‘Por quê?’”",
        },
        // Sentence 5
        {
          segments: [
            { word: "And" },
            { word: "there" },
            { word: "are" },
            { word: "lots" },
            { word: "of" },
            { word: "photos" },
            { word: "of" },
            { word: "Zaza" },
            { word: "with" },
            { word: "the" },
            { word: "White" },
            { word: "Star." },
          ],
          translation: "E há muitas fotos de Zaza com a Estrela Branca.",
        },
        // Sentence 6
        {
          segments: [
            { word: "At" },
            { word: "home." },
          ],
          translation: "Em casa.",
        },
        // Sentence 7
        {
          segments: [
            { word: "At" },
            { word: "the" },
            { word: "opera" },
            { word: "house." },
          ],
          translation: "Na ópera.",
        },
        // Sentence 8
        {
          segments: [
            { word: "Standing" },
            { word: "in" },
            { word: "front" },
            { word: "of" },
            { word: "the" },
            { word: "Eiffel" },
            { word: "Tower." },
          ],
          translation: "Em pé diante da Torre Eiffel.",
        },
        // Sentence 9
        {
          segments: [
            { word: "She" },
            { word: "looks" },
            { word: "very" },
            { word: "happy" },
            { word: "in" },
            { word: "all" },
            { word: "of" },
            { word: "them." },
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
            { word: "Marcel" },
            { word: "is" },
            { word: "happy," },
            { word: "too." },
          ],
          translation: "Marcel também está feliz.",
        },
        // Sentence 2
        {
          segments: [
            { word: "Back" },
            { word: "on" },
            { word: "his" },
            { word: "boat," },
            { word: "he" },
            { word: "reads" },
            { word: "the" },
            { word: "newspaper" },
            { word: "stories." },
          ],
          translation: "De volta ao seu barco, ele lê as matérias do jornal.",
        },
        // Sentence 3
        {
          segments: [
            { word: "Then" },
            { word: "he" },
            { word: "looks" },
            { word: "in" },
            { word: "the" },
            { word: "mirror." },
          ],
          translation: "Depois olha no espelho.",
        },
        // Sentence 4
        {
          segments: [
            { word: "There" },
            { word: "is" },
            { word: "a" },
            { word: "thin," },
            { word: "red" },
            { word: "line" },
            { word: "on" },
            { word: "his" },
            { word: "neck." },
          ],
          translation: "Há uma linha fina e vermelha no pescoço dele.",
        },
        // Sentence 5
        {
          segments: [
            { word: "“What" },
            { word: "a" },
            { word: "night!”" },
            { word: "he" },
            { word: "says." },
          ],
          translation: "“Que noite!” ele diz.",
        },
        // Sentence 6
        {
          segments: [
            { word: "After" },
            { word: "that," },
            { word: "he" },
            { word: "washes," },
            { word: "has" },
            { word: "breakfast" },
            { word: "and" },
            { word: "opens" },
            { word: "the" },
            { word: "window." },
          ],
          translation: "Depois disso, ele se lava, toma café da manhã e abre a janela.",
        },
        // Sentence 7
        {
          segments: [
            { word: "It" },
            { word: "is" },
            { word: "a" },
            { word: "beautiful," },
            { word: "warm" },
            { word: "morning." },
          ],
          translation: "É uma manhã linda e quente.",
        },
        // Sentence 8
        {
          segments: [
            { word: "Marcel" },
            { word: "looks" },
            { word: "up" },
            { word: "at" },
            { word: "the" },
            { word: "blue" },
            { word: "sky" },
            { word: "and" },
            { word: "smiles." },
          ],
          translation: "Marcel olha para o céu azul e sorri.",
        },
        // Sentence 9
        {
          segments: [
            { word: "“Now...”" },
            { word: "he" },
            { word: "thinks," },
            { word: "“what’s" },
            { word: "going" },
            { word: "to" },
            { word: "happen" },
            { word: "today?”" },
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
