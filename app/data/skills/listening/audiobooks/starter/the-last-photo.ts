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
      prose: "Pam and Martin visit Cambridge. Pam takes a photo, but a man walks in front of her. Later Martin sees a picture of a man in a newspaper. The police want this man. Is he the same man? And where is he now? Does Pam's photo have the answers?",
      localMedia: `${localBase}/cover.avif`,
      r2: `${imageBase}/cover.avif`,
      imageAlt: "Cover of The Last Photo.",
      mediaPosition: "left",
    },
    {
      id: "page-1",
      sentences: sentenceTracks("page-1", [
        [
          { text: "It is Saturday", start: 0 },
          { text: "afternoon.", start: 1.77 },
        ],
        [
          { text: "Martin and his", start: 0 },
          { text: "sister Pam are", start: 1.77 },
          { text: "in Cambridge for", start: 3.54 },
          { text: "the day.", start: 5.43 },
        ],
        [
          { text: "They are looking", start: 0 },
          { text: "at the beautiful", start: 1.89 },
          { text: "old buildings of", start: 3.78 },
          { text: "this university city.", start: 5.67 },
        ],
        [
          { text: "Pam has a", start: 0 },
          { text: "camera with her.", start: 1.47 },
        ],
        [
          { text: "She likes taking", start: 0 },
          { text: "photos and sometimes", start: 1.89 },
          { text: "they are very", start: 4.02 },
          { text: "good.", start: 5.73 },
        ],
        [
          { text: "But sometimes they", start: 0 },
          { text: "are not very", start: 2.01 },
          { text: "good and Martin", start: 3.66 },
          { text: "laughs at them.", start: 5.49 },
        ],
      ]),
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
      title: "Page 1",
      prose: `It is Saturday afternoon. Martin and his sister Pam are in Cambridge for the day. They are looking at the beautiful old buildings of this university city. Pam has a camera with her. She likes taking photos and sometimes they are very good. But sometimes they are not very good and Martin laughs at them.`,
      localMedia: `${localBase}/page-1.avif`,
      r2: `${imageBase}/page-1.avif`,
      imageAlt: "Pam and Martin visiting Cambridge.",
      mediaPosition: "left",
    },
    {
      id: "page-2",
      sentences: sentenceTracks("page-2", [
        [
          { text: "It is five", start: 0 },
          { text: "o’clock.", start: 1.53 },
        ],
        [
          { text: "Pam and Martin", start: 0 },
          { text: "are going home", start: 1.77 },
          { text: "now.", start: 3.54 },
        ],
        [
          { text: "They are tired", start: 0 },
          { text: "after their long", start: 1.77 },
          { text: "day.", start: 3.66 },
        ],
        [
          { text: "They are in", start: 0 },
          { text: "the garden near", start: 1.59 },
          { text: "the bus station.", start: 3.42 },
        ],
        [
          { text: "“Let’s have a", start: 0 },
          { text: "last photo of", start: 1.59 },
          { text: "you,” says Pam.", start: 3.3 },
        ],
        [
          { text: "“Oh no, not", start: 0 },
          { text: "again,” says Martin.", start: 1.47 },
        ],
        [
          { text: "“Come on,” says", start: 0 },
          { text: "Pam.", start: 1.65 },
        ],
        [
          { text: "“It’s the last", start: 0 },
          { text: "one. I want", start: 1.65 },
          { text: "to finish the", start: 3.18 },
          { text: "film in my", start: 4.89 },
          { text: "camera.”", start: 6.42 },
        ],
      ]),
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
      title: "Page 2",
      timestamp: "0:37",
      prose: `It is five o'clock. Pam and Martin are going home now. They are tired after their long day. They are in the garden near the bus station. “Let's have a last photo of you,” says Pam. “Oh no, not again,” says Martin. “Come on,” says Pam. “It's the last one. I want to finish the film in my camera.”`,
      localMedia: `${localBase}/page-2.avif`,
      r2: `${imageBase}/page-2.avif`,
      imageAlt: "Pam preparing to take one last photo of Martin.",
      mediaPosition: "left",
    },
    {
      id: "page-3",
      sentences: sentenceTracks("page-3", [
        [
          { text: "“Oh, all right,”", start: 0 },
          { text: "says Martin.", start: 1.65 },
        ],
        [
          { text: "He stands in", start: 0 },
          { text: "front of the", start: 1.65 },
          { text: "flowers.", start: 3.3 },
        ],
        [
          { text: "“Look at me,”", start: 0 },
          { text: "says Pam and", start: 1.53 },
          { text: "takes a photo.", start: 3.18 },
        ],
        [
          { text: "A man with", start: 0 },
          { text: "a big rucksack", start: 1.53 },
          { text: "on his back", start: 3.3 },
          { text: "walks between Pam", start: 4.89 },
          { text: "and Martin.", start: 6.84 },
        ],
        [
          { text: "“Oh no,” says", start: 0 },
          { text: "Pam.", start: 1.53 },
        ],
        [
          { text: "“Now I’ve got", start: 0 },
          { text: "a picture of", start: 1.59 },
          { text: "that man, not", start: 3.24 },
          { text: "of you, Martin.”", start: 4.89 },
        ],
      ]),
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
      title: "Page 3",
      timestamp: "1:15",
      prose: `“Oh, all right,” says Martin. He stands in front of the flowers. “Look at me,” says Pam and takes a photo. A man with a big rucksack on his back walks between Pam and Martin. “Oh no,” says Pam. “Now I've got a picture of that man, not of you, Martin.”`,
      localMedia: `${localBase}/page-3.avif`,
      r2: `${imageBase}/page-3.avif`,
      imageAlt: "A man with a rucksack walking in front of Pam's camera.",
      mediaPosition: "left",
    },
    {
      id: "page-4",
      sentences: sentenceTracks("page-4", [
        [
          { text: "The man looks", start: 0 },
          { text: "at Pam.", start: 1.71 },
        ],
        [
          { text: "He is angry.", start: 0 },
        ],
        [
          { text: "He goes across", start: 0 },
          { text: "the road without", start: 1.77 },
          { text: "a word.", start: 3.66 },
        ],
        [
          { text: "“That man isn’t", start: 0 },
          { text: "very nice, is", start: 1.71 },
          { text: "he?” says Martin.", start: 3.36 },
        ],
        [
          { text: "“No,” says Pam.", start: 0 },
        ],
        [
          { text: "“And that was", start: 0 },
          { text: "the last picture", start: 1.65 },
          { text: "on the film,", start: 3.54 },
          { text: "too.”", start: 5.53 },
        ],
        [
          { text: "The man with", start: 0 },
          { text: "the rucksack on", start: 1.65 },
          { text: "his back goes", start: 3.48 },
          { text: "into the bus", start: 5.19 },
          { text: "station.", start: 6.84 },
        ],
        [
          { text: "He’s got sunglasses", start: 0 },
          { text: "and a blue", start: 2.01 },
          { text: "hat.", start: 3.54 },
        ],
      ]),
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
      title: "Page 4",
      timestamp: "1:53",
      prose: `The man looks at Pam. He is angry. He goes across the road without a word. “That man isn't very nice, is he?” says Martin. “No,” says Pam. “And that was the last picture on the film, too.” The man with the rucksack on his back goes into the bus station. He's got sunglasses and a blue hat.`,
      localMedia: `${localBase}/page-4.avif`,
      r2: `${imageBase}/page-4.avif`,
      imageAlt: "The angry man walking toward the bus station.",
      mediaPosition: "left",
    },
    {
      id: "page-5",
      sentences: sentenceTracks("page-5", [
        [
          { text: "“Come on,” says", start: 0 },
          { text: "Martin.", start: 1.65 },
        ],
        [
          { text: "“Let’s find our", start: 0 },
          { text: "bus.”", start: 1.71 },
        ],
        [
          { text: "They go into", start: 0 },
          { text: "the bus station.", start: 1.65 },
        ],
        [
          { text: "“Look,” says Martin.", start: 0 },
        ],
        [
          { text: "“There’s that man", start: 0 },
          { text: "again. He’s getting", start: 1.83 },
          { text: "into that bus.", start: 3.78 },
          { text: "He’s going to", start: 5.84 },
          { text: "Aberdeen. That’s in", start: 7.49 },
          { text: "Scotland.”", start: 9.44 },
        ],
        [
          { text: "“Good,” says Pam.", start: 0 },
        ],
        [
          { text: "“Far from here", start: 0 },
          { text: "and far from", start: 1.71 },
          { text: "me!”", start: 3.36 },
        ],
        [
          { text: "She is angry", start: 0 },
          { text: "with the man.", start: 1.65 },
        ],
      ]),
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
      title: "Page 5",
      timestamp: "2:30",
      prose: `“Come on,” says Martin. “Let's find our bus.” They go into the bus station. “Look,” says Martin. “There's that man again. He's getting into that bus. He's going to Aberdeen. That's in Scotland.” “Good,” says Pam. “Far from here and far from me!” She is angry with the man.`,
      localMedia: `${localBase}/page-5.avif`,
      r2: `${imageBase}/page-5.avif`,
      imageAlt: "The man getting onto a bus to Aberdeen.",
      mediaPosition: "left",
    },
    {
      id: "page-6",
      sentences: sentenceTracks("page-6", [
        [
          { text: "Three days later,", start: 0 },
          { text: "on Tuesday, Pam", start: 2.29 },
          { text: "has got her", start: 4.06 },
          { text: "photos from the", start: 5.65 },
          { text: "shop.", start: 7.48 },
        ],
        [
          { text: "“Look at these,”", start: 0 },
          { text: "she says to", start: 1.71 },
          { text: "Martin.", start: 3.3 },
        ],
        [
          { text: "“They’re the photos", start: 0 },
          { text: "of us in", start: 1.95 },
          { text: "Cambridge.”", start: 3.36 },
        ],
        [
          { text: "“Oh, these are", start: 0 },
          { text: "all very good,”", start: 1.65 },
          { text: "says Martin.", start: 3.36 },
        ],
        [
          { text: "“But not this", start: 0 },
          { text: "last one,” says", start: 1.65 },
          { text: "Pam.", start: 3.36 },
        ],
        [
          { text: "“Look, it’s that", start: 0 },
          { text: "man with the", start: 1.71 },
          { text: "rucksack.”", start: 3.36 },
        ],
      ]),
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
      title: "Page 6",
      timestamp: "3:12",
      prose: `Three days later, on Tuesday, Pam has got her photos from the shop. “Look at these,” she says to Martin. “They're the photos of us in Cambridge.” “Oh, these are all very good,” says Martin. “But not this last one,” says Pam. “Look, it's that man with the rucksack.”`,
      localMedia: `${localBase}/page-6.avif`,
      r2: `${imageBase}/page-6.avif`,
      imageAlt: "Pam and Martin looking at the developed photos.",
      mediaPosition: "left",
    },
    {
      id: "page-7",
      sentences: sentenceTracks("page-7", [
        [
          { text: "In the photo,", start: 0 },
          { text: "the man is", start: 2.05 },
          { text: "in front of", start: 3.58 },
          { text: "Martin.", start: 5.17 },
        ],
        [
          { text: "You can’t see", start: 0 },
          { text: "Martin behind the", start: 1.65 },
          { text: "man’s rucksack.", start: 3.6 },
        ],
        [
          { text: "“Wait a minute,”", start: 0 },
          { text: "says Martin.", start: 1.71 },
        ],
        [
          { text: "“I know that", start: 0 },
          { text: "face. It’s in", start: 1.59 },
          { text: "the newspaper. Have", start: 3.18 },
          { text: "you got it?”", start: 5.19 },
        ],
        [
          { text: "“Today’s newspaper?” says", start: 0 },
          { text: "Pam.", start: 2.19 },
        ],
        [
          { text: "“Yes, it’s here.", start: 0 },
          { text: "Why?”", start: 2 },
        ],
        [
          { text: "“Yes, here he", start: 0 },
          { text: "is. Look at", start: 1.59 },
          { text: "this picture,” says", start: 3.12 },
          { text: "Martin.", start: 5.07 },
        ],
        [
          { text: "Pam looks at", start: 0 },
          { text: "the photo in", start: 1.65 },
          { text: "the newspaper.", start: 3.3 },
        ],
      ]),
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
      title: "Page 7",
      timestamp: "3:43",
      prose: `In the photo, the man is in front of Martin. You can't see Martin behind the man's rucksack. “Wait a minute,” says Martin. “I know that face. It's in the newspaper. Have you got it?” “Today's newspaper?” says Pam. “Yes, it's here. Why?” “Yes, here he is. Look at this picture,” says Martin. Pam looks at the photo in the newspaper.`,
      localMedia: `${localBase}/page-7.avif`,
      r2: `${imageBase}/page-7.avif`,
      imageAlt: "Martin recognizing the man in a newspaper photograph.",
      mediaPosition: "left",
    },
    {
      id: "page-8",
      sentences: sentenceTracks("page-8", [
        [
          { text: "“Who’s that?” she", start: 0 },
          { text: "asks.", start: 1.71 },
        ],
        [
          { text: "“It says in", start: 0 },
          { text: "the paper his", start: 1.53 },
          { text: "name’s Alan Rook,”", start: 3.24 },
          { text: "says Martin.", start: 5.07 },
        ],
        [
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
      ]),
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
      title: "Page 8",
      timestamp: "4:27",
      prose: `“Who's that?” she asks. “It says in the paper his name's Alan Rook,” says Martin. “And he works in a bank in London. But on Monday morning—yesterday morning—no Alan Rook! The people at the bank don't know where he is. And they say he's got a hundred thousand pounds with him. The police are looking for him, too.”`,
      localMedia: `${localBase}/page-8.avif`,
      r2: `${imageBase}/page-8.avif`,
      imageAlt: "Pam and Martin reading about Alan Rook in the newspaper.",
      mediaPosition: "left",
    },
    {
      id: "page-9",
      sentences: sentenceTracks("page-9", [
        [
          { text: "“But is that", start: 0 },
          { text: "the man in", start: 1.59 },
          { text: "my photo?” asks", start: 3.12 },
          { text: "Pam.", start: 4.83 },
        ],
        [
          { text: "“He hasn’t got", start: 0 },
          { text: "a beard and", start: 1.65 },
          { text: "he hasn’t any", start: 3.24 },
          { text: "hair.”", start: 4.89 },
        ],
        [
          { text: "“Look at his", start: 0 },
          { text: "ears. Look at", start: 1.59 },
          { text: "his nose,” says", start: 3.24 },
          { text: "Martin.", start: 4.95 },
        ],
        [
          { text: "“It’s him. I", start: 0 },
          { text: "know it is.”", start: 1.47 },
        ],
        [
          { text: "Martin has an", start: 0 },
          { text: "idea.", start: 1.71 },
        ],
        [
          { text: "He takes a", start: 0 },
          { text: "pencil and starts", start: 1.53 },
          { text: "to draw on", start: 3.48 },
          { text: "the newspaper.", start: 5.01 },
        ],
        [
          { text: "“What are you", start: 0 },
          { text: "doing?” asks Pam.", start: 1.65 },
        ],
      ]),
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
      title: "Page 9",
      timestamp: "5:05",
      prose: `“But is that the man in my photo?” asks Pam. “He hasn't got a beard and he hasn't any hair.” “Look at his ears. Look at his nose,” says Martin. “It's him. I know it is.” Martin has an idea. He takes a pencil and starts to draw on the newspaper. “What are you doing?” asks Pam.`,
      localMedia: `${localBase}/page-9.avif`,
      r2: `${imageBase}/page-9.avif`,
      imageAlt: "Martin comparing the man's face in the two pictures.",
      mediaPosition: "left",
    },
    {
      id: "page-10",
      sentences: sentenceTracks("page-10", [
        [
          { text: "“Look,” says Martin.", start: 0 },
        ],
        [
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
        [
          { text: "“You’re right,” says", start: 0 },
          { text: "Pam.", start: 1.89 },
        ],
        [
          { text: "“It’s him. It’s", start: 0 },
          { text: "Alan Rook.”", start: 1.59 },
        ],
        [
          { text: "“Come on,” says", start: 0 },
          { text: "Martin.", start: 1.65 },
        ],
        [
          { text: "“Let’s take these", start: 0 },
          { text: "pictures to the", start: 1.83 },
          { text: "police.”", start: 3.66 },
        ],
      ]),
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
      title: "Page 10",
      timestamp: "5:43",
      prose: `“Look,” says Martin. “I'm putting dark glasses and a two-day beard on the man in this photo. Now I'm drawing a hat on his head. See? Now, look at the two pictures.” “You're right,” says Pam. “It's him. It's Alan Rook.” “Come on,” says Martin. “Let's take these pictures to the police.”`,
      localMedia: `${localBase}/page-10.avif`,
      r2: `${imageBase}/page-10.avif`,
      imageAlt: "Martin drawing Alan Rook's disguise on the newspaper photo.",
      mediaPosition: "left",
    },
    {
      id: "page-11",
      sentences: sentenceTracks("page-11", [
        [
          { text: "At the police", start: 0 },
          { text: "station, Pam and", start: 1.71 },
          { text: "Martin speak to", start: 3.54 },
          { text: "a policeman.", start: 5.37 },
        ],
        [
          { text: "They put Pam’s", start: 0 },
          { text: "photo and the", start: 1.71 },
          { text: "newspaper on the", start: 3.42 },
          { text: "table and they", start: 5.31 },
          { text: "tell their story.", start: 7.08 },
        ],
        [
          { text: "“That’s Alan Rook,”", start: 0 },
          { text: "says the policeman.", start: 1.83 },
        ],
        [
          { text: "“In Cambridge at", start: 0 },
          { text: "5 o’clock on", start: 1.83 },
          { text: "Saturday. The big", start: 3.72 },
          { text: "question is—where is", start: 5.61 },
          { text: "he now?”", start: 7.68 },
        ],
      ]),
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
      title: "Page 11",
      timestamp: "6:19",
      prose: `At the police station, Pam and Martin speak to a policeman. They put Pam's photo and the newspaper on the table and they tell their story. “That's Alan Rook,” says the policeman. “In Cambridge at 5 o'clock on Saturday. The big question is—where is he now?”`,
      localMedia: `${localBase}/page-11.avif`,
      r2: `${imageBase}/page-11.avif`,
      imageAlt: "Pam and Martin showing the photographs to a policeman.",
      mediaPosition: "left",
    },
    {
      id: "page-12",
      sentences: sentenceTracks("page-12", [
        [
          { text: "“We think we", start: 0 },
          { text: "know. He’s in", start: 1.59 },
          { text: "Scotland, in Aberdeen,”", start: 3.18 },
          { text: "says Pam.", start: 5.31 },
        ],
        [
          { text: "“Or he’s near", start: 0 },
          { text: "there.”", start: 1.59 },
        ],
        [
          { text: "They tell the", start: 0 },
          { text: "policeman about the", start: 1.71 },
          { text: "man and the", start: 3.78 },
          { text: "bus to Aberdeen.", start: 5.37 },
        ],
        [
          { text: "“He’s got a", start: 0 },
          { text: "rucksack and a", start: 1.47 },
          { text: "tent on his", start: 3.24 },
          { text: "back in the", start: 4.83 },
          { text: "photo,” says the", start: 6.42 },
          { text: "policeman.", start: 8.19 },
        ],
        [
          { text: "“He isn’t living", start: 0 },
          { text: "in a hotel.", start: 1.77 },
          { text: "He’s camping. If", start: 3.65 },
          { text: "we’re lucky, he’s", start: 5.42 },
          { text: "still in Scotland.", start: 7.19 },
          { text: "I must make", start: 9.49 },
          { text: "a telephone call.”", start: 11.08 },
        ],
      ]),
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
      title: "Page 12",
      timestamp: "6:47",
      prose: `“We think we know. He's in Scotland, in Aberdeen,” says Pam. “Or he's near there.” They tell the policeman about the man and the bus to Aberdeen. “He's got a rucksack and a tent on his back in the photo,” says the policeman. “He isn't living in a hotel. He's camping. If we're lucky, he's still in Scotland. I must make a telephone call.”`,
      localMedia: `${localBase}/page-12.avif`,
      r2: `${imageBase}/page-12.avif`,
      imageAlt: "The policeman learning that Alan Rook travelled to Aberdeen.",
      mediaPosition: "left",
    },
    {
      id: "page-13",
      sentences: sentenceTracks("page-13", [
        [
          { text: "The policeman telephones", start: 0 },
          { text: "the police station", start: 2.37 },
          { text: "in Aberdeen.", start: 4.38 },
        ],
        [
          { text: "“Alan Rook’s in", start: 0 },
          { text: "Scotland,” he says.", start: 1.71 },
        ],
        [
          { text: "“We think he’s", start: 0 },
          { text: "camping near Aberdeen.", start: 1.65 },
          { text: "He’s got a", start: 4.19 },
          { text: "short beard now.”", start: 5.66 },
        ],
        [
          { text: "The next day", start: 0 },
          { text: "the police in", start: 1.65 },
          { text: "Aberdeen find Alan", start: 3.36 },
          { text: "Rook in a", start: 5.37 },
          { text: "tent in the", start: 6.84 },
          { text: "mountains near Aberdeen.", start: 8.43 },
        ],
        [
          { text: "The money from", start: 0 },
          { text: "the bank is", start: 1.77 },
          { text: "in his rucksack.", start: 3.36 },
        ],
      ]),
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
      title: "Page 13",
      timestamp: "7:27",
      prose: `The policeman telephones the police station in Aberdeen. “Alan Rook's in Scotland,” he says. “We think he's camping near Aberdeen. He's got a short beard now.” The next day the police in Aberdeen find Alan Rook in a tent in the mountains near Aberdeen. The money from the bank is in his rucksack.`,
      localMedia: `${localBase}/page-13.avif`,
      r2: `${imageBase}/page-13.avif`,
      imageAlt: "Police finding Alan Rook in his tent near Aberdeen.",
      mediaPosition: "left",
    },
    {
      id: "page-14",
      sentences: sentenceTracks("page-14", [
        [
          { text: "The next morning", start: 0 },
          { text: "Pam and Martin’s", start: 1.89 },
          { text: "story is in", start: 3.72 },
          { text: "all the newspapers.", start: 5.31 },
        ],
        [
          { text: "There is Pam’s", start: 0 },
          { text: "photo of Alan", start: 1.71 },
          { text: "Rook at the", start: 3.42 },
          { text: "bus station.", start: 5.01 },
        ],
        [
          { text: "There is a", start: 0 },
          { text: "picture of Martin", start: 1.53 },
          { text: "and Pam, too.", start: 3.48 },
        ],
        [
          { text: "In the newspaper,", start: 0 },
          { text: "it says: “Camera", start: 2.29 },
          { text: "girl gets photo", start: 4.06 },
          { text: "of Rook. Police", start: 5.89 },
          { text: "in Aberdeen find", start: 7.66 },
          { text: "bank money.”", start: 9.55 },
        ],
      ]),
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
      title: "Page 14",
      timestamp: "8:00",
      prose: `The next morning Pam and Martin's story is in all the newspapers. There is Pam's photo of Alan Rook at the bus station. There is a picture of Martin and Pam, too. In the newspaper, it says: “Camera girl gets photo of Rook. Police in Aberdeen find bank money.”`,
      localMedia: `${localBase}/page-14.avif`,
      r2: `${imageBase}/page-14.avif`,
      imageAlt: "Pam and Martin reading their story in the newspaper.",
      mediaPosition: "left",
    },
    {
      id: "page-15",
      sentences: sentenceTracks("page-15", [
        [
          { text: "The people at", start: 0 },
          { text: "the bank are", start: 1.71 },
          { text: "very happy.", start: 3.36 },
        ],
        [
          { text: "They give Pam", start: 0 },
          { text: "and Martin a", start: 1.71 },
          { text: "thousand pounds.", start: 3.36 },
        ],
        [
          { text: "“My last photo’s", start: 0 },
          { text: "a good one", start: 1.77 },
          { text: "after all,” laughs", start: 3.3 },
          { text: "Pam.", start: 5.19 },
        ],
        [
          { text: "“Now I can", start: 0 },
          { text: "buy a very", start: 1.47 },
          { text: "good new camera.”", start: 3 },
        ],
      ]),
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
      title: "Page 15",
      timestamp: "8:28",
      prose: `The people at the bank are very happy. They give Pam and Martin a thousand pounds. “My last photo's a good one after all,” laughs Pam. “Now I can buy a very good new camera.”`,
      localMedia: `${localBase}/page-15.avif`,
      r2: `${imageBase}/page-15.avif`,
      imageAlt: "Pam and Martin receiving a reward from the bank.",
      mediaPosition: "left",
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
