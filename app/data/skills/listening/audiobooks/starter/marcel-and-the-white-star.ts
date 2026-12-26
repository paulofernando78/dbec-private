import { createSentenceTracks } from "../sentence-tracks";
import type { AudiobookSection } from "./a-new-zealand-adventure";

const imageBase =
  "/media/images/skills/listening/audiobooks/starter/marcel-and-the-white-star";
const localBase =
  "local-media/images/skills/listening/audiobooks/starter/marcel-and-the-white-star";

const audioBase =
  "/media/audio/skills/listening/audiobooks/starter/marcel-and-the-white-star";
const sentenceTracks = createSentenceTracks(audioBase);

export const marcelAndTheWhiteStar = {
  slug: "marcel-and-the-white-star",
  title: "Marcel and the White Star",
  audio: "",
  sections: [
    {
      id: "summary",
      title: "Summary",
      prose: `Marcel is a mouse and a famous detective. He lives in Paris. One evening, two thieves steal a very expensive diamond ring — the “White Star”. Then they steal a car. Marcel follows them across Paris to a café. Can he get the “White Star” and bring it back?`,
      localMedia: `${localBase}/cover.avif`,
      r2: `${imageBase}/cover.avif`,
      imageAlt: "Cover of Marcel and the White Star.",
      mediaPosition: "left",
    },
    {
      id: "page-1",
      sentences: sentenceTracks("page-1", [
        [
          { text: "Marcel is a", start: 0 },
          { text: "French mouse.", start: 1.59 },
        ],
        [
          { text: "He lives on", start: 0 },
          { text: "a beautiful old", start: 1.59 },
          { text: "boat in Paris.", start: 3.42 },
          { text: "(His home is", start: 5.48 },
          { text: "under the kitchen", start: 7.07 },
          { text: "floor.)", start: 9.02 },
        ],
        [
          { text: "He likes books,", start: 0 },
          { text: "restaurants and old", start: 2.17 },
          { text: "films.", start: 4.24 },
        ],
        [
          { text: "He likes the", start: 0 },
          { text: "opera, too.", start: 1.65 },
        ],
        [
          { text: "One evening in", start: 0 },
          { text: "June, Marcel finishes", start: 1.77 },
          { text: "a detective story.", start: 3.9 },
        ],
        [
          { text: "Then he goes", start: 0 },
          { text: "to have dinner", start: 1.65 },
          { text: "with some friends.", start: 3.42 },
        ],
        [
          { text: "They live in", start: 0 },
          { text: "the metro station", start: 1.65 },
          { text: "at the Louvre.", start: 3.6 },
        ],
      ]),
      questions: [
        {
          question: "What kind of animal is Marcel?",
          options: [
            { option: "He is a French cat." },
            { option: "He is a French mouse.", isCorrect: true },
            { option: "He is a French dog." },
          ],
        },
        {
          question: "Where does he live?",
          options: [
            {
              option:
                "He lives on an old boat in Paris, under the kitchen floor.",
              isCorrect: true,
            },
            { option: "He lives in the metro station at the Louvre." },
            { option: "He lives in a house next to Zaza’s house." },
          ],
        },
        {
          question: "What does he enjoy doing?",
          options: [
            { option: "He enjoys cooking, gardening and sailing." },
            { option: "He enjoys working, shopping and travelling." },
            {
              option: "He enjoys books, restaurants, old films and the opera.",
              isCorrect: true,
            },
          ],
        },
      ],
      title: "Page 1",
      prose: `Marcel is a French mouse. He lives on a beautiful old boat in Paris. (His home is under the kitchen floor.) He likes books, restaurants and old films. He likes the opera, too. One evening in June, Marcel finishes a detective story. Then he goes to have dinner with some friends. They live in the metro station at the Louvre.`,
      localMedia: `${localBase}/page-1.avif`,
      r2: `${imageBase}/page-1.avif`,
      imageAlt: "Marcel leaving his home on an old boat in Paris.",
      mediaPosition: "left",
    },
    {
      id: "page-2",
      sentences: sentenceTracks("page-2", [
        [
          { text: "After dinner, Marcel", start: 0 },
          { text: "waits at the", start: 2.07 },
          { text: "station.", start: 3.72 },
        ],
        [
          { text: "He sees two", start: 0 },
          { text: "men standing next", start: 1.59 },
          { text: "to him.", start: 3.54 },
        ],
        [
          { text: "The tall one", start: 0 },
          { text: "is reading a", start: 1.65 },
          { text: "magazine.", start: 3.3 },
        ],
        [
          { text: "“Look,” he says,", start: 0 },
          { text: "“here she is:", start: 2.05 },
          { text: "‘Opera star Miss", start: 4.04 },
          { text: "Zaza Dupont with", start: 5.87 },
          { text: "her beautiful one", start: 7.76 },
          { text: "million pound diamond", start: 9.71 },
          { text: "ring — the", start: 11.9 },
          { text: "White Star.’”", start: 13.37 },
        ],
        [
          { text: "“Her beautiful diamond", start: 0 },
          { text: "ring?”", start: 2.19 },
        ],
        [
          { text: "The short man", start: 0 },
          { text: "looks at the", start: 1.71 },
          { text: "photo and laughs.", start: 3.36 },
        ],
        [
          { text: "“Not after tonight,”", start: 0 },
          { text: "he says.", start: 1.95 },
        ],
      ]),
      questions: [
        {
          question: "Where is Marcel waiting?",
          options: [
            { option: "He is waiting at a café in Paris." },
            { option: "He is waiting at the metro station.", isCorrect: true },
            { option: "He is waiting outside the opera house." },
          ],
        },
        {
          question: "What is the White Star?",
          options: [
            {
              option:
                "It is Zaza Dupont’s diamond ring, worth one million pounds.",
              isCorrect: true,
            },
            { option: "It is a beautiful old boat in Paris." },
            { option: "It is a magazine about the opera." },
          ],
        },
      ],
      title: "Page 2",
      timestamp: "0:34",
      prose: `After dinner, Marcel waits at the station. He sees two men standing next to him. The tall one is reading a magazine. “Look,” he says, “here she is: ‘Opera star Miss Zaza Dupont with her beautiful one million pound diamond ring — the White Star.’” “Her beautiful diamond ring?” The short man looks at the photo and laughs. “Not after tonight,” he says.`,
      localMedia: `${localBase}/page-2.avif`,
      r2: `${imageBase}/page-2.avif`,
      imageAlt: "Two suspicious men reading a magazine at the Louvre station.",
      mediaPosition: "left",
    },
    {
      id: "page-3",
      sentences: sentenceTracks("page-3", [
        [
          { text: "Marcel’s mouth opens.", start: 0 },
        ],
        [
          { text: "“What?! Are the", start: 0 },
          { text: "men going to", start: 1.65 },
          { text: "steal Zaza Dupont’s", start: 3.3 },
          { text: "diamond?”", start: 5.31 },
        ],
        [
          { text: "He remembers an", start: 0 },
          { text: "evening at the", start: 1.83 },
          { text: "opera two weeks", start: 3.6 },
          { text: "before.", start: 5.43 },
        ],
        [
          { text: "Zaza’s green dress.", start: 0 },
        ],
        [
          { text: "The music.", start: 0 },
        ],
        [
          { text: "The beautiful White", start: 0 },
          { text: "Star on her", start: 2.07 },
          { text: "finger.", start: 3.66 },
        ],
        [
          { text: "No!", start: 0 },
        ],
        [
          { text: "They can’t steal", start: 0 },
          { text: "it!", start: 1.83 },
        ],
        [
          { text: "The train comes", start: 0 },
          { text: "and the men", start: 1.83 },
          { text: "get on.", start: 3.42 },
        ],
        [
          { text: "Marcel pulls down", start: 0 },
          { text: "his hat and", start: 1.95 },
          { text: "follows them.", start: 3.54 },
        ],
      ]),
      questions: [
        {
          question: "What do the men want to steal?",
          options: [
            { option: "They want to steal Marcel’s hat." },
            { option: "They want to steal a magazine from the station." },
            {
              option: "They want to steal Zaza Dupont’s diamond ring.",
              isCorrect: true,
            },
          ],
        },
        {
          question: "Why does Marcel follow them?",
          options: [
            { option: "He wants to go home to his boat." },
            {
              option: "He wants to stop them stealing the ring.",
              isCorrect: true,
            },
            { option: "He wants to buy a ticket for the opera." },
          ],
        },
      ],
      title: "Page 3",
      timestamp: "1:16",
      prose: `Marcel's mouth opens. “What?! Are the men going to steal Zaza Dupont's diamond?” He remembers an evening at the opera two weeks before. Zaza's green dress. The music. The beautiful White Star on her finger. No! They can't steal it! The train comes and the men get on. Marcel pulls down his hat and follows them.`,
      localMedia: `${localBase}/page-3.avif`,
      r2: `${imageBase}/page-3.avif`,
      imageAlt: "Zaza Dupont wearing the White Star at the opera.",
      mediaPosition: "left",
    },
    {
      id: "page-4",
      sentences: sentenceTracks("page-4", [
        [
          { text: "Half an hour", start: 0 },
          { text: "later he gets", start: 1.65 },
          { text: "off again at", start: 3.36 },
          { text: "La Mouette station.", start: 5.01 },
        ],
        [
          { text: "But there are", start: 0 },
          { text: "hundreds of people,", start: 1.71 },
          { text: "and Marcel loses", start: 4.12 },
          { text: "the two men.", start: 6.01 },
        ],
        [
          { text: "Then he sees", start: 0 },
          { text: "an old mouse.", start: 1.65 },
        ],
        [
          { text: "“Excuse me,” he", start: 0 },
          { text: "says.", start: 1.65 },
        ],
        [
          { text: "“Do you know", start: 0 },
          { text: "where Zaza Dupont", start: 1.59 },
          { text: "lives?”", start: 3.54 },
        ],
        [
          { text: "But when Marcel", start: 0 },
          { text: "finds Zaza’s house,", start: 1.83 },
          { text: "it is too", start: 4.18 },
          { text: "late.", start: 5.65 },
        ],
        [
          { text: "“Yes — two", start: 0 },
          { text: "men,” she is", start: 1.41 },
          { text: "telling the police", start: 2.94 },
          { text: "on the telephone.", start: 4.95 },
        ],
        [
          { text: "“And they’ve got", start: 0 },
          { text: "the White Star.”", start: 1.77 },
        ],
      ]),
      questions: [
        {
          question: "Why does Marcel lose the men?",
          options: [
            { option: "The men run into Zaza’s house." },
            {
              option: "There are hundreds of people at the station.",
              isCorrect: true,
            },
            { option: "The train is too fast for him." },
          ],
        },
        {
          question: "What does Zaza tell the police?",
          options: [
            {
              option: "She tells them that two men have stolen the White Star.",
              isCorrect: true,
            },
            { option: "She tells them that a mouse has her ring." },
            {
              option:
                "She tells them that the thieves have brought the ring back.",
            },
          ],
        },
      ],
      title: "Page 4",
      timestamp: "1:56",
      prose: `Half an hour later he gets off again at La Mouette station. But there are hundreds of people, and Marcel loses the two men. Then he sees an old mouse. “Excuse me,” he says. “Do you know where Zaza Dupont lives?” But when Marcel finds Zaza's house, it is too late. “Yes — two men,” she is telling the police on the telephone. “And they've got the White Star.”`,
      localMedia: `${localBase}/page-4.avif`,
      r2: `${imageBase}/page-4.avif`,
      imageAlt:
        "Marcel looking through the window while Zaza calls the police.",
      mediaPosition: "left",
    },
    {
      id: "page-5",
      sentences: sentenceTracks("page-5", [
        [
          { text: "At that moment", start: 0 },
          { text: "Marcel hears a", start: 1.77 },
          { text: "motor start.", start: 3.54 },
        ],
        [
          { text: "“Where’s that coming", start: 0 },
          { text: "from?” he thinks.", start: 2.01 },
        ],
        [
          { text: "Then he sees", start: 0 },
          { text: "something at the", start: 1.65 },
          { text: "end of the", start: 3.54 },
          { text: "road.", start: 5.07 },
        ],
        [
          { text: "It’s them!", start: 0 },
        ],
        [
          { text: "It’s the thieves", start: 0 },
          { text: "and they’re stealing", start: 1.83 },
          { text: "a car!", start: 3.9 },
        ],
        [
          { text: "He runs across", start: 0 },
          { text: "Zaza’s garden and", start: 1.77 },
          { text: "down the street.", start: 3.66 },
        ],
        [
          { text: "He can see", start: 0 },
          { text: "the car’s number-plate.", start: 1.53 },
        ],
        [
          { text: "It’s near.", start: 0 },
        ],
        [
          { text: "Very near.", start: 0 },
        ],
        [
          { text: "“Can I...?” he", start: 0 },
          { text: "thinks, and he", start: 1.41 },
          { text: "jumps.", start: 3.12 },
        ],
      ]),
      questions: [
        {
          question: "What are the thieves stealing?",
          options: [
            { option: "They are stealing a car.", isCorrect: true },
            { option: "They are stealing a boat." },
            { option: "They are stealing a magazine." },
          ],
        },
        {
          question: "How does Marcel follow their car?",
          options: [
            { option: "He runs behind the car all the way." },
            { option: "He takes the metro to the café." },
            {
              option: "He jumps onto its number-plate.",
              isCorrect: true,
            },
          ],
        },
      ],
      title: "Page 5",
      timestamp: "2:32",
      prose: `At that moment Marcel hears a motor start. “Where's that coming from?” he thinks. Then he sees something at the end of the road. It's them! It's the thieves and they're stealing a car! He runs across Zaza's garden and down the street. He can see the car's number-plate. It's near. Very near. “Can I...?” he thinks, and he jumps.`,
      localMedia: `${localBase}/page-5.avif`,
      r2: `${imageBase}/page-5.avif`,
      imageAlt: "The thieves escaping in a black car.",
      mediaPosition: "left",
    },
    {
      id: "page-6",
      sentences: sentenceTracks("page-6", [
        [
          { text: "Yes!", start: 0 },
        ],
        [
          { text: "Marcel sits on", start: 0 },
          { text: "the number-plate.", start: 1.77 },
        ],
        [
          { text: "“Good,” he thinks.", start: 0 },
        ],
        [
          { text: "Then, after a", start: 0 },
          { text: "second or two...", start: 1.65 },
        ],
        [
          { text: "“But what happens", start: 0 },
          { text: "now?”", start: 1.89 },
        ],
        [
          { text: "The thieves drive", start: 0 },
          { text: "across Paris very", start: 1.95 },
          { text: "fast.", start: 3.9 },
        ],
        [
          { text: "Marcel can hear", start: 0 },
          { text: "them in the", start: 1.83 },
          { text: "car.", start: 3.42 },
        ],
        [
          { text: "They are laughing", start: 0 },
          { text: "and talking.", start: 1.95 },
        ],
        [
          { text: "But Marcel is", start: 0 },
          { text: "not laughing.", start: 1.71 },
        ],
        [
          { text: "He is very,", start: 0 },
          { text: "very angry.", start: 1.93 },
        ],
        [
          { text: "After half an", start: 0 },
          { text: "hour the car", start: 1.71 },
          { text: "stops next to", start: 3.36 },
          { text: "a café.", start: 5.07 },
        ],
      ]),
      questions: [
        {
          question: "Where is Marcel sitting?",
          options: [
            { option: "He is sitting on the car’s roof." },
            { option: "He is sitting under the car’s seat." },
            {
              option: "He is sitting on the car’s number-plate.",
              isCorrect: true,
            },
          ],
        },
        {
          question: "Where does the car stop?",
          options: [
            { option: "It stops next to the opera house." },
            { option: "It stops next to a café.", isCorrect: true },
            { option: "It stops next to Zaza’s house." },
          ],
        },
      ],
      title: "Page 6",
      timestamp: "3:11",
      prose: `Yes! Marcel sits on the number-plate. “Good,” he thinks. Then, after a second or two... “But what happens now?” The thieves drive across Paris very fast. Marcel can hear them in the car. They are laughing and talking. But Marcel is not laughing. He is very, very angry. After half an hour the car stops next to a café.`,
      localMedia: `${localBase}/page-6.avif`,
      r2: `${imageBase}/page-6.avif`,
      imageAlt: "The thieves arriving at a Paris café.",
      mediaPosition: "left",
    },
    {
      id: "page-7",
      sentences: sentenceTracks("page-7", [
        [
          { text: "It is late", start: 0 },
          { text: "and the café", start: 1.53 },
          { text: "is quiet.", start: 3.12 },
        ],
        [
          { text: "In one corner", start: 0 },
          { text: "there is a", start: 1.71 },
          { text: "woman.", start: 3.24 },
        ],
        [
          { text: "The thieves sit", start: 0 },
          { text: "at her table.", start: 1.83 },
        ],
        [
          { text: "Marcel sits under", start: 0 },
          { text: "the table and", start: 1.95 },
          { text: "listens.", start: 3.66 },
        ],
        [
          { text: "“Have you got", start: 0 },
          { text: "it?” the woman", start: 1.65 },
          { text: "asks.", start: 3.3 },
        ],
        [
          { text: "The tall man", start: 0 },
          { text: "takes a box", start: 1.65 },
          { text: "from his jacket.", start: 3.24 },
        ],
        [
          { text: "Then he opens", start: 0 },
          { text: "it.", start: 1.71 },
        ],
        [
          { text: "“Look,” he says.", start: 0 },
        ],
        [
          { text: "“Ahhh!”", start: 0 },
        ],
        [
          { text: "The woman puts", start: 0 },
          { text: "a hand to", start: 1.77 },
          { text: "her mouth.", start: 3.24 },
        ],
        [
          { text: "“What a beautiful", start: 0 },
          { text: "diamond!”", start: 1.89 },
        ],
        [
          { text: "“This is it,”", start: 0 },
          { text: "thinks Marcel.", start: 1.53 },
        ],
        [
          { text: "“This is the", start: 0 },
          { text: "moment.”", start: 1.59 },
        ],
      ]),
      questions: [
        {
          question: "Where are the thieves sitting?",
          options: [
            {
              option: "They are sitting at the woman’s table in the corner.",
              isCorrect: true,
            },
            { option: "They are sitting at a table near the door." },
            { option: "They are sitting outside the café." },
          ],
        },
        {
          question: "Who is with them?",
          options: [
            { option: "A waiter is with them." },
            { option: "A woman is with them.", isCorrect: true },
            { option: "Zaza Dupont is with them." },
          ],
        },
        {
          question: "What is inside the box?",
          options: [
            { option: "A magazine is inside the box." },
            { option: "Some soap is inside the box." },
            { option: "The White Star is inside the box.", isCorrect: true },
          ],
        },
      ],
      title: "Page 7",
      timestamp: "3:48",
      prose: `It is late and the café is quiet. In one corner there is a woman. The thieves sit at her table. Marcel sits under the table and listens. “Have you got it?” the woman asks. The tall man takes a box from his jacket. Then he opens it. “Look,” he says. “Ahhh!” The woman puts a hand to her mouth. “What a beautiful diamond!” “This is it,” thinks Marcel. “This is the moment.”`,
      localMedia: `${localBase}/page-7.avif`,
      r2: `${imageBase}/page-7.avif`,
      imageAlt: "The thieves showing the White Star to a woman in the café.",
      mediaPosition: "left",
    },
    {
      id: "page-8",
      sentences: sentenceTracks("page-8", [
        [
          { text: "He bites the", start: 0 },
          { text: "tall man’s leg", start: 1.65 },
          { text: "very hard.", start: 3.36 },
        ],
        [
          { text: "“Aiiieee!”", start: 0 },
        ],
        [
          { text: "The tall man", start: 0 },
          { text: "throws up his", start: 1.65 },
          { text: "arms.", start: 3.36 },
        ],
        [
          { text: "The box and", start: 0 },
          { text: "the White Star", start: 1.59 },
          { text: "fly across the", start: 3.36 },
          { text: "room.", start: 5.13 },
        ],
        [
          { text: "“What’s that on", start: 0 },
          { text: "the floor?” one", start: 1.71 },
          { text: "waiter asks.", start: 3.42 },
        ],
        [
          { text: "“I don’t know,”", start: 0 },
          { text: "says another.", start: 1.59 },
        ],
        [
          { text: "“Is it...? No,", start: 0 },
          { text: "it can’t be", start: 1.81 },
          { text: "a diam...”", start: 3.34 },
        ],
        [
          { text: "But before he", start: 0 },
          { text: "can finish, Marcel", start: 1.71 },
          { text: "runs across the", start: 3.66 },
          { text: "room.", start: 5.49 },
        ],
        [
          { text: "He puts the", start: 0 },
          { text: "White Star around", start: 1.59 },
          { text: "his neck.", start: 3.54 },
        ],
        [
          { text: "Then he runs", start: 0 },
          { text: "to the door.", start: 1.65 },
        ],
      ]),
      questions: [
        {
          question: "How does Marcel make the man drop the White Star?",
          options: [
            { option: "He shouts at the tall man." },
            { option: "He bites the tall man’s leg.", isCorrect: true },
            { option: "He pushes the box off the table." },
          ],
        },
        {
          question: "What does Marcel do with the ring?",
          options: [
            {
              option: "He puts it around his neck and runs to the door.",
              isCorrect: true,
            },
            {
              option: "He puts it in his hat and waits under the table.",
            },
            { option: "He gives it back to the woman." },
          ],
        },
      ],
      title: "Page 8",
      timestamp: "4:30",
      prose: `He bites the tall man's leg very hard. “Aiiieee!” The tall man throws up his arms. The box and the White Star fly across the room. “What's that on the floor?” one waiter asks. “I don't know,” says another. “Is it...? No, it can't be a diam...” But before he can finish, Marcel runs across the room. He puts the White Star around his neck. Then he runs to the door.`,
    },
    {
      id: "page-9",
      sentences: sentenceTracks("page-9", [
        [
          { text: "The thieves jump", start: 0 },
          { text: "up and follow", start: 1.89 },
          { text: "him.", start: 3.6 },
        ],
        [
          { text: "Suddenly, there are", start: 0 },
          { text: "tables and chairs", start: 2.01 },
          { text: "everywhere.", start: 3.96 },
        ],
        [
          { text: "“What’s happening?” an", start: 0 },
          { text: "old man asks.", start: 2.01 },
        ],
        [
          { text: "“I don’t know,”", start: 0 },
          { text: "his wife answers.", start: 1.59 },
        ],
        [
          { text: "“Who can understand", start: 0 },
          { text: "young people these", start: 2.01 },
          { text: "days?”", start: 4.02 },
        ],
        [
          { text: "“Stop that mouse!”", start: 0 },
          { text: "says the tall", start: 1.83 },
          { text: "man.", start: 3.54 },
        ],
        [
          { text: "“Shut the door!”", start: 0 },
          { text: "says the short", start: 1.71 },
          { text: "one.", start: 3.48 },
        ],
        [
          { text: "But they are", start: 0 },
          { text: "too late.", start: 1.65 },
        ],
        [
          { text: "Marcel runs out", start: 0 },
          { text: "of the café", start: 1.83 },
          { text: "and does not", start: 3.36 },
          { text: "look back.", start: 5.01 },
        ],
      ]),
      questions: [
        {
          question: "Who follows Marcel?",
          options: [
            { option: "The waiters follow him." },
            { option: "The police follow him." },
            { option: "The thieves follow him.", isCorrect: true },
          ],
        },
        {
          question: "Does he escape from the café?",
          options: [
            { option: "No, he does not." },
            { option: "Yes, he does.", isCorrect: true },
          ],
        },
      ],
      title: "Page 9",
      timestamp: "5:15",
      prose: `The thieves jump up and follow him. Suddenly, there are tables and chairs everywhere. “What's happening?” an old man asks. “I don't know,” his wife answers. “Who can understand young people these days?” “Stop that mouse!” says the tall man. “Shut the door!” says the short one. But they are too late. Marcel runs out of the café and does not look back.`,
      localMedia: `${localBase}/page-8-9.avif`,
      r2: `${imageBase}/page-8-9.avif`,
      imageAlt: "Marcel escaping through the crowded café with the White Star.",
      mediaPosition: "bottom",
    },
    {
      id: "page-10",
      sentences: sentenceTracks("page-10", [
        [
          { text: "After ten minutes", start: 0 },
          { text: "he stops.", start: 1.95 },
        ],
        [
          { text: "There is nobody", start: 0 },
          { text: "following him, but...", start: 1.83 },
          { text: "where is he?", start: 4.13 },
        ],
        [
          { text: "Marcel looks right", start: 0 },
          { text: "and left.", start: 2.01 },
        ],
        [
          { text: "Then he sees", start: 0 },
          { text: "a big, white", start: 1.65 },
          { text: "church.", start: 3.24 },
        ],
        [
          { text: "“Ah! — the", start: 0 },
          { text: "Sacré Coeur,” he", start: 1.35 },
          { text: "thinks.", start: 3.06 },
        ],
        [
          { text: "“Now I know", start: 0 },
          { text: "where I am.”", start: 1.53 },
        ],
        [
          { text: "It is late", start: 0 },
          { text: "and there are", start: 1.53 },
          { text: "no metro trains,", start: 3.24 },
          { text: "but Marcel is", start: 5.47 },
          { text: "not tired.", start: 7.18 },
        ],
        [
          { text: "He walks back", start: 0 },
          { text: "to Zaza’s house.", start: 1.71 },
        ],
        [
          { text: "When he gets", start: 0 },
          { text: "there, she is", start: 1.65 },
          { text: "asleep in bed.", start: 3.3 },
        ],
      ]),
      questions: [
        {
          question: "What church does Marcel see?",
          options: [
            { option: "He sees the Sacré Coeur.", isCorrect: true },
            { option: "He sees Notre-Dame." },
            { option: "He sees the church at the Louvre." },
          ],
        },
        {
          question: "Where does he go next?",
          options: [
            { option: "He goes back to the café." },
            { option: "He takes the metro to his boat." },
            {
              option: "He walks back to Zaza’s house.",
              isCorrect: true,
            },
          ],
        },
      ],
      title: "Page 10",
      timestamp: "5:58",
      prose: `After ten minutes he stops. There is nobody following him, but... where is he? Marcel looks right and left. Then he sees a big, white church. “Ah! — the Sacré Coeur,” he thinks. “Now I know where I am.” It is late and there are no metro trains, but Marcel is not tired. He walks back to Zaza's house. When he gets there, she is asleep in bed.`,
      localMedia: `${localBase}/page-10.avif`,
      r2: `${imageBase}/page-10.avif`,
      imageAlt: "Marcel entering Zaza's bedroom while she sleeps.",
      mediaPosition: "left",
    },
    {
      id: "page-11",
      sentences: sentenceTracks("page-11", [
        [
          { text: "There is a", start: 0 },
          { text: "table next to", start: 1.53 },
          { text: "the window.", start: 3.24 },
        ],
        [
          { text: "On it, Marcel", start: 0 },
          { text: "can see lots", start: 1.65 },
          { text: "of photographs, boxes,", start: 3.3 },
          { text: "and perfume bottles.", start: 5.83 },
        ],
        [
          { text: "He runs across", start: 0 },
          { text: "the floor and", start: 1.77 },
          { text: "up one leg", start: 3.48 },
          { text: "of the table.", start: 5.01 },
        ],
        [
          { text: "“Now...” he thinks,", start: 0 },
          { text: "“...it’s time to", start: 2.11 },
          { text: "take off the", start: 3.7 },
          { text: "White Star. In", start: 5.35 },
          { text: "the morning Zaza", start: 7.06 },
          { text: "is going to", start: 8.95 },
          { text: "be very...”", start: 10.54 },
        ],
        [
          { text: "Then Marcel stops.", start: 0 },
        ],
        [
          { text: "Oh, no!", start: 0 },
        ],
        [
          { text: "He can’t take", start: 0 },
          { text: "the ring off.", start: 1.65 },
        ],
        [
          { text: "He pulls and", start: 0 },
          { text: "pulls, but nothing", start: 1.65 },
          { text: "happens.", start: 3.6 },
        ],
      ]),
      questions: [
        {
          question: "What does Marcel try to remove?",
          options: [
            { option: "He tries to remove a photograph from the table." },
            {
              option: "He tries to remove the White Star from his neck.",
              isCorrect: true,
            },
            {
              option: "He tries to remove a perfume bottle from the table.",
            },
          ],
        },
        {
          question: "Why does he have a problem?",
          options: [
            { option: "The ring will not come off.", isCorrect: true },
            { option: "The soap is too wet." },
            { option: "Zaza wakes up and sees him." },
          ],
        },
      ],
      title: "Page 11",
      timestamp: "6:39",
      prose: `There is a table next to the window. On it, Marcel can see lots of photographs, boxes, and perfume bottles. He runs across the floor and up one leg of the table. “Now...” he thinks, “...it's time to take off the White Star. In the morning Zaza is going to be very...” Then Marcel stops. Oh, no! He can't take the ring off. He pulls and pulls, but nothing happens.`,
      localMedia: `${localBase}/page-11.avif`,
      r2: `${imageBase}/page-11.avif`,
      imageAlt: "Marcel on Zaza's dressing table trying to remove the ring.",
      mediaPosition: "left",
    },
    {
      id: "page-12",
      sentences: sentenceTracks("page-12", [
        [
          { text: "“Now what?” he", start: 0 },
          { text: "thinks.", start: 1.59 },
        ],
        [
          { text: "Then...", start: 0 },
        ],
        [
          { text: "“Of course! Some", start: 0 },
          { text: "soap!”", start: 1.77 },
        ],
        [
          { text: "He runs down", start: 0 },
          { text: "the table leg", start: 1.65 },
          { text: "and across the", start: 3.36 },
          { text: "floor.", start: 5.13 },
        ],
        [
          { text: "Zaza’s bathroom door", start: 0 },
          { text: "is open.", start: 2.07 },
        ],
        [
          { text: "Marcel goes in", start: 0 },
          { text: "and looks up.", start: 1.77 },
        ],
        [
          { text: "A soap dish", start: 0 },
          { text: "is above his", start: 1.59 },
          { text: "head.", start: 3.24 },
        ],
        [
          { text: "Ten seconds later", start: 0 },
          { text: "he is sitting", start: 1.95 },
          { text: "in it.", start: 3.66 },
        ],
        [
          { text: "He puts some", start: 0 },
          { text: "soap on his", start: 1.65 },
          { text: "neck.", start: 3.24 },
        ],
        [
          { text: "Then he closes", start: 0 },
          { text: "his eyes and", start: 1.77 },
          { text: "pulls again.", start: 3.42 },
        ],
        [
          { text: "Yes!", start: 0 },
        ],
        [
          { text: "This time the", start: 0 },
          { text: "diamond ring comes", start: 1.71 },
          { text: "off!", start: 3.72 },
        ],
      ]),
      questions: [
        {
          question: "What does Marcel use to remove the ring?",
          options: [
            { option: "He uses some water from the bathroom." },
            { option: "He uses a perfume bottle." },
            { option: "He uses some soap.", isCorrect: true },
          ],
        },
        {
          question: "Does it work?",
          options: [
            { option: "Yes, it does.", isCorrect: true },
            { option: "No, it does not." },
          ],
        },
      ],
      title: "Page 12",
      timestamp: "7:20",
      prose: `“Now what?” he thinks. Then... “Of course! Some soap!” He runs down the table leg and across the floor. Zaza's bathroom door is open. Marcel goes in and looks up. A soap dish is above his head. Ten seconds later he is sitting in it. He puts some soap on his neck. Then he closes his eyes and pulls again. Yes! This time the diamond ring comes off!`,
      localMedia: `${localBase}/page-12.avif`,
      r2: `${imageBase}/page-12.avif`,
      imageAlt: "Marcel using soap to remove the diamond ring.",
      mediaPosition: "left",
    },
    {
      id: "page-13",
      sentences: sentenceTracks("page-13", [
        [
          { text: "In the morning", start: 0 },
          { text: "Zaza finds the", start: 1.77 },
          { text: "White Star.", start: 3.54 },
        ],
        [
          { text: "It is on", start: 0 },
          { text: "her bedroom table", start: 1.41 },
          { text: "between two perfume", start: 3.36 },
          { text: "bottles.", start: 5.43 },
        ],
        [
          { text: "“But... I don’t", start: 0 },
          { text: "understand,” she says.", start: 1.53 },
        ],
        [
          { text: "“Thieves don’t bring", start: 0 },
          { text: "things back. How...?”", start: 2.01 },
        ],
        [
          { text: "She looks at", start: 0 },
          { text: "the ring.", start: 1.65 },
        ],
        [
          { text: "Then she looks", start: 0 },
          { text: "at her face", start: 1.77 },
          { text: "in the mirror.", start: 3.36 },
        ],
        [
          { text: "Then she looks", start: 0 },
          { text: "at the ring", start: 1.77 },
          { text: "again.", start: 3.36 },
        ],
        [
          { text: "“And why is", start: 0 },
          { text: "there soap on", start: 1.53 },
          { text: "it?”", start: 3.24 },
        ],
        [
          { text: "She telephones the", start: 0 },
          { text: "police.", start: 2.01 },
        ],
      ]),
      questions: [
        {
          question: "Where does Zaza find the White Star?",
          options: [
            {
              option:
                "She finds it on her bedroom table between two perfume bottles.",
              isCorrect: true,
            },
            { option: "She finds it in her bathroom near the soap." },
            { option: "She finds it in the pocket of her green dress." },
          ],
        },
        {
          question: "What does Zaza do after she finds the White Star?",
          options: [
            { option: "She telephones the police.", isCorrect: true },
            { option: "She goes to the café to look for the thieves." },
            { option: "She puts the ring back on the table." },
          ],
        },
      ],
      title: "Page 13",
      timestamp: "8:02",
      prose: `In the morning Zaza finds the White Star. It is on her bedroom table between two perfume bottles. “But... I don't understand,” she says. “Thieves don't bring things back. How...?” She looks at the ring. Then she looks at her face in the mirror. Then she looks at the ring again. “And why is there soap on it?” She telephones the police.`,
      localMedia: `${localBase}/page-13.avif`,
      r2: `${imageBase}/page-13.avif`,
      imageAlt: "Zaza finding the White Star on her bedroom table.",
      mediaPosition: "left",
    },
    {
      id: "page-14",
      sentences: sentenceTracks("page-14", [
        [
          { text: "Next day, Zaza’s", start: 0 },
          { text: "story is in", start: 1.77 },
          { text: "all the newspapers.", start: 3.36 },
        ],
        [
          { text: "“Opera star’s £1,000,000", start: 0 },
          { text: "ring is safe”", start: 4.17 },
          { text: "says one.", start: 5.82 },
        ],
        [
          { text: "“Thieves bring back", start: 0 },
          { text: "Dupont diamond” says", start: 2.01 },
          { text: "another.", start: 4.08 },
        ],
        [
          { text: "“Now police ask,", start: 0 },
          { text: "‘Why?’”", start: 2.17 },
        ],
        [
          { text: "And there are", start: 0 },
          { text: "lots of photos", start: 1.71 },
          { text: "of Zaza with", start: 3.48 },
          { text: "the White Star.", start: 5.13 },
        ],
        [
          { text: "At home.", start: 0 },
        ],
        [
          { text: "At the opera", start: 0 },
          { text: "house.", start: 1.65 },
        ],
        [
          { text: "Standing in front", start: 0 },
          { text: "of the Eiffel", start: 1.95 },
          { text: "Tower.", start: 3.66 },
        ],
        [
          { text: "She looks very", start: 0 },
          { text: "happy in all", start: 1.77 },
          { text: "of them.", start: 3.42 },
        ],
      ]),
      questions: [
        {
          question: "What do the newspapers say?",
          options: [
            {
              option: "They say that Zaza has lost her ring at the opera.",
            },
            {
              option:
                "They say that the ring is safe and the thieves have brought it back.",
              isCorrect: true,
            },
            {
              option: "They say that the police have found the two thieves.",
            },
          ],
        },
        {
          question: "How does Zaza look in the photos?",
          options: [
            { option: "She looks very tired." },
            { option: "She looks angry and afraid." },
            { option: "She looks very happy.", isCorrect: true },
          ],
        },
      ],
      title: "Page 14",
      timestamp: "8:38",
      prose: `Next day, Zaza's story is in all the newspapers. “Opera star's £1,000,000 ring is safe” says one. “Thieves bring back Dupont diamond” says another. “Now police ask, ‘Why?’” And there are lots of photos of Zaza with the White Star. At home. At the opera house. Standing in front of the Eiffel Tower. She looks very happy in all of them.`,
    },
    {
      id: "page-15",
      sentences: sentenceTracks("page-15", [
        [
          { text: "Marcel is happy,", start: 0 },
          { text: "too.", start: 2.23 },
        ],
        [
          { text: "Back on his", start: 0 },
          { text: "boat, he reads", start: 1.59 },
          { text: "the newspaper stories.", start: 3.3 },
        ],
        [
          { text: "Then he looks", start: 0 },
          { text: "in the mirror.", start: 1.71 },
        ],
        [
          { text: "There is a", start: 0 },
          { text: "thin, red line", start: 1.53 },
          { text: "on his neck.", start: 3.24 },
        ],
        [
          { text: "“What a night!”", start: 0 },
          { text: "he says.", start: 1.65 },
        ],
        [
          { text: "After that, he", start: 0 },
          { text: "washes, has breakfast", start: 1.71 },
          { text: "and opens the", start: 3.84 },
          { text: "window.", start: 5.55 },
        ],
        [
          { text: "It is a", start: 0 },
          { text: "beautiful, warm morning.", start: 1.35 },
        ],
        [
          { text: "Marcel looks up", start: 0 },
          { text: "at the blue", start: 1.83 },
          { text: "sky and smiles.", start: 3.42 },
        ],
        [
          { text: "“Now...” he thinks,", start: 0 },
          { text: "“what’s going to", start: 2.11 },
          { text: "happen today?”", start: 3.88 },
        ],
      ]),
      questions: [
        {
          question: "What is on Marcel’s neck?",
          options: [
            {
              option: "There is a thin red line on his neck.",
              isCorrect: true,
            },
            { option: "There is some soap on his neck." },
            { option: "There is a diamond ring on his neck." },
          ],
        },
        {
          question: "What does he wonder about?",
          options: [
            { option: "He wonders where the thieves are now." },
            {
              option: "He wonders what is going to happen that day.",
              isCorrect: true,
            },
            { option: "He wonders who has his newspaper." },
          ],
        },
      ],
      title: "Page 15",
      timestamp: "9:13",
      prose: `Marcel is happy, too. Back on his boat, he reads the newspaper stories. Then he looks in the mirror. There is a thin, red line on his neck. “What a night!” he says. After that, he washes, has breakfast and opens the window. It is a beautiful, warm morning. Marcel looks up at the blue sky and smiles. “Now...” he thinks, “what's going to happen today?”`,
      localMedia: `${localBase}/page-14-15.avif`,
      r2: `${imageBase}/page-14-15.avif`,
      imageAlt: "Marcel relaxing on his boat after returning the White Star.",
      mediaPosition: "bottom",
    },
    {
      id: "retell-the-story",
      title: "Retell the Story",
      retell: {
        cards: [
          {
            img: `${imageBase}/page-1.avif`,
            alt: "Marcel leaving his home on an old boat in Paris.",
            summary:
              "Marcel is a French mouse and he lives on an old boat in Paris.",
          },
          {
            img: `${imageBase}/page-2.avif`,
            alt: "Two suspicious men reading a magazine at the Louvre station.",
            summary:
              "At the metro station, Marcel hears two men talking about Zaza’s diamond ring.",
          },
          {
            img: `${imageBase}/page-3.avif`,
            alt: "Zaza Dupont wearing the White Star at the opera.",
            summary:
              "Marcel remembers the White Star and follows the two men onto the train.",
          },
          {
            img: `${imageBase}/page-4.avif`,
            alt: "Marcel looking through the window while Zaza calls the police.",
            summary:
              "Marcel loses the men, and Zaza is already telephoning the police.",
          },
          {
            img: `${imageBase}/page-5.avif`,
            alt: "The thieves escaping in a black car.",
            summary:
              "Marcel sees the thieves stealing a car and jumps onto its number-plate.",
          },
          {
            img: `${imageBase}/page-6.avif`,
            alt: "The thieves arriving at a Paris café.",
            summary:
              "Marcel rides on the number-plate until the car stops next to a café.",
          },
          {
            img: `${imageBase}/page-7.avif`,
            alt: "The thieves showing the White Star to a woman in the café.",
            summary: "In the café, the thieves show the White Star to a woman.",
          },
          {
            img: `${imageBase}/page-8-9.avif`,
            alt: "Marcel escaping through the crowded café with the White Star.",
            summary:
              "Marcel bites the man’s leg, takes the White Star and runs out of the café.",
          },
          {
            img: `${imageBase}/page-10.avif`,
            alt: "Marcel entering Zaza's bedroom while she sleeps.",
            summary:
              "Marcel sees the Sacré Coeur and walks back to Zaza’s house.",
          },
          {
            img: `${imageBase}/page-11.avif`,
            alt: "Marcel on Zaza's dressing table trying to remove the ring.",
            summary:
              "Marcel climbs onto Zaza’s table, but he cannot take the ring off.",
          },
          {
            img: `${imageBase}/page-12.avif`,
            alt: "Marcel using soap to remove the diamond ring.",
            summary:
              "Marcel uses soap, and the diamond ring comes off his neck.",
          },
          {
            img: `${imageBase}/page-13.avif`,
            alt: "Zaza finding the White Star on her bedroom table.",
            summary:
              "In the morning, Zaza finds the White Star and telephones the police.",
          },
          {
            img: `${imageBase}/page-14-15.avif`,
            alt: "Marcel relaxing on his boat after returning the White Star.",
            summary:
              "The newspapers say the ring is safe, and Marcel reads the story on his boat.",
          },
        ],
      },
    },
  ] satisfies AudiobookSection[],
};
