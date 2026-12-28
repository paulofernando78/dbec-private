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
        // Sentence 1
        {
          segments: [
            { text: "Simon Simple is", start: 0 },
            { text: "at the station.", start: 1.83 },
          ],
          translation: "Simon Simple está na estação.",
        },
        // Sentence 2
        {
          segments: [
            { text: "He is going", start: 0 },
            { text: "on a train.", start: 1.59 },
          ],
          translation: "Ele vai viajar de trem.",
        },
        // Sentence 3
        {
          segments: [
            { text: "There are policemen", start: 0 },
            { text: "at the station.", start: 2.07 },
          ],
          translation: "Tem policiais na estação.",
        },
        // Sentence 4
        {
          segments: [
            { text: "There are policemen", start: 0 },
            { text: "on the trains.", start: 2.07 },
          ],
          translation: "Tem policiais nos trens.",
        },
        // Sentence 5
        {
          segments: [
            { text: "They are all", start: 0 },
            { text: "working very hard.", start: 1.65 },
          ],
          translation: "Todos eles estão trabalhando muito.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“Why are the", start: 0 },
            { text: "police here?” Simon", start: 1.59 },
            { text: "asks a man.", start: 3.54 },
          ],
          translation: "“Por que a polícia está aqui?” Simon pergunta a um homem.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“Look,” the man", start: 0 },
            { text: "says.", start: 1.65 },
          ],
          translation: "“Olha só”, diz o homem.",
        },
        // Sentence 8
        {
          segments: [
            { text: "Simon looks at", start: 0 },
            { text: "the man’s newspaper.", start: 1.77 },
          ],
          translation: "Simon olha para o jornal do homem.",
        },
        // Sentence 9
        {
          segments: [
            { text: "“Do you know", start: 0 },
            { text: "this man?” he", start: 1.59 },
            { text: "reads.", start: 3.18 },
          ],
          translation: "“Você conhece este homem?”, ele lê.",
        },
        // Sentence 10
        {
          segments: [
            { text: "“He’s a spy!", start: 0 },
            { text: "Find him! Stop", start: 1.82 },
            { text: "him! Catch him!”", start: 3.53 },
          ],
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
        // Sentence 1
        {
          segments: [
            { text: "Simon looks at", start: 0 },
            { text: "the people in", start: 1.77 },
            { text: "the station.", start: 3.48 },
          ],
          translation: "Simon olha para as pessoas na estação.",
        },
        // Sentence 2
        {
          segments: [
            { text: "He can see", start: 0 },
            { text: "students in jeans,", start: 1.53 },
            { text: "and men in", start: 3.88 },
            { text: "suits.", start: 5.41 },
          ],
          translation: "Ele vê estudantes de jeans e homens de terno.",
        },
        // Sentence 3
        {
          segments: [
            { text: "He can see", start: 0 },
            { text: "families and children.", start: 1.53 },
          ],
          translation: "Ele vê famílias e crianças.",
        },
        // Sentence 4
        {
          segments: [
            { text: "He can’t see", start: 0 },
            { text: "any spies.", start: 1.59 },
          ],
          translation: "Ele não vê nenhum espião.",
        },
        // Sentence 5
        {
          segments: [
            { text: "Simon’s train goes", start: 0 },
            { text: "at 11.00, and", start: 1.95 },
            { text: "it is 10.57", start: 4.74 },
            { text: "now.", start: 7.47 },
          ],
          translation: "O trem de Simon parte às 11h, e agora são 10h57.",
        },
        // Sentence 6
        {
          segments: [
            { text: "Simon runs to", start: 0 },
            { text: "the train.", start: 1.71 },
          ],
          translation: "Simon corre para o trem.",
        },
        // Sentence 7
        {
          segments: [
            { text: "There is an", start: 0 },
            { text: "old woman with", start: 1.59 },
            { text: "an umbrella near", start: 3.36 },
            { text: "Simon.", start: 5.25 },
          ],
          translation: "Tem uma velhinha com um guarda-chuva perto de Simon.",
        },
        // Sentence 8
        {
          segments: [
            { text: "She is walking", start: 0 },
            { text: "very fast.", start: 1.77 },
          ],
          translation: "Ela está andando muito rápido.",
        },
        // Sentence 9
        {
          segments: [
            { text: "Simon doesn’t see", start: 0 },
            { text: "her.", start: 1.89 },
          ],
          translation: "Simon não a vê.",
        },
        // Sentence 10
        {
          segments: [
            { text: "He doesn’t see", start: 0 },
            { text: "her bag.", start: 1.71 },
          ],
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
        // Sentence 1
        {
          segments: [
            { text: "The old woman’s", start: 0 },
            { text: "bag hits Simon’s", start: 1.77 },
            { text: "foot.", start: 3.6 },
          ],
          translation: "A bolsa da velhinha bate no pé de Simon.",
        },
        // Sentence 2
        {
          segments: [
            { text: "Simon falls.", start: 0 },
          ],
          translation: "Simon cai.",
        },
        // Sentence 3
        {
          segments: [
            { text: "His bag opens.", start: 0 },
          ],
          translation: "A bolsa dele se abre.",
        },
        // Sentence 4
        {
          segments: [
            { text: "His things fall", start: 0 },
            { text: "to the ground.", start: 1.83 },
          ],
          translation: "As coisas dele caem no chão.",
        },
        // Sentence 5
        {
          segments: [
            { text: "The old woman’s", start: 0 },
            { text: "bag is open,", start: 1.77 },
            { text: "too.", start: 3.76 },
          ],
          translation: "A bolsa da velhinha também está aberta.",
        },
        // Sentence 6
        {
          segments: [
            { text: "A letter falls", start: 0 },
            { text: "out.", start: 1.77 },
          ],
          translation: "Uma carta cai para fora.",
        },
        // Sentence 7
        {
          segments: [
            { text: "Simon puts his", start: 0 },
            { text: "things into his", start: 1.77 },
            { text: "bag.", start: 3.6 },
          ],
          translation: "Simon guarda as coisas dele na bolsa.",
        },
        // Sentence 8
        {
          segments: [
            { text: "The old woman’s", start: 0 },
            { text: "letter is with", start: 1.77 },
            { text: "Simon’s things.", start: 3.54 },
          ],
          translation: "A carta da velhinha está junto com as coisas de Simon.",
        },
        // Sentence 9
        {
          segments: [
            { text: "Simon does not", start: 0 },
            { text: "see it.", start: 1.77 },
          ],
          translation: "Simon não percebe.",
        },
        // Sentence 10
        {
          segments: [
            { text: "He puts the", start: 0 },
            { text: "old woman’s letter", start: 1.59 },
            { text: "in his bag.", start: 3.54 },
          ],
          translation: "Ele guarda a carta da velhinha na bolsa.",
        },
        // Sentence 11
        {
          segments: [
            { text: "He closes his", start: 0 },
            { text: "bag and runs", start: 1.71 },
            { text: "to the train.", start: 3.36 },
          ],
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
        // Sentence 1
        {
          segments: [
            { text: "Simon sits down", start: 0 },
            { text: "in the train.", start: 1.83 },
          ],
          translation: "Simon se senta no trem.",
        },
        // Sentence 2
        {
          segments: [
            { text: "There is a", start: 0 },
            { text: "beautiful girl beside", start: 1.53 },
            { text: "him.", start: 3.72 },
          ],
          translation: "Tem uma garota linda ao lado dele.",
        },
        // Sentence 3
        {
          segments: [
            { text: "“Hello,” Simon says.", start: 0 },
          ],
          translation: "“Oi”, Simon diz.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“Hello,” the girl", start: 0 },
            { text: "says.", start: 1.77 },
          ],
          translation: "“Oi”, a garota diz.",
        },
        // Sentence 5
        {
          segments: [
            { text: "The old woman", start: 0 },
            { text: "is on the", start: 1.71 },
            { text: "train, too.", start: 3.18 },
          ],
          translation: "A velhinha também está no trem.",
        },
        // Sentence 6
        {
          segments: [
            { text: "She is looking", start: 0 },
            { text: "at Simon’s bag.", start: 1.77 },
          ],
          translation: "Ela está olhando para a bolsa de Simon.",
        },
        // Sentence 7
        {
          segments: [
            { text: "She wants her", start: 0 },
            { text: "letter.", start: 1.71 },
          ],
          translation: "Ela quer a carta dela.",
        },
        // Sentence 8
        {
          segments: [
            { text: "There are policemen", start: 0 },
            { text: "on the train.", start: 2.07 },
          ],
          translation: "Tem policiais no trem.",
        },
        // Sentence 9
        {
          segments: [
            { text: "They can’t find", start: 0 },
            { text: "the spy.", start: 1.77 },
          ],
          translation: "Eles não conseguem encontrar o espião.",
        },
        // Sentence 10
        {
          segments: [
            { text: "The old woman", start: 0 },
            { text: "sees the policemen.", start: 1.71 },
          ],
          translation: "A velhinha vê os policiais.",
        },
        // Sentence 11
        {
          segments: [
            { text: "She turns and", start: 0 },
            { text: "walks quickly down", start: 1.71 },
            { text: "the train.", start: 3.72 },
          ],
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
        // Sentence 1
        {
          segments: [
            { text: "Simon likes the", start: 0 },
            { text: "girl.", start: 1.83 },
          ],
          translation: "Simon gosta da garota.",
        },
        // Sentence 2
        {
          segments: [
            { text: "She likes him.", start: 0 },
          ],
          translation: "Ela gosta dele.",
        },
        // Sentence 3
        {
          segments: [
            { text: "“There’s a restaurant", start: 0 },
            { text: "on the train,”", start: 2.07 },
            { text: "Simon says.", start: 3.72 },
          ],
          translation: "“Tem um restaurante no trem”, Simon diz.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“Do you want", start: 0 },
            { text: "a cup of", start: 1.59 },
            { text: "coffee?”", start: 3 },
          ],
          translation: "“Você quer uma xícara de café?”",
        },
        // Sentence 5
        {
          segments: [
            { text: "“Yes, please,” the", start: 0 },
            { text: "girl says.", start: 1.77 },
          ],
          translation: "“Sim, por favor”, a garota diz.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“OK, wait here,”", start: 0 },
            { text: "Simon says.", start: 1.65 },
          ],
          translation: "“Tá bom, espera aqui”, Simon diz.",
        },
        // Sentence 7
        {
          segments: [
            { text: "Simon takes his", start: 0 },
            { text: "bag and goes", start: 1.83 },
            { text: "to the restaurant.", start: 3.48 },
          ],
          translation: "Simon pega a bolsa e vai para o restaurante.",
        },
        // Sentence 8
        {
          segments: [
            { text: "The old woman", start: 0 },
            { text: "is waiting for", start: 1.71 },
            { text: "him.", start: 3.48 },
          ],
          translation: "A velhinha está esperando por ele.",
        },
        // Sentence 9
        {
          segments: [
            { text: "Simon doesn’t see", start: 0 },
            { text: "her.", start: 1.89 },
          ],
          translation: "Simon não a vê.",
        },
        // Sentence 10
        {
          segments: [
            { text: "He doesn’t see", start: 0 },
            { text: "her foot.", start: 1.71 },
          ],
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
        // Sentence 1
        {
          segments: [
            { text: "The train is", start: 0 },
            { text: "going fast.", start: 1.65 },
          ],
          translation: "O trem está andando rápido.",
        },
        // Sentence 2
        {
          segments: [
            { text: "Simon falls.", start: 0 },
          ],
          translation: "Simon cai.",
        },
        // Sentence 3
        {
          segments: [
            { text: "The old woman", start: 0 },
            { text: "falls, too.", start: 1.71 },
          ],
          translation: "A velhinha cai também.",
        },
        // Sentence 4
        {
          segments: [
            { text: "She sits down", start: 0 },
            { text: "on the floor.", start: 1.71 },
          ],
          translation: "Ela se senta no chão.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“Oh, I’m sorry,”", start: 0 },
            { text: "Simon says.", start: 1.59 },
          ],
          translation: "“Ah, desculpa”, Simon diz.",
        },
        // Sentence 6
        {
          segments: [
            { text: "He helps the", start: 0 },
            { text: "old woman.", start: 1.65 },
          ],
          translation: "Ele ajuda a velhinha.",
        },
        // Sentence 7
        {
          segments: [
            { text: "Simon sees the", start: 0 },
            { text: "old woman’s shoes.", start: 1.77 },
          ],
          translation: "Simon vê os sapatos da velhinha.",
        },
        // Sentence 8
        {
          segments: [
            { text: "He looks at", start: 0 },
            { text: "her shoes, and", start: 1.59 },
            { text: "he looks at", start: 3.3 },
            { text: "her face.", start: 4.89 },
          ],
          translation: "Ele olha para os sapatos dela e depois para o rosto dela.",
        },
        // Sentence 9
        {
          segments: [
            { text: "“They’re not women’s", start: 0 },
            { text: "shoes,” Simon thinks.", start: 1.95 },
          ],
          translation: "“Esses não são sapatos de mulher”, Simon pensa.",
        },
        // Sentence 10
        {
          segments: [
            { text: "Simon buys the", start: 0 },
            { text: "coffee and goes", start: 1.77 },
            { text: "back to the", start: 3.6 },
            { text: "girl.", start: 5.19 },
          ],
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
        // Sentence 1
        {
          segments: [
            { text: "The train stops.", start: 0 },
          ],
          translation: "O trem para.",
        },
        // Sentence 2
        {
          segments: [
            { text: "Simon and the", start: 0 },
            { text: "girl are going", start: 1.71 },
            { text: "on a boat", start: 3.48 },
            { text: "now.", start: 4.95 },
          ],
          translation: "Agora Simon e a garota vão andar de barco.",
        },
        // Sentence 3
        {
          segments: [
            { text: "They walk from", start: 0 },
            { text: "the train to", start: 1.77 },
            { text: "the boat.", start: 3.42 },
          ],
          translation: "Eles vão do trem até o barco a pé.",
        },
        // Sentence 4
        {
          segments: [
            { text: "There are policemen", start: 0 },
            { text: "here, too.", start: 2.07 },
          ],
          translation: "Tem policiais aqui também.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“What do they", start: 0 },
            { text: "want?” the girl", start: 1.65 },
            { text: "asks.", start: 3.36 },
          ],
          translation: "“O que eles querem?” a garota pergunta.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“There’s a spy,”", start: 0 },
            { text: "Simon says.", start: 1.65 },
          ],
          translation: "“Tem um espião”, Simon diz.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“A spy?” the", start: 0 },
            { text: "girl says.", start: 1.47 },
          ],
          translation: "“Um espião?” a garota diz.",
        },
        // Sentence 8
        {
          segments: [
            { text: "“I can’t see", start: 0 },
            { text: "any spies.”", start: 1.53 },
          ],
          translation: "“Não vejo espião nenhum.”",
        },
        // Sentence 9
        {
          segments: [
            { text: "Simon looks, too.", start: 0 },
          ],
          translation: "Simon também olha.",
        },
        // Sentence 10
        {
          segments: [
            { text: "He sees families", start: 0 },
            { text: "and students.", start: 1.89 },
          ],
          translation: "Ele vê famílias e estudantes.",
        },
        // Sentence 11
        {
          segments: [
            { text: "He sees the", start: 0 },
            { text: "old woman.", start: 1.59 },
          ],
          translation: "Ele vê a velhinha.",
        },
        // Sentence 12
        {
          segments: [
            { text: "“No,” Simon says.", start: 0 },
          ],
          translation: "“Não”, Simon diz.",
        },
        // Sentence 13
        {
          segments: [
            { text: "“I can’t see", start: 0 },
            { text: "any spies.”", start: 1.53 },
          ],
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
        // Sentence 1
        {
          segments: [
            { text: "It is a", start: 0 },
            { text: "beautiful day.", start: 1.35 },
          ],
          translation: "É um dia lindo.",
        },
        // Sentence 2
        {
          segments: [
            { text: "The sun is", start: 0 },
            { text: "shining and the", start: 1.53 },
            { text: "water is blue.", start: 3.36 },
          ],
          translation: "O sol está brilhando e a água está azul.",
        },
        // Sentence 3
        {
          segments: [
            { text: "Simon and the", start: 0 },
            { text: "girl sit near", start: 1.71 },
            { text: "the water and", start: 3.42 },
            { text: "wait.", start: 5.13 },
          ],
          translation: "Simon e a garota se sentam perto da água e esperam.",
        },
        // Sentence 4
        {
          segments: [
            { text: "The boat is", start: 0 },
            { text: "coming.", start: 1.59 },
          ],
          translation: "O barco está chegando.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“What’s your name?”", start: 0 },
            { text: "Simon asks.", start: 1.83 },
          ],
          translation: "“Qual é o seu nome?” Simon pergunta.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“Samantha,” the girl", start: 0 },
            { text: "says.", start: 1.95 },
          ],
          translation: "“Samantha”, a garota diz.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“Oh,” Simon says.", start: 0 },
          ],
          translation: "“Ah”, Simon diz.",
        },
        // Sentence 8
        {
          segments: [
            { text: "“My name’s Simon.", start: 0 },
            { text: "Simon and Samantha.", start: 2.12 },
            { text: "That’s nice.”", start: 4.48 },
          ],
          translation: "“Meu nome é Simon. Simon e Samantha. Que legal.”",
        },
        // Sentence 9
        {
          segments: [
            { text: "Simon and Samantha", start: 0 },
            { text: "are talking.", start: 2.01 },
          ],
          translation: "Simon e Samantha estão conversando.",
        },
        // Sentence 10
        {
          segments: [
            { text: "They don’t see", start: 0 },
            { text: "the old woman.", start: 1.71 },
          ],
          translation: "Eles não veem a velhinha.",
        },
        // Sentence 11
        {
          segments: [
            { text: "They don’t see", start: 0 },
            { text: "her umbrella.", start: 1.71 },
          ],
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
        // Sentence 1
        {
          segments: [
            { text: "“Look out!” a", start: 0 },
            { text: "man shouts.", start: 1.53 },
          ],
          translation: "“Cuidado!” um homem grita.",
        },
        // Sentence 2
        {
          segments: [
            { text: "“There’s a lorry!”", start: 0 },
          ],
          translation: "“Tem um caminhão!”",
        },
        // Sentence 3
        {
          segments: [
            { text: "Simon and Samantha", start: 0 },
            { text: "look.", start: 2.01 },
          ],
          translation: "Simon e Samantha olham.",
        },
        // Sentence 4
        {
          segments: [
            { text: "A lorry is", start: 0 },
            { text: "coming down the", start: 1.53 },
            { text: "road very fast.", start: 3.36 },
          ],
          translation: "Um caminhão vem descendo a rua muito rápido.",
        },
        // Sentence 5
        {
          segments: [
            { text: "They jump back.", start: 0 },
          ],
          translation: "Eles pulam para trás.",
        },
        // Sentence 6
        {
          segments: [
            { text: "The old woman", start: 0 },
            { text: "jumps back, too.", start: 1.71 },
          ],
          translation: "A velhinha pula para trás também.",
        },
        // Sentence 7
        {
          segments: [
            { text: "Simon sees her", start: 0 },
            { text: "trousers.", start: 1.77 },
          ],
          translation: "Simon vê as calças dela.",
        },
        // Sentence 8
        {
          segments: [
            { text: "“They’re not women’s", start: 0 },
            { text: "trousers,” Simon thinks.", start: 1.95 },
          ],
          translation: "“Essas não são calças de mulher”, Simon pensa.",
        },
        // Sentence 9
        {
          segments: [
            { text: "“Come on, Simon,", start: 0 },
            { text: "the boat’s here,”", start: 2.11 },
            { text: "Samantha says.", start: 3.88 },
          ],
          translation: "“Vem, Simon, o barco chegou”, Samantha diz.",
        },
        // Sentence 10
        {
          segments: [
            { text: "Simon and Samantha", start: 0 },
            { text: "get on the", start: 2.01 },
            { text: "boat.", start: 3.54 },
          ],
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
        // Sentence 1
        {
          segments: [
            { text: "Simon opens his", start: 0 },
            { text: "bag and takes", start: 1.83 },
            { text: "his lunch out.", start: 3.54 },
          ],
          translation: "Simon abre a bolsa e tira o lanche.",
        },
        // Sentence 2
        {
          segments: [
            { text: "He takes the", start: 0 },
            { text: "old woman’s letter", start: 1.65 },
            { text: "out, too, but", start: 3.6 },
            { text: "he doesn’t see", start: 5.19 },
            { text: "it.", start: 6.9 },
          ],
          translation: "Ele também tira a carta da velhinha, mas não a vê.",
        },
        // Sentence 3
        {
          segments: [
            { text: "“Do you want", start: 0 },
            { text: "a sandwich?” Simon", start: 1.59 },
            { text: "asks Samantha.", start: 3.48 },
          ],
          translation: "“Você quer um sanduíche?” Simon pergunta a Samantha.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“Yes, please,” Samantha", start: 0 },
            { text: "says.", start: 2.07 },
          ],
          translation: "“Sim, por favor”, Samantha diz.",
        },
        // Sentence 5
        {
          segments: [
            { text: "She takes her", start: 0 },
            { text: "lunch out of", start: 1.71 },
            { text: "her bag.", start: 3.36 },
          ],
          translation: "Ela tira o lanche da bolsa.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“Do you want", start: 0 },
            { text: "an apple?” she", start: 1.59 },
            { text: "says.", start: 3.24 },
          ],
          translation: "“Você quer uma maçã?” ela diz.",
        },
        // Sentence 7
        {
          segments: [
            { text: "The old woman", start: 0 },
            { text: "is behind them.", start: 1.71 },
          ],
          translation: "A velhinha está atrás deles.",
        },
        // Sentence 8
        {
          segments: [
            { text: "Simon and Samantha", start: 0 },
            { text: "don’t see her.", start: 2.01 },
          ],
          translation: "Simon e Samantha não a veem.",
        },
        // Sentence 9
        {
          segments: [
            { text: "They don’t see", start: 0 },
            { text: "her hand.", start: 1.71 },
          ],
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
        // Sentence 1
        {
          segments: [
            { text: "The boat is", start: 0 },
            { text: "going fast now.", start: 1.59 },
          ],
          translation: "O barco está indo rápido agora.",
        },
        // Sentence 2
        {
          segments: [
            { text: "The wind is", start: 0 },
            { text: "strong.", start: 1.59 },
          ],
          translation: "O vento está forte.",
        },
        // Sentence 3
        {
          segments: [
            { text: "Samantha’s hair goes", start: 0 },
            { text: "in her eyes.", start: 2.07 },
          ],
          translation: "O cabelo de Samantha cai nos olhos dela.",
        },
        // Sentence 4
        {
          segments: [
            { text: "The wind takes", start: 0 },
            { text: "the old woman’s", start: 1.77 },
            { text: "letter.", start: 3.54 },
          ],
          translation: "O vento leva a carta da velhinha.",
        },
        // Sentence 5
        {
          segments: [
            { text: "The letter flies", start: 0 },
            { text: "along the boat.", start: 1.89 },
          ],
          translation: "A carta voa pelo barco.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“What’s that paper?”", start: 0 },
            { text: "Samantha says.", start: 1.89 },
          ],
          translation: "“Que papel é esse?” Samantha diz.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“Is it your", start: 0 },
            { text: "boat ticket?”", start: 1.53 },
          ],
          translation: "“É o seu bilhete do barco?”",
        },
        // Sentence 8
        {
          segments: [
            { text: "“I don’t know,”", start: 0 },
            { text: "Simon says.", start: 1.59 },
          ],
          translation: "“Não sei”, Simon diz.",
        },
        // Sentence 9
        {
          segments: [
            { text: "Simon runs.", start: 0 },
          ],
          translation: "Simon corre.",
        },
        // Sentence 10
        {
          segments: [
            { text: "He wants his", start: 0 },
            { text: "ticket.", start: 1.65 },
          ],
          translation: "Ele quer o bilhete dele.",
        },
        // Sentence 11
        {
          segments: [
            { text: "The old woman", start: 0 },
            { text: "runs, too.", start: 1.71 },
          ],
          translation: "A velhinha corre também.",
        },
        // Sentence 12
        {
          segments: [
            { text: "She wants her", start: 0 },
            { text: "letter.", start: 1.71 },
          ],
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
        // Sentence 1
        {
          segments: [
            { text: "Simon and the", start: 0 },
            { text: "old woman run", start: 1.71 },
            { text: "fast.", start: 3.42 },
          ],
          translation: "Simon e a velhinha correm rápido.",
        },
        // Sentence 2
        {
          segments: [
            { text: "They are near", start: 0 },
            { text: "the paper now.", start: 1.71 },
          ],
          translation: "Eles estão perto do papel agora.",
        },
        // Sentence 3
        {
          segments: [
            { text: "“Woof!”", start: 0 },
          ],
          translation: "“Au!”",
        },
        // Sentence 4
        {
          segments: [
            { text: "“What is that?", start: 0 },
            { text: "It’s a dog!”", start: 2 },
          ],
          translation: "“O que é isso? É um cachorro!”",
        },
        // Sentence 5
        {
          segments: [
            { text: "He’s running very", start: 0 },
            { text: "fast.", start: 1.89 },
          ],
          translation: "Ele está correndo muito rápido.",
        },
        // Sentence 6
        {
          segments: [
            { text: "He runs to", start: 0 },
            { text: "the paper and", start: 1.53 },
            { text: "catches it in", start: 3.24 },
            { text: "his mouth.", start: 4.95 },
          ],
          translation: "Ele corre até o papel e o pega com a boca.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“My ticket!” Simon", start: 0 },
            { text: "says.", start: 1.83 },
          ],
          translation: "“Meu bilhete!” Simon diz.",
        },
        // Sentence 8
        {
          segments: [
            { text: "“My letter!” the", start: 0 },
            { text: "old woman says.", start: 1.71 },
          ],
          translation: "“Minha carta!” a velhinha diz.",
        },
        // Sentence 9
        {
          segments: [
            { text: "The dog runs", start: 0 },
            { text: "along the boat.", start: 1.65 },
          ],
          translation: "O cachorro corre pelo barco.",
        },
        // Sentence 10
        {
          segments: [
            { text: "“Catch the dog!”", start: 0 },
            { text: "Simon says.", start: 1.71 },
          ],
          translation: "“Pega o cachorro!” Simon diz.",
        },
        // Sentence 11
        {
          segments: [
            { text: "“Stop him!” says", start: 0 },
            { text: "the old woman.", start: 1.71 },
          ],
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
        // Sentence 1
        {
          segments: [
            { text: "The dog is", start: 0 },
            { text: "happy.", start: 1.53 },
          ],
          translation: "O cachorro está feliz.",
        },
        // Sentence 2
        {
          segments: [
            { text: "He can run", start: 0 },
            { text: "fast.", start: 1.53 },
          ],
          translation: "Ele consegue correr rápido.",
        },
        // Sentence 3
        {
          segments: [
            { text: "He’s playing a", start: 0 },
            { text: "game with Simon", start: 1.71 },
            { text: "and the old", start: 3.54 },
            { text: "woman.", start: 5.13 },
          ],
          translation: "Ele está jogando um jogo com Simon e a velhinha.",
        },
        // Sentence 4
        {
          segments: [
            { text: "He doesn’t see", start: 0 },
            { text: "Samantha.", start: 1.71 },
          ],
          translation: "Ele não vê Samantha.",
        },
        // Sentence 5
        {
          segments: [
            { text: "Samantha jumps up", start: 0 },
            { text: "and catches him.", start: 1.95 },
          ],
          translation: "Samantha pula e o pega.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“I’ve got him,", start: 0 },
            { text: "Simon,” Samantha says.", start: 1.99 },
          ],
          translation: "“Peguei ele, Simon”, Samantha diz.",
        },
        // Sentence 7
        {
          segments: [
            { text: "Simon and the", start: 0 },
            { text: "old woman run", start: 1.71 },
            { text: "to Samantha.", start: 3.42 },
          ],
          translation: "Simon e a velhinha correm até Samantha.",
        },
        // Sentence 8
        {
          segments: [
            { text: "The paper’s in", start: 0 },
            { text: "the dog’s mouth.", start: 1.71 },
          ],
          translation: "O papel está na boca do cachorro.",
        },
        // Sentence 9
        {
          segments: [
            { text: "Simon looks at", start: 0 },
            { text: "it.", start: 1.77 },
          ],
          translation: "Simon olha para o papel.",
        },
        // Sentence 10
        {
          segments: [
            { text: "“That’s not my", start: 0 },
            { text: "ticket,” he says.", start: 1.65 },
          ],
          translation: "“Esse não é o meu bilhete”, ele diz.",
        },
        // Sentence 11
        {
          segments: [
            { text: "“No,” the old", start: 0 },
            { text: "woman says.", start: 1.53 },
          ],
          translation: "“Não”, a velhinha diz.",
        },
        // Sentence 12
        {
          segments: [
            { text: "“It’s my letter.”", start: 0 },
          ],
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
        // Sentence 1
        {
          segments: [
            { text: "The dog likes", start: 0 },
            { text: "Simon and Samantha,", start: 1.71 },
            { text: "but he doesn’t", start: 4.12 },
            { text: "like the old", start: 5.83 },
            { text: "woman.", start: 7.48 },
          ],
          translation: "O cachorro gosta de Simon e Samantha, mas não gosta da velhinha.",
        },
        // Sentence 2
        {
          segments: [
            { text: "He takes her", start: 0 },
            { text: "coat in his", start: 1.65 },
            { text: "mouth and pulls", start: 3.24 },
            { text: "it.", start: 5.07 },
          ],
          translation: "Ele pega o casaco dela com a boca e puxa.",
        },
        // Sentence 3
        {
          segments: [
            { text: "The coat falls", start: 0 },
            { text: "to the ground.", start: 1.77 },
          ],
          translation: "O casaco cai no chão.",
        },
        // Sentence 4
        {
          segments: [
            { text: "The wind takes", start: 0 },
            { text: "the old woman’s", start: 1.77 },
            { text: "hat.", start: 3.54 },
          ],
          translation: "O vento leva o chapéu da velhinha.",
        },
        // Sentence 5
        {
          segments: [
            { text: "It falls into", start: 0 },
            { text: "the water.", start: 1.71 },
          ],
          translation: "Ele cai na água.",
        },
        // Sentence 6
        {
          segments: [
            { text: "Her hair falls", start: 0 },
            { text: "with the hat.", start: 1.77 },
          ],
          translation: "O cabelo dela cai junto com o chapéu.",
        },
        // Sentence 7
        {
          segments: [
            { text: "Simon and Samantha", start: 0 },
            { text: "look at the", start: 2.01 },
            { text: "old woman.", start: 3.6 },
          ],
          translation: "Simon e Samantha olham para a velhinha.",
        },
        // Sentence 8
        {
          segments: [
            { text: "It’s not an", start: 0 },
            { text: "old woman!", start: 1.53 },
          ],
          translation: "Não é uma velhinha!",
        },
        // Sentence 9
        {
          segments: [
            { text: "It’s a man!", start: 0 },
          ],
          translation: "É um homem!",
        },
        // Sentence 10
        {
          segments: [
            { text: "“The spy!” Simon", start: 0 },
            { text: "says.", start: 1.71 },
          ],
          translation: "“O espião!” Simon diz.",
        },
        // Sentence 11
        {
          segments: [
            { text: "“Police! Come here!”", start: 0 },
          ],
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
        // Sentence 1
        {
          segments: [
            { text: "The police are", start: 0 },
            { text: "very happy.", start: 1.77 },
          ],
          translation: "Os policiais ficam muito felizes.",
        },
        // Sentence 2
        {
          segments: [
            { text: "“Thank you, Simon,”", start: 0 },
            { text: "they say.", start: 1.83 },
          ],
          translation: "“Obrigado, Simon”, eles dizem.",
        },
        // Sentence 3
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
          translation: "“Agora temos o espião. Mas o espião tem uma carta. A carta tem nomes e endereços. Queremos a carta, mas não conseguimos encontrá-la. Onde ela está? Você sabe?”",
        },
        // Sentence 4
        {
          segments: [
            { text: "Simon looks at", start: 0 },
            { text: "the dog.", start: 1.77 },
          ],
          translation: "Simon olha para o cachorro.",
        },
        // Sentence 5
        {
          segments: [
            { text: "The dog looks", start: 0 },
            { text: "at Simon.", start: 1.71 },
          ],
          translation: "O cachorro olha para Simon.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“There’s the letter,”", start: 0 },
            { text: "Simon says.", start: 1.95 },
          ],
          translation: "“A carta está ali”, Simon diz.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“Where?” says the", start: 0 },
            { text: "policeman.", start: 1.77 },
          ],
          translation: "“Onde?” diz o policial.",
        },
        // Sentence 8
        {
          segments: [
            { text: "“It’s in the", start: 0 },
            { text: "dog,” Simon says.", start: 1.53 },
          ],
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
