import { createSentenceTracks } from "../sentence-tracks";
import type { AudiobookSection } from "./a-new-zealand-adventure";

const imageBase =
  "/media/images/skills/listening/audiobooks/starter/who-wants-to-be-a-star";
const localBase =
  "local-media/images/skills/listening/audiobooks/starter/who-wants-to-be-a-star";

const audioBase =
  "/media/audio/skills/listening/audiobooks/starter/who-wants-to-be-a-star";
const sentenceTracks = createSentenceTracks(audioBase);

export const whoWantsToBeAStar = {
  slug: "who-wants-to-be-a-star",
  title: "Who Wants to Be a Star?",
  audio: "",
  sections: [
    {
      id: "summary",
      title: "Summary",
      prose: "Tina Daniels is thirteen years old and a star. She sings beautifully, and everyone loves her. Her mother has big ideas about Hollywood, but Tina is not happy. One day she goes away on a train. Who does she meet? What does she see?",
      localMedia: `${localBase}/cover.avif`,
      r2: `${imageBase}/cover.avif`,
      imageAlt: "Cover of Who Wants to Be a Star?",
      mediaPosition: "left",
    },
    {
      id: "page-1",
      sentences: sentenceTracks("page-1", [
        [
          { text: "Tina Daniels is", start: 0 },
          { text: "thirteen years old", start: 1.83 },
          { text: "and she is", start: 3.84 },
          { text: "a star.", start: 5.37 },
        ],
        [
          { text: "She can sing", start: 0 },
          { text: "and dance.", start: 1.65 },
        ],
        [
          { text: "Everyone knows her.", start: 0 },
        ],
        [
          { text: "Everyone loves her.", start: 0 },
        ],
        [
          { text: "They call her", start: 0 },
          { text: "“Curls” because she", start: 1.71 },
          { text: "has beautiful curly", start: 3.66 },
          { text: "hair.", start: 5.73 },
        ],
        [
          { text: "They all want", start: 0 },
          { text: "her photo.", start: 1.71 },
        ],
        [
          { text: "She can have", start: 0 },
          { text: "anything she wants.", start: 1.65 },
        ],
        [
          { text: "But is she", start: 0 },
          { text: "happy?", start: 1.53 },
        ],
        [
          { text: "Does she want", start: 0 },
          { text: "to be a", start: 1.71 },
          { text: "star?", start: 3.06 },
        ],
      ]),
      questions: [
        {
          question: "Why do people call Tina “Curls”?",
          options: [
            { option: "They call her Curls because she can sing and dance." },
            {
              option:
                "They call her Curls because she has beautiful curly hair.",
              isCorrect: true,
            },
            { option: "They call her Curls because she is in a film." },
          ],
        },
        {
          question: "What does everyone want from Tina?",
          options: [
            { option: "They all want her photo.", isCorrect: true },
            { option: "They all want her money." },
            { option: "They all want her to leave the city." },
          ],
        },
      ],
      title: "Page 1",
      prose: `Tina Daniels is thirteen years old and she is a star. She can sing and dance. Everyone knows her. Everyone loves her. They call her “Curls” because she has beautiful curly hair. They all want her photo. She can have anything she wants. But is she happy? Does she want to be a star?`,
      localMedia: `${localBase}/page-1.avif`,
      r2: `${imageBase}/page-1.avif`,
      imageAlt: "Tina posing for photographers as the star Curls.",
      mediaPosition: "left",
    },
    {
      id: "page-2",
      sentences: sentenceTracks("page-2", [
        [
          { text: "“Tina, why are", start: 0 },
          { text: "you eating chocolates?”", start: 1.65 },
          { text: "her mother asks.", start: 3.84 },
        ],
        [
          { text: "“I like them.", start: 0 },
          { text: "They’re nice!” Tina", start: 1.94 },
          { text: "says.", start: 3.83 },
        ],
        [
          { text: "“You’re getting fat,", start: 0 },
          { text: "and a fat", start: 2.35 },
          { text: "girl doesn’t get", start: 3.82 },
          { text: "lots of money", start: 5.65 },
          { text: "in Hollywood,” Mrs.", start: 7.36 },
          { text: "Daniels says.", start: 9.6 },
        ],
        [
          { text: "“You want the", start: 0 },
          { text: "money—I don’t!” Tina", start: 1.65 },
          { text: "says.", start: 3.54 },
        ],
        [
          { text: "Tina is angry", start: 0 },
          { text: "with her mother", start: 1.71 },
          { text: "and Mrs. Daniels", start: 3.54 },
          { text: "is angry with", start: 5.37 },
          { text: "Tina.", start: 7.08 },
        ],
        [
          { text: "Tina leaves the", start: 0 },
          { text: "room and cries.", start: 1.83 },
        ],
      ]),
      questions: [
        {
          question: "Why does Mrs. Daniels tell Tina not to eat chocolates?",
          options: [
            {
              option:
                "She tells her not to eat chocolates because they are expensive.",
            },
            {
              option:
                "She tells her not to eat chocolates because they are bad for her teeth.",
            },
            {
              option:
                "She tells her not to eat chocolates because Tina is getting fat and will earn less money.",
              isCorrect: true,
            },
          ],
        },
        {
          question: "Why does Tina cry?",
          options: [
            {
              option: "She cries because she is angry with her mother.",
              isCorrect: true,
            },
            { option: "She cries because she cannot sing well." },
            { option: "She cries because she wants more chocolates." },
          ],
        },
      ],
      title: "Page 2",
      timestamp: "0:44",
      prose: `“Tina, why are you eating chocolates?” her mother asks. “I like them. They're nice!” Tina says. “You're getting fat, and a fat girl doesn't get lots of money in Hollywood,” Mrs. Daniels says. “You want the money—I don't!” Tina says. Tina is angry with her mother and Mrs. Daniels is angry with Tina. Tina leaves the room and cries.`,
      localMedia: `${localBase}/page-2.avif`,
      r2: `${imageBase}/page-2.avif`,
      imageAlt: "Tina arguing with her mother about eating chocolates.",
      mediaPosition: "left",
    },
    {
      id: "page-3",
      sentences: sentenceTracks("page-3", [
        [
          { text: "Tina is very", start: 0 },
          { text: "sad.", start: 1.65 },
        ],
        [
          { text: "She doesn’t want", start: 0 },
          { text: "to be a", start: 1.83 },
          { text: "star.", start: 3.18 },
        ],
        [
          { text: "She wants a", start: 0 },
          { text: "quiet life.", start: 1.59 },
        ],
        [
          { text: "One day she", start: 0 },
          { text: "has an idea.", start: 1.59 },
        ],
        [
          { text: "Her school friend", start: 0 },
          { text: "Mary has a", start: 1.95 },
          { text: "grandmother, Mrs. White.", start: 3.48 },
        ],
        [
          { text: "Old Mrs. White", start: 0 },
          { text: "lives in the", start: 1.71 },
          { text: "country, in Stonechurch.", start: 3.36 },
        ],
        [
          { text: "Tina has a", start: 0 },
          { text: "photo of Mary", start: 1.53 },
          { text: "in front of", start: 3.24 },
          { text: "Mrs. White’s house.", start: 4.83 },
        ],
        [
          { text: "It looks very", start: 0 },
          { text: "pretty—not like the", start: 1.71 },
          { text: "city!", start: 3.72 },
        ],
        [
          { text: "Tina decides to", start: 0 },
          { text: "go there.", start: 1.83 },
        ],
      ]),
      questions: [
        {
          question: "What kind of life does Tina want?",
          options: [
            { option: "She wants a busy life in Hollywood." },
            { option: "She wants a quiet life.", isCorrect: true },
            {
              option: "She wants a life with lots of photographers.",
            },
          ],
        },
        {
          question: "Where does she decide to go?",
          options: [
            {
              option: "She decides to go to Mrs. White’s house in Stonechurch.",
              isCorrect: true,
            },
            { option: "She decides to go to her school in the city." },
            { option: "She decides to go to a hotel in Hollywood." },
          ],
        },
      ],
      title: "Page 3",
      timestamp: "1:23",
      prose: `Tina is very sad. She doesn't want to be a star. She wants a quiet life. One day she has an idea. Her school friend Mary has a grandmother, Mrs. White. Old Mrs. White lives in the country, in Stonechurch. Tina has a photo of Mary in front of Mrs. White's house. It looks very pretty—not like the city! Tina decides to go there.`,
      localMedia: `${localBase}/page-3.avif`,
      r2: `${imageBase}/page-3.avif`,
      imageAlt: "Tina looking at a photograph of Mrs. White's country house.",
      mediaPosition: "left",
    },
    {
      id: "page-4",
      sentences: sentenceTracks("page-4", [
        [
          { text: "Tina is at", start: 0 },
          { text: "the city station.", start: 1.53 },
        ],
        [
          { text: "She is wearing", start: 0 },
          { text: "jeans and an", start: 1.77 },
          { text: "old jumper.", start: 3.42 },
        ],
        [
          { text: "People do not", start: 0 },
          { text: "know who she", start: 1.71 },
          { text: "is.", start: 3.36 },
        ],
        [
          { text: "“Where do you", start: 0 },
          { text: "want to go,", start: 1.65 },
          { text: "young girl?” the", start: 3.58 },
          { text: "man at the", start: 5.35 },
          { text: "ticket office asks", start: 6.88 },
          { text: "her.", start: 8.89 },
        ],
        [
          { text: "“Stonechurch, please. When’s", start: 0 },
          { text: "the next train?”", start: 2.37 },
          { text: "Tina asks.", start: 4.14 },
        ],
        [
          { text: "“The train leaves", start: 0 },
          { text: "at two o’clock", start: 1.89 },
          { text: "from platform three,”", start: 3.6 },
          { text: "the man says.", start: 5.67 },
        ],
        [
          { text: "Tina buys her", start: 0 },
          { text: "ticket.", start: 1.71 },
        ],
      ]),
      questions: [
        {
          question: "Why don’t people recognize Tina?",
          options: [
            {
              option:
                "They don’t recognize her because she is wearing a long coat.",
            },
            {
              option:
                "They don’t recognize her because she is wearing jeans and an old jumper.",
              isCorrect: true,
            },
            {
              option: "They don’t recognize her because she is with Mary.",
            },
          ],
        },
        {
          question: "When does her train leave?",
          options: [
            { option: "Her train leaves at one o’clock." },
            { option: "Her train leaves at three o’clock." },
            { option: "Her train leaves at two o’clock.", isCorrect: true },
          ],
        },
      ],
      title: "Page 4",
      timestamp: "2:06",
      prose: `Tina is at the city station. She is wearing jeans and an old jumper. People do not know who she is. “Where do you want to go, young girl?” the man at the ticket office asks her. “Stonechurch, please. When's the next train?” Tina asks. “The train leaves at two o'clock from platform three,” the man says. Tina buys her ticket.`,
      localMedia: `${localBase}/page-4.avif`,
      r2: `${imageBase}/page-4.avif`,
      imageAlt: "Tina buying a train ticket to Stonechurch.",
      mediaPosition: "left",
    },
    {
      id: "page-5",
      sentences: sentenceTracks("page-5", [
        [
          { text: "Tina arrives at", start: 0 },
          { text: "Stonechurch.", start: 1.83 },
        ],
        [
          { text: "She sees an", start: 0 },
          { text: "old house near", start: 1.59 },
          { text: "the river.", start: 3.36 },
        ],
        [
          { text: "It is the", start: 0 },
          { text: "house in the", start: 1.47 },
          { text: "photo!", start: 3.12 },
        ],
        [
          { text: "There are flowers", start: 0 },
          { text: "and trees in", start: 1.95 },
          { text: "the garden.", start: 3.6 },
        ],
        [
          { text: "“Mrs. White must", start: 0 },
          { text: "live here,” Tina", start: 1.77 },
          { text: "thinks.", start: 3.54 },
        ],
        [
          { text: "She goes to", start: 0 },
          { text: "the front door", start: 1.59 },
          { text: "and rings the", start: 3.36 },
          { text: "bell.", start: 5.07 },
        ],
        [
          { text: "An old lady", start: 0 },
          { text: "with white hair", start: 1.59 },
          { text: "and a kind", start: 3.42 },
          { text: "face opens the", start: 4.95 },
          { text: "door.", start: 6.72 },
        ],
        [
          { text: "A black cat", start: 0 },
          { text: "comes out, too.", start: 1.59 },
        ],
      ]),
      questions: [
        {
          question: "How does Tina recognize Mrs. White’s house?",
          options: [
            {
              option:
                "She recognizes it because she has seen it in a photo of Mary.",
              isCorrect: true,
            },
            {
              option: "She recognizes it because Mary has described it to her.",
            },
            {
              option:
                "She recognizes it because Mrs. White is waiting in the garden.",
            },
          ],
        },
        {
          question: "Who opens the door?",
          options: [
            { option: "Mary opens the door." },
            { option: "Mrs. White opens the door.", isCorrect: true },
            { option: "The postman opens the door." },
          ],
        },
      ],
      title: "Page 5",
      timestamp: "2:46",
      prose: `Tina arrives at Stonechurch. She sees an old house near the river. It is the house in the photo! There are flowers and trees in the garden. “Mrs. White must live here,” Tina thinks. She goes to the front door and rings the bell. An old lady with white hair and a kind face opens the door. A black cat comes out, too.`,
      localMedia: `${localBase}/page-5.avif`,
      r2: `${imageBase}/page-5.avif`,
      imageAlt: "Tina arriving at Mrs. White's house in Stonechurch.",
      mediaPosition: "left",
    },
    {
      id: "page-6",
      sentences: sentenceTracks("page-6", [
        [
          { text: "“Good afternoon. Who", start: 0 },
          { text: "are you?” the", start: 2.01 },
          { text: "old lady asks.", start: 3.6 },
        ],
        [
          { text: "“Oh, hello, Mrs.", start: 0 },
          { text: "White. My name", start: 2 },
          { text: "is Tina. I", start: 3.71 },
          { text: "am a school", start: 5.18 },
          { text: "friend of your", start: 6.77 },
          { text: "granddaughter, Mary.”", start: 8.54 },
        ],
        [
          { text: "“Mary’s school friend—how", start: 0 },
          { text: "nice to meet", start: 2.25 },
          { text: "you! What are", start: 3.9 },
          { text: "you doing in", start: 5.55 },
          { text: "Stonechurch, Tina?” Mrs.", start: 7.2 },
          { text: "White asks.", start: 9.68 },
        ],
        [
          { text: "Tina says she", start: 0 },
          { text: "hates city life.", start: 1.71 },
        ],
        [
          { text: "“Well,” says Mrs.", start: 0 },
          { text: "White, “come in", start: 2.06 },
          { text: "and have a", start: 3.77 },
          { text: "cup of tea,", start: 5.3 },
          { text: "my dear.”", start: 7.23 },
        ],
      ]),
      questions: [
        {
          question: "How does Tina know Mrs. White?",
          options: [
            {
              option: "She knows her because she lives next door to her.",
            },
            {
              option: "She knows her because Mrs. White teaches at her school.",
            },
            {
              option:
                "She knows her because she is a school friend of her granddaughter, Mary.",
              isCorrect: true,
            },
          ],
        },
        {
          question: "Why did Tina leave the city?",
          options: [
            {
              option: "She left the city because she hates city life.",
              isCorrect: true,
            },
            {
              option:
                "She left the city because she wants to find work in the country.",
            },
            {
              option: "She left the city because her mother sent her away.",
            },
          ],
        },
      ],
      title: "Page 6",
      timestamp: "3:23",
      prose: `“Good afternoon. Who are you?” the old lady asks. “Oh, hello, Mrs. White. My name is Tina. I am a school friend of your granddaughter, Mary.” “Mary's school friend—how nice to meet you! What are you doing in Stonechurch, Tina?” Mrs. White asks. Tina says she hates city life. “Well,” says Mrs. White, “come in and have a cup of tea, my dear.”`,
      localMedia: `${localBase}/page-6.avif`,
      r2: `${imageBase}/page-6.avif`,
      imageAlt: "Mrs. White welcoming Tina into her house.",
      mediaPosition: "left",
    },
    {
      id: "page-7",
      sentences: sentenceTracks("page-7", [
        [
          { text: "Tina and Mrs.", start: 0 },
          { text: "White drink tea", start: 2 },
          { text: "and talk.", start: 3.83 },
        ],
        [
          { text: "Mrs. White doesn’t", start: 0 },
          { text: "know Tina is", start: 1.89 },
          { text: "a star.", start: 3.54 },
        ],
        [
          { text: "She does not", start: 0 },
          { text: "have a television", start: 1.65 },
          { text: "or a radio.", start: 3.6 },
        ],
        [
          { text: "Tina is very", start: 0 },
          { text: "happy!", start: 1.65 },
        ],
        [
          { text: "Mrs. White says,", start: 0 },
          { text: "“Tina, you can", start: 2.17 },
          { text: "stay with me", start: 3.82 },
          { text: "for a week,", start: 5.47 },
          { text: "but first you", start: 7.4 },
          { text: "have to telephone", start: 9.11 },
          { text: "your mother.”", start: 11.06 },
        ],
        [
          { text: "Tina is angry", start: 0 },
          { text: "with her mother", start: 1.71 },
          { text: "and doesn’t telephone", start: 3.54 },
          { text: "her.", start: 5.67 },
        ],
        [
          { text: "“Mother says yes!”", start: 0 },
          { text: "she says to", start: 1.83 },
          { text: "Mrs. White later.", start: 3.42 },
        ],
        [
          { text: "Her face is", start: 0 },
          { text: "a little red.", start: 1.59 },
        ],
      ]),
      questions: [
        {
          question: "Why doesn’t Mrs. White recognize Tina?",
          options: [
            {
              option:
                "She doesn’t recognize her because she never reads newspapers.",
            },
            {
              option:
                "She doesn’t recognize her because she has no television or radio.",
              isCorrect: true,
            },
            {
              option:
                "She doesn’t recognize her because Tina is wearing a disguise.",
            },
          ],
        },
        {
          question: "What lie does Tina tell her?",
          options: [
            {
              option: "She says that her mother has agreed to let her stay.",
              isCorrect: true,
            },
            {
              option: "She says that her mother is waiting in Stonechurch.",
            },
            {
              option: "She says that her mother wants her to stay for a month.",
            },
          ],
        },
      ],
      title: "Page 7",
      timestamp: "4:05",
      prose: `Tina and Mrs. White drink tea and talk. Mrs. White doesn't know Tina is a star. She does not have a television or a radio. Tina is very happy! Mrs. White says, “Tina, you can stay with me for a week, but first you have to telephone your mother.” Tina is angry with her mother and doesn't telephone her. “Mother says yes!” she says to Mrs. White later. Her face is a little red.`,
      localMedia: `${localBase}/page-7.avif`,
      r2: `${imageBase}/page-7.avif`,
      imageAlt: "Tina and Mrs. White drinking tea together.",
      mediaPosition: "left",
    },
    {
      id: "page-8",
      sentences: sentenceTracks("page-8", [
        [
          { text: "Two days later,", start: 0 },
          { text: "Mrs. White is", start: 2.17 },
          { text: "taking Tina for", start: 3.82 },
          { text: "a walk.", start: 5.65 },
        ],
        [
          { text: "“Look at the", start: 0 },
          { text: "lambs!” Mrs. White", start: 1.59 },
          { text: "says.", start: 3.42 },
        ],
        [
          { text: "“Yes, I love", start: 0 },
          { text: "them. I want", start: 1.53 },
          { text: "to be a", start: 3.12 },
          { text: "lamb. They can", start: 4.47 },
          { text: "jump and run", start: 6.18 },
          { text: "and be happy.”", start: 7.83 },
        ],
        [
          { text: "“You can run", start: 0 },
          { text: "and jump and", start: 1.59 },
          { text: "be happy too,", start: 3.24 },
          { text: "Tina.”", start: 5.29 },
        ],
        [
          { text: "“No, I can’t.", start: 0 },
          { text: "I—” “Tina, you’re", start: 1.82 },
          { text: "young. Run!”", start: 3.47 },
        ],
      ]),
      questions: [
        {
          question: "Why does Tina want to be like a lamb?",
          options: [
            {
              option:
                "She wants to be like a lamb because lambs live in the city.",
            },
            {
              option:
                "She wants to be like a lamb because lambs are very quiet.",
            },
            {
              option:
                "She wants to be like a lamb because lambs can jump, run and be happy.",
              isCorrect: true,
            },
          ],
        },
        {
          question: "What does Mrs. White tell her to do?",
          options: [
            { option: "She tells her to rest in the garden." },
            { option: "She tells her to run.", isCorrect: true },
            { option: "She tells her to go back to the city." },
          ],
        },
      ],
      title: "Page 8",
      timestamp: "4:47",
      prose: `Two days later, Mrs. White is taking Tina for a walk. “Look at the lambs!” Mrs. White says. “Yes, I love them. I want to be a lamb. They can jump and run and be happy.” “You can run and jump and be happy too, Tina.” “No, I can't. I—” “Tina, you're young. Run!”`,
      localMedia: `${localBase}/page-8.avif`,
      r2: `${imageBase}/page-8.avif`,
      imageAlt: "Tina and Mrs. White watching lambs in the country.",
      mediaPosition: "left",
    },
    {
      id: "page-9",
      sentences: sentenceTracks("page-9", [
        [
          { text: "Tina is living", start: 0 },
          { text: "a very different", start: 1.77 },
          { text: "life in the", start: 3.66 },
          { text: "country.", start: 5.25 },
        ],
        [
          { text: "She sees new", start: 0 },
          { text: "things all the", start: 1.65 },
          { text: "time.", start: 3.42 },
        ],
        [
          { text: "Now it is", start: 0 },
          { text: "night, and Tina", start: 1.47 },
          { text: "and Mrs. White", start: 3.24 },
          { text: "are waiting.", start: 4.95 },
        ],
        [
          { text: "It is very", start: 0 },
          { text: "quiet.", start: 1.53 },
        ],
        [
          { text: "Every night some", start: 0 },
          { text: "hedgehogs come to", start: 1.89 },
          { text: "the garden.", start: 3.84 },
        ],
        [
          { text: "Mrs. White puts", start: 0 },
          { text: "out food for", start: 1.77 },
          { text: "them.", start: 3.42 },
        ],
        [
          { text: "“I love their", start: 0 },
          { text: "long brown noses,”", start: 1.65 },
          { text: "Mrs. White says.", start: 3.54 },
        ],
        [
          { text: "“So do I,”", start: 0 },
          { text: "says Tina.", start: 1.35 },
        ],
      ]),
      questions: [
        {
          question: "Which animals visit the garden at night?",
          options: [
            {
              option: "Some hedgehogs come to the garden at night.",
              isCorrect: true,
            },
            {
              option: "Some rabbits come to the garden at night.",
            },
            {
              option: "Some lambs come to the garden at night.",
            },
          ],
        },
        {
          question: "Why does Mrs. White put out food?",
          options: [
            {
              option: "She puts out food to feed the chickens.",
            },
            {
              option: "She puts out food to feed the hedgehogs.",
              isCorrect: true,
            },
            { option: "She puts out food to feed the fox." },
          ],
        },
      ],
      title: "Page 9",
      timestamp: "5:25",
      prose: `Tina is living a very different life in the country. She sees new things all the time. Now it is night, and Tina and Mrs. White are waiting. It is very quiet. Every night some hedgehogs come to the garden. Mrs. White puts out food for them. “I love their long brown noses,” Mrs. White says. “So do I,” says Tina.`,
      localMedia: `${localBase}/page-9.avif`,
      r2: `${imageBase}/page-9.avif`,
      imageAlt: "Tina and Mrs. White watching hedgehogs in the garden.",
      mediaPosition: "left",
    },
    {
      id: "page-10",
      sentences: sentenceTracks("page-10", [
        [
          { text: "“Oh, look!” says", start: 0 },
          { text: "Tina.", start: 1.65 },
        ],
        [
          { text: "A big brown", start: 0 },
          { text: "fox is running", start: 1.59 },
          { text: "across the garden.", start: 3.36 },
        ],
        [
          { text: "At first, Tina", start: 0 },
          { text: "is very happy", start: 1.71 },
          { text: "to see the", start: 3.42 },
          { text: "fox.", start: 4.95 },
        ],
        [
          { text: "There aren’t any", start: 0 },
          { text: "foxes in the", start: 1.83 },
          { text: "gardens in the", start: 3.48 },
          { text: "city!", start: 5.25 },
        ],
        [
          { text: "Then she sees", start: 0 },
          { text: "the fox has", start: 1.71 },
          { text: "something in its", start: 3.3 },
          { text: "mouth.", start: 5.19 },
        ],
        [
          { text: "The “something” is", start: 0 },
          { text: "Mrs. White’s chicken!", start: 1.89 },
        ],
        [
          { text: "Mrs. White is", start: 0 },
          { text: "very angry and", start: 1.65 },
          { text: "wants to kill", start: 3.42 },
          { text: "the fox!", start: 5.13 },
        ],
      ]),
      questions: [
        {
          question: "Why is Tina first happy to see the fox?",
          options: [
            { option: "She is happy because the fox is very small." },
            {
              option:
                "She is happy because there are no foxes in the gardens in the city.",
              isCorrect: true,
            },
            { option: "She is happy because Mrs. White likes foxes." },
          ],
        },
        {
          question: "What is the fox carrying?",
          options: [
            { option: "The fox is carrying a hedgehog in its mouth." },
            {
              option: "The fox is carrying Mrs. White’s cat in its mouth.",
            },
            {
              option: "The fox is carrying Mrs. White’s chicken in its mouth.",
              isCorrect: true,
            },
          ],
        },
      ],
      title: "Page 10",
      timestamp: "6:10",
      prose: `“Oh, look!” says Tina. A big brown fox is running across the garden. At first, Tina is very happy to see the fox. There aren't any foxes in the gardens in the city! Then she sees the fox has something in its mouth. The “something” is Mrs. White's chicken! Mrs. White is very angry and wants to kill the fox!`,
      localMedia: `${localBase}/page-10.avif`,
      r2: `${imageBase}/page-10.avif`,
      imageAlt: "A fox running away with one of Mrs. White's chickens.",
      mediaPosition: "left",
    },
    {
      id: "page-11",
      sentences: sentenceTracks("page-11", [
        [
          { text: "Mrs. White and", start: 0 },
          { text: "Tina look at", start: 1.71 },
          { text: "the fox’s work.", start: 3.36 },
        ],
        [
          { text: "The chickens are", start: 0 },
          { text: "making a terrible", start: 1.89 },
          { text: "noise.", start: 3.84 },
        ],
        [
          { text: "“We can’t have", start: 0 },
          { text: "eggs for breakfast", start: 1.65 },
          { text: "this morning, Tina,”", start: 3.66 },
          { text: "says Mrs. White.", start: 5.61 },
        ],
        [
          { text: "“Why not?” asks", start: 0 },
          { text: "Tina.", start: 1.65 },
        ],
        [
          { text: "“The chickens aren’t", start: 0 },
          { text: "very happy. When", start: 2.01 },
          { text: "they aren’t happy,", start: 3.84 },
          { text: "they can’t give", start: 6.13 },
          { text: "us eggs,” Mrs.", start: 7.9 },
          { text: "White explains.", start: 9.84 },
        ],
        [
          { text: "For breakfast, Tina", start: 0 },
          { text: "has toast and", start: 2.01 },
          { text: "fresh orange juice.", start: 3.72 },
        ],
      ]),
      questions: [
        {
          question: "Why can’t they have eggs for breakfast?",
          options: [
            {
              option:
                "They can’t have eggs because there are no eggs in the shop.",
            },
            {
              option: "They can’t have eggs because the fox took all the eggs.",
            },
            {
              option:
                "They can’t have eggs because the chickens are unhappy and cannot give them eggs.",
              isCorrect: true,
            },
          ],
        },
      ],
      title: "Page 11",
      timestamp: "6:45",
      prose: `Mrs. White and Tina look at the fox's work. The chickens are making a terrible noise. “We can't have eggs for breakfast this morning, Tina,” says Mrs. White. “Why not?” asks Tina. “The chickens aren't very happy. When they aren't happy, they can't give us eggs,” Mrs. White explains. For breakfast, Tina has toast and fresh orange juice.`,
      localMedia: `${localBase}/page-11.avif`,
      r2: `${imageBase}/page-11.avif`,
      imageAlt: "Mrs. White and Tina checking the frightened chickens.",
      mediaPosition: "left",
    },
    {
      id: "page-12",
      sentences: sentenceTracks("page-12", [
        [
          { text: "Three days later", start: 0 },
          { text: "Tina is with", start: 1.89 },
          { text: "Bella, the horse.", start: 3.54 },
        ],
        [
          { text: "She loves Bella", start: 0 },
          { text: "and gives her", start: 1.83 },
          { text: "some sugar.", start: 3.54 },
        ],
        [
          { text: "Today the postman", start: 0 },
          { text: "has a letter", start: 1.95 },
          { text: "for Mrs. White.", start: 3.6 },
        ],
        [
          { text: "When he sees", start: 0 },
          { text: "Tina, he says,", start: 1.65 },
          { text: "“I don’t believe", start: 3.7 },
          { text: "it—it’s Curls!”", start: 5.47 },
        ],
        [
          { text: "Then he says", start: 0 },
          { text: "to her, “Everyone’s", start: 1.65 },
          { text: "looking for you.", start: 3.54 },
          { text: "You’re in all", start: 5.72 },
          { text: "the newspapers!”", start: 7.37 },
        ],
        [
          { text: "He runs to", start: 0 },
          { text: "his red van", start: 1.53 },
          { text: "to find his", start: 3.12 },
          { text: "newspaper.", start: 4.71 },
        ],
      ]),
      questions: [
        {
          question: "Who recognizes Tina?",
          options: [
            { option: "The postman recognizes Tina.", isCorrect: true },
            {
              option: "The man at the ticket office recognizes Tina.",
            },
            { option: "Bella the horse recognizes Tina." },
          ],
        },
        {
          question: "How does he know everyone is looking for her?",
          options: [
            {
              option: "He knows because Mrs. White told him.",
            },
            {
              option:
                "He knows because he has read about her in the newspapers.",
              isCorrect: true,
            },
            {
              option: "He knows because he saw her on television.",
            },
          ],
        },
      ],
      title: "Page 12",
      timestamp: "7:24",
      prose: `Three days later Tina is with Bella, the horse. She loves Bella and gives her some sugar. Today the postman has a letter for Mrs. White. When he sees Tina, he says, “I don't believe it—it's Curls!” Then he says to her, “Everyone's looking for you. You're in all the newspapers!” He runs to his red van to find his newspaper.`,
      localMedia: `${localBase}/page-12.avif`,
      r2: `${imageBase}/page-12.avif`,
      imageAlt: "The postman recognizing Tina beside Bella the horse.",
      mediaPosition: "left",
    },
    {
      id: "page-13",
      sentences: sentenceTracks("page-13", [
        [
          { text: "Mrs. White reads", start: 0 },
          { text: "the postman’s newspaper.", start: 1.83 },
        ],
        [
          { text: "“Tina,” says Mrs.", start: 0 },
          { text: "White, “you’re the", start: 2.06 },
          { text: "‘Lost TV Star’,", start: 3.89 },
          { text: "aren’t you? I", start: 5.94 },
          { text: "don’t understand... Your", start: 7.53 },
          { text: "mother...”", start: 9.66 },
        ],
        [
          { text: "“Yes, I’m Curls,", start: 0 },
          { text: "but please don’t", start: 2.05 },
          { text: "send me home.", start: 3.88 },
          { text: "I’m happy here", start: 5.88 },
          { text: "with you.”", start: 7.59 },
        ],
        [
          { text: "“I’m coming with", start: 0 },
          { text: "you to see", start: 1.77 },
          { text: "your mother. I’ve", start: 3.3 },
          { text: "got a good", start: 5.13 },
          { text: "idea,” Mrs. White", start: 6.66 },
          { text: "says.", start: 8.43 },
        ],
      ]),
      questions: [
        {
          question: "What does Mrs. White learn from the newspaper?",
          options: [
            {
              option:
                "She learns that Tina’s mother is looking for a new house.",
            },
            {
              option: "She learns that Mary is at school in Guernsey.",
            },
            {
              option: "She learns that Tina is the lost TV star, Curls.",
              isCorrect: true,
            },
          ],
        },
        {
          question: "Does Tina want to go home?",
          options: [
            {
              option: "No, she wants to stay with Mrs. White.",
              isCorrect: true,
            },
            { option: "Yes, she wants to go home to her mother." },
            { option: "Yes, but only for a few days." },
          ],
        },
      ],
      title: "Page 13",
      timestamp: "8:06",
      prose: `Mrs. White reads the postman's newspaper. “Tina,” says Mrs. White, “you're the ‘Lost TV Star’, aren't you? I don't understand... Your mother...” “Yes, I'm Curls, but please don't send me home. I'm happy here with you.” “I'm coming with you to see your mother. I've got a good idea,” Mrs. White says.`,
      localMedia: `${localBase}/page-13.avif`,
      r2: `${imageBase}/page-13.avif`,
      imageAlt: "Mrs. White discovering Tina's identity in the newspaper.",
      mediaPosition: "left",
    },
    {
      id: "page-14",
      sentences: sentenceTracks("page-14", [
        [
          { text: "Tina’s mother is", start: 0 },
          { text: "very happy to", start: 1.83 },
          { text: "see Tina again.", start: 3.54 },
        ],
        [
          { text: "Mrs. White explains", start: 0 },
          { text: "her idea: Tina", start: 2.01 },
          { text: "can go to", start: 3.72 },
          { text: "her friend’s school", start: 5.19 },
          { text: "on the island", start: 7.2 },
          { text: "of Guernsey, between", start: 8.91 },
          { text: "England and France.", start: 10.98 },
        ],
        [
          { text: "Tina can have", start: 0 },
          { text: "friends there who", start: 1.71 },
          { text: "do not know", start: 3.66 },
          { text: "she is Curls.", start: 5.25 },
        ],
        [
          { text: "“What? I want", start: 0 },
          { text: "Tina to be", start: 1.59 },
          { text: "a star!” Mrs.", start: 3.12 },
          { text: "Daniels says.", start: 5 },
        ],
        [
          { text: "“She wants to", start: 0 },
          { text: "be happy,” Mrs.", start: 1.65 },
          { text: "White says quietly.", start: 3.65 },
        ],
      ]),
      questions: [
        {
          question: "Where does Mrs. White suggest Tina should study?",
          options: [
            {
              option:
                "She suggests that Tina should study at a school in Hollywood.",
            },
            {
              option:
                "She suggests that Tina should study at her friend’s school on Guernsey.",
              isCorrect: true,
            },
            {
              option:
                "She suggests that Tina should study at Mary’s school in the city.",
            },
          ],
        },
        {
          question: "What does Mrs. White say Tina really wants?",
          options: [
            {
              option: "She says that Tina really wants to be a star.",
            },
            {
              option: "She says that Tina really wants to be rich.",
            },
            {
              option: "She says that Tina really wants to be happy.",
              isCorrect: true,
            },
          ],
        },
      ],
      title: "Page 14",
      timestamp: "8:48",
      prose: `Tina's mother is very happy to see Tina again. Mrs. White explains her idea: Tina can go to her friend's school on the island of Guernsey, between England and France. Tina can have friends there who do not know she is Curls. “What? I want Tina to be a star!” Mrs. Daniels says. “She wants to be happy,” Mrs. White says quietly.`,
      localMedia: `${localBase}/page-14.avif`,
      r2: `${imageBase}/page-14.avif`,
      imageAlt: "Mrs. White explaining her plan to Tina's mother.",
      mediaPosition: "left",
    },
    {
      id: "page-15",
      sentences: sentenceTracks("page-15", [
        [
          { text: "Tina is at", start: 0 },
          { text: "school in Guernsey.", start: 1.53 },
        ],
        [
          { text: "She has new", start: 0 },
          { text: "friends and new", start: 1.59 },
          { text: "interests.", start: 3.42 },
        ],
        [
          { text: "One day, Tina’s", start: 0 },
          { text: "friend is reading", start: 1.71 },
          { text: "a magazine.", start: 3.66 },
        ],
        [
          { text: "It’s about film", start: 0 },
          { text: "and television stars.", start: 1.77 },
        ],
        [
          { text: "There are lots", start: 0 },
          { text: "of beautiful photos", start: 1.77 },
          { text: "of beautiful people.", start: 3.84 },
        ],
        [
          { text: "Everyone looks very", start: 0 },
          { text: "happy.", start: 2.07 },
        ],
        [
          { text: "“What a wonderful", start: 0 },
          { text: "life!” the friend", start: 1.89 },
          { text: "says.", start: 3.72 },
        ],
        [
          { text: "Tina smiles to", start: 0 },
          { text: "herself.", start: 1.77 },
        ],
        [
          { text: "“Who wants to", start: 0 },
          { text: "be a star?”", start: 1.65 },
          { text: "she says.", start: 3.12 },
        ],
        [
          { text: "“I don’t.”", start: 0 },
        ],
      ]),
      questions: [
        {
          question: "What is Tina’s new life like?",
          options: [
            {
              option:
                "She has new friends and new interests at school in Guernsey.",
              isCorrect: true,
            },
            {
              option: "She has no friends at school in Guernsey.",
            },
            { option: "She has a new job in Hollywood." },
          ],
        },
        {
          question: "Does she still want to be a star?",
          options: [
            { option: "Yes, she still wants to be a star." },
            {
              option: "No, she does not want to be a star.",
              isCorrect: true,
            },
            { option: "Yes, but only when she sings." },
          ],
        },
      ],
      title: "Page 15",
      timestamp: "9:26",
      prose: `Tina is at school in Guernsey. She has new friends and new interests. One day, Tina's friend is reading a magazine. It's about film and television stars. There are lots of beautiful photos of beautiful people. Everyone looks very happy. “What a wonderful life!” the friend says. Tina smiles to herself. “Who wants to be a star?” she says. “I don't.”`,
      localMedia: `${localBase}/page-15.avif`,
      r2: `${imageBase}/page-15.avif`,
      imageAlt: "Tina enjoying school life with her new friends in Guernsey.",
      mediaPosition: "left",
    },
    {
      id: "retell-the-story",
      title: "Retell the Story",
      retell: {
        cards: [
          {
            img: `${imageBase}/page-1.avif`,
            alt: "Tina posing for photographers as the star Curls.",
            summary: "Tina is a young star and everyone calls her Curls.",
          },
          {
            img: `${imageBase}/page-2.avif`,
            alt: "Tina arguing with her mother about eating chocolates.",
            summary: "Tina’s mother says she is getting fat, so Tina cries.",
          },
          {
            img: `${imageBase}/page-3.avif`,
            alt: "Tina looking at a photograph of Mrs. White's country house.",
            summary: "Tina decides to go to Mrs. White’s house in the country.",
          },
          {
            img: `${imageBase}/page-4.avif`,
            alt: "Tina buying a train ticket to Stonechurch.",
            summary: "Tina buys a train ticket and goes to Stonechurch.",
          },
          {
            img: `${imageBase}/page-5.avif`,
            alt: "Tina arriving at Mrs. White's house in Stonechurch.",
            summary: "Tina finds the house and an old lady opens the door.",
          },
          {
            img: `${imageBase}/page-6.avif`,
            alt: "Mrs. White welcoming Tina into her house.",
            summary:
              "Tina says she is Mary’s school friend, and Mrs. White invites her in.",
          },
          {
            img: `${imageBase}/page-7.avif`,
            alt: "Tina and Mrs. White drinking tea together.",
            summary:
              "Tina never telephones her mother and lies to Mrs. White about it.",
          },
          {
            img: `${imageBase}/page-8.avif`,
            alt: "Tina and Mrs. White watching lambs in the country.",
            summary: "They see the lambs, and Mrs. White tells Tina to run.",
          },
          {
            img: `${imageBase}/page-9.avif`,
            alt: "Tina and Mrs. White watching hedgehogs in the garden.",
            summary:
              "Some hedgehogs come every night, and Mrs. White puts out food for them.",
          },
          {
            img: `${imageBase}/page-10.avif`,
            alt: "A fox running away with one of Mrs. White's chickens.",
            summary:
              "A fox runs across the garden with Mrs. White’s chicken in its mouth.",
          },
          {
            img: `${imageBase}/page-11.avif`,
            alt: "Mrs. White and Tina checking the frightened chickens.",
            summary:
              "The chickens are unhappy, so the girls cannot have eggs for breakfast.",
          },
          {
            img: `${imageBase}/page-12.avif`,
            alt: "The postman recognizing Tina beside Bella the horse.",
            summary:
              "The postman sees Tina and knows that she is the famous Curls.",
          },
          {
            img: `${imageBase}/page-13.avif`,
            alt: "Mrs. White discovering Tina's identity in the newspaper.",
            summary:
              "Mrs. White reads the newspaper and learns that Tina is the lost star.",
          },
          {
            img: `${imageBase}/page-14.avif`,
            alt: "Mrs. White explaining her plan to Tina's mother.",
            summary:
              "Mrs. White suggests a school on Guernsey where nobody knows Tina.",
          },
          {
            img: `${imageBase}/page-15.avif`,
            alt: "Tina enjoying school life with her new friends in Guernsey.",
            summary:
              "Tina has new friends in Guernsey and does not want to be a star.",
          },
        ],
      },
    },
  ] satisfies AudiobookSection[],
};
