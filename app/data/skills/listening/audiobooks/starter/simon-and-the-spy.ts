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
            { word: "Simon" },
            { word: "Simple" },
            { word: "is" },
            { word: "at" },
            { word: "the" },
            { word: "station." },
          ],
          translation: "Simon Simple está na estação.",
        },
        // Sentence 2
        {
          segments: [
            { word: "He" },
            { word: "is" },
            { word: "going" },
            { word: "on" },
            { word: "a" },
            { word: "train." },
          ],
          translation: "Ele vai viajar de trem.",
        },
        // Sentence 3
        {
          segments: [
            { word: "There" },
            { word: "are" },
            { word: "policemen" },
            { word: "at" },
            { word: "the" },
            { word: "station." },
          ],
          translation: "Tem policiais na estação.",
        },
        // Sentence 4
        {
          segments: [
            { word: "There" },
            { word: "are" },
            { word: "policemen" },
            { word: "on" },
            { word: "the" },
            { word: "trains." },
          ],
          translation: "Tem policiais nos trens.",
        },
        // Sentence 5
        {
          segments: [
            { word: "They" },
            { word: "are" },
            { word: "all" },
            { word: "working" },
            { word: "very" },
            { word: "hard." },
          ],
          translation: "Todos eles estão trabalhando muito.",
        },
        // Sentence 6
        {
          segments: [
            { word: "“Why" },
            { word: "are" },
            { word: "the" },
            { word: "police" },
            { word: "here?”" },
            { word: "Simon" },
            { word: "asks" },
            { word: "a" },
            { word: "man." },
          ],
          translation: "“Por que a polícia está aqui?” Simon pergunta a um homem.",
        },
        // Sentence 7
        {
          segments: [
            { word: "“Look,”" },
            { word: "the" },
            { word: "man" },
            { word: "says." },
          ],
          translation: "“Olha só”, diz o homem.",
        },
        // Sentence 8
        {
          segments: [
            { word: "Simon" },
            { word: "looks" },
            { word: "at" },
            { word: "the" },
            { word: "man’s" },
            { word: "newspaper." },
          ],
          translation: "Simon olha para o jornal do homem.",
        },
        // Sentence 9
        {
          segments: [
            { word: "“Do" },
            { word: "you" },
            { word: "know" },
            { word: "this" },
            { word: "man?”" },
            { word: "he" },
            { word: "reads." },
          ],
          translation: "“Você conhece este homem?”, ele lê.",
        },
        // Sentence 10
        {
          segments: [
            { word: "“He’s" },
            { word: "a" },
            { word: "spy!" },
            { word: "Find" },
            { word: "him!" },
            { word: "Stop" },
            { word: "him!" },
            { word: "Catch" },
            { word: "him!”" },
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
            { word: "Simon" },
            { word: "looks" },
            { word: "at" },
            { word: "the" },
            { word: "people" },
            { word: "in" },
            { word: "the" },
            { word: "station." },
          ],
          translation: "Simon olha para as pessoas na estação.",
        },
        // Sentence 2
        {
          segments: [
            { word: "He" },
            { word: "can" },
            { word: "see" },
            { word: "students" },
            { word: "in" },
            { word: "jeans," },
            { word: "and" },
            { word: "men" },
            { word: "in" },
            { word: "suits." },
          ],
          translation: "Ele vê estudantes de jeans e homens de terno.",
        },
        // Sentence 3
        {
          segments: [
            { word: "He" },
            { word: "can" },
            { word: "see" },
            { word: "families" },
            { word: "and" },
            { word: "children." },
          ],
          translation: "Ele vê famílias e crianças.",
        },
        // Sentence 4
        {
          segments: [
            { word: "He" },
            { word: "can’t" },
            { word: "see" },
            { word: "any" },
            { word: "spies." },
          ],
          translation: "Ele não vê nenhum espião.",
        },
        // Sentence 5
        {
          segments: [
            { word: "Simon’s" },
            { word: "train" },
            { word: "goes" },
            { word: "at" },
            { word: "11.00," },
            { word: "and" },
            { word: "it" },
            { word: "is" },
            { word: "10.57" },
            { word: "now." },
          ],
          translation: "O trem de Simon parte às 11h, e agora são 10h57.",
        },
        // Sentence 6
        {
          segments: [
            { word: "Simon" },
            { word: "runs" },
            { word: "to" },
            { word: "the" },
            { word: "train." },
          ],
          translation: "Simon corre para o trem.",
        },
        // Sentence 7
        {
          segments: [
            { word: "There" },
            { word: "is" },
            { word: "an" },
            { word: "old" },
            { word: "woman" },
            { word: "with" },
            { word: "an" },
            { word: "umbrella" },
            { word: "near" },
            { word: "Simon." },
          ],
          translation: "Tem uma velhinha com um guarda-chuva perto de Simon.",
        },
        // Sentence 8
        {
          segments: [
            { word: "She" },
            { word: "is" },
            { word: "walking" },
            { word: "very" },
            { word: "fast." },
          ],
          translation: "Ela está andando muito rápido.",
        },
        // Sentence 9
        {
          segments: [
            { word: "Simon" },
            { word: "doesn’t" },
            { word: "see" },
            { word: "her." },
          ],
          translation: "Simon não a vê.",
        },
        // Sentence 10
        {
          segments: [
            { word: "He" },
            { word: "doesn’t" },
            { word: "see" },
            { word: "her" },
            { word: "bag." },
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
            { word: "The" },
            { word: "old" },
            { word: "woman’s" },
            { word: "bag" },
            { word: "hits" },
            { word: "Simon’s" },
            { word: "foot." },
          ],
          translation: "A bolsa da velhinha bate no pé de Simon.",
        },
        // Sentence 2
        {
          segments: [
            { word: "Simon" },
            { word: "falls." },
          ],
          translation: "Simon cai.",
        },
        // Sentence 3
        {
          segments: [
            { word: "His" },
            { word: "bag" },
            { word: "opens." },
          ],
          translation: "A bolsa dele se abre.",
        },
        // Sentence 4
        {
          segments: [
            { word: "His" },
            { word: "things" },
            { word: "fall" },
            { word: "to" },
            { word: "the" },
            { word: "ground." },
          ],
          translation: "As coisas dele caem no chão.",
        },
        // Sentence 5
        {
          segments: [
            { word: "The" },
            { word: "old" },
            { word: "woman’s" },
            { word: "bag" },
            { word: "is" },
            { word: "open," },
            { word: "too." },
          ],
          translation: "A bolsa da velhinha também está aberta.",
        },
        // Sentence 6
        {
          segments: [
            { word: "A" },
            { word: "letter" },
            { word: "falls" },
            { word: "out." },
          ],
          translation: "Uma carta cai para fora.",
        },
        // Sentence 7
        {
          segments: [
            { word: "Simon" },
            { word: "puts" },
            { word: "his" },
            { word: "things" },
            { word: "into" },
            { word: "his" },
            { word: "bag." },
          ],
          translation: "Simon guarda as coisas dele na bolsa.",
        },
        // Sentence 8
        {
          segments: [
            { word: "The" },
            { word: "old" },
            { word: "woman’s" },
            { word: "letter" },
            { word: "is" },
            { word: "with" },
            { word: "Simon’s" },
            { word: "things." },
          ],
          translation: "A carta da velhinha está junto com as coisas de Simon.",
        },
        // Sentence 9
        {
          segments: [
            { word: "Simon" },
            { word: "does" },
            { word: "not" },
            { word: "see" },
            { word: "it." },
          ],
          translation: "Simon não percebe.",
        },
        // Sentence 10
        {
          segments: [
            { word: "He" },
            { word: "puts" },
            { word: "the" },
            { word: "old" },
            { word: "woman’s" },
            { word: "letter" },
            { word: "in" },
            { word: "his" },
            { word: "bag." },
          ],
          translation: "Ele guarda a carta da velhinha na bolsa.",
        },
        // Sentence 11
        {
          segments: [
            { word: "He" },
            { word: "closes" },
            { word: "his" },
            { word: "bag" },
            { word: "and" },
            { word: "runs" },
            { word: "to" },
            { word: "the" },
            { word: "train." },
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
            { word: "Simon" },
            { word: "sits" },
            { word: "down" },
            { word: "in" },
            { word: "the" },
            { word: "train." },
          ],
          translation: "Simon se senta no trem.",
        },
        // Sentence 2
        {
          segments: [
            { word: "There" },
            { word: "is" },
            { word: "a" },
            { word: "beautiful" },
            { word: "girl" },
            { word: "beside" },
            { word: "him." },
          ],
          translation: "Tem uma garota linda ao lado dele.",
        },
        // Sentence 3
        {
          segments: [
            { word: "“Hello,”" },
            { word: "Simon" },
            { word: "says." },
          ],
          translation: "“Oi”, Simon diz.",
        },
        // Sentence 4
        {
          segments: [
            { word: "“Hello,”" },
            { word: "the" },
            { word: "girl" },
            { word: "says." },
          ],
          translation: "“Oi”, a garota diz.",
        },
        // Sentence 5
        {
          segments: [
            { word: "The" },
            { word: "old" },
            { word: "woman" },
            { word: "is" },
            { word: "on" },
            { word: "the" },
            { word: "train," },
            { word: "too." },
          ],
          translation: "A velhinha também está no trem.",
        },
        // Sentence 6
        {
          segments: [
            { word: "She" },
            { word: "is" },
            { word: "looking" },
            { word: "at" },
            { word: "Simon’s" },
            { word: "bag." },
          ],
          translation: "Ela está olhando para a bolsa de Simon.",
        },
        // Sentence 7
        {
          segments: [
            { word: "She" },
            { word: "wants" },
            { word: "her" },
            { word: "letter." },
          ],
          translation: "Ela quer a carta dela.",
        },
        // Sentence 8
        {
          segments: [
            { word: "There" },
            { word: "are" },
            { word: "policemen" },
            { word: "on" },
            { word: "the" },
            { word: "train." },
          ],
          translation: "Tem policiais no trem.",
        },
        // Sentence 9
        {
          segments: [
            { word: "They" },
            { word: "can’t" },
            { word: "find" },
            { word: "the" },
            { word: "spy." },
          ],
          translation: "Eles não conseguem encontrar o espião.",
        },
        // Sentence 10
        {
          segments: [
            { word: "The" },
            { word: "old" },
            { word: "woman" },
            { word: "sees" },
            { word: "the" },
            { word: "policemen." },
          ],
          translation: "A velhinha vê os policiais.",
        },
        // Sentence 11
        {
          segments: [
            { word: "She" },
            { word: "turns" },
            { word: "and" },
            { word: "walks" },
            { word: "quickly" },
            { word: "down" },
            { word: "the" },
            { word: "train." },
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
            { word: "Simon" },
            { word: "likes" },
            { word: "the" },
            { word: "girl." },
          ],
          translation: "Simon gosta da garota.",
        },
        // Sentence 2
        {
          segments: [
            { word: "She" },
            { word: "likes" },
            { word: "him." },
          ],
          translation: "Ela gosta dele.",
        },
        // Sentence 3
        {
          segments: [
            { word: "“There’s" },
            { word: "a" },
            { word: "restaurant" },
            { word: "on" },
            { word: "the" },
            { word: "train,”" },
            { word: "Simon" },
            { word: "says." },
          ],
          translation: "“Tem um restaurante no trem”, Simon diz.",
        },
        // Sentence 4
        {
          segments: [
            { word: "“Do" },
            { word: "you" },
            { word: "want" },
            { word: "a" },
            { word: "cup" },
            { word: "of" },
            { word: "coffee?”" },
          ],
          translation: "“Você quer uma xícara de café?”",
        },
        // Sentence 5
        {
          segments: [
            { word: "“Yes," },
            { word: "please,”" },
            { word: "the" },
            { word: "girl" },
            { word: "says." },
          ],
          translation: "“Sim, por favor”, a garota diz.",
        },
        // Sentence 6
        {
          segments: [
            { word: "“OK," },
            { word: "wait" },
            { word: "here,”" },
            { word: "Simon" },
            { word: "says." },
          ],
          translation: "“Tá bom, espera aqui”, Simon diz.",
        },
        // Sentence 7
        {
          segments: [
            { word: "Simon" },
            { word: "takes" },
            { word: "his" },
            { word: "bag" },
            { word: "and" },
            { word: "goes" },
            { word: "to" },
            { word: "the" },
            { word: "restaurant." },
          ],
          translation: "Simon pega a bolsa e vai para o restaurante.",
        },
        // Sentence 8
        {
          segments: [
            { word: "The" },
            { word: "old" },
            { word: "woman" },
            { word: "is" },
            { word: "waiting" },
            { word: "for" },
            { word: "him." },
          ],
          translation: "A velhinha está esperando por ele.",
        },
        // Sentence 9
        {
          segments: [
            { word: "Simon" },
            { word: "doesn’t" },
            { word: "see" },
            { word: "her." },
          ],
          translation: "Simon não a vê.",
        },
        // Sentence 10
        {
          segments: [
            { word: "He" },
            { word: "doesn’t" },
            { word: "see" },
            { word: "her" },
            { word: "foot." },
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
            { word: "The" },
            { word: "train" },
            { word: "is" },
            { word: "going" },
            { word: "fast." },
          ],
          translation: "O trem está andando rápido.",
        },
        // Sentence 2
        {
          segments: [
            { word: "Simon" },
            { word: "falls." },
          ],
          translation: "Simon cai.",
        },
        // Sentence 3
        {
          segments: [
            { word: "The" },
            { word: "old" },
            { word: "woman" },
            { word: "falls," },
            { word: "too." },
          ],
          translation: "A velhinha cai também.",
        },
        // Sentence 4
        {
          segments: [
            { word: "She" },
            { word: "sits" },
            { word: "down" },
            { word: "on" },
            { word: "the" },
            { word: "floor." },
          ],
          translation: "Ela se senta no chão.",
        },
        // Sentence 5
        {
          segments: [
            { word: "“Oh," },
            { word: "I’m" },
            { word: "sorry,”" },
            { word: "Simon" },
            { word: "says." },
          ],
          translation: "“Ah, desculpa”, Simon diz.",
        },
        // Sentence 6
        {
          segments: [
            { word: "He" },
            { word: "helps" },
            { word: "the" },
            { word: "old" },
            { word: "woman." },
          ],
          translation: "Ele ajuda a velhinha.",
        },
        // Sentence 7
        {
          segments: [
            { word: "Simon" },
            { word: "sees" },
            { word: "the" },
            { word: "old" },
            { word: "woman’s" },
            { word: "shoes." },
          ],
          translation: "Simon vê os sapatos da velhinha.",
        },
        // Sentence 8
        {
          segments: [
            { word: "He" },
            { word: "looks" },
            { word: "at" },
            { word: "her" },
            { word: "shoes," },
            { word: "and" },
            { word: "he" },
            { word: "looks" },
            { word: "at" },
            { word: "her" },
            { word: "face." },
          ],
          translation: "Ele olha para os sapatos dela e depois para o rosto dela.",
        },
        // Sentence 9
        {
          segments: [
            { word: "“They’re" },
            { word: "not" },
            { word: "women’s" },
            { word: "shoes,”" },
            { word: "Simon" },
            { word: "thinks." },
          ],
          translation: "“Esses não são sapatos de mulher”, Simon pensa.",
        },
        // Sentence 10
        {
          segments: [
            { word: "Simon" },
            { word: "buys" },
            { word: "the" },
            { word: "coffee" },
            { word: "and" },
            { word: "goes" },
            { word: "back" },
            { word: "to" },
            { word: "the" },
            { word: "girl." },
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
            { word: "The" },
            { word: "train" },
            { word: "stops." },
          ],
          translation: "O trem para.",
        },
        // Sentence 2
        {
          segments: [
            { word: "Simon" },
            { word: "and" },
            { word: "the" },
            { word: "girl" },
            { word: "are" },
            { word: "going" },
            { word: "on" },
            { word: "a" },
            { word: "boat" },
            { word: "now." },
          ],
          translation: "Agora Simon e a garota vão andar de barco.",
        },
        // Sentence 3
        {
          segments: [
            { word: "They" },
            { word: "walk" },
            { word: "from" },
            { word: "the" },
            { word: "train" },
            { word: "to" },
            { word: "the" },
            { word: "boat." },
          ],
          translation: "Eles vão do trem até o barco a pé.",
        },
        // Sentence 4
        {
          segments: [
            { word: "There" },
            { word: "are" },
            { word: "policemen" },
            { word: "here," },
            { word: "too." },
          ],
          translation: "Tem policiais aqui também.",
        },
        // Sentence 5
        {
          segments: [
            { word: "“What" },
            { word: "do" },
            { word: "they" },
            { word: "want?”" },
            { word: "the" },
            { word: "girl" },
            { word: "asks." },
          ],
          translation: "“O que eles querem?” a garota pergunta.",
        },
        // Sentence 6
        {
          segments: [
            { word: "“There’s" },
            { word: "a" },
            { word: "spy,”" },
            { word: "Simon" },
            { word: "says." },
          ],
          translation: "“Tem um espião”, Simon diz.",
        },
        // Sentence 7
        {
          segments: [
            { word: "“A" },
            { word: "spy?”" },
            { word: "the" },
            { word: "girl" },
            { word: "says." },
          ],
          translation: "“Um espião?” a garota diz.",
        },
        // Sentence 8
        {
          segments: [
            { word: "“I" },
            { word: "can’t" },
            { word: "see" },
            { word: "any" },
            { word: "spies.”" },
          ],
          translation: "“Não vejo espião nenhum.”",
        },
        // Sentence 9
        {
          segments: [
            { word: "Simon" },
            { word: "looks," },
            { word: "too." },
          ],
          translation: "Simon também olha.",
        },
        // Sentence 10
        {
          segments: [
            { word: "He" },
            { word: "sees" },
            { word: "families" },
            { word: "and" },
            { word: "students." },
          ],
          translation: "Ele vê famílias e estudantes.",
        },
        // Sentence 11
        {
          segments: [
            { word: "He" },
            { word: "sees" },
            { word: "the" },
            { word: "old" },
            { word: "woman." },
          ],
          translation: "Ele vê a velhinha.",
        },
        // Sentence 12
        {
          segments: [
            { word: "“No,”" },
            { word: "Simon" },
            { word: "says." },
          ],
          translation: "“Não”, Simon diz.",
        },
        // Sentence 13
        {
          segments: [
            { word: "“I" },
            { word: "can’t" },
            { word: "see" },
            { word: "any" },
            { word: "spies.”" },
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
            { word: "It" },
            { word: "is" },
            { word: "a" },
            { word: "beautiful" },
            { word: "day." },
          ],
          translation: "É um dia lindo.",
        },
        // Sentence 2
        {
          segments: [
            { word: "The" },
            { word: "sun" },
            { word: "is" },
            { word: "shining" },
            { word: "and" },
            { word: "the" },
            { word: "water" },
            { word: "is" },
            { word: "blue." },
          ],
          translation: "O sol está brilhando e a água está azul.",
        },
        // Sentence 3
        {
          segments: [
            { word: "Simon" },
            { word: "and" },
            { word: "the" },
            { word: "girl" },
            { word: "sit" },
            { word: "near" },
            { word: "the" },
            { word: "water" },
            { word: "and" },
            { word: "wait." },
          ],
          translation: "Simon e a garota se sentam perto da água e esperam.",
        },
        // Sentence 4
        {
          segments: [
            { word: "The" },
            { word: "boat" },
            { word: "is" },
            { word: "coming." },
          ],
          translation: "O barco está chegando.",
        },
        // Sentence 5
        {
          segments: [
            { word: "“What’s" },
            { word: "your" },
            { word: "name?”" },
            { word: "Simon" },
            { word: "asks." },
          ],
          translation: "“Qual é o seu nome?” Simon pergunta.",
        },
        // Sentence 6
        {
          segments: [
            { word: "“Samantha,”" },
            { word: "the" },
            { word: "girl" },
            { word: "says." },
          ],
          translation: "“Samantha”, a garota diz.",
        },
        // Sentence 7
        {
          segments: [
            { word: "“Oh,”" },
            { word: "Simon" },
            { word: "says." },
          ],
          translation: "“Ah”, Simon diz.",
        },
        // Sentence 8
        {
          segments: [
            { word: "“My" },
            { word: "name’s" },
            { word: "Simon." },
            { word: "Simon" },
            { word: "and" },
            { word: "Samantha." },
            { word: "That’s" },
            { word: "nice.”" },
          ],
          translation: "“Meu nome é Simon. Simon e Samantha. Que legal.”",
        },
        // Sentence 9
        {
          segments: [
            { word: "Simon" },
            { word: "and" },
            { word: "Samantha" },
            { word: "are" },
            { word: "talking." },
          ],
          translation: "Simon e Samantha estão conversando.",
        },
        // Sentence 10
        {
          segments: [
            { word: "They" },
            { word: "don’t" },
            { word: "see" },
            { word: "the" },
            { word: "old" },
            { word: "woman." },
          ],
          translation: "Eles não veem a velhinha.",
        },
        // Sentence 11
        {
          segments: [
            { word: "They" },
            { word: "don’t" },
            { word: "see" },
            { word: "her" },
            { word: "umbrella." },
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
            { word: "“Look" },
            { word: "out!”" },
            { word: "a" },
            { word: "man" },
            { word: "shouts." },
          ],
          translation: "“Cuidado!” um homem grita.",
        },
        // Sentence 2
        {
          segments: [
            { word: "“There’s" },
            { word: "a" },
            { word: "lorry!”" },
          ],
          translation: "“Tem um caminhão!”",
        },
        // Sentence 3
        {
          segments: [
            { word: "Simon" },
            { word: "and" },
            { word: "Samantha" },
            { word: "look." },
          ],
          translation: "Simon e Samantha olham.",
        },
        // Sentence 4
        {
          segments: [
            { word: "A" },
            { word: "lorry" },
            { word: "is" },
            { word: "coming" },
            { word: "down" },
            { word: "the" },
            { word: "road" },
            { word: "very" },
            { word: "fast." },
          ],
          translation: "Um caminhão vem descendo a rua muito rápido.",
        },
        // Sentence 5
        {
          segments: [
            { word: "They" },
            { word: "jump" },
            { word: "back." },
          ],
          translation: "Eles pulam para trás.",
        },
        // Sentence 6
        {
          segments: [
            { word: "The" },
            { word: "old" },
            { word: "woman" },
            { word: "jumps" },
            { word: "back," },
            { word: "too." },
          ],
          translation: "A velhinha pula para trás também.",
        },
        // Sentence 7
        {
          segments: [
            { word: "Simon" },
            { word: "sees" },
            { word: "her" },
            { word: "trousers." },
          ],
          translation: "Simon vê as calças dela.",
        },
        // Sentence 8
        {
          segments: [
            { word: "“They’re" },
            { word: "not" },
            { word: "women’s" },
            { word: "trousers,”" },
            { word: "Simon" },
            { word: "thinks." },
          ],
          translation: "“Essas não são calças de mulher”, Simon pensa.",
        },
        // Sentence 9
        {
          segments: [
            { word: "“Come" },
            { word: "on," },
            { word: "Simon," },
            { word: "the" },
            { word: "boat’s" },
            { word: "here,”" },
            { word: "Samantha" },
            { word: "says." },
          ],
          translation: "“Vem, Simon, o barco chegou”, Samantha diz.",
        },
        // Sentence 10
        {
          segments: [
            { word: "Simon" },
            { word: "and" },
            { word: "Samantha" },
            { word: "get" },
            { word: "on" },
            { word: "the" },
            { word: "boat." },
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
            { word: "Simon" },
            { word: "opens" },
            { word: "his" },
            { word: "bag" },
            { word: "and" },
            { word: "takes" },
            { word: "his" },
            { word: "lunch" },
            { word: "out." },
          ],
          translation: "Simon abre a bolsa e tira o lanche.",
        },
        // Sentence 2
        {
          segments: [
            { word: "He" },
            { word: "takes" },
            { word: "the" },
            { word: "old" },
            { word: "woman’s" },
            { word: "letter" },
            { word: "out," },
            { word: "too," },
            { word: "but" },
            { word: "he" },
            { word: "doesn’t" },
            { word: "see" },
            { word: "it." },
          ],
          translation: "Ele também tira a carta da velhinha, mas não a vê.",
        },
        // Sentence 3
        {
          segments: [
            { word: "“Do" },
            { word: "you" },
            { word: "want" },
            { word: "a" },
            { word: "sandwich?”" },
            { word: "Simon" },
            { word: "asks" },
            { word: "Samantha." },
          ],
          translation: "“Você quer um sanduíche?” Simon pergunta a Samantha.",
        },
        // Sentence 4
        {
          segments: [
            { word: "“Yes," },
            { word: "please,”" },
            { word: "Samantha" },
            { word: "says." },
          ],
          translation: "“Sim, por favor”, Samantha diz.",
        },
        // Sentence 5
        {
          segments: [
            { word: "She" },
            { word: "takes" },
            { word: "her" },
            { word: "lunch" },
            { word: "out" },
            { word: "of" },
            { word: "her" },
            { word: "bag." },
          ],
          translation: "Ela tira o lanche da bolsa.",
        },
        // Sentence 6
        {
          segments: [
            { word: "“Do" },
            { word: "you" },
            { word: "want" },
            { word: "an" },
            { word: "apple?”" },
            { word: "she" },
            { word: "says." },
          ],
          translation: "“Você quer uma maçã?” ela diz.",
        },
        // Sentence 7
        {
          segments: [
            { word: "The" },
            { word: "old" },
            { word: "woman" },
            { word: "is" },
            { word: "behind" },
            { word: "them." },
          ],
          translation: "A velhinha está atrás deles.",
        },
        // Sentence 8
        {
          segments: [
            { word: "Simon" },
            { word: "and" },
            { word: "Samantha" },
            { word: "don’t" },
            { word: "see" },
            { word: "her." },
          ],
          translation: "Simon e Samantha não a veem.",
        },
        // Sentence 9
        {
          segments: [
            { word: "They" },
            { word: "don’t" },
            { word: "see" },
            { word: "her" },
            { word: "hand." },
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
            { word: "The" },
            { word: "boat" },
            { word: "is" },
            { word: "going" },
            { word: "fast" },
            { word: "now." },
          ],
          translation: "O barco está indo rápido agora.",
        },
        // Sentence 2
        {
          segments: [
            { word: "The" },
            { word: "wind" },
            { word: "is" },
            { word: "strong." },
          ],
          translation: "O vento está forte.",
        },
        // Sentence 3
        {
          segments: [
            { word: "Samantha’s" },
            { word: "hair" },
            { word: "goes" },
            { word: "in" },
            { word: "her" },
            { word: "eyes." },
          ],
          translation: "O cabelo de Samantha cai nos olhos dela.",
        },
        // Sentence 4
        {
          segments: [
            { word: "The" },
            { word: "wind" },
            { word: "takes" },
            { word: "the" },
            { word: "old" },
            { word: "woman’s" },
            { word: "letter." },
          ],
          translation: "O vento leva a carta da velhinha.",
        },
        // Sentence 5
        {
          segments: [
            { word: "The" },
            { word: "letter" },
            { word: "flies" },
            { word: "along" },
            { word: "the" },
            { word: "boat." },
          ],
          translation: "A carta voa pelo barco.",
        },
        // Sentence 6
        {
          segments: [
            { word: "“What’s" },
            { word: "that" },
            { word: "paper?”" },
            { word: "Samantha" },
            { word: "says." },
          ],
          translation: "“Que papel é esse?” Samantha diz.",
        },
        // Sentence 7
        {
          segments: [
            { word: "“Is" },
            { word: "it" },
            { word: "your" },
            { word: "boat" },
            { word: "ticket?”" },
          ],
          translation: "“É o seu bilhete do barco?”",
        },
        // Sentence 8
        {
          segments: [
            { word: "“I" },
            { word: "don’t" },
            { word: "know,”" },
            { word: "Simon" },
            { word: "says." },
          ],
          translation: "“Não sei”, Simon diz.",
        },
        // Sentence 9
        {
          segments: [
            { word: "Simon" },
            { word: "runs." },
          ],
          translation: "Simon corre.",
        },
        // Sentence 10
        {
          segments: [
            { word: "He" },
            { word: "wants" },
            { word: "his" },
            { word: "ticket." },
          ],
          translation: "Ele quer o bilhete dele.",
        },
        // Sentence 11
        {
          segments: [
            { word: "The" },
            { word: "old" },
            { word: "woman" },
            { word: "runs," },
            { word: "too." },
          ],
          translation: "A velhinha corre também.",
        },
        // Sentence 12
        {
          segments: [
            { word: "She" },
            { word: "wants" },
            { word: "her" },
            { word: "letter." },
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
            { word: "Simon" },
            { word: "and" },
            { word: "the" },
            { word: "old" },
            { word: "woman" },
            { word: "run" },
            { word: "fast." },
          ],
          translation: "Simon e a velhinha correm rápido.",
        },
        // Sentence 2
        {
          segments: [
            { word: "They" },
            { word: "are" },
            { word: "near" },
            { word: "the" },
            { word: "paper" },
            { word: "now." },
          ],
          translation: "Eles estão perto do papel agora.",
        },
        // Sentence 3
        {
          segments: [
            { word: "“Woof!”" },
          ],
          translation: "“Au!”",
        },
        // Sentence 4
        {
          segments: [
            { word: "“What" },
            { word: "is" },
            { word: "that?" },
            { word: "It’s" },
            { word: "a" },
            { word: "dog!”" },
          ],
          translation: "“O que é isso? É um cachorro!”",
        },
        // Sentence 5
        {
          segments: [
            { word: "He’s" },
            { word: "running" },
            { word: "very" },
            { word: "fast." },
          ],
          translation: "Ele está correndo muito rápido.",
        },
        // Sentence 6
        {
          segments: [
            { word: "He" },
            { word: "runs" },
            { word: "to" },
            { word: "the" },
            { word: "paper" },
            { word: "and" },
            { word: "catches" },
            { word: "it" },
            { word: "in" },
            { word: "his" },
            { word: "mouth." },
          ],
          translation: "Ele corre até o papel e o pega com a boca.",
        },
        // Sentence 7
        {
          segments: [
            { word: "“My" },
            { word: "ticket!”" },
            { word: "Simon" },
            { word: "says." },
          ],
          translation: "“Meu bilhete!” Simon diz.",
        },
        // Sentence 8
        {
          segments: [
            { word: "“My" },
            { word: "letter!”" },
            { word: "the" },
            { word: "old" },
            { word: "woman" },
            { word: "says." },
          ],
          translation: "“Minha carta!” a velhinha diz.",
        },
        // Sentence 9
        {
          segments: [
            { word: "The" },
            { word: "dog" },
            { word: "runs" },
            { word: "along" },
            { word: "the" },
            { word: "boat." },
          ],
          translation: "O cachorro corre pelo barco.",
        },
        // Sentence 10
        {
          segments: [
            { word: "“Catch" },
            { word: "the" },
            { word: "dog!”" },
            { word: "Simon" },
            { word: "says." },
          ],
          translation: "“Pega o cachorro!” Simon diz.",
        },
        // Sentence 11
        {
          segments: [
            { word: "“Stop" },
            { word: "him!”" },
            { word: "says" },
            { word: "the" },
            { word: "old" },
            { word: "woman." },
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
            { word: "The" },
            { word: "dog" },
            { word: "is" },
            { word: "happy." },
          ],
          translation: "O cachorro está feliz.",
        },
        // Sentence 2
        {
          segments: [
            { word: "He" },
            { word: "can" },
            { word: "run" },
            { word: "fast." },
          ],
          translation: "Ele consegue correr rápido.",
        },
        // Sentence 3
        {
          segments: [
            { word: "He’s" },
            { word: "playing" },
            { word: "a" },
            { word: "game" },
            { word: "with" },
            { word: "Simon" },
            { word: "and" },
            { word: "the" },
            { word: "old" },
            { word: "woman." },
          ],
          translation: "Ele está jogando um jogo com Simon e a velhinha.",
        },
        // Sentence 4
        {
          segments: [
            { word: "He" },
            { word: "doesn’t" },
            { word: "see" },
            { word: "Samantha." },
          ],
          translation: "Ele não vê Samantha.",
        },
        // Sentence 5
        {
          segments: [
            { word: "Samantha" },
            { word: "jumps" },
            { word: "up" },
            { word: "and" },
            { word: "catches" },
            { word: "him." },
          ],
          translation: "Samantha pula e o pega.",
        },
        // Sentence 6
        {
          segments: [
            { word: "“I’ve" },
            { word: "got" },
            { word: "him," },
            { word: "Simon,”" },
            { word: "Samantha" },
            { word: "says." },
          ],
          translation: "“Peguei ele, Simon”, Samantha diz.",
        },
        // Sentence 7
        {
          segments: [
            { word: "Simon" },
            { word: "and" },
            { word: "the" },
            { word: "old" },
            { word: "woman" },
            { word: "run" },
            { word: "to" },
            { word: "Samantha." },
          ],
          translation: "Simon e a velhinha correm até Samantha.",
        },
        // Sentence 8
        {
          segments: [
            { word: "The" },
            { word: "paper’s" },
            { word: "in" },
            { word: "the" },
            { word: "dog’s" },
            { word: "mouth." },
          ],
          translation: "O papel está na boca do cachorro.",
        },
        // Sentence 9
        {
          segments: [
            { word: "Simon" },
            { word: "looks" },
            { word: "at" },
            { word: "it." },
          ],
          translation: "Simon olha para o papel.",
        },
        // Sentence 10
        {
          segments: [
            { word: "“That’s" },
            { word: "not" },
            { word: "my" },
            { word: "ticket,”" },
            { word: "he" },
            { word: "says." },
          ],
          translation: "“Esse não é o meu bilhete”, ele diz.",
        },
        // Sentence 11
        {
          segments: [
            { word: "“No,”" },
            { word: "the" },
            { word: "old" },
            { word: "woman" },
            { word: "says." },
          ],
          translation: "“Não”, a velhinha diz.",
        },
        // Sentence 12
        {
          segments: [
            { word: "“It’s" },
            { word: "my" },
            { word: "letter.”" },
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
            { word: "The" },
            { word: "dog" },
            { word: "likes" },
            { word: "Simon" },
            { word: "and" },
            { word: "Samantha," },
            { word: "but" },
            { word: "he" },
            { word: "doesn’t" },
            { word: "like" },
            { word: "the" },
            { word: "old" },
            { word: "woman." },
          ],
          translation: "O cachorro gosta de Simon e Samantha, mas não gosta da velhinha.",
        },
        // Sentence 2
        {
          segments: [
            { word: "He" },
            { word: "takes" },
            { word: "her" },
            { word: "coat" },
            { word: "in" },
            { word: "his" },
            { word: "mouth" },
            { word: "and" },
            { word: "pulls" },
            { word: "it." },
          ],
          translation: "Ele pega o casaco dela com a boca e puxa.",
        },
        // Sentence 3
        {
          segments: [
            { word: "The" },
            { word: "coat" },
            { word: "falls" },
            { word: "to" },
            { word: "the" },
            { word: "ground." },
          ],
          translation: "O casaco cai no chão.",
        },
        // Sentence 4
        {
          segments: [
            { word: "The" },
            { word: "wind" },
            { word: "takes" },
            { word: "the" },
            { word: "old" },
            { word: "woman’s" },
            { word: "hat." },
          ],
          translation: "O vento leva o chapéu da velhinha.",
        },
        // Sentence 5
        {
          segments: [
            { word: "It" },
            { word: "falls" },
            { word: "into" },
            { word: "the" },
            { word: "water." },
          ],
          translation: "Ele cai na água.",
        },
        // Sentence 6
        {
          segments: [
            { word: "Her" },
            { word: "hair" },
            { word: "falls" },
            { word: "with" },
            { word: "the" },
            { word: "hat." },
          ],
          translation: "O cabelo dela cai junto com o chapéu.",
        },
        // Sentence 7
        {
          segments: [
            { word: "Simon" },
            { word: "and" },
            { word: "Samantha" },
            { word: "look" },
            { word: "at" },
            { word: "the" },
            { word: "old" },
            { word: "woman." },
          ],
          translation: "Simon e Samantha olham para a velhinha.",
        },
        // Sentence 8
        {
          segments: [
            { word: "It’s" },
            { word: "not" },
            { word: "an" },
            { word: "old" },
            { word: "woman!" },
          ],
          translation: "Não é uma velhinha!",
        },
        // Sentence 9
        {
          segments: [
            { word: "It’s" },
            { word: "a" },
            { word: "man!" },
          ],
          translation: "É um homem!",
        },
        // Sentence 10
        {
          segments: [
            { word: "“The" },
            { word: "spy!”" },
            { word: "Simon" },
            { word: "says." },
          ],
          translation: "“O espião!” Simon diz.",
        },
        // Sentence 11
        {
          segments: [
            { word: "“Police!" },
            { word: "Come" },
            { word: "here!”" },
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
            { word: "The" },
            { word: "police" },
            { word: "are" },
            { word: "very" },
            { word: "happy." },
          ],
          translation: "Os policiais ficam muito felizes.",
        },
        // Sentence 2
        {
          segments: [
            { word: "“Thank" },
            { word: "you," },
            { word: "Simon,”" },
            { word: "they" },
            { word: "say." },
          ],
          translation: "“Obrigado, Simon”, eles dizem.",
        },
        // Sentence 3
        {
          segments: [
            { word: "“Now" },
            { word: "we" },
            { word: "have" },
            { word: "the" },
            { word: "spy." },
            { word: "But" },
            { word: "the" },
            { word: "spy" },
            { word: "has" },
            { word: "a" },
            { word: "letter." },
            { word: "The" },
            { word: "letter" },
            { word: "has" },
            { word: "names" },
            { word: "and" },
            { word: "addresses" },
            { word: "on" },
            { word: "it." },
            { word: "We" },
            { word: "want" },
            { word: "the" },
            { word: "letter" },
            { word: "but" },
            { word: "we" },
            { word: "can’t" },
            { word: "find" },
            { word: "it." },
            { word: "Where" },
            { word: "is" },
            { word: "it?" },
            { word: "Do" },
            { word: "you" },
            { word: "know?”" },
          ],
          translation: "“Agora temos o espião. Mas o espião tem uma carta. A carta tem nomes e endereços. Queremos a carta, mas não conseguimos encontrá-la. Onde ela está? Você sabe?”",
        },
        // Sentence 4
        {
          segments: [
            { word: "Simon" },
            { word: "looks" },
            { word: "at" },
            { word: "the" },
            { word: "dog." },
          ],
          translation: "Simon olha para o cachorro.",
        },
        // Sentence 5
        {
          segments: [
            { word: "The" },
            { word: "dog" },
            { word: "looks" },
            { word: "at" },
            { word: "Simon." },
          ],
          translation: "O cachorro olha para Simon.",
        },
        // Sentence 6
        {
          segments: [
            { word: "“There’s" },
            { word: "the" },
            { word: "letter,”" },
            { word: "Simon" },
            { word: "says." },
          ],
          translation: "“A carta está ali”, Simon diz.",
        },
        // Sentence 7
        {
          segments: [
            { word: "“Where?”" },
            { word: "says" },
            { word: "the" },
            { word: "policeman." },
          ],
          translation: "“Onde?” diz o policial.",
        },
        // Sentence 8
        {
          segments: [
            { word: "“It’s" },
            { word: "in" },
            { word: "the" },
            { word: "dog,”" },
            { word: "Simon" },
            { word: "says." },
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
