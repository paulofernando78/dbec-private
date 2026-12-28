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
      prose: "Gisela is going home to Rio de Janeiro after a month’s vacation in London. She lives in an apartment in Rio with two friends.\n\nHer airplane leaves at five o’clock. It is one o’clock now. Gisela puts her clothes and a manuscript into a travel bag. This manuscript is very important to her. She is writing her first book.",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-1", [
        // Sentence 1
        {
          text: "Gisela is going home to Rio de Janeiro after a month’s vacation in London.",
          translation: "Gisela está voltando para casa, no Rio de Janeiro, depois de um mês de férias em Londres.",
        },
        // Sentence 2
        {
          text: "She lives in an apartment in Rio with two friends.",
          translation: "Ela mora em um apartamento no Rio com duas amigas.",
        },
        // Sentence 3
        {
          text: "Her airplane leaves at five o’clock.",
          translation: "O avião dela sai às cinco horas.",
        },
        // Sentence 4
        {
          text: "It is one o’clock now.",
          translation: "Agora é uma hora.",
        },
        // Sentence 5
        {
          text: "Gisela puts her clothes and a manuscript into a travel bag.",
          translation: "Gisela coloca as roupas e um manuscrito em uma bolsa de viagem.",
        },
        // Sentence 6
        {
          text: "This manuscript is very important to her.",
          translation: "Esse manuscrito é muito importante para ela.",
        },
        // Sentence 7
        {
          text: "She is writing her first book.",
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
      prose: "Ricardo is a student. He lives in Rio de Janeiro. After two months in England, he is going home.\n\nHe finds his seat on the airplane. A pretty girl is sitting in the seat near him.\n\n“Hi!” Ricardo says to the girl. He smiles at her.\n\nGisela looks up, but she doesn’t smile.\n\n“Hello,” she says, and she looks down at her book again.",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-2", [
        // Sentence 1
        {
          text: "Ricardo is a student.",
          translation: "Ricardo é estudante.",
        },
        // Sentence 2
        {
          text: "He lives in Rio de Janeiro.",
          translation: "Ele mora no Rio de Janeiro.",
        },
        // Sentence 3
        {
          text: "After two months in England, he is going home.",
          translation: "Depois de dois meses na Inglaterra, ele está voltando para casa.",
        },
        // Sentence 4
        {
          text: "He finds his seat on the airplane.",
          translation: "Ele encontra o lugar dele no avião.",
        },
        // Sentence 5
        {
          text: "A pretty girl is sitting in the seat near him.",
          translation: "Uma garota bonita está sentada no lugar ao lado dele.",
        },
        // Sentence 6
        {
          text: "“Hi!” Ricardo says to the girl.",
          translation: "“Oi!” Ricardo diz para a garota.",
        },
        // Sentence 7
        {
          text: "He smiles at her.",
          translation: "Ele sorri para ela.",
        },
        // Sentence 8
        {
          text: "Gisela looks up, but she doesn’t smile.",
          translation: "Gisela levanta os olhos, mas não sorri.",
        },
        // Sentence 9
        {
          text: "“Hello,” she says, and she looks down at her book again.",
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
      prose: "Suddenly, Ricardo’s bag falls on the girl. It knocks the book from her hands.\n\n“Oh!” Gisela says.\n\n“Sorry!” Ricardo says. “I’m sorry!” He quickly gets her book from the floor and looks at it. “Interesting,” he says. “Here you are.”\n\n“Thank you,” she says. She is annoyed.",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-3", [
        // Sentence 1
        {
          text: "Suddenly, Ricardo’s bag falls on the girl.",
          translation: "De repente, a bolsa de Ricardo cai em cima da garota.",
        },
        // Sentence 2
        {
          text: "It knocks the book from her hands.",
          translation: "A bolsa tira o livro das mãos dela.",
        },
        // Sentence 3
        {
          text: "“Oh!” Gisela says.",
          translation: "“Ah!” Gisela diz.",
        },
        // Sentence 4
        {
          text: "“Sorry!” Ricardo says.",
          translation: "“Desculpa!” Ricardo diz.",
        },
        // Sentence 5
        {
          text: "“I’m sorry!”",
          translation: "“Desculpe!”",
        },
        // Sentence 6
        {
          text: "He quickly gets her book from the floor and looks at it.",
          translation: "Ele rapidamente pega o livro dela no chão e olha para ele.",
        },
        // Sentence 7
        {
          text: "“Interesting,” he says.",
          translation: "“Interessante”, ele diz.",
        },
        // Sentence 8
        {
          text: "“Here you are.”",
          translation: "“Aqui está.”",
        },
        // Sentence 9
        {
          text: "“Thank you,” she says.",
          translation: "“Obrigada”, ela diz.",
        },
        // Sentence 10
        {
          text: "She is annoyed.",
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
      prose: "“My name’s Ricardo,” Ricardo says.\n\nGisela looks up at him.\n\n“Is it?” she says. Then she looks at her book again.\n\n“What’s your name?” he asks.\n\nGisela doesn’t look up from her book this time.\n\n“Gisela,” she says.\n\n“That’s a pretty name,” Ricardo says.",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-4", [
        // Sentence 1
        {
          text: "“My name’s Ricardo,” Ricardo says.",
          translation: "“Meu nome é Ricardo”, Ricardo diz.",
        },
        // Sentence 2
        {
          text: "Gisela looks up at him.",
          translation: "Gisela levanta os olhos para ele.",
        },
        // Sentence 3
        {
          text: "“Is it?” she says.",
          translation: "“Ah, é?” ela diz.",
        },
        // Sentence 4
        {
          text: "Then she looks at her book again.",
          translation: "Depois ela volta a olhar para o livro.",
        },
        // Sentence 5
        {
          text: "“What’s your name?” he asks.",
          translation: "“Qual é o seu nome?” ele pergunta.",
        },
        // Sentence 6
        {
          text: "Gisela doesn’t look up from her book this time.",
          translation: "Desta vez, Gisela não levanta os olhos do livro.",
        },
        // Sentence 7
        {
          text: "“Gisela,” she says.",
          translation: "“Gisela”, ela diz.",
        },
        // Sentence 8
        {
          text: "“That’s a pretty name,” Ricardo says.",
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
      prose: "Ricardo is talking about his time in England.\n\n“I like London,” he says. “I like the noise, the lights, the people, the red buses. Do you like London, Gisela? Do you like England?”\n\nGisela puts down her book and sighs.\n\n“Yes,” she says. “I like London. I like England. And I like quiet people!”",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-5", [
        // Sentence 1
        {
          text: "Ricardo is talking about his time in England.",
          translation: "Ricardo está falando sobre o tempo que passou na Inglaterra.",
        },
        // Sentence 2
        {
          text: "“I like London,” he says.",
          translation: "“Eu gosto de Londres”, ele diz.",
        },
        // Sentence 3
        {
          text: "“I like the noise, the lights, the people, the red buses.”",
          translation: "“Gosto do barulho, das luzes, das pessoas, dos ônibus vermelhos.”",
        },
        // Sentence 4
        {
          text: "“Do you like London, Gisela?”",
          translation: "“Você gosta de Londres, Gisela?”",
        },
        // Sentence 5
        {
          text: "“Do you like England?”",
          translation: "“Você gosta da Inglaterra?”",
        },
        // Sentence 6
        {
          text: "Gisela puts down her book and sighs.",
          translation: "Gisela coloca o livro de lado e suspira.",
        },
        // Sentence 7
        {
          text: "“Yes,” she says.",
          translation: "“Sim”, ela diz.",
        },
        // Sentence 8
        {
          text: "“I like London.”",
          translation: "“Eu gosto de Londres.”",
        },
        // Sentence 9
        {
          text: "“I like England.”",
          translation: "“Eu gosto da Inglaterra.”",
        },
        // Sentence 10
        {
          text: "“And I like quiet people!”",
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
      prose: "Later, there is a movie. Ricardo is watching the movie, but after a time he sleeps. Very slowly, his head falls onto Gisela’s shoulder.\n\nGisela looks at Ricardo and sighs.\n\n“I don’t want his head on my shoulder,” she thinks. “But he is quiet now.” She thinks about her manuscript. “I can finish the story in Rio,” she thinks.",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-6", [
        // Sentence 1
        {
          text: "Later, there is a movie.",
          translation: "Mais tarde, tem um filme.",
        },
        // Sentence 2
        {
          text: "Ricardo is watching the movie, but after a time he sleeps.",
          translation: "Ricardo está assistindo ao filme, mas depois de um tempo adormece.",
        },
        // Sentence 3
        {
          text: "Very slowly, his head falls onto Gisela’s shoulder.",
          translation: "Bem devagar, a cabeça dele cai no ombro de Gisela.",
        },
        // Sentence 4
        {
          text: "Gisela looks at Ricardo and sighs.",
          translation: "Gisela olha para Ricardo e suspira.",
        },
        // Sentence 5
        {
          text: "“I don’t want his head on my shoulder,” she thinks.",
          translation: "“Não quero a cabeça dele no meu ombro”, ela pensa.",
        },
        // Sentence 6
        {
          text: "“But he is quiet now.”",
          translation: "“Mas agora ele está quieto.”",
        },
        // Sentence 7
        {
          text: "She thinks about her manuscript.",
          translation: "Ela pensa no manuscrito.",
        },
        // Sentence 8
        {
          text: "“I can finish the story in Rio,” she thinks.",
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
      prose: "Many hours later, the airplane arrives at Rio de Janeiro airport. Gisela and Ricardo go into the building and wait for their bags.\n\nGisela’s bag is blue. Suddenly, she sees a blue travel bag.\n\n“Here it is!” she thinks. “Good. Now I can go—and Ricardo can’t follow me.”\n\nShe quickly takes the bag and leaves the airport.",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-7", [
        // Sentence 1
        {
          text: "Many hours later, the airplane arrives at Rio de Janeiro airport.",
          translation: "Muitas horas depois, o avião chega ao aeroporto do Rio de Janeiro.",
        },
        // Sentence 2
        {
          text: "Gisela and Ricardo go into the building and wait for their bags.",
          translation: "Gisela e Ricardo entram no prédio e esperam as bolsas.",
        },
        // Sentence 3
        {
          text: "Gisela’s bag is blue.",
          translation: "A bolsa de Gisela é azul.",
        },
        // Sentence 4
        {
          text: "Suddenly, she sees a blue travel bag.",
          translation: "De repente, ela vê uma bolsa de viagem azul.",
        },
        // Sentence 5
        {
          text: "“Here it is!” she thinks.",
          translation: "“Aqui está ela!” ela pensa.",
        },
        // Sentence 6
        {
          text: "“Good.”",
          translation: "“Ótimo.”",
        },
        // Sentence 7
        {
          text: "“Now I can go—and Ricardo can’t follow me.”",
          translation: "“Agora eu posso ir — e Ricardo não pode me seguir.”",
        },
        // Sentence 8
        {
          text: "She quickly takes the bag and leaves the airport.",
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
      prose: "Ricardo watches Gisela.\n\n“Wait for me, Gisela!” he thinks. But he doesn’t have his bag. He can’t leave the airport.\n\nThen, suddenly, he sees a blue travel bag.\n\n“That’s my bag!” he thinks. “Maybe I can catch Gisela!”\n\nHe quickly takes the blue bag and runs from the airport into the street.",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-8", [
        // Sentence 1
        {
          text: "Ricardo watches Gisela.",
          translation: "Ricardo observa Gisela.",
        },
        // Sentence 2
        {
          text: "“Wait for me, Gisela!” he thinks.",
          translation: "“Espera por mim, Gisela!” ele pensa.",
        },
        // Sentence 3
        {
          text: "But he doesn’t have his bag.",
          translation: "Mas ele não está com a bolsa dele.",
        },
        // Sentence 4
        {
          text: "He can’t leave the airport.",
          translation: "Ele não pode sair do aeroporto.",
        },
        // Sentence 5
        {
          text: "Then, suddenly, he sees a blue travel bag.",
          translation: "Então, de repente, ele vê uma bolsa de viagem azul.",
        },
        // Sentence 6
        {
          text: "“That’s my bag!” he thinks.",
          translation: "“Essa é a minha bolsa!” ele pensa.",
        },
        // Sentence 7
        {
          text: "“Maybe I can catch Gisela!”",
          translation: "“Talvez eu consiga alcançar Gisela!”",
        },
        // Sentence 8
        {
          text: "He quickly takes the blue bag and runs from the airport into the street.",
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
      prose: "And there is Gisela, on a bus!\n\n“Wait!” Ricardo calls.\n\nHe runs after the bus, but the bus doesn’t stop for him.\n\nGisela sees Ricardo from the window of the bus, and she smiles.\n\nBut now Ricardo is looking down at the blue bag.\n\n“Something’s wrong,” he thinks.",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-9", [
        // Sentence 1
        {
          text: "And there is Gisela, on a bus!",
          translation: "E lá está Gisela, em um ônibus!",
        },
        // Sentence 2
        {
          text: "“Wait!” Ricardo calls.",
          translation: "“Espera!” Ricardo grita.",
        },
        // Sentence 3
        {
          text: "He runs after the bus, but the bus doesn’t stop for him.",
          translation: "Ele corre atrás do ônibus, mas o ônibus não para para ele.",
        },
        // Sentence 4
        {
          text: "Gisela sees Ricardo from the window of the bus, and she smiles.",
          translation: "Gisela vê Ricardo pela janela do ônibus e sorri.",
        },
        // Sentence 5
        {
          text: "But now Ricardo is looking down at the blue bag.",
          translation: "Mas agora Ricardo está olhando para baixo, para a bolsa azul.",
        },
        // Sentence 6
        {
          text: "“Something’s wrong,” he thinks.",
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
      prose: "The bus is very hot and Gisela’s eyes close. She sleeps after the long journey from London.\n\nA man on the bus is looking at the blue travel bag.\n\n“Maybe there’s money in that bag, or some expensive clothes,” he thinks.\n\nThe bus is stopping now. Quickly, the man takes the bag and runs.",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-10", [
        // Sentence 1
        {
          text: "The bus is very hot and Gisela’s eyes close.",
          translation: "O ônibus está muito quente e os olhos de Gisela se fecham.",
        },
        // Sentence 2
        {
          text: "She sleeps after the long journey from London.",
          translation: "Ela dorme depois da longa viagem de Londres.",
        },
        // Sentence 3
        {
          text: "A man on the bus is looking at the blue travel bag.",
          translation: "Um homem no ônibus está olhando para a bolsa de viagem azul.",
        },
        // Sentence 4
        {
          text: "“Maybe there’s money in that bag, or some expensive clothes,” he thinks.",
          translation: "“Talvez tenha dinheiro naquela bolsa, ou algumas roupas caras”, ele pensa.",
        },
        // Sentence 5
        {
          text: "The bus is stopping now.",
          translation: "O ônibus está parando agora.",
        },
        // Sentence 6
        {
          text: "Quickly, the man takes the bag and runs.",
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
      prose: "The bus stops and Gisela opens her eyes. Then the bus moves again and she sees the man. He is running down the street with the blue bag.\n\n“Stop! Stop the bus!” Gisela says. “That man has my bag!”\n\nThe bus stops again and Gisela runs after the man. But where is he?",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-11", [
        // Sentence 1
        {
          text: "The bus stops and Gisela opens her eyes.",
          translation: "O ônibus para e Gisela abre os olhos.",
        },
        // Sentence 2
        {
          text: "Then the bus moves again and she sees the man.",
          translation: "Depois o ônibus volta a andar e ela vê o homem.",
        },
        // Sentence 3
        {
          text: "He is running down the street with the blue bag.",
          translation: "Ele está correndo pela rua com a bolsa azul.",
        },
        // Sentence 4
        {
          text: "“Stop! Stop the bus!” Gisela says.",
          translation: "“Pare! Pare o ônibus!” Gisela diz.",
        },
        // Sentence 5
        {
          text: "“That man has my bag!”",
          translation: "“Aquele homem está com a minha bolsa!”",
        },
        // Sentence 6
        {
          text: "The bus stops again and Gisela runs after the man.",
          translation: "O ônibus para de novo e Gisela corre atrás do homem.",
        },
        // Sentence 7
        {
          text: "But where is he?",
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
      prose: "Gisela runs up and down the streets of Rio, but she can’t see the thief. She is angry and unhappy.\n\n“My manuscript!” she thinks. “It’s in that bag! Months and months of work! What can I do now? I can’t start again.”\n\nThen, slowly, Gisela walks home to her apartment building.",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-12", [
        // Sentence 1
        {
          text: "Gisela runs up and down the streets of Rio, but she can’t see the thief.",
          translation: "Gisela corre para cima e para baixo pelas ruas do Rio, mas não consegue ver o ladrão.",
        },
        // Sentence 2
        {
          text: "She is angry and unhappy.",
          translation: "Ela está com raiva e infeliz.",
        },
        // Sentence 3
        {
          text: "“My manuscript!” she thinks.",
          translation: "“Meu manuscrito!” ela pensa.",
        },
        // Sentence 4
        {
          text: "“It’s in that bag!”",
          translation: "“Está naquela bolsa!”",
        },
        // Sentence 5
        {
          text: "“Months and months of work!”",
          translation: "“Meses e meses de trabalho!”",
        },
        // Sentence 6
        {
          text: "“What can I do now?”",
          translation: "“O que eu faço agora?”",
        },
        // Sentence 7
        {
          text: "“I can’t start again.”",
          translation: "“Não posso começar de novo.”",
        },
        // Sentence 8
        {
          text: "Then, slowly, Gisela walks home to her apartment building.",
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
      prose: "Ricardo is waiting for her at the door!\n\n“What do you want, Ricardo?” Gisela says. “Oh! Is that my bag?”\n\nRicardo smiles. “I have your bag and you have—” He stops. “Where is it? Where’s my bag?”\n\n“Your bag?” Gisela says. “Oh! I’m sorry. A thief has your bag!”",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-13", [
        // Sentence 1
        {
          text: "Ricardo is waiting for her at the door!",
          translation: "Ricardo está esperando por ela na porta!",
        },
        // Sentence 2
        {
          text: "“What do you want, Ricardo?” Gisela says.",
          translation: "“O que você quer, Ricardo?” Gisela diz.",
        },
        // Sentence 3
        {
          text: "“Oh! Is that my bag?”",
          translation: "“Ah! Essa é a minha bolsa?”",
        },
        // Sentence 4
        {
          text: "Ricardo smiles.",
          translation: "Ricardo sorri.",
        },
        // Sentence 5
        {
          text: "“I have your bag and you have—” He stops.",
          translation: "“Eu estou com a sua bolsa e você está com—” Ele para.",
        },
        // Sentence 6
        {
          text: "“Where is it?”",
          translation: "“Onde está?”",
        },
        // Sentence 7
        {
          text: "“Where’s my bag?”",
          translation: "“Onde está a minha bolsa?”",
        },
        // Sentence 8
        {
          text: "“Your bag?” Gisela says.",
          translation: "“A sua bolsa?” Gisela diz.",
        },
        // Sentence 9
        {
          text: "“Oh! I’m sorry.”",
          translation: "“Ah! Desculpa.”",
        },
        // Sentence 10
        {
          text: "“A thief has your bag!”",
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
      prose: "The thief is looking at the things in Ricardo’s bag. He doesn’t understand. They aren’t the clothes of a pretty young woman.\n\n“What’s this?” he thinks. “Dirty shirts! Dirty old jeans!”\n\nHe looks for some money or an expensive dress, but he doesn’t find them.\n\nHe leaves the clothes in the street and walks away.",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-14", [
        // Sentence 1
        {
          text: "The thief is looking at the things in Ricardo’s bag.",
          translation: "O ladrão está olhando para as coisas na bolsa de Ricardo.",
        },
        // Sentence 2
        {
          text: "He doesn’t understand.",
          translation: "Ele não entende.",
        },
        // Sentence 3
        {
          text: "They aren’t the clothes of a pretty young woman.",
          translation: "Aquelas não são as roupas de uma jovem bonita.",
        },
        // Sentence 4
        {
          text: "“What’s this?” he thinks.",
          translation: "“O que é isso?” ele pensa.",
        },
        // Sentence 5
        {
          text: "“Dirty shirts!”",
          translation: "“Camisas sujas!”",
        },
        // Sentence 6
        {
          text: "“Dirty old jeans!”",
          translation: "“Jeans velhos e sujos!”",
        },
        // Sentence 7
        {
          text: "He looks for some money or an expensive dress, but he doesn’t find them.",
          translation: "Ele procura algum dinheiro ou um vestido caro, mas não encontra.",
        },
        // Sentence 8
        {
          text: "He leaves the clothes in the street and walks away.",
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
      prose: "“I have my manuscript!” Gisela says. “Thank you.”\n\nRicardo laughs. “And the thief can have my old shirts and jeans!” he says. “A big mistake!”\n\nShe smiles at him. “A lucky mistake for me,” she says.\n\n“But how—?”\n\n“How do I know your address?” Ricardo says. “It’s on the label. You read books, Gisela. I read labels!”",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-15", [
        // Sentence 1
        {
          text: "“I have my manuscript!” Gisela says.",
          translation: "“Estou com o meu manuscrito!” Gisela diz.",
        },
        // Sentence 2
        {
          text: "“Thank you.”",
          translation: "“Obrigada.”",
        },
        // Sentence 3
        {
          text: "Ricardo laughs.",
          translation: "Ricardo ri.",
        },
        // Sentence 4
        {
          text: "“And the thief can have my old shirts and jeans!” he says.",
          translation: "“E o ladrão pode ficar com as minhas camisas velhas e os meus jeans!” ele diz.",
        },
        // Sentence 5
        {
          text: "“A big mistake!”",
          translation: "“Um erro enorme!”",
        },
        // Sentence 6
        {
          text: "She smiles at him.",
          translation: "Ela sorri para ele.",
        },
        // Sentence 7
        {
          text: "“A lucky mistake for me,” she says.",
          translation: "“Um erro de sorte para mim”, ela diz.",
        },
        // Sentence 8
        {
          text: "“But how—?”",
          translation: "“Mas como—?”",
        },
        // Sentence 9
        {
          text: "“How do I know your address?” Ricardo says.",
          translation: "“Como eu sei o seu endereço?” Ricardo diz.",
        },
        // Sentence 10
        {
          text: "“It’s on the label.”",
          translation: "“Está na etiqueta.”",
        },
        // Sentence 11
        {
          text: "“You read books, Gisela.”",
          translation: "“Você lê livros, Gisela.”",
        },
        // Sentence 12
        {
          text: "“I read labels!”",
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
