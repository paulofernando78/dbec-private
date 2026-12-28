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
            { text: "Marcel is a", start: 0 },
            { text: "French mouse, and", start: 1.59 },
            { text: "a detective.", start: 3.48 },
          ],
          translation: "Marcel é um rato francês e detetive.",
        },
        // Sentence 2
        {
          segments: [
            { text: "He has lots", start: 0 },
            { text: "of friends in", start: 1.59 },
            { text: "Paris.", start: 3.3 },
          ],
          translation: "Ele tem muitos amigos em Paris.",
        },
        // Sentence 3
        {
          segments: [
            { text: "One of them", start: 0 },
            { text: "is Céline.", start: 1.59 },
          ],
          translation: "Uma delas é Céline.",
        },
        // Sentence 4
        {
          segments: [
            { text: "She paints pictures", start: 0 },
            { text: "and is very", start: 2.07 },
            { text: "beautiful.", start: 3.66 },
          ],
          translation: "Ela pinta quadros e é muito bonita.",
        },
        // Sentence 5
        {
          segments: [
            { text: "Céline’s home is", start: 0 },
            { text: "at the Louvre.", start: 1.77 },
          ],
          translation: "A casa de Céline fica no Louvre.",
        },
        // Sentence 6
        {
          segments: [
            { text: "Marcel often goes", start: 0 },
            { text: "there for dinner.", start: 1.95 },
          ],
          translation: "Marcel costuma ir lá para jantar.",
        },
        // Sentence 7
        {
          segments: [
            { text: "One evening in", start: 0 },
            { text: "May he arrives", start: 1.77 },
            { text: "with some pink", start: 3.54 },
            { text: "flowers.", start: 5.31 },
          ],
          translation: "Numa noite de maio, ele chega com algumas flores cor-de-rosa.",
        },
        // Sentence 8
        {
          segments: [
            { text: "There is a", start: 0 },
            { text: "guard at the", start: 1.53 },
            { text: "door.", start: 3.18 },
          ],
          translation: "Há um guarda na porta.",
        },
        // Sentence 9
        {
          segments: [
            { text: "“I don’t know", start: 0 },
            { text: "him,” Marcel thinks.", start: 1.59 },
          ],
          translation: "“Não conheço ele”, pensa Marcel.",
        },
        // Sentence 10
        {
          segments: [
            { text: "“He must be", start: 0 },
            { text: "new.”", start: 1.53 },
          ],
          translation: "“Deve ser novo aqui.”",
        },
        // Sentence 11
        {
          segments: [
            { text: "Then he walks", start: 0 },
            { text: "inside.", start: 1.71 },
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
            { text: "The two friends", start: 0 },
            { text: "eat, drink and", start: 1.83 },
            { text: "talk all evening.", start: 3.54 },
          ],
          translation: "Os dois amigos comem, bebem e conversam a noite toda.",
        },
        // Sentence 2
        {
          segments: [
            { text: "Céline shows Marcel", start: 0 },
            { text: "her new paintings.", start: 2.01 },
          ],
          translation: "Céline mostra a Marcel os seus novos quadros.",
        },
        // Sentence 3
        {
          segments: [
            { text: "They talk about", start: 0 },
            { text: "their summer holiday", start: 1.83 },
            { text: "in New York.", start: 3.96 },
          ],
          translation: "Eles conversam sobre as férias de verão em Nova York.",
        },
        // Sentence 4
        {
          segments: [
            { text: "They laugh, play", start: 0 },
            { text: "jazz records and", start: 1.83 },
            { text: "tell lots of", start: 3.72 },
            { text: "stories.", start: 5.37 },
          ],
          translation: "Eles riem, tocam discos de jazz e contam muitas histórias.",
        },
        // Sentence 5
        {
          segments: [
            { text: "Then at 11", start: 0 },
            { text: "o’clock Marcel puts", start: 2.13 },
            { text: "on his coat.", start: 4.14 },
          ],
          translation: "Então, às 11 horas, Marcel veste o casaco.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“It’s late,” he", start: 0 },
            { text: "says.", start: 1.59 },
          ],
          translation: "“Já é tarde”, ele diz.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“I must go", start: 0 },
            { text: "home.”", start: 1.47 },
          ],
          translation: "“Preciso ir para casa.”",
        },
        // Sentence 8
        {
          segments: [
            { text: "Two minutes later", start: 0 },
            { text: "he leaves.", start: 1.95 },
          ],
          translation: "Dois minutos depois, ele vai embora.",
        },
        // Sentence 9
        {
          segments: [
            { text: "“Good night,” says", start: 0 },
            { text: "Céline.", start: 1.83 },
          ],
          translation: "“Boa noite”, diz Céline.",
        },
        // Sentence 10
        {
          segments: [
            { text: "Then she closes", start: 0 },
            { text: "her front door.", start: 1.83 },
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
            { text: "Marcel walks across", start: 0 },
            { text: "the floor.", start: 2.07 },
          ],
          translation: "Marcel caminha pelo chão.",
        },
        // Sentence 2
        {
          segments: [
            { text: "He is very", start: 0 },
            { text: "happy.", start: 1.53 },
          ],
          translation: "Ele está muito feliz.",
        },
        // Sentence 3
        {
          segments: [
            { text: "Then he stops.", start: 0 },
          ],
          translation: "Então ele para.",
        },
        // Sentence 4
        {
          segments: [
            { text: "The room is", start: 0 },
            { text: "dark, but he", start: 1.59 },
            { text: "can see something.", start: 3.18 },
          ],
          translation: "A sala está escura, mas ele consegue ver alguma coisa.",
        },
        // Sentence 5
        {
          segments: [
            { text: "What is it?", start: 0 },
          ],
          translation: "O que é aquilo?",
        },
        // Sentence 6
        {
          segments: [
            { text: "A man?", start: 0 },
          ],
          translation: "Um homem?",
        },
        // Sentence 7
        {
          segments: [
            { text: "A man with", start: 0 },
            { text: "a long knife?", start: 1.53 },
          ],
          translation: "Um homem com uma faca comprida?",
        },
        // Sentence 8
        {
          segments: [
            { text: "Yes!", start: 0 },
          ],
          translation: "Sim!",
        },
        // Sentence 9
        {
          segments: [
            { text: "Suddenly Marcel’s mouth", start: 0 },
            { text: "is very dry.", start: 2.25 },
          ],
          translation: "De repente, a boca de Marcel fica muito seca.",
        },
        // Sentence 10
        {
          segments: [
            { text: "He runs to", start: 0 },
            { text: "the wall.", start: 1.53 },
          ],
          translation: "Ele corre até a parede.",
        },
        // Sentence 11
        {
          segments: [
            { text: "Then, after five", start: 0 },
            { text: "seconds he looks", start: 1.83 },
            { text: "again.", start: 3.72 },
          ],
          translation: "Então, depois de cinco segundos, ele olha de novo.",
        },
        // Sentence 12
        {
          segments: [
            { text: "This time he", start: 0 },
            { text: "can see the", start: 1.65 },
            { text: "man’s face.", start: 3.24 },
          ],
          translation: "Dessa vez, ele consegue ver o rosto do homem.",
        },
        // Sentence 13
        {
          segments: [
            { text: "“It’s that new", start: 0 },
            { text: "guard,” he thinks.", start: 1.65 },
          ],
          translation: "“É aquele guarda novo”, ele pensa.",
        },
        // Sentence 14
        {
          segments: [
            { text: "“And he’s... he’s", start: 0 },
            { text: "stealing the Mona", start: 1.59 },
            { text: "Lisa!”", start: 3.54 },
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
            { text: "Next to the", start: 0 },
            { text: "thief there is", start: 1.59 },
            { text: "a black bag.", start: 3.36 },
          ],
          translation: "Ao lado do ladrão, há uma bolsa preta.",
        },
        // Sentence 2
        {
          segments: [
            { text: "Two minutes later", start: 0 },
            { text: "the Mona Lisa", start: 1.95 },
            { text: "is inside it.", start: 3.66 },
          ],
          translation: "Dois minutos depois, a Mona Lisa está dentro dela.",
        },
        // Sentence 3
        {
          segments: [
            { text: "The thief smiles", start: 0 },
            { text: "and picks up", start: 1.89 },
            { text: "the bag.", start: 3.54 },
          ],
          translation: "O ladrão sorri e pega a bolsa.",
        },
        // Sentence 4
        {
          segments: [
            { text: "But a second", start: 0 },
            { text: "later he puts", start: 1.65 },
            { text: "it down again.", start: 3.36 },
          ],
          translation: "Mas, um segundo depois, ele a coloca no chão de novo.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“Car keys,” he", start: 0 },
            { text: "says, and begins", start: 1.59 },
            { text: "to look in", start: 3.42 },
            { text: "all his pockets.", start: 4.95 },
          ],
          translation: "“As chaves do carro”, ele diz, e começa a revistar todos os bolsos.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“All right —", start: 0 },
            { text: "this is it,”", start: 1.53 },
            { text: "Marcel thinks.", start: 3.06 },
          ],
          translation: "“Muito bem — é agora”, pensa Marcel.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“It’s now or", start: 0 },
            { text: "never.”", start: 1.53 },
          ],
          translation: "“É agora ou nunca.”",
        },
        // Sentence 8
        {
          segments: [
            { text: "He runs along", start: 0 },
            { text: "the wall very", start: 1.71 },
            { text: "fast, climbs up", start: 3.42 },
            { text: "the tall, black", start: 5.19 },
            { text: "bag, and jumps", start: 6.96 },
            { text: "inside it.", start: 8.67 },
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
            { text: "At the bottom", start: 0 },
            { text: "of the bag", start: 1.71 },
            { text: "Marcel can see", start: 3.24 },
            { text: "a face.", start: 5.01 },
          ],
          translation: "No fundo da bolsa, Marcel consegue ver um rosto.",
        },
        // Sentence 2
        {
          segments: [
            { text: "The Mona Lisa’s", start: 0 },
            { text: "face.", start: 1.77 },
          ],
          translation: "O rosto da Mona Lisa.",
        },
        // Sentence 3
        {
          segments: [
            { text: "She is smiling", start: 0 },
            { text: "at him.", start: 1.77 },
          ],
          translation: "Ela está sorrindo para ele.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“Now what?” he", start: 0 },
            { text: "asks her.", start: 1.59 },
          ],
          translation: "“E agora?”, ele pergunta a ela.",
        },
        // Sentence 5
        {
          segments: [
            { text: "There is no", start: 0 },
            { text: "answer, but at", start: 1.59 },
            { text: "that moment the", start: 3.3 },
            { text: "bag starts to", start: 5.13 },
            { text: "move.", start: 6.84 },
          ],
          translation: "Não há resposta, mas naquele momento a bolsa começa a se mexer.",
        },
        // Sentence 6
        {
          segments: [
            { text: "Marcel can hear", start: 0 },
            { text: "lots of noises:", start: 1.83 },
            { text: "a motor starts", start: 4 },
            { text: "— traffic goes", start: 5.77 },
            { text: "by — a", start: 7.48 },
            { text: "radio plays.", start: 8.71 },
          ],
          translation: "Marcel ouve um monte de barulhos: um motor liga — o trânsito passa — um rádio toca.",
        },
        // Sentence 7
        {
          segments: [
            { text: "Then the bag", start: 0 },
            { text: "suddenly stops.", start: 1.65 },
          ],
          translation: "Então a bolsa para de repente.",
        },
        // Sentence 8
        {
          segments: [
            { text: "Marcel climbs the", start: 0 },
            { text: "painting and looks", start: 1.95 },
            { text: "out.", start: 3.96 },
          ],
          translation: "Marcel sobe pelo quadro e olha para fora.",
        },
        // Sentence 9
        {
          segments: [
            { text: "“A railway station!”", start: 0 },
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
            { text: "Five minutes later", start: 0 },
            { text: "the Louvre “guard”", start: 2.01 },
            { text: "gets on a", start: 3.9 },
            { text: "train.", start: 5.37 },
          ],
          translation: "Cinco minutos depois, o “guarda” do Louvre embarca num trem.",
        },
        // Sentence 2
        {
          segments: [
            { text: "He sits next", start: 0 },
            { text: "to a thin", start: 1.65 },
            { text: "man in sunglasses", start: 3.12 },
            { text: "and a white", start: 5.07 },
            { text: "jacket.", start: 6.66 },
          ],
          translation: "Ele se senta ao lado de um homem magro, de óculos de sol e paletó branco.",
        },
        // Sentence 3
        {
          segments: [
            { text: "“Have you got", start: 0 },
            { text: "it, Antoine?” the", start: 1.65 },
            { text: "thin man asks.", start: 3.42 },
          ],
          translation: "“Você está com ela, Antoine?”, pergunta o homem magro.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“Yes,” the guard", start: 0 },
            { text: "answers.", start: 1.71 },
          ],
          translation: "“Sim”, responde o guarda.",
        },
        // Sentence 5
        {
          segments: [
            { text: "After that the", start: 0 },
            { text: "train starts and", start: 1.77 },
            { text: "there is a", start: 3.66 },
            { text: "lot of noise.", start: 5.19 },
          ],
          translation: "Depois disso, o trem parte e há muito barulho.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“Oh no! Now", start: 0 },
            { text: "I can’t hear", start: 1.47 },
            { text: "them,” Marcel thinks.", start: 3.06 },
          ],
          translation: "“Ah, não! Agora não consigo ouvi-los”, pensa Marcel.",
        },
        // Sentence 7
        {
          segments: [
            { text: "But he can", start: 0 },
            { text: "hear one or", start: 1.53 },
            { text: "two words.", start: 3.12 },
          ],
          translation: "Mas ele consegue ouvir uma ou duas palavras.",
        },
        // Sentence 8
        {
          segments: [
            { text: "“Italy”, for example,", start: 0 },
            { text: "and “all those", start: 2.35 },
            { text: "cats”.", start: 4.06 },
          ],
          translation: "“Itália”, por exemplo, e “todos aqueles gatos”.",
        },
        // Sentence 9
        {
          segments: [
            { text: "Then he goes", start: 0 },
            { text: "to sleep and", start: 1.65 },
            { text: "has a very", start: 3.3 },
            { text: "bad dream.", start: 4.83 },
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
            { text: "“Cats!”", start: 0 },
          ],
          translation: "“Gatos!”",
        },
        // Sentence 2
        {
          segments: [
            { text: "Marcel looks at", start: 0 },
            { text: "the Mona Lisa.", start: 1.83 },
          ],
          translation: "Marcel olha para a Mona Lisa.",
        },
        // Sentence 3
        {
          segments: [
            { text: "His eyes are", start: 0 },
            { text: "two big saucers.", start: 1.65 },
          ],
          translation: "Os olhos dele estão arregalados como dois pires.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“But cats kill", start: 0 },
            { text: "mice,” he thinks.", start: 1.71 },
          ],
          translation: "“Mas gatos matam ratos”, ele pensa.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“They eat them.", start: 0 },
            { text: "And where are", start: 2.06 },
            { text: "we going in", start: 3.77 },
            { text: "Italy? Rome? Milan?", start: 5.36 },
            { text: "Naples? ...”", start: 7.6 },
          ],
          translation: "“Eles comem os ratos. E para onde estamos indo na Itália? Roma? Milão? Nápoles?...”",
        },
        // Sentence 6
        {
          segments: [
            { text: "But at that", start: 0 },
            { text: "moment Antoine puts", start: 1.59 },
            { text: "the bag under", start: 3.66 },
            { text: "the seat.", start: 5.37 },
          ],
          translation: "Mas, naquele momento, Antoine põe a bolsa debaixo do assento.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“Now I really", start: 0 },
            { text: "can’t hear,” Marcel", start: 1.65 },
            { text: "thinks.", start: 3.54 },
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
            { text: "Early next morning", start: 0 },
            { text: "the sun is", start: 2.01 },
            { text: "shining.", start: 3.54 },
          ],
          translation: "Na manhã seguinte, bem cedo, o sol está brilhando.",
        },
        // Sentence 2
        {
          segments: [
            { text: "Marcel opens his", start: 0 },
            { text: "eyes and sees", start: 1.89 },
            { text: "the Mona Lisa.", start: 3.6 },
          ],
          translation: "Marcel abre os olhos e vê a Mona Lisa.",
        },
        // Sentence 3
        {
          segments: [
            { text: "Then he remembers", start: 0 },
            { text: "where he is.", start: 1.95 },
          ],
          translation: "Então ele lembra onde está.",
        },
        // Sentence 4
        {
          segments: [
            { text: "He runs up", start: 0 },
            { text: "the painting and", start: 1.53 },
            { text: "looks at Antoine", start: 3.42 },
            { text: "and Henri.", start: 5.31 },
          ],
          translation: "Ele sobe correndo pelo quadro e olha para Antoine e Henri.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“Good,” he thinks.", start: 0 },
          ],
          translation: "“Ótimo”, pensa ele.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“They’re asleep.”", start: 0 },
          ],
          translation: "“Eles estão dormindo.”",
        },
        // Sentence 7
        {
          segments: [
            { text: "Ten seconds later,", start: 0 },
            { text: "Marcel is standing", start: 2.35 },
            { text: "at the window.", start: 4.36 },
          ],
          translation: "Dez segundos depois, Marcel está parado na janela.",
        },
        // Sentence 8
        {
          segments: [
            { text: "He can see", start: 0 },
            { text: "a small village", start: 1.53 },
            { text: "and some mountains.", start: 3.36 },
          ],
          translation: "Ele consegue ver uma pequena vila e algumas montanhas.",
        },
        // Sentence 9
        {
          segments: [
            { text: "Then a sign", start: 0 },
            { text: "goes by: a", start: 1.59 },
            { text: "hundred and eighty", start: 3.06 },
            { text: "kilometres to Venice!", start: 5.07 },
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
            { text: "Two hours later", start: 0 },
            { text: "Antoine and Henri", start: 1.83 },
            { text: "are on a", start: 3.78 },
            { text: "gondola.", start: 5.19 },
          ],
          translation: "Duas horas depois, Antoine e Henri estão numa gôndola.",
        },
        // Sentence 2
        {
          segments: [
            { text: "“Look,” says Antoine", start: 0 },
            { text: "and laughs.", start: 1.95 },
          ],
          translation: "“Olha só”, diz Antoine, rindo.",
        },
        // Sentence 3
        {
          segments: [
            { text: "He shows Henri", start: 0 },
            { text: "a newspaper story.", start: 1.77 },
          ],
          translation: "Ele mostra a Henri uma notícia de jornal.",
        },
        // Sentence 4
        {
          segments: [
            { text: "It says, “THIEVES", start: 0 },
            { text: "TAKE DA VINCI", start: 1.83 },
            { text: "PAINTING.”", start: 3.54 },
          ],
          translation: "Ela diz: “LADRÕES ROUBAM QUADRO DE DA VINCI”.",
        },
        // Sentence 5
        {
          segments: [
            { text: "Henri says, “Be", start: 0 },
            { text: "quiet!” and turns", start: 1.71 },
            { text: "to the boatman.", start: 3.54 },
          ],
          translation: "Henri diz “Fica quieto!” e se vira para o barqueiro.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“Do you see", start: 0 },
            { text: "that big palace", start: 1.53 },
            { text: "on the left?”", start: 3.36 },
          ],
          translation: "“Está vendo aquele palácio enorme à esquerda?”",
        },
        // Sentence 7
        {
          segments: [
            { text: "“Signor Spandini’s house?”", start: 0 },
          ],
          translation: "“A casa do senhor Spandini?”",
        },
        // Sentence 8
        {
          segments: [
            { text: "“Yes. Stop there.”", start: 0 },
          ],
          translation: "“Sim. Pare ali.”",
        },
        // Sentence 9
        {
          segments: [
            { text: "Inside the bag", start: 0 },
            { text: "Marcel hears every", start: 1.77 },
            { text: "word.", start: 3.78 },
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
            { text: "An old woman", start: 0 },
            { text: "answers the front", start: 1.65 },
            { text: "door.", start: 3.6 },
          ],
          translation: "Uma senhora idosa atende à porta da frente.",
        },
        // Sentence 2
        {
          segments: [
            { text: "“Come in,” she", start: 0 },
            { text: "says to the", start: 1.59 },
            { text: "two thieves.", start: 3.18 },
          ],
          translation: "“Entrem”, ela diz aos dois ladrões.",
        },
        // Sentence 3
        {
          segments: [
            { text: "“Signor Spandini is", start: 0 },
            { text: "waiting for you.”", start: 2.01 },
          ],
          translation: "“O senhor Spandini está esperando vocês.”",
        },
        // Sentence 4
        {
          segments: [
            { text: "She takes them", start: 0 },
            { text: "to a big,", start: 1.77 },
            { text: "dark room.", start: 3.58 },
          ],
          translation: "Ela os leva a uma sala grande e escura.",
        },
        // Sentence 5
        {
          segments: [
            { text: "A fat man", start: 0 },
            { text: "is sitting behind", start: 1.47 },
            { text: "a desk.", start: 3.42 },
          ],
          translation: "Um homem gordo está sentado atrás de uma escrivaninha.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“Have you got", start: 0 },
            { text: "it?” he asks.", start: 1.65 },
          ],
          translation: "“Vocês estão com ela?”, ele pergunta.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“Yes, Boss,” Henri", start: 0 },
            { text: "answers.", start: 1.77 },
          ],
          translation: "“Sim, chefe”, responde Henri.",
        },
        // Sentence 8
        {
          segments: [
            { text: "The bag is", start: 0 },
            { text: "beside him.", start: 1.53 },
          ],
          translation: "A bolsa está ao lado dele.",
        },
        // Sentence 9
        {
          segments: [
            { text: "“I can’t stay", start: 0 },
            { text: "in here,” Marcel", start: 1.59 },
            { text: "thinks.", start: 3.36 },
          ],
          translation: "“Não posso ficar aqui dentro”, pensa Marcel.",
        },
        // Sentence 10
        {
          segments: [
            { text: "He jumps out", start: 0 },
            { text: "of the bag", start: 1.65 },
            { text: "and hides behind", start: 3.18 },
            { text: "a chair.", start: 5.07 },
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
            { text: "“Good,” he thinks.", start: 0 },
          ],
          translation: "“Ótimo”, pensa ele.",
        },
        // Sentence 2
        {
          segments: [
            { text: "“Now I can...”", start: 0 },
          ],
          translation: "“Agora eu posso...”",
        },
        // Sentence 3
        {
          segments: [
            { text: "But then he", start: 0 },
            { text: "goes cold.", start: 1.59 },
          ],
          translation: "Mas, então, ele gela.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“Cats!”", start: 0 },
          ],
          translation: "“Gatos!”",
        },
        // Sentence 5
        {
          segments: [
            { text: "There are seven,", start: 0 },
            { text: "eight — no", start: 2.23 },
            { text: "nine of them", start: 3.7 },
            { text: "in the room.", start: 5.35 },
          ],
          translation: "Há sete, oito — não, nove deles na sala.",
        },
        // Sentence 6
        {
          segments: [
            { text: "Suddenly Marcel remembers", start: 0 },
            { text: "Henri’s words —", start: 2.43 },
            { text: "“all those cats.”", start: 4.14 },
          ],
          translation: "De repente, Marcel lembra das palavras de Henri — “todos aqueles gatos”.",
        },
        // Sentence 7
        {
          segments: [
            { text: "Then he remembers", start: 0 },
            { text: "his dream on", start: 1.95 },
            { text: "the train.", start: 3.6 },
          ],
          translation: "Depois ele lembra do sonho que teve no trem.",
        },
        // Sentence 8
        {
          segments: [
            { text: "What can he", start: 0 },
            { text: "do?", start: 1.59 },
          ],
          translation: "O que ele pode fazer?",
        },
        // Sentence 9
        {
          segments: [
            { text: "Where can he", start: 0 },
            { text: "go?", start: 1.65 },
          ],
          translation: "Para onde ele pode ir?",
        },
        // Sentence 10
        {
          segments: [
            { text: "But it is", start: 0 },
            { text: "too late.", start: 1.47 },
          ],
          translation: "Mas é tarde demais.",
        },
        // Sentence 11
        {
          segments: [
            { text: "One of the", start: 0 },
            { text: "cats sees him.", start: 1.53 },
          ],
          translation: "Um dos gatos o vê.",
        },
        // Sentence 12
        {
          segments: [
            { text: "“Help!” Marcel thinks", start: 0 },
            { text: "and climbs up", start: 2.01 },
            { text: "a red curtain.", start: 3.72 },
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
            { text: "A moment later", start: 0 },
            { text: "the cat starts", start: 1.77 },
            { text: "climbing, too.", start: 3.54 },
          ],
          translation: "Um instante depois, o gato começa a subir também.",
        },
        // Sentence 2
        {
          segments: [
            { text: "Marcel can hear", start: 0 },
            { text: "it below him.", start: 1.83 },
          ],
          translation: "Marcel consegue ouvi-lo logo abaixo.",
        },
        // Sentence 3
        {
          segments: [
            { text: "He has to", start: 0 },
            { text: "do something —", start: 1.47 },
            { text: "and fast!", start: 3.18 },
          ],
          translation: "Ele precisa fazer alguma coisa — e depressa!",
        },
        // Sentence 4
        {
          segments: [
            { text: "But what?", start: 0 },
          ],
          translation: "Mas o quê?",
        },
        // Sentence 5
        {
          segments: [
            { text: "Then he sees", start: 0 },
            { text: "two candles above", start: 1.65 },
            { text: "his head.", start: 3.6 },
          ],
          translation: "Então ele vê duas velas acima da cabeça.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“That’s the answer,”", start: 0 },
            { text: "he thinks.", start: 1.89 },
          ],
          translation: "“É essa a solução”, ele pensa.",
        },
        // Sentence 7
        {
          segments: [
            { text: "He jumps onto", start: 0 },
            { text: "the bookcase and", start: 1.71 },
            { text: "starts to push", start: 3.6 },
            { text: "the candles over.", start: 5.37 },
          ],
          translation: "Ele pula para a estante e começa a empurrar as velas para derrubá-las.",
        },
        // Sentence 8
        {
          segments: [
            { text: "They are very", start: 0 },
            { text: "heavy, but in", start: 1.71 },
            { text: "the end he", start: 3.36 },
            { text: "does it.", start: 4.89 },
          ],
          translation: "Elas são muito pesadas, mas no fim ele consegue.",
        },
        // Sentence 9
        {
          segments: [
            { text: "Below him he", start: 0 },
            { text: "hears, “Yeeooowwwww!”", start: 1.65 },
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
            { text: "“What’s all that", start: 0 },
            { text: "noise?” asks Antoine.", start: 1.77 },
          ],
          translation: "“Que barulho é esse?”, pergunta Antoine.",
        },
        // Sentence 2
        {
          segments: [
            { text: "“Look! The carpet’s", start: 0 },
            { text: "on fire!” says", start: 1.89 },
            { text: "Henri.", start: 3.54 },
          ],
          translation: "“Olha! O tapete está pegando fogo!”, diz Henri.",
        },
        // Sentence 3
        {
          segments: [
            { text: "Spandini stands up.", start: 0 },
          ],
          translation: "Spandini se levanta.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“Angelina! Quick, bring", start: 0 },
            { text: "some water.”", start: 2.13 },
          ],
          translation: "“Angelina! Depressa, traga um pouco de água.”",
        },
        // Sentence 5
        {
          segments: [
            { text: "Marcel looks over", start: 0 },
            { text: "the bookcase.", start: 1.95 },
          ],
          translation: "Marcel olha por cima da estante.",
        },
        // Sentence 6
        {
          segments: [
            { text: "He can see", start: 0 },
            { text: "the Mona Lisa", start: 1.53 },
            { text: "on Spandini’s desk.", start: 3.24 },
          ],
          translation: "Ele consegue ver a Mona Lisa sobre a escrivaninha de Spandini.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“OK,” he thinks.", start: 0 },
          ],
          translation: "“Certo”, pensa ele.",
        },
        // Sentence 8
        {
          segments: [
            { text: "“This is it.”", start: 0 },
          ],
          translation: "“É agora.”",
        },
        // Sentence 9
        {
          segments: [
            { text: "After that he", start: 0 },
            { text: "runs down the", start: 1.71 },
            { text: "curtain, across Spandini’s", start: 3.42 },
            { text: "desk, picks up", start: 5.79 },
            { text: "the Mona Lisa,", start: 7.5 },
            { text: "and runs out", start: 9.61 },
            { text: "of the room.", start: 11.26 },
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
            { text: "Marcel runs for", start: 0 },
            { text: "a long time.", start: 1.83 },
          ],
          translation: "Marcel corre por um longo tempo.",
        },
        // Sentence 2
        {
          segments: [
            { text: "He thinks, “I", start: 0 },
            { text: "want to leave", start: 1.59 },
            { text: "the Mona Lisa", start: 3.3 },
            { text: "somewhere safe. But", start: 5.01 },
            { text: "where?”", start: 7.02 },
          ],
          translation: "Ele pensa: “Quero deixar a Mona Lisa num lugar seguro. Mas onde?”",
        },
        // Sentence 3
        {
          segments: [
            { text: "Then, after twenty", start: 0 },
            { text: "minutes, he stops", start: 1.95 },
            { text: "in a quiet", start: 3.84 },
            { text: "street.", start: 5.37 },
          ],
          translation: "Então, depois de vinte minutos, ele para numa rua tranquila.",
        },
        // Sentence 4
        {
          segments: [
            { text: "In front of", start: 0 },
            { text: "him there is", start: 1.59 },
            { text: "a police station.", start: 3.24 },
          ],
          translation: "Na frente dele, há uma delegacia de polícia.",
        },
        // Sentence 5
        {
          segments: [
            { text: "The front door", start: 0 },
            { text: "has a letter-box.", start: 1.77 },
          ],
          translation: "A porta da frente tem uma caixa de correio.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“Of course!” Marcel", start: 0 },
            { text: "thinks.", start: 1.89 },
          ],
          translation: "“Claro!”, pensa Marcel.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“That’s it.”", start: 0 },
          ],
          translation: "“É isso.”",
        },
        // Sentence 8
        {
          segments: [
            { text: "He stands up", start: 0 },
            { text: "tall.", start: 1.65 },
          ],
          translation: "Ele se estica para ficar bem alto.",
        },
        // Sentence 9
        {
          segments: [
            { text: "Then he pushes", start: 0 },
            { text: "the Mona Lisa", start: 1.77 },
            { text: "through the letter-box.", start: 3.48 },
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
            { text: "Two days later", start: 0 },
            { text: "Marcel is in", start: 1.77 },
            { text: "Paris again.", start: 3.42 },
          ],
          translation: "Dois dias depois, Marcel está em Paris de novo.",
        },
        // Sentence 2
        {
          segments: [
            { text: "At the station", start: 0 },
            { text: "he sees a", start: 1.77 },
            { text: "newspaper.", start: 3.24 },
          ],
          translation: "Na estação, ele vê um jornal.",
        },
        // Sentence 3
        {
          segments: [
            { text: "It says, “ITALIAN", start: 0 },
            { text: "POLICE FIND THE", start: 1.83 },
            { text: "MONA LISA”.", start: 3.66 },
          ],
          translation: "O jornal diz: “POLÍCIA ITALIANA ENCONTRA A MONA LISA”.",
        },
        // Sentence 4
        {
          segments: [
            { text: "Then he goes", start: 0 },
            { text: "to the Louvre", start: 1.65 },
            { text: "and tells Céline", start: 3.36 },
            { text: "everything.", start: 5.19 },
          ],
          translation: "Depois ele vai ao Louvre e conta tudo a Céline.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“Nine cats!” she", start: 0 },
            { text: "says.", start: 1.71 },
          ],
          translation: "“Nove gatos!”, ela diz.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“Oh Marcel, are", start: 0 },
            { text: "you all right?”", start: 1.71 },
          ],
          translation: "“Oh, Marcel, você está bem?”",
        },
        // Sentence 7
        {
          segments: [
            { text: "“Yes, I’m fine,”", start: 0 },
            { text: "Marcel answers.", start: 1.59 },
          ],
          translation: "“Sim, estou bem”, responde Marcel.",
        },
        // Sentence 8
        {
          segments: [
            { text: "He goes to", start: 0 },
            { text: "Céline’s window.", start: 1.53 },
          ],
          translation: "Ele vai até a janela de Céline.",
        },
        // Sentence 9
        {
          segments: [
            { text: "“And the Mona", start: 0 },
            { text: "Lisa’s fine, too.", start: 1.65 },
            { text: "Look, Céline. She’s", start: 3.77 },
            { text: "smiling.”", start: 5.6 },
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
