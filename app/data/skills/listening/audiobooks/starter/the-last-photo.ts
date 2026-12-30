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
      prose: `It is Saturday afternoon. Martin and his sister Pam are in Cambridge for the day. They are looking at the beautiful old buildings of this university city. Pam has a camera with her. She likes taking photos and sometimes they are very good. But sometimes they are not very good and Martin laughs at them.`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-1", [
        // Sentence 1
        {
          segments: [
            { word: "It" },
            { word: "is" },
            { word: "Saturday" },
            { word: "afternoon." },
          ],
          translation: "É sábado à tarde.",
        },
        // Sentence 2
        {
          segments: [
            { word: "Martin" },
            { word: "and" },
            { word: "his" },
            { word: "sister" },
            { word: "Pam" },
            { word: "are" },
            { word: "in" },
            { word: "Cambridge" },
            { word: "for" },
            { word: "the" },
            { word: "day." },
          ],
          translation: "Martin e sua irmã Pam estão passando o dia em Cambridge.",
        },
        // Sentence 3
        {
          segments: [
            { word: "They" },
            { word: "are" },
            { word: "looking" },
            { word: "at" },
            { word: "the" },
            { word: "beautiful" },
            { word: "old" },
            { word: "buildings" },
            { word: "of" },
            { word: "this" },
            { word: "university" },
            { word: "city." },
          ],
          translation: "Eles estão olhando para os belos prédios antigos desta cidade universitária.",
        },
        // Sentence 4
        {
          segments: [
            { word: "Pam" },
            { word: "has" },
            { word: "a" },
            { word: "camera" },
            { word: "with" },
            { word: "her." },
          ],
          translation: "Pam está com uma câmera.",
        },
        // Sentence 5
        {
          segments: [
            { word: "She" },
            { word: "likes" },
            { word: "taking" },
            { word: "photos" },
            { word: "and" },
            { word: "sometimes" },
            { word: "they" },
            { word: "are" },
            { word: "very" },
            { word: "good." },
          ],
          translation: "Ela gosta de tirar fotos, e às vezes elas ficam muito boas.",
        },
        // Sentence 6
        {
          segments: [
            { word: "But" },
            { word: "sometimes" },
            { word: "they" },
            { word: "are" },
            { word: "not" },
            { word: "very" },
            { word: "good" },
            { word: "and" },
            { word: "Martin" },
            { word: "laughs" },
            { word: "at" },
            { word: "them." },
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
      prose: `It is five o'clock. Pam and Martin are going home now. They are tired after their long day. They are in the garden near the bus station. “Let's have a last photo of you,” says Pam. “Oh no, not again,” says Martin. “Come on,” says Pam. “It's the last one. I want to finish the film in my camera.”`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-2", [
        // Sentence 1
        {
          segments: [
            { word: "It" },
            { word: "is" },
            { word: "five" },
            { word: "o’clock." },
          ],
          translation: "São cinco horas.",
        },
        // Sentence 2
        {
          segments: [
            { word: "Pam" },
            { word: "and" },
            { word: "Martin" },
            { word: "are" },
            { word: "going" },
            { word: "home" },
            { word: "now." },
          ],
          translation: "Pam e Martin estão indo para casa agora.",
        },
        // Sentence 3
        {
          segments: [
            { word: "They" },
            { word: "are" },
            { word: "tired" },
            { word: "after" },
            { word: "their" },
            { word: "long" },
            { word: "day." },
          ],
          translation: "Eles estão cansados depois de um longo dia.",
        },
        // Sentence 4
        {
          segments: [
            { word: "They" },
            { word: "are" },
            { word: "in" },
            { word: "the" },
            { word: "garden" },
            { word: "near" },
            { word: "the" },
            { word: "bus" },
            { word: "station." },
          ],
          translation: "Eles estão no jardim perto da rodoviária.",
        },
        // Sentence 5
        {
          segments: [
            { word: "“Let’s" },
            { word: "have" },
            { word: "a" },
            { word: "last" },
            { word: "photo" },
            { word: "of" },
            { word: "you,”" },
            { word: "says" },
            { word: "Pam." },
          ],
          translation: "“Vamos tirar uma última foto sua”, diz Pam.",
        },
        // Sentence 6
        {
          segments: [
            { word: "“Oh" },
            { word: "no," },
            { word: "not" },
            { word: "again,”" },
            { word: "says" },
            { word: "Martin." },
          ],
          translation: "“Ah, não, de novo não”, diz Martin.",
        },
        // Sentence 7
        {
          segments: [
            { word: "“Come" },
            { word: "on,”" },
            { word: "says" },
            { word: "Pam." },
          ],
          translation: "“Vamos”, diz Pam.",
        },
        // Sentence 8
        {
          segments: [
            { word: "“It’s" },
            { word: "the" },
            { word: "last" },
            { word: "one." },
            { word: "I" },
            { word: "want" },
            { word: "to" },
            { word: "finish" },
            { word: "the" },
            { word: "film" },
            { word: "in" },
            { word: "my" },
            { word: "camera.”" },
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
      prose: `“Oh, all right,” says Martin. He stands in front of the flowers. “Look at me,” says Pam and takes a photo. A man with a big rucksack on his back walks between Pam and Martin. “Oh no,” says Pam. “Now I've got a picture of that man, not of you, Martin.”`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-3", [
        // Sentence 1
        {
          segments: [
            { word: "“Oh," },
            { word: "all" },
            { word: "right,”" },
            { word: "says" },
            { word: "Martin." },
          ],
          translation: "“Ah, está bem”, diz Martin.",
        },
        // Sentence 2
        {
          segments: [
            { word: "He" },
            { word: "stands" },
            { word: "in" },
            { word: "front" },
            { word: "of" },
            { word: "the" },
            { word: "flowers." },
          ],
          translation: "Ele fica na frente das flores.",
        },
        // Sentence 3
        {
          segments: [
            { word: "“Look" },
            { word: "at" },
            { word: "me,”" },
            { word: "says" },
            { word: "Pam" },
            { word: "and" },
            { word: "takes" },
            { word: "a" },
            { word: "photo." },
          ],
          translation: "“Olha para mim”, diz Pam e tira uma foto.",
        },
        // Sentence 4
        {
          segments: [
            { word: "A" },
            { word: "man" },
            { word: "with" },
            { word: "a" },
            { word: "big" },
            { word: "rucksack" },
            { word: "on" },
            { word: "his" },
            { word: "back" },
            { word: "walks" },
            { word: "between" },
            { word: "Pam" },
            { word: "and" },
            { word: "Martin." },
          ],
          translation: "Um homem com uma mochila grande nas costas passa entre Pam e Martin.",
        },
        // Sentence 5
        {
          segments: [
            { word: "“Oh" },
            { word: "no,”" },
            { word: "says" },
            { word: "Pam." },
          ],
          translation: "“Ah, não”, diz Pam.",
        },
        // Sentence 6
        {
          segments: [
            { word: "“Now" },
            { word: "I’ve" },
            { word: "got" },
            { word: "a" },
            { word: "picture" },
            { word: "of" },
            { word: "that" },
            { word: "man," },
            { word: "not" },
            { word: "of" },
            { word: "you," },
            { word: "Martin.”" },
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
      prose: `The man looks at Pam. He is angry. He goes across the road without a word. “That man isn't very nice, is he?” says Martin. “No,” says Pam. “And that was the last picture on the film, too.” The man with the rucksack on his back goes into the bus station. He's got sunglasses and a blue hat.`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-4", [
        // Sentence 1
        {
          segments: [
            { word: "The" },
            { word: "man" },
            { word: "looks" },
            { word: "at" },
            { word: "Pam." },
          ],
          translation: "O homem olha para Pam.",
        },
        // Sentence 2
        {
          segments: [
            { word: "He" },
            { word: "is" },
            { word: "angry." },
          ],
          translation: "Ele está com raiva.",
        },
        // Sentence 3
        {
          segments: [
            { word: "He" },
            { word: "goes" },
            { word: "across" },
            { word: "the" },
            { word: "road" },
            { word: "without" },
            { word: "a" },
            { word: "word." },
          ],
          translation: "Ele atravessa a rua sem dizer uma palavra.",
        },
        // Sentence 4
        {
          segments: [
            { word: "“That" },
            { word: "man" },
            { word: "isn’t" },
            { word: "very" },
            { word: "nice," },
            { word: "is" },
            { word: "he?”" },
            { word: "says" },
            { word: "Martin." },
          ],
          translation: "“Aquele homem não é muito simpático, né?”, diz Martin.",
        },
        // Sentence 5
        {
          segments: [
            { word: "“No,”" },
            { word: "says" },
            { word: "Pam." },
          ],
          translation: "“Não”, diz Pam.",
        },
        // Sentence 6
        {
          segments: [
            { word: "“And" },
            { word: "that" },
            { word: "was" },
            { word: "the" },
            { word: "last" },
            { word: "picture" },
            { word: "on" },
            { word: "the" },
            { word: "film," },
            { word: "too.”" },
          ],
          translation: "“E essa também foi a última foto do filme.”",
        },
        // Sentence 7
        {
          segments: [
            { word: "The" },
            { word: "man" },
            { word: "with" },
            { word: "the" },
            { word: "rucksack" },
            { word: "on" },
            { word: "his" },
            { word: "back" },
            { word: "goes" },
            { word: "into" },
            { word: "the" },
            { word: "bus" },
            { word: "station." },
          ],
          translation: "O homem com a mochila nas costas entra na rodoviária.",
        },
        // Sentence 8
        {
          segments: [
            { word: "He’s" },
            { word: "got" },
            { word: "sunglasses" },
            { word: "and" },
            { word: "a" },
            { word: "blue" },
            { word: "hat." },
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
      prose: `“Come on,” says Martin. “Let's find our bus.” They go into the bus station. “Look,” says Martin. “There's that man again. He's getting into that bus. He's going to Aberdeen. That's in Scotland.” “Good,” says Pam. “Far from here and far from me!” She is angry with the man.`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-5", [
        // Sentence 1
        {
          segments: [
            { word: "“Come" },
            { word: "on,”" },
            { word: "says" },
            { word: "Martin." },
          ],
          translation: "“Vamos”, diz Martin.",
        },
        // Sentence 2
        {
          segments: [
            { word: "“Let’s" },
            { word: "find" },
            { word: "our" },
            { word: "bus.”" },
          ],
          translation: "“Vamos procurar o nosso ônibus.”",
        },
        // Sentence 3
        {
          segments: [
            { word: "They" },
            { word: "go" },
            { word: "into" },
            { word: "the" },
            { word: "bus" },
            { word: "station." },
          ],
          translation: "Eles entram na rodoviária.",
        },
        // Sentence 4
        {
          segments: [
            { word: "“Look,”" },
            { word: "says" },
            { word: "Martin." },
          ],
          translation: "“Olha”, diz Martin.",
        },
        // Sentence 5
        {
          segments: [
            { word: "“There’s" },
            { word: "that" },
            { word: "man" },
            { word: "again." },
            { word: "He’s" },
            { word: "getting" },
            { word: "into" },
            { word: "that" },
            { word: "bus." },
            { word: "He’s" },
            { word: "going" },
            { word: "to" },
            { word: "Aberdeen." },
            { word: "That’s" },
            { word: "in" },
            { word: "Scotland.”" },
          ],
          translation: "“Lá está aquele homem de novo. Ele está entrando naquele ônibus. Ele vai para Aberdeen. Isso fica em Escócia.”",
        },
        // Sentence 6
        {
          segments: [
            { word: "“Good,”" },
            { word: "says" },
            { word: "Pam." },
          ],
          translation: "“Ótimo”, diz Pam.",
        },
        // Sentence 7
        {
          segments: [
            { word: "“Far" },
            { word: "from" },
            { word: "here" },
            { word: "and" },
            { word: "far" },
            { word: "from" },
            { word: "me!”" },
          ],
          translation: "“Longe daqui e longe de mim!”",
        },
        // Sentence 8
        {
          segments: [
            { word: "She" },
            { word: "is" },
            { word: "angry" },
            { word: "with" },
            { word: "the" },
            { word: "man." },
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
      prose: `Three days later, on Tuesday, Pam has got her photos from the shop. “Look at these,” she says to Martin. “They're the photos of us in Cambridge.” “Oh, these are all very good,” says Martin. “But not this last one,” says Pam. “Look, it's that man with the rucksack.”`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-6", [
        // Sentence 1
        {
          segments: [
            { word: "Three" },
            { word: "days" },
            { word: "later," },
            { word: "on" },
            { word: "Tuesday," },
            { word: "Pam" },
            { word: "has" },
            { word: "got" },
            { word: "her" },
            { word: "photos" },
            { word: "from" },
            { word: "the" },
            { word: "shop." },
          ],
          translation: "Três dias depois, na terça-feira, Pam pega as fotos na loja.",
        },
        // Sentence 2
        {
          segments: [
            { word: "“Look" },
            { word: "at" },
            { word: "these,”" },
            { word: "she" },
            { word: "says" },
            { word: "to" },
            { word: "Martin." },
          ],
          translation: "“Olha estas”, diz ela para Martin.",
        },
        // Sentence 3
        {
          segments: [
            { word: "“They’re" },
            { word: "the" },
            { word: "photos" },
            { word: "of" },
            { word: "us" },
            { word: "in" },
            { word: "Cambridge.”" },
          ],
          translation: "“São as nossas fotos em Cambridge.”",
        },
        // Sentence 4
        {
          segments: [
            { word: "“Oh," },
            { word: "these" },
            { word: "are" },
            { word: "all" },
            { word: "very" },
            { word: "good,”" },
            { word: "says" },
            { word: "Martin." },
          ],
          translation: "“Ah, estas ficaram todas muito boas”, diz Martin.",
        },
        // Sentence 5
        {
          segments: [
            { word: "“But" },
            { word: "not" },
            { word: "this" },
            { word: "last" },
            { word: "one,”" },
            { word: "says" },
            { word: "Pam." },
          ],
          translation: "“Mas essa última não ficou”, diz Pam.",
        },
        // Sentence 6
        {
          segments: [
            { word: "“Look," },
            { word: "it’s" },
            { word: "that" },
            { word: "man" },
            { word: "with" },
            { word: "the" },
            { word: "rucksack.”" },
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
      prose: `In the photo, the man is in front of Martin. You can't see Martin behind the man's rucksack. “Wait a minute,” says Martin. “I know that face. It's in the newspaper. Have you got it?” “Today's newspaper?” says Pam. “Yes, it's here. Why?” “Yes, here he is. Look at this picture,” says Martin. Pam looks at the photo in the newspaper.`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-7", [
        // Sentence 1
        {
          segments: [
            { word: "In" },
            { word: "the" },
            { word: "photo," },
            { word: "the" },
            { word: "man" },
            { word: "is" },
            { word: "in" },
            { word: "front" },
            { word: "of" },
            { word: "Martin." },
          ],
          translation: "Na foto, o homem está na frente de Martin.",
        },
        // Sentence 2
        {
          segments: [
            { word: "You" },
            { word: "can’t" },
            { word: "see" },
            { word: "Martin" },
            { word: "behind" },
            { word: "the" },
            { word: "man’s" },
            { word: "rucksack." },
          ],
          translation: "Não dá para ver Martin atrás da mochila do homem.",
        },
        // Sentence 3
        {
          segments: [
            { word: "“Wait" },
            { word: "a" },
            { word: "minute,”" },
            { word: "says" },
            { word: "Martin." },
          ],
          translation: "“Espera um minuto”, diz Martin.",
        },
        // Sentence 4
        {
          segments: [
            { word: "“I" },
            { word: "know" },
            { word: "that" },
            { word: "face." },
            { word: "It’s" },
            { word: "in" },
            { word: "the" },
            { word: "newspaper." },
            { word: "Have" },
            { word: "you" },
            { word: "got" },
            { word: "it?”" },
          ],
          translation: "“Eu conheço esse rosto. Está no jornal. Você está com ele?”",
        },
        // Sentence 5
        {
          segments: [
            { word: "“Today’s" },
            { word: "newspaper?”" },
            { word: "says" },
            { word: "Pam." },
          ],
          translation: "“O jornal de hoje?”, diz Pam.",
        },
        // Sentence 6
        {
          segments: [
            { word: "“Yes," },
            { word: "it’s" },
            { word: "here." },
            { word: "Why?”" },
          ],
          translation: "“Sim, está aqui. Por quê?”",
        },
        // Sentence 7
        {
          segments: [
            { word: "“Yes," },
            { word: "here" },
            { word: "he" },
            { word: "is." },
            { word: "Look" },
            { word: "at" },
            { word: "this" },
            { word: "picture,”" },
            { word: "says" },
            { word: "Martin." },
          ],
          translation: "“Sim, aqui está ele. Olha esta foto”, diz Martin.",
        },
        // Sentence 8
        {
          segments: [
            { word: "Pam" },
            { word: "looks" },
            { word: "at" },
            { word: "the" },
            { word: "photo" },
            { word: "in" },
            { word: "the" },
            { word: "newspaper." },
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
      prose: `“Who's that?” she asks. “It says in the paper his name's Alan Rook,” says Martin. “And he works in a bank in London. But on Monday morning—yesterday morning—no Alan Rook! The people at the bank don't know where he is. And they say he's got a hundred thousand pounds with him. The police are looking for him, too.”`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-8", [
        // Sentence 1
        {
          segments: [
            { word: "“Who’s" },
            { word: "that?”" },
            { word: "she" },
            { word: "asks." },
          ],
          translation: "“Quem é esse?”, pergunta ela.",
        },
        // Sentence 2
        {
          segments: [
            { word: "“It" },
            { word: "says" },
            { word: "in" },
            { word: "the" },
            { word: "paper" },
            { word: "his" },
            { word: "name’s" },
            { word: "Alan" },
            { word: "Rook,”" },
            { word: "says" },
            { word: "Martin." },
          ],
          translation: "“O jornal diz que o nome dele é Alan Rook”, diz Martin.",
        },
        // Sentence 3
        {
          segments: [
            { word: "“And" },
            { word: "he" },
            { word: "works" },
            { word: "in" },
            { word: "a" },
            { word: "bank" },
            { word: "in" },
            { word: "London." },
            { word: "But" },
            { word: "on" },
            { word: "Monday" },
            { word: "morning—yesterday" },
            { word: "morning—no" },
            { word: "Alan" },
            { word: "Rook!" },
            { word: "The" },
            { word: "people" },
            { word: "at" },
            { word: "the" },
            { word: "bank" },
            { word: "don’t" },
            { word: "know" },
            { word: "where" },
            { word: "he" },
            { word: "is." },
            { word: "And" },
            { word: "they" },
            { word: "say" },
            { word: "he’s" },
            { word: "got" },
            { word: "a" },
            { word: "hundred" },
            { word: "thousand" },
            { word: "pounds" },
            { word: "with" },
            { word: "him." },
            { word: "The" },
            { word: "police" },
            { word: "are" },
            { word: "looking" },
            { word: "for" },
            { word: "him," },
            { word: "too.”" },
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
      prose: `“But is that the man in my photo?” asks Pam. “He hasn't got a beard and he hasn't any hair.” “Look at his ears. Look at his nose,” says Martin. “It's him. I know it is.” Martin has an idea. He takes a pencil and starts to draw on the newspaper. “What are you doing?” asks Pam.`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-9", [
        // Sentence 1
        {
          segments: [
            { word: "“But" },
            { word: "is" },
            { word: "that" },
            { word: "the" },
            { word: "man" },
            { word: "in" },
            { word: "my" },
            { word: "photo?”" },
            { word: "asks" },
            { word: "Pam." },
          ],
          translation: "“Mas é esse o homem da minha foto?”, pergunta Pam.",
        },
        // Sentence 2
        {
          segments: [
            { word: "“He" },
            { word: "hasn’t" },
            { word: "got" },
            { word: "a" },
            { word: "beard" },
            { word: "and" },
            { word: "he" },
            { word: "hasn’t" },
            { word: "any" },
            { word: "hair.”" },
          ],
          translation: "“Ele está sem barba e sem cabelo.”",
        },
        // Sentence 3
        {
          segments: [
            { word: "“Look" },
            { word: "at" },
            { word: "his" },
            { word: "ears." },
            { word: "Look" },
            { word: "at" },
            { word: "his" },
            { word: "nose,”" },
            { word: "says" },
            { word: "Martin." },
          ],
          translation: "“Olha as orelhas dele. Olha o nariz dele”, diz Martin.",
        },
        // Sentence 4
        {
          segments: [
            { word: "“It’s" },
            { word: "him." },
            { word: "I" },
            { word: "know" },
            { word: "it" },
            { word: "is.”" },
          ],
          translation: "“É ele. Eu sei que é.”",
        },
        // Sentence 5
        {
          segments: [
            { word: "Martin" },
            { word: "has" },
            { word: "an" },
            { word: "idea." },
          ],
          translation: "Martin tem uma ideia.",
        },
        // Sentence 6
        {
          segments: [
            { word: "He" },
            { word: "takes" },
            { word: "a" },
            { word: "pencil" },
            { word: "and" },
            { word: "starts" },
            { word: "to" },
            { word: "draw" },
            { word: "on" },
            { word: "the" },
            { word: "newspaper." },
          ],
          translation: "Ele pega um lápis e começa a desenhar no jornal.",
        },
        // Sentence 7
        {
          segments: [
            { word: "“What" },
            { word: "are" },
            { word: "you" },
            { word: "doing?”" },
            { word: "asks" },
            { word: "Pam." },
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
      prose: `“Look,” says Martin. “I'm putting dark glasses and a two-day beard on the man in this photo. Now I'm drawing a hat on his head. See? Now, look at the two pictures.” “You're right,” says Pam. “It's him. It's Alan Rook.” “Come on,” says Martin. “Let's take these pictures to the police.”`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-10", [
        // Sentence 1
        {
          segments: [
            { word: "“Look,”" },
            { word: "says" },
            { word: "Martin." },
          ],
          translation: "“Olha”, diz Martin.",
        },
        // Sentence 2
        {
          segments: [
            { word: "“I’m" },
            { word: "putting" },
            { word: "dark" },
            { word: "glasses" },
            { word: "and" },
            { word: "a" },
            { word: "two-day" },
            { word: "beard" },
            { word: "on" },
            { word: "the" },
            { word: "man" },
            { word: "in" },
            { word: "this" },
            { word: "photo." },
            { word: "Now" },
            { word: "I’m" },
            { word: "drawing" },
            { word: "a" },
            { word: "hat" },
            { word: "on" },
            { word: "his" },
            { word: "head." },
            { word: "See?" },
            { word: "Now," },
            { word: "look" },
            { word: "at" },
            { word: "the" },
            { word: "two" },
            { word: "pictures.”" },
          ],
          translation: "“Estou colocando óculos escuros e uma barba de dois dias no homem desta foto. Agora estou desenhando um chapéu na cabeça dele. Viu? Agora, olha as duas fotos.”",
        },
        // Sentence 3
        {
          segments: [
            { word: "“You’re" },
            { word: "right,”" },
            { word: "says" },
            { word: "Pam." },
          ],
          translation: "“Você tem razão”, diz Pam.",
        },
        // Sentence 4
        {
          segments: [
            { word: "“It’s" },
            { word: "him." },
            { word: "It’s" },
            { word: "Alan" },
            { word: "Rook.”" },
          ],
          translation: "“É ele. É Alan Rook.”",
        },
        // Sentence 5
        {
          segments: [
            { word: "“Come" },
            { word: "on,”" },
            { word: "says" },
            { word: "Martin." },
          ],
          translation: "“Vamos”, diz Martin.",
        },
        // Sentence 6
        {
          segments: [
            { word: "“Let’s" },
            { word: "take" },
            { word: "these" },
            { word: "pictures" },
            { word: "to" },
            { word: "the" },
            { word: "police.”" },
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
      prose: `At the police station, Pam and Martin speak to a policeman. They put Pam's photo and the newspaper on the table and they tell their story. “That's Alan Rook,” says the policeman. “In Cambridge at 5 o'clock on Saturday. The big question is—where is he now?”`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-11", [
        // Sentence 1
        {
          segments: [
            { word: "At" },
            { word: "the" },
            { word: "police" },
            { word: "station," },
            { word: "Pam" },
            { word: "and" },
            { word: "Martin" },
            { word: "speak" },
            { word: "to" },
            { word: "a" },
            { word: "policeman." },
          ],
          translation: "Na delegacia, Pam e Martin conversam com um policial.",
        },
        // Sentence 2
        {
          segments: [
            { word: "They" },
            { word: "put" },
            { word: "Pam’s" },
            { word: "photo" },
            { word: "and" },
            { word: "the" },
            { word: "newspaper" },
            { word: "on" },
            { word: "the" },
            { word: "table" },
            { word: "and" },
            { word: "they" },
            { word: "tell" },
            { word: "their" },
            { word: "story." },
          ],
          translation: "Eles colocam a foto de Pam e o jornal sobre a mesa e contam a história.",
        },
        // Sentence 3
        {
          segments: [
            { word: "“That’s" },
            { word: "Alan" },
            { word: "Rook,”" },
            { word: "says" },
            { word: "the" },
            { word: "policeman." },
          ],
          translation: "“Esse é Alan Rook”, diz o policial.",
        },
        // Sentence 4
        {
          segments: [
            { word: "“In" },
            { word: "Cambridge" },
            { word: "at" },
            { word: "5" },
            { word: "o’clock" },
            { word: "on" },
            { word: "Saturday." },
            { word: "The" },
            { word: "big" },
            { word: "question" },
            { word: "is—where" },
            { word: "is" },
            { word: "he" },
            { word: "now?”" },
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
      prose: `“We think we know. He's in Scotland, in Aberdeen,” says Pam. “Or he's near there.” They tell the policeman about the man and the bus to Aberdeen. “He's got a rucksack and a tent on his back in the photo,” says the policeman. “He isn't living in a hotel. He's camping. If we're lucky, he's still in Scotland. I must make a telephone call.”`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-12", [
        // Sentence 1
        {
          segments: [
            { word: "“We" },
            { word: "think" },
            { word: "we" },
            { word: "know." },
            { word: "He’s" },
            { word: "in" },
            { word: "Scotland," },
            { word: "in" },
            { word: "Aberdeen,”" },
            { word: "says" },
            { word: "Pam." },
          ],
          translation: "“Acho que sabemos. Ele está em Escócia, em Aberdeen”, diz Pam.",
        },
        // Sentence 2
        {
          segments: [
            { word: "“Or" },
            { word: "he’s" },
            { word: "near" },
            { word: "there.”" },
          ],
          translation: "“Ou perto de lá.”",
        },
        // Sentence 3
        {
          segments: [
            { word: "They" },
            { word: "tell" },
            { word: "the" },
            { word: "policeman" },
            { word: "about" },
            { word: "the" },
            { word: "man" },
            { word: "and" },
            { word: "the" },
            { word: "bus" },
            { word: "to" },
            { word: "Aberdeen." },
          ],
          translation: "Eles contam ao policial sobre o homem e o ônibus para Aberdeen.",
        },
        // Sentence 4
        {
          segments: [
            { word: "“He’s" },
            { word: "got" },
            { word: "a" },
            { word: "rucksack" },
            { word: "and" },
            { word: "a" },
            { word: "tent" },
            { word: "on" },
            { word: "his" },
            { word: "back" },
            { word: "in" },
            { word: "the" },
            { word: "photo,”" },
            { word: "says" },
            { word: "the" },
            { word: "policeman." },
          ],
          translation: "“Na foto, ele está com uma mochila e uma barraca nas costas”, diz o policial.",
        },
        // Sentence 5
        {
          segments: [
            { word: "“He" },
            { word: "isn’t" },
            { word: "living" },
            { word: "in" },
            { word: "a" },
            { word: "hotel." },
            { word: "He’s" },
            { word: "camping." },
            { word: "If" },
            { word: "we’re" },
            { word: "lucky," },
            { word: "he’s" },
            { word: "still" },
            { word: "in" },
            { word: "Scotland." },
            { word: "I" },
            { word: "must" },
            { word: "make" },
            { word: "a" },
            { word: "telephone" },
            { word: "call.”" },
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
      prose: `The policeman telephones the police station in Aberdeen. “Alan Rook's in Scotland,” he says. “We think he's camping near Aberdeen. He's got a short beard now.” The next day the police in Aberdeen find Alan Rook in a tent in the mountains near Aberdeen. The money from the bank is in his rucksack.`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-13", [
        // Sentence 1
        {
          segments: [
            { word: "The" },
            { word: "policeman" },
            { word: "telephones" },
            { word: "the" },
            { word: "police" },
            { word: "station" },
            { word: "in" },
            { word: "Aberdeen." },
          ],
          translation: "O policial liga para a delegacia de Aberdeen.",
        },
        // Sentence 2
        {
          segments: [
            { word: "“Alan" },
            { word: "Rook’s" },
            { word: "in" },
            { word: "Scotland,”" },
            { word: "he" },
            { word: "says." },
          ],
          translation: "“Alan Rook está em Escócia”, diz ele.",
        },
        // Sentence 3
        {
          segments: [
            { word: "“We" },
            { word: "think" },
            { word: "he’s" },
            { word: "camping" },
            { word: "near" },
            { word: "Aberdeen." },
            { word: "He’s" },
            { word: "got" },
            { word: "a" },
            { word: "short" },
            { word: "beard" },
            { word: "now.”" },
          ],
          translation: "“Achamos que ele está acampando perto de Aberdeen. Agora ele está com uma barba curta.”",
        },
        // Sentence 4
        {
          segments: [
            { word: "The" },
            { word: "next" },
            { word: "day" },
            { word: "the" },
            { word: "police" },
            { word: "in" },
            { word: "Aberdeen" },
            { word: "find" },
            { word: "Alan" },
            { word: "Rook" },
            { word: "in" },
            { word: "a" },
            { word: "tent" },
            { word: "in" },
            { word: "the" },
            { word: "mountains" },
            { word: "near" },
            { word: "Aberdeen." },
          ],
          translation: "No dia seguinte, a polícia de Aberdeen encontra Alan Rook numa barraca nas montanhas perto de Aberdeen.",
        },
        // Sentence 5
        {
          segments: [
            { word: "The" },
            { word: "money" },
            { word: "from" },
            { word: "the" },
            { word: "bank" },
            { word: "is" },
            { word: "in" },
            { word: "his" },
            { word: "rucksack." },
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
      prose: `The next morning Pam and Martin's story is in all the newspapers. There is Pam's photo of Alan Rook at the bus station. There is a picture of Martin and Pam, too. In the newspaper, it says: “Camera girl gets photo of Rook. Police in Aberdeen find bank money.”`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-14", [
        // Sentence 1
        {
          segments: [
            { word: "The" },
            { word: "next" },
            { word: "morning" },
            { word: "Pam" },
            { word: "and" },
            { word: "Martin’s" },
            { word: "story" },
            { word: "is" },
            { word: "in" },
            { word: "all" },
            { word: "the" },
            { word: "newspapers." },
          ],
          translation: "Na manhã seguinte, a história de Pam e Martin está em todos os jornais.",
        },
        // Sentence 2
        {
          segments: [
            { word: "There" },
            { word: "is" },
            { word: "Pam’s" },
            { word: "photo" },
            { word: "of" },
            { word: "Alan" },
            { word: "Rook" },
            { word: "at" },
            { word: "the" },
            { word: "bus" },
            { word: "station." },
          ],
          translation: "Há uma foto de Alan Rook, tirada por Pam na rodoviária.",
        },
        // Sentence 3
        {
          segments: [
            { word: "There" },
            { word: "is" },
            { word: "a" },
            { word: "picture" },
            { word: "of" },
            { word: "Martin" },
            { word: "and" },
            { word: "Pam," },
            { word: "too." },
          ],
          translation: "Há também uma foto de Martin e Pam.",
        },
        // Sentence 4
        {
          segments: [
            { word: "In" },
            { word: "the" },
            { word: "newspaper," },
            { word: "it" },
            { word: "says:" },
            { word: "“Camera" },
            { word: "girl" },
            { word: "gets" },
            { word: "photo" },
            { word: "of" },
            { word: "Rook." },
            { word: "Police" },
            { word: "in" },
            { word: "Aberdeen" },
            { word: "find" },
            { word: "bank" },
            { word: "money.”" },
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
      prose: `The people at the bank are very happy. They give Pam and Martin a thousand pounds. “My last photo's a good one after all,” laughs Pam. “Now I can buy a very good new camera.”`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-15", [
        // Sentence 1
        {
          segments: [
            { word: "The" },
            { word: "people" },
            { word: "at" },
            { word: "the" },
            { word: "bank" },
            { word: "are" },
            { word: "very" },
            { word: "happy." },
          ],
          translation: "O pessoal do banco está muito feliz.",
        },
        // Sentence 2
        {
          segments: [
            { word: "They" },
            { word: "give" },
            { word: "Pam" },
            { word: "and" },
            { word: "Martin" },
            { word: "a" },
            { word: "thousand" },
            { word: "pounds." },
          ],
          translation: "Eles dão mil libras para Pam e Martin.",
        },
        // Sentence 3
        {
          segments: [
            { word: "“My" },
            { word: "last" },
            { word: "photo’s" },
            { word: "a" },
            { word: "good" },
            { word: "one" },
            { word: "after" },
            { word: "all,”" },
            { word: "laughs" },
            { word: "Pam." },
          ],
          translation: "“No fim das contas, a minha última foto ficou boa”, ri Pam.",
        },
        // Sentence 4
        {
          segments: [
            { word: "“Now" },
            { word: "I" },
            { word: "can" },
            { word: "buy" },
            { word: "a" },
            { word: "very" },
            { word: "good" },
            { word: "new" },
            { word: "camera.”" },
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
