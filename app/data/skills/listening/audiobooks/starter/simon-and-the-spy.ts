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
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-1", [
        // Sentence 1
        {
          segments: [
            { text: "Simon" },
            { text: "Simple" },
            { text: "is" },
            { text: "at" },
            { text: "the" },
            { text: "station." },
          ],
          translation: "Simon Simple está na estação.",
        },
        // Sentence 2
        {
          segments: [
            { text: "He" },
            { text: "is" },
            { text: "going" },
            { text: "on" },
            { text: "a" },
            { text: "train." },
          ],
          translation: "Ele vai viajar de trem.",
        },
        // Sentence 3
        {
          segments: [
            { text: "There" },
            { text: "are" },
            { text: "policemen" },
            { text: "at" },
            { text: "the" },
            { text: "station." },
          ],
          translation: "Tem policiais na estação.",
        },
        // Sentence 4
        {
          segments: [
            { text: "There" },
            { text: "are" },
            { text: "policemen" },
            { text: "on" },
            { text: "the" },
            { text: "trains." },
          ],
          translation: "Tem policiais nos trens.",
        },
        // Sentence 5
        {
          segments: [
            { text: "They" },
            { text: "are" },
            { text: "all" },
            { text: "working" },
            { text: "very" },
            { text: "hard." },
          ],
          translation: "Todos eles estão trabalhando muito.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“Why" },
            { text: "are" },
            { text: "the" },
            { text: "police" },
            { text: "here?”" },
            { text: "Simon" },
            { text: "asks" },
            { text: "a" },
            { text: "man." },
          ],
          translation: "“Por que a polícia está aqui?” Simon pergunta a um homem.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“Look,”" },
            { text: "the" },
            { text: "man" },
            { text: "says." },
          ],
          translation: "“Olha só”, diz o homem.",
        },
        // Sentence 8
        {
          segments: [
            { text: "Simon" },
            { text: "looks" },
            { text: "at" },
            { text: "the" },
            { text: "man’s" },
            { text: "newspaper." },
          ],
          translation: "Simon olha para o jornal do homem.",
        },
        // Sentence 9
        {
          segments: [
            { text: "“Do" },
            { text: "you" },
            { text: "know" },
            { text: "this" },
            { text: "man?”" },
            { text: "he" },
            { text: "reads." },
          ],
          translation: "“Você conhece este homem?”, ele lê.",
        },
        // Sentence 10
        {
          segments: [
            { text: "“He’s" },
            { text: "a" },
            { text: "spy!" },
            { text: "Find" },
            { text: "him!" },
            { text: "Stop" },
            { text: "him!" },
            { text: "Catch" },
            { text: "him!”" },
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
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-2", [
        // Sentence 1
        {
          segments: [
            { text: "Simon" },
            { text: "looks" },
            { text: "at" },
            { text: "the" },
            { text: "people" },
            { text: "in" },
            { text: "the" },
            { text: "station." },
          ],
          translation: "Simon olha para as pessoas na estação.",
        },
        // Sentence 2
        {
          segments: [
            { text: "He" },
            { text: "can" },
            { text: "see" },
            { text: "students" },
            { text: "in" },
            { text: "jeans," },
            { text: "and" },
            { text: "men" },
            { text: "in" },
            { text: "suits." },
          ],
          translation: "Ele vê estudantes de jeans e homens de terno.",
        },
        // Sentence 3
        {
          segments: [
            { text: "He" },
            { text: "can" },
            { text: "see" },
            { text: "families" },
            { text: "and" },
            { text: "children." },
          ],
          translation: "Ele vê famílias e crianças.",
        },
        // Sentence 4
        {
          segments: [
            { text: "He" },
            { text: "can’t" },
            { text: "see" },
            { text: "any" },
            { text: "spies." },
          ],
          translation: "Ele não vê nenhum espião.",
        },
        // Sentence 5
        {
          segments: [
            { text: "Simon’s" },
            { text: "train" },
            { text: "goes" },
            { text: "at" },
            { text: "11.00," },
            { text: "and" },
            { text: "it" },
            { text: "is" },
            { text: "10.57" },
            { text: "now." },
          ],
          translation: "O trem de Simon parte às 11h, e agora são 10h57.",
        },
        // Sentence 6
        {
          segments: [
            { text: "Simon" },
            { text: "runs" },
            { text: "to" },
            { text: "the" },
            { text: "train." },
          ],
          translation: "Simon corre para o trem.",
        },
        // Sentence 7
        {
          segments: [
            { text: "There" },
            { text: "is" },
            { text: "an" },
            { text: "old" },
            { text: "woman" },
            { text: "with" },
            { text: "an" },
            { text: "umbrella" },
            { text: "near" },
            { text: "Simon." },
          ],
          translation: "Tem uma velhinha com um guarda-chuva perto de Simon.",
        },
        // Sentence 8
        {
          segments: [
            { text: "She" },
            { text: "is" },
            { text: "walking" },
            { text: "very" },
            { text: "fast." },
          ],
          translation: "Ela está andando muito rápido.",
        },
        // Sentence 9
        {
          segments: [
            { text: "Simon" },
            { text: "doesn’t" },
            { text: "see" },
            { text: "her." },
          ],
          translation: "Simon não a vê.",
        },
        // Sentence 10
        {
          segments: [
            { text: "He" },
            { text: "doesn’t" },
            { text: "see" },
            { text: "her" },
            { text: "bag." },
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
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-3", [
        // Sentence 1
        {
          segments: [
            { text: "The" },
            { text: "old" },
            { text: "woman’s" },
            { text: "bag" },
            { text: "hits" },
            { text: "Simon’s" },
            { text: "foot." },
          ],
          translation: "A bolsa da velhinha bate no pé de Simon.",
        },
        // Sentence 2
        {
          segments: [
            { text: "Simon" },
            { text: "falls." },
          ],
          translation: "Simon cai.",
        },
        // Sentence 3
        {
          segments: [
            { text: "His" },
            { text: "bag" },
            { text: "opens." },
          ],
          translation: "A bolsa dele se abre.",
        },
        // Sentence 4
        {
          segments: [
            { text: "His" },
            { text: "things" },
            { text: "fall" },
            { text: "to" },
            { text: "the" },
            { text: "ground." },
          ],
          translation: "As coisas dele caem no chão.",
        },
        // Sentence 5
        {
          segments: [
            { text: "The" },
            { text: "old" },
            { text: "woman’s" },
            { text: "bag" },
            { text: "is" },
            { text: "open," },
            { text: "too." },
          ],
          translation: "A bolsa da velhinha também está aberta.",
        },
        // Sentence 6
        {
          segments: [
            { text: "A" },
            { text: "letter" },
            { text: "falls" },
            { text: "out." },
          ],
          translation: "Uma carta cai para fora.",
        },
        // Sentence 7
        {
          segments: [
            { text: "Simon" },
            { text: "puts" },
            { text: "his" },
            { text: "things" },
            { text: "into" },
            { text: "his" },
            { text: "bag." },
          ],
          translation: "Simon guarda as coisas dele na bolsa.",
        },
        // Sentence 8
        {
          segments: [
            { text: "The" },
            { text: "old" },
            { text: "woman’s" },
            { text: "letter" },
            { text: "is" },
            { text: "with" },
            { text: "Simon’s" },
            { text: "things." },
          ],
          translation: "A carta da velhinha está junto com as coisas de Simon.",
        },
        // Sentence 9
        {
          segments: [
            { text: "Simon" },
            { text: "does" },
            { text: "not" },
            { text: "see" },
            { text: "it." },
          ],
          translation: "Simon não percebe.",
        },
        // Sentence 10
        {
          segments: [
            { text: "He" },
            { text: "puts" },
            { text: "the" },
            { text: "old" },
            { text: "woman’s" },
            { text: "letter" },
            { text: "in" },
            { text: "his" },
            { text: "bag." },
          ],
          translation: "Ele guarda a carta da velhinha na bolsa.",
        },
        // Sentence 11
        {
          segments: [
            { text: "He" },
            { text: "closes" },
            { text: "his" },
            { text: "bag" },
            { text: "and" },
            { text: "runs" },
            { text: "to" },
            { text: "the" },
            { text: "train." },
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
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-4", [
        // Sentence 1
        {
          segments: [
            { text: "Simon" },
            { text: "sits" },
            { text: "down" },
            { text: "in" },
            { text: "the" },
            { text: "train." },
          ],
          translation: "Simon se senta no trem.",
        },
        // Sentence 2
        {
          segments: [
            { text: "There" },
            { text: "is" },
            { text: "a" },
            { text: "beautiful" },
            { text: "girl" },
            { text: "beside" },
            { text: "him." },
          ],
          translation: "Tem uma garota linda ao lado dele.",
        },
        // Sentence 3
        {
          segments: [
            { text: "“Hello,”" },
            { text: "Simon" },
            { text: "says." },
          ],
          translation: "“Oi”, Simon diz.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“Hello,”" },
            { text: "the" },
            { text: "girl" },
            { text: "says." },
          ],
          translation: "“Oi”, a garota diz.",
        },
        // Sentence 5
        {
          segments: [
            { text: "The" },
            { text: "old" },
            { text: "woman" },
            { text: "is" },
            { text: "on" },
            { text: "the" },
            { text: "train," },
            { text: "too." },
          ],
          translation: "A velhinha também está no trem.",
        },
        // Sentence 6
        {
          segments: [
            { text: "She" },
            { text: "is" },
            { text: "looking" },
            { text: "at" },
            { text: "Simon’s" },
            { text: "bag." },
          ],
          translation: "Ela está olhando para a bolsa de Simon.",
        },
        // Sentence 7
        {
          segments: [
            { text: "She" },
            { text: "wants" },
            { text: "her" },
            { text: "letter." },
          ],
          translation: "Ela quer a carta dela.",
        },
        // Sentence 8
        {
          segments: [
            { text: "There" },
            { text: "are" },
            { text: "policemen" },
            { text: "on" },
            { text: "the" },
            { text: "train." },
          ],
          translation: "Tem policiais no trem.",
        },
        // Sentence 9
        {
          segments: [
            { text: "They" },
            { text: "can’t" },
            { text: "find" },
            { text: "the" },
            { text: "spy." },
          ],
          translation: "Eles não conseguem encontrar o espião.",
        },
        // Sentence 10
        {
          segments: [
            { text: "The" },
            { text: "old" },
            { text: "woman" },
            { text: "sees" },
            { text: "the" },
            { text: "policemen." },
          ],
          translation: "A velhinha vê os policiais.",
        },
        // Sentence 11
        {
          segments: [
            { text: "She" },
            { text: "turns" },
            { text: "and" },
            { text: "walks" },
            { text: "quickly" },
            { text: "down" },
            { text: "the" },
            { text: "train." },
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
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-5", [
        // Sentence 1
        {
          segments: [
            { text: "Simon" },
            { text: "likes" },
            { text: "the" },
            { text: "girl." },
          ],
          translation: "Simon gosta da garota.",
        },
        // Sentence 2
        {
          segments: [
            { text: "She" },
            { text: "likes" },
            { text: "him." },
          ],
          translation: "Ela gosta dele.",
        },
        // Sentence 3
        {
          segments: [
            { text: "“There’s" },
            { text: "a" },
            { text: "restaurant" },
            { text: "on" },
            { text: "the" },
            { text: "train,”" },
            { text: "Simon" },
            { text: "says." },
          ],
          translation: "“Tem um restaurante no trem”, Simon diz.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“Do" },
            { text: "you" },
            { text: "want" },
            { text: "a" },
            { text: "cup" },
            { text: "of" },
            { text: "coffee?”" },
          ],
          translation: "“Você quer uma xícara de café?”",
        },
        // Sentence 5
        {
          segments: [
            { text: "“Yes," },
            { text: "please,”" },
            { text: "the" },
            { text: "girl" },
            { text: "says." },
          ],
          translation: "“Sim, por favor”, a garota diz.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“OK," },
            { text: "wait" },
            { text: "here,”" },
            { text: "Simon" },
            { text: "says." },
          ],
          translation: "“Tá bom, espera aqui”, Simon diz.",
        },
        // Sentence 7
        {
          segments: [
            { text: "Simon" },
            { text: "takes" },
            { text: "his" },
            { text: "bag" },
            { text: "and" },
            { text: "goes" },
            { text: "to" },
            { text: "the" },
            { text: "restaurant." },
          ],
          translation: "Simon pega a bolsa e vai para o restaurante.",
        },
        // Sentence 8
        {
          segments: [
            { text: "The" },
            { text: "old" },
            { text: "woman" },
            { text: "is" },
            { text: "waiting" },
            { text: "for" },
            { text: "him." },
          ],
          translation: "A velhinha está esperando por ele.",
        },
        // Sentence 9
        {
          segments: [
            { text: "Simon" },
            { text: "doesn’t" },
            { text: "see" },
            { text: "her." },
          ],
          translation: "Simon não a vê.",
        },
        // Sentence 10
        {
          segments: [
            { text: "He" },
            { text: "doesn’t" },
            { text: "see" },
            { text: "her" },
            { text: "foot." },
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
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-6", [
        // Sentence 1
        {
          segments: [
            { text: "The" },
            { text: "train" },
            { text: "is" },
            { text: "going" },
            { text: "fast." },
          ],
          translation: "O trem está andando rápido.",
        },
        // Sentence 2
        {
          segments: [
            { text: "Simon" },
            { text: "falls." },
          ],
          translation: "Simon cai.",
        },
        // Sentence 3
        {
          segments: [
            { text: "The" },
            { text: "old" },
            { text: "woman" },
            { text: "falls," },
            { text: "too." },
          ],
          translation: "A velhinha cai também.",
        },
        // Sentence 4
        {
          segments: [
            { text: "She" },
            { text: "sits" },
            { text: "down" },
            { text: "on" },
            { text: "the" },
            { text: "floor." },
          ],
          translation: "Ela se senta no chão.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“Oh," },
            { text: "I’m" },
            { text: "sorry,”" },
            { text: "Simon" },
            { text: "says." },
          ],
          translation: "“Ah, desculpa”, Simon diz.",
        },
        // Sentence 6
        {
          segments: [
            { text: "He" },
            { text: "helps" },
            { text: "the" },
            { text: "old" },
            { text: "woman." },
          ],
          translation: "Ele ajuda a velhinha.",
        },
        // Sentence 7
        {
          segments: [
            { text: "Simon" },
            { text: "sees" },
            { text: "the" },
            { text: "old" },
            { text: "woman’s" },
            { text: "shoes." },
          ],
          translation: "Simon vê os sapatos da velhinha.",
        },
        // Sentence 8
        {
          segments: [
            { text: "He" },
            { text: "looks" },
            { text: "at" },
            { text: "her" },
            { text: "shoes," },
            { text: "and" },
            { text: "he" },
            { text: "looks" },
            { text: "at" },
            { text: "her" },
            { text: "face." },
          ],
          translation: "Ele olha para os sapatos dela e depois para o rosto dela.",
        },
        // Sentence 9
        {
          segments: [
            { text: "“They’re" },
            { text: "not" },
            { text: "women’s" },
            { text: "shoes,”" },
            { text: "Simon" },
            { text: "thinks." },
          ],
          translation: "“Esses não são sapatos de mulher”, Simon pensa.",
        },
        // Sentence 10
        {
          segments: [
            { text: "Simon" },
            { text: "buys" },
            { text: "the" },
            { text: "coffee" },
            { text: "and" },
            { text: "goes" },
            { text: "back" },
            { text: "to" },
            { text: "the" },
            { text: "girl." },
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
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-7", [
        // Sentence 1
        {
          segments: [
            { text: "The" },
            { text: "train" },
            { text: "stops." },
          ],
          translation: "O trem para.",
        },
        // Sentence 2
        {
          segments: [
            { text: "Simon" },
            { text: "and" },
            { text: "the" },
            { text: "girl" },
            { text: "are" },
            { text: "going" },
            { text: "on" },
            { text: "a" },
            { text: "boat" },
            { text: "now." },
          ],
          translation: "Agora Simon e a garota vão andar de barco.",
        },
        // Sentence 3
        {
          segments: [
            { text: "They" },
            { text: "walk" },
            { text: "from" },
            { text: "the" },
            { text: "train" },
            { text: "to" },
            { text: "the" },
            { text: "boat." },
          ],
          translation: "Eles vão do trem até o barco a pé.",
        },
        // Sentence 4
        {
          segments: [
            { text: "There" },
            { text: "are" },
            { text: "policemen" },
            { text: "here," },
            { text: "too." },
          ],
          translation: "Tem policiais aqui também.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“What" },
            { text: "do" },
            { text: "they" },
            { text: "want?”" },
            { text: "the" },
            { text: "girl" },
            { text: "asks." },
          ],
          translation: "“O que eles querem?” a garota pergunta.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“There’s" },
            { text: "a" },
            { text: "spy,”" },
            { text: "Simon" },
            { text: "says." },
          ],
          translation: "“Tem um espião”, Simon diz.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“A" },
            { text: "spy?”" },
            { text: "the" },
            { text: "girl" },
            { text: "says." },
          ],
          translation: "“Um espião?” a garota diz.",
        },
        // Sentence 8
        {
          segments: [
            { text: "“I" },
            { text: "can’t" },
            { text: "see" },
            { text: "any" },
            { text: "spies.”" },
          ],
          translation: "“Não vejo espião nenhum.”",
        },
        // Sentence 9
        {
          segments: [
            { text: "Simon" },
            { text: "looks," },
            { text: "too." },
          ],
          translation: "Simon também olha.",
        },
        // Sentence 10
        {
          segments: [
            { text: "He" },
            { text: "sees" },
            { text: "families" },
            { text: "and" },
            { text: "students." },
          ],
          translation: "Ele vê famílias e estudantes.",
        },
        // Sentence 11
        {
          segments: [
            { text: "He" },
            { text: "sees" },
            { text: "the" },
            { text: "old" },
            { text: "woman." },
          ],
          translation: "Ele vê a velhinha.",
        },
        // Sentence 12
        {
          segments: [
            { text: "“No,”" },
            { text: "Simon" },
            { text: "says." },
          ],
          translation: "“Não”, Simon diz.",
        },
        // Sentence 13
        {
          segments: [
            { text: "“I" },
            { text: "can’t" },
            { text: "see" },
            { text: "any" },
            { text: "spies.”" },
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
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-8", [
        // Sentence 1
        {
          segments: [
            { text: "It" },
            { text: "is" },
            { text: "a" },
            { text: "beautiful" },
            { text: "day." },
          ],
          translation: "É um dia lindo.",
        },
        // Sentence 2
        {
          segments: [
            { text: "The" },
            { text: "sun" },
            { text: "is" },
            { text: "shining" },
            { text: "and" },
            { text: "the" },
            { text: "water" },
            { text: "is" },
            { text: "blue." },
          ],
          translation: "O sol está brilhando e a água está azul.",
        },
        // Sentence 3
        {
          segments: [
            { text: "Simon" },
            { text: "and" },
            { text: "the" },
            { text: "girl" },
            { text: "sit" },
            { text: "near" },
            { text: "the" },
            { text: "water" },
            { text: "and" },
            { text: "wait." },
          ],
          translation: "Simon e a garota se sentam perto da água e esperam.",
        },
        // Sentence 4
        {
          segments: [
            { text: "The" },
            { text: "boat" },
            { text: "is" },
            { text: "coming." },
          ],
          translation: "O barco está chegando.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“What’s" },
            { text: "your" },
            { text: "name?”" },
            { text: "Simon" },
            { text: "asks." },
          ],
          translation: "“Qual é o seu nome?” Simon pergunta.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“Samantha,”" },
            { text: "the" },
            { text: "girl" },
            { text: "says." },
          ],
          translation: "“Samantha”, a garota diz.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“Oh,”" },
            { text: "Simon" },
            { text: "says." },
          ],
          translation: "“Ah”, Simon diz.",
        },
        // Sentence 8
        {
          segments: [
            { text: "“My" },
            { text: "name’s" },
            { text: "Simon." },
            { text: "Simon" },
            { text: "and" },
            { text: "Samantha." },
            { text: "That’s" },
            { text: "nice.”" },
          ],
          translation: "“Meu nome é Simon. Simon e Samantha. Que legal.”",
        },
        // Sentence 9
        {
          segments: [
            { text: "Simon" },
            { text: "and" },
            { text: "Samantha" },
            { text: "are" },
            { text: "talking." },
          ],
          translation: "Simon e Samantha estão conversando.",
        },
        // Sentence 10
        {
          segments: [
            { text: "They" },
            { text: "don’t" },
            { text: "see" },
            { text: "the" },
            { text: "old" },
            { text: "woman." },
          ],
          translation: "Eles não veem a velhinha.",
        },
        // Sentence 11
        {
          segments: [
            { text: "They" },
            { text: "don’t" },
            { text: "see" },
            { text: "her" },
            { text: "umbrella." },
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
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-9", [
        // Sentence 1
        {
          segments: [
            { text: "“Look" },
            { text: "out!”" },
            { text: "a" },
            { text: "man" },
            { text: "shouts." },
          ],
          translation: "“Cuidado!” um homem grita.",
        },
        // Sentence 2
        {
          segments: [
            { text: "“There’s" },
            { text: "a" },
            { text: "lorry!”" },
          ],
          translation: "“Tem um caminhão!”",
        },
        // Sentence 3
        {
          segments: [
            { text: "Simon" },
            { text: "and" },
            { text: "Samantha" },
            { text: "look." },
          ],
          translation: "Simon e Samantha olham.",
        },
        // Sentence 4
        {
          segments: [
            { text: "A" },
            { text: "lorry" },
            { text: "is" },
            { text: "coming" },
            { text: "down" },
            { text: "the" },
            { text: "road" },
            { text: "very" },
            { text: "fast." },
          ],
          translation: "Um caminhão vem descendo a rua muito rápido.",
        },
        // Sentence 5
        {
          segments: [
            { text: "They" },
            { text: "jump" },
            { text: "back." },
          ],
          translation: "Eles pulam para trás.",
        },
        // Sentence 6
        {
          segments: [
            { text: "The" },
            { text: "old" },
            { text: "woman" },
            { text: "jumps" },
            { text: "back," },
            { text: "too." },
          ],
          translation: "A velhinha pula para trás também.",
        },
        // Sentence 7
        {
          segments: [
            { text: "Simon" },
            { text: "sees" },
            { text: "her" },
            { text: "trousers." },
          ],
          translation: "Simon vê as calças dela.",
        },
        // Sentence 8
        {
          segments: [
            { text: "“They’re" },
            { text: "not" },
            { text: "women’s" },
            { text: "trousers,”" },
            { text: "Simon" },
            { text: "thinks." },
          ],
          translation: "“Essas não são calças de mulher”, Simon pensa.",
        },
        // Sentence 9
        {
          segments: [
            { text: "“Come" },
            { text: "on," },
            { text: "Simon," },
            { text: "the" },
            { text: "boat’s" },
            { text: "here,”" },
            { text: "Samantha" },
            { text: "says." },
          ],
          translation: "“Vem, Simon, o barco chegou”, Samantha diz.",
        },
        // Sentence 10
        {
          segments: [
            { text: "Simon" },
            { text: "and" },
            { text: "Samantha" },
            { text: "get" },
            { text: "on" },
            { text: "the" },
            { text: "boat." },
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
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-10", [
        // Sentence 1
        {
          segments: [
            { text: "Simon" },
            { text: "opens" },
            { text: "his" },
            { text: "bag" },
            { text: "and" },
            { text: "takes" },
            { text: "his" },
            { text: "lunch" },
            { text: "out." },
          ],
          translation: "Simon abre a bolsa e tira o lanche.",
        },
        // Sentence 2
        {
          segments: [
            { text: "He" },
            { text: "takes" },
            { text: "the" },
            { text: "old" },
            { text: "woman’s" },
            { text: "letter" },
            { text: "out," },
            { text: "too," },
            { text: "but" },
            { text: "he" },
            { text: "doesn’t" },
            { text: "see" },
            { text: "it." },
          ],
          translation: "Ele também tira a carta da velhinha, mas não a vê.",
        },
        // Sentence 3
        {
          segments: [
            { text: "“Do" },
            { text: "you" },
            { text: "want" },
            { text: "a" },
            { text: "sandwich?”" },
            { text: "Simon" },
            { text: "asks" },
            { text: "Samantha." },
          ],
          translation: "“Você quer um sanduíche?” Simon pergunta a Samantha.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“Yes," },
            { text: "please,”" },
            { text: "Samantha" },
            { text: "says." },
          ],
          translation: "“Sim, por favor”, Samantha diz.",
        },
        // Sentence 5
        {
          segments: [
            { text: "She" },
            { text: "takes" },
            { text: "her" },
            { text: "lunch" },
            { text: "out" },
            { text: "of" },
            { text: "her" },
            { text: "bag." },
          ],
          translation: "Ela tira o lanche da bolsa.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“Do" },
            { text: "you" },
            { text: "want" },
            { text: "an" },
            { text: "apple?”" },
            { text: "she" },
            { text: "says." },
          ],
          translation: "“Você quer uma maçã?” ela diz.",
        },
        // Sentence 7
        {
          segments: [
            { text: "The" },
            { text: "old" },
            { text: "woman" },
            { text: "is" },
            { text: "behind" },
            { text: "them." },
          ],
          translation: "A velhinha está atrás deles.",
        },
        // Sentence 8
        {
          segments: [
            { text: "Simon" },
            { text: "and" },
            { text: "Samantha" },
            { text: "don’t" },
            { text: "see" },
            { text: "her." },
          ],
          translation: "Simon e Samantha não a veem.",
        },
        // Sentence 9
        {
          segments: [
            { text: "They" },
            { text: "don’t" },
            { text: "see" },
            { text: "her" },
            { text: "hand." },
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
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-11", [
        // Sentence 1
        {
          segments: [
            { text: "The" },
            { text: "boat" },
            { text: "is" },
            { text: "going" },
            { text: "fast" },
            { text: "now." },
          ],
          translation: "O barco está indo rápido agora.",
        },
        // Sentence 2
        {
          segments: [
            { text: "The" },
            { text: "wind" },
            { text: "is" },
            { text: "strong." },
          ],
          translation: "O vento está forte.",
        },
        // Sentence 3
        {
          segments: [
            { text: "Samantha’s" },
            { text: "hair" },
            { text: "goes" },
            { text: "in" },
            { text: "her" },
            { text: "eyes." },
          ],
          translation: "O cabelo de Samantha cai nos olhos dela.",
        },
        // Sentence 4
        {
          segments: [
            { text: "The" },
            { text: "wind" },
            { text: "takes" },
            { text: "the" },
            { text: "old" },
            { text: "woman’s" },
            { text: "letter." },
          ],
          translation: "O vento leva a carta da velhinha.",
        },
        // Sentence 5
        {
          segments: [
            { text: "The" },
            { text: "letter" },
            { text: "flies" },
            { text: "along" },
            { text: "the" },
            { text: "boat." },
          ],
          translation: "A carta voa pelo barco.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“What’s" },
            { text: "that" },
            { text: "paper?”" },
            { text: "Samantha" },
            { text: "says." },
          ],
          translation: "“Que papel é esse?” Samantha diz.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“Is" },
            { text: "it" },
            { text: "your" },
            { text: "boat" },
            { text: "ticket?”" },
          ],
          translation: "“É o seu bilhete do barco?”",
        },
        // Sentence 8
        {
          segments: [
            { text: "“I" },
            { text: "don’t" },
            { text: "know,”" },
            { text: "Simon" },
            { text: "says." },
          ],
          translation: "“Não sei”, Simon diz.",
        },
        // Sentence 9
        {
          segments: [
            { text: "Simon" },
            { text: "runs." },
          ],
          translation: "Simon corre.",
        },
        // Sentence 10
        {
          segments: [
            { text: "He" },
            { text: "wants" },
            { text: "his" },
            { text: "ticket." },
          ],
          translation: "Ele quer o bilhete dele.",
        },
        // Sentence 11
        {
          segments: [
            { text: "The" },
            { text: "old" },
            { text: "woman" },
            { text: "runs," },
            { text: "too." },
          ],
          translation: "A velhinha corre também.",
        },
        // Sentence 12
        {
          segments: [
            { text: "She" },
            { text: "wants" },
            { text: "her" },
            { text: "letter." },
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
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-12", [
        // Sentence 1
        {
          segments: [
            { text: "Simon" },
            { text: "and" },
            { text: "the" },
            { text: "old" },
            { text: "woman" },
            { text: "run" },
            { text: "fast." },
          ],
          translation: "Simon e a velhinha correm rápido.",
        },
        // Sentence 2
        {
          segments: [
            { text: "They" },
            { text: "are" },
            { text: "near" },
            { text: "the" },
            { text: "paper" },
            { text: "now." },
          ],
          translation: "Eles estão perto do papel agora.",
        },
        // Sentence 3
        {
          segments: [
            { text: "“Woof!”" },
          ],
          translation: "“Au!”",
        },
        // Sentence 4
        {
          segments: [
            { text: "“What" },
            { text: "is" },
            { text: "that?" },
            { text: "It’s" },
            { text: "a" },
            { text: "dog!”" },
          ],
          translation: "“O que é isso? É um cachorro!”",
        },
        // Sentence 5
        {
          segments: [
            { text: "He’s" },
            { text: "running" },
            { text: "very" },
            { text: "fast." },
          ],
          translation: "Ele está correndo muito rápido.",
        },
        // Sentence 6
        {
          segments: [
            { text: "He" },
            { text: "runs" },
            { text: "to" },
            { text: "the" },
            { text: "paper" },
            { text: "and" },
            { text: "catches" },
            { text: "it" },
            { text: "in" },
            { text: "his" },
            { text: "mouth." },
          ],
          translation: "Ele corre até o papel e o pega com a boca.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“My" },
            { text: "ticket!”" },
            { text: "Simon" },
            { text: "says." },
          ],
          translation: "“Meu bilhete!” Simon diz.",
        },
        // Sentence 8
        {
          segments: [
            { text: "“My" },
            { text: "letter!”" },
            { text: "the" },
            { text: "old" },
            { text: "woman" },
            { text: "says." },
          ],
          translation: "“Minha carta!” a velhinha diz.",
        },
        // Sentence 9
        {
          segments: [
            { text: "The" },
            { text: "dog" },
            { text: "runs" },
            { text: "along" },
            { text: "the" },
            { text: "boat." },
          ],
          translation: "O cachorro corre pelo barco.",
        },
        // Sentence 10
        {
          segments: [
            { text: "“Catch" },
            { text: "the" },
            { text: "dog!”" },
            { text: "Simon" },
            { text: "says." },
          ],
          translation: "“Pega o cachorro!” Simon diz.",
        },
        // Sentence 11
        {
          segments: [
            { text: "“Stop" },
            { text: "him!”" },
            { text: "says" },
            { text: "the" },
            { text: "old" },
            { text: "woman." },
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
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-13", [
        // Sentence 1
        {
          segments: [
            { text: "The" },
            { text: "dog" },
            { text: "is" },
            { text: "happy." },
          ],
          translation: "O cachorro está feliz.",
        },
        // Sentence 2
        {
          segments: [
            { text: "He" },
            { text: "can" },
            { text: "run" },
            { text: "fast." },
          ],
          translation: "Ele consegue correr rápido.",
        },
        // Sentence 3
        {
          segments: [
            { text: "He’s" },
            { text: "playing" },
            { text: "a" },
            { text: "game" },
            { text: "with" },
            { text: "Simon" },
            { text: "and" },
            { text: "the" },
            { text: "old" },
            { text: "woman." },
          ],
          translation: "Ele está jogando um jogo com Simon e a velhinha.",
        },
        // Sentence 4
        {
          segments: [
            { text: "He" },
            { text: "doesn’t" },
            { text: "see" },
            { text: "Samantha." },
          ],
          translation: "Ele não vê Samantha.",
        },
        // Sentence 5
        {
          segments: [
            { text: "Samantha" },
            { text: "jumps" },
            { text: "up" },
            { text: "and" },
            { text: "catches" },
            { text: "him." },
          ],
          translation: "Samantha pula e o pega.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“I’ve" },
            { text: "got" },
            { text: "him," },
            { text: "Simon,”" },
            { text: "Samantha" },
            { text: "says." },
          ],
          translation: "“Peguei ele, Simon”, Samantha diz.",
        },
        // Sentence 7
        {
          segments: [
            { text: "Simon" },
            { text: "and" },
            { text: "the" },
            { text: "old" },
            { text: "woman" },
            { text: "run" },
            { text: "to" },
            { text: "Samantha." },
          ],
          translation: "Simon e a velhinha correm até Samantha.",
        },
        // Sentence 8
        {
          segments: [
            { text: "The" },
            { text: "paper’s" },
            { text: "in" },
            { text: "the" },
            { text: "dog’s" },
            { text: "mouth." },
          ],
          translation: "O papel está na boca do cachorro.",
        },
        // Sentence 9
        {
          segments: [
            { text: "Simon" },
            { text: "looks" },
            { text: "at" },
            { text: "it." },
          ],
          translation: "Simon olha para o papel.",
        },
        // Sentence 10
        {
          segments: [
            { text: "“That’s" },
            { text: "not" },
            { text: "my" },
            { text: "ticket,”" },
            { text: "he" },
            { text: "says." },
          ],
          translation: "“Esse não é o meu bilhete”, ele diz.",
        },
        // Sentence 11
        {
          segments: [
            { text: "“No,”" },
            { text: "the" },
            { text: "old" },
            { text: "woman" },
            { text: "says." },
          ],
          translation: "“Não”, a velhinha diz.",
        },
        // Sentence 12
        {
          segments: [
            { text: "“It’s" },
            { text: "my" },
            { text: "letter.”" },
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
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-14", [
        // Sentence 1
        {
          segments: [
            { text: "The" },
            { text: "dog" },
            { text: "likes" },
            { text: "Simon" },
            { text: "and" },
            { text: "Samantha," },
            { text: "but" },
            { text: "he" },
            { text: "doesn’t" },
            { text: "like" },
            { text: "the" },
            { text: "old" },
            { text: "woman." },
          ],
          translation: "O cachorro gosta de Simon e Samantha, mas não gosta da velhinha.",
        },
        // Sentence 2
        {
          segments: [
            { text: "He" },
            { text: "takes" },
            { text: "her" },
            { text: "coat" },
            { text: "in" },
            { text: "his" },
            { text: "mouth" },
            { text: "and" },
            { text: "pulls" },
            { text: "it." },
          ],
          translation: "Ele pega o casaco dela com a boca e puxa.",
        },
        // Sentence 3
        {
          segments: [
            { text: "The" },
            { text: "coat" },
            { text: "falls" },
            { text: "to" },
            { text: "the" },
            { text: "ground." },
          ],
          translation: "O casaco cai no chão.",
        },
        // Sentence 4
        {
          segments: [
            { text: "The" },
            { text: "wind" },
            { text: "takes" },
            { text: "the" },
            { text: "old" },
            { text: "woman’s" },
            { text: "hat." },
          ],
          translation: "O vento leva o chapéu da velhinha.",
        },
        // Sentence 5
        {
          segments: [
            { text: "It" },
            { text: "falls" },
            { text: "into" },
            { text: "the" },
            { text: "water." },
          ],
          translation: "Ele cai na água.",
        },
        // Sentence 6
        {
          segments: [
            { text: "Her" },
            { text: "hair" },
            { text: "falls" },
            { text: "with" },
            { text: "the" },
            { text: "hat." },
          ],
          translation: "O cabelo dela cai junto com o chapéu.",
        },
        // Sentence 7
        {
          segments: [
            { text: "Simon" },
            { text: "and" },
            { text: "Samantha" },
            { text: "look" },
            { text: "at" },
            { text: "the" },
            { text: "old" },
            { text: "woman." },
          ],
          translation: "Simon e Samantha olham para a velhinha.",
        },
        // Sentence 8
        {
          segments: [
            { text: "It’s" },
            { text: "not" },
            { text: "an" },
            { text: "old" },
            { text: "woman!" },
          ],
          translation: "Não é uma velhinha!",
        },
        // Sentence 9
        {
          segments: [
            { text: "It’s" },
            { text: "a" },
            { text: "man!" },
          ],
          translation: "É um homem!",
        },
        // Sentence 10
        {
          segments: [
            { text: "“The" },
            { text: "spy!”" },
            { text: "Simon" },
            { text: "says." },
          ],
          translation: "“O espião!” Simon diz.",
        },
        // Sentence 11
        {
          segments: [
            { text: "“Police!" },
            { text: "Come" },
            { text: "here!”" },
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
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-15", [
        // Sentence 1
        {
          segments: [
            { text: "The" },
            { text: "police" },
            { text: "are" },
            { text: "very" },
            { text: "happy." },
          ],
          translation: "Os policiais ficam muito felizes.",
        },
        // Sentence 2
        {
          segments: [
            { text: "“Thank" },
            { text: "you," },
            { text: "Simon,”" },
            { text: "they" },
            { text: "say." },
          ],
          translation: "“Obrigado, Simon”, eles dizem.",
        },
        // Sentence 3
        {
          segments: [
            { text: "“Now" },
            { text: "we" },
            { text: "have" },
            { text: "the" },
            { text: "spy." },
            { text: "But" },
            { text: "the" },
            { text: "spy" },
            { text: "has" },
            { text: "a" },
            { text: "letter." },
            { text: "The" },
            { text: "letter" },
            { text: "has" },
            { text: "names" },
            { text: "and" },
            { text: "addresses" },
            { text: "on" },
            { text: "it." },
            { text: "We" },
            { text: "want" },
            { text: "the" },
            { text: "letter" },
            { text: "but" },
            { text: "we" },
            { text: "can’t" },
            { text: "find" },
            { text: "it." },
            { text: "Where" },
            { text: "is" },
            { text: "it?" },
            { text: "Do" },
            { text: "you" },
            { text: "know?”" },
          ],
          translation: "“Agora temos o espião. Mas o espião tem uma carta. A carta tem nomes e endereços. Queremos a carta, mas não conseguimos encontrá-la. Onde ela está? Você sabe?”",
        },
        // Sentence 4
        {
          segments: [
            { text: "Simon" },
            { text: "looks" },
            { text: "at" },
            { text: "the" },
            { text: "dog." },
          ],
          translation: "Simon olha para o cachorro.",
        },
        // Sentence 5
        {
          segments: [
            { text: "The" },
            { text: "dog" },
            { text: "looks" },
            { text: "at" },
            { text: "Simon." },
          ],
          translation: "O cachorro olha para Simon.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“There’s" },
            { text: "the" },
            { text: "letter,”" },
            { text: "Simon" },
            { text: "says." },
          ],
          translation: "“A carta está ali”, Simon diz.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“Where?”" },
            { text: "says" },
            { text: "the" },
            { text: "policeman." },
          ],
          translation: "“Onde?” diz o policial.",
        },
        // Sentence 8
        {
          segments: [
            { text: "“It’s" },
            { text: "in" },
            { text: "the" },
            { text: "dog,”" },
            { text: "Simon" },
            { text: "says." },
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
