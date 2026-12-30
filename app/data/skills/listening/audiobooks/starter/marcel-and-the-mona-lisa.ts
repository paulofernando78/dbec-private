import { createSentenceTracks } from "../sentence-tracks";
import type { AudiobookSection } from "./a-new-zealand-adventure";

const imageBase =
  "/media/images/skills/listening/audiobooks/starter/marcel-and-the-mona-lisa";
const localBase =
  "local-media/images/skills/listening/audiobooks/starter/marcel-and-the-mona-lisa";

const audioBase =
  "/media/audio/skills/listening/audiobooks/starter/marcel-and-the-mona-lisa";
const sentenceTracks = createSentenceTracks(audioBase);

export const marcelAndTheMonaLisa = {
  slug: "marcel-and-the-mona-lisa",
  title: "Marcel and the Mona Lisa",
  audio: "",
  sections: [
    {
      id: "summary",
      title: "Summary",
      // LISTEN
      localMedia: `${localBase}/cover.avif`,
      r2: `${imageBase}/cover.avif`,
      imageAlt: "Cover of Marcel and the Mona Lisa.",
      mediaPosition: "left",
      prose: "Marcel is a French mouse, and a detective. One evening, at the Louvre museum, he sees a man steal a famous painting — the Mona Lisa. Marcel follows the thief to Venice and risks his life to get the painting back again.",
    },
    {
      id: "page-1",
      title: "Page 1",
      // LISTEN
      localMedia: `${localBase}/page-1.avif`,
      r2: `${imageBase}/page-1.avif`,
      imageAlt: "Marcel arriving at the Louvre with flowers.",
      mediaPosition: "left",
      prose: `Marcel is a French mouse, and a detective. He has lots of friends in Paris. One of them is Céline. She paints pictures and is very beautiful. Céline’s home is at the Louvre. Marcel often goes there for dinner. One evening in May he arrives with some pink flowers. There is a guard at the door. “I don’t know him,” Marcel thinks. “He must be new.” Then he walks inside.`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-1", [
        // Sentence 1
        {
          segments: [
            { word: "Marcel" },
            { word: "is" },
            { word: "a" },
            { word: "French" },
            { word: "mouse," },
            { word: "and" },
            { word: "a" },
            { word: "detective." },
          ],
          translation: "Marcel é um rato francês e detetive.",
        },
        // Sentence 2
        {
          segments: [
            { word: "He" },
            { word: "has" },
            { word: "lots" },
            { word: "of" },
            { word: "friends" },
            { word: "in" },
            { word: "Paris." },
          ],
          translation: "Ele tem muitos amigos em Paris.",
        },
        // Sentence 3
        {
          segments: [
            { word: "One" },
            { word: "of" },
            { word: "them" },
            { word: "is" },
            { word: "Céline." },
          ],
          translation: "Uma delas é Céline.",
        },
        // Sentence 4
        {
          segments: [
            { word: "She" },
            { word: "paints" },
            { word: "pictures" },
            { word: "and" },
            { word: "is" },
            { word: "very" },
            { word: "beautiful." },
          ],
          translation: "Ela pinta quadros e é muito bonita.",
        },
        // Sentence 5
        {
          segments: [
            { word: "Céline’s" },
            { word: "home" },
            { word: "is" },
            { word: "at" },
            { word: "the" },
            { word: "Louvre." },
          ],
          translation: "A casa de Céline fica no Louvre.",
        },
        // Sentence 6
        {
          segments: [
            { word: "Marcel" },
            { word: "often" },
            { word: "goes" },
            { word: "there" },
            { word: "for" },
            { word: "dinner." },
          ],
          translation: "Marcel costuma ir lá para jantar.",
        },
        // Sentence 7
        {
          segments: [
            { word: "One" },
            { word: "evening" },
            { word: "in" },
            { word: "May" },
            { word: "he" },
            { word: "arrives" },
            { word: "with" },
            { word: "some" },
            { word: "pink" },
            { word: "flowers." },
          ],
          translation: "Numa noite de maio, ele chega com algumas flores cor-de-rosa.",
        },
        // Sentence 8
        {
          segments: [
            { word: "There" },
            { word: "is" },
            { word: "a" },
            { word: "guard" },
            { word: "at" },
            { word: "the" },
            { word: "door." },
          ],
          translation: "Há um guarda na porta.",
        },
        // Sentence 9
        {
          segments: [
            { word: "“I" },
            { word: "don’t" },
            { word: "know" },
            { word: "him,”" },
            { word: "Marcel" },
            { word: "thinks." },
          ],
          translation: "“Não conheço ele”, pensa Marcel.",
        },
        // Sentence 10
        {
          segments: [
            { word: "“He" },
            { word: "must" },
            { word: "be" },
            { word: "new.”" },
          ],
          translation: "“Deve ser novo aqui.”",
        },
        // Sentence 11
        {
          segments: [
            { word: "Then" },
            { word: "he" },
            { word: "walks" },
            { word: "inside." },
          ],
          translation: "Depois, ele entra.",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "Where does Céline live?",
          options: [
            { option: "She lives in New York." },
            { option: "She lives at the Louvre.", isCorrect: true },
            { option: "She lives in a small village in Italy." },
          ],
        },
        {
          question: "Why does Marcel think the guard is new?",
          options: [
            {
              option:
                "He thinks the guard is new because he does not know him.",
              isCorrect: true,
            },
            {
              option:
                "He thinks the guard is new because Céline tells him about a new guard.",
            },
          ],
        },
      ],
    },
    {
      id: "page-2",
      title: "Page 2",
      // LISTEN
      localMedia: `${localBase}/page-2.avif`,
      r2: `${imageBase}/page-2.avif`,
      imageAlt: "Marcel and Céline talking in her home at the Louvre.",
      mediaPosition: "left",
      prose: `The two friends eat, drink and talk all evening. Céline shows Marcel her new paintings. They talk about their summer holiday in New York. They laugh, play jazz records and tell lots of stories. Then at 11 o’clock Marcel puts on his coat. “It’s late,” he says. “I must go home.” Two minutes later he leaves. “Good night,” says Céline. Then she closes her front door.`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-2", [
        // Sentence 1
        {
          segments: [
            { word: "The" },
            { word: "two" },
            { word: "friends" },
            { word: "eat," },
            { word: "drink" },
            { word: "and" },
            { word: "talk" },
            { word: "all" },
            { word: "evening." },
          ],
          translation: "Os dois amigos comem, bebem e conversam a noite toda.",
        },
        // Sentence 2
        {
          segments: [
            { word: "Céline" },
            { word: "shows" },
            { word: "Marcel" },
            { word: "her" },
            { word: "new" },
            { word: "paintings." },
          ],
          translation: "Céline mostra a Marcel os seus novos quadros.",
        },
        // Sentence 3
        {
          segments: [
            { word: "They" },
            { word: "talk" },
            { word: "about" },
            { word: "their" },
            { word: "summer" },
            { word: "holiday" },
            { word: "in" },
            { word: "New" },
            { word: "York." },
          ],
          translation: "Eles conversam sobre as férias de verão em Nova York.",
        },
        // Sentence 4
        {
          segments: [
            { word: "They" },
            { word: "laugh," },
            { word: "play" },
            { word: "jazz" },
            { word: "records" },
            { word: "and" },
            { word: "tell" },
            { word: "lots" },
            { word: "of" },
            { word: "stories." },
          ],
          translation: "Eles riem, tocam discos de jazz e contam muitas histórias.",
        },
        // Sentence 5
        {
          segments: [
            { word: "Then" },
            { word: "at" },
            { word: "11" },
            { word: "o’clock" },
            { word: "Marcel" },
            { word: "puts" },
            { word: "on" },
            { word: "his" },
            { word: "coat." },
          ],
          translation: "Então, às 11 horas, Marcel veste o casaco.",
        },
        // Sentence 6
        {
          segments: [
            { word: "“It’s" },
            { word: "late,”" },
            { word: "he" },
            { word: "says." },
          ],
          translation: "“Já é tarde”, ele diz.",
        },
        // Sentence 7
        {
          segments: [
            { word: "“I" },
            { word: "must" },
            { word: "go" },
            { word: "home.”" },
          ],
          translation: "“Preciso ir para casa.”",
        },
        // Sentence 8
        {
          segments: [
            { word: "Two" },
            { word: "minutes" },
            { word: "later" },
            { word: "he" },
            { word: "leaves." },
          ],
          translation: "Dois minutos depois, ele vai embora.",
        },
        // Sentence 9
        {
          segments: [
            { word: "“Good" },
            { word: "night,”" },
            { word: "says" },
            { word: "Céline." },
          ],
          translation: "“Boa noite”, diz Céline.",
        },
        // Sentence 10
        {
          segments: [
            { word: "Then" },
            { word: "she" },
            { word: "closes" },
            { word: "her" },
            { word: "front" },
            { word: "door." },
          ],
          translation: "Depois, ela fecha a porta da frente.",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "What do Marcel and Céline talk about?",
          options: [
            { option: "They talk about a train journey to Italy." },
            { option: "They talk about the cats in Céline’s house." },
            {
              option: "They talk about their summer holiday in New York.",
              isCorrect: true,
            },
          ],
        },
        {
          question: "What time does Marcel leave?",
          options: [
            { option: "He leaves at nine o’clock." },
            { option: "He leaves at eleven o’clock.", isCorrect: true },
            { option: "He leaves at midnight." },
          ],
        },
      ],
    },
    {
      id: "page-3",
      title: "Page 3",
      // LISTEN
      localMedia: `${localBase}/page-3.avif`,
      r2: `${imageBase}/page-3.avif`,
      imageAlt: "Marcel watching the guard steal the Mona Lisa.",
      mediaPosition: "left",
      prose: `Marcel walks across the floor. He is very happy. Then he stops. The room is dark, but he can see something. What is it? A man? A man with a long knife? Yes! Suddenly Marcel’s mouth is very dry. He runs to the wall. Then, after five seconds he looks again. This time he can see the man’s face. “It’s that new guard,” he thinks. “And he’s... he’s stealing the Mona Lisa!”`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-3", [
        // Sentence 1
        {
          segments: [
            { word: "Marcel" },
            { word: "walks" },
            { word: "across" },
            { word: "the" },
            { word: "floor." },
          ],
          translation: "Marcel caminha pelo chão.",
        },
        // Sentence 2
        {
          segments: [
            { word: "He" },
            { word: "is" },
            { word: "very" },
            { word: "happy." },
          ],
          translation: "Ele está muito feliz.",
        },
        // Sentence 3
        {
          segments: [
            { word: "Then" },
            { word: "he" },
            { word: "stops." },
          ],
          translation: "Então ele para.",
        },
        // Sentence 4
        {
          segments: [
            { word: "The" },
            { word: "room" },
            { word: "is" },
            { word: "dark," },
            { word: "but" },
            { word: "he" },
            { word: "can" },
            { word: "see" },
            { word: "something." },
          ],
          translation: "A sala está escura, mas ele consegue ver alguma coisa.",
        },
        // Sentence 5
        {
          segments: [
            { word: "What" },
            { word: "is" },
            { word: "it?" },
          ],
          translation: "O que é aquilo?",
        },
        // Sentence 6
        {
          segments: [
            { word: "A" },
            { word: "man?" },
          ],
          translation: "Um homem?",
        },
        // Sentence 7
        {
          segments: [
            { word: "A" },
            { word: "man" },
            { word: "with" },
            { word: "a" },
            { word: "long" },
            { word: "knife?" },
          ],
          translation: "Um homem com uma faca comprida?",
        },
        // Sentence 8
        {
          segments: [
            { word: "Yes!" },
          ],
          translation: "Sim!",
        },
        // Sentence 9
        {
          segments: [
            { word: "Suddenly" },
            { word: "Marcel’s" },
            { word: "mouth" },
            { word: "is" },
            { word: "very" },
            { word: "dry." },
          ],
          translation: "De repente, a boca de Marcel fica muito seca.",
        },
        // Sentence 10
        {
          segments: [
            { word: "He" },
            { word: "runs" },
            { word: "to" },
            { word: "the" },
            { word: "wall." },
          ],
          translation: "Ele corre até a parede.",
        },
        // Sentence 11
        {
          segments: [
            { word: "Then," },
            { word: "after" },
            { word: "five" },
            { word: "seconds" },
            { word: "he" },
            { word: "looks" },
            { word: "again." },
          ],
          translation: "Então, depois de cinco segundos, ele olha de novo.",
        },
        // Sentence 12
        {
          segments: [
            { word: "This" },
            { word: "time" },
            { word: "he" },
            { word: "can" },
            { word: "see" },
            { word: "the" },
            { word: "man’s" },
            { word: "face." },
          ],
          translation: "Dessa vez, ele consegue ver o rosto do homem.",
        },
        // Sentence 13
        {
          segments: [
            { word: "“It’s" },
            { word: "that" },
            { word: "new" },
            { word: "guard,”" },
            { word: "he" },
            { word: "thinks." },
          ],
          translation: "“É aquele guarda novo”, ele pensa.",
        },
        // Sentence 14
        {
          segments: [
            { word: "“And" },
            { word: "he’s..." },
            { word: "he’s" },
            { word: "stealing" },
            { word: "the" },
            { word: "Mona" },
            { word: "Lisa!”" },
          ],
          translation: "“E ele... ele está roubando a Mona Lisa!”",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "What does Marcel see in the dark room?",
          options: [
            { option: "He sees a cat near the wall." },
            { option: "He sees a man with a long knife.", isCorrect: true },
            { option: "He sees a black bag on the table." },
          ],
        },
        {
          question: "What is the man stealing?",
          options: [
            { option: "He is stealing the Mona Lisa.", isCorrect: true },
            { option: "He is stealing a newspaper." },
            { option: "He is stealing some flowers." },
          ],
        },
      ],
    },
    {
      id: "page-4",
      title: "Page 4",
      // LISTEN
      localMedia: `${localBase}/page-4.avif`,
      r2: `${imageBase}/page-4.avif`,
      imageAlt: "The thief putting the painting into a black bag.",
      mediaPosition: "left",
      prose: `Next to the thief there is a black bag. Two minutes later the Mona Lisa is inside it. The thief smiles and picks up the bag. But a second later he puts it down again. “Car keys,” he says, and begins to look in all his pockets. “All right — this is it,” Marcel thinks. “It’s now or never.” He runs along the wall very fast, climbs up the tall, black bag, and jumps inside it.`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-4", [
        // Sentence 1
        {
          segments: [
            { word: "Next" },
            { word: "to" },
            { word: "the" },
            { word: "thief" },
            { word: "there" },
            { word: "is" },
            { word: "a" },
            { word: "black" },
            { word: "bag." },
          ],
          translation: "Ao lado do ladrão, há uma bolsa preta.",
        },
        // Sentence 2
        {
          segments: [
            { word: "Two" },
            { word: "minutes" },
            { word: "later" },
            { word: "the" },
            { word: "Mona" },
            { word: "Lisa" },
            { word: "is" },
            { word: "inside" },
            { word: "it." },
          ],
          translation: "Dois minutos depois, a Mona Lisa está dentro dela.",
        },
        // Sentence 3
        {
          segments: [
            { word: "The" },
            { word: "thief" },
            { word: "smiles" },
            { word: "and" },
            { word: "picks" },
            { word: "up" },
            { word: "the" },
            { word: "bag." },
          ],
          translation: "O ladrão sorri e pega a bolsa.",
        },
        // Sentence 4
        {
          segments: [
            { word: "But" },
            { word: "a" },
            { word: "second" },
            { word: "later" },
            { word: "he" },
            { word: "puts" },
            { word: "it" },
            { word: "down" },
            { word: "again." },
          ],
          translation: "Mas, um segundo depois, ele a coloca no chão de novo.",
        },
        // Sentence 5
        {
          segments: [
            { word: "“Car" },
            { word: "keys,”" },
            { word: "he" },
            { word: "says," },
            { word: "and" },
            { word: "begins" },
            { word: "to" },
            { word: "look" },
            { word: "in" },
            { word: "all" },
            { word: "his" },
            { word: "pockets." },
          ],
          translation: "“As chaves do carro”, ele diz, e começa a revistar todos os bolsos.",
        },
        // Sentence 6
        {
          segments: [
            { word: "“All" },
            { word: "right" },
            { word: "—" },
            { word: "this" },
            { word: "is" },
            { word: "it,”" },
            { word: "Marcel" },
            { word: "thinks." },
          ],
          translation: "“Muito bem — é agora”, pensa Marcel.",
        },
        // Sentence 7
        {
          segments: [
            { word: "“It’s" },
            { word: "now" },
            { word: "or" },
            { word: "never.”" },
          ],
          translation: "“É agora ou nunca.”",
        },
        // Sentence 8
        {
          segments: [
            { word: "He" },
            { word: "runs" },
            { word: "along" },
            { word: "the" },
            { word: "wall" },
            { word: "very" },
            { word: "fast," },
            { word: "climbs" },
            { word: "up" },
            { word: "the" },
            { word: "tall," },
            { word: "black" },
            { word: "bag," },
            { word: "and" },
            { word: "jumps" },
            { word: "inside" },
            { word: "it." },
          ],
          translation: "Ele corre bem rápido pela parede, sobe pela bolsa preta e comprida e salta para dentro dela.",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "What does the thief put the painting into?",
          options: [
            { option: "He puts the painting into a car." },
            {
              option: "He puts the painting into a black bag.",
              isCorrect: true,
            },
            { option: "He puts the painting into his coat." },
          ],
        },
        {
          question: "Why does the thief put the bag down again?",
          options: [
            {
              option: "He puts the bag down because he needs his car keys.",
              isCorrect: true,
            },
            {
              option: "He puts the bag down because the bag is very heavy.",
            },
            { option: "He puts the bag down because he sees Marcel." },
          ],
        },
      ],
    },
    {
      id: "page-5",
      title: "Page 5",
      // LISTEN
      localMedia: `${localBase}/page-5.avif`,
      r2: `${imageBase}/page-5.avif`,
      imageAlt: "Marcel hidden in the bag with the Mona Lisa.",
      mediaPosition: "left",
      prose: `At the bottom of the bag Marcel can see a face. The Mona Lisa’s face. She is smiling at him. “Now what?” he asks her. There is no answer, but at that moment the bag starts to move. Marcel can hear lots of noises: a motor starts — traffic goes by — a radio plays. Then the bag suddenly stops. Marcel climbs the painting and looks out. “A railway station!”`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-5", [
        // Sentence 1
        {
          segments: [
            { word: "At" },
            { word: "the" },
            { word: "bottom" },
            { word: "of" },
            { word: "the" },
            { word: "bag" },
            { word: "Marcel" },
            { word: "can" },
            { word: "see" },
            { word: "a" },
            { word: "face." },
          ],
          translation: "No fundo da bolsa, Marcel consegue ver um rosto.",
        },
        // Sentence 2
        {
          segments: [
            { word: "The" },
            { word: "Mona" },
            { word: "Lisa’s" },
            { word: "face." },
          ],
          translation: "O rosto da Mona Lisa.",
        },
        // Sentence 3
        {
          segments: [
            { word: "She" },
            { word: "is" },
            { word: "smiling" },
            { word: "at" },
            { word: "him." },
          ],
          translation: "Ela está sorrindo para ele.",
        },
        // Sentence 4
        {
          segments: [
            { word: "“Now" },
            { word: "what?”" },
            { word: "he" },
            { word: "asks" },
            { word: "her." },
          ],
          translation: "“E agora?”, ele pergunta a ela.",
        },
        // Sentence 5
        {
          segments: [
            { word: "There" },
            { word: "is" },
            { word: "no" },
            { word: "answer," },
            { word: "but" },
            { word: "at" },
            { word: "that" },
            { word: "moment" },
            { word: "the" },
            { word: "bag" },
            { word: "starts" },
            { word: "to" },
            { word: "move." },
          ],
          translation: "Não há resposta, mas naquele momento a bolsa começa a se mexer.",
        },
        // Sentence 6
        {
          segments: [
            { word: "Marcel" },
            { word: "can" },
            { word: "hear" },
            { word: "lots" },
            { word: "of" },
            { word: "noises:" },
            { word: "a" },
            { word: "motor" },
            { word: "starts" },
            { word: "—" },
            { word: "traffic" },
            { word: "goes" },
            { word: "by" },
            { word: "—" },
            { word: "a" },
            { word: "radio" },
            { word: "plays." },
          ],
          translation: "Marcel ouve um monte de barulhos: um motor liga — o trânsito passa — um rádio toca.",
        },
        // Sentence 7
        {
          segments: [
            { word: "Then" },
            { word: "the" },
            { word: "bag" },
            { word: "suddenly" },
            { word: "stops." },
          ],
          translation: "Então a bolsa para de repente.",
        },
        // Sentence 8
        {
          segments: [
            { word: "Marcel" },
            { word: "climbs" },
            { word: "the" },
            { word: "painting" },
            { word: "and" },
            { word: "looks" },
            { word: "out." },
          ],
          translation: "Marcel sobe pelo quadro e olha para fora.",
        },
        // Sentence 9
        {
          segments: [
            { word: "“A" },
            { word: "railway" },
            { word: "station!”" },
          ],
          translation: "“Uma estação de trem!”",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "Whose face does Marcel see at the bottom of the bag?",
          options: [
            { option: "He sees Céline’s face." },
            { option: "He sees the new guard’s face." },
            { option: "He sees the Mona Lisa’s face.", isCorrect: true },
          ],
        },
        {
          question: "Where does the bag stop?",
          options: [
            { option: "The bag stops at the Louvre." },
            { option: "The bag stops at a railway station.", isCorrect: true },
            { option: "The bag stops in a quiet street." },
          ],
        },
      ],
    },
    {
      id: "page-6",
      title: "Page 6",
      // LISTEN
      localMedia: `${localBase}/page-6.avif`,
      r2: `${imageBase}/page-6.avif`,
      imageAlt: "The two thieves talking on the train.",
      mediaPosition: "left",
      prose: `Five minutes later the Louvre “guard” gets on a train. He sits next to a thin man in sunglasses and a white jacket. “Have you got it, Antoine?” the thin man asks. “Yes,” the guard answers. After that the train starts and there is a lot of noise. “Oh no! Now I can’t hear them,” Marcel thinks. But he can hear one or two words. “Italy”, for example, and “all those cats”. Then he goes to sleep and has a very bad dream.`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-6", [
        // Sentence 1
        {
          segments: [
            { word: "Five" },
            { word: "minutes" },
            { word: "later" },
            { word: "the" },
            { word: "Louvre" },
            { word: "“guard”" },
            { word: "gets" },
            { word: "on" },
            { word: "a" },
            { word: "train." },
          ],
          translation: "Cinco minutos depois, o “guarda” do Louvre embarca num trem.",
        },
        // Sentence 2
        {
          segments: [
            { word: "He" },
            { word: "sits" },
            { word: "next" },
            { word: "to" },
            { word: "a" },
            { word: "thin" },
            { word: "man" },
            { word: "in" },
            { word: "sunglasses" },
            { word: "and" },
            { word: "a" },
            { word: "white" },
            { word: "jacket." },
          ],
          translation: "Ele se senta ao lado de um homem magro, de óculos de sol e paletó branco.",
        },
        // Sentence 3
        {
          segments: [
            { word: "“Have" },
            { word: "you" },
            { word: "got" },
            { word: "it," },
            { word: "Antoine?”" },
            { word: "the" },
            { word: "thin" },
            { word: "man" },
            { word: "asks." },
          ],
          translation: "“Você está com ela, Antoine?”, pergunta o homem magro.",
        },
        // Sentence 4
        {
          segments: [
            { word: "“Yes,”" },
            { word: "the" },
            { word: "guard" },
            { word: "answers." },
          ],
          translation: "“Sim”, responde o guarda.",
        },
        // Sentence 5
        {
          segments: [
            { word: "After" },
            { word: "that" },
            { word: "the" },
            { word: "train" },
            { word: "starts" },
            { word: "and" },
            { word: "there" },
            { word: "is" },
            { word: "a" },
            { word: "lot" },
            { word: "of" },
            { word: "noise." },
          ],
          translation: "Depois disso, o trem parte e há muito barulho.",
        },
        // Sentence 6
        {
          segments: [
            { word: "“Oh" },
            { word: "no!" },
            { word: "Now" },
            { word: "I" },
            { word: "can’t" },
            { word: "hear" },
            { word: "them,”" },
            { word: "Marcel" },
            { word: "thinks." },
          ],
          translation: "“Ah, não! Agora não consigo ouvi-los”, pensa Marcel.",
        },
        // Sentence 7
        {
          segments: [
            { word: "But" },
            { word: "he" },
            { word: "can" },
            { word: "hear" },
            { word: "one" },
            { word: "or" },
            { word: "two" },
            { word: "words." },
          ],
          translation: "Mas ele consegue ouvir uma ou duas palavras.",
        },
        // Sentence 8
        {
          segments: [
            { word: "“Italy”," },
            { word: "for" },
            { word: "example," },
            { word: "and" },
            { word: "“all" },
            { word: "those" },
            { word: "cats”." },
          ],
          translation: "“Itália”, por exemplo, e “todos aqueles gatos”.",
        },
        // Sentence 9
        {
          segments: [
            { word: "Then" },
            { word: "he" },
            { word: "goes" },
            { word: "to" },
            { word: "sleep" },
            { word: "and" },
            { word: "has" },
            { word: "a" },
            { word: "very" },
            { word: "bad" },
            { word: "dream." },
          ],
          translation: "Depois ele adormece e tem um sonho muito ruim.",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "Who does the guard sit next to on the train?",
          options: [
            { option: "He sits next to an old woman." },
            {
              option:
                "He sits next to a thin man in sunglasses and a white jacket.",
              isCorrect: true,
            },
            { option: "He sits next to a policeman." },
          ],
        },
        {
          question: "Which words does Marcel hear?",
          options: [
            {
              option: "He hears the words “Italy” and “all those cats”.",
              isCorrect: true,
            },
            { option: "He hears the words “Venice” and “Rome”." },
            { option: "He hears the words “Paris” and “New York”." },
          ],
        },
      ],
    },
    {
      id: "page-7",
      title: "Page 7",
      // LISTEN
      localMedia: `${localBase}/page-7.avif`,
      r2: `${imageBase}/page-7.avif`,
      imageAlt: "Marcel looking worried at the Mona Lisa.",
      mediaPosition: "left",
      prose: `“Cats!” Marcel looks at the Mona Lisa. His eyes are two big saucers. “But cats kill mice,” he thinks. “They eat them. And where are we going in Italy? Rome? Milan? Naples? ...” But at that moment Antoine puts the bag under the seat. “Now I really can’t hear,” Marcel thinks.`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-7", [
        // Sentence 1
        {
          segments: [
            { word: "“Cats!”" },
          ],
          translation: "“Gatos!”",
        },
        // Sentence 2
        {
          segments: [
            { word: "Marcel" },
            { word: "looks" },
            { word: "at" },
            { word: "the" },
            { word: "Mona" },
            { word: "Lisa." },
          ],
          translation: "Marcel olha para a Mona Lisa.",
        },
        // Sentence 3
        {
          segments: [
            { word: "His" },
            { word: "eyes" },
            { word: "are" },
            { word: "two" },
            { word: "big" },
            { word: "saucers." },
          ],
          translation: "Os olhos dele estão arregalados como dois pires.",
        },
        // Sentence 4
        {
          segments: [
            { word: "“But" },
            { word: "cats" },
            { word: "kill" },
            { word: "mice,”" },
            { word: "he" },
            { word: "thinks." },
          ],
          translation: "“Mas gatos matam ratos”, ele pensa.",
        },
        // Sentence 5
        {
          segments: [
            { word: "“They" },
            { word: "eat" },
            { word: "them." },
            { word: "And" },
            { word: "where" },
            { word: "are" },
            { word: "we" },
            { word: "going" },
            { word: "in" },
            { word: "Italy?" },
            { word: "Rome?" },
            { word: "Milan?" },
            { word: "Naples?" },
            { word: "...”" },
          ],
          translation: "“Eles comem os ratos. E para onde estamos indo na Itália? Roma? Milão? Nápoles?...”",
        },
        // Sentence 6
        {
          segments: [
            { word: "But" },
            { word: "at" },
            { word: "that" },
            { word: "moment" },
            { word: "Antoine" },
            { word: "puts" },
            { word: "the" },
            { word: "bag" },
            { word: "under" },
            { word: "the" },
            { word: "seat." },
          ],
          translation: "Mas, naquele momento, Antoine põe a bolsa debaixo do assento.",
        },
        // Sentence 7
        {
          segments: [
            { word: "“Now" },
            { word: "I" },
            { word: "really" },
            { word: "can’t" },
            { word: "hear,”" },
            { word: "Marcel" },
            { word: "thinks." },
          ],
          translation: "“Agora eu não consigo ouvir mesmo”, pensa Marcel.",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "Why is Marcel afraid of cats?",
          options: [
            {
              option: "He is afraid of cats because they kill and eat mice.",
              isCorrect: true,
            },
            { option: "He is afraid of cats because they are very big." },
            {
              option: "He is afraid of cats because they make a lot of noise.",
            },
          ],
        },
        {
          question: "Why can't Marcel hear any more?",
          options: [
            { option: "He cannot hear any more because he goes to sleep." },
            {
              option:
                "He cannot hear any more because the Mona Lisa is talking.",
            },
            {
              option:
                "He cannot hear any more because Antoine puts the bag under the seat.",
              isCorrect: true,
            },
          ],
        },
      ],
    },
    {
      id: "page-8",
      title: "Page 8",
      // LISTEN
      localMedia: `${localBase}/page-8.avif`,
      r2: `${imageBase}/page-8.avif`,
      imageAlt: "Marcel looking out of the train window.",
      mediaPosition: "left",
      prose: `Early next morning the sun is shining. Marcel opens his eyes and sees the Mona Lisa. Then he remembers where he is. He runs up the painting and looks at Antoine and Henri. “Good,” he thinks. “They’re asleep.” Ten seconds later, Marcel is standing at the window. He can see a small village and some mountains. Then a sign goes by: a hundred and eighty kilometres to Venice!`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-8", [
        // Sentence 1
        {
          segments: [
            { word: "Early" },
            { word: "next" },
            { word: "morning" },
            { word: "the" },
            { word: "sun" },
            { word: "is" },
            { word: "shining." },
          ],
          translation: "Na manhã seguinte, bem cedo, o sol está brilhando.",
        },
        // Sentence 2
        {
          segments: [
            { word: "Marcel" },
            { word: "opens" },
            { word: "his" },
            { word: "eyes" },
            { word: "and" },
            { word: "sees" },
            { word: "the" },
            { word: "Mona" },
            { word: "Lisa." },
          ],
          translation: "Marcel abre os olhos e vê a Mona Lisa.",
        },
        // Sentence 3
        {
          segments: [
            { word: "Then" },
            { word: "he" },
            { word: "remembers" },
            { word: "where" },
            { word: "he" },
            { word: "is." },
          ],
          translation: "Então ele lembra onde está.",
        },
        // Sentence 4
        {
          segments: [
            { word: "He" },
            { word: "runs" },
            { word: "up" },
            { word: "the" },
            { word: "painting" },
            { word: "and" },
            { word: "looks" },
            { word: "at" },
            { word: "Antoine" },
            { word: "and" },
            { word: "Henri." },
          ],
          translation: "Ele sobe correndo pelo quadro e olha para Antoine e Henri.",
        },
        // Sentence 5
        {
          segments: [
            { word: "“Good,”" },
            { word: "he" },
            { word: "thinks." },
          ],
          translation: "“Ótimo”, pensa ele.",
        },
        // Sentence 6
        {
          segments: [
            { word: "“They’re" },
            { word: "asleep.”" },
          ],
          translation: "“Eles estão dormindo.”",
        },
        // Sentence 7
        {
          segments: [
            { word: "Ten" },
            { word: "seconds" },
            { word: "later," },
            { word: "Marcel" },
            { word: "is" },
            { word: "standing" },
            { word: "at" },
            { word: "the" },
            { word: "window." },
          ],
          translation: "Dez segundos depois, Marcel está parado na janela.",
        },
        // Sentence 8
        {
          segments: [
            { word: "He" },
            { word: "can" },
            { word: "see" },
            { word: "a" },
            { word: "small" },
            { word: "village" },
            { word: "and" },
            { word: "some" },
            { word: "mountains." },
          ],
          translation: "Ele consegue ver uma pequena vila e algumas montanhas.",
        },
        // Sentence 9
        {
          segments: [
            { word: "Then" },
            { word: "a" },
            { word: "sign" },
            { word: "goes" },
            { word: "by:" },
            { word: "a" },
            { word: "hundred" },
            { word: "and" },
            { word: "eighty" },
            { word: "kilometres" },
            { word: "to" },
            { word: "Venice!" },
          ],
          translation: "Então passa uma placa: cento e oitenta quilômetros até Veneza!",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "Where are Antoine and Henri going?",
          options: [
            { option: "They are going to Rome." },
            { option: "They are going to Venice.", isCorrect: true },
            { option: "They are going to Paris." },
          ],
        },
        {
          question: "How far is it to Venice?",
          options: [
            { option: "It is eighty kilometres to Venice." },
            {
              option: "It is a hundred and eighty kilometres to Venice.",
              isCorrect: true,
            },
            { option: "It is three hundred kilometres to Venice." },
          ],
        },
      ],
    },
    {
      id: "page-9",
      title: "Page 9",
      // LISTEN
      localMedia: `${localBase}/page-9.avif`,
      r2: `${imageBase}/page-9.avif`,
      imageAlt: "The thieves in a gondola in Venice.",
      mediaPosition: "left",
      prose: `Two hours later Antoine and Henri are on a gondola. “Look,” says Antoine and laughs. He shows Henri a newspaper story. It says, “THIEVES TAKE DA VINCI PAINTING.” Henri says, “Be quiet!” and turns to the boatman. “Do you see that big palace on the left?” “Signor Spandini’s house?” “Yes. Stop there.” Inside the bag Marcel hears every word.`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-9", [
        // Sentence 1
        {
          segments: [
            { word: "Two" },
            { word: "hours" },
            { word: "later" },
            { word: "Antoine" },
            { word: "and" },
            { word: "Henri" },
            { word: "are" },
            { word: "on" },
            { word: "a" },
            { word: "gondola." },
          ],
          translation: "Duas horas depois, Antoine e Henri estão numa gôndola.",
        },
        // Sentence 2
        {
          segments: [
            { word: "“Look,”" },
            { word: "says" },
            { word: "Antoine" },
            { word: "and" },
            { word: "laughs." },
          ],
          translation: "“Olha só”, diz Antoine, rindo.",
        },
        // Sentence 3
        {
          segments: [
            { word: "He" },
            { word: "shows" },
            { word: "Henri" },
            { word: "a" },
            { word: "newspaper" },
            { word: "story." },
          ],
          translation: "Ele mostra a Henri uma notícia de jornal.",
        },
        // Sentence 4
        {
          segments: [
            { word: "It" },
            { word: "says," },
            { word: "“THIEVES" },
            { word: "TAKE" },
            { word: "DA" },
            { word: "VINCI" },
            { word: "PAINTING.”" },
          ],
          translation: "Ela diz: “LADRÕES ROUBAM QUADRO DE DA VINCI”.",
        },
        // Sentence 5
        {
          segments: [
            { word: "Henri" },
            { word: "says," },
            { word: "“Be" },
            { word: "quiet!”" },
            { word: "and" },
            { word: "turns" },
            { word: "to" },
            { word: "the" },
            { word: "boatman." },
          ],
          translation: "Henri diz “Fica quieto!” e se vira para o barqueiro.",
        },
        // Sentence 6
        {
          segments: [
            { word: "“Do" },
            { word: "you" },
            { word: "see" },
            { word: "that" },
            { word: "big" },
            { word: "palace" },
            { word: "on" },
            { word: "the" },
            { word: "left?”" },
          ],
          translation: "“Está vendo aquele palácio enorme à esquerda?”",
        },
        // Sentence 7
        {
          segments: [
            { word: "“Signor" },
            { word: "Spandini’s" },
            { word: "house?”" },
          ],
          translation: "“A casa do senhor Spandini?”",
        },
        // Sentence 8
        {
          segments: [
            { word: "“Yes." },
            { word: "Stop" },
            { word: "there.”" },
          ],
          translation: "“Sim. Pare ali.”",
        },
        // Sentence 9
        {
          segments: [
            { word: "Inside" },
            { word: "the" },
            { word: "bag" },
            { word: "Marcel" },
            { word: "hears" },
            { word: "every" },
            { word: "word." },
          ],
          translation: "Dentro da bolsa, Marcel ouve cada palavra.",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "What does the newspaper story say?",
          options: [
            {
              option: "It says that the police find the Mona Lisa.",
            },
            {
              option: "It says that thieves take a Da Vinci painting.",
              isCorrect: true,
            },
            { option: "It says that the Louvre is closed." },
          ],
        },
        {
          question: "Where do the thieves stop?",
          options: [
            {
              option: "They stop at Signor Spandini’s house.",
              isCorrect: true,
            },
            { option: "They stop at a railway station." },
            { option: "They stop at the Louvre." },
          ],
        },
      ],
    },
    {
      id: "page-10",
      title: "Page 10",
      // LISTEN
      localMedia: `${localBase}/page-10.avif`,
      r2: `${imageBase}/page-10.avif`,
      imageAlt: "The thieves meeting Signor Spandini.",
      mediaPosition: "left",
      prose: `An old woman answers the front door. “Come in,” she says to the two thieves. “Signor Spandini is waiting for you.” She takes them to a big, dark room. A fat man is sitting behind a desk. “Have you got it?” he asks. “Yes, Boss,” Henri answers. The bag is beside him. “I can’t stay in here,” Marcel thinks. He jumps out of the bag and hides behind a chair.`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-10", [
        // Sentence 1
        {
          segments: [
            { word: "An" },
            { word: "old" },
            { word: "woman" },
            { word: "answers" },
            { word: "the" },
            { word: "front" },
            { word: "door." },
          ],
          translation: "Uma senhora idosa atende à porta da frente.",
        },
        // Sentence 2
        {
          segments: [
            { word: "“Come" },
            { word: "in,”" },
            { word: "she" },
            { word: "says" },
            { word: "to" },
            { word: "the" },
            { word: "two" },
            { word: "thieves." },
          ],
          translation: "“Entrem”, ela diz aos dois ladrões.",
        },
        // Sentence 3
        {
          segments: [
            { word: "“Signor" },
            { word: "Spandini" },
            { word: "is" },
            { word: "waiting" },
            { word: "for" },
            { word: "you.”" },
          ],
          translation: "“O senhor Spandini está esperando vocês.”",
        },
        // Sentence 4
        {
          segments: [
            { word: "She" },
            { word: "takes" },
            { word: "them" },
            { word: "to" },
            { word: "a" },
            { word: "big," },
            { word: "dark" },
            { word: "room." },
          ],
          translation: "Ela os leva a uma sala grande e escura.",
        },
        // Sentence 5
        {
          segments: [
            { word: "A" },
            { word: "fat" },
            { word: "man" },
            { word: "is" },
            { word: "sitting" },
            { word: "behind" },
            { word: "a" },
            { word: "desk." },
          ],
          translation: "Um homem gordo está sentado atrás de uma escrivaninha.",
        },
        // Sentence 6
        {
          segments: [
            { word: "“Have" },
            { word: "you" },
            { word: "got" },
            { word: "it?”" },
            { word: "he" },
            { word: "asks." },
          ],
          translation: "“Vocês estão com ela?”, ele pergunta.",
        },
        // Sentence 7
        {
          segments: [
            { word: "“Yes," },
            { word: "Boss,”" },
            { word: "Henri" },
            { word: "answers." },
          ],
          translation: "“Sim, chefe”, responde Henri.",
        },
        // Sentence 8
        {
          segments: [
            { word: "The" },
            { word: "bag" },
            { word: "is" },
            { word: "beside" },
            { word: "him." },
          ],
          translation: "A bolsa está ao lado dele.",
        },
        // Sentence 9
        {
          segments: [
            { word: "“I" },
            { word: "can’t" },
            { word: "stay" },
            { word: "in" },
            { word: "here,”" },
            { word: "Marcel" },
            { word: "thinks." },
          ],
          translation: "“Não posso ficar aqui dentro”, pensa Marcel.",
        },
        // Sentence 10
        {
          segments: [
            { word: "He" },
            { word: "jumps" },
            { word: "out" },
            { word: "of" },
            { word: "the" },
            { word: "bag" },
            { word: "and" },
            { word: "hides" },
            { word: "behind" },
            { word: "a" },
            { word: "chair." },
          ],
          translation: "Ele pula para fora da bolsa e se esconde atrás de uma cadeira.",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "Who opens the front door?",
          options: [
            { option: "Signor Spandini opens the front door." },
            { option: "A policeman opens the front door." },
            { option: "An old woman opens the front door.", isCorrect: true },
          ],
        },
        {
          question: "Where does Marcel hide?",
          options: [
            { option: "He hides behind a chair.", isCorrect: true },
            { option: "He hides under the desk." },
            { option: "He hides in the black bag." },
          ],
        },
      ],
    },
    {
      id: "page-11",
      title: "Page 11",
      // LISTEN
      localMedia: `${localBase}/page-11.avif`,
      r2: `${imageBase}/page-11.avif`,
      imageAlt: "Marcel climbing a red curtain away from the cats.",
      mediaPosition: "left",
      prose: `“Good,” he thinks. “Now I can...” But then he goes cold. “Cats!” There are seven, eight — no nine of them in the room. Suddenly Marcel remembers Henri’s words — “all those cats.” Then he remembers his dream on the train. What can he do? Where can he go? But it is too late. One of the cats sees him. “Help!” Marcel thinks and climbs up a red curtain.`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-11", [
        // Sentence 1
        {
          segments: [
            { word: "“Good,”" },
            { word: "he" },
            { word: "thinks." },
          ],
          translation: "“Ótimo”, pensa ele.",
        },
        // Sentence 2
        {
          segments: [
            { word: "“Now" },
            { word: "I" },
            { word: "can...”" },
          ],
          translation: "“Agora eu posso...”",
        },
        // Sentence 3
        {
          segments: [
            { word: "But" },
            { word: "then" },
            { word: "he" },
            { word: "goes" },
            { word: "cold." },
          ],
          translation: "Mas, então, ele gela.",
        },
        // Sentence 4
        {
          segments: [
            { word: "“Cats!”" },
          ],
          translation: "“Gatos!”",
        },
        // Sentence 5
        {
          segments: [
            { word: "There" },
            { word: "are" },
            { word: "seven," },
            { word: "eight" },
            { word: "—" },
            { word: "no" },
            { word: "nine" },
            { word: "of" },
            { word: "them" },
            { word: "in" },
            { word: "the" },
            { word: "room." },
          ],
          translation: "Há sete, oito — não, nove deles na sala.",
        },
        // Sentence 6
        {
          segments: [
            { word: "Suddenly" },
            { word: "Marcel" },
            { word: "remembers" },
            { word: "Henri’s" },
            { word: "words" },
            { word: "—" },
            { word: "“all" },
            { word: "those" },
            { word: "cats.”" },
          ],
          translation: "De repente, Marcel lembra das palavras de Henri — “todos aqueles gatos”.",
        },
        // Sentence 7
        {
          segments: [
            { word: "Then" },
            { word: "he" },
            { word: "remembers" },
            { word: "his" },
            { word: "dream" },
            { word: "on" },
            { word: "the" },
            { word: "train." },
          ],
          translation: "Depois ele lembra do sonho que teve no trem.",
        },
        // Sentence 8
        {
          segments: [
            { word: "What" },
            { word: "can" },
            { word: "he" },
            { word: "do?" },
          ],
          translation: "O que ele pode fazer?",
        },
        // Sentence 9
        {
          segments: [
            { word: "Where" },
            { word: "can" },
            { word: "he" },
            { word: "go?" },
          ],
          translation: "Para onde ele pode ir?",
        },
        // Sentence 10
        {
          segments: [
            { word: "But" },
            { word: "it" },
            { word: "is" },
            { word: "too" },
            { word: "late." },
          ],
          translation: "Mas é tarde demais.",
        },
        // Sentence 11
        {
          segments: [
            { word: "One" },
            { word: "of" },
            { word: "the" },
            { word: "cats" },
            { word: "sees" },
            { word: "him." },
          ],
          translation: "Um dos gatos o vê.",
        },
        // Sentence 12
        {
          segments: [
            { word: "“Help!”" },
            { word: "Marcel" },
            { word: "thinks" },
            { word: "and" },
            { word: "climbs" },
            { word: "up" },
            { word: "a" },
            { word: "red" },
            { word: "curtain." },
          ],
          translation: "“Socorro!”, pensa Marcel, e sobe por uma cortina vermelha.",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "How many cats are in the room?",
          options: [
            { option: "There are seven cats in the room." },
            { option: "There are eight cats in the room." },
            { option: "There are nine cats in the room.", isCorrect: true },
          ],
        },
        {
          question: "Where does Marcel climb?",
          options: [
            { option: "He climbs up a window." },
            { option: "He climbs up a red curtain.", isCorrect: true },
            { option: "He climbs up a tall black bag." },
          ],
        },
      ],
    },
    {
      id: "page-12",
      title: "Page 12",
      // LISTEN
      localMedia: `${localBase}/page-12.avif`,
      r2: `${imageBase}/page-12.avif`,
      imageAlt: "Marcel pushing the candles off the bookcase.",
      mediaPosition: "left",
      prose: `A moment later the cat starts climbing, too. Marcel can hear it below him. He has to do something — and fast! But what? Then he sees two candles above his head. “That’s the answer,” he thinks. He jumps onto the bookcase and starts to push the candles over. They are very heavy, but in the end he does it. Below him he hears, “Yeeooowwwww!”`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-12", [
        // Sentence 1
        {
          segments: [
            { word: "A" },
            { word: "moment" },
            { word: "later" },
            { word: "the" },
            { word: "cat" },
            { word: "starts" },
            { word: "climbing," },
            { word: "too." },
          ],
          translation: "Um instante depois, o gato começa a subir também.",
        },
        // Sentence 2
        {
          segments: [
            { word: "Marcel" },
            { word: "can" },
            { word: "hear" },
            { word: "it" },
            { word: "below" },
            { word: "him." },
          ],
          translation: "Marcel consegue ouvi-lo logo abaixo.",
        },
        // Sentence 3
        {
          segments: [
            { word: "He" },
            { word: "has" },
            { word: "to" },
            { word: "do" },
            { word: "something" },
            { word: "—" },
            { word: "and" },
            { word: "fast!" },
          ],
          translation: "Ele precisa fazer alguma coisa — e depressa!",
        },
        // Sentence 4
        {
          segments: [
            { word: "But" },
            { word: "what?" },
          ],
          translation: "Mas o quê?",
        },
        // Sentence 5
        {
          segments: [
            { word: "Then" },
            { word: "he" },
            { word: "sees" },
            { word: "two" },
            { word: "candles" },
            { word: "above" },
            { word: "his" },
            { word: "head." },
          ],
          translation: "Então ele vê duas velas acima da cabeça.",
        },
        // Sentence 6
        {
          segments: [
            { word: "“That’s" },
            { word: "the" },
            { word: "answer,”" },
            { word: "he" },
            { word: "thinks." },
          ],
          translation: "“É essa a solução”, ele pensa.",
        },
        // Sentence 7
        {
          segments: [
            { word: "He" },
            { word: "jumps" },
            { word: "onto" },
            { word: "the" },
            { word: "bookcase" },
            { word: "and" },
            { word: "starts" },
            { word: "to" },
            { word: "push" },
            { word: "the" },
            { word: "candles" },
            { word: "over." },
          ],
          translation: "Ele pula para a estante e começa a empurrar as velas para derrubá-las.",
        },
        // Sentence 8
        {
          segments: [
            { word: "They" },
            { word: "are" },
            { word: "very" },
            { word: "heavy," },
            { word: "but" },
            { word: "in" },
            { word: "the" },
            { word: "end" },
            { word: "he" },
            { word: "does" },
            { word: "it." },
          ],
          translation: "Elas são muito pesadas, mas no fim ele consegue.",
        },
        // Sentence 9
        {
          segments: [
            { word: "Below" },
            { word: "him" },
            { word: "he" },
            { word: "hears," },
            { word: "“Yeeooowwwww!”" },
          ],
          translation: "Lá embaixo, ele ouve: “Miiiaaauuuu!”",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "What does Marcel push over?",
          options: [
            { option: "He pushes a chair over." },
            { option: "He pushes the Mona Lisa over." },
            { option: "He pushes two candles over.", isCorrect: true },
          ],
        },
        {
          question: "What does Marcel hear below him?",
          options: [
            { option: "He hears the cat cry out loudly.", isCorrect: true },
            { option: "He hears the thieves singing." },
            { option: "He hears a radio playing jazz." },
          ],
        },
      ],
    },
    {
      id: "page-13",
      title: "Page 13",
      // LISTEN
      localMedia: `${localBase}/page-13.avif`,
      r2: `${imageBase}/page-13.avif`,
      imageAlt: "The carpet on fire while Marcel takes the painting.",
      mediaPosition: "left",
      prose: `“What’s all that noise?” asks Antoine. “Look! The carpet’s on fire!” says Henri. Spandini stands up. “Angelina! Quick, bring some water.” Marcel looks over the bookcase. He can see the Mona Lisa on Spandini’s desk. “OK,” he thinks. “This is it.” After that he runs down the curtain, across Spandini’s desk, picks up the Mona Lisa, and runs out of the room.`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-13", [
        // Sentence 1
        {
          segments: [
            { word: "“What’s" },
            { word: "all" },
            { word: "that" },
            { word: "noise?”" },
            { word: "asks" },
            { word: "Antoine." },
          ],
          translation: "“Que barulho é esse?”, pergunta Antoine.",
        },
        // Sentence 2
        {
          segments: [
            { word: "“Look!" },
            { word: "The" },
            { word: "carpet’s" },
            { word: "on" },
            { word: "fire!”" },
            { word: "says" },
            { word: "Henri." },
          ],
          translation: "“Olha! O tapete está pegando fogo!”, diz Henri.",
        },
        // Sentence 3
        {
          segments: [
            { word: "Spandini" },
            { word: "stands" },
            { word: "up." },
          ],
          translation: "Spandini se levanta.",
        },
        // Sentence 4
        {
          segments: [
            { word: "“Angelina!" },
            { word: "Quick," },
            { word: "bring" },
            { word: "some" },
            { word: "water.”" },
          ],
          translation: "“Angelina! Depressa, traga um pouco de água.”",
        },
        // Sentence 5
        {
          segments: [
            { word: "Marcel" },
            { word: "looks" },
            { word: "over" },
            { word: "the" },
            { word: "bookcase." },
          ],
          translation: "Marcel olha por cima da estante.",
        },
        // Sentence 6
        {
          segments: [
            { word: "He" },
            { word: "can" },
            { word: "see" },
            { word: "the" },
            { word: "Mona" },
            { word: "Lisa" },
            { word: "on" },
            { word: "Spandini’s" },
            { word: "desk." },
          ],
          translation: "Ele consegue ver a Mona Lisa sobre a escrivaninha de Spandini.",
        },
        // Sentence 7
        {
          segments: [
            { word: "“OK,”" },
            { word: "he" },
            { word: "thinks." },
          ],
          translation: "“Certo”, pensa ele.",
        },
        // Sentence 8
        {
          segments: [
            { word: "“This" },
            { word: "is" },
            { word: "it.”" },
          ],
          translation: "“É agora.”",
        },
        // Sentence 9
        {
          segments: [
            { word: "After" },
            { word: "that" },
            { word: "he" },
            { word: "runs" },
            { word: "down" },
            { word: "the" },
            { word: "curtain," },
            { word: "across" },
            { word: "Spandini’s" },
            { word: "desk," },
            { word: "picks" },
            { word: "up" },
            { word: "the" },
            { word: "Mona" },
            { word: "Lisa," },
            { word: "and" },
            { word: "runs" },
            { word: "out" },
            { word: "of" },
            { word: "the" },
            { word: "room." },
          ],
          translation: "Depois disso, ele desce correndo pela cortina, atravessa a escrivaninha de Spandini, pega a Mona Lisa e sai correndo da sala.",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "Who tells Angelina to bring water?",
          options: [
            { option: "Henri tells Angelina to bring water." },
            {
              option: "Spandini tells Angelina to bring water.",
              isCorrect: true,
            },
            { option: "Antoine tells Angelina to bring water." },
          ],
        },
        {
          question: "What does Marcel do with the painting?",
          options: [
            {
              option: "He picks it up and runs out of the room.",
              isCorrect: true,
            },
            { option: "He puts it back on Spandini’s desk." },
            { option: "He hides it behind a chair." },
          ],
        },
      ],
    },
    {
      id: "page-14",
      title: "Page 14",
      // LISTEN
      localMedia: `${localBase}/page-14.avif`,
      r2: `${imageBase}/page-14.avif`,
      imageAlt: "Marcel pushing the painting through a letter-box.",
      mediaPosition: "left",
      prose: `Marcel runs for a long time. He thinks, “I want to leave the Mona Lisa somewhere safe. But where?” Then, after twenty minutes, he stops in a quiet street. In front of him there is a police station. The front door has a letter-box. “Of course!” Marcel thinks. “That’s it.” He stands up tall. Then he pushes the Mona Lisa through the letter-box.`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-14", [
        // Sentence 1
        {
          segments: [
            { word: "Marcel" },
            { word: "runs" },
            { word: "for" },
            { word: "a" },
            { word: "long" },
            { word: "time." },
          ],
          translation: "Marcel corre por um longo tempo.",
        },
        // Sentence 2
        {
          segments: [
            { word: "He" },
            { word: "thinks," },
            { word: "“I" },
            { word: "want" },
            { word: "to" },
            { word: "leave" },
            { word: "the" },
            { word: "Mona" },
            { word: "Lisa" },
            { word: "somewhere" },
            { word: "safe." },
            { word: "But" },
            { word: "where?”" },
          ],
          translation: "Ele pensa: “Quero deixar a Mona Lisa num lugar seguro. Mas onde?”",
        },
        // Sentence 3
        {
          segments: [
            { word: "Then," },
            { word: "after" },
            { word: "twenty" },
            { word: "minutes," },
            { word: "he" },
            { word: "stops" },
            { word: "in" },
            { word: "a" },
            { word: "quiet" },
            { word: "street." },
          ],
          translation: "Então, depois de vinte minutos, ele para numa rua tranquila.",
        },
        // Sentence 4
        {
          segments: [
            { word: "In" },
            { word: "front" },
            { word: "of" },
            { word: "him" },
            { word: "there" },
            { word: "is" },
            { word: "a" },
            { word: "police" },
            { word: "station." },
          ],
          translation: "Na frente dele, há uma delegacia de polícia.",
        },
        // Sentence 5
        {
          segments: [
            { word: "The" },
            { word: "front" },
            { word: "door" },
            { word: "has" },
            { word: "a" },
            { word: "letter-box." },
          ],
          translation: "A porta da frente tem uma caixa de correio.",
        },
        // Sentence 6
        {
          segments: [
            { word: "“Of" },
            { word: "course!”" },
            { word: "Marcel" },
            { word: "thinks." },
          ],
          translation: "“Claro!”, pensa Marcel.",
        },
        // Sentence 7
        {
          segments: [
            { word: "“That’s" },
            { word: "it.”" },
          ],
          translation: "“É isso.”",
        },
        // Sentence 8
        {
          segments: [
            { word: "He" },
            { word: "stands" },
            { word: "up" },
            { word: "tall." },
          ],
          translation: "Ele se estica para ficar bem alto.",
        },
        // Sentence 9
        {
          segments: [
            { word: "Then" },
            { word: "he" },
            { word: "pushes" },
            { word: "the" },
            { word: "Mona" },
            { word: "Lisa" },
            { word: "through" },
            { word: "the" },
            { word: "letter-box." },
          ],
          translation: "Então ele enfia a Mona Lisa pela caixa de correio.",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "Where does Marcel leave the painting?",
          options: [
            { option: "He leaves it on a train." },
            { option: "He leaves it in Signor Spandini’s house." },
            {
              option: "He leaves it in the letter-box of a police station.",
              isCorrect: true,
            },
          ],
        },
        {
          question: "Why does he choose that place?",
          options: [
            {
              option:
                "He chooses it because he wants to leave the painting somewhere safe.",
              isCorrect: true,
            },
            {
              option: "He chooses it because the police are looking for him.",
            },
            { option: "He chooses it because Céline lives there." },
          ],
        },
      ],
    },
    {
      id: "page-15",
      title: "Page 15",
      // LISTEN
      localMedia: `${localBase}/page-15.avif`,
      r2: `${imageBase}/page-15.avif`,
      imageAlt: "Marcel back in Paris telling Céline the story.",
      mediaPosition: "left",
      prose: `Two days later Marcel is in Paris again. At the station he sees a newspaper. It says, “ITALIAN POLICE FIND THE MONA LISA”. Then he goes to the Louvre and tells Céline everything. “Nine cats!” she says. “Oh Marcel, are you all right?” “Yes, I’m fine,” Marcel answers. He goes to Céline’s window. “And the Mona Lisa’s fine, too. Look, Céline. She’s smiling.”`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-15", [
        // Sentence 1
        {
          segments: [
            { word: "Two" },
            { word: "days" },
            { word: "later" },
            { word: "Marcel" },
            { word: "is" },
            { word: "in" },
            { word: "Paris" },
            { word: "again." },
          ],
          translation: "Dois dias depois, Marcel está em Paris de novo.",
        },
        // Sentence 2
        {
          segments: [
            { word: "At" },
            { word: "the" },
            { word: "station" },
            { word: "he" },
            { word: "sees" },
            { word: "a" },
            { word: "newspaper." },
          ],
          translation: "Na estação, ele vê um jornal.",
        },
        // Sentence 3
        {
          segments: [
            { word: "It" },
            { word: "says," },
            { word: "“ITALIAN" },
            { word: "POLICE" },
            { word: "FIND" },
            { word: "THE" },
            { word: "MONA" },
            { word: "LISA”." },
          ],
          translation: "O jornal diz: “POLÍCIA ITALIANA ENCONTRA A MONA LISA”.",
        },
        // Sentence 4
        {
          segments: [
            { word: "Then" },
            { word: "he" },
            { word: "goes" },
            { word: "to" },
            { word: "the" },
            { word: "Louvre" },
            { word: "and" },
            { word: "tells" },
            { word: "Céline" },
            { word: "everything." },
          ],
          translation: "Depois ele vai ao Louvre e conta tudo a Céline.",
        },
        // Sentence 5
        {
          segments: [
            { word: "“Nine" },
            { word: "cats!”" },
            { word: "she" },
            { word: "says." },
          ],
          translation: "“Nove gatos!”, ela diz.",
        },
        // Sentence 6
        {
          segments: [
            { word: "“Oh" },
            { word: "Marcel," },
            { word: "are" },
            { word: "you" },
            { word: "all" },
            { word: "right?”" },
          ],
          translation: "“Oh, Marcel, você está bem?”",
        },
        // Sentence 7
        {
          segments: [
            { word: "“Yes," },
            { word: "I’m" },
            { word: "fine,”" },
            { word: "Marcel" },
            { word: "answers." },
          ],
          translation: "“Sim, estou bem”, responde Marcel.",
        },
        // Sentence 8
        {
          segments: [
            { word: "He" },
            { word: "goes" },
            { word: "to" },
            { word: "Céline’s" },
            { word: "window." },
          ],
          translation: "Ele vai até a janela de Céline.",
        },
        // Sentence 9
        {
          segments: [
            { word: "“And" },
            { word: "the" },
            { word: "Mona" },
            { word: "Lisa’s" },
            { word: "fine," },
            { word: "too." },
            { word: "Look," },
            { word: "Céline." },
            { word: "She’s" },
            { word: "smiling.”" },
          ],
          translation: "“E a Mona Lisa também está bem. Olha, Céline. Ela está sorrindo.”",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "What does the newspaper say?",
          options: [
            { option: "It says that thieves take a Da Vinci painting." },
            {
              option: "It says that the Italian police find the Mona Lisa.",
              isCorrect: true,
            },
            { option: "It says that Marcel is a detective." },
          ],
        },
        {
          question: "How does Céline react?",
          options: [
            { option: "She is angry and tells Marcel to leave." },
            { option: "She laughs and says the cats are friendly." },
            {
              option: "She is surprised and asks if Marcel is all right.",
              isCorrect: true,
            },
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
            alt: "Marcel arriving at the Louvre with flowers.",
            summary:
              "Marcel goes to Céline’s home at the Louvre and sees a new guard.",
          },
          {
            img: `${imageBase}/page-2.avif`,
            alt: "Marcel and Céline talking in her home at the Louvre.",
            summary:
              "Marcel and Céline eat, drink and talk, and then Marcel goes home.",
          },
          {
            img: `${imageBase}/page-3.avif`,
            alt: "Marcel watching the guard steal the Mona Lisa.",
            summary: "Marcel sees the new guard stealing the Mona Lisa.",
          },
          {
            img: `${imageBase}/page-4.avif`,
            alt: "The thief putting the painting into a black bag.",
            summary:
              "The thief puts the Mona Lisa in a black bag, and Marcel jumps in.",
          },
          {
            img: `${imageBase}/page-5.avif`,
            alt: "Marcel hidden in the bag with the Mona Lisa.",
            summary:
              "Marcel is inside the bag when it stops at a railway station.",
          },
          {
            img: `${imageBase}/page-6.avif`,
            alt: "The two thieves talking on the train.",
            summary:
              "The guard gets on a train and sits next to another thief.",
          },
          {
            img: `${imageBase}/page-7.avif`,
            alt: "Marcel looking worried at the Mona Lisa.",
            summary: "Marcel is very afraid of cats on the train.",
          },
          {
            img: `${imageBase}/page-8.avif`,
            alt: "Marcel looking out of the train window.",
            summary:
              "Marcel looks out of the window and sees a sign for Venice.",
          },
          {
            img: `${imageBase}/page-9.avif`,
            alt: "The thieves in a gondola in Venice.",
            summary:
              "In Venice the thieves take a gondola to Signor Spandini’s house.",
          },
          {
            img: `${imageBase}/page-10.avif`,
            alt: "The thieves meeting Signor Spandini.",
            summary: "Marcel jumps out of the bag and hides behind a chair.",
          },
          {
            img: `${imageBase}/page-11.avif`,
            alt: "Marcel climbing a red curtain away from the cats.",
            summary:
              "One of the nine cats sees Marcel, so he climbs a red curtain.",
          },
          {
            img: `${imageBase}/page-12.avif`,
            alt: "Marcel pushing the candles off the bookcase.",
            summary:
              "Marcel jumps onto a bookcase and pushes two heavy candles over.",
          },
          {
            img: `${imageBase}/page-13.avif`,
            alt: "The carpet on fire while Marcel takes the painting.",
            summary:
              "The carpet catches fire, and Marcel runs out with the painting.",
          },
          {
            img: `${imageBase}/page-14.avif`,
            alt: "Marcel pushing the painting through a letter-box.",
            summary:
              "Marcel pushes the Mona Lisa through the letter-box of a police station.",
          },
          {
            img: `${imageBase}/page-15.avif`,
            alt: "Marcel back in Paris telling Céline the story.",
            summary:
              "In Paris Marcel tells Céline the story, and the Mona Lisa is safe.",
          },
        ],
      },
    },
  ] satisfies AudiobookSection[],
};
