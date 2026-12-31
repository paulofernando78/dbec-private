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
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-1", [
        // Sentence 1
        {
          segments: [
            { text: "Tina" },
            { text: "Daniels" },
            { text: "is" },
            { text: "thirteen" },
            { text: "years" },
            { text: "old" },
            { text: "and" },
            { text: "she" },
            { text: "is" },
            { text: "a" },
            { text: "star." },
          ],
          translation: "Tina Daniels tem treze anos e é uma estrela.",
        },
        // Sentence 2
        {
          segments: [
            { text: "She" },
            { text: "can" },
            { text: "sing" },
            { text: "and" },
            { text: "dance." },
          ],
          translation: "Ela sabe cantar e dançar.",
        },
        // Sentence 3
        {
          segments: [
            { text: "Everyone" },
            { text: "knows" },
            { text: "her." },
          ],
          translation: "Todo mundo a conhece.",
        },
        // Sentence 4
        {
          segments: [
            { text: "Everyone" },
            { text: "loves" },
            { text: "her." },
          ],
          translation: "Todo mundo a ama.",
        },
        // Sentence 5
        {
          segments: [
            { text: "They" },
            { text: "call" },
            { text: "her" },
            { text: "“Curls”" },
            { text: "because" },
            { text: "she" },
            { text: "has" },
            { text: "beautiful" },
            { text: "curly" },
            { text: "hair." },
          ],
          translation: "Chamam-na de “Cachinhos” porque ela tem lindos cabelos cacheados.",
        },
        // Sentence 6
        {
          segments: [
            { text: "They" },
            { text: "all" },
            { text: "want" },
            { text: "her" },
            { text: "photo." },
          ],
          translation: "Todos querem uma foto dela.",
        },
        // Sentence 7
        {
          segments: [
            { text: "She" },
            { text: "can" },
            { text: "have" },
            { text: "anything" },
            { text: "she" },
            { text: "wants." },
          ],
          translation: "Ela pode ter tudo o que quiser.",
        },
        // Sentence 8
        {
          segments: [
            { text: "But" },
            { text: "is" },
            { text: "she" },
            { text: "happy?" },
          ],
          translation: "Mas será que ela é feliz?",
        },
        // Sentence 9
        {
          segments: [
            { text: "Does" },
            { text: "she" },
            { text: "want" },
            { text: "to" },
            { text: "be" },
            { text: "a" },
            { text: "star?" },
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
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-2", [
        // Sentence 1
        {
          segments: [
            { text: "“Tina," },
            { text: "why" },
            { text: "are" },
            { text: "you" },
            { text: "eating" },
            { text: "chocolates?”" },
            { text: "her" },
            { text: "mother" },
            { text: "asks." },
          ],
          translation: "“Tina, por que você está comendo chocolates?” pergunta a mãe.",
        },
        // Sentence 2
        {
          segments: [
            { text: "“I" },
            { text: "like" },
            { text: "them." },
            { text: "They’re" },
            { text: "nice!”" },
            { text: "Tina" },
            { text: "says." },
          ],
          translation: "“Eu gosto deles. São uma delícia!” diz Tina.",
        },
        // Sentence 3
        {
          segments: [
            { text: "“You’re" },
            { text: "getting" },
            { text: "fat," },
            { text: "and" },
            { text: "a" },
            { text: "fat" },
            { text: "girl" },
            { text: "doesn’t" },
            { text: "get" },
            { text: "lots" },
            { text: "of" },
            { text: "money" },
            { text: "in" },
            { text: "Hollywood,”" },
            { text: "Mrs." },
            { text: "Daniels" },
            { text: "says." },
          ],
          translation: "“Você está engordando, e uma menina gorda não ganha muito dinheiro em Hollywood,” diz a sra. Daniels.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“You" },
            { text: "want" },
            { text: "the" },
            { text: "money—I" },
            { text: "don’t!”" },
            { text: "Tina" },
            { text: "says." },
          ],
          translation: "“Você quer o dinheiro — eu não!” diz Tina.",
        },
        // Sentence 5
        {
          segments: [
            { text: "Tina" },
            { text: "is" },
            { text: "angry" },
            { text: "with" },
            { text: "her" },
            { text: "mother" },
            { text: "and" },
            { text: "Mrs." },
            { text: "Daniels" },
            { text: "is" },
            { text: "angry" },
            { text: "with" },
            { text: "Tina." },
          ],
          translation: "Tina está com raiva da mãe, e a sra. Daniels está com raiva de Tina.",
        },
        // Sentence 6
        {
          segments: [
            { text: "Tina" },
            { text: "leaves" },
            { text: "the" },
            { text: "room" },
            { text: "and" },
            { text: "cries." },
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
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-3", [
        // Sentence 1
        {
          segments: [
            { text: "Tina" },
            { text: "is" },
            { text: "very" },
            { text: "sad." },
          ],
          translation: "Tina está muito triste.",
        },
        // Sentence 2
        {
          segments: [
            { text: "She" },
            { text: "doesn’t" },
            { text: "want" },
            { text: "to" },
            { text: "be" },
            { text: "a" },
            { text: "star." },
          ],
          translation: "Ela não quer ser uma estrela.",
        },
        // Sentence 3
        {
          segments: [
            { text: "She" },
            { text: "wants" },
            { text: "a" },
            { text: "quiet" },
            { text: "life." },
          ],
          translation: "Ela quer uma vida tranquila.",
        },
        // Sentence 4
        {
          segments: [
            { text: "One" },
            { text: "day" },
            { text: "she" },
            { text: "has" },
            { text: "an" },
            { text: "idea." },
          ],
          translation: "Um dia, ela tem uma ideia.",
        },
        // Sentence 5
        {
          segments: [
            { text: "Her" },
            { text: "school" },
            { text: "friend" },
            { text: "Mary" },
            { text: "has" },
            { text: "a" },
            { text: "grandmother," },
            { text: "Mrs." },
            { text: "White." },
          ],
          translation: "Sua amiga de escola, Mary, tem uma avó, a sra. White.",
        },
        // Sentence 6
        {
          segments: [
            { text: "Old" },
            { text: "Mrs." },
            { text: "White" },
            { text: "lives" },
            { text: "in" },
            { text: "the" },
            { text: "country," },
            { text: "in" },
            { text: "Stonechurch." },
          ],
          translation: "A velha sra. White mora no campo, em Stonechurch.",
        },
        // Sentence 7
        {
          segments: [
            { text: "Tina" },
            { text: "has" },
            { text: "a" },
            { text: "photo" },
            { text: "of" },
            { text: "Mary" },
            { text: "in" },
            { text: "front" },
            { text: "of" },
            { text: "Mrs." },
            { text: "White’s" },
            { text: "house." },
          ],
          translation: "Tina tem uma foto de Mary na frente da casa da sra. White.",
        },
        // Sentence 8
        {
          segments: [
            { text: "It" },
            { text: "looks" },
            { text: "very" },
            { text: "pretty—not" },
            { text: "like" },
            { text: "the" },
            { text: "city!" },
          ],
          translation: "Parece muito bonita — nada parecida com a cidade!",
        },
        // Sentence 9
        {
          segments: [
            { text: "Tina" },
            { text: "decides" },
            { text: "to" },
            { text: "go" },
            { text: "there." },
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
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-4", [
        // Sentence 1
        {
          segments: [
            { text: "Tina" },
            { text: "is" },
            { text: "at" },
            { text: "the" },
            { text: "city" },
            { text: "station." },
          ],
          translation: "Tina está na estação da cidade.",
        },
        // Sentence 2
        {
          segments: [
            { text: "She" },
            { text: "is" },
            { text: "wearing" },
            { text: "jeans" },
            { text: "and" },
            { text: "an" },
            { text: "old" },
            { text: "jumper." },
          ],
          translation: "Ela está usando jeans e um suéter velho.",
        },
        // Sentence 3
        {
          segments: [
            { text: "People" },
            { text: "do" },
            { text: "not" },
            { text: "know" },
            { text: "who" },
            { text: "she" },
            { text: "is." },
          ],
          translation: "As pessoas não sabem quem ela é.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“Where" },
            { text: "do" },
            { text: "you" },
            { text: "want" },
            { text: "to" },
            { text: "go," },
            { text: "young" },
            { text: "girl?”" },
            { text: "the" },
            { text: "man" },
            { text: "at" },
            { text: "the" },
            { text: "ticket" },
            { text: "office" },
            { text: "asks" },
            { text: "her." },
          ],
          translation: "“Para onde você quer ir, minha jovem?” pergunta o homem da bilheteria.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“Stonechurch," },
            { text: "please." },
            { text: "When’s" },
            { text: "the" },
            { text: "next" },
            { text: "train?”" },
            { text: "Tina" },
            { text: "asks." },
          ],
          translation: "“Stonechurch, por favor. Quando sai o próximo trem?” pergunta Tina.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“The" },
            { text: "train" },
            { text: "leaves" },
            { text: "at" },
            { text: "two" },
            { text: "o’clock" },
            { text: "from" },
            { text: "platform" },
            { text: "three,”" },
            { text: "the" },
            { text: "man" },
            { text: "says." },
          ],
          translation: "“O trem sai às duas horas da plataforma três,” diz o homem.",
        },
        // Sentence 7
        {
          segments: [
            { text: "Tina" },
            { text: "buys" },
            { text: "her" },
            { text: "ticket." },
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
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-5", [
        // Sentence 1
        {
          segments: [
            { text: "Tina" },
            { text: "arrives" },
            { text: "at" },
            { text: "Stonechurch." },
          ],
          translation: "Tina chega a Stonechurch.",
        },
        // Sentence 2
        {
          segments: [
            { text: "She" },
            { text: "sees" },
            { text: "an" },
            { text: "old" },
            { text: "house" },
            { text: "near" },
            { text: "the" },
            { text: "river." },
          ],
          translation: "Ela vê uma casa antiga perto do rio.",
        },
        // Sentence 3
        {
          segments: [
            { text: "It" },
            { text: "is" },
            { text: "the" },
            { text: "house" },
            { text: "in" },
            { text: "the" },
            { text: "photo!" },
          ],
          translation: "É a casa da foto!",
        },
        // Sentence 4
        {
          segments: [
            { text: "There" },
            { text: "are" },
            { text: "flowers" },
            { text: "and" },
            { text: "trees" },
            { text: "in" },
            { text: "the" },
            { text: "garden." },
          ],
          translation: "Há flores e árvores no jardim.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“Mrs." },
            { text: "White" },
            { text: "must" },
            { text: "live" },
            { text: "here,”" },
            { text: "Tina" },
            { text: "thinks." },
          ],
          translation: "“A sra. White deve morar aqui,” pensa Tina.",
        },
        // Sentence 6
        {
          segments: [
            { text: "She" },
            { text: "goes" },
            { text: "to" },
            { text: "the" },
            { text: "front" },
            { text: "door" },
            { text: "and" },
            { text: "rings" },
            { text: "the" },
            { text: "bell." },
          ],
          translation: "Ela vai até a porta da frente e toca a campainha.",
        },
        // Sentence 7
        {
          segments: [
            { text: "An" },
            { text: "old" },
            { text: "lady" },
            { text: "with" },
            { text: "white" },
            { text: "hair" },
            { text: "and" },
            { text: "a" },
            { text: "kind" },
            { text: "face" },
            { text: "opens" },
            { text: "the" },
            { text: "door." },
          ],
          translation: "Uma senhora de cabelos brancos e rosto bondoso abre a porta.",
        },
        // Sentence 8
        {
          segments: [
            { text: "A" },
            { text: "black" },
            { text: "cat" },
            { text: "comes" },
            { text: "out," },
            { text: "too." },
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
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-6", [
        // Sentence 1
        {
          segments: [
            { text: "“Good" },
            { text: "afternoon." },
            { text: "Who" },
            { text: "are" },
            { text: "you?”" },
            { text: "the" },
            { text: "old" },
            { text: "lady" },
            { text: "asks." },
          ],
          translation: "“Boa tarde. Quem é você?” pergunta a senhora.",
        },
        // Sentence 2
        {
          segments: [
            { text: "“Oh," },
            { text: "hello," },
            { text: "Mrs." },
            { text: "White." },
            { text: "My" },
            { text: "name" },
            { text: "is" },
            { text: "Tina." },
            { text: "I" },
            { text: "am" },
            { text: "a" },
            { text: "school" },
            { text: "friend" },
            { text: "of" },
            { text: "your" },
            { text: "granddaughter," },
            { text: "Mary.”" },
          ],
          translation: "“Ah, olá, sra. White. Meu nome é Tina. Sou uma amiga de escola da sua neta, Mary.”",
        },
        // Sentence 3
        {
          segments: [
            { text: "“Mary’s" },
            { text: "school" },
            { text: "friend—how" },
            { text: "nice" },
            { text: "to" },
            { text: "meet" },
            { text: "you!" },
            { text: "What" },
            { text: "are" },
            { text: "you" },
            { text: "doing" },
            { text: "in" },
            { text: "Stonechurch," },
            { text: "Tina?”" },
            { text: "Mrs." },
            { text: "White" },
            { text: "asks." },
          ],
          translation: "“Amiga de escola de Mary — que bom conhecer você! O que você está fazendo em Stonechurch, Tina?” pergunta a sra. White.",
        },
        // Sentence 4
        {
          segments: [
            { text: "Tina" },
            { text: "says" },
            { text: "she" },
            { text: "hates" },
            { text: "city" },
            { text: "life." },
          ],
          translation: "Tina diz que odeia a vida na cidade.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“Well,”" },
            { text: "says" },
            { text: "Mrs." },
            { text: "White," },
            { text: "“come" },
            { text: "in" },
            { text: "and" },
            { text: "have" },
            { text: "a" },
            { text: "cup" },
            { text: "of" },
            { text: "tea," },
            { text: "my" },
            { text: "dear.”" },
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
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-7", [
        // Sentence 1
        {
          segments: [
            { text: "Tina" },
            { text: "and" },
            { text: "Mrs." },
            { text: "White" },
            { text: "drink" },
            { text: "tea" },
            { text: "and" },
            { text: "talk." },
          ],
          translation: "Tina e a sra. White tomam chá e conversam.",
        },
        // Sentence 2
        {
          segments: [
            { text: "Mrs." },
            { text: "White" },
            { text: "doesn’t" },
            { text: "know" },
            { text: "Tina" },
            { text: "is" },
            { text: "a" },
            { text: "star." },
          ],
          translation: "A sra. White não sabe que Tina é uma estrela.",
        },
        // Sentence 3
        {
          segments: [
            { text: "She" },
            { text: "does" },
            { text: "not" },
            { text: "have" },
            { text: "a" },
            { text: "television" },
            { text: "or" },
            { text: "a" },
            { text: "radio." },
          ],
          translation: "Ela não tem televisão nem rádio.",
        },
        // Sentence 4
        {
          segments: [
            { text: "Tina" },
            { text: "is" },
            { text: "very" },
            { text: "happy!" },
          ],
          translation: "Tina está muito feliz!",
        },
        // Sentence 5
        {
          segments: [
            { text: "Mrs." },
            { text: "White" },
            { text: "says," },
            { text: "“Tina," },
            { text: "you" },
            { text: "can" },
            { text: "stay" },
            { text: "with" },
            { text: "me" },
            { text: "for" },
            { text: "a" },
            { text: "week," },
            { text: "but" },
            { text: "first" },
            { text: "you" },
            { text: "have" },
            { text: "to" },
            { text: "telephone" },
            { text: "your" },
            { text: "mother.”" },
          ],
          translation: "A sra. White diz: “Tina, você pode ficar comigo por uma semana, mas primeiro precisa ligar para sua mãe.”",
        },
        // Sentence 6
        {
          segments: [
            { text: "Tina" },
            { text: "is" },
            { text: "angry" },
            { text: "with" },
            { text: "her" },
            { text: "mother" },
            { text: "and" },
            { text: "doesn’t" },
            { text: "telephone" },
            { text: "her." },
          ],
          translation: "Tina está com raiva da mãe e não liga para ela.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“Mother" },
            { text: "says" },
            { text: "yes!”" },
            { text: "she" },
            { text: "says" },
            { text: "to" },
            { text: "Mrs." },
            { text: "White" },
            { text: "later." },
          ],
          translation: "“Mamãe disse que sim!” ela diz à sra. White mais tarde.",
        },
        // Sentence 8
        {
          segments: [
            { text: "Her" },
            { text: "face" },
            { text: "is" },
            { text: "a" },
            { text: "little" },
            { text: "red." },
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
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-8", [
        // Sentence 1
        {
          segments: [
            { text: "Two" },
            { text: "days" },
            { text: "later," },
            { text: "Mrs." },
            { text: "White" },
            { text: "is" },
            { text: "taking" },
            { text: "Tina" },
            { text: "for" },
            { text: "a" },
            { text: "walk." },
          ],
          translation: "Dois dias depois, a sra. White está levando Tina para passear.",
        },
        // Sentence 2
        {
          segments: [
            { text: "“Look" },
            { text: "at" },
            { text: "the" },
            { text: "lambs!”" },
            { text: "Mrs." },
            { text: "White" },
            { text: "says." },
          ],
          translation: "“Olhe os cordeirinhos!” diz a sra. White.",
        },
        // Sentence 3
        {
          segments: [
            { text: "“Yes," },
            { text: "I" },
            { text: "love" },
            { text: "them." },
            { text: "I" },
            { text: "want" },
            { text: "to" },
            { text: "be" },
            { text: "a" },
            { text: "lamb." },
            { text: "They" },
            { text: "can" },
            { text: "jump" },
            { text: "and" },
            { text: "run" },
            { text: "and" },
            { text: "be" },
            { text: "happy.”" },
          ],
          translation: "“Sim, eu os amo. Quero ser um cordeirinho. Eles podem pular, correr e ser felizes.”",
        },
        // Sentence 4
        {
          segments: [
            { text: "“You" },
            { text: "can" },
            { text: "run" },
            { text: "and" },
            { text: "jump" },
            { text: "and" },
            { text: "be" },
            { text: "happy" },
            { text: "too," },
            { text: "Tina.”" },
          ],
          translation: "“Você também pode correr, pular e ser feliz, Tina.”",
        },
        // Sentence 5
        {
          segments: [
            { text: "“No," },
            { text: "I" },
            { text: "can’t." },
            { text: "I—”" },
            { text: "“Tina," },
            { text: "you’re" },
            { text: "young." },
            { text: "Run!”" },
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
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-9", [
        // Sentence 1
        {
          segments: [
            { text: "Tina" },
            { text: "is" },
            { text: "living" },
            { text: "a" },
            { text: "very" },
            { text: "different" },
            { text: "life" },
            { text: "in" },
            { text: "the" },
            { text: "country." },
          ],
          translation: "Tina está vivendo uma vida muito diferente no campo.",
        },
        // Sentence 2
        {
          segments: [
            { text: "She" },
            { text: "sees" },
            { text: "new" },
            { text: "things" },
            { text: "all" },
            { text: "the" },
            { text: "time." },
          ],
          translation: "Ela vê coisas novas o tempo todo.",
        },
        // Sentence 3
        {
          segments: [
            { text: "Now" },
            { text: "it" },
            { text: "is" },
            { text: "night," },
            { text: "and" },
            { text: "Tina" },
            { text: "and" },
            { text: "Mrs." },
            { text: "White" },
            { text: "are" },
            { text: "waiting." },
          ],
          translation: "Agora é noite, e Tina e a sra. White estão esperando.",
        },
        // Sentence 4
        {
          segments: [
            { text: "It" },
            { text: "is" },
            { text: "very" },
            { text: "quiet." },
          ],
          translation: "Está tudo muito silencioso.",
        },
        // Sentence 5
        {
          segments: [
            { text: "Every" },
            { text: "night" },
            { text: "some" },
            { text: "hedgehogs" },
            { text: "come" },
            { text: "to" },
            { text: "the" },
            { text: "garden." },
          ],
          translation: "Todas as noites, alguns ouriços vêm ao jardim.",
        },
        // Sentence 6
        {
          segments: [
            { text: "Mrs." },
            { text: "White" },
            { text: "puts" },
            { text: "out" },
            { text: "food" },
            { text: "for" },
            { text: "them." },
          ],
          translation: "A sra. White coloca comida para eles.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“I" },
            { text: "love" },
            { text: "their" },
            { text: "long" },
            { text: "brown" },
            { text: "noses,”" },
            { text: "Mrs." },
            { text: "White" },
            { text: "says." },
          ],
          translation: "“Eu amo o nariz comprido e marrom deles,” diz a sra. White.",
        },
        // Sentence 8
        {
          segments: [
            { text: "“So" },
            { text: "do" },
            { text: "I,”" },
            { text: "says" },
            { text: "Tina." },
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
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-10", [
        // Sentence 1
        {
          segments: [
            { text: "“Oh," },
            { text: "look!”" },
            { text: "says" },
            { text: "Tina." },
          ],
          translation: "“Ah, olhe!” diz Tina.",
        },
        // Sentence 2
        {
          segments: [
            { text: "A" },
            { text: "big" },
            { text: "brown" },
            { text: "fox" },
            { text: "is" },
            { text: "running" },
            { text: "across" },
            { text: "the" },
            { text: "garden." },
          ],
          translation: "Uma raposa grande e marrom está correndo pelo jardim.",
        },
        // Sentence 3
        {
          segments: [
            { text: "At" },
            { text: "first," },
            { text: "Tina" },
            { text: "is" },
            { text: "very" },
            { text: "happy" },
            { text: "to" },
            { text: "see" },
            { text: "the" },
            { text: "fox." },
          ],
          translation: "A princípio, Tina fica muito feliz em ver a raposa.",
        },
        // Sentence 4
        {
          segments: [
            { text: "There" },
            { text: "aren’t" },
            { text: "any" },
            { text: "foxes" },
            { text: "in" },
            { text: "the" },
            { text: "gardens" },
            { text: "in" },
            { text: "the" },
            { text: "city!" },
          ],
          translation: "Não há raposas nos jardins da cidade!",
        },
        // Sentence 5
        {
          segments: [
            { text: "Then" },
            { text: "she" },
            { text: "sees" },
            { text: "the" },
            { text: "fox" },
            { text: "has" },
            { text: "something" },
            { text: "in" },
            { text: "its" },
            { text: "mouth." },
          ],
          translation: "Então ela vê que a raposa está com algo na boca.",
        },
        // Sentence 6
        {
          segments: [
            { text: "The" },
            { text: "“something”" },
            { text: "is" },
            { text: "Mrs." },
            { text: "White’s" },
            { text: "chicken!" },
          ],
          translation: "Esse “algo” é a galinha da sra. White!",
        },
        // Sentence 7
        {
          segments: [
            { text: "Mrs." },
            { text: "White" },
            { text: "is" },
            { text: "very" },
            { text: "angry" },
            { text: "and" },
            { text: "wants" },
            { text: "to" },
            { text: "kill" },
            { text: "the" },
            { text: "fox!" },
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
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-11", [
        // Sentence 1
        {
          segments: [
            { text: "Mrs." },
            { text: "White" },
            { text: "and" },
            { text: "Tina" },
            { text: "look" },
            { text: "at" },
            { text: "the" },
            { text: "fox’s" },
            { text: "work." },
          ],
          translation: "A sra. White e Tina olham para o estrago que a raposa fez.",
        },
        // Sentence 2
        {
          segments: [
            { text: "The" },
            { text: "chickens" },
            { text: "are" },
            { text: "making" },
            { text: "a" },
            { text: "terrible" },
            { text: "noise." },
          ],
          translation: "As galinhas estão fazendo um barulho terrível.",
        },
        // Sentence 3
        {
          segments: [
            { text: "“We" },
            { text: "can’t" },
            { text: "have" },
            { text: "eggs" },
            { text: "for" },
            { text: "breakfast" },
            { text: "this" },
            { text: "morning," },
            { text: "Tina,”" },
            { text: "says" },
            { text: "Mrs." },
            { text: "White." },
          ],
          translation: "“Não vamos poder comer ovos no café da manhã hoje, Tina,” diz a sra. White.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“Why" },
            { text: "not?”" },
            { text: "asks" },
            { text: "Tina." },
          ],
          translation: "“Por que não?” pergunta Tina.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“The" },
            { text: "chickens" },
            { text: "aren’t" },
            { text: "very" },
            { text: "happy." },
            { text: "When" },
            { text: "they" },
            { text: "aren’t" },
            { text: "happy," },
            { text: "they" },
            { text: "can’t" },
            { text: "give" },
            { text: "us" },
            { text: "eggs,”" },
            { text: "Mrs." },
            { text: "White" },
            { text: "explains." },
          ],
          translation: "“As galinhas não estão muito felizes. Quando não estão felizes, não conseguem nos dar ovos,” explica a sra. White.",
        },
        // Sentence 6
        {
          segments: [
            { text: "For" },
            { text: "breakfast," },
            { text: "Tina" },
            { text: "has" },
            { text: "toast" },
            { text: "and" },
            { text: "fresh" },
            { text: "orange" },
            { text: "juice." },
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
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-12", [
        // Sentence 1
        {
          segments: [
            { text: "Three" },
            { text: "days" },
            { text: "later" },
            { text: "Tina" },
            { text: "is" },
            { text: "with" },
            { text: "Bella," },
            { text: "the" },
            { text: "horse." },
          ],
          translation: "Três dias depois, Tina está com Bella, a égua.",
        },
        // Sentence 2
        {
          segments: [
            { text: "She" },
            { text: "loves" },
            { text: "Bella" },
            { text: "and" },
            { text: "gives" },
            { text: "her" },
            { text: "some" },
            { text: "sugar." },
          ],
          translation: "Ela ama Bella e lhe dá um pouco de açúcar.",
        },
        // Sentence 3
        {
          segments: [
            { text: "Today" },
            { text: "the" },
            { text: "postman" },
            { text: "has" },
            { text: "a" },
            { text: "letter" },
            { text: "for" },
            { text: "Mrs." },
            { text: "White." },
          ],
          translation: "Hoje o carteiro tem uma carta para a sra. White.",
        },
        // Sentence 4
        {
          segments: [
            { text: "When" },
            { text: "he" },
            { text: "sees" },
            { text: "Tina," },
            { text: "he" },
            { text: "says," },
            { text: "“I" },
            { text: "don’t" },
            { text: "believe" },
            { text: "it—it’s" },
            { text: "Curls!”" },
          ],
          translation: "Quando ele vê Tina, diz: “Não acredito — é a Cachinhos!”",
        },
        // Sentence 5
        {
          segments: [
            { text: "Then" },
            { text: "he" },
            { text: "says" },
            { text: "to" },
            { text: "her," },
            { text: "“Everyone’s" },
            { text: "looking" },
            { text: "for" },
            { text: "you." },
            { text: "You’re" },
            { text: "in" },
            { text: "all" },
            { text: "the" },
            { text: "newspapers!”" },
          ],
          translation: "Depois diz a ela: “Todo mundo está procurando você. Você está em todos os jornais!”",
        },
        // Sentence 6
        {
          segments: [
            { text: "He" },
            { text: "runs" },
            { text: "to" },
            { text: "his" },
            { text: "red" },
            { text: "van" },
            { text: "to" },
            { text: "find" },
            { text: "his" },
            { text: "newspaper." },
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
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-13", [
        // Sentence 1
        {
          segments: [
            { text: "Mrs." },
            { text: "White" },
            { text: "reads" },
            { text: "the" },
            { text: "postman’s" },
            { text: "newspaper." },
          ],
          translation: "A sra. White lê o jornal do carteiro.",
        },
        // Sentence 2
        {
          segments: [
            { text: "“Tina,”" },
            { text: "says" },
            { text: "Mrs." },
            { text: "White," },
            { text: "“you’re" },
            { text: "the" },
            { text: "‘Lost" },
            { text: "TV" },
            { text: "Star’," },
            { text: "aren’t" },
            { text: "you?" },
            { text: "I" },
            { text: "don’t" },
            { text: "understand..." },
            { text: "Your" },
            { text: "mother...”" },
          ],
          translation: "“Tina,” diz a sra. White, “você é a ‘Estrela de TV Desaparecida’, não é? Não entendo... Sua mãe...”",
        },
        // Sentence 3
        {
          segments: [
            { text: "“Yes," },
            { text: "I’m" },
            { text: "Curls," },
            { text: "but" },
            { text: "please" },
            { text: "don’t" },
            { text: "send" },
            { text: "me" },
            { text: "home." },
            { text: "I’m" },
            { text: "happy" },
            { text: "here" },
            { text: "with" },
            { text: "you.”" },
          ],
          translation: "“Sim, sou a Cachinhos, mas por favor não me mande para casa. Sou feliz aqui com a senhora.”",
        },
        // Sentence 4
        {
          segments: [
            { text: "“I’m" },
            { text: "coming" },
            { text: "with" },
            { text: "you" },
            { text: "to" },
            { text: "see" },
            { text: "your" },
            { text: "mother." },
            { text: "I’ve" },
            { text: "got" },
            { text: "a" },
            { text: "good" },
            { text: "idea,”" },
            { text: "Mrs." },
            { text: "White" },
            { text: "says." },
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
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-14", [
        // Sentence 1
        {
          segments: [
            { text: "Tina’s" },
            { text: "mother" },
            { text: "is" },
            { text: "very" },
            { text: "happy" },
            { text: "to" },
            { text: "see" },
            { text: "Tina" },
            { text: "again." },
          ],
          translation: "A mãe de Tina fica muito feliz em ver Tina de novo.",
        },
        // Sentence 2
        {
          segments: [
            { text: "Mrs." },
            { text: "White" },
            { text: "explains" },
            { text: "her" },
            { text: "idea:" },
            { text: "Tina" },
            { text: "can" },
            { text: "go" },
            { text: "to" },
            { text: "her" },
            { text: "friend’s" },
            { text: "school" },
            { text: "on" },
            { text: "the" },
            { text: "island" },
            { text: "of" },
            { text: "Guernsey," },
            { text: "between" },
            { text: "England" },
            { text: "and" },
            { text: "France." },
          ],
          translation: "A sra. White explica sua ideia: Tina pode ir para a escola de sua amiga, na ilha de Guernsey, entre a Inglaterra e a França.",
        },
        // Sentence 3
        {
          segments: [
            { text: "Tina" },
            { text: "can" },
            { text: "have" },
            { text: "friends" },
            { text: "there" },
            { text: "who" },
            { text: "do" },
            { text: "not" },
            { text: "know" },
            { text: "she" },
            { text: "is" },
            { text: "Curls." },
          ],
          translation: "Tina pode ter amigos lá que não sabem que ela é a Cachinhos.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“What?" },
            { text: "I" },
            { text: "want" },
            { text: "Tina" },
            { text: "to" },
            { text: "be" },
            { text: "a" },
            { text: "star!”" },
            { text: "Mrs." },
            { text: "Daniels" },
            { text: "says." },
          ],
          translation: "“O quê? Eu quero que Tina seja uma estrela!” diz a sra. Daniels.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“She" },
            { text: "wants" },
            { text: "to" },
            { text: "be" },
            { text: "happy,”" },
            { text: "Mrs." },
            { text: "White" },
            { text: "says" },
            { text: "quietly." },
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
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-15", [
        // Sentence 1
        {
          segments: [
            { text: "Tina" },
            { text: "is" },
            { text: "at" },
            { text: "school" },
            { text: "in" },
            { text: "Guernsey." },
          ],
          translation: "Tina está na escola em Guernsey.",
        },
        // Sentence 2
        {
          segments: [
            { text: "She" },
            { text: "has" },
            { text: "new" },
            { text: "friends" },
            { text: "and" },
            { text: "new" },
            { text: "interests." },
          ],
          translation: "Ela tem novos amigos e novos interesses.",
        },
        // Sentence 3
        {
          segments: [
            { text: "One" },
            { text: "day," },
            { text: "Tina’s" },
            { text: "friend" },
            { text: "is" },
            { text: "reading" },
            { text: "a" },
            { text: "magazine." },
          ],
          translation: "Um dia, a amiga de Tina está lendo uma revista.",
        },
        // Sentence 4
        {
          segments: [
            { text: "It’s" },
            { text: "about" },
            { text: "film" },
            { text: "and" },
            { text: "television" },
            { text: "stars." },
          ],
          translation: "É sobre estrelas de cinema e televisão.",
        },
        // Sentence 5
        {
          segments: [
            { text: "There" },
            { text: "are" },
            { text: "lots" },
            { text: "of" },
            { text: "beautiful" },
            { text: "photos" },
            { text: "of" },
            { text: "beautiful" },
            { text: "people." },
          ],
          translation: "Há muitas fotos lindas de gente bonita.",
        },
        // Sentence 6
        {
          segments: [
            { text: "Everyone" },
            { text: "looks" },
            { text: "very" },
            { text: "happy." },
          ],
          translation: "Todo mundo parece muito feliz.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“What" },
            { text: "a" },
            { text: "wonderful" },
            { text: "life!”" },
            { text: "the" },
            { text: "friend" },
            { text: "says." },
          ],
          translation: "“Que vida maravilhosa!” diz a amiga.",
        },
        // Sentence 8
        {
          segments: [
            { text: "Tina" },
            { text: "smiles" },
            { text: "to" },
            { text: "herself." },
          ],
          translation: "Tina sorri para si mesma.",
        },
        // Sentence 9
        {
          segments: [
            { text: "“Who" },
            { text: "wants" },
            { text: "to" },
            { text: "be" },
            { text: "a" },
            { text: "star?”" },
            { text: "she" },
            { text: "says." },
          ],
          translation: "“Quem quer ser uma estrela?” ela diz.",
        },
        // Sentence 10
        {
          segments: [
            { text: "“I" },
            { text: "don’t.”" },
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
