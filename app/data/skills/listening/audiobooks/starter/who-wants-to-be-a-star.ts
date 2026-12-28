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
      // LISTEN
      localMedia: `${localBase}/cover.avif`,
      r2: `${imageBase}/cover.avif`,
      imageAlt: "Cover of Who Wants to Be a Star?",
      mediaPosition: "left",
      prose: "Tina Daniels is thirteen years old and a star. She sings beautifully, and everyone loves her. Her mother has big ideas about Hollywood, but Tina is not happy. One day she goes away on a train. Who does she meet? What does she see?",
    },
    {
      id: "page-1",
      title: "Page 1",
      // LISTEN
      localMedia: `${localBase}/page-1.avif`,
      r2: `${imageBase}/page-1.avif`,
      imageAlt: "Tina posing for photographers as the star Curls.",
      mediaPosition: "left",
      prose: `Tina Daniels is thirteen years old and she is a star. She can sing and dance. Everyone knows her. Everyone loves her. They call her “Curls” because she has beautiful curly hair. They all want her photo. She can have anything she wants. But is she happy? Does she want to be a star?`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-1", [
        // Sentence 1
        {
          segments: [
            { text: "Tina Daniels is", start: 0 },
            { text: "thirteen years old", start: 1.83 },
            { text: "and she is", start: 3.84 },
            { text: "a star.", start: 5.37 },
          ],
          translation: "Tina Daniels tem treze anos e é uma estrela.",
        },
        // Sentence 2
        {
          segments: [
            { text: "She can sing", start: 0 },
            { text: "and dance.", start: 1.65 },
          ],
          translation: "Ela sabe cantar e dançar.",
        },
        // Sentence 3
        {
          segments: [
            { text: "Everyone knows her.", start: 0 },
          ],
          translation: "Todo mundo a conhece.",
        },
        // Sentence 4
        {
          segments: [
            { text: "Everyone loves her.", start: 0 },
          ],
          translation: "Todo mundo a ama.",
        },
        // Sentence 5
        {
          segments: [
            { text: "They call her", start: 0 },
            { text: "“Curls” because she", start: 1.71 },
            { text: "has beautiful curly", start: 3.66 },
            { text: "hair.", start: 5.73 },
          ],
          translation: "Chamam-na de “Cachinhos” porque ela tem lindos cabelos cacheados.",
        },
        // Sentence 6
        {
          segments: [
            { text: "They all want", start: 0 },
            { text: "her photo.", start: 1.71 },
          ],
          translation: "Todos querem uma foto dela.",
        },
        // Sentence 7
        {
          segments: [
            { text: "She can have", start: 0 },
            { text: "anything she wants.", start: 1.65 },
          ],
          translation: "Ela pode ter tudo o que quiser.",
        },
        // Sentence 8
        {
          segments: [
            { text: "But is she", start: 0 },
            { text: "happy?", start: 1.53 },
          ],
          translation: "Mas será que ela é feliz?",
        },
        // Sentence 9
        {
          segments: [
            { text: "Does she want", start: 0 },
            { text: "to be a", start: 1.71 },
            { text: "star?", start: 3.06 },
          ],
          translation: "Será que ela quer ser uma estrela?",
        },
      ]),
      // ANSWER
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
    },
    {
      id: "page-2",
      title: "Page 2",
      timestamp: "0:44",
      // LISTEN
      localMedia: `${localBase}/page-2.avif`,
      r2: `${imageBase}/page-2.avif`,
      imageAlt: "Tina arguing with her mother about eating chocolates.",
      mediaPosition: "left",
      prose: `“Tina, why are you eating chocolates?” her mother asks. “I like them. They're nice!” Tina says. “You're getting fat, and a fat girl doesn't get lots of money in Hollywood,” Mrs. Daniels says. “You want the money—I don't!” Tina says. Tina is angry with her mother and Mrs. Daniels is angry with Tina. Tina leaves the room and cries.`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-2", [
        // Sentence 1
        {
          segments: [
            { text: "“Tina, why are", start: 0 },
            { text: "you eating chocolates?”", start: 1.65 },
            { text: "her mother asks.", start: 3.84 },
          ],
          translation: "“Tina, por que você está comendo chocolates?” pergunta a mãe.",
        },
        // Sentence 2
        {
          segments: [
            { text: "“I like them.", start: 0 },
            { text: "They’re nice!” Tina", start: 1.94 },
            { text: "says.", start: 3.83 },
          ],
          translation: "“Eu gosto deles. São uma delícia!” diz Tina.",
        },
        // Sentence 3
        {
          segments: [
            { text: "“You’re getting fat,", start: 0 },
            { text: "and a fat", start: 2.35 },
            { text: "girl doesn’t get", start: 3.82 },
            { text: "lots of money", start: 5.65 },
            { text: "in Hollywood,” Mrs.", start: 7.36 },
            { text: "Daniels says.", start: 9.6 },
          ],
          translation: "“Você está engordando, e uma menina gorda não ganha muito dinheiro em Hollywood,” diz a sra. Daniels.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“You want the", start: 0 },
            { text: "money—I don’t!” Tina", start: 1.65 },
            { text: "says.", start: 3.54 },
          ],
          translation: "“Você quer o dinheiro — eu não!” diz Tina.",
        },
        // Sentence 5
        {
          segments: [
            { text: "Tina is angry", start: 0 },
            { text: "with her mother", start: 1.71 },
            { text: "and Mrs. Daniels", start: 3.54 },
            { text: "is angry with", start: 5.37 },
            { text: "Tina.", start: 7.08 },
          ],
          translation: "Tina está com raiva da mãe, e a sra. Daniels está com raiva de Tina.",
        },
        // Sentence 6
        {
          segments: [
            { text: "Tina leaves the", start: 0 },
            { text: "room and cries.", start: 1.83 },
          ],
          translation: "Tina sai do quarto e chora.",
        },
      ]),
      // ANSWER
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
    },
    {
      id: "page-3",
      title: "Page 3",
      timestamp: "1:23",
      // LISTEN
      localMedia: `${localBase}/page-3.avif`,
      r2: `${imageBase}/page-3.avif`,
      imageAlt: "Tina looking at a photograph of Mrs. White's country house.",
      mediaPosition: "left",
      prose: `Tina is very sad. She doesn't want to be a star. She wants a quiet life. One day she has an idea. Her school friend Mary has a grandmother, Mrs. White. Old Mrs. White lives in the country, in Stonechurch. Tina has a photo of Mary in front of Mrs. White's house. It looks very pretty—not like the city! Tina decides to go there.`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-3", [
        // Sentence 1
        {
          segments: [
            { text: "Tina is very", start: 0 },
            { text: "sad.", start: 1.65 },
          ],
          translation: "Tina está muito triste.",
        },
        // Sentence 2
        {
          segments: [
            { text: "She doesn’t want", start: 0 },
            { text: "to be a", start: 1.83 },
            { text: "star.", start: 3.18 },
          ],
          translation: "Ela não quer ser uma estrela.",
        },
        // Sentence 3
        {
          segments: [
            { text: "She wants a", start: 0 },
            { text: "quiet life.", start: 1.59 },
          ],
          translation: "Ela quer uma vida tranquila.",
        },
        // Sentence 4
        {
          segments: [
            { text: "One day she", start: 0 },
            { text: "has an idea.", start: 1.59 },
          ],
          translation: "Um dia, ela tem uma ideia.",
        },
        // Sentence 5
        {
          segments: [
            { text: "Her school friend", start: 0 },
            { text: "Mary has a", start: 1.95 },
            { text: "grandmother, Mrs. White.", start: 3.48 },
          ],
          translation: "Sua amiga de escola, Mary, tem uma avó, a sra. White.",
        },
        // Sentence 6
        {
          segments: [
            { text: "Old Mrs. White", start: 0 },
            { text: "lives in the", start: 1.71 },
            { text: "country, in Stonechurch.", start: 3.36 },
          ],
          translation: "A velha sra. White mora no campo, em Stonechurch.",
        },
        // Sentence 7
        {
          segments: [
            { text: "Tina has a", start: 0 },
            { text: "photo of Mary", start: 1.53 },
            { text: "in front of", start: 3.24 },
            { text: "Mrs. White’s house.", start: 4.83 },
          ],
          translation: "Tina tem uma foto de Mary na frente da casa da sra. White.",
        },
        // Sentence 8
        {
          segments: [
            { text: "It looks very", start: 0 },
            { text: "pretty—not like the", start: 1.71 },
            { text: "city!", start: 3.72 },
          ],
          translation: "Parece muito bonita — nada parecida com a cidade!",
        },
        // Sentence 9
        {
          segments: [
            { text: "Tina decides to", start: 0 },
            { text: "go there.", start: 1.83 },
          ],
          translation: "Tina decide ir até lá.",
        },
      ]),
      // ANSWER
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
    },
    {
      id: "page-4",
      title: "Page 4",
      timestamp: "2:06",
      // LISTEN
      localMedia: `${localBase}/page-4.avif`,
      r2: `${imageBase}/page-4.avif`,
      imageAlt: "Tina buying a train ticket to Stonechurch.",
      mediaPosition: "left",
      prose: `Tina is at the city station. She is wearing jeans and an old jumper. People do not know who she is. “Where do you want to go, young girl?” the man at the ticket office asks her. “Stonechurch, please. When's the next train?” Tina asks. “The train leaves at two o'clock from platform three,” the man says. Tina buys her ticket.`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-4", [
        // Sentence 1
        {
          segments: [
            { text: "Tina is at", start: 0 },
            { text: "the city station.", start: 1.53 },
          ],
          translation: "Tina está na estação da cidade.",
        },
        // Sentence 2
        {
          segments: [
            { text: "She is wearing", start: 0 },
            { text: "jeans and an", start: 1.77 },
            { text: "old jumper.", start: 3.42 },
          ],
          translation: "Ela está usando jeans e um suéter velho.",
        },
        // Sentence 3
        {
          segments: [
            { text: "People do not", start: 0 },
            { text: "know who she", start: 1.71 },
            { text: "is.", start: 3.36 },
          ],
          translation: "As pessoas não sabem quem ela é.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“Where do you", start: 0 },
            { text: "want to go,", start: 1.65 },
            { text: "young girl?” the", start: 3.58 },
            { text: "man at the", start: 5.35 },
            { text: "ticket office asks", start: 6.88 },
            { text: "her.", start: 8.89 },
          ],
          translation: "“Para onde você quer ir, minha jovem?” pergunta o homem da bilheteria.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“Stonechurch, please. When’s", start: 0 },
            { text: "the next train?”", start: 2.37 },
            { text: "Tina asks.", start: 4.14 },
          ],
          translation: "“Stonechurch, por favor. Quando sai o próximo trem?” pergunta Tina.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“The train leaves", start: 0 },
            { text: "at two o’clock", start: 1.89 },
            { text: "from platform three,”", start: 3.6 },
            { text: "the man says.", start: 5.67 },
          ],
          translation: "“O trem sai às duas horas da plataforma três,” diz o homem.",
        },
        // Sentence 7
        {
          segments: [
            { text: "Tina buys her", start: 0 },
            { text: "ticket.", start: 1.71 },
          ],
          translation: "Tina compra a passagem.",
        },
      ]),
      // ANSWER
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
    },
    {
      id: "page-5",
      title: "Page 5",
      timestamp: "2:46",
      // LISTEN
      localMedia: `${localBase}/page-5.avif`,
      r2: `${imageBase}/page-5.avif`,
      imageAlt: "Tina arriving at Mrs. White's house in Stonechurch.",
      mediaPosition: "left",
      prose: `Tina arrives at Stonechurch. She sees an old house near the river. It is the house in the photo! There are flowers and trees in the garden. “Mrs. White must live here,” Tina thinks. She goes to the front door and rings the bell. An old lady with white hair and a kind face opens the door. A black cat comes out, too.`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-5", [
        // Sentence 1
        {
          segments: [
            { text: "Tina arrives at", start: 0 },
            { text: "Stonechurch.", start: 1.83 },
          ],
          translation: "Tina chega a Stonechurch.",
        },
        // Sentence 2
        {
          segments: [
            { text: "She sees an", start: 0 },
            { text: "old house near", start: 1.59 },
            { text: "the river.", start: 3.36 },
          ],
          translation: "Ela vê uma casa antiga perto do rio.",
        },
        // Sentence 3
        {
          segments: [
            { text: "It is the", start: 0 },
            { text: "house in the", start: 1.47 },
            { text: "photo!", start: 3.12 },
          ],
          translation: "É a casa da foto!",
        },
        // Sentence 4
        {
          segments: [
            { text: "There are flowers", start: 0 },
            { text: "and trees in", start: 1.95 },
            { text: "the garden.", start: 3.6 },
          ],
          translation: "Há flores e árvores no jardim.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“Mrs. White must", start: 0 },
            { text: "live here,” Tina", start: 1.77 },
            { text: "thinks.", start: 3.54 },
          ],
          translation: "“A sra. White deve morar aqui,” pensa Tina.",
        },
        // Sentence 6
        {
          segments: [
            { text: "She goes to", start: 0 },
            { text: "the front door", start: 1.59 },
            { text: "and rings the", start: 3.36 },
            { text: "bell.", start: 5.07 },
          ],
          translation: "Ela vai até a porta da frente e toca a campainha.",
        },
        // Sentence 7
        {
          segments: [
            { text: "An old lady", start: 0 },
            { text: "with white hair", start: 1.59 },
            { text: "and a kind", start: 3.42 },
            { text: "face opens the", start: 4.95 },
            { text: "door.", start: 6.72 },
          ],
          translation: "Uma senhora de cabelos brancos e rosto bondoso abre a porta.",
        },
        // Sentence 8
        {
          segments: [
            { text: "A black cat", start: 0 },
            { text: "comes out, too.", start: 1.59 },
          ],
          translation: "Um gato preto também sai.",
        },
      ]),
      // ANSWER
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
    },
    {
      id: "page-6",
      title: "Page 6",
      timestamp: "3:23",
      // LISTEN
      localMedia: `${localBase}/page-6.avif`,
      r2: `${imageBase}/page-6.avif`,
      imageAlt: "Mrs. White welcoming Tina into her house.",
      mediaPosition: "left",
      prose: `“Good afternoon. Who are you?” the old lady asks. “Oh, hello, Mrs. White. My name is Tina. I am a school friend of your granddaughter, Mary.” “Mary's school friend—how nice to meet you! What are you doing in Stonechurch, Tina?” Mrs. White asks. Tina says she hates city life. “Well,” says Mrs. White, “come in and have a cup of tea, my dear.”`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-6", [
        // Sentence 1
        {
          segments: [
            { text: "“Good afternoon. Who", start: 0 },
            { text: "are you?” the", start: 2.01 },
            { text: "old lady asks.", start: 3.6 },
          ],
          translation: "“Boa tarde. Quem é você?” pergunta a senhora.",
        },
        // Sentence 2
        {
          segments: [
            { text: "“Oh, hello, Mrs.", start: 0 },
            { text: "White. My name", start: 2 },
            { text: "is Tina. I", start: 3.71 },
            { text: "am a school", start: 5.18 },
            { text: "friend of your", start: 6.77 },
            { text: "granddaughter, Mary.”", start: 8.54 },
          ],
          translation: "“Ah, olá, sra. White. Meu nome é Tina. Sou uma amiga de escola da sua neta, Mary.”",
        },
        // Sentence 3
        {
          segments: [
            { text: "“Mary’s school friend—how", start: 0 },
            { text: "nice to meet", start: 2.25 },
            { text: "you! What are", start: 3.9 },
            { text: "you doing in", start: 5.55 },
            { text: "Stonechurch, Tina?” Mrs.", start: 7.2 },
            { text: "White asks.", start: 9.68 },
          ],
          translation: "“Amiga de escola de Mary — que bom conhecer você! O que você está fazendo em Stonechurch, Tina?” pergunta a sra. White.",
        },
        // Sentence 4
        {
          segments: [
            { text: "Tina says she", start: 0 },
            { text: "hates city life.", start: 1.71 },
          ],
          translation: "Tina diz que odeia a vida na cidade.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“Well,” says Mrs.", start: 0 },
            { text: "White, “come in", start: 2.06 },
            { text: "and have a", start: 3.77 },
            { text: "cup of tea,", start: 5.3 },
            { text: "my dear.”", start: 7.23 },
          ],
          translation: "“Bem,” diz a sra. White, “entre e tome uma xícara de chá, minha querida.”",
        },
      ]),
      // ANSWER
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
    },
    {
      id: "page-7",
      title: "Page 7",
      timestamp: "4:05",
      // LISTEN
      localMedia: `${localBase}/page-7.avif`,
      r2: `${imageBase}/page-7.avif`,
      imageAlt: "Tina and Mrs. White drinking tea together.",
      mediaPosition: "left",
      prose: `Tina and Mrs. White drink tea and talk. Mrs. White doesn't know Tina is a star. She does not have a television or a radio. Tina is very happy! Mrs. White says, “Tina, you can stay with me for a week, but first you have to telephone your mother.” Tina is angry with her mother and doesn't telephone her. “Mother says yes!” she says to Mrs. White later. Her face is a little red.`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-7", [
        // Sentence 1
        {
          segments: [
            { text: "Tina and Mrs.", start: 0 },
            { text: "White drink tea", start: 2 },
            { text: "and talk.", start: 3.83 },
          ],
          translation: "Tina e a sra. White tomam chá e conversam.",
        },
        // Sentence 2
        {
          segments: [
            { text: "Mrs. White doesn’t", start: 0 },
            { text: "know Tina is", start: 1.89 },
            { text: "a star.", start: 3.54 },
          ],
          translation: "A sra. White não sabe que Tina é uma estrela.",
        },
        // Sentence 3
        {
          segments: [
            { text: "She does not", start: 0 },
            { text: "have a television", start: 1.65 },
            { text: "or a radio.", start: 3.6 },
          ],
          translation: "Ela não tem televisão nem rádio.",
        },
        // Sentence 4
        {
          segments: [
            { text: "Tina is very", start: 0 },
            { text: "happy!", start: 1.65 },
          ],
          translation: "Tina está muito feliz!",
        },
        // Sentence 5
        {
          segments: [
            { text: "Mrs. White says,", start: 0 },
            { text: "“Tina, you can", start: 2.17 },
            { text: "stay with me", start: 3.82 },
            { text: "for a week,", start: 5.47 },
            { text: "but first you", start: 7.4 },
            { text: "have to telephone", start: 9.11 },
            { text: "your mother.”", start: 11.06 },
          ],
          translation: "A sra. White diz: “Tina, você pode ficar comigo por uma semana, mas primeiro precisa ligar para sua mãe.”",
        },
        // Sentence 6
        {
          segments: [
            { text: "Tina is angry", start: 0 },
            { text: "with her mother", start: 1.71 },
            { text: "and doesn’t telephone", start: 3.54 },
            { text: "her.", start: 5.67 },
          ],
          translation: "Tina está com raiva da mãe e não liga para ela.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“Mother says yes!”", start: 0 },
            { text: "she says to", start: 1.83 },
            { text: "Mrs. White later.", start: 3.42 },
          ],
          translation: "“Mamãe disse que sim!” ela diz à sra. White mais tarde.",
        },
        // Sentence 8
        {
          segments: [
            { text: "Her face is", start: 0 },
            { text: "a little red.", start: 1.59 },
          ],
          translation: "O rosto dela está um pouco vermelho.",
        },
      ]),
      // ANSWER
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
    },
    {
      id: "page-8",
      title: "Page 8",
      timestamp: "4:47",
      // LISTEN
      localMedia: `${localBase}/page-8.avif`,
      r2: `${imageBase}/page-8.avif`,
      imageAlt: "Tina and Mrs. White watching lambs in the country.",
      mediaPosition: "left",
      prose: `Two days later, Mrs. White is taking Tina for a walk. “Look at the lambs!” Mrs. White says. “Yes, I love them. I want to be a lamb. They can jump and run and be happy.” “You can run and jump and be happy too, Tina.” “No, I can't. I—” “Tina, you're young. Run!”`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-8", [
        // Sentence 1
        {
          segments: [
            { text: "Two days later,", start: 0 },
            { text: "Mrs. White is", start: 2.17 },
            { text: "taking Tina for", start: 3.82 },
            { text: "a walk.", start: 5.65 },
          ],
          translation: "Dois dias depois, a sra. White está levando Tina para passear.",
        },
        // Sentence 2
        {
          segments: [
            { text: "“Look at the", start: 0 },
            { text: "lambs!” Mrs. White", start: 1.59 },
            { text: "says.", start: 3.42 },
          ],
          translation: "“Olhe os cordeirinhos!” diz a sra. White.",
        },
        // Sentence 3
        {
          segments: [
            { text: "“Yes, I love", start: 0 },
            { text: "them. I want", start: 1.53 },
            { text: "to be a", start: 3.12 },
            { text: "lamb. They can", start: 4.47 },
            { text: "jump and run", start: 6.18 },
            { text: "and be happy.”", start: 7.83 },
          ],
          translation: "“Sim, eu os amo. Quero ser um cordeirinho. Eles podem pular, correr e ser felizes.”",
        },
        // Sentence 4
        {
          segments: [
            { text: "“You can run", start: 0 },
            { text: "and jump and", start: 1.59 },
            { text: "be happy too,", start: 3.24 },
            { text: "Tina.”", start: 5.29 },
          ],
          translation: "“Você também pode correr, pular e ser feliz, Tina.”",
        },
        // Sentence 5
        {
          segments: [
            { text: "“No, I can’t.", start: 0 },
            { text: "I—” “Tina, you’re", start: 1.82 },
            { text: "young. Run!”", start: 3.47 },
          ],
          translation: "“Não, não posso. Eu—” “Tina, você é jovem. Corra!”",
        },
      ]),
      // ANSWER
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
    },
    {
      id: "page-9",
      title: "Page 9",
      timestamp: "5:25",
      // LISTEN
      localMedia: `${localBase}/page-9.avif`,
      r2: `${imageBase}/page-9.avif`,
      imageAlt: "Tina and Mrs. White watching hedgehogs in the garden.",
      mediaPosition: "left",
      prose: `Tina is living a very different life in the country. She sees new things all the time. Now it is night, and Tina and Mrs. White are waiting. It is very quiet. Every night some hedgehogs come to the garden. Mrs. White puts out food for them. “I love their long brown noses,” Mrs. White says. “So do I,” says Tina.`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-9", [
        // Sentence 1
        {
          segments: [
            { text: "Tina is living", start: 0 },
            { text: "a very different", start: 1.77 },
            { text: "life in the", start: 3.66 },
            { text: "country.", start: 5.25 },
          ],
          translation: "Tina está vivendo uma vida muito diferente no campo.",
        },
        // Sentence 2
        {
          segments: [
            { text: "She sees new", start: 0 },
            { text: "things all the", start: 1.65 },
            { text: "time.", start: 3.42 },
          ],
          translation: "Ela vê coisas novas o tempo todo.",
        },
        // Sentence 3
        {
          segments: [
            { text: "Now it is", start: 0 },
            { text: "night, and Tina", start: 1.47 },
            { text: "and Mrs. White", start: 3.24 },
            { text: "are waiting.", start: 4.95 },
          ],
          translation: "Agora é noite, e Tina e a sra. White estão esperando.",
        },
        // Sentence 4
        {
          segments: [
            { text: "It is very", start: 0 },
            { text: "quiet.", start: 1.53 },
          ],
          translation: "Está tudo muito silencioso.",
        },
        // Sentence 5
        {
          segments: [
            { text: "Every night some", start: 0 },
            { text: "hedgehogs come to", start: 1.89 },
            { text: "the garden.", start: 3.84 },
          ],
          translation: "Todas as noites, alguns ouriços vêm ao jardim.",
        },
        // Sentence 6
        {
          segments: [
            { text: "Mrs. White puts", start: 0 },
            { text: "out food for", start: 1.77 },
            { text: "them.", start: 3.42 },
          ],
          translation: "A sra. White coloca comida para eles.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“I love their", start: 0 },
            { text: "long brown noses,”", start: 1.65 },
            { text: "Mrs. White says.", start: 3.54 },
          ],
          translation: "“Eu amo o nariz comprido e marrom deles,” diz a sra. White.",
        },
        // Sentence 8
        {
          segments: [
            { text: "“So do I,”", start: 0 },
            { text: "says Tina.", start: 1.35 },
          ],
          translation: "“Eu também,” diz Tina.",
        },
      ]),
      // ANSWER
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
    },
    {
      id: "page-10",
      title: "Page 10",
      timestamp: "6:10",
      // LISTEN
      localMedia: `${localBase}/page-10.avif`,
      r2: `${imageBase}/page-10.avif`,
      imageAlt: "A fox running away with one of Mrs. White's chickens.",
      mediaPosition: "left",
      prose: `“Oh, look!” says Tina. A big brown fox is running across the garden. At first, Tina is very happy to see the fox. There aren't any foxes in the gardens in the city! Then she sees the fox has something in its mouth. The “something” is Mrs. White's chicken! Mrs. White is very angry and wants to kill the fox!`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-10", [
        // Sentence 1
        {
          segments: [
            { text: "“Oh, look!” says", start: 0 },
            { text: "Tina.", start: 1.65 },
          ],
          translation: "“Ah, olhe!” diz Tina.",
        },
        // Sentence 2
        {
          segments: [
            { text: "A big brown", start: 0 },
            { text: "fox is running", start: 1.59 },
            { text: "across the garden.", start: 3.36 },
          ],
          translation: "Uma raposa grande e marrom está correndo pelo jardim.",
        },
        // Sentence 3
        {
          segments: [
            { text: "At first, Tina", start: 0 },
            { text: "is very happy", start: 1.71 },
            { text: "to see the", start: 3.42 },
            { text: "fox.", start: 4.95 },
          ],
          translation: "A princípio, Tina fica muito feliz em ver a raposa.",
        },
        // Sentence 4
        {
          segments: [
            { text: "There aren’t any", start: 0 },
            { text: "foxes in the", start: 1.83 },
            { text: "gardens in the", start: 3.48 },
            { text: "city!", start: 5.25 },
          ],
          translation: "Não há raposas nos jardins da cidade!",
        },
        // Sentence 5
        {
          segments: [
            { text: "Then she sees", start: 0 },
            { text: "the fox has", start: 1.71 },
            { text: "something in its", start: 3.3 },
            { text: "mouth.", start: 5.19 },
          ],
          translation: "Então ela vê que a raposa está com algo na boca.",
        },
        // Sentence 6
        {
          segments: [
            { text: "The “something” is", start: 0 },
            { text: "Mrs. White’s chicken!", start: 1.89 },
          ],
          translation: "Esse “algo” é a galinha da sra. White!",
        },
        // Sentence 7
        {
          segments: [
            { text: "Mrs. White is", start: 0 },
            { text: "very angry and", start: 1.65 },
            { text: "wants to kill", start: 3.42 },
            { text: "the fox!", start: 5.13 },
          ],
          translation: "A sra. White fica muito brava e quer matar a raposa!",
        },
      ]),
      // ANSWER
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
    },
    {
      id: "page-11",
      title: "Page 11",
      timestamp: "6:45",
      // LISTEN
      localMedia: `${localBase}/page-11.avif`,
      r2: `${imageBase}/page-11.avif`,
      imageAlt: "Mrs. White and Tina checking the frightened chickens.",
      mediaPosition: "left",
      prose: `Mrs. White and Tina look at the fox's work. The chickens are making a terrible noise. “We can't have eggs for breakfast this morning, Tina,” says Mrs. White. “Why not?” asks Tina. “The chickens aren't very happy. When they aren't happy, they can't give us eggs,” Mrs. White explains. For breakfast, Tina has toast and fresh orange juice.`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-11", [
        // Sentence 1
        {
          segments: [
            { text: "Mrs. White and", start: 0 },
            { text: "Tina look at", start: 1.71 },
            { text: "the fox’s work.", start: 3.36 },
          ],
          translation: "A sra. White e Tina olham para o estrago que a raposa fez.",
        },
        // Sentence 2
        {
          segments: [
            { text: "The chickens are", start: 0 },
            { text: "making a terrible", start: 1.89 },
            { text: "noise.", start: 3.84 },
          ],
          translation: "As galinhas estão fazendo um barulho terrível.",
        },
        // Sentence 3
        {
          segments: [
            { text: "“We can’t have", start: 0 },
            { text: "eggs for breakfast", start: 1.65 },
            { text: "this morning, Tina,”", start: 3.66 },
            { text: "says Mrs. White.", start: 5.61 },
          ],
          translation: "“Não vamos poder comer ovos no café da manhã hoje, Tina,” diz a sra. White.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“Why not?” asks", start: 0 },
            { text: "Tina.", start: 1.65 },
          ],
          translation: "“Por que não?” pergunta Tina.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“The chickens aren’t", start: 0 },
            { text: "very happy. When", start: 2.01 },
            { text: "they aren’t happy,", start: 3.84 },
            { text: "they can’t give", start: 6.13 },
            { text: "us eggs,” Mrs.", start: 7.9 },
            { text: "White explains.", start: 9.84 },
          ],
          translation: "“As galinhas não estão muito felizes. Quando não estão felizes, não conseguem nos dar ovos,” explica a sra. White.",
        },
        // Sentence 6
        {
          segments: [
            { text: "For breakfast, Tina", start: 0 },
            { text: "has toast and", start: 2.01 },
            { text: "fresh orange juice.", start: 3.72 },
          ],
          translation: "No café da manhã, Tina come torrada e toma suco de laranja fresco.",
        },
      ]),
      // ANSWER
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
    },
    {
      id: "page-12",
      title: "Page 12",
      timestamp: "7:24",
      // LISTEN
      localMedia: `${localBase}/page-12.avif`,
      r2: `${imageBase}/page-12.avif`,
      imageAlt: "The postman recognizing Tina beside Bella the horse.",
      mediaPosition: "left",
      prose: `Three days later Tina is with Bella, the horse. She loves Bella and gives her some sugar. Today the postman has a letter for Mrs. White. When he sees Tina, he says, “I don't believe it—it's Curls!” Then he says to her, “Everyone's looking for you. You're in all the newspapers!” He runs to his red van to find his newspaper.`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-12", [
        // Sentence 1
        {
          segments: [
            { text: "Three days later", start: 0 },
            { text: "Tina is with", start: 1.89 },
            { text: "Bella, the horse.", start: 3.54 },
          ],
          translation: "Três dias depois, Tina está com Bella, a égua.",
        },
        // Sentence 2
        {
          segments: [
            { text: "She loves Bella", start: 0 },
            { text: "and gives her", start: 1.83 },
            { text: "some sugar.", start: 3.54 },
          ],
          translation: "Ela ama Bella e lhe dá um pouco de açúcar.",
        },
        // Sentence 3
        {
          segments: [
            { text: "Today the postman", start: 0 },
            { text: "has a letter", start: 1.95 },
            { text: "for Mrs. White.", start: 3.6 },
          ],
          translation: "Hoje o carteiro tem uma carta para a sra. White.",
        },
        // Sentence 4
        {
          segments: [
            { text: "When he sees", start: 0 },
            { text: "Tina, he says,", start: 1.65 },
            { text: "“I don’t believe", start: 3.7 },
            { text: "it—it’s Curls!”", start: 5.47 },
          ],
          translation: "Quando ele vê Tina, diz: “Não acredito — é a Cachinhos!”",
        },
        // Sentence 5
        {
          segments: [
            { text: "Then he says", start: 0 },
            { text: "to her, “Everyone’s", start: 1.65 },
            { text: "looking for you.", start: 3.54 },
            { text: "You’re in all", start: 5.72 },
            { text: "the newspapers!”", start: 7.37 },
          ],
          translation: "Depois diz a ela: “Todo mundo está procurando você. Você está em todos os jornais!”",
        },
        // Sentence 6
        {
          segments: [
            { text: "He runs to", start: 0 },
            { text: "his red van", start: 1.53 },
            { text: "to find his", start: 3.12 },
            { text: "newspaper.", start: 4.71 },
          ],
          translation: "Ele corre até o furgão vermelho para pegar o jornal.",
        },
      ]),
      // ANSWER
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
    },
    {
      id: "page-13",
      title: "Page 13",
      timestamp: "8:06",
      // LISTEN
      localMedia: `${localBase}/page-13.avif`,
      r2: `${imageBase}/page-13.avif`,
      imageAlt: "Mrs. White discovering Tina's identity in the newspaper.",
      mediaPosition: "left",
      prose: `Mrs. White reads the postman's newspaper. “Tina,” says Mrs. White, “you're the ‘Lost TV Star’, aren't you? I don't understand... Your mother...” “Yes, I'm Curls, but please don't send me home. I'm happy here with you.” “I'm coming with you to see your mother. I've got a good idea,” Mrs. White says.`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-13", [
        // Sentence 1
        {
          segments: [
            { text: "Mrs. White reads", start: 0 },
            { text: "the postman’s newspaper.", start: 1.83 },
          ],
          translation: "A sra. White lê o jornal do carteiro.",
        },
        // Sentence 2
        {
          segments: [
            { text: "“Tina,” says Mrs.", start: 0 },
            { text: "White, “you’re the", start: 2.06 },
            { text: "‘Lost TV Star’,", start: 3.89 },
            { text: "aren’t you? I", start: 5.94 },
            { text: "don’t understand... Your", start: 7.53 },
            { text: "mother...”", start: 9.66 },
          ],
          translation: "“Tina,” diz a sra. White, “você é a ‘Estrela de TV Desaparecida’, não é? Não entendo... Sua mãe...”",
        },
        // Sentence 3
        {
          segments: [
            { text: "“Yes, I’m Curls,", start: 0 },
            { text: "but please don’t", start: 2.05 },
            { text: "send me home.", start: 3.88 },
            { text: "I’m happy here", start: 5.88 },
            { text: "with you.”", start: 7.59 },
          ],
          translation: "“Sim, sou a Cachinhos, mas por favor não me mande para casa. Sou feliz aqui com a senhora.”",
        },
        // Sentence 4
        {
          segments: [
            { text: "“I’m coming with", start: 0 },
            { text: "you to see", start: 1.77 },
            { text: "your mother. I’ve", start: 3.3 },
            { text: "got a good", start: 5.13 },
            { text: "idea,” Mrs. White", start: 6.66 },
            { text: "says.", start: 8.43 },
          ],
          translation: "“Vou com você falar com sua mãe. Tive uma boa ideia,” diz a sra. White.",
        },
      ]),
      // ANSWER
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
    },
    {
      id: "page-14",
      title: "Page 14",
      timestamp: "8:48",
      // LISTEN
      localMedia: `${localBase}/page-14.avif`,
      r2: `${imageBase}/page-14.avif`,
      imageAlt: "Mrs. White explaining her plan to Tina's mother.",
      mediaPosition: "left",
      prose: `Tina's mother is very happy to see Tina again. Mrs. White explains her idea: Tina can go to her friend's school on the island of Guernsey, between England and France. Tina can have friends there who do not know she is Curls. “What? I want Tina to be a star!” Mrs. Daniels says. “She wants to be happy,” Mrs. White says quietly.`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-14", [
        // Sentence 1
        {
          segments: [
            { text: "Tina’s mother is", start: 0 },
            { text: "very happy to", start: 1.83 },
            { text: "see Tina again.", start: 3.54 },
          ],
          translation: "A mãe de Tina fica muito feliz em ver Tina de novo.",
        },
        // Sentence 2
        {
          segments: [
            { text: "Mrs. White explains", start: 0 },
            { text: "her idea: Tina", start: 2.01 },
            { text: "can go to", start: 3.72 },
            { text: "her friend’s school", start: 5.19 },
            { text: "on the island", start: 7.2 },
            { text: "of Guernsey, between", start: 8.91 },
            { text: "England and France.", start: 10.98 },
          ],
          translation: "A sra. White explica sua ideia: Tina pode ir para a escola de sua amiga, na ilha de Guernsey, entre a Inglaterra e a França.",
        },
        // Sentence 3
        {
          segments: [
            { text: "Tina can have", start: 0 },
            { text: "friends there who", start: 1.71 },
            { text: "do not know", start: 3.66 },
            { text: "she is Curls.", start: 5.25 },
          ],
          translation: "Tina pode ter amigos lá que não sabem que ela é a Cachinhos.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“What? I want", start: 0 },
            { text: "Tina to be", start: 1.59 },
            { text: "a star!” Mrs.", start: 3.12 },
            { text: "Daniels says.", start: 5 },
          ],
          translation: "“O quê? Eu quero que Tina seja uma estrela!” diz a sra. Daniels.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“She wants to", start: 0 },
            { text: "be happy,” Mrs.", start: 1.65 },
            { text: "White says quietly.", start: 3.65 },
          ],
          translation: "“Ela quer ser feliz,” diz a sra. White baixinho.",
        },
      ]),
      // ANSWER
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
    },
    {
      id: "page-15",
      title: "Page 15",
      timestamp: "9:26",
      // LISTEN
      localMedia: `${localBase}/page-15.avif`,
      r2: `${imageBase}/page-15.avif`,
      imageAlt: "Tina enjoying school life with her new friends in Guernsey.",
      mediaPosition: "left",
      prose: `Tina is at school in Guernsey. She has new friends and new interests. One day, Tina's friend is reading a magazine. It's about film and television stars. There are lots of beautiful photos of beautiful people. Everyone looks very happy. “What a wonderful life!” the friend says. Tina smiles to herself. “Who wants to be a star?” she says. “I don't.”`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-15", [
        // Sentence 1
        {
          segments: [
            { text: "Tina is at", start: 0 },
            { text: "school in Guernsey.", start: 1.53 },
          ],
          translation: "Tina está na escola em Guernsey.",
        },
        // Sentence 2
        {
          segments: [
            { text: "She has new", start: 0 },
            { text: "friends and new", start: 1.59 },
            { text: "interests.", start: 3.42 },
          ],
          translation: "Ela tem novos amigos e novos interesses.",
        },
        // Sentence 3
        {
          segments: [
            { text: "One day, Tina’s", start: 0 },
            { text: "friend is reading", start: 1.71 },
            { text: "a magazine.", start: 3.66 },
          ],
          translation: "Um dia, a amiga de Tina está lendo uma revista.",
        },
        // Sentence 4
        {
          segments: [
            { text: "It’s about film", start: 0 },
            { text: "and television stars.", start: 1.77 },
          ],
          translation: "É sobre estrelas de cinema e televisão.",
        },
        // Sentence 5
        {
          segments: [
            { text: "There are lots", start: 0 },
            { text: "of beautiful photos", start: 1.77 },
            { text: "of beautiful people.", start: 3.84 },
          ],
          translation: "Há muitas fotos lindas de gente bonita.",
        },
        // Sentence 6
        {
          segments: [
            { text: "Everyone looks very", start: 0 },
            { text: "happy.", start: 2.07 },
          ],
          translation: "Todo mundo parece muito feliz.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“What a wonderful", start: 0 },
            { text: "life!” the friend", start: 1.89 },
            { text: "says.", start: 3.72 },
          ],
          translation: "“Que vida maravilhosa!” diz a amiga.",
        },
        // Sentence 8
        {
          segments: [
            { text: "Tina smiles to", start: 0 },
            { text: "herself.", start: 1.77 },
          ],
          translation: "Tina sorri para si mesma.",
        },
        // Sentence 9
        {
          segments: [
            { text: "“Who wants to", start: 0 },
            { text: "be a star?”", start: 1.65 },
            { text: "she says.", start: 3.12 },
          ],
          translation: "“Quem quer ser uma estrela?” ela diz.",
        },
        // Sentence 10
        {
          segments: [
            { text: "“I don’t.”", start: 0 },
          ],
          translation: "“Eu não.”",
        },
      ]),
      // ANSWER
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
