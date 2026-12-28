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
      // LISTEN
      localMedia: `${localBase}/cover.avif`,
      r2: `${imageBase}/cover.avif`,
      imageAlt: "Cover of Simon and the Spy.",
      mediaPosition: "left",
      prose: "Simon Simple is going on a holiday and the police are looking for a spy. On the train, Simon meets a beautiful girl. He likes her and she likes him. But the spy is there too. Simon and the police can't see the spy. Can you?",
    },
    {
      id: "page-1",
      title: "Page 1",
      // LISTEN
      localMedia: `${localBase}/page-1.avif`,
      r2: `${imageBase}/page-1.avif`,
      imageAlt: "Simon reading about the spy at the station.",
      mediaPosition: "left",
      prose: `Simon Simple is at the station. He is going on a train. There are policemen at the station. There are policemen on the trains. They are all working very hard. “Why are the police here?” Simon asks a man. “Look,” the man says. Simon looks at the man's newspaper. “Do you know this man?” he reads. “He's a spy! Find him! Stop him! Catch him!”`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-1", [
        {
          segments: [
            { text: "Simon Simple is", start: 0 },
            { text: "at the station.", start: 1.83 },
          ],
          // Tradução
          translation: "Simon Simple está na estação.",
        },
        {
          segments: [
            { text: "He is going", start: 0 },
            { text: "on a train.", start: 1.59 },
          ],
          // Tradução
          translation: "Ele vai viajar de trem.",
        },
        {
          segments: [
            { text: "There are policemen", start: 0 },
            { text: "at the station.", start: 2.07 },
          ],
          // Tradução
          translation: "Tem policiais na estação.",
        },
        {
          segments: [
            { text: "There are policemen", start: 0 },
            { text: "on the trains.", start: 2.07 },
          ],
          // Tradução
          translation: "Tem policiais nos trens.",
        },
        {
          segments: [
            { text: "They are all", start: 0 },
            { text: "working very hard.", start: 1.65 },
          ],
          // Tradução
          translation: "Todos eles estão trabalhando muito.",
        },
        {
          segments: [
            { text: "“Why are the", start: 0 },
            { text: "police here?” Simon", start: 1.59 },
            { text: "asks a man.", start: 3.54 },
          ],
          // Tradução
          translation: "“Por que a polícia está aqui?” Simon pergunta a um homem.",
        },
        {
          segments: [
            { text: "“Look,” the man", start: 0 },
            { text: "says.", start: 1.65 },
          ],
          // Tradução
          translation: "“Olha só”, diz o homem.",
        },
        {
          segments: [
            { text: "Simon looks at", start: 0 },
            { text: "the man’s newspaper.", start: 1.77 },
          ],
          // Tradução
          translation: "Simon olha para o jornal do homem.",
        },
        {
          segments: [
            { text: "“Do you know", start: 0 },
            { text: "this man?” he", start: 1.59 },
            { text: "reads.", start: 3.18 },
          ],
          // Tradução
          translation: "“Você conhece este homem?”, ele lê.",
        },
        {
          segments: [
            { text: "“He’s a spy!", start: 0 },
            { text: "Find him! Stop", start: 1.82 },
            { text: "him! Catch him!”", start: 3.53 },
          ],
          // Tradução
          translation: "“Ele é um espião! Encontre-o! Pare-o! Pegue-o!”",
        },
      ]),
      // ANSWER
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
    },
    {
      id: "page-2",
      title: "Page 2",
      timestamp: "0:48",
      // LISTEN
      localMedia: `${localBase}/page-2.avif`,
      r2: `${imageBase}/page-2.avif`,
      imageAlt: "Simon hurrying through the busy station.",
      mediaPosition: "left",
      prose: `Simon looks at the people in the station. He can see students in jeans, and men in suits. He can see families and children. He can't see any spies. Simon's train goes at 11.00, and it is 10.57 now. Simon runs to the train. There is an old woman with an umbrella near Simon. She is walking very fast. Simon doesn't see her. He doesn't see her bag.`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-2", [
        {
          segments: [
            { text: "Simon looks at", start: 0 },
            { text: "the people in", start: 1.77 },
            { text: "the station.", start: 3.48 },
          ],
          // Tradução
          translation: "Simon olha para as pessoas na estação.",
        },
        {
          segments: [
            { text: "He can see", start: 0 },
            { text: "students in jeans,", start: 1.53 },
            { text: "and men in", start: 3.88 },
            { text: "suits.", start: 5.41 },
          ],
          // Tradução
          translation: "Ele vê estudantes de jeans e homens de terno.",
        },
        {
          segments: [
            { text: "He can see", start: 0 },
            { text: "families and children.", start: 1.53 },
          ],
          // Tradução
          translation: "Ele vê famílias e crianças.",
        },
        {
          segments: [
            { text: "He can’t see", start: 0 },
            { text: "any spies.", start: 1.59 },
          ],
          // Tradução
          translation: "Ele não vê nenhum espião.",
        },
        {
          segments: [
            { text: "Simon’s train goes", start: 0 },
            { text: "at 11.00, and", start: 1.95 },
            { text: "it is 10.57", start: 4.74 },
            { text: "now.", start: 7.47 },
          ],
          // Tradução
          translation: "O trem de Simon parte às 11h, e agora são 10h57.",
        },
        {
          segments: [
            { text: "Simon runs to", start: 0 },
            { text: "the train.", start: 1.71 },
          ],
          // Tradução
          translation: "Simon corre para o trem.",
        },
        {
          segments: [
            { text: "There is an", start: 0 },
            { text: "old woman with", start: 1.59 },
            { text: "an umbrella near", start: 3.36 },
            { text: "Simon.", start: 5.25 },
          ],
          // Tradução
          translation: "Tem uma velhinha com um guarda-chuva perto de Simon.",
        },
        {
          segments: [
            { text: "She is walking", start: 0 },
            { text: "very fast.", start: 1.77 },
          ],
          // Tradução
          translation: "Ela está andando muito rápido.",
        },
        {
          segments: [
            { text: "Simon doesn’t see", start: 0 },
            { text: "her.", start: 1.89 },
          ],
          // Tradução
          translation: "Simon não a vê.",
        },
        {
          segments: [
            { text: "He doesn’t see", start: 0 },
            { text: "her bag.", start: 1.71 },
          ],
          // Tradução
          translation: "Ele não vê a bolsa dela.",
        },
      ]),
      // ANSWER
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
    },
    {
      id: "page-3",
      title: "Page 3",
      timestamp: "1:32",
      // LISTEN
      localMedia: `${localBase}/page-3.avif`,
      r2: `${imageBase}/page-3.avif`,
      imageAlt: "Simon and the old woman dropping their things at the station.",
      mediaPosition: "left",
      prose: `The old woman's bag hits Simon's foot. Simon falls. His bag opens. His things fall to the ground. The old woman's bag is open, too. A letter falls out. Simon puts his things into his bag. The old woman's letter is with Simon's things. Simon does not see it. He puts the old woman's letter in his bag. He closes his bag and runs to the train.`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-3", [
        {
          segments: [
            { text: "The old woman’s", start: 0 },
            { text: "bag hits Simon’s", start: 1.77 },
            { text: "foot.", start: 3.6 },
          ],
          // Tradução
          translation: "A bolsa da velhinha bate no pé de Simon.",
        },
        {
          segments: [
            { text: "Simon falls.", start: 0 },
          ],
          // Tradução
          translation: "Simon cai.",
        },
        {
          segments: [
            { text: "His bag opens.", start: 0 },
          ],
          // Tradução
          translation: "A bolsa dele se abre.",
        },
        {
          segments: [
            { text: "His things fall", start: 0 },
            { text: "to the ground.", start: 1.83 },
          ],
          // Tradução
          translation: "As coisas dele caem no chão.",
        },
        {
          segments: [
            { text: "The old woman’s", start: 0 },
            { text: "bag is open,", start: 1.77 },
            { text: "too.", start: 3.76 },
          ],
          // Tradução
          translation: "A bolsa da velhinha também está aberta.",
        },
        {
          segments: [
            { text: "A letter falls", start: 0 },
            { text: "out.", start: 1.77 },
          ],
          // Tradução
          translation: "Uma carta cai para fora.",
        },
        {
          segments: [
            { text: "Simon puts his", start: 0 },
            { text: "things into his", start: 1.77 },
            { text: "bag.", start: 3.6 },
          ],
          // Tradução
          translation: "Simon guarda as coisas dele na bolsa.",
        },
        {
          segments: [
            { text: "The old woman’s", start: 0 },
            { text: "letter is with", start: 1.77 },
            { text: "Simon’s things.", start: 3.54 },
          ],
          // Tradução
          translation: "A carta da velhinha está junto com as coisas de Simon.",
        },
        {
          segments: [
            { text: "Simon does not", start: 0 },
            { text: "see it.", start: 1.77 },
          ],
          // Tradução
          translation: "Simon não percebe.",
        },
        {
          segments: [
            { text: "He puts the", start: 0 },
            { text: "old woman’s letter", start: 1.59 },
            { text: "in his bag.", start: 3.54 },
          ],
          // Tradução
          translation: "Ele guarda a carta da velhinha na bolsa.",
        },
        {
          segments: [
            { text: "He closes his", start: 0 },
            { text: "bag and runs", start: 1.71 },
            { text: "to the train.", start: 3.36 },
          ],
          // Tradução
          translation: "Ele fecha a bolsa e corre para o trem.",
        },
      ]),
      // ANSWER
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
    },
    {
      id: "page-4",
      title: "Page 4",
      timestamp: "2:20",
      // LISTEN
      localMedia: `${localBase}/page-4.avif`,
      r2: `${imageBase}/page-4.avif`,
      imageAlt: "Simon meeting a girl while the old woman watches his bag.",
      mediaPosition: "left",
      prose: `Simon sits down in the train. There is a beautiful girl beside him. “Hello,” Simon says. “Hello,” the girl says. The old woman is on the train, too. She is looking at Simon's bag. She wants her letter. There are policemen on the train. They can't find the spy. The old woman sees the policemen. She turns and walks quickly down the train.`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-4", [
        {
          segments: [
            { text: "Simon sits down", start: 0 },
            { text: "in the train.", start: 1.83 },
          ],
          // Tradução
          translation: "Simon se senta no trem.",
        },
        {
          segments: [
            { text: "There is a", start: 0 },
            { text: "beautiful girl beside", start: 1.53 },
            { text: "him.", start: 3.72 },
          ],
          // Tradução
          translation: "Tem uma garota linda ao lado dele.",
        },
        {
          segments: [
            { text: "“Hello,” Simon says.", start: 0 },
          ],
          // Tradução
          translation: "“Oi”, Simon diz.",
        },
        {
          segments: [
            { text: "“Hello,” the girl", start: 0 },
            { text: "says.", start: 1.77 },
          ],
          // Tradução
          translation: "“Oi”, a garota diz.",
        },
        {
          segments: [
            { text: "The old woman", start: 0 },
            { text: "is on the", start: 1.71 },
            { text: "train, too.", start: 3.18 },
          ],
          // Tradução
          translation: "A velhinha também está no trem.",
        },
        {
          segments: [
            { text: "She is looking", start: 0 },
            { text: "at Simon’s bag.", start: 1.77 },
          ],
          // Tradução
          translation: "Ela está olhando para a bolsa de Simon.",
        },
        {
          segments: [
            { text: "She wants her", start: 0 },
            { text: "letter.", start: 1.71 },
          ],
          // Tradução
          translation: "Ela quer a carta dela.",
        },
        {
          segments: [
            { text: "There are policemen", start: 0 },
            { text: "on the train.", start: 2.07 },
          ],
          // Tradução
          translation: "Tem policiais no trem.",
        },
        {
          segments: [
            { text: "They can’t find", start: 0 },
            { text: "the spy.", start: 1.77 },
          ],
          // Tradução
          translation: "Eles não conseguem encontrar o espião.",
        },
        {
          segments: [
            { text: "The old woman", start: 0 },
            { text: "sees the policemen.", start: 1.71 },
          ],
          // Tradução
          translation: "A velhinha vê os policiais.",
        },
        {
          segments: [
            { text: "She turns and", start: 0 },
            { text: "walks quickly down", start: 1.71 },
            { text: "the train.", start: 3.72 },
          ],
          // Tradução
          translation: "Ela se vira e sai andando rápido pelo trem.",
        },
      ]),
      // ANSWER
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
    },
    {
      id: "page-5",
      title: "Page 5",
      timestamp: "3:02",
      // LISTEN
      localMedia: `${localBase}/page-5.avif`,
      r2: `${imageBase}/page-5.avif`,
      imageAlt: "The disguised spy waiting to trip Simon on the train.",
      mediaPosition: "left",
      prose: `Simon likes the girl. She likes him. “There's a restaurant on the train,” Simon says. “Do you want a cup of coffee?” “Yes, please,” the girl says. “OK, wait here,” Simon says. Simon takes his bag and goes to the restaurant. The old woman is waiting for him. Simon doesn't see her. He doesn't see her foot.`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-5", [
        {
          segments: [
            { text: "Simon likes the", start: 0 },
            { text: "girl.", start: 1.83 },
          ],
          // Tradução
          translation: "Simon gosta da garota.",
        },
        {
          segments: [
            { text: "She likes him.", start: 0 },
          ],
          // Tradução
          translation: "Ela gosta dele.",
        },
        {
          segments: [
            { text: "“There’s a restaurant", start: 0 },
            { text: "on the train,”", start: 2.07 },
            { text: "Simon says.", start: 3.72 },
          ],
          // Tradução
          translation: "“Tem um restaurante no trem”, Simon diz.",
        },
        {
          segments: [
            { text: "“Do you want", start: 0 },
            { text: "a cup of", start: 1.59 },
            { text: "coffee?”", start: 3 },
          ],
          // Tradução
          translation: "“Você quer uma xícara de café?”",
        },
        {
          segments: [
            { text: "“Yes, please,” the", start: 0 },
            { text: "girl says.", start: 1.77 },
          ],
          // Tradução
          translation: "“Sim, por favor”, a garota diz.",
        },
        {
          segments: [
            { text: "“OK, wait here,”", start: 0 },
            { text: "Simon says.", start: 1.65 },
          ],
          // Tradução
          translation: "“Tá bom, espera aqui”, Simon diz.",
        },
        {
          segments: [
            { text: "Simon takes his", start: 0 },
            { text: "bag and goes", start: 1.83 },
            { text: "to the restaurant.", start: 3.48 },
          ],
          // Tradução
          translation: "Simon pega a bolsa e vai para o restaurante.",
        },
        {
          segments: [
            { text: "The old woman", start: 0 },
            { text: "is waiting for", start: 1.71 },
            { text: "him.", start: 3.48 },
          ],
          // Tradução
          translation: "A velhinha está esperando por ele.",
        },
        {
          segments: [
            { text: "Simon doesn’t see", start: 0 },
            { text: "her.", start: 1.89 },
          ],
          // Tradução
          translation: "Simon não a vê.",
        },
        {
          segments: [
            { text: "He doesn’t see", start: 0 },
            { text: "her foot.", start: 1.71 },
          ],
          // Tradução
          translation: "Ele não vê o pé dela.",
        },
      ]),
      // ANSWER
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
    },
    {
      id: "page-6",
      title: "Page 6",
      timestamp: "3:47",
      // LISTEN
      localMedia: `${localBase}/page-6.avif`,
      r2: `${imageBase}/page-6.avif`,
      imageAlt: "Simon noticing the old woman's unusual shoes.",
      mediaPosition: "left",
      prose: `The train is going fast. Simon falls. The old woman falls, too. She sits down on the floor. “Oh, I'm sorry,” Simon says. He helps the old woman. Simon sees the old woman's shoes. He looks at her shoes, and he looks at her face. “They're not women's shoes,” Simon thinks. Simon buys the coffee and goes back to the girl.`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-6", [
        {
          segments: [
            { text: "The train is", start: 0 },
            { text: "going fast.", start: 1.65 },
          ],
          // Tradução
          translation: "O trem está andando rápido.",
        },
        {
          segments: [
            { text: "Simon falls.", start: 0 },
          ],
          // Tradução
          translation: "Simon cai.",
        },
        {
          segments: [
            { text: "The old woman", start: 0 },
            { text: "falls, too.", start: 1.71 },
          ],
          // Tradução
          translation: "A velhinha cai também.",
        },
        {
          segments: [
            { text: "She sits down", start: 0 },
            { text: "on the floor.", start: 1.71 },
          ],
          // Tradução
          translation: "Ela se senta no chão.",
        },
        {
          segments: [
            { text: "“Oh, I’m sorry,”", start: 0 },
            { text: "Simon says.", start: 1.59 },
          ],
          // Tradução
          translation: "“Ah, desculpa”, Simon diz.",
        },
        {
          segments: [
            { text: "He helps the", start: 0 },
            { text: "old woman.", start: 1.65 },
          ],
          // Tradução
          translation: "Ele ajuda a velhinha.",
        },
        {
          segments: [
            { text: "Simon sees the", start: 0 },
            { text: "old woman’s shoes.", start: 1.77 },
          ],
          // Tradução
          translation: "Simon vê os sapatos da velhinha.",
        },
        {
          segments: [
            { text: "He looks at", start: 0 },
            { text: "her shoes, and", start: 1.59 },
            { text: "he looks at", start: 3.3 },
            { text: "her face.", start: 4.89 },
          ],
          // Tradução
          translation: "Ele olha para os sapatos dela e depois para o rosto dela.",
        },
        {
          segments: [
            { text: "“They’re not women’s", start: 0 },
            { text: "shoes,” Simon thinks.", start: 1.95 },
          ],
          // Tradução
          translation: "“Esses não são sapatos de mulher”, Simon pensa.",
        },
        {
          segments: [
            { text: "Simon buys the", start: 0 },
            { text: "coffee and goes", start: 1.77 },
            { text: "back to the", start: 3.6 },
            { text: "girl.", start: 5.19 },
          ],
          // Tradução
          translation: "Simon compra o café e volta para a garota.",
        },
      ]),
      // ANSWER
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
    },
    {
      id: "page-7",
      title: "Page 7",
      timestamp: "4:29",
      // LISTEN
      localMedia: `${localBase}/page-7.avif`,
      r2: `${imageBase}/page-7.avif`,
      imageAlt: "Simon and the girl walking toward the boat.",
      mediaPosition: "left",
      prose: `The train stops. Simon and the girl are going on a boat now. They walk from the train to the boat. There are policemen here, too. “What do they want?” the girl asks. “There's a spy,” Simon says. “A spy?” the girl says. “I can't see any spies.” Simon looks, too. He sees families and students. He sees the old woman. “No,” Simon says. “I can't see any spies.”`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-7", [
        {
          segments: [
            { text: "The train stops.", start: 0 },
          ],
          // Tradução
          translation: "O trem para.",
        },
        {
          segments: [
            { text: "Simon and the", start: 0 },
            { text: "girl are going", start: 1.71 },
            { text: "on a boat", start: 3.48 },
            { text: "now.", start: 4.95 },
          ],
          // Tradução
          translation: "Agora Simon e a garota vão andar de barco.",
        },
        {
          segments: [
            { text: "They walk from", start: 0 },
            { text: "the train to", start: 1.77 },
            { text: "the boat.", start: 3.42 },
          ],
          // Tradução
          translation: "Eles vão do trem até o barco a pé.",
        },
        {
          segments: [
            { text: "There are policemen", start: 0 },
            { text: "here, too.", start: 2.07 },
          ],
          // Tradução
          translation: "Tem policiais aqui também.",
        },
        {
          segments: [
            { text: "“What do they", start: 0 },
            { text: "want?” the girl", start: 1.65 },
            { text: "asks.", start: 3.36 },
          ],
          // Tradução
          translation: "“O que eles querem?” a garota pergunta.",
        },
        {
          segments: [
            { text: "“There’s a spy,”", start: 0 },
            { text: "Simon says.", start: 1.65 },
          ],
          // Tradução
          translation: "“Tem um espião”, Simon diz.",
        },
        {
          segments: [
            { text: "“A spy?” the", start: 0 },
            { text: "girl says.", start: 1.47 },
          ],
          // Tradução
          translation: "“Um espião?” a garota diz.",
        },
        {
          segments: [
            { text: "“I can’t see", start: 0 },
            { text: "any spies.”", start: 1.53 },
          ],
          // Tradução
          translation: "“Não vejo espião nenhum.”",
        },
        {
          segments: [
            { text: "Simon looks, too.", start: 0 },
          ],
          // Tradução
          translation: "Simon também olha.",
        },
        {
          segments: [
            { text: "He sees families", start: 0 },
            { text: "and students.", start: 1.89 },
          ],
          // Tradução
          translation: "Ele vê famílias e estudantes.",
        },
        {
          segments: [
            { text: "He sees the", start: 0 },
            { text: "old woman.", start: 1.59 },
          ],
          // Tradução
          translation: "Ele vê a velhinha.",
        },
        {
          segments: [
            { text: "“No,” Simon says.", start: 0 },
          ],
          // Tradução
          translation: "“Não”, Simon diz.",
        },
        {
          segments: [
            { text: "“I can’t see", start: 0 },
            { text: "any spies.”", start: 1.53 },
          ],
          // Tradução
          translation: "“Não vejo espião nenhum.”",
        },
      ]),
      // ANSWER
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
    },
    {
      id: "page-8",
      title: "Page 8",
      timestamp: "5:21",
      // LISTEN
      localMedia: `${localBase}/page-8.avif`,
      r2: `${imageBase}/page-8.avif`,
      imageAlt: "Simon and Samantha talking while they wait for the boat.",
      mediaPosition: "left",
      prose: `It is a beautiful day. The sun is shining and the water is blue. Simon and the girl sit near the water and wait. The boat is coming. “What's your name?” Simon asks. “Samantha,” the girl says. “Oh,” Simon says. “My name's Simon. Simon and Samantha. That's nice.” Simon and Samantha are talking. They don't see the old woman. They don't see her umbrella.`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-8", [
        {
          segments: [
            { text: "It is a", start: 0 },
            { text: "beautiful day.", start: 1.35 },
          ],
          // Tradução
          translation: "É um dia lindo.",
        },
        {
          segments: [
            { text: "The sun is", start: 0 },
            { text: "shining and the", start: 1.53 },
            { text: "water is blue.", start: 3.36 },
          ],
          // Tradução
          translation: "O sol está brilhando e a água está azul.",
        },
        {
          segments: [
            { text: "Simon and the", start: 0 },
            { text: "girl sit near", start: 1.71 },
            { text: "the water and", start: 3.42 },
            { text: "wait.", start: 5.13 },
          ],
          // Tradução
          translation: "Simon e a garota se sentam perto da água e esperam.",
        },
        {
          segments: [
            { text: "The boat is", start: 0 },
            { text: "coming.", start: 1.59 },
          ],
          // Tradução
          translation: "O barco está chegando.",
        },
        {
          segments: [
            { text: "“What’s your name?”", start: 0 },
            { text: "Simon asks.", start: 1.83 },
          ],
          // Tradução
          translation: "“Qual é o seu nome?” Simon pergunta.",
        },
        {
          segments: [
            { text: "“Samantha,” the girl", start: 0 },
            { text: "says.", start: 1.95 },
          ],
          // Tradução
          translation: "“Samantha”, a garota diz.",
        },
        {
          segments: [
            { text: "“Oh,” Simon says.", start: 0 },
          ],
          // Tradução
          translation: "“Ah”, Simon diz.",
        },
        {
          segments: [
            { text: "“My name’s Simon.", start: 0 },
            { text: "Simon and Samantha.", start: 2.12 },
            { text: "That’s nice.”", start: 4.48 },
          ],
          // Tradução
          translation: "“Meu nome é Simon. Simon e Samantha. Que legal.”",
        },
        {
          segments: [
            { text: "Simon and Samantha", start: 0 },
            { text: "are talking.", start: 2.01 },
          ],
          // Tradução
          translation: "Simon e Samantha estão conversando.",
        },
        {
          segments: [
            { text: "They don’t see", start: 0 },
            { text: "the old woman.", start: 1.71 },
          ],
          // Tradução
          translation: "Eles não veem a velhinha.",
        },
        {
          segments: [
            { text: "They don’t see", start: 0 },
            { text: "her umbrella.", start: 1.71 },
          ],
          // Tradução
          translation: "Eles não veem o guarda-chuva dela.",
        },
      ]),
      // ANSWER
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
    },
    {
      id: "page-9",
      title: "Page 9",
      timestamp: "6:09",
      // LISTEN
      localMedia: `${localBase}/page-9.avif`,
      r2: `${imageBase}/page-9.avif`,
      imageAlt: "Simon noticing the old woman's trousers near the boat.",
      mediaPosition: "left",
      prose: `“Look out!” a man shouts. “There's a lorry!” Simon and Samantha look. A lorry is coming down the road very fast. They jump back. The old woman jumps back, too. Simon sees her trousers. “They're not women's trousers,” Simon thinks. “Come on, Simon, the boat's here,” Samantha says. Simon and Samantha get on the boat.`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-9", [
        {
          segments: [
            { text: "“Look out!” a", start: 0 },
            { text: "man shouts.", start: 1.53 },
          ],
          // Tradução
          translation: "“Cuidado!” um homem grita.",
        },
        {
          segments: [
            { text: "“There’s a lorry!”", start: 0 },
          ],
          // Tradução
          translation: "“Tem um caminhão!”",
        },
        {
          segments: [
            { text: "Simon and Samantha", start: 0 },
            { text: "look.", start: 2.01 },
          ],
          // Tradução
          translation: "Simon e Samantha olham.",
        },
        {
          segments: [
            { text: "A lorry is", start: 0 },
            { text: "coming down the", start: 1.53 },
            { text: "road very fast.", start: 3.36 },
          ],
          // Tradução
          translation: "Um caminhão vem descendo a rua muito rápido.",
        },
        {
          segments: [
            { text: "They jump back.", start: 0 },
          ],
          // Tradução
          translation: "Eles pulam para trás.",
        },
        {
          segments: [
            { text: "The old woman", start: 0 },
            { text: "jumps back, too.", start: 1.71 },
          ],
          // Tradução
          translation: "A velhinha pula para trás também.",
        },
        {
          segments: [
            { text: "Simon sees her", start: 0 },
            { text: "trousers.", start: 1.77 },
          ],
          // Tradução
          translation: "Simon vê as calças dela.",
        },
        {
          segments: [
            { text: "“They’re not women’s", start: 0 },
            { text: "trousers,” Simon thinks.", start: 1.95 },
          ],
          // Tradução
          translation: "“Essas não são calças de mulher”, Simon pensa.",
        },
        {
          segments: [
            { text: "“Come on, Simon,", start: 0 },
            { text: "the boat’s here,”", start: 2.11 },
            { text: "Samantha says.", start: 3.88 },
          ],
          // Tradução
          translation: "“Vem, Simon, o barco chegou”, Samantha diz.",
        },
        {
          segments: [
            { text: "Simon and Samantha", start: 0 },
            { text: "get on the", start: 2.01 },
            { text: "boat.", start: 3.54 },
          ],
          // Tradução
          translation: "Simon e Samantha entram no barco.",
        },
      ]),
      // ANSWER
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
    },
    {
      id: "page-10",
      title: "Page 10",
      timestamp: "6:58",
      // LISTEN
      localMedia: `${localBase}/page-10.avif`,
      r2: `${imageBase}/page-10.avif`,
      imageAlt:
        "The old woman reaching for the letter behind Simon and Samantha.",
      mediaPosition: "left",
      prose: `Simon opens his bag and takes his lunch out. He takes the old woman's letter out, too, but he doesn't see it. “Do you want a sandwich?” Simon asks Samantha. “Yes, please,” Samantha says. She takes her lunch out of her bag. “Do you want an apple?” she says. The old woman is behind them. Simon and Samantha don't see her. They don't see her hand.`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-10", [
        {
          segments: [
            { text: "Simon opens his", start: 0 },
            { text: "bag and takes", start: 1.83 },
            { text: "his lunch out.", start: 3.54 },
          ],
          // Tradução
          translation: "Simon abre a bolsa e tira o lanche.",
        },
        {
          segments: [
            { text: "He takes the", start: 0 },
            { text: "old woman’s letter", start: 1.65 },
            { text: "out, too, but", start: 3.6 },
            { text: "he doesn’t see", start: 5.19 },
            { text: "it.", start: 6.9 },
          ],
          // Tradução
          translation: "Ele também tira a carta da velhinha, mas não a vê.",
        },
        {
          segments: [
            { text: "“Do you want", start: 0 },
            { text: "a sandwich?” Simon", start: 1.59 },
            { text: "asks Samantha.", start: 3.48 },
          ],
          // Tradução
          translation: "“Você quer um sanduíche?” Simon pergunta a Samantha.",
        },
        {
          segments: [
            { text: "“Yes, please,” Samantha", start: 0 },
            { text: "says.", start: 2.07 },
          ],
          // Tradução
          translation: "“Sim, por favor”, Samantha diz.",
        },
        {
          segments: [
            { text: "She takes her", start: 0 },
            { text: "lunch out of", start: 1.71 },
            { text: "her bag.", start: 3.36 },
          ],
          // Tradução
          translation: "Ela tira o lanche da bolsa.",
        },
        {
          segments: [
            { text: "“Do you want", start: 0 },
            { text: "an apple?” she", start: 1.59 },
            { text: "says.", start: 3.24 },
          ],
          // Tradução
          translation: "“Você quer uma maçã?” ela diz.",
        },
        {
          segments: [
            { text: "The old woman", start: 0 },
            { text: "is behind them.", start: 1.71 },
          ],
          // Tradução
          translation: "A velhinha está atrás deles.",
        },
        {
          segments: [
            { text: "Simon and Samantha", start: 0 },
            { text: "don’t see her.", start: 2.01 },
          ],
          // Tradução
          translation: "Simon e Samantha não a veem.",
        },
        {
          segments: [
            { text: "They don’t see", start: 0 },
            { text: "her hand.", start: 1.71 },
          ],
          // Tradução
          translation: "Eles não veem a mão dela.",
        },
      ]),
      // ANSWER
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
    },
    {
      id: "page-11",
      title: "Page 11",
      timestamp: "7:41",
      // LISTEN
      localMedia: `${localBase}/page-11.avif`,
      r2: `${imageBase}/page-11.avif`,
      imageAlt: "Simon and the old woman chasing the letter on the boat.",
      mediaPosition: "left",
      prose: `The boat is going fast now. The wind is strong. Samantha's hair goes in her eyes. The wind takes the old woman's letter. The letter flies along the boat. “What's that paper?” Samantha says. “Is it your boat ticket?” “I don't know,” Simon says. Simon runs. He wants his ticket. The old woman runs, too. She wants her letter.`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-11", [
        {
          segments: [
            { text: "The boat is", start: 0 },
            { text: "going fast now.", start: 1.59 },
          ],
          // Tradução
          translation: "O barco está indo rápido agora.",
        },
        {
          segments: [
            { text: "The wind is", start: 0 },
            { text: "strong.", start: 1.59 },
          ],
          // Tradução
          translation: "O vento está forte.",
        },
        {
          segments: [
            { text: "Samantha’s hair goes", start: 0 },
            { text: "in her eyes.", start: 2.07 },
          ],
          // Tradução
          translation: "O cabelo de Samantha cai nos olhos dela.",
        },
        {
          segments: [
            { text: "The wind takes", start: 0 },
            { text: "the old woman’s", start: 1.77 },
            { text: "letter.", start: 3.54 },
          ],
          // Tradução
          translation: "O vento leva a carta da velhinha.",
        },
        {
          segments: [
            { text: "The letter flies", start: 0 },
            { text: "along the boat.", start: 1.89 },
          ],
          // Tradução
          translation: "A carta voa pelo barco.",
        },
        {
          segments: [
            { text: "“What’s that paper?”", start: 0 },
            { text: "Samantha says.", start: 1.89 },
          ],
          // Tradução
          translation: "“Que papel é esse?” Samantha diz.",
        },
        {
          segments: [
            { text: "“Is it your", start: 0 },
            { text: "boat ticket?”", start: 1.53 },
          ],
          // Tradução
          translation: "“É o seu bilhete do barco?”",
        },
        {
          segments: [
            { text: "“I don’t know,”", start: 0 },
            { text: "Simon says.", start: 1.59 },
          ],
          // Tradução
          translation: "“Não sei”, Simon diz.",
        },
        {
          segments: [
            { text: "Simon runs.", start: 0 },
          ],
          // Tradução
          translation: "Simon corre.",
        },
        {
          segments: [
            { text: "He wants his", start: 0 },
            { text: "ticket.", start: 1.65 },
          ],
          // Tradução
          translation: "Ele quer o bilhete dele.",
        },
        {
          segments: [
            { text: "The old woman", start: 0 },
            { text: "runs, too.", start: 1.71 },
          ],
          // Tradução
          translation: "A velhinha corre também.",
        },
        {
          segments: [
            { text: "She wants her", start: 0 },
            { text: "letter.", start: 1.71 },
          ],
          // Tradução
          translation: "Ela quer a carta dela.",
        },
      ]),
      // ANSWER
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
    },
    {
      id: "page-12",
      title: "Page 12",
      timestamp: "8:24",
      // LISTEN
      localMedia: `${localBase}/page-12.avif`,
      r2: `${imageBase}/page-12.avif`,
      imageAlt: "A dog catching the letter in its mouth.",
      mediaPosition: "left",
      prose: `Simon and the old woman run fast. They are near the paper now. “Woof!” “What is that? It's a dog!” He's running very fast. He runs to the paper and catches it in his mouth. “My ticket!” Simon says. “My letter!” the old woman says. The dog runs along the boat. “Catch the dog!” Simon says. “Stop him!” says the old woman.`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-12", [
        {
          segments: [
            { text: "Simon and the", start: 0 },
            { text: "old woman run", start: 1.71 },
            { text: "fast.", start: 3.42 },
          ],
          // Tradução
          translation: "Simon e a velhinha correm rápido.",
        },
        {
          segments: [
            { text: "They are near", start: 0 },
            { text: "the paper now.", start: 1.71 },
          ],
          // Tradução
          translation: "Eles estão perto do papel agora.",
        },
        {
          segments: [
            { text: "“Woof!”", start: 0 },
          ],
          // Tradução
          translation: "“Au!”",
        },
        {
          segments: [
            { text: "“What is that?", start: 0 },
            { text: "It’s a dog!”", start: 2 },
          ],
          // Tradução
          translation: "“O que é isso? É um cachorro!”",
        },
        {
          segments: [
            { text: "He’s running very", start: 0 },
            { text: "fast.", start: 1.89 },
          ],
          // Tradução
          translation: "Ele está correndo muito rápido.",
        },
        {
          segments: [
            { text: "He runs to", start: 0 },
            { text: "the paper and", start: 1.53 },
            { text: "catches it in", start: 3.24 },
            { text: "his mouth.", start: 4.95 },
          ],
          // Tradução
          translation: "Ele corre até o papel e o pega com a boca.",
        },
        {
          segments: [
            { text: "“My ticket!” Simon", start: 0 },
            { text: "says.", start: 1.83 },
          ],
          // Tradução
          translation: "“Meu bilhete!” Simon diz.",
        },
        {
          segments: [
            { text: "“My letter!” the", start: 0 },
            { text: "old woman says.", start: 1.71 },
          ],
          // Tradução
          translation: "“Minha carta!” a velhinha diz.",
        },
        {
          segments: [
            { text: "The dog runs", start: 0 },
            { text: "along the boat.", start: 1.65 },
          ],
          // Tradução
          translation: "O cachorro corre pelo barco.",
        },
        {
          segments: [
            { text: "“Catch the dog!”", start: 0 },
            { text: "Simon says.", start: 1.71 },
          ],
          // Tradução
          translation: "“Pega o cachorro!” Simon diz.",
        },
        {
          segments: [
            { text: "“Stop him!” says", start: 0 },
            { text: "the old woman.", start: 1.71 },
          ],
          // Tradução
          translation: "“Para ele!” diz a velhinha.",
        },
      ]),
      // ANSWER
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
    },
    {
      id: "page-13",
      title: "Page 13",
      timestamp: "9:07",
      // LISTEN
      localMedia: `${localBase}/page-13.avif`,
      r2: `${imageBase}/page-13.avif`,
      imageAlt: "Samantha catching the dog with the letter.",
      mediaPosition: "left",
      prose: `The dog is happy. He can run fast. He's playing a game with Simon and the old woman. He doesn't see Samantha. Samantha jumps up and catches him. “I've got him, Simon,” Samantha says. Simon and the old woman run to Samantha. The paper's in the dog's mouth. Simon looks at it. “That's not my ticket,” he says. “No,” the old woman says. “It's my letter.”`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-13", [
        {
          segments: [
            { text: "The dog is", start: 0 },
            { text: "happy.", start: 1.53 },
          ],
          // Tradução
          translation: "O cachorro está feliz.",
        },
        {
          segments: [
            { text: "He can run", start: 0 },
            { text: "fast.", start: 1.53 },
          ],
          // Tradução
          translation: "Ele consegue correr rápido.",
        },
        {
          segments: [
            { text: "He’s playing a", start: 0 },
            { text: "game with Simon", start: 1.71 },
            { text: "and the old", start: 3.54 },
            { text: "woman.", start: 5.13 },
          ],
          // Tradução
          translation: "Ele está jogando um jogo com Simon e a velhinha.",
        },
        {
          segments: [
            { text: "He doesn’t see", start: 0 },
            { text: "Samantha.", start: 1.71 },
          ],
          // Tradução
          translation: "Ele não vê Samantha.",
        },
        {
          segments: [
            { text: "Samantha jumps up", start: 0 },
            { text: "and catches him.", start: 1.95 },
          ],
          // Tradução
          translation: "Samantha pula e o pega.",
        },
        {
          segments: [
            { text: "“I’ve got him,", start: 0 },
            { text: "Simon,” Samantha says.", start: 1.99 },
          ],
          // Tradução
          translation: "“Peguei ele, Simon”, Samantha diz.",
        },
        {
          segments: [
            { text: "Simon and the", start: 0 },
            { text: "old woman run", start: 1.71 },
            { text: "to Samantha.", start: 3.42 },
          ],
          // Tradução
          translation: "Simon e a velhinha correm até Samantha.",
        },
        {
          segments: [
            { text: "The paper’s in", start: 0 },
            { text: "the dog’s mouth.", start: 1.71 },
          ],
          // Tradução
          translation: "O papel está na boca do cachorro.",
        },
        {
          segments: [
            { text: "Simon looks at", start: 0 },
            { text: "it.", start: 1.77 },
          ],
          // Tradução
          translation: "Simon olha para o papel.",
        },
        {
          segments: [
            { text: "“That’s not my", start: 0 },
            { text: "ticket,” he says.", start: 1.65 },
          ],
          // Tradução
          translation: "“Esse não é o meu bilhete”, ele diz.",
        },
        {
          segments: [
            { text: "“No,” the old", start: 0 },
            { text: "woman says.", start: 1.53 },
          ],
          // Tradução
          translation: "“Não”, a velhinha diz.",
        },
        {
          segments: [
            { text: "“It’s my letter.”", start: 0 },
          ],
          // Tradução
          translation: "“É a minha carta.”",
        },
      ]),
      // ANSWER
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
    },
    {
      id: "page-14",
      title: "Page 14",
      timestamp: "9:48",
      // LISTEN
      localMedia: `${localBase}/page-14.avif`,
      r2: `${imageBase}/page-14.avif`,
      imageAlt: "The dog's actions revealing the disguised spy.",
      mediaPosition: "left",
      prose: `The dog likes Simon and Samantha, but he doesn't like the old woman. He takes her coat in his mouth and pulls it. The coat falls to the ground. The wind takes the old woman's hat. It falls into the water. Her hair falls with the hat. Simon and Samantha look at the old woman. It's not an old woman! It's a man! “The spy!” Simon says. “Police! Come here!”`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-14", [
        {
          segments: [
            { text: "The dog likes", start: 0 },
            { text: "Simon and Samantha,", start: 1.71 },
            { text: "but he doesn’t", start: 4.12 },
            { text: "like the old", start: 5.83 },
            { text: "woman.", start: 7.48 },
          ],
          // Tradução
          translation: "O cachorro gosta de Simon e Samantha, mas não gosta da velhinha.",
        },
        {
          segments: [
            { text: "He takes her", start: 0 },
            { text: "coat in his", start: 1.65 },
            { text: "mouth and pulls", start: 3.24 },
            { text: "it.", start: 5.07 },
          ],
          // Tradução
          translation: "Ele pega o casaco dela com a boca e puxa.",
        },
        {
          segments: [
            { text: "The coat falls", start: 0 },
            { text: "to the ground.", start: 1.77 },
          ],
          // Tradução
          translation: "O casaco cai no chão.",
        },
        {
          segments: [
            { text: "The wind takes", start: 0 },
            { text: "the old woman’s", start: 1.77 },
            { text: "hat.", start: 3.54 },
          ],
          // Tradução
          translation: "O vento leva o chapéu da velhinha.",
        },
        {
          segments: [
            { text: "It falls into", start: 0 },
            { text: "the water.", start: 1.71 },
          ],
          // Tradução
          translation: "Ele cai na água.",
        },
        {
          segments: [
            { text: "Her hair falls", start: 0 },
            { text: "with the hat.", start: 1.77 },
          ],
          // Tradução
          translation: "O cabelo dela cai junto com o chapéu.",
        },
        {
          segments: [
            { text: "Simon and Samantha", start: 0 },
            { text: "look at the", start: 2.01 },
            { text: "old woman.", start: 3.6 },
          ],
          // Tradução
          translation: "Simon e Samantha olham para a velhinha.",
        },
        {
          segments: [
            { text: "It’s not an", start: 0 },
            { text: "old woman!", start: 1.53 },
          ],
          // Tradução
          translation: "Não é uma velhinha!",
        },
        {
          segments: [
            { text: "It’s a man!", start: 0 },
          ],
          // Tradução
          translation: "É um homem!",
        },
        {
          segments: [
            { text: "“The spy!” Simon", start: 0 },
            { text: "says.", start: 1.71 },
          ],
          // Tradução
          translation: "“O espião!” Simon diz.",
        },
        {
          segments: [
            { text: "“Police! Come here!”", start: 0 },
          ],
          // Tradução
          translation: "“Polícia! Venha aqui!”",
        },
      ]),
      // ANSWER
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
    },
    {
      id: "page-15",
      title: "Page 15",
      timestamp: "10:32",
      // LISTEN
      localMedia: `${localBase}/page-15.avif`,
      r2: `${imageBase}/page-15.avif`,
      imageAlt: "Simon explaining to the police where the letter is.",
      mediaPosition: "left",
      prose: `The police are very happy. “Thank you, Simon,” they say. “Now we have the spy. But the spy has a letter. The letter has names and addresses on it. We want the letter but we can't find it. Where is it? Do you know?” Simon looks at the dog. The dog looks at Simon. “There's the letter,” Simon says. “Where?” says the policeman. “It's in the dog,” Simon says.`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-15", [
        {
          segments: [
            { text: "The police are", start: 0 },
            { text: "very happy.", start: 1.77 },
          ],
          // Tradução
          translation: "Os policiais ficam muito felizes.",
        },
        {
          segments: [
            { text: "“Thank you, Simon,”", start: 0 },
            { text: "they say.", start: 1.83 },
          ],
          // Tradução
          translation: "“Obrigado, Simon”, eles dizem.",
        },
        {
          segments: [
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
          // Tradução
          translation: "“Agora temos o espião. Mas o espião tem uma carta. A carta tem nomes e endereços. Queremos a carta, mas não conseguimos encontrá-la. Onde ela está? Você sabe?”",
        },
        {
          segments: [
            { text: "Simon looks at", start: 0 },
            { text: "the dog.", start: 1.77 },
          ],
          // Tradução
          translation: "Simon olha para o cachorro.",
        },
        {
          segments: [
            { text: "The dog looks", start: 0 },
            { text: "at Simon.", start: 1.71 },
          ],
          // Tradução
          translation: "O cachorro olha para Simon.",
        },
        {
          segments: [
            { text: "“There’s the letter,”", start: 0 },
            { text: "Simon says.", start: 1.95 },
          ],
          // Tradução
          translation: "“A carta está ali”, Simon diz.",
        },
        {
          segments: [
            { text: "“Where?” says the", start: 0 },
            { text: "policeman.", start: 1.77 },
          ],
          // Tradução
          translation: "“Onde?” diz o policial.",
        },
        {
          segments: [
            { text: "“It’s in the", start: 0 },
            { text: "dog,” Simon says.", start: 1.53 },
          ],
          // Tradução
          translation: "“Está no cachorro”, Simon diz.",
        },
      ]),
      // ANSWER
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
