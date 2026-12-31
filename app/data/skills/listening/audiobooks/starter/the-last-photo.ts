import { createSentenceTracks } from "../sentence-tracks";
import type { AudiobookSection } from "./a-new-zealand-adventure";

const imageBase =
  "/media/images/skills/listening/audiobooks/starter/the-last-photo";
const localBase =
  "local-media/images/skills/listening/audiobooks/starter/the-last-photo";

const audioBase =
  "/media/audio/skills/listening/audiobooks/starter/the-last-photo";
const sentenceTracks = createSentenceTracks(audioBase);

export const theLastPhoto = {
  slug: "the-last-photo",
  title: "The Last Photo",
  audio:
    "/media/audio/skills/listening/audiobooks/starter/the-last-photo/the-last-photo.mp3",
  sections: [
    {
      id: "summary",
      title: "Summary",
      // LISTEN
      localMedia: `${localBase}/cover.avif`,
      r2: `${imageBase}/cover.avif`,
      imageAlt: "Cover of The Last Photo.",
      mediaPosition: "left",
      prose: "Pam and Martin visit Cambridge. Pam takes a photo, but a man walks in front of her. Later Martin sees a picture of a man in a newspaper. The police want this man. Is he the same man? And where is he now? Does Pam's photo have the answers?",
    },
    {
      id: "page-1",
      title: "Page 1",
      // LISTEN
      localMedia: `${localBase}/page-1.avif`,
      r2: `${imageBase}/page-1.avif`,
      imageAlt: "Pam and Martin visiting Cambridge.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-1", [
        // Sentence 1
        {
          segments: [
            { text: "It" },
            { text: "is" },
            { text: "Saturday" },
            { text: "afternoon." },
          ],
          translation: "É sábado à tarde.",
        },
        // Sentence 2
        {
          segments: [
            { text: "Martin" },
            { text: "and" },
            { text: "his" },
            { text: "sister" },
            { text: "Pam" },
            { text: "are" },
            { text: "in" },
            { text: "Cambridge" },
            { text: "for" },
            { text: "the" },
            { text: "day." },
          ],
          translation: "Martin e sua irmã Pam estão passando o dia em Cambridge.",
        },
        // Sentence 3
        {
          segments: [
            { text: "They" },
            { text: "are" },
            { text: "looking" },
            { text: "at" },
            { text: "the" },
            { text: "beautiful" },
            { text: "old" },
            { text: "buildings" },
            { text: "of" },
            { text: "this" },
            { text: "university" },
            { text: "city." },
          ],
          translation: "Eles estão olhando para os belos prédios antigos desta cidade universitária.",
        },
        // Sentence 4
        {
          segments: [
            { text: "Pam" },
            { text: "has" },
            { text: "a" },
            { text: "camera" },
            { text: "with" },
            { text: "her." },
          ],
          translation: "Pam está com uma câmera.",
        },
        // Sentence 5
        {
          segments: [
            { text: "She" },
            { text: "likes" },
            { text: "taking" },
            { text: "photos" },
            { text: "and" },
            { text: "sometimes" },
            { text: "they" },
            { text: "are" },
            { text: "very" },
            { text: "good." },
          ],
          translation: "Ela gosta de tirar fotos, e às vezes elas ficam muito boas.",
        },
        // Sentence 6
        {
          segments: [
            { text: "But" },
            { text: "sometimes" },
            { text: "they" },
            { text: "are" },
            { text: "not" },
            { text: "very" },
            { text: "good" },
            { text: "and" },
            { text: "Martin" },
            { text: "laughs" },
            { text: "at" },
            { text: "them." },
          ],
          translation: "Mas às vezes elas não ficam muito boas, e Martin ri delas.",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "Why are Pam and Martin in Cambridge?",
          options: [
            {
              option: "They are visiting the city for the day.",
              isCorrect: true,
            },
            { option: "They are working in a bank in Cambridge." },
            { option: "They are visiting their family there." },
          ],
        },
        {
          question: "What does Pam like doing?",
          options: [
            { option: "She likes drawing pictures." },
            { option: "She likes buying newspapers." },
            { option: "She likes taking photos.", isCorrect: true },
          ],
        },
      ],
    },
    {
      id: "page-2",
      title: "Page 2",
      timestamp: "0:37",
      // LISTEN
      localMedia: `${localBase}/page-2.avif`,
      r2: `${imageBase}/page-2.avif`,
      imageAlt: "Pam preparing to take one last photo of Martin.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-2", [
        // Sentence 1
        {
          segments: [
            { text: "It" },
            { text: "is" },
            { text: "five" },
            { text: "o’clock." },
          ],
          translation: "São cinco horas.",
        },
        // Sentence 2
        {
          segments: [
            { text: "Pam" },
            { text: "and" },
            { text: "Martin" },
            { text: "are" },
            { text: "going" },
            { text: "home" },
            { text: "now." },
          ],
          translation: "Pam e Martin estão indo para casa agora.",
        },
        // Sentence 3
        {
          segments: [
            { text: "They" },
            { text: "are" },
            { text: "tired" },
            { text: "after" },
            { text: "their" },
            { text: "long" },
            { text: "day." },
          ],
          translation: "Eles estão cansados depois de um longo dia.",
        },
        // Sentence 4
        {
          segments: [
            { text: "They" },
            { text: "are" },
            { text: "in" },
            { text: "the" },
            { text: "garden" },
            { text: "near" },
            { text: "the" },
            { text: "bus" },
            { text: "station." },
          ],
          translation: "Eles estão no jardim perto da rodoviária.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“Let’s" },
            { text: "have" },
            { text: "a" },
            { text: "last" },
            { text: "photo" },
            { text: "of" },
            { text: "you,”" },
            { text: "says" },
            { text: "Pam." },
          ],
          translation: "“Vamos tirar uma última foto sua”, diz Pam.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“Oh" },
            { text: "no," },
            { text: "not" },
            { text: "again,”" },
            { text: "says" },
            { text: "Martin." },
          ],
          translation: "“Ah, não, de novo não”, diz Martin.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“Come" },
            { text: "on,”" },
            { text: "says" },
            { text: "Pam." },
          ],
          translation: "“Vamos”, diz Pam.",
        },
        // Sentence 8
        {
          segments: [
            { text: "“It’s" },
            { text: "the" },
            { text: "last" },
            { text: "one." },
            { text: "I" },
            { text: "want" },
            { text: "to" },
            { text: "finish" },
            { text: "the" },
            { text: "film" },
            { text: "in" },
            { text: "my" },
            { text: "camera.”" },
          ],
          translation: "“É a última. Quero terminar o filme da minha câmera.”",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "Why does Pam want to take one last photo?",
          options: [
            { option: "She wants a photo of the bus station." },
            {
              option: "She wants to finish the film in her camera.",
              isCorrect: true,
            },
            { option: "She wants to show the photo to the police." },
          ],
        },
      ],
    },
    {
      id: "page-3",
      title: "Page 3",
      timestamp: "1:15",
      // LISTEN
      localMedia: `${localBase}/page-3.avif`,
      r2: `${imageBase}/page-3.avif`,
      imageAlt: "A man with a rucksack walking in front of Pam's camera.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-3", [
        // Sentence 1
        {
          segments: [
            { text: "“Oh," },
            { text: "all" },
            { text: "right,”" },
            { text: "says" },
            { text: "Martin." },
          ],
          translation: "“Ah, está bem”, diz Martin.",
        },
        // Sentence 2
        {
          segments: [
            { text: "He" },
            { text: "stands" },
            { text: "in" },
            { text: "front" },
            { text: "of" },
            { text: "the" },
            { text: "flowers." },
          ],
          translation: "Ele fica na frente das flores.",
        },
        // Sentence 3
        {
          segments: [
            { text: "“Look" },
            { text: "at" },
            { text: "me,”" },
            { text: "says" },
            { text: "Pam" },
            { text: "and" },
            { text: "takes" },
            { text: "a" },
            { text: "photo." },
          ],
          translation: "“Olha para mim”, diz Pam e tira uma foto.",
        },
        // Sentence 4
        {
          segments: [
            { text: "A" },
            { text: "man" },
            { text: "with" },
            { text: "a" },
            { text: "big" },
            { text: "rucksack" },
            { text: "on" },
            { text: "his" },
            { text: "back" },
            { text: "walks" },
            { text: "between" },
            { text: "Pam" },
            { text: "and" },
            { text: "Martin." },
          ],
          translation: "Um homem com uma mochila grande nas costas passa entre Pam e Martin.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“Oh" },
            { text: "no,”" },
            { text: "says" },
            { text: "Pam." },
          ],
          translation: "“Ah, não”, diz Pam.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“Now" },
            { text: "I’ve" },
            { text: "got" },
            { text: "a" },
            { text: "picture" },
            { text: "of" },
            { text: "that" },
            { text: "man," },
            { text: "not" },
            { text: "of" },
            { text: "you," },
            { text: "Martin.”" },
          ],
          translation: "“Agora eu tenho uma foto daquele homem, e não de você, Martin.”",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "Who walks between Pam and Martin?",
          options: [
            { option: "A policeman walks between them." },
            {
              option: "A man with a big rucksack walks between them.",
              isCorrect: true,
            },
            { option: "A woman with a camera walks between them." },
          ],
        },
        {
          question: "Who appears in Pam's photo?",
          options: [
            { option: "Martin appears in the photo." },
            {
              option: "The man appears in the photo, not Martin.",
              isCorrect: true,
            },
          ],
        },
      ],
    },
    {
      id: "page-4",
      title: "Page 4",
      timestamp: "1:53",
      // LISTEN
      localMedia: `${localBase}/page-4.avif`,
      r2: `${imageBase}/page-4.avif`,
      imageAlt: "The angry man walking toward the bus station.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-4", [
        // Sentence 1
        {
          segments: [
            { text: "The" },
            { text: "man" },
            { text: "looks" },
            { text: "at" },
            { text: "Pam." },
          ],
          translation: "O homem olha para Pam.",
        },
        // Sentence 2
        {
          segments: [
            { text: "He" },
            { text: "is" },
            { text: "angry." },
          ],
          translation: "Ele está com raiva.",
        },
        // Sentence 3
        {
          segments: [
            { text: "He" },
            { text: "goes" },
            { text: "across" },
            { text: "the" },
            { text: "road" },
            { text: "without" },
            { text: "a" },
            { text: "word." },
          ],
          translation: "Ele atravessa a rua sem dizer uma palavra.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“That" },
            { text: "man" },
            { text: "isn’t" },
            { text: "very" },
            { text: "nice," },
            { text: "is" },
            { text: "he?”" },
            { text: "says" },
            { text: "Martin." },
          ],
          translation: "“Aquele homem não é muito simpático, né?”, diz Martin.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“No,”" },
            { text: "says" },
            { text: "Pam." },
          ],
          translation: "“Não”, diz Pam.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“And" },
            { text: "that" },
            { text: "was" },
            { text: "the" },
            { text: "last" },
            { text: "picture" },
            { text: "on" },
            { text: "the" },
            { text: "film," },
            { text: "too.”" },
          ],
          translation: "“E essa também foi a última foto do filme.”",
        },
        // Sentence 7
        {
          segments: [
            { text: "The" },
            { text: "man" },
            { text: "with" },
            { text: "the" },
            { text: "rucksack" },
            { text: "on" },
            { text: "his" },
            { text: "back" },
            { text: "goes" },
            { text: "into" },
            { text: "the" },
            { text: "bus" },
            { text: "station." },
          ],
          translation: "O homem com a mochila nas costas entra na rodoviária.",
        },
        // Sentence 8
        {
          segments: [
            { text: "He’s" },
            { text: "got" },
            { text: "sunglasses" },
            { text: "and" },
            { text: "a" },
            { text: "blue" },
            { text: "hat." },
          ],
          translation: "Ele está usando óculos escuros e um chapéu azul.",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "How does the man react to Pam?",
          options: [
            { option: "He smiles and says hello to her." },
            { option: "He looks angry and says nothing.", isCorrect: true },
            { option: "He laughs at her and walks away." },
          ],
        },
        {
          question: "What is he wearing?",
          options: [
            { option: "He is wearing a black coat and a red hat." },
            { option: "He is wearing glasses and a green hat." },
            {
              option: "He is wearing sunglasses and a blue hat.",
              isCorrect: true,
            },
          ],
        },
      ],
    },
    {
      id: "page-5",
      title: "Page 5",
      timestamp: "2:30",
      // LISTEN
      localMedia: `${localBase}/page-5.avif`,
      r2: `${imageBase}/page-5.avif`,
      imageAlt: "The man getting onto a bus to Aberdeen.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-5", [
        // Sentence 1
        {
          segments: [
            { text: "“Come" },
            { text: "on,”" },
            { text: "says" },
            { text: "Martin." },
          ],
          translation: "“Vamos”, diz Martin.",
        },
        // Sentence 2
        {
          segments: [
            { text: "“Let’s" },
            { text: "find" },
            { text: "our" },
            { text: "bus.”" },
          ],
          translation: "“Vamos procurar o nosso ônibus.”",
        },
        // Sentence 3
        {
          segments: [
            { text: "They" },
            { text: "go" },
            { text: "into" },
            { text: "the" },
            { text: "bus" },
            { text: "station." },
          ],
          translation: "Eles entram na rodoviária.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“Look,”" },
            { text: "says" },
            { text: "Martin." },
          ],
          translation: "“Olha”, diz Martin.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“There’s" },
            { text: "that" },
            { text: "man" },
            { text: "again." },
            { text: "He’s" },
            { text: "getting" },
            { text: "into" },
            { text: "that" },
            { text: "bus." },
            { text: "He’s" },
            { text: "going" },
            { text: "to" },
            { text: "Aberdeen." },
            { text: "That’s" },
            { text: "in" },
            { text: "Scotland.”" },
          ],
          translation: "“Lá está aquele homem de novo. Ele está entrando naquele ônibus. Ele vai para Aberdeen. Isso fica em Escócia.”",
        },
        // Sentence 6
        {
          segments: [
            { text: "“Good,”" },
            { text: "says" },
            { text: "Pam." },
          ],
          translation: "“Ótimo”, diz Pam.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“Far" },
            { text: "from" },
            { text: "here" },
            { text: "and" },
            { text: "far" },
            { text: "from" },
            { text: "me!”" },
          ],
          translation: "“Longe daqui e longe de mim!”",
        },
        // Sentence 8
        {
          segments: [
            { text: "She" },
            { text: "is" },
            { text: "angry" },
            { text: "with" },
            { text: "the" },
            { text: "man." },
          ],
          translation: "Ela está com raiva do homem.",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "Where is the man going?",
          options: [
            { option: "He is going to Cambridge." },
            { option: "He is going to Aberdeen in Scotland.", isCorrect: true },
          ],
        },
        {
          question: "How does Pam feel about him?",
          options: [
            { option: "She feels sorry for him." },
            { option: "She is angry with him.", isCorrect: true },
            { option: "She is afraid of him." },
          ],
        },
      ],
    },
    {
      id: "page-6",
      title: "Page 6",
      timestamp: "3:12",
      // LISTEN
      localMedia: `${localBase}/page-6.avif`,
      r2: `${imageBase}/page-6.avif`,
      imageAlt: "Pam and Martin looking at the developed photos.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-6", [
        // Sentence 1
        {
          segments: [
            { text: "Three" },
            { text: "days" },
            { text: "later," },
            { text: "on" },
            { text: "Tuesday," },
            { text: "Pam" },
            { text: "has" },
            { text: "got" },
            { text: "her" },
            { text: "photos" },
            { text: "from" },
            { text: "the" },
            { text: "shop." },
          ],
          translation: "Três dias depois, na terça-feira, Pam pega as fotos na loja.",
        },
        // Sentence 2
        {
          segments: [
            { text: "“Look" },
            { text: "at" },
            { text: "these,”" },
            { text: "she" },
            { text: "says" },
            { text: "to" },
            { text: "Martin." },
          ],
          translation: "“Olha estas”, diz ela para Martin.",
        },
        // Sentence 3
        {
          segments: [
            { text: "“They’re" },
            { text: "the" },
            { text: "photos" },
            { text: "of" },
            { text: "us" },
            { text: "in" },
            { text: "Cambridge.”" },
          ],
          translation: "“São as nossas fotos em Cambridge.”",
        },
        // Sentence 4
        {
          segments: [
            { text: "“Oh," },
            { text: "these" },
            { text: "are" },
            { text: "all" },
            { text: "very" },
            { text: "good,”" },
            { text: "says" },
            { text: "Martin." },
          ],
          translation: "“Ah, estas ficaram todas muito boas”, diz Martin.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“But" },
            { text: "not" },
            { text: "this" },
            { text: "last" },
            { text: "one,”" },
            { text: "says" },
            { text: "Pam." },
          ],
          translation: "“Mas essa última não ficou”, diz Pam.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“Look," },
            { text: "it’s" },
            { text: "that" },
            { text: "man" },
            { text: "with" },
            { text: "the" },
            { text: "rucksack.”" },
          ],
          translation: "“Olha, é aquele homem da mochila.”",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "When does Pam get the photos?",
          options: [
            { option: "She gets them on Saturday." },
            { option: "She gets them on Monday." },
            {
              option: "She gets them on Tuesday, three days later.",
              isCorrect: true,
            },
          ],
        },
        {
          question: "Why doesn't she like the last one?",
          options: [
            { option: "It is too dark to see." },
            {
              option: "It shows the man with the rucksack instead of Martin.",
              isCorrect: true,
            },
          ],
        },
      ],
    },
    {
      id: "page-7",
      title: "Page 7",
      timestamp: "3:43",
      // LISTEN
      localMedia: `${localBase}/page-7.avif`,
      r2: `${imageBase}/page-7.avif`,
      imageAlt: "Martin recognizing the man in a newspaper photograph.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-7", [
        // Sentence 1
        {
          segments: [
            { text: "In" },
            { text: "the" },
            { text: "photo," },
            { text: "the" },
            { text: "man" },
            { text: "is" },
            { text: "in" },
            { text: "front" },
            { text: "of" },
            { text: "Martin." },
          ],
          translation: "Na foto, o homem está na frente de Martin.",
        },
        // Sentence 2
        {
          segments: [
            { text: "You" },
            { text: "can’t" },
            { text: "see" },
            { text: "Martin" },
            { text: "behind" },
            { text: "the" },
            { text: "man’s" },
            { text: "rucksack." },
          ],
          translation: "Não dá para ver Martin atrás da mochila do homem.",
        },
        // Sentence 3
        {
          segments: [
            { text: "“Wait" },
            { text: "a" },
            { text: "minute,”" },
            { text: "says" },
            { text: "Martin." },
          ],
          translation: "“Espera um minuto”, diz Martin.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“I" },
            { text: "know" },
            { text: "that" },
            { text: "face." },
            { text: "It’s" },
            { text: "in" },
            { text: "the" },
            { text: "newspaper." },
            { text: "Have" },
            { text: "you" },
            { text: "got" },
            { text: "it?”" },
          ],
          translation: "“Eu conheço esse rosto. Está no jornal. Você está com ele?”",
        },
        // Sentence 5
        {
          segments: [
            { text: "“Today’s" },
            { text: "newspaper?”" },
            { text: "says" },
            { text: "Pam." },
          ],
          translation: "“O jornal de hoje?”, diz Pam.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“Yes," },
            { text: "it’s" },
            { text: "here." },
            { text: "Why?”" },
          ],
          translation: "“Sim, está aqui. Por quê?”",
        },
        // Sentence 7
        {
          segments: [
            { text: "“Yes," },
            { text: "here" },
            { text: "he" },
            { text: "is." },
            { text: "Look" },
            { text: "at" },
            { text: "this" },
            { text: "picture,”" },
            { text: "says" },
            { text: "Martin." },
          ],
          translation: "“Sim, aqui está ele. Olha esta foto”, diz Martin.",
        },
        // Sentence 8
        {
          segments: [
            { text: "Pam" },
            { text: "looks" },
            { text: "at" },
            { text: "the" },
            { text: "photo" },
            { text: "in" },
            { text: "the" },
            { text: "newspaper." },
          ],
          translation: "Pam olha para a foto no jornal.",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "Where has Martin seen the man's face before?",
          options: [
            { option: "He has seen it in a book." },
            { option: "He has seen it in the newspaper.", isCorrect: true },
            { option: "He has seen it on the television." },
          ],
        },
        {
          question: "What does he ask Pam to find?",
          options: [
            {
              option: "He asks her to find today’s newspaper.",
              isCorrect: true,
            },
            { option: "He asks her to find her camera." },
            { option: "He asks her to find the photos from the shop." },
          ],
        },
      ],
    },
    {
      id: "page-8",
      title: "Page 8",
      timestamp: "4:27",
      // LISTEN
      localMedia: `${localBase}/page-8.avif`,
      r2: `${imageBase}/page-8.avif`,
      imageAlt: "Pam and Martin reading about Alan Rook in the newspaper.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-8", [
        // Sentence 1
        {
          segments: [
            { text: "“Who’s" },
            { text: "that?”" },
            { text: "she" },
            { text: "asks." },
          ],
          translation: "“Quem é esse?”, pergunta ela.",
        },
        // Sentence 2
        {
          segments: [
            { text: "“It" },
            { text: "says" },
            { text: "in" },
            { text: "the" },
            { text: "paper" },
            { text: "his" },
            { text: "name’s" },
            { text: "Alan" },
            { text: "Rook,”" },
            { text: "says" },
            { text: "Martin." },
          ],
          translation: "“O jornal diz que o nome dele é Alan Rook”, diz Martin.",
        },
        // Sentence 3
        {
          segments: [
            { text: "“And" },
            { text: "he" },
            { text: "works" },
            { text: "in" },
            { text: "a" },
            { text: "bank" },
            { text: "in" },
            { text: "London." },
            { text: "But" },
            { text: "on" },
            { text: "Monday" },
            { text: "morning—yesterday" },
            { text: "morning—no" },
            { text: "Alan" },
            { text: "Rook!" },
            { text: "The" },
            { text: "people" },
            { text: "at" },
            { text: "the" },
            { text: "bank" },
            { text: "don’t" },
            { text: "know" },
            { text: "where" },
            { text: "he" },
            { text: "is." },
            { text: "And" },
            { text: "they" },
            { text: "say" },
            { text: "he’s" },
            { text: "got" },
            { text: "a" },
            { text: "hundred" },
            { text: "thousand" },
            { text: "pounds" },
            { text: "with" },
            { text: "him." },
            { text: "The" },
            { text: "police" },
            { text: "are" },
            { text: "looking" },
            { text: "for" },
            { text: "him," },
            { text: "too.”" },
          ],
          translation: "“E ele trabalha num banco em Londres. Mas na manhã de segunda-feira — a manhã de ontem —, nenhum sinal de Alan Rook! O pessoal do banco não sabe onde ele está. E dizem que ele está com cem mil libras. A polícia também está atrás dele.”",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "What is the man's name?",
          options: [
            { option: "His name is Michael." },
            { option: "His name is Martin." },
            { option: "His name is Alan Rook.", isCorrect: true },
          ],
        },
        {
          question: "Why are the police looking for him?",
          options: [
            { option: "He has lost his rucksack in Cambridge." },
            {
              option: "He has disappeared with £100,000 from the bank.",
              isCorrect: true,
            },
            { option: "He has forgotten his newspaper on the bus." },
          ],
        },
      ],
    },
    {
      id: "page-9",
      title: "Page 9",
      timestamp: "5:05",
      // LISTEN
      localMedia: `${localBase}/page-9.avif`,
      r2: `${imageBase}/page-9.avif`,
      imageAlt: "Martin comparing the man's face in the two pictures.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-9", [
        // Sentence 1
        {
          segments: [
            { text: "“But" },
            { text: "is" },
            { text: "that" },
            { text: "the" },
            { text: "man" },
            { text: "in" },
            { text: "my" },
            { text: "photo?”" },
            { text: "asks" },
            { text: "Pam." },
          ],
          translation: "“Mas é esse o homem da minha foto?”, pergunta Pam.",
        },
        // Sentence 2
        {
          segments: [
            { text: "“He" },
            { text: "hasn’t" },
            { text: "got" },
            { text: "a" },
            { text: "beard" },
            { text: "and" },
            { text: "he" },
            { text: "hasn’t" },
            { text: "any" },
            { text: "hair.”" },
          ],
          translation: "“Ele está sem barba e sem cabelo.”",
        },
        // Sentence 3
        {
          segments: [
            { text: "“Look" },
            { text: "at" },
            { text: "his" },
            { text: "ears." },
            { text: "Look" },
            { text: "at" },
            { text: "his" },
            { text: "nose,”" },
            { text: "says" },
            { text: "Martin." },
          ],
          translation: "“Olha as orelhas dele. Olha o nariz dele”, diz Martin.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“It’s" },
            { text: "him." },
            { text: "I" },
            { text: "know" },
            { text: "it" },
            { text: "is.”" },
          ],
          translation: "“É ele. Eu sei que é.”",
        },
        // Sentence 5
        {
          segments: [
            { text: "Martin" },
            { text: "has" },
            { text: "an" },
            { text: "idea." },
          ],
          translation: "Martin tem uma ideia.",
        },
        // Sentence 6
        {
          segments: [
            { text: "He" },
            { text: "takes" },
            { text: "a" },
            { text: "pencil" },
            { text: "and" },
            { text: "starts" },
            { text: "to" },
            { text: "draw" },
            { text: "on" },
            { text: "the" },
            { text: "newspaper." },
          ],
          translation: "Ele pega um lápis e começa a desenhar no jornal.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“What" },
            { text: "are" },
            { text: "you" },
            { text: "doing?”" },
            { text: "asks" },
            { text: "Pam." },
          ],
          translation: "“O que você está fazendo?”, pergunta Pam.",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "Why isn't Pam sure it is the same man?",
          options: [
            { option: "The newspaper photo is too small to see." },
            {
              option: "He has no beard or hair in the newspaper photo.",
              isCorrect: true,
            },
            { option: "The man in the newspaper is wearing a hat." },
          ],
        },
        {
          question: "Which parts of his face does Martin compare?",
          options: [
            { option: "He compares his eyes and his mouth." },
            { option: "He compares his ears and his nose.", isCorrect: true },
            { option: "He compares his ears and his hair." },
          ],
        },
      ],
    },
    {
      id: "page-10",
      title: "Page 10",
      timestamp: "5:43",
      // LISTEN
      localMedia: `${localBase}/page-10.avif`,
      r2: `${imageBase}/page-10.avif`,
      imageAlt: "Martin drawing Alan Rook's disguise on the newspaper photo.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-10", [
        // Sentence 1
        {
          segments: [
            { text: "“Look,”" },
            { text: "says" },
            { text: "Martin." },
          ],
          translation: "“Olha”, diz Martin.",
        },
        // Sentence 2
        {
          segments: [
            { text: "“I’m" },
            { text: "putting" },
            { text: "dark" },
            { text: "glasses" },
            { text: "and" },
            { text: "a" },
            { text: "two-day" },
            { text: "beard" },
            { text: "on" },
            { text: "the" },
            { text: "man" },
            { text: "in" },
            { text: "this" },
            { text: "photo." },
            { text: "Now" },
            { text: "I’m" },
            { text: "drawing" },
            { text: "a" },
            { text: "hat" },
            { text: "on" },
            { text: "his" },
            { text: "head." },
            { text: "See?" },
            { text: "Now," },
            { text: "look" },
            { text: "at" },
            { text: "the" },
            { text: "two" },
            { text: "pictures.”" },
          ],
          translation: "“Estou colocando óculos escuros e uma barba de dois dias no homem desta foto. Agora estou desenhando um chapéu na cabeça dele. Viu? Agora, olha as duas fotos.”",
        },
        // Sentence 3
        {
          segments: [
            { text: "“You’re" },
            { text: "right,”" },
            { text: "says" },
            { text: "Pam." },
          ],
          translation: "“Você tem razão”, diz Pam.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“It’s" },
            { text: "him." },
            { text: "It’s" },
            { text: "Alan" },
            { text: "Rook.”" },
          ],
          translation: "“É ele. É Alan Rook.”",
        },
        // Sentence 5
        {
          segments: [
            { text: "“Come" },
            { text: "on,”" },
            { text: "says" },
            { text: "Martin." },
          ],
          translation: "“Vamos”, diz Martin.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“Let’s" },
            { text: "take" },
            { text: "these" },
            { text: "pictures" },
            { text: "to" },
            { text: "the" },
            { text: "police.”" },
          ],
          translation: "“Vamos levar essas fotos para a polícia.”",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "What disguise does Martin draw on the newspaper photo?",
          options: [
            {
              option: "He draws dark glasses, a short beard and a hat.",
              isCorrect: true,
            },
            { option: "He draws a long beard and a blue cap." },
            { option: "He draws sunglasses and a moustache." },
          ],
        },
        {
          question: "What do Pam and Martin decide to do?",
          options: [
            {
              option: "They decide to take the pictures to the police.",
              isCorrect: true,
            },
            { option: "They decide to go home and forget the photo." },
            { option: "They decide to write a letter to the newspaper." },
          ],
        },
      ],
    },
    {
      id: "page-11",
      title: "Page 11",
      timestamp: "6:19",
      // LISTEN
      localMedia: `${localBase}/page-11.avif`,
      r2: `${imageBase}/page-11.avif`,
      imageAlt: "Pam and Martin showing the photographs to a policeman.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-11", [
        // Sentence 1
        {
          segments: [
            { text: "At" },
            { text: "the" },
            { text: "police" },
            { text: "station," },
            { text: "Pam" },
            { text: "and" },
            { text: "Martin" },
            { text: "speak" },
            { text: "to" },
            { text: "a" },
            { text: "policeman." },
          ],
          translation: "Na delegacia, Pam e Martin conversam com um policial.",
        },
        // Sentence 2
        {
          segments: [
            { text: "They" },
            { text: "put" },
            { text: "Pam’s" },
            { text: "photo" },
            { text: "and" },
            { text: "the" },
            { text: "newspaper" },
            { text: "on" },
            { text: "the" },
            { text: "table" },
            { text: "and" },
            { text: "they" },
            { text: "tell" },
            { text: "their" },
            { text: "story." },
          ],
          translation: "Eles colocam a foto de Pam e o jornal sobre a mesa e contam a história.",
        },
        // Sentence 3
        {
          segments: [
            { text: "“That’s" },
            { text: "Alan" },
            { text: "Rook,”" },
            { text: "says" },
            { text: "the" },
            { text: "policeman." },
          ],
          translation: "“Esse é Alan Rook”, diz o policial.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“In" },
            { text: "Cambridge" },
            { text: "at" },
            { text: "5" },
            { text: "o’clock" },
            { text: "on" },
            { text: "Saturday." },
            { text: "The" },
            { text: "big" },
            { text: "question" },
            { text: "is—where" },
            { text: "is" },
            { text: "he" },
            { text: "now?”" },
          ],
          translation: "“Em Cambridge, às cinco horas de sábado. A grande questão é: onde ele está agora?”",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "What evidence do Pam and Martin show the policeman?",
          options: [
            {
              option: "They show him Pam’s photo and the newspaper.",
              isCorrect: true,
            },
            { option: "They show him the camera and the film." },
            { option: "They show him a map of Scotland." },
          ],
        },
        {
          question: "What question does the policeman ask?",
          options: [
            { option: "He asks where Alan works." },
            { option: "He asks where Alan is now.", isCorrect: true },
            { option: "He asks when Alan left London." },
          ],
        },
      ],
    },
    {
      id: "page-12",
      title: "Page 12",
      timestamp: "6:47",
      // LISTEN
      localMedia: `${localBase}/page-12.avif`,
      r2: `${imageBase}/page-12.avif`,
      imageAlt: "The policeman learning that Alan Rook travelled to Aberdeen.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-12", [
        // Sentence 1
        {
          segments: [
            { text: "“We" },
            { text: "think" },
            { text: "we" },
            { text: "know." },
            { text: "He’s" },
            { text: "in" },
            { text: "Scotland," },
            { text: "in" },
            { text: "Aberdeen,”" },
            { text: "says" },
            { text: "Pam." },
          ],
          translation: "“Acho que sabemos. Ele está em Escócia, em Aberdeen”, diz Pam.",
        },
        // Sentence 2
        {
          segments: [
            { text: "“Or" },
            { text: "he’s" },
            { text: "near" },
            { text: "there.”" },
          ],
          translation: "“Ou perto de lá.”",
        },
        // Sentence 3
        {
          segments: [
            { text: "They" },
            { text: "tell" },
            { text: "the" },
            { text: "policeman" },
            { text: "about" },
            { text: "the" },
            { text: "man" },
            { text: "and" },
            { text: "the" },
            { text: "bus" },
            { text: "to" },
            { text: "Aberdeen." },
          ],
          translation: "Eles contam ao policial sobre o homem e o ônibus para Aberdeen.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“He’s" },
            { text: "got" },
            { text: "a" },
            { text: "rucksack" },
            { text: "and" },
            { text: "a" },
            { text: "tent" },
            { text: "on" },
            { text: "his" },
            { text: "back" },
            { text: "in" },
            { text: "the" },
            { text: "photo,”" },
            { text: "says" },
            { text: "the" },
            { text: "policeman." },
          ],
          translation: "“Na foto, ele está com uma mochila e uma barraca nas costas”, diz o policial.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“He" },
            { text: "isn’t" },
            { text: "living" },
            { text: "in" },
            { text: "a" },
            { text: "hotel." },
            { text: "He’s" },
            { text: "camping." },
            { text: "If" },
            { text: "we’re" },
            { text: "lucky," },
            { text: "he’s" },
            { text: "still" },
            { text: "in" },
            { text: "Scotland." },
            { text: "I" },
            { text: "must" },
            { text: "make" },
            { text: "a" },
            { text: "telephone" },
            { text: "call.”" },
          ],
          translation: "“Ele não está num hotel. Está acampando. Se tivermos sorte, ainda está em Escócia. Preciso fazer um telefonema.”",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "Why do they think Alan is near Aberdeen?",
          options: [
            {
              option: "They saw him getting on a bus to Aberdeen.",
              isCorrect: true,
            },
            { option: "They found his rucksack in Cambridge." },
            { option: "They read about a tent in the newspaper." },
          ],
        },
        {
          question: "Why does the policeman think Alan is camping?",
          options: [
            { option: "Because he has no money for a hotel." },
            { option: "Because the bus to Aberdeen is full." },
            {
              option:
                "Because he has a rucksack and a tent on his back in the photo.",
              isCorrect: true,
            },
          ],
        },
      ],
    },
    {
      id: "page-13",
      title: "Page 13",
      timestamp: "7:27",
      // LISTEN
      localMedia: `${localBase}/page-13.avif`,
      r2: `${imageBase}/page-13.avif`,
      imageAlt: "Police finding Alan Rook in his tent near Aberdeen.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-13", [
        // Sentence 1
        {
          segments: [
            { text: "The" },
            { text: "policeman" },
            { text: "telephones" },
            { text: "the" },
            { text: "police" },
            { text: "station" },
            { text: "in" },
            { text: "Aberdeen." },
          ],
          translation: "O policial liga para a delegacia de Aberdeen.",
        },
        // Sentence 2
        {
          segments: [
            { text: "“Alan" },
            { text: "Rook’s" },
            { text: "in" },
            { text: "Scotland,”" },
            { text: "he" },
            { text: "says." },
          ],
          translation: "“Alan Rook está em Escócia”, diz ele.",
        },
        // Sentence 3
        {
          segments: [
            { text: "“We" },
            { text: "think" },
            { text: "he’s" },
            { text: "camping" },
            { text: "near" },
            { text: "Aberdeen." },
            { text: "He’s" },
            { text: "got" },
            { text: "a" },
            { text: "short" },
            { text: "beard" },
            { text: "now.”" },
          ],
          translation: "“Achamos que ele está acampando perto de Aberdeen. Agora ele está com uma barba curta.”",
        },
        // Sentence 4
        {
          segments: [
            { text: "The" },
            { text: "next" },
            { text: "day" },
            { text: "the" },
            { text: "police" },
            { text: "in" },
            { text: "Aberdeen" },
            { text: "find" },
            { text: "Alan" },
            { text: "Rook" },
            { text: "in" },
            { text: "a" },
            { text: "tent" },
            { text: "in" },
            { text: "the" },
            { text: "mountains" },
            { text: "near" },
            { text: "Aberdeen." },
          ],
          translation: "No dia seguinte, a polícia de Aberdeen encontra Alan Rook numa barraca nas montanhas perto de Aberdeen.",
        },
        // Sentence 5
        {
          segments: [
            { text: "The" },
            { text: "money" },
            { text: "from" },
            { text: "the" },
            { text: "bank" },
            { text: "is" },
            { text: "in" },
            { text: "his" },
            { text: "rucksack." },
          ],
          translation: "O dinheiro do banco está na mochila dele.",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "Where do the police find Alan?",
          options: [
            { option: "They find him in a hotel in Aberdeen." },
            { option: "They find him at the bus station in Cambridge." },
            {
              option: "They find him in a tent in the mountains near Aberdeen.",
              isCorrect: true,
            },
          ],
        },
        {
          question: "Where is the bank's money?",
          options: [
            { option: "It is in his rucksack.", isCorrect: true },
            { option: "It is in his tent." },
            { option: "It is in the bank in London." },
          ],
        },
      ],
    },
    {
      id: "page-14",
      title: "Page 14",
      timestamp: "8:00",
      // LISTEN
      localMedia: `${localBase}/page-14.avif`,
      r2: `${imageBase}/page-14.avif`,
      imageAlt: "Pam and Martin reading their story in the newspaper.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-14", [
        // Sentence 1
        {
          segments: [
            { text: "The" },
            { text: "next" },
            { text: "morning" },
            { text: "Pam" },
            { text: "and" },
            { text: "Martin’s" },
            { text: "story" },
            { text: "is" },
            { text: "in" },
            { text: "all" },
            { text: "the" },
            { text: "newspapers." },
          ],
          translation: "Na manhã seguinte, a história de Pam e Martin está em todos os jornais.",
        },
        // Sentence 2
        {
          segments: [
            { text: "There" },
            { text: "is" },
            { text: "Pam’s" },
            { text: "photo" },
            { text: "of" },
            { text: "Alan" },
            { text: "Rook" },
            { text: "at" },
            { text: "the" },
            { text: "bus" },
            { text: "station." },
          ],
          translation: "Há uma foto de Alan Rook, tirada por Pam na rodoviária.",
        },
        // Sentence 3
        {
          segments: [
            { text: "There" },
            { text: "is" },
            { text: "a" },
            { text: "picture" },
            { text: "of" },
            { text: "Martin" },
            { text: "and" },
            { text: "Pam," },
            { text: "too." },
          ],
          translation: "Há também uma foto de Martin e Pam.",
        },
        // Sentence 4
        {
          segments: [
            { text: "In" },
            { text: "the" },
            { text: "newspaper," },
            { text: "it" },
            { text: "says:" },
            { text: "“Camera" },
            { text: "girl" },
            { text: "gets" },
            { text: "photo" },
            { text: "of" },
            { text: "Rook." },
            { text: "Police" },
            { text: "in" },
            { text: "Aberdeen" },
            { text: "find" },
            { text: "bank" },
            { text: "money.”" },
          ],
          translation: "No jornal, está escrito: “Garota com câmera consegue foto de Rook. Polícia de Aberdeen encontra dinheiro do banco.”",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "Where does Pam and Martin's story appear?",
          options: [
            { option: "It appears in all the newspapers.", isCorrect: true },
            { option: "It appears in only one newspaper." },
            { option: "It appears on the television." },
          ],
        },
        {
          question: "What does the headline say?",
          options: [
            { option: "It says: “Bank money lost in Cambridge.”" },
            {
              option:
                "It says: “Camera girl gets photo of Rook. Police in Aberdeen find bank money.”",
              isCorrect: true,
            },
          ],
        },
      ],
    },
    {
      id: "page-15",
      title: "Page 15",
      timestamp: "8:28",
      // LISTEN
      localMedia: `${localBase}/page-15.avif`,
      r2: `${imageBase}/page-15.avif`,
      imageAlt: "Pam and Martin receiving a reward from the bank.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-15", [
        // Sentence 1
        {
          segments: [
            { text: "The" },
            { text: "people" },
            { text: "at" },
            { text: "the" },
            { text: "bank" },
            { text: "are" },
            { text: "very" },
            { text: "happy." },
          ],
          translation: "O pessoal do banco está muito feliz.",
        },
        // Sentence 2
        {
          segments: [
            { text: "They" },
            { text: "give" },
            { text: "Pam" },
            { text: "and" },
            { text: "Martin" },
            { text: "a" },
            { text: "thousand" },
            { text: "pounds." },
          ],
          translation: "Eles dão mil libras para Pam e Martin.",
        },
        // Sentence 3
        {
          segments: [
            { text: "“My" },
            { text: "last" },
            { text: "photo’s" },
            { text: "a" },
            { text: "good" },
            { text: "one" },
            { text: "after" },
            { text: "all,”" },
            { text: "laughs" },
            { text: "Pam." },
          ],
          translation: "“No fim das contas, a minha última foto ficou boa”, ri Pam.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“Now" },
            { text: "I" },
            { text: "can" },
            { text: "buy" },
            { text: "a" },
            { text: "very" },
            { text: "good" },
            { text: "new" },
            { text: "camera.”" },
          ],
          translation: "“Agora posso comprar uma câmera nova muito boa.”",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "How much reward do Pam and Martin receive?",
          options: [
            { option: "They receive £100." },
            { option: "They receive £1,000.", isCorrect: true },
            { option: "They receive a new camera." },
          ],
        },
        {
          question: "What will Pam buy?",
          options: [
            { option: "She will buy a new hat." },
            { option: "She will buy a new film for her camera." },
            { option: "She will buy a very good new camera.", isCorrect: true },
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
            alt: "Pam and Martin visiting Cambridge.",
            summary: "Pam and Martin visit Cambridge, and Pam takes photos.",
          },
          {
            img: `${imageBase}/page-2.avif`,
            alt: "Pam preparing to take one last photo of Martin.",
            summary:
              "Pam takes one last photo to finish the film in her camera.",
          },
          {
            img: `${imageBase}/page-3.avif`,
            alt: "A man with a rucksack walking in front of Pam's camera.",
            summary:
              "A man with a rucksack walks between them and is in the photo.",
          },
          {
            img: `${imageBase}/page-4.avif`,
            alt: "The angry man walking toward the bus station.",
            summary:
              "The angry man walks across the road into the bus station.",
          },
          {
            img: `${imageBase}/page-5.avif`,
            alt: "The man getting onto a bus to Aberdeen.",
            summary: "They see the man get on a bus to Aberdeen in Scotland.",
          },
          {
            img: `${imageBase}/page-6.avif`,
            alt: "Pam and Martin looking at the developed photos.",
            summary: "Pam gets her photos, and the last one shows the man.",
          },
          {
            img: `${imageBase}/page-7.avif`,
            alt: "Martin recognizing the man in a newspaper photograph.",
            summary: "Martin sees the same face in today’s newspaper.",
          },
          {
            img: `${imageBase}/page-8.avif`,
            alt: "Pam and Martin reading about Alan Rook in the newspaper.",
            summary:
              "The paper says the man is Alan Rook, and the police want him.",
          },
          {
            img: `${imageBase}/page-9.avif`,
            alt: "Martin comparing the man's face in the two pictures.",
            summary:
              "Martin looks at the man’s ears and nose and says it is him.",
          },
          {
            img: `${imageBase}/page-10.avif`,
            alt: "Martin drawing Alan Rook's disguise on the newspaper photo.",
            summary:
              "Martin draws the disguise, and they take the pictures to the police.",
          },
          {
            img: `${imageBase}/page-11.avif`,
            alt: "Pam and Martin showing the photographs to a policeman.",
            summary:
              "They show the policeman their photos and tell him their story.",
          },
          {
            img: `${imageBase}/page-12.avif`,
            alt: "The policeman learning that Alan Rook travelled to Aberdeen.",
            summary: "The policeman thinks Alan is camping near Aberdeen.",
          },
          {
            img: `${imageBase}/page-13.avif`,
            alt: "Police finding Alan Rook in his tent near Aberdeen.",
            summary: "The police find Alan in a tent near Aberdeen.",
          },
          {
            img: `${imageBase}/page-14.avif`,
            alt: "Pam and Martin reading their story in the newspaper.",
            summary: "Their story is in all the newspapers the next morning.",
          },
          {
            img: `${imageBase}/page-15.avif`,
            alt: "Pam and Martin receiving a reward from the bank.",
            summary: "The bank gives Pam and Martin a thousand pounds.",
          },
        ],
      },
    },
  ] satisfies AudiobookSection[],
};
