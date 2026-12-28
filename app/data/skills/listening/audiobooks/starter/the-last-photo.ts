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
            { text: "It is Saturday", start: 0 },
            { text: "afternoon.", start: 1.77 },
          ],
          translation: "É sábado à tarde.",
        },
        // Sentence 2
        {
          segments: [
            { text: "Martin and his", start: 0 },
            { text: "sister Pam are", start: 1.77 },
            { text: "in Cambridge for", start: 3.54 },
            { text: "the day.", start: 5.43 },
          ],
          translation: "Martin e sua irmã Pam estão passando o dia em Cambridge.",
        },
        // Sentence 3
        {
          segments: [
            { text: "They are looking", start: 0 },
            { text: "at the beautiful", start: 1.89 },
            { text: "old buildings of", start: 3.78 },
            { text: "this university city.", start: 5.67 },
          ],
          translation: "Eles estão olhando para os belos prédios antigos desta cidade universitária.",
        },
        // Sentence 4
        {
          segments: [
            { text: "Pam has a", start: 0 },
            { text: "camera with her.", start: 1.47 },
          ],
          translation: "Pam está com uma câmera.",
        },
        // Sentence 5
        {
          segments: [
            { text: "She likes taking", start: 0 },
            { text: "photos and sometimes", start: 1.89 },
            { text: "they are very", start: 4.02 },
            { text: "good.", start: 5.73 },
          ],
          translation: "Ela gosta de tirar fotos, e às vezes elas ficam muito boas.",
        },
        // Sentence 6
        {
          segments: [
            { text: "But sometimes they", start: 0 },
            { text: "are not very", start: 2.01 },
            { text: "good and Martin", start: 3.66 },
            { text: "laughs at them.", start: 5.49 },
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
            { text: "It is five", start: 0 },
            { text: "o’clock.", start: 1.53 },
          ],
          translation: "São cinco horas.",
        },
        // Sentence 2
        {
          segments: [
            { text: "Pam and Martin", start: 0 },
            { text: "are going home", start: 1.77 },
            { text: "now.", start: 3.54 },
          ],
          translation: "Pam e Martin estão indo para casa agora.",
        },
        // Sentence 3
        {
          segments: [
            { text: "They are tired", start: 0 },
            { text: "after their long", start: 1.77 },
            { text: "day.", start: 3.66 },
          ],
          translation: "Eles estão cansados depois de um longo dia.",
        },
        // Sentence 4
        {
          segments: [
            { text: "They are in", start: 0 },
            { text: "the garden near", start: 1.59 },
            { text: "the bus station.", start: 3.42 },
          ],
          translation: "Eles estão no jardim perto da rodoviária.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“Let’s have a", start: 0 },
            { text: "last photo of", start: 1.59 },
            { text: "you,” says Pam.", start: 3.3 },
          ],
          translation: "“Vamos tirar uma última foto sua”, diz Pam.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“Oh no, not", start: 0 },
            { text: "again,” says Martin.", start: 1.47 },
          ],
          translation: "“Ah, não, de novo não”, diz Martin.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“Come on,” says", start: 0 },
            { text: "Pam.", start: 1.65 },
          ],
          translation: "“Vamos”, diz Pam.",
        },
        // Sentence 8
        {
          segments: [
            { text: "“It’s the last", start: 0 },
            { text: "one. I want", start: 1.65 },
            { text: "to finish the", start: 3.18 },
            { text: "film in my", start: 4.89 },
            { text: "camera.”", start: 6.42 },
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
            { text: "“Oh, all right,”", start: 0 },
            { text: "says Martin.", start: 1.65 },
          ],
          translation: "“Ah, está bem”, diz Martin.",
        },
        // Sentence 2
        {
          segments: [
            { text: "He stands in", start: 0 },
            { text: "front of the", start: 1.65 },
            { text: "flowers.", start: 3.3 },
          ],
          translation: "Ele fica na frente das flores.",
        },
        // Sentence 3
        {
          segments: [
            { text: "“Look at me,”", start: 0 },
            { text: "says Pam and", start: 1.53 },
            { text: "takes a photo.", start: 3.18 },
          ],
          translation: "“Olha para mim”, diz Pam e tira uma foto.",
        },
        // Sentence 4
        {
          segments: [
            { text: "A man with", start: 0 },
            { text: "a big rucksack", start: 1.53 },
            { text: "on his back", start: 3.3 },
            { text: "walks between Pam", start: 4.89 },
            { text: "and Martin.", start: 6.84 },
          ],
          translation: "Um homem com uma mochila grande nas costas passa entre Pam e Martin.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“Oh no,” says", start: 0 },
            { text: "Pam.", start: 1.53 },
          ],
          translation: "“Ah, não”, diz Pam.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“Now I’ve got", start: 0 },
            { text: "a picture of", start: 1.59 },
            { text: "that man, not", start: 3.24 },
            { text: "of you, Martin.”", start: 4.89 },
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
            { text: "The man looks", start: 0 },
            { text: "at Pam.", start: 1.71 },
          ],
          translation: "O homem olha para Pam.",
        },
        // Sentence 2
        {
          segments: [
            { text: "He is angry.", start: 0 },
          ],
          translation: "Ele está com raiva.",
        },
        // Sentence 3
        {
          segments: [
            { text: "He goes across", start: 0 },
            { text: "the road without", start: 1.77 },
            { text: "a word.", start: 3.66 },
          ],
          translation: "Ele atravessa a rua sem dizer uma palavra.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“That man isn’t", start: 0 },
            { text: "very nice, is", start: 1.71 },
            { text: "he?” says Martin.", start: 3.36 },
          ],
          translation: "“Aquele homem não é muito simpático, né?”, diz Martin.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“No,” says Pam.", start: 0 },
          ],
          translation: "“Não”, diz Pam.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“And that was", start: 0 },
            { text: "the last picture", start: 1.65 },
            { text: "on the film,", start: 3.54 },
            { text: "too.”", start: 5.53 },
          ],
          translation: "“E essa também foi a última foto do filme.”",
        },
        // Sentence 7
        {
          segments: [
            { text: "The man with", start: 0 },
            { text: "the rucksack on", start: 1.65 },
            { text: "his back goes", start: 3.48 },
            { text: "into the bus", start: 5.19 },
            { text: "station.", start: 6.84 },
          ],
          translation: "O homem com a mochila nas costas entra na rodoviária.",
        },
        // Sentence 8
        {
          segments: [
            { text: "He’s got sunglasses", start: 0 },
            { text: "and a blue", start: 2.01 },
            { text: "hat.", start: 3.54 },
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
            { text: "“Come on,” says", start: 0 },
            { text: "Martin.", start: 1.65 },
          ],
          translation: "“Vamos”, diz Martin.",
        },
        // Sentence 2
        {
          segments: [
            { text: "“Let’s find our", start: 0 },
            { text: "bus.”", start: 1.71 },
          ],
          translation: "“Vamos procurar o nosso ônibus.”",
        },
        // Sentence 3
        {
          segments: [
            { text: "They go into", start: 0 },
            { text: "the bus station.", start: 1.65 },
          ],
          translation: "Eles entram na rodoviária.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“Look,” says Martin.", start: 0 },
          ],
          translation: "“Olha”, diz Martin.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“There’s that man", start: 0 },
            { text: "again. He’s getting", start: 1.83 },
            { text: "into that bus.", start: 3.78 },
            { text: "He’s going to", start: 5.84 },
            { text: "Aberdeen. That’s in", start: 7.49 },
            { text: "Scotland.”", start: 9.44 },
          ],
          translation: "“Lá está aquele homem de novo. Ele está entrando naquele ônibus. Ele vai para Aberdeen. Isso fica em Escócia.”",
        },
        // Sentence 6
        {
          segments: [
            { text: "“Good,” says Pam.", start: 0 },
          ],
          translation: "“Ótimo”, diz Pam.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“Far from here", start: 0 },
            { text: "and far from", start: 1.71 },
            { text: "me!”", start: 3.36 },
          ],
          translation: "“Longe daqui e longe de mim!”",
        },
        // Sentence 8
        {
          segments: [
            { text: "She is angry", start: 0 },
            { text: "with the man.", start: 1.65 },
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
            { text: "Three days later,", start: 0 },
            { text: "on Tuesday, Pam", start: 2.29 },
            { text: "has got her", start: 4.06 },
            { text: "photos from the", start: 5.65 },
            { text: "shop.", start: 7.48 },
          ],
          translation: "Três dias depois, na terça-feira, Pam pega as fotos na loja.",
        },
        // Sentence 2
        {
          segments: [
            { text: "“Look at these,”", start: 0 },
            { text: "she says to", start: 1.71 },
            { text: "Martin.", start: 3.3 },
          ],
          translation: "“Olha estas”, diz ela para Martin.",
        },
        // Sentence 3
        {
          segments: [
            { text: "“They’re the photos", start: 0 },
            { text: "of us in", start: 1.95 },
            { text: "Cambridge.”", start: 3.36 },
          ],
          translation: "“São as nossas fotos em Cambridge.”",
        },
        // Sentence 4
        {
          segments: [
            { text: "“Oh, these are", start: 0 },
            { text: "all very good,”", start: 1.65 },
            { text: "says Martin.", start: 3.36 },
          ],
          translation: "“Ah, estas ficaram todas muito boas”, diz Martin.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“But not this", start: 0 },
            { text: "last one,” says", start: 1.65 },
            { text: "Pam.", start: 3.36 },
          ],
          translation: "“Mas essa última não ficou”, diz Pam.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“Look, it’s that", start: 0 },
            { text: "man with the", start: 1.71 },
            { text: "rucksack.”", start: 3.36 },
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
            { text: "In the photo,", start: 0 },
            { text: "the man is", start: 2.05 },
            { text: "in front of", start: 3.58 },
            { text: "Martin.", start: 5.17 },
          ],
          translation: "Na foto, o homem está na frente de Martin.",
        },
        // Sentence 2
        {
          segments: [
            { text: "You can’t see", start: 0 },
            { text: "Martin behind the", start: 1.65 },
            { text: "man’s rucksack.", start: 3.6 },
          ],
          translation: "Não dá para ver Martin atrás da mochila do homem.",
        },
        // Sentence 3
        {
          segments: [
            { text: "“Wait a minute,”", start: 0 },
            { text: "says Martin.", start: 1.71 },
          ],
          translation: "“Espera um minuto”, diz Martin.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“I know that", start: 0 },
            { text: "face. It’s in", start: 1.59 },
            { text: "the newspaper. Have", start: 3.18 },
            { text: "you got it?”", start: 5.19 },
          ],
          translation: "“Eu conheço esse rosto. Está no jornal. Você está com ele?”",
        },
        // Sentence 5
        {
          segments: [
            { text: "“Today’s newspaper?” says", start: 0 },
            { text: "Pam.", start: 2.19 },
          ],
          translation: "“O jornal de hoje?”, diz Pam.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“Yes, it’s here.", start: 0 },
            { text: "Why?”", start: 2 },
          ],
          translation: "“Sim, está aqui. Por quê?”",
        },
        // Sentence 7
        {
          segments: [
            { text: "“Yes, here he", start: 0 },
            { text: "is. Look at", start: 1.59 },
            { text: "this picture,” says", start: 3.12 },
            { text: "Martin.", start: 5.07 },
          ],
          translation: "“Sim, aqui está ele. Olha esta foto”, diz Martin.",
        },
        // Sentence 8
        {
          segments: [
            { text: "Pam looks at", start: 0 },
            { text: "the photo in", start: 1.65 },
            { text: "the newspaper.", start: 3.3 },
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
            { text: "“Who’s that?” she", start: 0 },
            { text: "asks.", start: 1.71 },
          ],
          translation: "“Quem é esse?”, pergunta ela.",
        },
        // Sentence 2
        {
          segments: [
            { text: "“It says in", start: 0 },
            { text: "the paper his", start: 1.53 },
            { text: "name’s Alan Rook,”", start: 3.24 },
            { text: "says Martin.", start: 5.07 },
          ],
          translation: "“O jornal diz que o nome dele é Alan Rook”, diz Martin.",
        },
        // Sentence 3
        {
          segments: [
            { text: "“And he works", start: 0 },
            { text: "in a bank", start: 1.65 },
            { text: "in London. But", start: 3.12 },
            { text: "on Monday morning—yesterday", start: 4.83 },
            { text: "morning—no Alan Rook!", start: 7.32 },
            { text: "The people at", start: 9.74 },
            { text: "the bank don’t", start: 11.45 },
            { text: "know where he", start: 13.16 },
            { text: "is. And they", start: 14.87 },
            { text: "say he’s got", start: 16.46 },
            { text: "a hundred thousand", start: 18.05 },
            { text: "pounds with him.", start: 20.06 },
            { text: "The police are", start: 22.24 },
            { text: "looking for him,", start: 24.01 },
            { text: "too.”", start: 26.24 },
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
            { text: "“But is that", start: 0 },
            { text: "the man in", start: 1.59 },
            { text: "my photo?” asks", start: 3.12 },
            { text: "Pam.", start: 4.83 },
          ],
          translation: "“Mas é esse o homem da minha foto?”, pergunta Pam.",
        },
        // Sentence 2
        {
          segments: [
            { text: "“He hasn’t got", start: 0 },
            { text: "a beard and", start: 1.65 },
            { text: "he hasn’t any", start: 3.24 },
            { text: "hair.”", start: 4.89 },
          ],
          translation: "“Ele está sem barba e sem cabelo.”",
        },
        // Sentence 3
        {
          segments: [
            { text: "“Look at his", start: 0 },
            { text: "ears. Look at", start: 1.59 },
            { text: "his nose,” says", start: 3.24 },
            { text: "Martin.", start: 4.95 },
          ],
          translation: "“Olha as orelhas dele. Olha o nariz dele”, diz Martin.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“It’s him. I", start: 0 },
            { text: "know it is.”", start: 1.47 },
          ],
          translation: "“É ele. Eu sei que é.”",
        },
        // Sentence 5
        {
          segments: [
            { text: "Martin has an", start: 0 },
            { text: "idea.", start: 1.71 },
          ],
          translation: "Martin tem uma ideia.",
        },
        // Sentence 6
        {
          segments: [
            { text: "He takes a", start: 0 },
            { text: "pencil and starts", start: 1.53 },
            { text: "to draw on", start: 3.48 },
            { text: "the newspaper.", start: 5.01 },
          ],
          translation: "Ele pega um lápis e começa a desenhar no jornal.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“What are you", start: 0 },
            { text: "doing?” asks Pam.", start: 1.65 },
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
            { text: "“Look,” says Martin.", start: 0 },
          ],
          translation: "“Olha”, diz Martin.",
        },
        // Sentence 2
        {
          segments: [
            { text: "“I’m putting dark", start: 0 },
            { text: "glasses and a", start: 1.83 },
            { text: "two-day beard on", start: 3.54 },
            { text: "the man in", start: 5.37 },
            { text: "this photo. Now", start: 6.9 },
            { text: "I’m drawing a", start: 8.67 },
            { text: "hat on his", start: 10.32 },
            { text: "head. See? Now,", start: 11.85 },
            { text: "look at the", start: 13.9 },
            { text: "two pictures.”", start: 15.49 },
          ],
          translation: "“Estou colocando óculos escuros e uma barba de dois dias no homem desta foto. Agora estou desenhando um chapéu na cabeça dele. Viu? Agora, olha as duas fotos.”",
        },
        // Sentence 3
        {
          segments: [
            { text: "“You’re right,” says", start: 0 },
            { text: "Pam.", start: 1.89 },
          ],
          translation: "“Você tem razão”, diz Pam.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“It’s him. It’s", start: 0 },
            { text: "Alan Rook.”", start: 1.59 },
          ],
          translation: "“É ele. É Alan Rook.”",
        },
        // Sentence 5
        {
          segments: [
            { text: "“Come on,” says", start: 0 },
            { text: "Martin.", start: 1.65 },
          ],
          translation: "“Vamos”, diz Martin.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“Let’s take these", start: 0 },
            { text: "pictures to the", start: 1.83 },
            { text: "police.”", start: 3.66 },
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
            { text: "At the police", start: 0 },
            { text: "station, Pam and", start: 1.71 },
            { text: "Martin speak to", start: 3.54 },
            { text: "a policeman.", start: 5.37 },
          ],
          translation: "Na delegacia, Pam e Martin conversam com um policial.",
        },
        // Sentence 2
        {
          segments: [
            { text: "They put Pam’s", start: 0 },
            { text: "photo and the", start: 1.71 },
            { text: "newspaper on the", start: 3.42 },
            { text: "table and they", start: 5.31 },
            { text: "tell their story.", start: 7.08 },
          ],
          translation: "Eles colocam a foto de Pam e o jornal sobre a mesa e contam a história.",
        },
        // Sentence 3
        {
          segments: [
            { text: "“That’s Alan Rook,”", start: 0 },
            { text: "says the policeman.", start: 1.83 },
          ],
          translation: "“Esse é Alan Rook”, diz o policial.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“In Cambridge at", start: 0 },
            { text: "5 o’clock on", start: 1.83 },
            { text: "Saturday. The big", start: 3.72 },
            { text: "question is—where is", start: 5.61 },
            { text: "he now?”", start: 7.68 },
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
            { text: "“We think we", start: 0 },
            { text: "know. He’s in", start: 1.59 },
            { text: "Scotland, in Aberdeen,”", start: 3.18 },
            { text: "says Pam.", start: 5.31 },
          ],
          translation: "“Acho que sabemos. Ele está em Escócia, em Aberdeen”, diz Pam.",
        },
        // Sentence 2
        {
          segments: [
            { text: "“Or he’s near", start: 0 },
            { text: "there.”", start: 1.59 },
          ],
          translation: "“Ou perto de lá.”",
        },
        // Sentence 3
        {
          segments: [
            { text: "They tell the", start: 0 },
            { text: "policeman about the", start: 1.71 },
            { text: "man and the", start: 3.78 },
            { text: "bus to Aberdeen.", start: 5.37 },
          ],
          translation: "Eles contam ao policial sobre o homem e o ônibus para Aberdeen.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“He’s got a", start: 0 },
            { text: "rucksack and a", start: 1.47 },
            { text: "tent on his", start: 3.24 },
            { text: "back in the", start: 4.83 },
            { text: "photo,” says the", start: 6.42 },
            { text: "policeman.", start: 8.19 },
          ],
          translation: "“Na foto, ele está com uma mochila e uma barraca nas costas”, diz o policial.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“He isn’t living", start: 0 },
            { text: "in a hotel.", start: 1.77 },
            { text: "He’s camping. If", start: 3.65 },
            { text: "we’re lucky, he’s", start: 5.42 },
            { text: "still in Scotland.", start: 7.19 },
            { text: "I must make", start: 9.49 },
            { text: "a telephone call.”", start: 11.08 },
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
            { text: "The policeman telephones", start: 0 },
            { text: "the police station", start: 2.37 },
            { text: "in Aberdeen.", start: 4.38 },
          ],
          translation: "O policial liga para a delegacia de Aberdeen.",
        },
        // Sentence 2
        {
          segments: [
            { text: "“Alan Rook’s in", start: 0 },
            { text: "Scotland,” he says.", start: 1.71 },
          ],
          translation: "“Alan Rook está em Escócia”, diz ele.",
        },
        // Sentence 3
        {
          segments: [
            { text: "“We think he’s", start: 0 },
            { text: "camping near Aberdeen.", start: 1.65 },
            { text: "He’s got a", start: 4.19 },
            { text: "short beard now.”", start: 5.66 },
          ],
          translation: "“Achamos que ele está acampando perto de Aberdeen. Agora ele está com uma barba curta.”",
        },
        // Sentence 4
        {
          segments: [
            { text: "The next day", start: 0 },
            { text: "the police in", start: 1.65 },
            { text: "Aberdeen find Alan", start: 3.36 },
            { text: "Rook in a", start: 5.37 },
            { text: "tent in the", start: 6.84 },
            { text: "mountains near Aberdeen.", start: 8.43 },
          ],
          translation: "No dia seguinte, a polícia de Aberdeen encontra Alan Rook numa barraca nas montanhas perto de Aberdeen.",
        },
        // Sentence 5
        {
          segments: [
            { text: "The money from", start: 0 },
            { text: "the bank is", start: 1.77 },
            { text: "in his rucksack.", start: 3.36 },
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
            { text: "The next morning", start: 0 },
            { text: "Pam and Martin’s", start: 1.89 },
            { text: "story is in", start: 3.72 },
            { text: "all the newspapers.", start: 5.31 },
          ],
          translation: "Na manhã seguinte, a história de Pam e Martin está em todos os jornais.",
        },
        // Sentence 2
        {
          segments: [
            { text: "There is Pam’s", start: 0 },
            { text: "photo of Alan", start: 1.71 },
            { text: "Rook at the", start: 3.42 },
            { text: "bus station.", start: 5.01 },
          ],
          translation: "Há uma foto de Alan Rook, tirada por Pam na rodoviária.",
        },
        // Sentence 3
        {
          segments: [
            { text: "There is a", start: 0 },
            { text: "picture of Martin", start: 1.53 },
            { text: "and Pam, too.", start: 3.48 },
          ],
          translation: "Há também uma foto de Martin e Pam.",
        },
        // Sentence 4
        {
          segments: [
            { text: "In the newspaper,", start: 0 },
            { text: "it says: “Camera", start: 2.29 },
            { text: "girl gets photo", start: 4.06 },
            { text: "of Rook. Police", start: 5.89 },
            { text: "in Aberdeen find", start: 7.66 },
            { text: "bank money.”", start: 9.55 },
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
            { text: "The people at", start: 0 },
            { text: "the bank are", start: 1.71 },
            { text: "very happy.", start: 3.36 },
          ],
          translation: "O pessoal do banco está muito feliz.",
        },
        // Sentence 2
        {
          segments: [
            { text: "They give Pam", start: 0 },
            { text: "and Martin a", start: 1.71 },
            { text: "thousand pounds.", start: 3.36 },
          ],
          translation: "Eles dão mil libras para Pam e Martin.",
        },
        // Sentence 3
        {
          segments: [
            { text: "“My last photo’s", start: 0 },
            { text: "a good one", start: 1.77 },
            { text: "after all,” laughs", start: 3.3 },
            { text: "Pam.", start: 5.19 },
          ],
          translation: "“No fim das contas, a minha última foto ficou boa”, ri Pam.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“Now I can", start: 0 },
            { text: "buy a very", start: 1.47 },
            { text: "good new camera.”", start: 3 },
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
