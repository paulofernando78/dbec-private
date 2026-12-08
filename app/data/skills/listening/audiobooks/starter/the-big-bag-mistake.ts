import { createSentenceTracks, withSentenceSegments } from "../sentence-tracks";
import { theBigBagMistakeSegments } from "./the-big-bag-mistake-segments";
import type { AudiobookSection } from "./a-new-zealand-adventure";

const imageBase =
  "/media/images/skills/listening/audiobooks/starter/the-big-bag-mistake";
const localBase =
  "local-media/images/skills/listening/audiobooks/starter/the-big-bag-mistake";

const audioBase =
  "/media/audio/skills/listening/audiobooks/starter/the-big-bag-mistake";
const createTracks = createSentenceTracks(audioBase);
const sentenceTracks = (sectionId: string, texts: readonly string[]) =>
  withSentenceSegments(theBigBagMistakeSegments[sectionId])(
    createTracks(sectionId, texts),
  );

export const theBigBagMistake = {
  slug: "the-big-bag-mistake",
  title: "The Big Bag Mistake",
  audio: "",
  sections: [
    {
      id: "summary",
      title: "Summary",
      text: "Ricardo and Gisela are going home to Rio. Gisela likes reading and quiet people. Ricardo likes noise ... and he likes Gisela. In Rio, a thief takes Gisela’s bag. What can Ricardo do?",
      localMedia: `${localBase}/cover.avif`,
      r2: `${imageBase}/cover.avif`,
      imageAlt: "Cover of The Big Bag Mistake.",
      mediaPosition: "left",
    },
    {
      id: "paragraph-1",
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
      title: "Paragraph 1",
      text: "Gisela is going home to Rio de Janeiro after a month’s vacation in London. She lives in an apartment in Rio with two friends.\n\nHer airplane leaves at five o’clock. It is one o’clock now. Gisela puts her clothes and a manuscript into a travel bag. This manuscript is very important to her. She is writing her first book.",
      localMedia: `${localBase}/paragraph-1.avif`,
      r2: `${imageBase}/paragraph-1.avif`,
      imageAlt: "Gisela packing her clothes and manuscript into a travel bag.",
      mediaPosition: "left",
      sentences: sentenceTracks("paragraph-1", [
        "Gisela is going home to Rio de Janeiro after a month’s vacation in London.",
        "She lives in an apartment in Rio with two friends.",
        "Her airplane leaves at five o’clock.",
        "It is one o’clock now.",
        "Gisela puts her clothes and a manuscript into a travel bag.",
        "This manuscript is very important to her.",
        "She is writing her first book.",
      ]),
    },
    {
      id: "paragraph-2",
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
      title: "Paragraph 2",
      text: "Ricardo is a student. He lives in Rio de Janeiro. After two months in England, he is going home.\n\nHe finds his seat on the airplane. A pretty girl is sitting in the seat near him.\n\n“Hi!” Ricardo says to the girl. He smiles at her.\n\nGisela looks up, but she doesn’t smile.\n\n“Hello,” she says, and she looks down at her book again.",
      localMedia: `${localBase}/paragraph-2.avif`,
      r2: `${imageBase}/paragraph-2.avif`,
      imageAlt: "Ricardo greeting Gisela on the airplane.",
      mediaPosition: "left",
      sentences: sentenceTracks("paragraph-2", [
        "Ricardo is a student.",
        "He lives in Rio de Janeiro.",
        "After two months in England, he is going home.",
        "He finds his seat on the airplane.",
        "A pretty girl is sitting in the seat near him.",
        "“Hi!” Ricardo says to the girl.",
        "He smiles at her.",
        "Gisela looks up, but she doesn’t smile.",
        "“Hello,” she says, and she looks down at her book again.",
      ]),
    },
    {
      id: "paragraph-3",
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
      title: "Paragraph 3",
      text: "Suddenly, Ricardo’s bag falls on the girl. It knocks the book from her hands.\n\n“Oh!” Gisela says.\n\n“Sorry!” Ricardo says. “I’m sorry!” He quickly gets her book from the floor and looks at it. “Interesting,” he says. “Here you are.”\n\n“Thank you,” she says. She is annoyed.",
      localMedia: `${localBase}/paragraph-3.avif`,
      r2: `${imageBase}/paragraph-3.avif`,
      imageAlt: "Ricardo’s bag falling on Gisela on the airplane.",
      mediaPosition: "left",
      sentences: sentenceTracks("paragraph-3", [
        "Suddenly, Ricardo’s bag falls on the girl.",
        "It knocks the book from her hands.",
        "“Oh!” Gisela says.",
        "“Sorry!” Ricardo says.",
        "“I’m sorry!”",
        "He quickly gets her book from the floor and looks at it.",
        "“Interesting,” he says.",
        "“Here you are.”",
        "“Thank you,” she says.",
        "She is annoyed.",
      ]),
    },
    {
      id: "paragraph-4",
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
      title: "Paragraph 4",
      text: "“My name’s Ricardo,” Ricardo says.\n\nGisela looks up at him.\n\n“Is it?” she says. Then she looks at her book again.\n\n“What’s your name?” he asks.\n\nGisela doesn’t look up from her book this time.\n\n“Gisela,” she says.\n\n“That’s a pretty name,” Ricardo says.",
      localMedia: `${localBase}/paragraph-4.avif`,
      r2: `${imageBase}/paragraph-4.avif`,
      imageAlt: "Ricardo asking Gisela for her name on the airplane.",
      mediaPosition: "left",
      sentences: sentenceTracks("paragraph-4", [
        "“My name’s Ricardo,” Ricardo says.",
        "Gisela looks up at him.",
        "“Is it?” she says.",
        "Then she looks at her book again.",
        "“What’s your name?” he asks.",
        "Gisela doesn’t look up from her book this time.",
        "“Gisela,” she says.",
        "“That’s a pretty name,” Ricardo says.",
      ]),
    },
    {
      id: "paragraph-5",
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
      title: "Paragraph 5",
      text: "Ricardo is talking about his time in England.\n\n“I like London,” he says. “I like the noise, the lights, the people, the red buses. Do you like London, Gisela? Do you like England?”\n\nGisela puts down her book and sighs.\n\n“Yes,” she says. “I like London. I like England. And I like quiet people!”",
      localMedia: `${localBase}/paragraph-5.avif`,
      r2: `${imageBase}/paragraph-5.avif`,
      imageAlt: "Ricardo talking about London while Gisela sighs.",
      mediaPosition: "left",
      sentences: sentenceTracks("paragraph-5", [
        "Ricardo is talking about his time in England.",
        "“I like London,” he says.",
        "“I like the noise, the lights, the people, the red buses.”",
        "“Do you like London, Gisela?”",
        "“Do you like England?”",
        "Gisela puts down her book and sighs.",
        "“Yes,” she says.",
        "“I like London.”",
        "“I like England.”",
        "“And I like quiet people!”",
      ]),
    },
    {
      id: "paragraph-6",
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
      title: "Paragraph 6",
      text: "Later, there is a movie. Ricardo is watching the movie, but after a time he sleeps. Very slowly, his head falls onto Gisela’s shoulder.\n\nGisela looks at Ricardo and sighs.\n\n“I don’t want his head on my shoulder,” she thinks. “But he is quiet now.” She thinks about her manuscript. “I can finish the story in Rio,” she thinks.",
      localMedia: `${localBase}/paragraph-6.avif`,
      r2: `${imageBase}/paragraph-6.avif`,
      imageAlt: "Ricardo sleeping with his head on Gisela’s shoulder.",
      mediaPosition: "left",
      sentences: sentenceTracks("paragraph-6", [
        "Later, there is a movie.",
        "Ricardo is watching the movie, but after a time he sleeps.",
        "Very slowly, his head falls onto Gisela’s shoulder.",
        "Gisela looks at Ricardo and sighs.",
        "“I don’t want his head on my shoulder,” she thinks.",
        "“But he is quiet now.”",
        "She thinks about her manuscript.",
        "“I can finish the story in Rio,” she thinks.",
      ]),
    },
    {
      id: "paragraph-7",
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
      title: "Paragraph 7",
      text: "Many hours later, the airplane arrives at Rio de Janeiro airport. Gisela and Ricardo go into the building and wait for their bags.\n\nGisela’s bag is blue. Suddenly, she sees a blue travel bag.\n\n“Here it is!” she thinks. “Good. Now I can go—and Ricardo can’t follow me.”\n\nShe quickly takes the bag and leaves the airport.",
      localMedia: `${localBase}/paragraph-7.avif`,
      r2: `${imageBase}/paragraph-7.avif`,
      imageAlt: "Gisela picking up a blue bag from the airport carousel.",
      mediaPosition: "left",
      sentences: sentenceTracks("paragraph-7", [
        "Many hours later, the airplane arrives at Rio de Janeiro airport.",
        "Gisela and Ricardo go into the building and wait for their bags.",
        "Gisela’s bag is blue.",
        "Suddenly, she sees a blue travel bag.",
        "“Here it is!” she thinks.",
        "“Good.”",
        "“Now I can go—and Ricardo can’t follow me.”",
        "She quickly takes the bag and leaves the airport.",
      ]),
    },
    {
      id: "paragraph-8",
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
      title: "Paragraph 8",
      text: "Ricardo watches Gisela.\n\n“Wait for me, Gisela!” he thinks. But he doesn’t have his bag. He can’t leave the airport.\n\nThen, suddenly, he sees a blue travel bag.\n\n“That’s my bag!” he thinks. “Maybe I can catch Gisela!”\n\nHe quickly takes the blue bag and runs from the airport into the street.",
      localMedia: `${localBase}/paragraph-8.avif`,
      r2: `${imageBase}/paragraph-8.avif`,
      imageAlt: "Gisela leaving with her bag while Ricardo grabs a blue bag.",
      mediaPosition: "left",
      sentences: sentenceTracks("paragraph-8", [
        "Ricardo watches Gisela.",
        "“Wait for me, Gisela!” he thinks.",
        "But he doesn’t have his bag.",
        "He can’t leave the airport.",
        "Then, suddenly, he sees a blue travel bag.",
        "“That’s my bag!” he thinks.",
        "“Maybe I can catch Gisela!”",
        "He quickly takes the blue bag and runs from the airport into the street.",
      ]),
    },
    {
      id: "paragraph-9",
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
      title: "Paragraph 9",
      text: "And there is Gisela, on a bus!\n\n“Wait!” Ricardo calls.\n\nHe runs after the bus, but the bus doesn’t stop for him.\n\nGisela sees Ricardo from the window of the bus, and she smiles.\n\nBut now Ricardo is looking down at the blue bag.\n\n“Something’s wrong,” he thinks.",
      localMedia: `${localBase}/paragraph-9.avif`,
      r2: `${imageBase}/paragraph-9.avif`,
      imageAlt: "Ricardo looking down at the blue bag as Gisela rides away on a bus.",
      mediaPosition: "left",
      sentences: sentenceTracks("paragraph-9", [
        "And there is Gisela, on a bus!",
        "“Wait!” Ricardo calls.",
        "He runs after the bus, but the bus doesn’t stop for him.",
        "Gisela sees Ricardo from the window of the bus, and she smiles.",
        "But now Ricardo is looking down at the blue bag.",
        "“Something’s wrong,” he thinks.",
      ]),
    },
    {
      id: "paragraph-10",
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
      title: "Paragraph 10",
      text: "The bus is very hot and Gisela’s eyes close. She sleeps after the long journey from London.\n\nA man on the bus is looking at the blue travel bag.\n\n“Maybe there’s money in that bag, or some expensive clothes,” he thinks.\n\nThe bus is stopping now. Quickly, the man takes the bag and runs.",
      localMedia: `${localBase}/paragraph-10.avif`,
      r2: `${imageBase}/paragraph-10.avif`,
      imageAlt: "A man stealing the blue bag while Gisela is asleep on the bus.",
      mediaPosition: "left",
      sentences: sentenceTracks("paragraph-10", [
        "The bus is very hot and Gisela’s eyes close.",
        "She sleeps after the long journey from London.",
        "A man on the bus is looking at the blue travel bag.",
        "“Maybe there’s money in that bag, or some expensive clothes,” he thinks.",
        "The bus is stopping now.",
        "Quickly, the man takes the bag and runs.",
      ]),
    },
    {
      id: "paragraph-11",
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
      title: "Paragraph 11",
      text: "The bus stops and Gisela opens her eyes. Then the bus moves again and she sees the man. He is running down the street with the blue bag.\n\n“Stop! Stop the bus!” Gisela says. “That man has my bag!”\n\nThe bus stops again and Gisela runs after the man. But where is he?",
      localMedia: `${localBase}/paragraph-11.avif`,
      r2: `${imageBase}/paragraph-11.avif`,
      imageAlt: "The thief running down the street with the blue bag.",
      mediaPosition: "left",
      sentences: sentenceTracks("paragraph-11", [
        "The bus stops and Gisela opens her eyes.",
        "Then the bus moves again and she sees the man.",
        "He is running down the street with the blue bag.",
        "“Stop! Stop the bus!” Gisela says.",
        "“That man has my bag!”",
        "The bus stops again and Gisela runs after the man.",
        "But where is he?",
      ]),
    },
    {
      id: "paragraph-12",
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
      title: "Paragraph 12",
      text: "Gisela runs up and down the streets of Rio, but she can’t see the thief. She is angry and unhappy.\n\n“My manuscript!” she thinks. “It’s in that bag! Months and months of work! What can I do now? I can’t start again.”\n\nThen, slowly, Gisela walks home to her apartment building.",
      localMedia: `${localBase}/paragraph-12.avif`,
      r2: `${imageBase}/paragraph-12.avif`,
      imageAlt: "Gisela walking home unhappy through the streets of Rio.",
      mediaPosition: "left",
      sentences: sentenceTracks("paragraph-12", [
        "Gisela runs up and down the streets of Rio, but she can’t see the thief.",
        "She is angry and unhappy.",
        "“My manuscript!” she thinks.",
        "“It’s in that bag!”",
        "“Months and months of work!”",
        "“What can I do now?”",
        "“I can’t start again.”",
        "Then, slowly, Gisela walks home to her apartment building.",
      ]),
    },
    {
      id: "paragraph-13",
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
      title: "Paragraph 13",
      text: "Ricardo is waiting for her at the door!\n\n“What do you want, Ricardo?” Gisela says. “Oh! Is that my bag?”\n\nRicardo smiles. “I have your bag and you have—” He stops. “Where is it? Where’s my bag?”\n\n“Your bag?” Gisela says. “Oh! I’m sorry. A thief has your bag!”",
      localMedia: `${localBase}/paragraph-13.avif`,
      r2: `${imageBase}/paragraph-13.avif`,
      imageAlt: "Ricardo waiting at the apartment door with Gisela’s bag.",
      mediaPosition: "left",
      sentences: sentenceTracks("paragraph-13", [
        "Ricardo is waiting for her at the door!",
        "“What do you want, Ricardo?” Gisela says.",
        "“Oh! Is that my bag?”",
        "Ricardo smiles.",
        "“I have your bag and you have—” He stops.",
        "“Where is it?”",
        "“Where’s my bag?”",
        "“Your bag?” Gisela says.",
        "“Oh! I’m sorry.”",
        "“A thief has your bag!”",
      ]),
    },
    {
      id: "paragraph-14",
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
      title: "Paragraph 14",
      text: "The thief is looking at the things in Ricardo’s bag. He doesn’t understand. They aren’t the clothes of a pretty young woman.\n\n“What’s this?” he thinks. “Dirty shirts! Dirty old jeans!”\n\nHe looks for some money or an expensive dress, but he doesn’t find them.\n\nHe leaves the clothes in the street and walks away.",
      localMedia: `${localBase}/paragraph-14.avif`,
      r2: `${imageBase}/paragraph-14.avif`,
      imageAlt: "The thief finding dirty clothes inside Ricardo’s travel bag.",
      mediaPosition: "left",
      sentences: sentenceTracks("paragraph-14", [
        "The thief is looking at the things in Ricardo’s bag.",
        "He doesn’t understand.",
        "They aren’t the clothes of a pretty young woman.",
        "“What’s this?” he thinks.",
        "“Dirty shirts!”",
        "“Dirty old jeans!”",
        "He looks for some money or an expensive dress, but he doesn’t find them.",
        "He leaves the clothes in the street and walks away.",
      ]),
    },
    {
      id: "paragraph-15",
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
      title: "Paragraph 15",
      text: "“I have my manuscript!” Gisela says. “Thank you.”\n\nRicardo laughs. “And the thief can have my old shirts and jeans!” he says. “A big mistake!”\n\nShe smiles at him. “A lucky mistake for me,” she says.\n\n“But how—?”\n\n“How do I know your address?” Ricardo says. “It’s on the label. You read books, Gisela. I read labels!”",
      localMedia: `${localBase}/paragraph-15.avif`,
      r2: `${imageBase}/paragraph-15.avif`,
      imageAlt: "Ricardo and Gisela laughing on the staircase with her manuscript.",
      mediaPosition: "left",
      sentences: sentenceTracks("paragraph-15", [
        "“I have my manuscript!” Gisela says.",
        "“Thank you.”",
        "Ricardo laughs.",
        "“And the thief can have my old shirts and jeans!” he says.",
        "“A big mistake!”",
        "She smiles at him.",
        "“A lucky mistake for me,” she says.",
        "“But how—?”",
        "“How do I know your address?” Ricardo says.",
        "“It’s on the label.”",
        "“You read books, Gisela.”",
        "“I read labels!”",
      ]),
    },
    {
      id: "retell",
      title: "Retell the Story",
      retell: {
        cards: [
          {
            img: `${imageBase}/paragraph-1.avif`,
            alt: "Gisela packing her clothes and manuscript into a travel bag.",
            summary:
              "Gisela packs her clothes and her manuscript for her flight to Rio.",
          },
          {
            img: `${imageBase}/paragraph-2.avif`,
            alt: "Ricardo greeting Gisela on the airplane.",
            summary:
              "Ricardo sits near Gisela on the airplane and tries to talk to her.",
          },
          {
            img: `${imageBase}/paragraph-3.avif`,
            alt: "Ricardo’s bag falling on Gisela on the airplane.",
            summary:
              "Ricardo’s bag falls on Gisela and knocks her book to the floor.",
          },
          {
            img: `${imageBase}/paragraph-4.avif`,
            alt: "Ricardo asking Gisela for her name on the airplane.",
            summary:
              "Ricardo asks Gisela for her name while she reads her book.",
          },
          {
            img: `${imageBase}/paragraph-5.avif`,
            alt: "Ricardo talking about London while Gisela sighs.",
            summary:
              "Ricardo talks about London, but Gisela says she likes quiet people.",
          },
          {
            img: `${imageBase}/paragraph-6.avif`,
            alt: "Ricardo sleeping with his head on Gisela’s shoulder.",
            summary:
              "Ricardo falls asleep during the movie and rests his head on Gisela.",
          },
          {
            img: `${imageBase}/paragraph-7.avif`,
            alt: "Gisela picking up a blue bag from the airport carousel.",
            summary:
              "Gisela grabs a blue bag at the airport and leaves quickly.",
          },
          {
            img: `${imageBase}/paragraph-8.avif`,
            alt: "Gisela leaving with her bag while Ricardo grabs a blue bag.",
            summary:
              "Ricardo takes another blue bag and runs after Gisela.",
          },
          {
            img: `${imageBase}/paragraph-9.avif`,
            alt: "Ricardo looking down at the blue bag as Gisela rides away on a bus.",
            summary:
              "Ricardo sees Gisela on a bus and looks at the bag.",
          },
          {
            img: `${imageBase}/paragraph-10.avif`,
            alt: "A man stealing the blue bag while Gisela is asleep on the bus.",
            summary:
              "A thief steals the blue bag while Gisela sleeps on the bus.",
          },
          {
            img: `${imageBase}/paragraph-11.avif`,
            alt: "The thief running down the street with the blue bag.",
            summary:
              "Gisela wakes up and sees a man running with the bag.",
          },
          {
            img: `${imageBase}/paragraph-12.avif`,
            alt: "Gisela walking home unhappy through the streets of Rio.",
            summary:
              "Gisela cannot find the thief and worries about her lost manuscript.",
          },
          {
            img: `${imageBase}/paragraph-13.avif`,
            alt: "Ricardo waiting at the apartment door with Gisela’s bag.",
            summary:
              "Ricardo waits at Gisela’s apartment door with her bag.",
          },
          {
            img: `${imageBase}/paragraph-14.avif`,
            alt: "The thief finding dirty clothes inside Ricardo’s travel bag.",
            summary:
              "The thief finds only dirty old clothes and leaves them behind.",
          },
          {
            img: `${imageBase}/paragraph-15.avif`,
            alt: "Ricardo and Gisela laughing on the staircase with her manuscript.",
            summary:
              "Gisela gets her manuscript back because Ricardo read the label.",
          },
        ],
      },
    },
  ] satisfies AudiobookSection[],
};
