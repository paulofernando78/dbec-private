import { createSentenceTracks } from "../sentence-tracks";
import type { AudiobookSection } from "./a-new-zealand-adventure";

const imageBase =
  "/media/images/skills/listening/audiobooks/starter/the-big-bag-mistake";
const localBase =
  "local-media/images/skills/listening/audiobooks/starter/the-big-bag-mistake";

const audioBase =
  "/media/audio/skills/listening/audiobooks/starter/the-big-bag-mistake";
const sentenceTracks = createSentenceTracks(audioBase);

export const theBigBagMistake = {
  slug: "the-big-bag-mistake",
  title: "The Big Bag Mistake",
  audio: "",
  sections: [
    {
      id: "summary",
      title: "Summary",
      // LISTEN
      localMedia: `${localBase}/cover.avif`,
      r2: `${imageBase}/cover.avif`,
      imageAlt: "Cover of The Big Bag Mistake.",
      mediaPosition: "left",
      prose: "Ricardo and Gisela are going home to Rio. Gisela likes reading and quiet people. Ricardo likes noise ... and he likes Gisela. In Rio, a thief takes Gisela’s bag. What can Ricardo do?",
    },
    {
      id: "page-1",
      title: "Page 1",
      // LISTEN
      localMedia: `${localBase}/page-1.avif`,
      r2: `${imageBase}/page-1.avif`,
      imageAlt: "Gisela packing her clothes and manuscript into a travel bag.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-1", [
        // Sentence 1
        {
          segments: [
            { text: "Gisela" },
            { text: "is" },
            { text: "going" },
            { text: "home" },
            { text: "to" },
            { text: "Rio" },
            { text: "de" },
            { text: "Janeiro" },
            { text: "after" },
            { text: "a" },
            { text: "month’s" },
            { text: "vacation" },
            { text: "in" },
            { text: "London." },
          ],
          translation: "Gisela está voltando para casa, no Rio de Janeiro, depois de um mês de férias em Londres.",
        },
        // Sentence 2
        {
          segments: [
            { text: "She" },
            { text: "lives" },
            { text: "in" },
            { text: "an" },
            { text: "apartment" },
            { text: "in" },
            { text: "Rio" },
            { text: "with" },
            { text: "two" },
            { text: "friends." },
          ],
          translation: "Ela mora em um apartamento no Rio com duas amigas.",
        },
        // Sentence 3
        {
          newParagraph: true,
          segments: [
            { text: "Her" },
            { text: "airplane" },
            { text: "leaves" },
            { text: "at" },
            { text: "five" },
            { text: "o’clock." },
          ],
          translation: "O avião dela sai às cinco horas.",
        },
        // Sentence 4
        {
          segments: [
            { text: "It" },
            { text: "is" },
            { text: "one" },
            { text: "o’clock" },
            { text: "now." },
          ],
          translation: "Agora é uma hora.",
        },
        // Sentence 5
        {
          segments: [
            { text: "Gisela" },
            { text: "puts" },
            { text: "her" },
            { text: "clothes" },
            { text: "and" },
            { text: "a" },
            { text: "manuscript" },
            { text: "into" },
            { text: "a" },
            { text: "travel" },
            { text: "bag." },
          ],
          translation: "Gisela coloca as roupas e um manuscrito em uma bolsa de viagem.",
        },
        // Sentence 6
        {
          segments: [
            { text: "This" },
            { text: "manuscript" },
            { text: "is" },
            { text: "very" },
            { text: "important" },
            { text: "to" },
            { text: "her." },
          ],
          translation: "Esse manuscrito é muito importante para ela.",
        },
        // Sentence 7
        {
          segments: [
            { text: "She" },
            { text: "is" },
            { text: "writing" },
            { text: "her" },
            { text: "first" },
            { text: "book." },
          ],
          translation: "Ela está escrevendo o primeiro livro.",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "Where is Gisela going?",
          options: [
            {
              option: "She is going home to Rio de Janeiro.",
              isCorrect: true,
            },
            { option: "She is going on vacation to London." },
            { option: "She is going to visit New York." },
          ],
        },
        {
          question: "What does Gisela put into her travel bag?",
          options: [
            {
              option: "She puts clothes and a manuscript into her bag.",
              isCorrect: true,
            },
            { option: "She puts shoes and a dictionary into her bag." },
            { option: "She puts food and a camera into her bag." },
          ],
        },
        {
          question: "Why is the manuscript important to her?",
          options: [
            {
              option: "She is writing her first book.",
              isCorrect: true,
            },
            { option: "It is a gift from her friends." },
            { option: "She needs it for her university classes." },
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
      imageAlt: "Ricardo greeting Gisela on the airplane.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-2", [
        // Sentence 1
        {
          segments: [
            { text: "Ricardo" },
            { text: "is" },
            { text: "a" },
            { text: "student." },
          ],
          translation: "Ricardo é estudante.",
        },
        // Sentence 2
        {
          segments: [
            { text: "He" },
            { text: "lives" },
            { text: "in" },
            { text: "Rio" },
            { text: "de" },
            { text: "Janeiro." },
          ],
          translation: "Ele mora no Rio de Janeiro.",
        },
        // Sentence 3
        {
          segments: [
            { text: "After" },
            { text: "two" },
            { text: "months" },
            { text: "in" },
            { text: "England," },
            { text: "he" },
            { text: "is" },
            { text: "going" },
            { text: "home." },
          ],
          translation: "Depois de dois meses na Inglaterra, ele está voltando para casa.",
        },
        // Sentence 4
        {
          newParagraph: true,
          segments: [
            { text: "He" },
            { text: "finds" },
            { text: "his" },
            { text: "seat" },
            { text: "on" },
            { text: "the" },
            { text: "airplane." },
          ],
          translation: "Ele encontra o lugar dele no avião.",
        },
        // Sentence 5
        {
          segments: [
            { text: "A" },
            { text: "pretty" },
            { text: "girl" },
            { text: "is" },
            { text: "sitting" },
            { text: "in" },
            { text: "the" },
            { text: "seat" },
            { text: "near" },
            { text: "him." },
          ],
          translation: "Uma garota bonita está sentada no lugar ao lado dele.",
        },
        // Sentence 6
        {
          newParagraph: true,
          segments: [
            { text: "“Hi!”" },
            { text: "Ricardo" },
            { text: "says" },
            { text: "to" },
            { text: "the" },
            { text: "girl." },
          ],
          translation: "“Oi!” Ricardo diz para a garota.",
        },
        // Sentence 7
        {
          segments: [
            { text: "He" },
            { text: "smiles" },
            { text: "at" },
            { text: "her." },
          ],
          translation: "Ele sorri para ela.",
        },
        // Sentence 8
        {
          newParagraph: true,
          segments: [
            { text: "Gisela" },
            { text: "looks" },
            { text: "up," },
            { text: "but" },
            { text: "she" },
            { text: "doesn’t" },
            { text: "smile." },
          ],
          translation: "Gisela levanta os olhos, mas não sorri.",
        },
        // Sentence 9
        {
          newParagraph: true,
          segments: [
            { text: "“Hello,”" },
            { text: "she" },
            { text: "says," },
            { text: "and" },
            { text: "she" },
            { text: "looks" },
            { text: "down" },
            { text: "at" },
            { text: "her" },
            { text: "book" },
            { text: "again." },
          ],
          translation: "“Olá”, ela diz, e volta a olhar para o livro.",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "Who is Ricardo?",
          options: [
            {
              option: "He is a student going home to Rio de Janeiro.",
              isCorrect: true,
            },
            { option: "He is an English teacher living in London." },
            { option: "He is a tourist visiting England for the first time." },
          ],
        },
        {
          question: "Where is Gisela sitting on the airplane?",
          options: [
            {
              option: "She is sitting in the seat near Ricardo.",
              isCorrect: true,
            },
            { option: "She is sitting next to the pilot." },
            { option: "She is sitting at the front of the airplane." },
          ],
        },
        {
          question: "What does Gisela do when Ricardo says hello?",
          options: [
            {
              option: "She says hello and looks down at her book again.",
              isCorrect: true,
            },
            { option: "She smiles and talks to him." },
            { option: "She leaves her seat immediately." },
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
      imageAlt: "Ricardo’s bag falling on Gisela on the airplane.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-3", [
        // Sentence 1
        {
          segments: [
            { text: "Suddenly," },
            { text: "Ricardo’s" },
            { text: "bag" },
            { text: "falls" },
            { text: "on" },
            { text: "the" },
            { text: "girl." },
          ],
          translation: "De repente, a bolsa de Ricardo cai em cima da garota.",
        },
        // Sentence 2
        {
          segments: [
            { text: "It" },
            { text: "knocks" },
            { text: "the" },
            { text: "book" },
            { text: "from" },
            { text: "her" },
            { text: "hands." },
          ],
          translation: "A bolsa tira o livro das mãos dela.",
        },
        // Sentence 3
        {
          newParagraph: true,
          segments: [
            { text: "“Oh!”" },
            { text: "Gisela" },
            { text: "says." },
          ],
          translation: "“Ah!” Gisela diz.",
        },
        // Sentence 4
        {
          newParagraph: true,
          segments: [
            { text: "“Sorry!”" },
            { text: "Ricardo" },
            { text: "says." },
          ],
          translation: "“Desculpa!” Ricardo diz.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“I’m" },
            { text: "sorry!”" },
          ],
          translation: "“Desculpe!”",
        },
        // Sentence 6
        {
          segments: [
            { text: "He" },
            { text: "quickly" },
            { text: "gets" },
            { text: "her" },
            { text: "book" },
            { text: "from" },
            { text: "the" },
            { text: "floor" },
            { text: "and" },
            { text: "looks" },
            { text: "at" },
            { text: "it." },
          ],
          translation: "Ele rapidamente pega o livro dela no chão e olha para ele.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“Interesting,”" },
            { text: "he" },
            { text: "says." },
          ],
          translation: "“Interessante”, ele diz.",
        },
        // Sentence 8
        {
          segments: [
            { text: "“Here" },
            { text: "you" },
            { text: "are.”" },
          ],
          translation: "“Aqui está.”",
        },
        // Sentence 9
        {
          newParagraph: true,
          segments: [
            { text: "“Thank" },
            { text: "you,”" },
            { text: "she" },
            { text: "says." },
          ],
          translation: "“Obrigada”, ela diz.",
        },
        // Sentence 10
        {
          segments: [
            { text: "She" },
            { text: "is" },
            { text: "annoyed." },
          ],
          translation: "Ela está irritada.",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "What falls on Gisela?",
          options: [
            {
              option: "Ricardo’s bag falls on her.",
              isCorrect: true,
            },
            { option: "A cup of coffee falls on her." },
            { option: "An airplane pillow falls on her." },
          ],
        },
        {
          question: "What does Ricardo do after the bag falls?",
          options: [
            {
              option: "He quickly gets her book from the floor and says sorry.",
              isCorrect: true,
            },
            { option: "He puts the bag into an overhead compartment." },
            { option: "He calls the flight attendant for help." },
          ],
        },
        {
          question: "How does Gisela feel?",
          options: [
            {
              option: "She is annoyed.",
              isCorrect: true,
            },
            { option: "She is happy." },
            { option: "She is excited." },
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
      imageAlt: "Ricardo asking Gisela for her name on the airplane.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-4", [
        // Sentence 1
        {
          segments: [
            { text: "“My" },
            { text: "name’s" },
            { text: "Ricardo,”" },
            { text: "Ricardo" },
            { text: "says." },
          ],
          translation: "“Meu nome é Ricardo”, Ricardo diz.",
        },
        // Sentence 2
        {
          newParagraph: true,
          segments: [
            { text: "Gisela" },
            { text: "looks" },
            { text: "up" },
            { text: "at" },
            { text: "him." },
          ],
          translation: "Gisela levanta os olhos para ele.",
        },
        // Sentence 3
        {
          newParagraph: true,
          segments: [
            { text: "“Is" },
            { text: "it?”" },
            { text: "she" },
            { text: "says." },
          ],
          translation: "“Ah, é?” ela diz.",
        },
        // Sentence 4
        {
          segments: [
            { text: "Then" },
            { text: "she" },
            { text: "looks" },
            { text: "at" },
            { text: "her" },
            { text: "book" },
            { text: "again." },
          ],
          translation: "Depois ela volta a olhar para o livro.",
        },
        // Sentence 5
        {
          newParagraph: true,
          segments: [
            { text: "“What’s" },
            { text: "your" },
            { text: "name?”" },
            { text: "he" },
            { text: "asks." },
          ],
          translation: "“Qual é o seu nome?” ele pergunta.",
        },
        // Sentence 6
        {
          newParagraph: true,
          segments: [
            { text: "Gisela" },
            { text: "doesn’t" },
            { text: "look" },
            { text: "up" },
            { text: "from" },
            { text: "her" },
            { text: "book" },
            { text: "this" },
            { text: "time." },
          ],
          translation: "Desta vez, Gisela não levanta os olhos do livro.",
        },
        // Sentence 7
        {
          newParagraph: true,
          segments: [
            { text: "“Gisela,”" },
            { text: "she" },
            { text: "says." },
          ],
          translation: "“Gisela”, ela diz.",
        },
        // Sentence 8
        {
          newParagraph: true,
          segments: [
            { text: "“That’s" },
            { text: "a" },
            { text: "pretty" },
            { text: "name,”" },
            { text: "Ricardo" },
            { text: "says." },
          ],
          translation: "“Que nome bonito”, Ricardo diz.",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "What is the girl’s name?",
          options: [
            {
              option: "Her name is Gisela.",
              isCorrect: true,
            },
            { option: "Her name is Jessica." },
            { option: "Her name is Sarah." },
          ],
        },
        {
          question: "Does Gisela look up when Ricardo asks her name?",
          options: [
            {
              option: "No, she does not look up from her book.",
              isCorrect: true,
            },
            { option: "Yes, she looks up and smiles at him." },
            { option: "Yes, she closes her book and talks to him." },
          ],
        },
        {
          question: "What does Ricardo think of her name?",
          options: [
            {
              option: "He thinks it is a pretty name.",
              isCorrect: true,
            },
            { option: "He thinks it is a strange name." },
            { option: "He thinks it is difficult to pronounce." },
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
      imageAlt: "Ricardo talking about London while Gisela sighs.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-5", [
        // Sentence 1
        {
          segments: [
            { text: "Ricardo" },
            { text: "is" },
            { text: "talking" },
            { text: "about" },
            { text: "his" },
            { text: "time" },
            { text: "in" },
            { text: "England." },
          ],
          translation: "Ricardo está falando sobre o tempo que passou na Inglaterra.",
        },
        // Sentence 2
        {
          newParagraph: true,
          segments: [
            { text: "“I" },
            { text: "like" },
            { text: "London,”" },
            { text: "he" },
            { text: "says." },
          ],
          translation: "“Eu gosto de Londres”, ele diz.",
        },
        // Sentence 3
        {
          segments: [
            { text: "“I" },
            { text: "like" },
            { text: "the" },
            { text: "noise," },
            { text: "the" },
            { text: "lights," },
            { text: "the" },
            { text: "people," },
            { text: "the" },
            { text: "red" },
            { text: "buses.”" },
          ],
          translation: "“Gosto do barulho, das luzes, das pessoas, dos ônibus vermelhos.”",
        },
        // Sentence 4
        {
          segments: [
            { text: "“Do" },
            { text: "you" },
            { text: "like" },
            { text: "London," },
            { text: "Gisela?”" },
          ],
          translation: "“Você gosta de Londres, Gisela?”",
        },
        // Sentence 5
        {
          segments: [
            { text: "“Do" },
            { text: "you" },
            { text: "like" },
            { text: "England?”" },
          ],
          translation: "“Você gosta da Inglaterra?”",
        },
        // Sentence 6
        {
          newParagraph: true,
          segments: [
            { text: "Gisela" },
            { text: "puts" },
            { text: "down" },
            { text: "her" },
            { text: "book" },
            { text: "and" },
            { text: "sighs." },
          ],
          translation: "Gisela coloca o livro de lado e suspira.",
        },
        // Sentence 7
        {
          newParagraph: true,
          segments: [
            { text: "“Yes,”" },
            { text: "she" },
            { text: "says." },
          ],
          translation: "“Sim”, ela diz.",
        },
        // Sentence 8
        {
          segments: [
            { text: "“I" },
            { text: "like" },
            { text: "London.”" },
          ],
          translation: "“Eu gosto de Londres.”",
        },
        // Sentence 9
        {
          segments: [
            { text: "“I" },
            { text: "like" },
            { text: "England.”" },
          ],
          translation: "“Eu gosto da Inglaterra.”",
        },
        // Sentence 10
        {
          segments: [
            { text: "“And" },
            { text: "I" },
            { text: "like" },
            { text: "quiet" },
            { text: "people!”" },
          ],
          translation: "“E eu gosto de gente quieta!”",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "What does Ricardo like about London?",
          options: [
            {
              option: "He likes the noise, the lights, the people, and the red buses.",
              isCorrect: true,
            },
            { option: "He likes the museums, the food, and the quiet streets." },
            { option: "He likes the rainy weather and the cold parks." },
          ],
        },
        {
          question: "What kind of people does Gisela like?",
          options: [
            {
              option: "She likes quiet people.",
              isCorrect: true,
            },
            { option: "She likes loud people." },
            { option: "She likes famous people." },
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
      imageAlt: "Ricardo sleeping with his head on Gisela’s shoulder.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-6", [
        // Sentence 1
        {
          segments: [
            { text: "Later," },
            { text: "there" },
            { text: "is" },
            { text: "a" },
            { text: "movie." },
          ],
          translation: "Mais tarde, tem um filme.",
        },
        // Sentence 2
        {
          segments: [
            { text: "Ricardo" },
            { text: "is" },
            { text: "watching" },
            { text: "the" },
            { text: "movie," },
            { text: "but" },
            { text: "after" },
            { text: "a" },
            { text: "time" },
            { text: "he" },
            { text: "sleeps." },
          ],
          translation: "Ricardo está assistindo ao filme, mas depois de um tempo adormece.",
        },
        // Sentence 3
        {
          segments: [
            { text: "Very" },
            { text: "slowly," },
            { text: "his" },
            { text: "head" },
            { text: "falls" },
            { text: "onto" },
            { text: "Gisela’s" },
            { text: "shoulder." },
          ],
          translation: "Bem devagar, a cabeça dele cai no ombro de Gisela.",
        },
        // Sentence 4
        {
          newParagraph: true,
          segments: [
            { text: "Gisela" },
            { text: "looks" },
            { text: "at" },
            { text: "Ricardo" },
            { text: "and" },
            { text: "sighs." },
          ],
          translation: "Gisela olha para Ricardo e suspira.",
        },
        // Sentence 5
        {
          newParagraph: true,
          segments: [
            { text: "“I" },
            { text: "don’t" },
            { text: "want" },
            { text: "his" },
            { text: "head" },
            { text: "on" },
            { text: "my" },
            { text: "shoulder,”" },
            { text: "she" },
            { text: "thinks." },
          ],
          translation: "“Não quero a cabeça dele no meu ombro”, ela pensa.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“But" },
            { text: "he" },
            { text: "is" },
            { text: "quiet" },
            { text: "now.”" },
          ],
          translation: "“Mas agora ele está quieto.”",
        },
        // Sentence 7
        {
          segments: [
            { text: "She" },
            { text: "thinks" },
            { text: "about" },
            { text: "her" },
            { text: "manuscript." },
          ],
          translation: "Ela pensa no manuscrito.",
        },
        // Sentence 8
        {
          segments: [
            { text: "“I" },
            { text: "can" },
            { text: "finish" },
            { text: "the" },
            { text: "story" },
            { text: "in" },
            { text: "Rio,”" },
            { text: "she" },
            { text: "thinks." },
          ],
          translation: "“Posso terminar a história no Rio”, ela pensa.",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "What does Ricardo do during the movie?",
          options: [
            {
              option: "He watches the movie and then falls asleep.",
              isCorrect: true,
            },
            { option: "He reads Gisela’s book." },
            { option: "He talks to the passenger behind him." },
          ],
        },
        {
          question: "Where does Ricardo’s head fall?",
          options: [
            {
              option: "His head falls onto Gisela’s shoulder.",
              isCorrect: true,
            },
            { option: "His head falls onto his travel bag." },
            { option: "His head falls against the airplane window." },
          ],
        },
        {
          question: "What does Gisela think about her story?",
          options: [
            {
              option: "She thinks she can finish the story in Rio.",
              isCorrect: true,
            },
            { option: "She thinks she wants to stop writing it." },
            { option: "She thinks she should give the manuscript to Ricardo." },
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
      imageAlt: "Gisela picking up a blue bag from the airport carousel.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-7", [
        // Sentence 1
        {
          segments: [
            { text: "Many" },
            { text: "hours" },
            { text: "later," },
            { text: "the" },
            { text: "airplane" },
            { text: "arrives" },
            { text: "at" },
            { text: "Rio" },
            { text: "de" },
            { text: "Janeiro" },
            { text: "airport." },
          ],
          translation: "Muitas horas depois, o avião chega ao aeroporto do Rio de Janeiro.",
        },
        // Sentence 2
        {
          segments: [
            { text: "Gisela" },
            { text: "and" },
            { text: "Ricardo" },
            { text: "go" },
            { text: "into" },
            { text: "the" },
            { text: "building" },
            { text: "and" },
            { text: "wait" },
            { text: "for" },
            { text: "their" },
            { text: "bags." },
          ],
          translation: "Gisela e Ricardo entram no prédio e esperam as bolsas.",
        },
        // Sentence 3
        {
          newParagraph: true,
          segments: [
            { text: "Gisela’s" },
            { text: "bag" },
            { text: "is" },
            { text: "blue." },
          ],
          translation: "A bolsa de Gisela é azul.",
        },
        // Sentence 4
        {
          segments: [
            { text: "Suddenly," },
            { text: "she" },
            { text: "sees" },
            { text: "a" },
            { text: "blue" },
            { text: "travel" },
            { text: "bag." },
          ],
          translation: "De repente, ela vê uma bolsa de viagem azul.",
        },
        // Sentence 5
        {
          newParagraph: true,
          segments: [
            { text: "“Here" },
            { text: "it" },
            { text: "is!”" },
            { text: "she" },
            { text: "thinks." },
          ],
          translation: "“Aqui está ela!” ela pensa.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“Good.”" },
          ],
          translation: "“Ótimo.”",
        },
        // Sentence 7
        {
          segments: [
            { text: "“Now" },
            { text: "I" },
            { text: "can" },
            { text: "go—and" },
            { text: "Ricardo" },
            { text: "can’t" },
            { text: "follow" },
            { text: "me.”" },
          ],
          translation: "“Agora eu posso ir — e Ricardo não pode me seguir.”",
        },
        // Sentence 8
        {
          newParagraph: true,
          segments: [
            { text: "She" },
            { text: "quickly" },
            { text: "takes" },
            { text: "the" },
            { text: "bag" },
            { text: "and" },
            { text: "leaves" },
            { text: "the" },
            { text: "airport." },
          ],
          translation: "Ela pega a bolsa rapidamente e sai do aeroporto.",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "What color is Gisela’s bag?",
          options: [
            {
              option: "Her bag is blue.",
              isCorrect: true,
            },
            { option: "Her bag is green." },
            { option: "Her bag is black." },
          ],
        },
        {
          question: "Why does Gisela leave the airport quickly?",
          options: [
            {
              option: "She wants to go so Ricardo cannot follow her.",
              isCorrect: true,
            },
            { option: "She is late for a meeting with friends." },
            { option: "She wants to find a taxi before it rains." },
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
      imageAlt: "Gisela leaving with her bag while Ricardo grabs a blue bag.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-8", [
        // Sentence 1
        {
          segments: [
            { text: "Ricardo" },
            { text: "watches" },
            { text: "Gisela." },
          ],
          translation: "Ricardo observa Gisela.",
        },
        // Sentence 2
        {
          newParagraph: true,
          segments: [
            { text: "“Wait" },
            { text: "for" },
            { text: "me," },
            { text: "Gisela!”" },
            { text: "he" },
            { text: "thinks." },
          ],
          translation: "“Espera por mim, Gisela!” ele pensa.",
        },
        // Sentence 3
        {
          segments: [
            { text: "But" },
            { text: "he" },
            { text: "doesn’t" },
            { text: "have" },
            { text: "his" },
            { text: "bag." },
          ],
          translation: "Mas ele não está com a bolsa dele.",
        },
        // Sentence 4
        {
          segments: [
            { text: "He" },
            { text: "can’t" },
            { text: "leave" },
            { text: "the" },
            { text: "airport." },
          ],
          translation: "Ele não pode sair do aeroporto.",
        },
        // Sentence 5
        {
          newParagraph: true,
          segments: [
            { text: "Then," },
            { text: "suddenly," },
            { text: "he" },
            { text: "sees" },
            { text: "a" },
            { text: "blue" },
            { text: "travel" },
            { text: "bag." },
          ],
          translation: "Então, de repente, ele vê uma bolsa de viagem azul.",
        },
        // Sentence 6
        {
          newParagraph: true,
          segments: [
            { text: "“That’s" },
            { text: "my" },
            { text: "bag!”" },
            { text: "he" },
            { text: "thinks." },
          ],
          translation: "“Essa é a minha bolsa!” ele pensa.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“Maybe" },
            { text: "I" },
            { text: "can" },
            { text: "catch" },
            { text: "Gisela!”" },
          ],
          translation: "“Talvez eu consiga alcançar Gisela!”",
        },
        // Sentence 8
        {
          newParagraph: true,
          segments: [
            { text: "He" },
            { text: "quickly" },
            { text: "takes" },
            { text: "the" },
            { text: "blue" },
            { text: "bag" },
            { text: "and" },
            { text: "runs" },
            { text: "from" },
            { text: "the" },
            { text: "airport" },
            { text: "into" },
            { text: "the" },
            { text: "street." },
          ],
          translation: "Ele pega a bolsa azul rapidamente e corre do aeroporto para a rua.",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "Why can Ricardo not leave the airport immediately?",
          options: [
            {
              option: "He does not have his bag yet.",
              isCorrect: true,
            },
            { option: "He cannot find his passport." },
            { option: "He is waiting for a friend." },
          ],
        },
        {
          question: "What does Ricardo do when he sees a blue bag?",
          options: [
            {
              option: "He quickly takes the blue bag and runs into the street.",
              isCorrect: true,
            },
            { option: "He checks the label on the bag carefully." },
            { option: "He leaves it on the carousel." },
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
      imageAlt: "Ricardo looking down at the blue bag as Gisela rides away on a bus.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-9", [
        // Sentence 1
        {
          segments: [
            { text: "And" },
            { text: "there" },
            { text: "is" },
            { text: "Gisela," },
            { text: "on" },
            { text: "a" },
            { text: "bus!" },
          ],
          translation: "E lá está Gisela, em um ônibus!",
        },
        // Sentence 2
        {
          newParagraph: true,
          segments: [
            { text: "“Wait!”" },
            { text: "Ricardo" },
            { text: "calls." },
          ],
          translation: "“Espera!” Ricardo grita.",
        },
        // Sentence 3
        {
          newParagraph: true,
          segments: [
            { text: "He" },
            { text: "runs" },
            { text: "after" },
            { text: "the" },
            { text: "bus," },
            { text: "but" },
            { text: "the" },
            { text: "bus" },
            { text: "doesn’t" },
            { text: "stop" },
            { text: "for" },
            { text: "him." },
          ],
          translation: "Ele corre atrás do ônibus, mas o ônibus não para para ele.",
        },
        // Sentence 4
        {
          newParagraph: true,
          segments: [
            { text: "Gisela" },
            { text: "sees" },
            { text: "Ricardo" },
            { text: "from" },
            { text: "the" },
            { text: "window" },
            { text: "of" },
            { text: "the" },
            { text: "bus," },
            { text: "and" },
            { text: "she" },
            { text: "smiles." },
          ],
          translation: "Gisela vê Ricardo pela janela do ônibus e sorri.",
        },
        // Sentence 5
        {
          newParagraph: true,
          segments: [
            { text: "But" },
            { text: "now" },
            { text: "Ricardo" },
            { text: "is" },
            { text: "looking" },
            { text: "down" },
            { text: "at" },
            { text: "the" },
            { text: "blue" },
            { text: "bag." },
          ],
          translation: "Mas agora Ricardo está olhando para baixo, para a bolsa azul.",
        },
        // Sentence 6
        {
          newParagraph: true,
          segments: [
            { text: "“Something’s" },
            { text: "wrong,”" },
            { text: "he" },
            { text: "thinks." },
          ],
          translation: "“Tem alguma coisa errada”, ele pensa.",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "Where is Gisela when Ricardo runs outside?",
          options: [
            {
              option: "She is on a bus.",
              isCorrect: true,
            },
            { option: "She is in a taxi." },
            { option: "She is walking down the street." },
          ],
        },
        {
          question: "What does Ricardo think when he looks at the blue bag?",
          options: [
            {
              option: "He thinks that something is wrong.",
              isCorrect: true,
            },
            { option: "He thinks that the bag is very heavy." },
            { option: "He thinks that he needs a new bag." },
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
      imageAlt: "A man stealing the blue bag while Gisela is asleep on the bus.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-10", [
        // Sentence 1
        {
          segments: [
            { text: "The" },
            { text: "bus" },
            { text: "is" },
            { text: "very" },
            { text: "hot" },
            { text: "and" },
            { text: "Gisela’s" },
            { text: "eyes" },
            { text: "close." },
          ],
          translation: "O ônibus está muito quente e os olhos de Gisela se fecham.",
        },
        // Sentence 2
        {
          segments: [
            { text: "She" },
            { text: "sleeps" },
            { text: "after" },
            { text: "the" },
            { text: "long" },
            { text: "journey" },
            { text: "from" },
            { text: "London." },
          ],
          translation: "Ela dorme depois da longa viagem de Londres.",
        },
        // Sentence 3
        {
          newParagraph: true,
          segments: [
            { text: "A" },
            { text: "man" },
            { text: "on" },
            { text: "the" },
            { text: "bus" },
            { text: "is" },
            { text: "looking" },
            { text: "at" },
            { text: "the" },
            { text: "blue" },
            { text: "travel" },
            { text: "bag." },
          ],
          translation: "Um homem no ônibus está olhando para a bolsa de viagem azul.",
        },
        // Sentence 4
        {
          newParagraph: true,
          segments: [
            { text: "“Maybe" },
            { text: "there’s" },
            { text: "money" },
            { text: "in" },
            { text: "that" },
            { text: "bag," },
            { text: "or" },
            { text: "some" },
            { text: "expensive" },
            { text: "clothes,”" },
            { text: "he" },
            { text: "thinks." },
          ],
          translation: "“Talvez tenha dinheiro naquela bolsa, ou algumas roupas caras”, ele pensa.",
        },
        // Sentence 5
        {
          newParagraph: true,
          segments: [
            { text: "The" },
            { text: "bus" },
            { text: "is" },
            { text: "stopping" },
            { text: "now." },
          ],
          translation: "O ônibus está parando agora.",
        },
        // Sentence 6
        {
          segments: [
            { text: "Quickly," },
            { text: "the" },
            { text: "man" },
            { text: "takes" },
            { text: "the" },
            { text: "bag" },
            { text: "and" },
            { text: "runs." },
          ],
          translation: "Rapidamente, o homem pega a bolsa e corre.",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "What does Gisela do on the bus?",
          options: [
            {
              option: "She falls asleep after the long journey from London.",
              isCorrect: true,
            },
            { option: "She reads her book until the bus stops." },
            { option: "She talks to the man sitting near her." },
          ],
        },
        {
          question: "What does a man on the bus think about the blue bag?",
          options: [
            {
              option: "He thinks there is money or expensive clothes in it.",
              isCorrect: true,
            },
            { option: "He thinks it belongs to his friend." },
            { option: "He thinks it contains books and papers." },
          ],
        },
        {
          question: "What does the man do when the bus stops?",
          options: [
            {
              option: "He quickly takes the bag and runs.",
              isCorrect: true,
            },
            { option: "He returns the bag to Gisela." },
            { option: "He gives the bag to the driver." },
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
      imageAlt: "The thief running down the street with the blue bag.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-11", [
        // Sentence 1
        {
          segments: [
            { text: "The" },
            { text: "bus" },
            { text: "stops" },
            { text: "and" },
            { text: "Gisela" },
            { text: "opens" },
            { text: "her" },
            { text: "eyes." },
          ],
          translation: "O ônibus para e Gisela abre os olhos.",
        },
        // Sentence 2
        {
          segments: [
            { text: "Then" },
            { text: "the" },
            { text: "bus" },
            { text: "moves" },
            { text: "again" },
            { text: "and" },
            { text: "she" },
            { text: "sees" },
            { text: "the" },
            { text: "man." },
          ],
          translation: "Depois o ônibus volta a andar e ela vê o homem.",
        },
        // Sentence 3
        {
          segments: [
            { text: "He" },
            { text: "is" },
            { text: "running" },
            { text: "down" },
            { text: "the" },
            { text: "street" },
            { text: "with" },
            { text: "the" },
            { text: "blue" },
            { text: "bag." },
          ],
          translation: "Ele está correndo pela rua com a bolsa azul.",
        },
        // Sentence 4
        {
          newParagraph: true,
          segments: [
            { text: "“Stop!" },
            { text: "Stop" },
            { text: "the" },
            { text: "bus!”" },
            { text: "Gisela" },
            { text: "says." },
          ],
          translation: "“Pare! Pare o ônibus!” Gisela diz.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“That" },
            { text: "man" },
            { text: "has" },
            { text: "my" },
            { text: "bag!”" },
          ],
          translation: "“Aquele homem está com a minha bolsa!”",
        },
        // Sentence 6
        {
          newParagraph: true,
          segments: [
            { text: "The" },
            { text: "bus" },
            { text: "stops" },
            { text: "again" },
            { text: "and" },
            { text: "Gisela" },
            { text: "runs" },
            { text: "after" },
            { text: "the" },
            { text: "man." },
          ],
          translation: "O ônibus para de novo e Gisela corre atrás do homem.",
        },
        // Sentence 7
        {
          segments: [
            { text: "But" },
            { text: "where" },
            { text: "is" },
            { text: "he?" },
          ],
          translation: "Mas onde ele está?",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "What does Gisela see when the bus moves again?",
          options: [
            {
              option: "She sees a man running down the street with the blue bag.",
              isCorrect: true,
            },
            { option: "She sees Ricardo waving from the sidewalk." },
            { option: "She sees a police car stopping near the bus." },
          ],
        },
        {
          question: "What does Gisela do when the bus stops again?",
          options: [
            {
              option: "She runs after the man.",
              isCorrect: true,
            },
            { option: "She calls her friends in Rio." },
            { option: "She stays on the bus and cries." },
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
      imageAlt: "Gisela walking home unhappy through the streets of Rio.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-12", [
        // Sentence 1
        {
          segments: [
            { text: "Gisela" },
            { text: "runs" },
            { text: "up" },
            { text: "and" },
            { text: "down" },
            { text: "the" },
            { text: "streets" },
            { text: "of" },
            { text: "Rio," },
            { text: "but" },
            { text: "she" },
            { text: "can’t" },
            { text: "see" },
            { text: "the" },
            { text: "thief." },
          ],
          translation: "Gisela corre para cima e para baixo pelas ruas do Rio, mas não consegue ver o ladrão.",
        },
        // Sentence 2
        {
          segments: [
            { text: "She" },
            { text: "is" },
            { text: "angry" },
            { text: "and" },
            { text: "unhappy." },
          ],
          translation: "Ela está com raiva e infeliz.",
        },
        // Sentence 3
        {
          newParagraph: true,
          segments: [
            { text: "“My" },
            { text: "manuscript!”" },
            { text: "she" },
            { text: "thinks." },
          ],
          translation: "“Meu manuscrito!” ela pensa.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“It’s" },
            { text: "in" },
            { text: "that" },
            { text: "bag!”" },
          ],
          translation: "“Está naquela bolsa!”",
        },
        // Sentence 5
        {
          segments: [
            { text: "“Months" },
            { text: "and" },
            { text: "months" },
            { text: "of" },
            { text: "work!”" },
          ],
          translation: "“Meses e meses de trabalho!”",
        },
        // Sentence 6
        {
          segments: [
            { text: "“What" },
            { text: "can" },
            { text: "I" },
            { text: "do" },
            { text: "now?”" },
          ],
          translation: "“O que eu faço agora?”",
        },
        // Sentence 7
        {
          segments: [
            { text: "“I" },
            { text: "can’t" },
            { text: "start" },
            { text: "again.”" },
          ],
          translation: "“Não posso começar de novo.”",
        },
        // Sentence 8
        {
          newParagraph: true,
          segments: [
            { text: "Then," },
            { text: "slowly," },
            { text: "Gisela" },
            { text: "walks" },
            { text: "home" },
            { text: "to" },
            { text: "her" },
            { text: "apartment" },
            { text: "building." },
          ],
          translation: "Então, devagar, Gisela vai a pé até o prédio onde mora.",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "Can Gisela find the thief in the streets of Rio?",
          options: [
            {
              option: "No, she cannot see him anywhere.",
              isCorrect: true,
            },
            { option: "Yes, she catches him on a street corner." },
            { option: "Yes, she sees him go into a building." },
          ],
        },
        {
          question: "Why is Gisela angry and unhappy?",
          options: [
            {
              option: "Her manuscript with months of work is in that bag.",
              isCorrect: true,
            },
            { option: "She lost all her money and her passport." },
            { option: "She missed her bus to the apartment." },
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
      imageAlt: "Ricardo waiting at the apartment door with Gisela’s bag.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-13", [
        // Sentence 1
        {
          segments: [
            { text: "Ricardo" },
            { text: "is" },
            { text: "waiting" },
            { text: "for" },
            { text: "her" },
            { text: "at" },
            { text: "the" },
            { text: "door!" },
          ],
          translation: "Ricardo está esperando por ela na porta!",
        },
        // Sentence 2
        {
          newParagraph: true,
          segments: [
            { text: "“What" },
            { text: "do" },
            { text: "you" },
            { text: "want," },
            { text: "Ricardo?”" },
            { text: "Gisela" },
            { text: "says." },
          ],
          translation: "“O que você quer, Ricardo?” Gisela diz.",
        },
        // Sentence 3
        {
          segments: [
            { text: "“Oh!" },
            { text: "Is" },
            { text: "that" },
            { text: "my" },
            { text: "bag?”" },
          ],
          translation: "“Ah! Essa é a minha bolsa?”",
        },
        // Sentence 4
        {
          newParagraph: true,
          segments: [
            { text: "Ricardo" },
            { text: "smiles." },
          ],
          translation: "Ricardo sorri.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“I" },
            { text: "have" },
            { text: "your" },
            { text: "bag" },
            { text: "and" },
            { text: "you" },
            { text: "have—”" },
            { text: "He" },
            { text: "stops." },
          ],
          translation: "“Eu estou com a sua bolsa e você está com—” Ele para.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“Where" },
            { text: "is" },
            { text: "it?”" },
          ],
          translation: "“Onde está?”",
        },
        // Sentence 7
        {
          segments: [
            { text: "“Where’s" },
            { text: "my" },
            { text: "bag?”" },
          ],
          translation: "“Onde está a minha bolsa?”",
        },
        // Sentence 8
        {
          newParagraph: true,
          segments: [
            { text: "“Your" },
            { text: "bag?”" },
            { text: "Gisela" },
            { text: "says." },
          ],
          translation: "“A sua bolsa?” Gisela diz.",
        },
        // Sentence 9
        {
          segments: [
            { text: "“Oh!" },
            { text: "I’m" },
            { text: "sorry.”" },
          ],
          translation: "“Ah! Desculpa.”",
        },
        // Sentence 10
        {
          segments: [
            { text: "“A" },
            { text: "thief" },
            { text: "has" },
            { text: "your" },
            { text: "bag!”" },
          ],
          translation: "“Um ladrão está com a sua bolsa!”",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "Who is waiting for Gisela at the door of her building?",
          options: [
            {
              option: "Ricardo is waiting for her at the door.",
              isCorrect: true,
            },
            { option: "The thief is waiting for her at the door." },
            { option: "Her two roommates are waiting for her." },
          ],
        },
        {
          question: "What does Gisela tell Ricardo about his bag?",
          options: [
            {
              option: "She tells him that a thief has his bag.",
              isCorrect: true,
            },
            { option: "She tells him that she left his bag on the airplane." },
            { option: "She tells him that she threw his bag away." },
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
      imageAlt: "The thief finding dirty clothes inside Ricardo’s travel bag.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-14", [
        // Sentence 1
        {
          segments: [
            { text: "The" },
            { text: "thief" },
            { text: "is" },
            { text: "looking" },
            { text: "at" },
            { text: "the" },
            { text: "things" },
            { text: "in" },
            { text: "Ricardo’s" },
            { text: "bag." },
          ],
          translation: "O ladrão está olhando para as coisas na bolsa de Ricardo.",
        },
        // Sentence 2
        {
          segments: [
            { text: "He" },
            { text: "doesn’t" },
            { text: "understand." },
          ],
          translation: "Ele não entende.",
        },
        // Sentence 3
        {
          segments: [
            { text: "They" },
            { text: "aren’t" },
            { text: "the" },
            { text: "clothes" },
            { text: "of" },
            { text: "a" },
            { text: "pretty" },
            { text: "young" },
            { text: "woman." },
          ],
          translation: "Aquelas não são as roupas de uma jovem bonita.",
        },
        // Sentence 4
        {
          newParagraph: true,
          segments: [
            { text: "“What’s" },
            { text: "this?”" },
            { text: "he" },
            { text: "thinks." },
          ],
          translation: "“O que é isso?” ele pensa.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“Dirty" },
            { text: "shirts!”" },
          ],
          translation: "“Camisas sujas!”",
        },
        // Sentence 6
        {
          segments: [
            { text: "“Dirty" },
            { text: "old" },
            { text: "jeans!”" },
          ],
          translation: "“Jeans velhos e sujos!”",
        },
        // Sentence 7
        {
          newParagraph: true,
          segments: [
            { text: "He" },
            { text: "looks" },
            { text: "for" },
            { text: "some" },
            { text: "money" },
            { text: "or" },
            { text: "an" },
            { text: "expensive" },
            { text: "dress," },
            { text: "but" },
            { text: "he" },
            { text: "doesn’t" },
            { text: "find" },
            { text: "them." },
          ],
          translation: "Ele procura algum dinheiro ou um vestido caro, mas não encontra.",
        },
        // Sentence 8
        {
          newParagraph: true,
          segments: [
            { text: "He" },
            { text: "leaves" },
            { text: "the" },
            { text: "clothes" },
            { text: "in" },
            { text: "the" },
            { text: "street" },
            { text: "and" },
            { text: "walks" },
            { text: "away." },
          ],
          translation: "Ele deixa as roupas na rua e vai embora.",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "What does the thief find inside Ricardo’s bag?",
          options: [
            {
              option: "He finds dirty shirts and dirty old jeans.",
              isCorrect: true,
            },
            { option: "He finds expensive dresses and money." },
            { option: "He finds Gisela’s manuscript and books." },
          ],
        },
        {
          question: "What does the thief do with the clothes?",
          options: [
            {
              option: "He leaves them in the street and walks away.",
              isCorrect: true,
            },
            { option: "He takes them home to wash them." },
            { option: "He tries to sell them to people." },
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
      imageAlt: "Ricardo and Gisela laughing on the staircase with her manuscript.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-15", [
        // Sentence 1
        {
          segments: [
            { text: "“I" },
            { text: "have" },
            { text: "my" },
            { text: "manuscript!”" },
            { text: "Gisela" },
            { text: "says." },
          ],
          translation: "“Estou com o meu manuscrito!” Gisela diz.",
        },
        // Sentence 2
        {
          segments: [
            { text: "“Thank" },
            { text: "you.”" },
          ],
          translation: "“Obrigada.”",
        },
        // Sentence 3
        {
          newParagraph: true,
          segments: [
            { text: "Ricardo" },
            { text: "laughs." },
          ],
          translation: "Ricardo ri.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“And" },
            { text: "the" },
            { text: "thief" },
            { text: "can" },
            { text: "have" },
            { text: "my" },
            { text: "old" },
            { text: "shirts" },
            { text: "and" },
            { text: "jeans!”" },
            { text: "he" },
            { text: "says." },
          ],
          translation: "“E o ladrão pode ficar com as minhas camisas velhas e os meus jeans!” ele diz.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“A" },
            { text: "big" },
            { text: "mistake!”" },
          ],
          translation: "“Um erro enorme!”",
        },
        // Sentence 6
        {
          newParagraph: true,
          segments: [
            { text: "She" },
            { text: "smiles" },
            { text: "at" },
            { text: "him." },
          ],
          translation: "Ela sorri para ele.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“A" },
            { text: "lucky" },
            { text: "mistake" },
            { text: "for" },
            { text: "me,”" },
            { text: "she" },
            { text: "says." },
          ],
          translation: "“Um erro de sorte para mim”, ela diz.",
        },
        // Sentence 8
        {
          newParagraph: true,
          segments: [
            { text: "“But" },
            { text: "how—?”" },
          ],
          translation: "“Mas como—?”",
        },
        // Sentence 9
        {
          newParagraph: true,
          segments: [
            { text: "“How" },
            { text: "do" },
            { text: "I" },
            { text: "know" },
            { text: "your" },
            { text: "address?”" },
            { text: "Ricardo" },
            { text: "says." },
          ],
          translation: "“Como eu sei o seu endereço?” Ricardo diz.",
        },
        // Sentence 10
        {
          segments: [
            { text: "“It’s" },
            { text: "on" },
            { text: "the" },
            { text: "label.”" },
          ],
          translation: "“Está na etiqueta.”",
        },
        // Sentence 11
        {
          segments: [
            { text: "“You" },
            { text: "read" },
            { text: "books," },
            { text: "Gisela.”" },
          ],
          translation: "“Você lê livros, Gisela.”",
        },
        // Sentence 12
        {
          segments: [
            { text: "“I" },
            { text: "read" },
            { text: "labels!”" },
          ],
          translation: "“Eu leio etiquetas!”",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "Why is Gisela happy in the end?",
          options: [
            {
              option: "She has her manuscript back.",
              isCorrect: true,
            },
            { option: "She buys new clothes with Ricardo." },
            { option: "The police catch the thief." },
          ],
        },
        {
          question: "How did Ricardo know Gisela’s address?",
          options: [
            {
              option: "Her address was on the label of her bag.",
              isCorrect: true,
            },
            { option: "She gave him her address on the airplane." },
            { option: "He followed her bus in a car." },
          ],
        },
      ],
    },
    {
      id: "retell",
      title: "Retell the Story",
      retell: {
        cards: [
          {
            img: `${imageBase}/page-1.avif`,
            alt: "Gisela packing her clothes and manuscript into a travel bag.",
            summary:
              "Gisela packs her clothes and her manuscript for her flight to Rio.",
          },
          {
            img: `${imageBase}/page-2.avif`,
            alt: "Ricardo greeting Gisela on the airplane.",
            summary:
              "Ricardo sits near Gisela on the airplane and tries to talk to her.",
          },
          {
            img: `${imageBase}/page-3.avif`,
            alt: "Ricardo’s bag falling on Gisela on the airplane.",
            summary:
              "Ricardo’s bag falls on Gisela and knocks her book to the floor.",
          },
          {
            img: `${imageBase}/page-4.avif`,
            alt: "Ricardo asking Gisela for her name on the airplane.",
            summary:
              "Ricardo asks Gisela for her name while she reads her book.",
          },
          {
            img: `${imageBase}/page-5.avif`,
            alt: "Ricardo talking about London while Gisela sighs.",
            summary:
              "Ricardo talks about London, but Gisela says she likes quiet people.",
          },
          {
            img: `${imageBase}/page-6.avif`,
            alt: "Ricardo sleeping with his head on Gisela’s shoulder.",
            summary:
              "Ricardo falls asleep during the movie and rests his head on Gisela.",
          },
          {
            img: `${imageBase}/page-7.avif`,
            alt: "Gisela picking up a blue bag from the airport carousel.",
            summary:
              "Gisela grabs a blue bag at the airport and leaves quickly.",
          },
          {
            img: `${imageBase}/page-8.avif`,
            alt: "Gisela leaving with her bag while Ricardo grabs a blue bag.",
            summary:
              "Ricardo takes another blue bag and runs after Gisela.",
          },
          {
            img: `${imageBase}/page-9.avif`,
            alt: "Ricardo looking down at the blue bag as Gisela rides away on a bus.",
            summary:
              "Ricardo sees Gisela on a bus and looks at the bag.",
          },
          {
            img: `${imageBase}/page-10.avif`,
            alt: "A man stealing the blue bag while Gisela is asleep on the bus.",
            summary:
              "A thief steals the blue bag while Gisela sleeps on the bus.",
          },
          {
            img: `${imageBase}/page-11.avif`,
            alt: "The thief running down the street with the blue bag.",
            summary:
              "Gisela wakes up and sees a man running with the bag.",
          },
          {
            img: `${imageBase}/page-12.avif`,
            alt: "Gisela walking home unhappy through the streets of Rio.",
            summary:
              "Gisela cannot find the thief and worries about her lost manuscript.",
          },
          {
            img: `${imageBase}/page-13.avif`,
            alt: "Ricardo waiting at the apartment door with Gisela’s bag.",
            summary:
              "Ricardo waits at Gisela’s apartment door with her bag.",
          },
          {
            img: `${imageBase}/page-14.avif`,
            alt: "The thief finding dirty clothes inside Ricardo’s travel bag.",
            summary:
              "The thief finds only dirty old clothes and leaves them behind.",
          },
          {
            img: `${imageBase}/page-15.avif`,
            alt: "Ricardo and Gisela laughing on the staircase with her manuscript.",
            summary:
              "Gisela gets her manuscript back because Ricardo read the label.",
          },
        ],
      },
    },
  ] satisfies AudiobookSection[],
};
