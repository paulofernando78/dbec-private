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
            { word: "Tina" },
            { word: "Daniels" },
            { word: "is" },
            { word: "thirteen" },
            { word: "years" },
            { word: "old" },
            { word: "and" },
            { word: "she" },
            { word: "is" },
            { word: "a" },
            { word: "star." },
          ],
          translation: "Tina Daniels tem treze anos e é uma estrela.",
        },
        // Sentence 2
        {
          segments: [
            { word: "She" },
            { word: "can" },
            { word: "sing" },
            { word: "and" },
            { word: "dance." },
          ],
          translation: "Ela sabe cantar e dançar.",
        },
        // Sentence 3
        {
          segments: [
            { word: "Everyone" },
            { word: "knows" },
            { word: "her." },
          ],
          translation: "Todo mundo a conhece.",
        },
        // Sentence 4
        {
          segments: [
            { word: "Everyone" },
            { word: "loves" },
            { word: "her." },
          ],
          translation: "Todo mundo a ama.",
        },
        // Sentence 5
        {
          segments: [
            { word: "They" },
            { word: "call" },
            { word: "her" },
            { word: "“Curls”" },
            { word: "because" },
            { word: "she" },
            { word: "has" },
            { word: "beautiful" },
            { word: "curly" },
            { word: "hair." },
          ],
          translation: "Chamam-na de “Cachinhos” porque ela tem lindos cabelos cacheados.",
        },
        // Sentence 6
        {
          segments: [
            { word: "They" },
            { word: "all" },
            { word: "want" },
            { word: "her" },
            { word: "photo." },
          ],
          translation: "Todos querem uma foto dela.",
        },
        // Sentence 7
        {
          segments: [
            { word: "She" },
            { word: "can" },
            { word: "have" },
            { word: "anything" },
            { word: "she" },
            { word: "wants." },
          ],
          translation: "Ela pode ter tudo o que quiser.",
        },
        // Sentence 8
        {
          segments: [
            { word: "But" },
            { word: "is" },
            { word: "she" },
            { word: "happy?" },
          ],
          translation: "Mas será que ela é feliz?",
        },
        // Sentence 9
        {
          segments: [
            { word: "Does" },
            { word: "she" },
            { word: "want" },
            { word: "to" },
            { word: "be" },
            { word: "a" },
            { word: "star?" },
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
            { word: "“Tina," },
            { word: "why" },
            { word: "are" },
            { word: "you" },
            { word: "eating" },
            { word: "chocolates?”" },
            { word: "her" },
            { word: "mother" },
            { word: "asks." },
          ],
          translation: "“Tina, por que você está comendo chocolates?” pergunta a mãe.",
        },
        // Sentence 2
        {
          segments: [
            { word: "“I" },
            { word: "like" },
            { word: "them." },
            { word: "They’re" },
            { word: "nice!”" },
            { word: "Tina" },
            { word: "says." },
          ],
          translation: "“Eu gosto deles. São uma delícia!” diz Tina.",
        },
        // Sentence 3
        {
          segments: [
            { word: "“You’re" },
            { word: "getting" },
            { word: "fat," },
            { word: "and" },
            { word: "a" },
            { word: "fat" },
            { word: "girl" },
            { word: "doesn’t" },
            { word: "get" },
            { word: "lots" },
            { word: "of" },
            { word: "money" },
            { word: "in" },
            { word: "Hollywood,”" },
            { word: "Mrs." },
            { word: "Daniels" },
            { word: "says." },
          ],
          translation: "“Você está engordando, e uma menina gorda não ganha muito dinheiro em Hollywood,” diz a sra. Daniels.",
        },
        // Sentence 4
        {
          segments: [
            { word: "“You" },
            { word: "want" },
            { word: "the" },
            { word: "money—I" },
            { word: "don’t!”" },
            { word: "Tina" },
            { word: "says." },
          ],
          translation: "“Você quer o dinheiro — eu não!” diz Tina.",
        },
        // Sentence 5
        {
          segments: [
            { word: "Tina" },
            { word: "is" },
            { word: "angry" },
            { word: "with" },
            { word: "her" },
            { word: "mother" },
            { word: "and" },
            { word: "Mrs." },
            { word: "Daniels" },
            { word: "is" },
            { word: "angry" },
            { word: "with" },
            { word: "Tina." },
          ],
          translation: "Tina está com raiva da mãe, e a sra. Daniels está com raiva de Tina.",
        },
        // Sentence 6
        {
          segments: [
            { word: "Tina" },
            { word: "leaves" },
            { word: "the" },
            { word: "room" },
            { word: "and" },
            { word: "cries." },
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
            { word: "Tina" },
            { word: "is" },
            { word: "very" },
            { word: "sad." },
          ],
          translation: "Tina está muito triste.",
        },
        // Sentence 2
        {
          segments: [
            { word: "She" },
            { word: "doesn’t" },
            { word: "want" },
            { word: "to" },
            { word: "be" },
            { word: "a" },
            { word: "star." },
          ],
          translation: "Ela não quer ser uma estrela.",
        },
        // Sentence 3
        {
          segments: [
            { word: "She" },
            { word: "wants" },
            { word: "a" },
            { word: "quiet" },
            { word: "life." },
          ],
          translation: "Ela quer uma vida tranquila.",
        },
        // Sentence 4
        {
          segments: [
            { word: "One" },
            { word: "day" },
            { word: "she" },
            { word: "has" },
            { word: "an" },
            { word: "idea." },
          ],
          translation: "Um dia, ela tem uma ideia.",
        },
        // Sentence 5
        {
          segments: [
            { word: "Her" },
            { word: "school" },
            { word: "friend" },
            { word: "Mary" },
            { word: "has" },
            { word: "a" },
            { word: "grandmother," },
            { word: "Mrs." },
            { word: "White." },
          ],
          translation: "Sua amiga de escola, Mary, tem uma avó, a sra. White.",
        },
        // Sentence 6
        {
          segments: [
            { word: "Old" },
            { word: "Mrs." },
            { word: "White" },
            { word: "lives" },
            { word: "in" },
            { word: "the" },
            { word: "country," },
            { word: "in" },
            { word: "Stonechurch." },
          ],
          translation: "A velha sra. White mora no campo, em Stonechurch.",
        },
        // Sentence 7
        {
          segments: [
            { word: "Tina" },
            { word: "has" },
            { word: "a" },
            { word: "photo" },
            { word: "of" },
            { word: "Mary" },
            { word: "in" },
            { word: "front" },
            { word: "of" },
            { word: "Mrs." },
            { word: "White’s" },
            { word: "house." },
          ],
          translation: "Tina tem uma foto de Mary na frente da casa da sra. White.",
        },
        // Sentence 8
        {
          segments: [
            { word: "It" },
            { word: "looks" },
            { word: "very" },
            { word: "pretty—not" },
            { word: "like" },
            { word: "the" },
            { word: "city!" },
          ],
          translation: "Parece muito bonita — nada parecida com a cidade!",
        },
        // Sentence 9
        {
          segments: [
            { word: "Tina" },
            { word: "decides" },
            { word: "to" },
            { word: "go" },
            { word: "there." },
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
            { word: "Tina" },
            { word: "is" },
            { word: "at" },
            { word: "the" },
            { word: "city" },
            { word: "station." },
          ],
          translation: "Tina está na estação da cidade.",
        },
        // Sentence 2
        {
          segments: [
            { word: "She" },
            { word: "is" },
            { word: "wearing" },
            { word: "jeans" },
            { word: "and" },
            { word: "an" },
            { word: "old" },
            { word: "jumper." },
          ],
          translation: "Ela está usando jeans e um suéter velho.",
        },
        // Sentence 3
        {
          segments: [
            { word: "People" },
            { word: "do" },
            { word: "not" },
            { word: "know" },
            { word: "who" },
            { word: "she" },
            { word: "is." },
          ],
          translation: "As pessoas não sabem quem ela é.",
        },
        // Sentence 4
        {
          segments: [
            { word: "“Where" },
            { word: "do" },
            { word: "you" },
            { word: "want" },
            { word: "to" },
            { word: "go," },
            { word: "young" },
            { word: "girl?”" },
            { word: "the" },
            { word: "man" },
            { word: "at" },
            { word: "the" },
            { word: "ticket" },
            { word: "office" },
            { word: "asks" },
            { word: "her." },
          ],
          translation: "“Para onde você quer ir, minha jovem?” pergunta o homem da bilheteria.",
        },
        // Sentence 5
        {
          segments: [
            { word: "“Stonechurch," },
            { word: "please." },
            { word: "When’s" },
            { word: "the" },
            { word: "next" },
            { word: "train?”" },
            { word: "Tina" },
            { word: "asks." },
          ],
          translation: "“Stonechurch, por favor. Quando sai o próximo trem?” pergunta Tina.",
        },
        // Sentence 6
        {
          segments: [
            { word: "“The" },
            { word: "train" },
            { word: "leaves" },
            { word: "at" },
            { word: "two" },
            { word: "o’clock" },
            { word: "from" },
            { word: "platform" },
            { word: "three,”" },
            { word: "the" },
            { word: "man" },
            { word: "says." },
          ],
          translation: "“O trem sai às duas horas da plataforma três,” diz o homem.",
        },
        // Sentence 7
        {
          segments: [
            { word: "Tina" },
            { word: "buys" },
            { word: "her" },
            { word: "ticket." },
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
            { word: "Tina" },
            { word: "arrives" },
            { word: "at" },
            { word: "Stonechurch." },
          ],
          translation: "Tina chega a Stonechurch.",
        },
        // Sentence 2
        {
          segments: [
            { word: "She" },
            { word: "sees" },
            { word: "an" },
            { word: "old" },
            { word: "house" },
            { word: "near" },
            { word: "the" },
            { word: "river." },
          ],
          translation: "Ela vê uma casa antiga perto do rio.",
        },
        // Sentence 3
        {
          segments: [
            { word: "It" },
            { word: "is" },
            { word: "the" },
            { word: "house" },
            { word: "in" },
            { word: "the" },
            { word: "photo!" },
          ],
          translation: "É a casa da foto!",
        },
        // Sentence 4
        {
          segments: [
            { word: "There" },
            { word: "are" },
            { word: "flowers" },
            { word: "and" },
            { word: "trees" },
            { word: "in" },
            { word: "the" },
            { word: "garden." },
          ],
          translation: "Há flores e árvores no jardim.",
        },
        // Sentence 5
        {
          segments: [
            { word: "“Mrs." },
            { word: "White" },
            { word: "must" },
            { word: "live" },
            { word: "here,”" },
            { word: "Tina" },
            { word: "thinks." },
          ],
          translation: "“A sra. White deve morar aqui,” pensa Tina.",
        },
        // Sentence 6
        {
          segments: [
            { word: "She" },
            { word: "goes" },
            { word: "to" },
            { word: "the" },
            { word: "front" },
            { word: "door" },
            { word: "and" },
            { word: "rings" },
            { word: "the" },
            { word: "bell." },
          ],
          translation: "Ela vai até a porta da frente e toca a campainha.",
        },
        // Sentence 7
        {
          segments: [
            { word: "An" },
            { word: "old" },
            { word: "lady" },
            { word: "with" },
            { word: "white" },
            { word: "hair" },
            { word: "and" },
            { word: "a" },
            { word: "kind" },
            { word: "face" },
            { word: "opens" },
            { word: "the" },
            { word: "door." },
          ],
          translation: "Uma senhora de cabelos brancos e rosto bondoso abre a porta.",
        },
        // Sentence 8
        {
          segments: [
            { word: "A" },
            { word: "black" },
            { word: "cat" },
            { word: "comes" },
            { word: "out," },
            { word: "too." },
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
            { word: "“Good" },
            { word: "afternoon." },
            { word: "Who" },
            { word: "are" },
            { word: "you?”" },
            { word: "the" },
            { word: "old" },
            { word: "lady" },
            { word: "asks." },
          ],
          translation: "“Boa tarde. Quem é você?” pergunta a senhora.",
        },
        // Sentence 2
        {
          segments: [
            { word: "“Oh," },
            { word: "hello," },
            { word: "Mrs." },
            { word: "White." },
            { word: "My" },
            { word: "name" },
            { word: "is" },
            { word: "Tina." },
            { word: "I" },
            { word: "am" },
            { word: "a" },
            { word: "school" },
            { word: "friend" },
            { word: "of" },
            { word: "your" },
            { word: "granddaughter," },
            { word: "Mary.”" },
          ],
          translation: "“Ah, olá, sra. White. Meu nome é Tina. Sou uma amiga de escola da sua neta, Mary.”",
        },
        // Sentence 3
        {
          segments: [
            { word: "“Mary’s" },
            { word: "school" },
            { word: "friend—how" },
            { word: "nice" },
            { word: "to" },
            { word: "meet" },
            { word: "you!" },
            { word: "What" },
            { word: "are" },
            { word: "you" },
            { word: "doing" },
            { word: "in" },
            { word: "Stonechurch," },
            { word: "Tina?”" },
            { word: "Mrs." },
            { word: "White" },
            { word: "asks." },
          ],
          translation: "“Amiga de escola de Mary — que bom conhecer você! O que você está fazendo em Stonechurch, Tina?” pergunta a sra. White.",
        },
        // Sentence 4
        {
          segments: [
            { word: "Tina" },
            { word: "says" },
            { word: "she" },
            { word: "hates" },
            { word: "city" },
            { word: "life." },
          ],
          translation: "Tina diz que odeia a vida na cidade.",
        },
        // Sentence 5
        {
          segments: [
            { word: "“Well,”" },
            { word: "says" },
            { word: "Mrs." },
            { word: "White," },
            { word: "“come" },
            { word: "in" },
            { word: "and" },
            { word: "have" },
            { word: "a" },
            { word: "cup" },
            { word: "of" },
            { word: "tea," },
            { word: "my" },
            { word: "dear.”" },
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
            { word: "Tina" },
            { word: "and" },
            { word: "Mrs." },
            { word: "White" },
            { word: "drink" },
            { word: "tea" },
            { word: "and" },
            { word: "talk." },
          ],
          translation: "Tina e a sra. White tomam chá e conversam.",
        },
        // Sentence 2
        {
          segments: [
            { word: "Mrs." },
            { word: "White" },
            { word: "doesn’t" },
            { word: "know" },
            { word: "Tina" },
            { word: "is" },
            { word: "a" },
            { word: "star." },
          ],
          translation: "A sra. White não sabe que Tina é uma estrela.",
        },
        // Sentence 3
        {
          segments: [
            { word: "She" },
            { word: "does" },
            { word: "not" },
            { word: "have" },
            { word: "a" },
            { word: "television" },
            { word: "or" },
            { word: "a" },
            { word: "radio." },
          ],
          translation: "Ela não tem televisão nem rádio.",
        },
        // Sentence 4
        {
          segments: [
            { word: "Tina" },
            { word: "is" },
            { word: "very" },
            { word: "happy!" },
          ],
          translation: "Tina está muito feliz!",
        },
        // Sentence 5
        {
          segments: [
            { word: "Mrs." },
            { word: "White" },
            { word: "says," },
            { word: "“Tina," },
            { word: "you" },
            { word: "can" },
            { word: "stay" },
            { word: "with" },
            { word: "me" },
            { word: "for" },
            { word: "a" },
            { word: "week," },
            { word: "but" },
            { word: "first" },
            { word: "you" },
            { word: "have" },
            { word: "to" },
            { word: "telephone" },
            { word: "your" },
            { word: "mother.”" },
          ],
          translation: "A sra. White diz: “Tina, você pode ficar comigo por uma semana, mas primeiro precisa ligar para sua mãe.”",
        },
        // Sentence 6
        {
          segments: [
            { word: "Tina" },
            { word: "is" },
            { word: "angry" },
            { word: "with" },
            { word: "her" },
            { word: "mother" },
            { word: "and" },
            { word: "doesn’t" },
            { word: "telephone" },
            { word: "her." },
          ],
          translation: "Tina está com raiva da mãe e não liga para ela.",
        },
        // Sentence 7
        {
          segments: [
            { word: "“Mother" },
            { word: "says" },
            { word: "yes!”" },
            { word: "she" },
            { word: "says" },
            { word: "to" },
            { word: "Mrs." },
            { word: "White" },
            { word: "later." },
          ],
          translation: "“Mamãe disse que sim!” ela diz à sra. White mais tarde.",
        },
        // Sentence 8
        {
          segments: [
            { word: "Her" },
            { word: "face" },
            { word: "is" },
            { word: "a" },
            { word: "little" },
            { word: "red." },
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
            { word: "Two" },
            { word: "days" },
            { word: "later," },
            { word: "Mrs." },
            { word: "White" },
            { word: "is" },
            { word: "taking" },
            { word: "Tina" },
            { word: "for" },
            { word: "a" },
            { word: "walk." },
          ],
          translation: "Dois dias depois, a sra. White está levando Tina para passear.",
        },
        // Sentence 2
        {
          segments: [
            { word: "“Look" },
            { word: "at" },
            { word: "the" },
            { word: "lambs!”" },
            { word: "Mrs." },
            { word: "White" },
            { word: "says." },
          ],
          translation: "“Olhe os cordeirinhos!” diz a sra. White.",
        },
        // Sentence 3
        {
          segments: [
            { word: "“Yes," },
            { word: "I" },
            { word: "love" },
            { word: "them." },
            { word: "I" },
            { word: "want" },
            { word: "to" },
            { word: "be" },
            { word: "a" },
            { word: "lamb." },
            { word: "They" },
            { word: "can" },
            { word: "jump" },
            { word: "and" },
            { word: "run" },
            { word: "and" },
            { word: "be" },
            { word: "happy.”" },
          ],
          translation: "“Sim, eu os amo. Quero ser um cordeirinho. Eles podem pular, correr e ser felizes.”",
        },
        // Sentence 4
        {
          segments: [
            { word: "“You" },
            { word: "can" },
            { word: "run" },
            { word: "and" },
            { word: "jump" },
            { word: "and" },
            { word: "be" },
            { word: "happy" },
            { word: "too," },
            { word: "Tina.”" },
          ],
          translation: "“Você também pode correr, pular e ser feliz, Tina.”",
        },
        // Sentence 5
        {
          segments: [
            { word: "“No," },
            { word: "I" },
            { word: "can’t." },
            { word: "I—”" },
            { word: "“Tina," },
            { word: "you’re" },
            { word: "young." },
            { word: "Run!”" },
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
            { word: "Tina" },
            { word: "is" },
            { word: "living" },
            { word: "a" },
            { word: "very" },
            { word: "different" },
            { word: "life" },
            { word: "in" },
            { word: "the" },
            { word: "country." },
          ],
          translation: "Tina está vivendo uma vida muito diferente no campo.",
        },
        // Sentence 2
        {
          segments: [
            { word: "She" },
            { word: "sees" },
            { word: "new" },
            { word: "things" },
            { word: "all" },
            { word: "the" },
            { word: "time." },
          ],
          translation: "Ela vê coisas novas o tempo todo.",
        },
        // Sentence 3
        {
          segments: [
            { word: "Now" },
            { word: "it" },
            { word: "is" },
            { word: "night," },
            { word: "and" },
            { word: "Tina" },
            { word: "and" },
            { word: "Mrs." },
            { word: "White" },
            { word: "are" },
            { word: "waiting." },
          ],
          translation: "Agora é noite, e Tina e a sra. White estão esperando.",
        },
        // Sentence 4
        {
          segments: [
            { word: "It" },
            { word: "is" },
            { word: "very" },
            { word: "quiet." },
          ],
          translation: "Está tudo muito silencioso.",
        },
        // Sentence 5
        {
          segments: [
            { word: "Every" },
            { word: "night" },
            { word: "some" },
            { word: "hedgehogs" },
            { word: "come" },
            { word: "to" },
            { word: "the" },
            { word: "garden." },
          ],
          translation: "Todas as noites, alguns ouriços vêm ao jardim.",
        },
        // Sentence 6
        {
          segments: [
            { word: "Mrs." },
            { word: "White" },
            { word: "puts" },
            { word: "out" },
            { word: "food" },
            { word: "for" },
            { word: "them." },
          ],
          translation: "A sra. White coloca comida para eles.",
        },
        // Sentence 7
        {
          segments: [
            { word: "“I" },
            { word: "love" },
            { word: "their" },
            { word: "long" },
            { word: "brown" },
            { word: "noses,”" },
            { word: "Mrs." },
            { word: "White" },
            { word: "says." },
          ],
          translation: "“Eu amo o nariz comprido e marrom deles,” diz a sra. White.",
        },
        // Sentence 8
        {
          segments: [
            { word: "“So" },
            { word: "do" },
            { word: "I,”" },
            { word: "says" },
            { word: "Tina." },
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
            { word: "“Oh," },
            { word: "look!”" },
            { word: "says" },
            { word: "Tina." },
          ],
          translation: "“Ah, olhe!” diz Tina.",
        },
        // Sentence 2
        {
          segments: [
            { word: "A" },
            { word: "big" },
            { word: "brown" },
            { word: "fox" },
            { word: "is" },
            { word: "running" },
            { word: "across" },
            { word: "the" },
            { word: "garden." },
          ],
          translation: "Uma raposa grande e marrom está correndo pelo jardim.",
        },
        // Sentence 3
        {
          segments: [
            { word: "At" },
            { word: "first," },
            { word: "Tina" },
            { word: "is" },
            { word: "very" },
            { word: "happy" },
            { word: "to" },
            { word: "see" },
            { word: "the" },
            { word: "fox." },
          ],
          translation: "A princípio, Tina fica muito feliz em ver a raposa.",
        },
        // Sentence 4
        {
          segments: [
            { word: "There" },
            { word: "aren’t" },
            { word: "any" },
            { word: "foxes" },
            { word: "in" },
            { word: "the" },
            { word: "gardens" },
            { word: "in" },
            { word: "the" },
            { word: "city!" },
          ],
          translation: "Não há raposas nos jardins da cidade!",
        },
        // Sentence 5
        {
          segments: [
            { word: "Then" },
            { word: "she" },
            { word: "sees" },
            { word: "the" },
            { word: "fox" },
            { word: "has" },
            { word: "something" },
            { word: "in" },
            { word: "its" },
            { word: "mouth." },
          ],
          translation: "Então ela vê que a raposa está com algo na boca.",
        },
        // Sentence 6
        {
          segments: [
            { word: "The" },
            { word: "“something”" },
            { word: "is" },
            { word: "Mrs." },
            { word: "White’s" },
            { word: "chicken!" },
          ],
          translation: "Esse “algo” é a galinha da sra. White!",
        },
        // Sentence 7
        {
          segments: [
            { word: "Mrs." },
            { word: "White" },
            { word: "is" },
            { word: "very" },
            { word: "angry" },
            { word: "and" },
            { word: "wants" },
            { word: "to" },
            { word: "kill" },
            { word: "the" },
            { word: "fox!" },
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
            { word: "Mrs." },
            { word: "White" },
            { word: "and" },
            { word: "Tina" },
            { word: "look" },
            { word: "at" },
            { word: "the" },
            { word: "fox’s" },
            { word: "work." },
          ],
          translation: "A sra. White e Tina olham para o estrago que a raposa fez.",
        },
        // Sentence 2
        {
          segments: [
            { word: "The" },
            { word: "chickens" },
            { word: "are" },
            { word: "making" },
            { word: "a" },
            { word: "terrible" },
            { word: "noise." },
          ],
          translation: "As galinhas estão fazendo um barulho terrível.",
        },
        // Sentence 3
        {
          segments: [
            { word: "“We" },
            { word: "can’t" },
            { word: "have" },
            { word: "eggs" },
            { word: "for" },
            { word: "breakfast" },
            { word: "this" },
            { word: "morning," },
            { word: "Tina,”" },
            { word: "says" },
            { word: "Mrs." },
            { word: "White." },
          ],
          translation: "“Não vamos poder comer ovos no café da manhã hoje, Tina,” diz a sra. White.",
        },
        // Sentence 4
        {
          segments: [
            { word: "“Why" },
            { word: "not?”" },
            { word: "asks" },
            { word: "Tina." },
          ],
          translation: "“Por que não?” pergunta Tina.",
        },
        // Sentence 5
        {
          segments: [
            { word: "“The" },
            { word: "chickens" },
            { word: "aren’t" },
            { word: "very" },
            { word: "happy." },
            { word: "When" },
            { word: "they" },
            { word: "aren’t" },
            { word: "happy," },
            { word: "they" },
            { word: "can’t" },
            { word: "give" },
            { word: "us" },
            { word: "eggs,”" },
            { word: "Mrs." },
            { word: "White" },
            { word: "explains." },
          ],
          translation: "“As galinhas não estão muito felizes. Quando não estão felizes, não conseguem nos dar ovos,” explica a sra. White.",
        },
        // Sentence 6
        {
          segments: [
            { word: "For" },
            { word: "breakfast," },
            { word: "Tina" },
            { word: "has" },
            { word: "toast" },
            { word: "and" },
            { word: "fresh" },
            { word: "orange" },
            { word: "juice." },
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
            { word: "Three" },
            { word: "days" },
            { word: "later" },
            { word: "Tina" },
            { word: "is" },
            { word: "with" },
            { word: "Bella," },
            { word: "the" },
            { word: "horse." },
          ],
          translation: "Três dias depois, Tina está com Bella, a égua.",
        },
        // Sentence 2
        {
          segments: [
            { word: "She" },
            { word: "loves" },
            { word: "Bella" },
            { word: "and" },
            { word: "gives" },
            { word: "her" },
            { word: "some" },
            { word: "sugar." },
          ],
          translation: "Ela ama Bella e lhe dá um pouco de açúcar.",
        },
        // Sentence 3
        {
          segments: [
            { word: "Today" },
            { word: "the" },
            { word: "postman" },
            { word: "has" },
            { word: "a" },
            { word: "letter" },
            { word: "for" },
            { word: "Mrs." },
            { word: "White." },
          ],
          translation: "Hoje o carteiro tem uma carta para a sra. White.",
        },
        // Sentence 4
        {
          segments: [
            { word: "When" },
            { word: "he" },
            { word: "sees" },
            { word: "Tina," },
            { word: "he" },
            { word: "says," },
            { word: "“I" },
            { word: "don’t" },
            { word: "believe" },
            { word: "it—it’s" },
            { word: "Curls!”" },
          ],
          translation: "Quando ele vê Tina, diz: “Não acredito — é a Cachinhos!”",
        },
        // Sentence 5
        {
          segments: [
            { word: "Then" },
            { word: "he" },
            { word: "says" },
            { word: "to" },
            { word: "her," },
            { word: "“Everyone’s" },
            { word: "looking" },
            { word: "for" },
            { word: "you." },
            { word: "You’re" },
            { word: "in" },
            { word: "all" },
            { word: "the" },
            { word: "newspapers!”" },
          ],
          translation: "Depois diz a ela: “Todo mundo está procurando você. Você está em todos os jornais!”",
        },
        // Sentence 6
        {
          segments: [
            { word: "He" },
            { word: "runs" },
            { word: "to" },
            { word: "his" },
            { word: "red" },
            { word: "van" },
            { word: "to" },
            { word: "find" },
            { word: "his" },
            { word: "newspaper." },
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
            { word: "Mrs." },
            { word: "White" },
            { word: "reads" },
            { word: "the" },
            { word: "postman’s" },
            { word: "newspaper." },
          ],
          translation: "A sra. White lê o jornal do carteiro.",
        },
        // Sentence 2
        {
          segments: [
            { word: "“Tina,”" },
            { word: "says" },
            { word: "Mrs." },
            { word: "White," },
            { word: "“you’re" },
            { word: "the" },
            { word: "‘Lost" },
            { word: "TV" },
            { word: "Star’," },
            { word: "aren’t" },
            { word: "you?" },
            { word: "I" },
            { word: "don’t" },
            { word: "understand..." },
            { word: "Your" },
            { word: "mother...”" },
          ],
          translation: "“Tina,” diz a sra. White, “você é a ‘Estrela de TV Desaparecida’, não é? Não entendo... Sua mãe...”",
        },
        // Sentence 3
        {
          segments: [
            { word: "“Yes," },
            { word: "I’m" },
            { word: "Curls," },
            { word: "but" },
            { word: "please" },
            { word: "don’t" },
            { word: "send" },
            { word: "me" },
            { word: "home." },
            { word: "I’m" },
            { word: "happy" },
            { word: "here" },
            { word: "with" },
            { word: "you.”" },
          ],
          translation: "“Sim, sou a Cachinhos, mas por favor não me mande para casa. Sou feliz aqui com a senhora.”",
        },
        // Sentence 4
        {
          segments: [
            { word: "“I’m" },
            { word: "coming" },
            { word: "with" },
            { word: "you" },
            { word: "to" },
            { word: "see" },
            { word: "your" },
            { word: "mother." },
            { word: "I’ve" },
            { word: "got" },
            { word: "a" },
            { word: "good" },
            { word: "idea,”" },
            { word: "Mrs." },
            { word: "White" },
            { word: "says." },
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
            { word: "Tina’s" },
            { word: "mother" },
            { word: "is" },
            { word: "very" },
            { word: "happy" },
            { word: "to" },
            { word: "see" },
            { word: "Tina" },
            { word: "again." },
          ],
          translation: "A mãe de Tina fica muito feliz em ver Tina de novo.",
        },
        // Sentence 2
        {
          segments: [
            { word: "Mrs." },
            { word: "White" },
            { word: "explains" },
            { word: "her" },
            { word: "idea:" },
            { word: "Tina" },
            { word: "can" },
            { word: "go" },
            { word: "to" },
            { word: "her" },
            { word: "friend’s" },
            { word: "school" },
            { word: "on" },
            { word: "the" },
            { word: "island" },
            { word: "of" },
            { word: "Guernsey," },
            { word: "between" },
            { word: "England" },
            { word: "and" },
            { word: "France." },
          ],
          translation: "A sra. White explica sua ideia: Tina pode ir para a escola de sua amiga, na ilha de Guernsey, entre a Inglaterra e a França.",
        },
        // Sentence 3
        {
          segments: [
            { word: "Tina" },
            { word: "can" },
            { word: "have" },
            { word: "friends" },
            { word: "there" },
            { word: "who" },
            { word: "do" },
            { word: "not" },
            { word: "know" },
            { word: "she" },
            { word: "is" },
            { word: "Curls." },
          ],
          translation: "Tina pode ter amigos lá que não sabem que ela é a Cachinhos.",
        },
        // Sentence 4
        {
          segments: [
            { word: "“What?" },
            { word: "I" },
            { word: "want" },
            { word: "Tina" },
            { word: "to" },
            { word: "be" },
            { word: "a" },
            { word: "star!”" },
            { word: "Mrs." },
            { word: "Daniels" },
            { word: "says." },
          ],
          translation: "“O quê? Eu quero que Tina seja uma estrela!” diz a sra. Daniels.",
        },
        // Sentence 5
        {
          segments: [
            { word: "“She" },
            { word: "wants" },
            { word: "to" },
            { word: "be" },
            { word: "happy,”" },
            { word: "Mrs." },
            { word: "White" },
            { word: "says" },
            { word: "quietly." },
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
            { word: "Tina" },
            { word: "is" },
            { word: "at" },
            { word: "school" },
            { word: "in" },
            { word: "Guernsey." },
          ],
          translation: "Tina está na escola em Guernsey.",
        },
        // Sentence 2
        {
          segments: [
            { word: "She" },
            { word: "has" },
            { word: "new" },
            { word: "friends" },
            { word: "and" },
            { word: "new" },
            { word: "interests." },
          ],
          translation: "Ela tem novos amigos e novos interesses.",
        },
        // Sentence 3
        {
          segments: [
            { word: "One" },
            { word: "day," },
            { word: "Tina’s" },
            { word: "friend" },
            { word: "is" },
            { word: "reading" },
            { word: "a" },
            { word: "magazine." },
          ],
          translation: "Um dia, a amiga de Tina está lendo uma revista.",
        },
        // Sentence 4
        {
          segments: [
            { word: "It’s" },
            { word: "about" },
            { word: "film" },
            { word: "and" },
            { word: "television" },
            { word: "stars." },
          ],
          translation: "É sobre estrelas de cinema e televisão.",
        },
        // Sentence 5
        {
          segments: [
            { word: "There" },
            { word: "are" },
            { word: "lots" },
            { word: "of" },
            { word: "beautiful" },
            { word: "photos" },
            { word: "of" },
            { word: "beautiful" },
            { word: "people." },
          ],
          translation: "Há muitas fotos lindas de gente bonita.",
        },
        // Sentence 6
        {
          segments: [
            { word: "Everyone" },
            { word: "looks" },
            { word: "very" },
            { word: "happy." },
          ],
          translation: "Todo mundo parece muito feliz.",
        },
        // Sentence 7
        {
          segments: [
            { word: "“What" },
            { word: "a" },
            { word: "wonderful" },
            { word: "life!”" },
            { word: "the" },
            { word: "friend" },
            { word: "says." },
          ],
          translation: "“Que vida maravilhosa!” diz a amiga.",
        },
        // Sentence 8
        {
          segments: [
            { word: "Tina" },
            { word: "smiles" },
            { word: "to" },
            { word: "herself." },
          ],
          translation: "Tina sorri para si mesma.",
        },
        // Sentence 9
        {
          segments: [
            { word: "“Who" },
            { word: "wants" },
            { word: "to" },
            { word: "be" },
            { word: "a" },
            { word: "star?”" },
            { word: "she" },
            { word: "says." },
          ],
          translation: "“Quem quer ser uma estrela?” ela diz.",
        },
        // Sentence 10
        {
          segments: [
            { word: "“I" },
            { word: "don’t.”" },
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
