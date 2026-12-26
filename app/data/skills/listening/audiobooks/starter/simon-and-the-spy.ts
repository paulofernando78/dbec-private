import { createSentenceTracks } from "../sentence-tracks";
import type { AudiobookSection } from "./a-new-zealand-adventure";

const imageBase =
  "/media/images/skills/listening/audiobooks/starter/simon-and-the-spy";
const localBase =
  "local-media/images/skills/listening/audiobooks/starter/simon-and-the-spy";

const audioBase =
  "/media/audio/skills/listening/audiobooks/starter/simon-and-the-spy";
const sentenceTracks = createSentenceTracks(audioBase);

export const simonAndTheSpy = {
  slug: "simon-and-the-spy",
  title: "Simon and the Spy",
  audio: "",
  sections: [
    {
      id: "summary",
      title: "Summary",
      prose: "Simon Simple is going on a holiday and the police are looking for a spy. On the train, Simon meets a beautiful girl. He likes her and she likes him. But the spy is there too. Simon and the police can't see the spy. Can you?",
      localMedia: `${localBase}/cover.avif`,
      r2: `${imageBase}/cover.avif`,
      imageAlt: "Cover of Simon and the Spy.",
      mediaPosition: "left",
    },
    {
      id: "page-1",
      sentences: sentenceTracks("page-1", [
        [
          { text: "Simon Simple is", start: 0 },
          { text: "at the station.", start: 1.83 },
        ],
        [
          { text: "He is going", start: 0 },
          { text: "on a train.", start: 1.59 },
        ],
        [
          { text: "There are policemen", start: 0 },
          { text: "at the station.", start: 2.07 },
        ],
        [
          { text: "There are policemen", start: 0 },
          { text: "on the trains.", start: 2.07 },
        ],
        [
          { text: "They are all", start: 0 },
          { text: "working very hard.", start: 1.65 },
        ],
        [
          { text: "“Why are the", start: 0 },
          { text: "police here?” Simon", start: 1.59 },
          { text: "asks a man.", start: 3.54 },
        ],
        [
          { text: "“Look,” the man", start: 0 },
          { text: "says.", start: 1.65 },
        ],
        [
          { text: "Simon looks at", start: 0 },
          { text: "the man’s newspaper.", start: 1.77 },
        ],
        [
          { text: "“Do you know", start: 0 },
          { text: "this man?” he", start: 1.59 },
          { text: "reads.", start: 3.18 },
        ],
        [
          { text: "“He’s a spy!", start: 0 },
          { text: "Find him! Stop", start: 1.82 },
          { text: "him! Catch him!”", start: 3.53 },
        ],
      ]),
      questions: [
        {
          question: "Why are the police at the station?",
          options: [
            { option: "They are waiting for a train." },
            { option: "They are looking for a spy.", isCorrect: true },
            { option: "They are going on holiday." },
          ],
        },
        {
          question: "Who are they looking for?",
          options: [
            { option: "They are looking for Simon Simple." },
            { option: "They are looking for the train driver." },
            {
              option: "They are looking for the man in the newspaper.",
              isCorrect: true,
            },
          ],
        },
      ],
      title: "Page 1",
      prose: `Simon Simple is at the station. He is going on a train. There are policemen at the station. There are policemen on the trains. They are all working very hard. “Why are the police here?” Simon asks a man. “Look,” the man says. Simon looks at the man's newspaper. “Do you know this man?” he reads. “He's a spy! Find him! Stop him! Catch him!”`,
      localMedia: `${localBase}/page-1.avif`,
      r2: `${imageBase}/page-1.avif`,
      imageAlt: "Simon reading about the spy at the station.",
      mediaPosition: "left",
    },
    {
      id: "page-2",
      sentences: sentenceTracks("page-2", [
        [
          { text: "Simon looks at", start: 0 },
          { text: "the people in", start: 1.77 },
          { text: "the station.", start: 3.48 },
        ],
        [
          { text: "He can see", start: 0 },
          { text: "students in jeans,", start: 1.53 },
          { text: "and men in", start: 3.88 },
          { text: "suits.", start: 5.41 },
        ],
        [
          { text: "He can see", start: 0 },
          { text: "families and children.", start: 1.53 },
        ],
        [
          { text: "He can’t see", start: 0 },
          { text: "any spies.", start: 1.59 },
        ],
        [
          { text: "Simon’s train goes", start: 0 },
          { text: "at 11.00, and", start: 1.95 },
          { text: "it is 10.57", start: 4.74 },
          { text: "now.", start: 7.47 },
        ],
        [
          { text: "Simon runs to", start: 0 },
          { text: "the train.", start: 1.71 },
        ],
        [
          { text: "There is an", start: 0 },
          { text: "old woman with", start: 1.59 },
          { text: "an umbrella near", start: 3.36 },
          { text: "Simon.", start: 5.25 },
        ],
        [
          { text: "She is walking", start: 0 },
          { text: "very fast.", start: 1.77 },
        ],
        [
          { text: "Simon doesn’t see", start: 0 },
          { text: "her.", start: 1.89 },
        ],
        [
          { text: "He doesn’t see", start: 0 },
          { text: "her bag.", start: 1.71 },
        ],
      ]),
      questions: [
        {
          question: "Why does Simon run to the train?",
          options: [
            {
              option: "He runs because his train leaves in three minutes.",
              isCorrect: true,
            },
            { option: "He runs because the police are chasing him." },
            { option: "He runs because he is late for work." },
          ],
        },
        {
          question: "Who is near him?",
          options: [
            { option: "A young girl with a bag is near him." },
            {
              option: "An old woman with an umbrella is near him.",
              isCorrect: true,
            },
            { option: "A student in jeans is near him." },
          ],
        },
      ],
      title: "Page 2",
      timestamp: "0:48",
      prose: `Simon looks at the people in the station. He can see students in jeans, and men in suits. He can see families and children. He can't see any spies. Simon's train goes at 11.00, and it is 10.57 now. Simon runs to the train. There is an old woman with an umbrella near Simon. She is walking very fast. Simon doesn't see her. He doesn't see her bag.`,
      localMedia: `${localBase}/page-2.avif`,
      r2: `${imageBase}/page-2.avif`,
      imageAlt: "Simon hurrying through the busy station.",
      mediaPosition: "left",
    },
    {
      id: "page-3",
      sentences: sentenceTracks("page-3", [
        [
          { text: "The old woman’s", start: 0 },
          { text: "bag hits Simon’s", start: 1.77 },
          { text: "foot.", start: 3.6 },
        ],
        [
          { text: "Simon falls.", start: 0 },
        ],
        [
          { text: "His bag opens.", start: 0 },
        ],
        [
          { text: "His things fall", start: 0 },
          { text: "to the ground.", start: 1.83 },
        ],
        [
          { text: "The old woman’s", start: 0 },
          { text: "bag is open,", start: 1.77 },
          { text: "too.", start: 3.76 },
        ],
        [
          { text: "A letter falls", start: 0 },
          { text: "out.", start: 1.77 },
        ],
        [
          { text: "Simon puts his", start: 0 },
          { text: "things into his", start: 1.77 },
          { text: "bag.", start: 3.6 },
        ],
        [
          { text: "The old woman’s", start: 0 },
          { text: "letter is with", start: 1.77 },
          { text: "Simon’s things.", start: 3.54 },
        ],
        [
          { text: "Simon does not", start: 0 },
          { text: "see it.", start: 1.77 },
        ],
        [
          { text: "He puts the", start: 0 },
          { text: "old woman’s letter", start: 1.59 },
          { text: "in his bag.", start: 3.54 },
        ],
        [
          { text: "He closes his", start: 0 },
          { text: "bag and runs", start: 1.71 },
          { text: "to the train.", start: 3.36 },
        ],
      ]),
      questions: [
        {
          question: "Why does Simon fall?",
          options: [
            { option: "He falls because the train moves suddenly." },
            { option: "He falls because he is running too fast." },
            {
              option: "He falls because the old woman's bag hits his foot.",
              isCorrect: true,
            },
          ],
        },
        {
          question: "How does the old woman's letter get into his bag?",
          options: [
            { option: "The old woman gives it to him at the station." },
            {
              option:
                "It falls among his things, and he puts it in his bag without noticing.",
              isCorrect: true,
            },
            { option: "He finds it on the ground and reads it." },
          ],
        },
      ],
      title: "Page 3",
      timestamp: "1:32",
      prose: `The old woman's bag hits Simon's foot. Simon falls. His bag opens. His things fall to the ground. The old woman's bag is open, too. A letter falls out. Simon puts his things into his bag. The old woman's letter is with Simon's things. Simon does not see it. He puts the old woman's letter in his bag. He closes his bag and runs to the train.`,
      localMedia: `${localBase}/page-3.avif`,
      r2: `${imageBase}/page-3.avif`,
      imageAlt: "Simon and the old woman dropping their things at the station.",
      mediaPosition: "left",
    },
    {
      id: "page-4",
      sentences: sentenceTracks("page-4", [
        [
          { text: "Simon sits down", start: 0 },
          { text: "in the train.", start: 1.83 },
        ],
        [
          { text: "There is a", start: 0 },
          { text: "beautiful girl beside", start: 1.53 },
          { text: "him.", start: 3.72 },
        ],
        [
          { text: "“Hello,” Simon says.", start: 0 },
        ],
        [
          { text: "“Hello,” the girl", start: 0 },
          { text: "says.", start: 1.77 },
        ],
        [
          { text: "The old woman", start: 0 },
          { text: "is on the", start: 1.71 },
          { text: "train, too.", start: 3.18 },
        ],
        [
          { text: "She is looking", start: 0 },
          { text: "at Simon’s bag.", start: 1.77 },
        ],
        [
          { text: "She wants her", start: 0 },
          { text: "letter.", start: 1.71 },
        ],
        [
          { text: "There are policemen", start: 0 },
          { text: "on the train.", start: 2.07 },
        ],
        [
          { text: "They can’t find", start: 0 },
          { text: "the spy.", start: 1.77 },
        ],
        [
          { text: "The old woman", start: 0 },
          { text: "sees the policemen.", start: 1.71 },
        ],
        [
          { text: "She turns and", start: 0 },
          { text: "walks quickly down", start: 1.71 },
          { text: "the train.", start: 3.72 },
        ],
      ]),
      questions: [
        {
          question: "Who sits beside Simon?",
          options: [
            { option: "A beautiful girl sits beside him.", isCorrect: true },
            { option: "The old woman sits beside him." },
            { option: "A policeman sits beside him." },
          ],
        },
        {
          question: "Why does the old woman walk away?",
          options: [
            { option: "She walks away because she wants her letter." },
            { option: "She walks away because the train is stopping." },
            {
              option: "She walks away because she sees the policemen.",
              isCorrect: true,
            },
          ],
        },
      ],
      title: "Page 4",
      timestamp: "2:20",
      prose: `Simon sits down in the train. There is a beautiful girl beside him. “Hello,” Simon says. “Hello,” the girl says. The old woman is on the train, too. She is looking at Simon's bag. She wants her letter. There are policemen on the train. They can't find the spy. The old woman sees the policemen. She turns and walks quickly down the train.`,
      localMedia: `${localBase}/page-4.avif`,
      r2: `${imageBase}/page-4.avif`,
      imageAlt: "Simon meeting a girl while the old woman watches his bag.",
      mediaPosition: "left",
    },
    {
      id: "page-5",
      sentences: sentenceTracks("page-5", [
        [
          { text: "Simon likes the", start: 0 },
          { text: "girl.", start: 1.83 },
        ],
        [
          { text: "She likes him.", start: 0 },
        ],
        [
          { text: "“There’s a restaurant", start: 0 },
          { text: "on the train,”", start: 2.07 },
          { text: "Simon says.", start: 3.72 },
        ],
        [
          { text: "“Do you want", start: 0 },
          { text: "a cup of", start: 1.59 },
          { text: "coffee?”", start: 3 },
        ],
        [
          { text: "“Yes, please,” the", start: 0 },
          { text: "girl says.", start: 1.77 },
        ],
        [
          { text: "“OK, wait here,”", start: 0 },
          { text: "Simon says.", start: 1.65 },
        ],
        [
          { text: "Simon takes his", start: 0 },
          { text: "bag and goes", start: 1.83 },
          { text: "to the restaurant.", start: 3.48 },
        ],
        [
          { text: "The old woman", start: 0 },
          { text: "is waiting for", start: 1.71 },
          { text: "him.", start: 3.48 },
        ],
        [
          { text: "Simon doesn’t see", start: 0 },
          { text: "her.", start: 1.89 },
        ],
        [
          { text: "He doesn’t see", start: 0 },
          { text: "her foot.", start: 1.71 },
        ],
      ]),
      questions: [
        {
          question: "What does Simon go to buy?",
          options: [
            { option: "He goes to buy a sandwich." },
            { option: "He goes to buy a cup of coffee.", isCorrect: true },
            { option: "He goes to buy a newspaper." },
          ],
        },
        {
          question: "Who is waiting for him?",
          options: [
            { option: "The old woman is waiting for him.", isCorrect: true },
            { option: "The train driver is waiting for him." },
            { option: "A policeman is waiting for him." },
          ],
        },
      ],
      title: "Page 5",
      timestamp: "3:02",
      prose: `Simon likes the girl. She likes him. “There's a restaurant on the train,” Simon says. “Do you want a cup of coffee?” “Yes, please,” the girl says. “OK, wait here,” Simon says. Simon takes his bag and goes to the restaurant. The old woman is waiting for him. Simon doesn't see her. He doesn't see her foot.`,
      localMedia: `${localBase}/page-5.avif`,
      r2: `${imageBase}/page-5.avif`,
      imageAlt: "The disguised spy waiting to trip Simon on the train.",
      mediaPosition: "left",
    },
    {
      id: "page-6",
      sentences: sentenceTracks("page-6", [
        [
          { text: "The train is", start: 0 },
          { text: "going fast.", start: 1.65 },
        ],
        [
          { text: "Simon falls.", start: 0 },
        ],
        [
          { text: "The old woman", start: 0 },
          { text: "falls, too.", start: 1.71 },
        ],
        [
          { text: "She sits down", start: 0 },
          { text: "on the floor.", start: 1.71 },
        ],
        [
          { text: "“Oh, I’m sorry,”", start: 0 },
          { text: "Simon says.", start: 1.59 },
        ],
        [
          { text: "He helps the", start: 0 },
          { text: "old woman.", start: 1.65 },
        ],
        [
          { text: "Simon sees the", start: 0 },
          { text: "old woman’s shoes.", start: 1.77 },
        ],
        [
          { text: "He looks at", start: 0 },
          { text: "her shoes, and", start: 1.59 },
          { text: "he looks at", start: 3.3 },
          { text: "her face.", start: 4.89 },
        ],
        [
          { text: "“They’re not women’s", start: 0 },
          { text: "shoes,” Simon thinks.", start: 1.95 },
        ],
        [
          { text: "Simon buys the", start: 0 },
          { text: "coffee and goes", start: 1.77 },
          { text: "back to the", start: 3.6 },
          { text: "girl.", start: 5.19 },
        ],
      ]),
      questions: [
        {
          question: "What does Simon notice about the old woman's shoes?",
          options: [
            { option: "He notices that they are very clean." },
            { option: "He notices that they are old and dirty." },
            {
              option: "He notices that they are not women's shoes.",
              isCorrect: true,
            },
          ],
        },
      ],
      title: "Page 6",
      timestamp: "3:47",
      prose: `The train is going fast. Simon falls. The old woman falls, too. She sits down on the floor. “Oh, I'm sorry,” Simon says. He helps the old woman. Simon sees the old woman's shoes. He looks at her shoes, and he looks at her face. “They're not women's shoes,” Simon thinks. Simon buys the coffee and goes back to the girl.`,
      localMedia: `${localBase}/page-6.avif`,
      r2: `${imageBase}/page-6.avif`,
      imageAlt: "Simon noticing the old woman's unusual shoes.",
      mediaPosition: "left",
    },
    {
      id: "page-7",
      sentences: sentenceTracks("page-7", [
        [
          { text: "The train stops.", start: 0 },
        ],
        [
          { text: "Simon and the", start: 0 },
          { text: "girl are going", start: 1.71 },
          { text: "on a boat", start: 3.48 },
          { text: "now.", start: 4.95 },
        ],
        [
          { text: "They walk from", start: 0 },
          { text: "the train to", start: 1.77 },
          { text: "the boat.", start: 3.42 },
        ],
        [
          { text: "There are policemen", start: 0 },
          { text: "here, too.", start: 2.07 },
        ],
        [
          { text: "“What do they", start: 0 },
          { text: "want?” the girl", start: 1.65 },
          { text: "asks.", start: 3.36 },
        ],
        [
          { text: "“There’s a spy,”", start: 0 },
          { text: "Simon says.", start: 1.65 },
        ],
        [
          { text: "“A spy?” the", start: 0 },
          { text: "girl says.", start: 1.47 },
        ],
        [
          { text: "“I can’t see", start: 0 },
          { text: "any spies.”", start: 1.53 },
        ],
        [
          { text: "Simon looks, too.", start: 0 },
        ],
        [
          { text: "He sees families", start: 0 },
          { text: "and students.", start: 1.89 },
        ],
        [
          { text: "He sees the", start: 0 },
          { text: "old woman.", start: 1.59 },
        ],
        [
          { text: "“No,” Simon says.", start: 0 },
        ],
        [
          { text: "“I can’t see", start: 0 },
          { text: "any spies.”", start: 1.53 },
        ],
      ]),
      questions: [
        {
          question: "Where are Simon and the girl going next?",
          options: [
            { option: "They are going on a boat.", isCorrect: true },
            { option: "They are going to a restaurant." },
            { option: "They are going back to the station." },
          ],
        },
        {
          question: "Can Simon see the spy?",
          options: [
            { option: "Yes, he sees the spy near the boat." },
            { option: "No, he cannot see the spy.", isCorrect: true },
            { option: "Yes, the policemen show him the spy." },
          ],
        },
      ],
      title: "Page 7",
      timestamp: "4:29",
      prose: `The train stops. Simon and the girl are going on a boat now. They walk from the train to the boat. There are policemen here, too. “What do they want?” the girl asks. “There's a spy,” Simon says. “A spy?” the girl says. “I can't see any spies.” Simon looks, too. He sees families and students. He sees the old woman. “No,” Simon says. “I can't see any spies.”`,
      localMedia: `${localBase}/page-7.avif`,
      r2: `${imageBase}/page-7.avif`,
      imageAlt: "Simon and the girl walking toward the boat.",
      mediaPosition: "left",
    },
    {
      id: "page-8",
      sentences: sentenceTracks("page-8", [
        [
          { text: "It is a", start: 0 },
          { text: "beautiful day.", start: 1.35 },
        ],
        [
          { text: "The sun is", start: 0 },
          { text: "shining and the", start: 1.53 },
          { text: "water is blue.", start: 3.36 },
        ],
        [
          { text: "Simon and the", start: 0 },
          { text: "girl sit near", start: 1.71 },
          { text: "the water and", start: 3.42 },
          { text: "wait.", start: 5.13 },
        ],
        [
          { text: "The boat is", start: 0 },
          { text: "coming.", start: 1.59 },
        ],
        [
          { text: "“What’s your name?”", start: 0 },
          { text: "Simon asks.", start: 1.83 },
        ],
        [
          { text: "“Samantha,” the girl", start: 0 },
          { text: "says.", start: 1.95 },
        ],
        [
          { text: "“Oh,” Simon says.", start: 0 },
        ],
        [
          { text: "“My name’s Simon.", start: 0 },
          { text: "Simon and Samantha.", start: 2.12 },
          { text: "That’s nice.”", start: 4.48 },
        ],
        [
          { text: "Simon and Samantha", start: 0 },
          { text: "are talking.", start: 2.01 },
        ],
        [
          { text: "They don’t see", start: 0 },
          { text: "the old woman.", start: 1.71 },
        ],
        [
          { text: "They don’t see", start: 0 },
          { text: "her umbrella.", start: 1.71 },
        ],
      ]),
      questions: [
        {
          question: "What is the girl's name?",
          options: [
            { option: "Her name is Sarah." },
            { option: "Her name is Susan." },
            { option: "Her name is Samantha.", isCorrect: true },
          ],
        },
        {
          question: "What are Simon and Samantha doing while they wait?",
          options: [
            { option: "They are talking while they wait.", isCorrect: true },
            { option: "They are eating their lunch while they wait." },
            { option: "They are looking for the old woman while they wait." },
          ],
        },
      ],
      title: "Page 8",
      timestamp: "5:21",
      prose: `It is a beautiful day. The sun is shining and the water is blue. Simon and the girl sit near the water and wait. The boat is coming. “What's your name?” Simon asks. “Samantha,” the girl says. “Oh,” Simon says. “My name's Simon. Simon and Samantha. That's nice.” Simon and Samantha are talking. They don't see the old woman. They don't see her umbrella.`,
      localMedia: `${localBase}/page-8.avif`,
      r2: `${imageBase}/page-8.avif`,
      imageAlt: "Simon and Samantha talking while they wait for the boat.",
      mediaPosition: "left",
    },
    {
      id: "page-9",
      sentences: sentenceTracks("page-9", [
        [
          { text: "“Look out!” a", start: 0 },
          { text: "man shouts.", start: 1.53 },
        ],
        [
          { text: "“There’s a lorry!”", start: 0 },
        ],
        [
          { text: "Simon and Samantha", start: 0 },
          { text: "look.", start: 2.01 },
        ],
        [
          { text: "A lorry is", start: 0 },
          { text: "coming down the", start: 1.53 },
          { text: "road very fast.", start: 3.36 },
        ],
        [
          { text: "They jump back.", start: 0 },
        ],
        [
          { text: "The old woman", start: 0 },
          { text: "jumps back, too.", start: 1.71 },
        ],
        [
          { text: "Simon sees her", start: 0 },
          { text: "trousers.", start: 1.77 },
        ],
        [
          { text: "“They’re not women’s", start: 0 },
          { text: "trousers,” Simon thinks.", start: 1.95 },
        ],
        [
          { text: "“Come on, Simon,", start: 0 },
          { text: "the boat’s here,”", start: 2.11 },
          { text: "Samantha says.", start: 3.88 },
        ],
        [
          { text: "Simon and Samantha", start: 0 },
          { text: "get on the", start: 2.01 },
          { text: "boat.", start: 3.54 },
        ],
      ]),
      questions: [
        {
          question: "What is coming down the road?",
          options: [
            { option: "A bus is coming down the road." },
            { option: "A lorry is coming down the road.", isCorrect: true },
            { option: "A taxi is coming down the road." },
          ],
        },
        {
          question: "What does Simon notice about the old woman's clothes?",
          options: [
            { option: "He notices that her coat is not a woman's coat." },
            {
              option: "He notices that her trousers are not women's trousers.",
              isCorrect: true,
            },
            { option: "He notices that her hat is in the water." },
          ],
        },
      ],
      title: "Page 9",
      timestamp: "6:09",
      prose: `“Look out!” a man shouts. “There's a lorry!” Simon and Samantha look. A lorry is coming down the road very fast. They jump back. The old woman jumps back, too. Simon sees her trousers. “They're not women's trousers,” Simon thinks. “Come on, Simon, the boat's here,” Samantha says. Simon and Samantha get on the boat.`,
      localMedia: `${localBase}/page-9.avif`,
      r2: `${imageBase}/page-9.avif`,
      imageAlt: "Simon noticing the old woman's trousers near the boat.",
      mediaPosition: "left",
    },
    {
      id: "page-10",
      sentences: sentenceTracks("page-10", [
        [
          { text: "Simon opens his", start: 0 },
          { text: "bag and takes", start: 1.83 },
          { text: "his lunch out.", start: 3.54 },
        ],
        [
          { text: "He takes the", start: 0 },
          { text: "old woman’s letter", start: 1.65 },
          { text: "out, too, but", start: 3.6 },
          { text: "he doesn’t see", start: 5.19 },
          { text: "it.", start: 6.9 },
        ],
        [
          { text: "“Do you want", start: 0 },
          { text: "a sandwich?” Simon", start: 1.59 },
          { text: "asks Samantha.", start: 3.48 },
        ],
        [
          { text: "“Yes, please,” Samantha", start: 0 },
          { text: "says.", start: 2.07 },
        ],
        [
          { text: "She takes her", start: 0 },
          { text: "lunch out of", start: 1.71 },
          { text: "her bag.", start: 3.36 },
        ],
        [
          { text: "“Do you want", start: 0 },
          { text: "an apple?” she", start: 1.59 },
          { text: "says.", start: 3.24 },
        ],
        [
          { text: "The old woman", start: 0 },
          { text: "is behind them.", start: 1.71 },
        ],
        [
          { text: "Simon and Samantha", start: 0 },
          { text: "don’t see her.", start: 2.01 },
        ],
        [
          { text: "They don’t see", start: 0 },
          { text: "her hand.", start: 1.71 },
        ],
      ]),
      questions: [
        {
          question: "What food do Simon and Samantha offer each other?",
          options: [
            {
              option: "Simon offers an apple and Samantha offers a sandwich.",
            },
            {
              option:
                "Simon offers a sandwich and Samantha offers a cup of coffee.",
            },
            {
              option: "Simon offers a sandwich and Samantha offers an apple.",
              isCorrect: true,
            },
          ],
        },
        {
          question: "Who is behind them?",
          options: [
            { option: "A policeman is behind them." },
            { option: "The old woman is behind them.", isCorrect: true },
            { option: "The dog is behind them." },
          ],
        },
      ],
      title: "Page 10",
      timestamp: "6:58",
      prose: `Simon opens his bag and takes his lunch out. He takes the old woman's letter out, too, but he doesn't see it. “Do you want a sandwich?” Simon asks Samantha. “Yes, please,” Samantha says. She takes her lunch out of her bag. “Do you want an apple?” she says. The old woman is behind them. Simon and Samantha don't see her. They don't see her hand.`,
      localMedia: `${localBase}/page-10.avif`,
      r2: `${imageBase}/page-10.avif`,
      imageAlt:
        "The old woman reaching for the letter behind Simon and Samantha.",
      mediaPosition: "left",
    },
    {
      id: "page-11",
      sentences: sentenceTracks("page-11", [
        [
          { text: "The boat is", start: 0 },
          { text: "going fast now.", start: 1.59 },
        ],
        [
          { text: "The wind is", start: 0 },
          { text: "strong.", start: 1.59 },
        ],
        [
          { text: "Samantha’s hair goes", start: 0 },
          { text: "in her eyes.", start: 2.07 },
        ],
        [
          { text: "The wind takes", start: 0 },
          { text: "the old woman’s", start: 1.77 },
          { text: "letter.", start: 3.54 },
        ],
        [
          { text: "The letter flies", start: 0 },
          { text: "along the boat.", start: 1.89 },
        ],
        [
          { text: "“What’s that paper?”", start: 0 },
          { text: "Samantha says.", start: 1.89 },
        ],
        [
          { text: "“Is it your", start: 0 },
          { text: "boat ticket?”", start: 1.53 },
        ],
        [
          { text: "“I don’t know,”", start: 0 },
          { text: "Simon says.", start: 1.59 },
        ],
        [
          { text: "Simon runs.", start: 0 },
        ],
        [
          { text: "He wants his", start: 0 },
          { text: "ticket.", start: 1.65 },
        ],
        [
          { text: "The old woman", start: 0 },
          { text: "runs, too.", start: 1.71 },
        ],
        [
          { text: "She wants her", start: 0 },
          { text: "letter.", start: 1.71 },
        ],
      ]),
      questions: [
        {
          question: "What takes the letter?",
          options: [
            { option: "The wind takes the letter.", isCorrect: true },
            { option: "The dog takes the letter." },
            { option: "Samantha takes the letter." },
          ],
        },
        {
          question: "Why do Simon and the old woman both run after it?",
          options: [
            { option: "They both want to give the paper to the policeman." },
            { option: "They both want to read the newspaper." },
            {
              option:
                "Simon wants his ticket, and the old woman wants her letter.",
              isCorrect: true,
            },
          ],
        },
      ],
      title: "Page 11",
      timestamp: "7:41",
      prose: `The boat is going fast now. The wind is strong. Samantha's hair goes in her eyes. The wind takes the old woman's letter. The letter flies along the boat. “What's that paper?” Samantha says. “Is it your boat ticket?” “I don't know,” Simon says. Simon runs. He wants his ticket. The old woman runs, too. She wants her letter.`,
      localMedia: `${localBase}/page-11.avif`,
      r2: `${imageBase}/page-11.avif`,
      imageAlt: "Simon and the old woman chasing the letter on the boat.",
      mediaPosition: "left",
    },
    {
      id: "page-12",
      sentences: sentenceTracks("page-12", [
        [
          { text: "Simon and the", start: 0 },
          { text: "old woman run", start: 1.71 },
          { text: "fast.", start: 3.42 },
        ],
        [
          { text: "They are near", start: 0 },
          { text: "the paper now.", start: 1.71 },
        ],
        [
          { text: "“Woof!”", start: 0 },
        ],
        [
          { text: "“What is that?", start: 0 },
          { text: "It’s a dog!”", start: 2 },
        ],
        [
          { text: "He’s running very", start: 0 },
          { text: "fast.", start: 1.89 },
        ],
        [
          { text: "He runs to", start: 0 },
          { text: "the paper and", start: 1.53 },
          { text: "catches it in", start: 3.24 },
          { text: "his mouth.", start: 4.95 },
        ],
        [
          { text: "“My ticket!” Simon", start: 0 },
          { text: "says.", start: 1.83 },
        ],
        [
          { text: "“My letter!” the", start: 0 },
          { text: "old woman says.", start: 1.71 },
        ],
        [
          { text: "The dog runs", start: 0 },
          { text: "along the boat.", start: 1.65 },
        ],
        [
          { text: "“Catch the dog!”", start: 0 },
          { text: "Simon says.", start: 1.71 },
        ],
        [
          { text: "“Stop him!” says", start: 0 },
          { text: "the old woman.", start: 1.71 },
        ],
      ]),
      questions: [
        {
          question: "Who catches the paper?",
          options: [
            { option: "Samantha catches the paper." },
            {
              option: "A dog catches the paper in its mouth.",
              isCorrect: true,
            },
            { option: "The old woman catches the paper." },
          ],
        },
        {
          question: "What do Simon and the old woman shout?",
          options: [
            {
              option:
                "Simon shouts about his ticket, and the old woman shouts about her letter.",
              isCorrect: true,
            },
            {
              option:
                "Simon shouts about his letter, and the old woman shouts about her ticket.",
            },
            { option: "They both shout at Samantha." },
          ],
        },
      ],
      title: "Page 12",
      timestamp: "8:24",
      prose: `Simon and the old woman run fast. They are near the paper now. “Woof!” “What is that? It's a dog!” He's running very fast. He runs to the paper and catches it in his mouth. “My ticket!” Simon says. “My letter!” the old woman says. The dog runs along the boat. “Catch the dog!” Simon says. “Stop him!” says the old woman.`,
      localMedia: `${localBase}/page-12.avif`,
      r2: `${imageBase}/page-12.avif`,
      imageAlt: "A dog catching the letter in its mouth.",
      mediaPosition: "left",
    },
    {
      id: "page-13",
      sentences: sentenceTracks("page-13", [
        [
          { text: "The dog is", start: 0 },
          { text: "happy.", start: 1.53 },
        ],
        [
          { text: "He can run", start: 0 },
          { text: "fast.", start: 1.53 },
        ],
        [
          { text: "He’s playing a", start: 0 },
          { text: "game with Simon", start: 1.71 },
          { text: "and the old", start: 3.54 },
          { text: "woman.", start: 5.13 },
        ],
        [
          { text: "He doesn’t see", start: 0 },
          { text: "Samantha.", start: 1.71 },
        ],
        [
          { text: "Samantha jumps up", start: 0 },
          { text: "and catches him.", start: 1.95 },
        ],
        [
          { text: "“I’ve got him,", start: 0 },
          { text: "Simon,” Samantha says.", start: 1.99 },
        ],
        [
          { text: "Simon and the", start: 0 },
          { text: "old woman run", start: 1.71 },
          { text: "to Samantha.", start: 3.42 },
        ],
        [
          { text: "The paper’s in", start: 0 },
          { text: "the dog’s mouth.", start: 1.71 },
        ],
        [
          { text: "Simon looks at", start: 0 },
          { text: "it.", start: 1.77 },
        ],
        [
          { text: "“That’s not my", start: 0 },
          { text: "ticket,” he says.", start: 1.65 },
        ],
        [
          { text: "“No,” the old", start: 0 },
          { text: "woman says.", start: 1.53 },
        ],
        [
          { text: "“It’s my letter.”", start: 0 },
        ],
      ]),
      questions: [
        {
          question: "Who catches the dog?",
          options: [
            { option: "Simon catches the dog." },
            { option: "The old woman catches the dog." },
            { option: "Samantha catches the dog.", isCorrect: true },
          ],
        },
        {
          question: "Whose letter is in its mouth?",
          options: [
            { option: "Simon's boat ticket is in its mouth." },
            {
              option: "The old woman's letter is in its mouth.",
              isCorrect: true,
            },
            { option: "Samantha's letter is in its mouth." },
          ],
        },
      ],
      title: "Page 13",
      timestamp: "9:07",
      prose: `The dog is happy. He can run fast. He's playing a game with Simon and the old woman. He doesn't see Samantha. Samantha jumps up and catches him. “I've got him, Simon,” Samantha says. Simon and the old woman run to Samantha. The paper's in the dog's mouth. Simon looks at it. “That's not my ticket,” he says. “No,” the old woman says. “It's my letter.”`,
      localMedia: `${localBase}/page-13.avif`,
      r2: `${imageBase}/page-13.avif`,
      imageAlt: "Samantha catching the dog with the letter.",
      mediaPosition: "left",
    },
    {
      id: "page-14",
      sentences: sentenceTracks("page-14", [
        [
          { text: "The dog likes", start: 0 },
          { text: "Simon and Samantha,", start: 1.71 },
          { text: "but he doesn’t", start: 4.12 },
          { text: "like the old", start: 5.83 },
          { text: "woman.", start: 7.48 },
        ],
        [
          { text: "He takes her", start: 0 },
          { text: "coat in his", start: 1.65 },
          { text: "mouth and pulls", start: 3.24 },
          { text: "it.", start: 5.07 },
        ],
        [
          { text: "The coat falls", start: 0 },
          { text: "to the ground.", start: 1.77 },
        ],
        [
          { text: "The wind takes", start: 0 },
          { text: "the old woman’s", start: 1.77 },
          { text: "hat.", start: 3.54 },
        ],
        [
          { text: "It falls into", start: 0 },
          { text: "the water.", start: 1.71 },
        ],
        [
          { text: "Her hair falls", start: 0 },
          { text: "with the hat.", start: 1.77 },
        ],
        [
          { text: "Simon and Samantha", start: 0 },
          { text: "look at the", start: 2.01 },
          { text: "old woman.", start: 3.6 },
        ],
        [
          { text: "It’s not an", start: 0 },
          { text: "old woman!", start: 1.53 },
        ],
        [
          { text: "It’s a man!", start: 0 },
        ],
        [
          { text: "“The spy!” Simon", start: 0 },
          { text: "says.", start: 1.71 },
        ],
        [
          { text: "“Police! Come here!”", start: 0 },
        ],
      ]),
      questions: [
        {
          question: "How does the dog reveal the old woman's disguise?",
          options: [
            {
              option:
                "It pulls off her coat, and the wind takes her hat and hair.",
              isCorrect: true,
            },
            { option: "It takes her bag, and her letter falls out." },
            { option: "It barks at her, and she runs away." },
          ],
        },
        {
          question: "Who is the old woman really?",
          options: [
            { option: "She is really Samantha's mother." },
            { option: "She is really a police officer." },
            { option: "She is really a man: the spy.", isCorrect: true },
          ],
        },
      ],
      title: "Page 14",
      timestamp: "9:48",
      prose: `The dog likes Simon and Samantha, but he doesn't like the old woman. He takes her coat in his mouth and pulls it. The coat falls to the ground. The wind takes the old woman's hat. It falls into the water. Her hair falls with the hat. Simon and Samantha look at the old woman. It's not an old woman! It's a man! “The spy!” Simon says. “Police! Come here!”`,
      localMedia: `${localBase}/page-14.avif`,
      r2: `${imageBase}/page-14.avif`,
      imageAlt: "The dog's actions revealing the disguised spy.",
      mediaPosition: "left",
    },
    {
      id: "page-15",
      sentences: sentenceTracks("page-15", [
        [
          { text: "The police are", start: 0 },
          { text: "very happy.", start: 1.77 },
        ],
        [
          { text: "“Thank you, Simon,”", start: 0 },
          { text: "they say.", start: 1.83 },
        ],
        [
          { text: "“Now we have", start: 0 },
          { text: "the spy. But", start: 1.59 },
          { text: "the spy has", start: 3.18 },
          { text: "a letter. The", start: 4.77 },
          { text: "letter has names", start: 6.42 },
          { text: "and addresses on", start: 8.31 },
          { text: "it. We want", start: 10.2 },
          { text: "the letter but", start: 11.73 },
          { text: "we can’t find", start: 13.5 },
          { text: "it. Where is", start: 15.15 },
          { text: "it? Do you", start: 16.74 },
          { text: "know?”", start: 18.21 },
        ],
        [
          { text: "Simon looks at", start: 0 },
          { text: "the dog.", start: 1.77 },
        ],
        [
          { text: "The dog looks", start: 0 },
          { text: "at Simon.", start: 1.71 },
        ],
        [
          { text: "“There’s the letter,”", start: 0 },
          { text: "Simon says.", start: 1.95 },
        ],
        [
          { text: "“Where?” says the", start: 0 },
          { text: "policeman.", start: 1.77 },
        ],
        [
          { text: "“It’s in the", start: 0 },
          { text: "dog,” Simon says.", start: 1.53 },
        ],
      ]),
      questions: [
        {
          question: "What information is in the letter?",
          options: [
            { option: "The letter has Simon's boat ticket in it." },
            {
              option: "The letter has names and addresses on it.",
              isCorrect: true,
            },
            { option: "The letter has a photograph of the spy." },
          ],
        },
        {
          question: "Where is the letter?",
          options: [
            { option: "The letter is inside the dog.", isCorrect: true },
            { option: "The letter is in the water." },
            { option: "The letter is in Simon's bag." },
          ],
        },
      ],
      title: "Page 15",
      timestamp: "10:32",
      prose: `The police are very happy. “Thank you, Simon,” they say. “Now we have the spy. But the spy has a letter. The letter has names and addresses on it. We want the letter but we can't find it. Where is it? Do you know?” Simon looks at the dog. The dog looks at Simon. “There's the letter,” Simon says. “Where?” says the policeman. “It's in the dog,” Simon says.`,
      localMedia: `${localBase}/page-15.avif`,
      r2: `${imageBase}/page-15.avif`,
      imageAlt: "Simon explaining to the police where the letter is.",
      mediaPosition: "left",
    },
    {
      id: "retell-the-story",
      title: "Retell the Story",
      retell: {
        cards: [
          {
            img: `${imageBase}/page-1.avif`,
            alt: "Simon reading about the spy at the station.",
            summary:
              "Simon reads about a spy in a man’s newspaper at the station.",
          },
          {
            img: `${imageBase}/page-2.avif`,
            alt: "Simon hurrying through the busy station.",
            summary:
              "Simon runs to his train because it leaves in three minutes.",
          },
          {
            img: `${imageBase}/page-3.avif`,
            alt: "Simon and the old woman dropping their things at the station.",
            summary:
              "The old woman’s letter falls into Simon’s bag by mistake.",
          },
          {
            img: `${imageBase}/page-4.avif`,
            alt: "Simon meeting a girl while the old woman watches his bag.",
            summary: "Simon sits next to a beautiful girl on the train.",
          },
          {
            img: `${imageBase}/page-5.avif`,
            alt: "The disguised spy waiting to trip Simon on the train.",
            summary: "Simon goes to the restaurant to buy coffee for the girl.",
          },
          {
            img: `${imageBase}/page-6.avif`,
            alt: "Simon noticing the old woman's unusual shoes.",
            summary:
              "Simon sees that the old woman’s shoes are not women’s shoes.",
          },
          {
            img: `${imageBase}/page-7.avif`,
            alt: "Simon and the girl walking toward the boat.",
            summary: "Simon and the girl walk from the train to the boat.",
          },
          {
            img: `${imageBase}/page-8.avif`,
            alt: "Simon and Samantha talking while they wait for the boat.",
            summary: "Simon learns that the girl’s name is Samantha.",
          },
          {
            img: `${imageBase}/page-9.avif`,
            alt: "Simon noticing the old woman's trousers near the boat.",
            summary:
              "Simon sees that the old woman’s trousers are not women’s trousers.",
          },
          {
            img: `${imageBase}/page-10.avif`,
            alt: "The old woman reaching for the letter behind Simon and Samantha.",
            summary:
              "Simon and Samantha share their lunch while the old woman watches.",
          },
          {
            img: `${imageBase}/page-11.avif`,
            alt: "Simon and the old woman chasing the letter on the boat.",
            summary: "The wind takes the letter and Simon runs after it.",
          },
          {
            img: `${imageBase}/page-12.avif`,
            alt: "A dog catching the letter in its mouth.",
            summary: "A dog catches the letter in its mouth and runs away.",
          },
          {
            img: `${imageBase}/page-13.avif`,
            alt: "Samantha catching the dog with the letter.",
            summary:
              "Samantha catches the dog, but the paper is not Simon’s ticket.",
          },
          {
            img: `${imageBase}/page-14.avif`,
            alt: "The dog's actions revealing the disguised spy.",
            summary:
              "The dog pulls off the disguise, and the old woman is a man.",
          },
          {
            img: `${imageBase}/page-15.avif`,
            alt: "Simon explaining to the police where the letter is.",
            summary:
              "Simon tells the police that the letter is inside the dog.",
          },
        ],
      },
    },
  ] satisfies AudiobookSection[],
};
