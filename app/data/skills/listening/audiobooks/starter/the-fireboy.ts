import { createSentenceTracks } from "../sentence-tracks";
import type { AudiobookSection } from "./a-new-zealand-adventure";

const imageBase =
  "/media/images/skills/listening/audiobooks/starter/the-fireboy";
const localBase =
  "local-media/images/skills/listening/audiobooks/starter/the-fireboy";

const audioBase =
  "/media/audio/skills/listening/audiobooks/starter/the-fireboy";
const sentenceTracks = createSentenceTracks(audioBase);

export const theFireboy = {
  slug: "the-fireboy",
  title: "The Fireboy",
  audio: "",
  sections: [
    {
      id: "summary",
      title: "Summary",
      prose: "This is the story of Hapu, who lives in Ancient Egypt. Hapu works with his father, a goldsmith. They work long, hard hours making gold tables and chairs, but they are poor. Then one day Hapu has an idea that will change their lives: he decides to make a beautiful gold necklace for Queen Cleopatra.",
      localMedia: `${localBase}/cover.avif`,
      r2: `${imageBase}/cover.avif`,
      imageAlt: "Cover of The Fireboy.",
      mediaPosition: "left",
    },
    {
      id: "page-1",
      sentences: sentenceTracks("page-1", [
        [
          { text: "This is the", start: 0 },
          { text: "story of Hapu.", start: 1.59 },
        ],
        [
          { text: "He lives in", start: 0 },
          { text: "Ancient Egypt at", start: 1.59 },
          { text: "the time of", start: 3.48 },
          { text: "Queen Cleopatra.", start: 5.07 },
        ],
        [
          { text: "His father, Bak,", start: 0 },
          { text: "has a small", start: 2.17 },
          { text: "factory.", start: 3.76 },
        ],
        [
          { text: "He makes gold", start: 0 },
          { text: "tables and chairs.", start: 1.71 },
        ],
        [
          { text: "Hapu helps him.", start: 0 },
        ],
        [
          { text: "He is a", start: 0 },
          { text: "“fireboy”.", start: 1.35 },
        ],
        [
          { text: "Every day he", start: 0 },
          { text: "pushes a long", start: 1.65 },
          { text: "handle up and", start: 3.36 },
          { text: "down.", start: 5.07 },
        ],
        [
          { text: "The work is", start: 0 },
          { text: "hot and very", start: 1.59 },
          { text: "hard.", start: 3.24 },
        ],
        [
          { text: "But what can", start: 0 },
          { text: "he and his", start: 1.65 },
          { text: "father do?", start: 3.18 },
        ],
        [
          { text: "They are poor", start: 0 },
          { text: "people.", start: 1.71 },
        ],
        [
          { text: "They need to", start: 0 },
          { text: "make money.", start: 1.65 },
        ],
      ]),
      questions: [
        {
          question: "Where does Hapu live?",
          options: [
            { option: "He lives in Ancient Rome." },
            { option: "He lives in Ancient Egypt.", isCorrect: true },
            { option: "He lives in Ancient Greece." },
          ],
        },
        {
          question: "What work does he do?",
          options: [
            { option: "He is a teacher at the palace." },
            {
              option: "He is a fireboy in his father’s factory.",
              isCorrect: true,
            },
          ],
        },
        {
          question: "Why must he and his father work hard?",
          options: [
            { option: "They want to build a bigger factory." },
            { option: "They owe money to Queen Cleopatra." },
            { option: "They are poor and need money.", isCorrect: true },
          ],
        },
      ],
      title: "Page 1",
      prose: `This is the story of Hapu. He lives in Ancient Egypt at the time of Queen Cleopatra. His father, Bak, has a small factory. He makes gold tables and chairs. Hapu helps him. He is a “fireboy”. Every day he pushes a long handle up and down. The work is hot and very hard. But what can he and his father do? They are poor people. They need to make money.`,
      localMedia: `${localBase}/page-1.avif`,
      r2: `${imageBase}/page-1.avif`,
      imageAlt: "Hapu working as a fireboy in his father's factory.",
      mediaPosition: "left",
    },
    {
      id: "page-2",
      sentences: sentenceTracks("page-2", [
        [
          { text: "Every evening they", start: 0 },
          { text: "sit beside the", start: 2.01 },
          { text: "Nile.", start: 3.78 },
        ],
        [
          { text: "Bak talks to", start: 0 },
          { text: "his son about", start: 1.65 },
          { text: "the factory, tomorrow’s", start: 3.36 },
          { text: "work—everything.", start: 5.55 },
        ],
        [
          { text: "“One day we’re", start: 0 },
          { text: "going to be", start: 1.65 },
          { text: "very rich,” he", start: 3.24 },
          { text: "tells Hapu.", start: 4.89 },
        ],
        [
          { text: "“Are we?”", start: 0 },
        ],
        [
          { text: "The fireboy looks", start: 0 },
          { text: "into his father’s", start: 1.95 },
          { text: "tired eyes.", start: 3.84 },
        ],
        [
          { text: "“Yes,” Bak smiles.", start: 0 },
        ],
        [
          { text: "“I don’t know", start: 0 },
          { text: "how and I", start: 1.59 },
          { text: "don’t know when,", start: 3.06 },
          { text: "but we are.”", start: 5.23 },
        ],
        [
          { text: "Then he stands", start: 0 },
          { text: "up.", start: 1.77 },
        ],
        [
          { text: "“Come on,” he", start: 0 },
          { text: "says.", start: 1.53 },
        ],
        [
          { text: "“It’s late. Let’s", start: 0 },
          { text: "go home.”", start: 1.71 },
        ],
      ]),
      questions: [
        {
          question: "Where do Hapu and Bak sit every evening?",
          options: [
            { option: "They sit beside the Nile.", isCorrect: true },
            { option: "They sit in the palace." },
            { option: "They sit in the market." },
          ],
        },
        {
          question: "What does Bak say about their future?",
          options: [
            { option: "He says they will never have money." },
            {
              option: "He says they are going to be very rich.",
              isCorrect: true,
            },
          ],
        },
      ],
      title: "Page 2",
      timestamp: "0:52",
      prose: `Every evening they sit beside the Nile. Bak talks to his son about the factory, tomorrow's work—everything. “One day we're going to be very rich,” he tells Hapu. “Are we?” The fireboy looks into his father's tired eyes. “Yes,” Bak smiles. “I don't know how and I don't know when, but we are.” Then he stands up. “Come on,” he says. “It's late. Let's go home.”`,
      localMedia: `${localBase}/page-2.avif`,
      r2: `${imageBase}/page-2.avif`,
      imageAlt: "Hapu and Bak talking beside the Nile.",
      mediaPosition: "left",
    },
    {
      id: "page-3",
      sentences: sentenceTracks("page-3", [
        [
          { text: "Three days later", start: 0 },
          { text: "Hapu and Bak", start: 1.89 },
          { text: "are making a", start: 3.54 },
          { text: "table.", start: 5.19 },
        ],
        [
          { text: "It is very", start: 0 },
          { text: "hot in the", start: 1.53 },
          { text: "room.", start: 3.06 },
        ],
        [
          { text: "Suddenly, Bak stops", start: 0 },
          { text: "work.", start: 2.01 },
        ],
        [
          { text: "“What is it,", start: 0 },
          { text: "Father?” Hapu asks.", start: 1.93 },
        ],
        [
          { text: "“Is something wrong?”", start: 0 },
        ],
        [
          { text: "“I don’t know,”", start: 0 },
          { text: "Bak answers.", start: 1.59 },
        ],
        [
          { text: "He closes his", start: 0 },
          { text: "eyes.", start: 1.71 },
        ],
        [
          { text: "“It’s my head.", start: 0 },
          { text: "I can’t...”", start: 1.94 },
        ],
        [
          { text: "And then he", start: 0 },
          { text: "falls on the", start: 1.59 },
          { text: "ground.", start: 3.24 },
        ],
        [
          { text: "“Father!”", start: 0 },
        ],
        [
          { text: "Hapu runs to", start: 0 },
          { text: "Bak and puts", start: 1.65 },
          { text: "one hand under", start: 3.3 },
          { text: "his head.", start: 5.07 },
        ],
        [
          { text: "“Father—are you all", start: 0 },
          { text: "right?”", start: 1.95 },
        ],
      ]),
      questions: [
        {
          question: "What happens to Bak while he is working?",
          options: [
            { option: "He falls asleep at the table." },
            {
              option: "He feels ill and falls to the ground.",
              isCorrect: true,
            },
            { option: "He leaves the factory to find a doctor." },
          ],
        },
        {
          question: "How does Hapu help him?",
          options: [
            {
              option: "He runs to him and puts a hand under his head.",
              isCorrect: true,
            },
            { option: "He carries him home on his back." },
          ],
        },
      ],
      title: "Page 3",
      timestamp: "1:44",
      prose: `Three days later Hapu and Bak are making a table. It is very hot in the room. Suddenly, Bak stops work. “What is it, Father?” Hapu asks. “Is something wrong?” “I don't know,” Bak answers. He closes his eyes. “It's my head. I can't...” And then he falls on the ground. “Father!” Hapu runs to Bak and puts one hand under his head. “Father—are you all right?”`,
      localMedia: `${localBase}/page-3.avif`,
      r2: `${imageBase}/page-3.avif`,
      imageAlt: "Hapu helping Bak after he falls in the factory.",
      mediaPosition: "left",
    },
    {
      id: "page-4",
      sentences: sentenceTracks("page-4", [
        [
          { text: "The next day", start: 0 },
          { text: "Bak stays in", start: 1.65 },
          { text: "bed.", start: 3.3 },
        ],
        [
          { text: "“I’m sorry, Hapu,”", start: 0 },
          { text: "he says.", start: 1.71 },
        ],
        [
          { text: "“I want to", start: 0 },
          { text: "work but I", start: 1.47 },
          { text: "can’t. I’m ill.”", start: 3 },
        ],
        [
          { text: "Hapu is very", start: 0 },
          { text: "sad.", start: 1.65 },
        ],
        [
          { text: "“Father works too", start: 0 },
          { text: "hard,” he thinks.", start: 1.89 },
        ],
        [
          { text: "“That’s why he’s", start: 0 },
          { text: "ill. We need", start: 1.71 },
          { text: "more money—but what", start: 3.3 },
          { text: "can I do?”", start: 5.31 },
        ],
        [
          { text: "Then he has", start: 0 },
          { text: "an idea.", start: 1.59 },
        ],
        [
          { text: "“Of course!” he", start: 0 },
          { text: "thinks.", start: 1.65 },
        ],
        [
          { text: "“I must make", start: 0 },
          { text: "something for somebody", start: 1.59 },
          { text: "very rich. Somebody", start: 3.84 },
          { text: "like... the Queen!”", start: 5.85 },
        ],
      ]),
      questions: [
        {
          question: "Why is Bak in bed?",
          options: [
            { option: "He is ill.", isCorrect: true },
            { option: "He is angry with Hapu." },
            { option: "He is making a necklace." },
          ],
        },
        {
          question: "What idea does Hapu have?",
          options: [
            { option: "He decides to leave his father and go away." },
            {
              option:
                "He decides to make something for somebody very rich, like the Queen.",
              isCorrect: true,
            },
          ],
        },
      ],
      title: "Page 4",
      timestamp: "2:40",
      prose: `The next day Bak stays in bed. “I'm sorry, Hapu,” he says. “I want to work but I can't. I'm ill.” Hapu is very sad. “Father works too hard,” he thinks. “That's why he's ill. We need more money—but what can I do?” Then he has an idea. “Of course!” he thinks. “I must make something for somebody very rich. Somebody like... the Queen!”`,
      localMedia: `${localBase}/page-4.avif`,
      r2: `${imageBase}/page-4.avif`,
      imageAlt: "Hapu speaking to his ill father in bed.",
      mediaPosition: "left",
    },
    {
      id: "page-5",
      sentences: sentenceTracks("page-5", [
        [
          { text: "Bak is ill", start: 0 },
          { text: "for two weeks.", start: 1.53 },
        ],
        [
          { text: "In that time,", start: 0 },
          { text: "Hapu makes a", start: 2.05 },
          { text: "lot of tables", start: 3.7 },
          { text: "and chairs.", start: 5.41 },
        ],
        [
          { text: "But not only", start: 0 },
          { text: "tables and chairs.", start: 1.65 },
        ],
        [
          { text: "He makes a", start: 0 },
          { text: "gold necklace, too.", start: 1.53 },
        ],
        [
          { text: "“There!” he thinks", start: 0 },
          { text: "late one night.", start: 1.83 },
        ],
        [
          { text: "“It’s ready.”", start: 0 },
        ],
        [
          { text: "He smiles.", start: 0 },
        ],
        [
          { text: "The necklace is", start: 0 },
          { text: "very beautiful.", start: 1.83 },
        ],
        [
          { text: "“Queen Cleopatra is", start: 0 },
          { text: "going to like", start: 2.01 },
          { text: "this,” Hapu thinks.", start: 3.72 },
        ],
        [
          { text: "“She’s going to", start: 0 },
          { text: "pay a lot", start: 1.71 },
          { text: "of money for", start: 3.18 },
          { text: "it, too. I", start: 4.83 },
          { text: "know she is.”", start: 6.24 },
        ],
      ]),
      questions: [
        {
          question: "What does Hapu make?",
          options: [
            { option: "He makes a gold table." },
            { option: "He makes a gold necklace.", isCorrect: true },
            { option: "He makes a sword for the guards." },
          ],
        },
        {
          question: "Who is it for?",
          options: [
            { option: "It is for his father, Bak." },
            { option: "It is for one of the palace guards." },
            { option: "It is for Queen Cleopatra.", isCorrect: true },
          ],
        },
        {
          question: "What does he hope to receive for it?",
          options: [
            { option: "He hopes to receive a lot of money.", isCorrect: true },
            { option: "He hopes to receive a job in the market." },
          ],
        },
      ],
      title: "Page 5",
      timestamp: "3:30",
      prose: `Bak is ill for two weeks. In that time, Hapu makes a lot of tables and chairs. But not only tables and chairs. He makes a gold necklace, too. “There!” he thinks late one night. “It's ready.” He smiles. The necklace is very beautiful. “Queen Cleopatra is going to like this,” Hapu thinks. “She's going to pay a lot of money for it, too. I know she is.”`,
      localMedia: `${localBase}/page-5.avif`,
      r2: `${imageBase}/page-5.avif`,
      imageAlt: "Hapu holding the gold necklace he made.",
      mediaPosition: "left",
    },
    {
      id: "page-6",
      sentences: sentenceTracks("page-6", [
        [
          { text: "The next morning", start: 0 },
          { text: "he goes to", start: 1.89 },
          { text: "Cleopatra’s palace.", start: 3.42 },
        ],
        [
          { text: "The necklace is", start: 0 },
          { text: "in a bag", start: 1.83 },
          { text: "under his shirt.", start: 3.24 },
        ],
        [
          { text: "“What do you", start: 0 },
          { text: "want?” asks a", start: 1.59 },
          { text: "palace guard.", start: 3.18 },
        ],
        [
          { text: "There are two", start: 0 },
          { text: "guards.", start: 1.71 },
        ],
        [
          { text: "Each one has", start: 0 },
          { text: "a sword.", start: 1.65 },
        ],
        [
          { text: "“I want to", start: 0 },
          { text: "see the Queen,”", start: 1.47 },
          { text: "Hapu answers.", start: 3.18 },
        ],
        [
          { text: "Both guards laugh.", start: 0 },
        ],
        [
          { text: "“Go home, boy,”", start: 0 },
          { text: "says one of", start: 1.59 },
          { text: "them.", start: 3.18 },
        ],
        [
          { text: "“Queen Cleopatra doesn’t", start: 0 },
          { text: "see people like", start: 2.25 },
          { text: "you.”", start: 4.08 },
        ],
      ]),
      questions: [
        {
          question: "Why does Hapu go to the palace?",
          options: [
            {
              option: "He goes to see Queen Cleopatra with the necklace.",
              isCorrect: true,
            },
            { option: "He goes to buy a sword from the guards." },
            { option: "He goes to look for his father." },
          ],
        },
        {
          question: "Do the guards let him see the Queen?",
          options: [
            { option: "No, they do not.", isCorrect: true },
            { option: "Yes, they do." },
          ],
        },
      ],
      title: "Page 6",
      timestamp: "4:15",
      prose: `The next morning he goes to Cleopatra's palace. The necklace is in a bag under his shirt. “What do you want?” asks a palace guard. There are two guards. Each one has a sword. “I want to see the Queen,” Hapu answers. Both guards laugh. “Go home, boy,” says one of them. “Queen Cleopatra doesn't see people like you.”`,
      localMedia: `${localBase}/page-6.avif`,
      r2: `${imageBase}/page-6.avif`,
      imageAlt: "The palace guards refusing to let Hapu see Cleopatra.",
      mediaPosition: "left",
    },
    {
      id: "page-7",
      sentences: sentenceTracks("page-7", [
        [
          { text: "Hapu is very", start: 0 },
          { text: "unhappy.", start: 1.65 },
        ],
        [
          { text: "“What do I", start: 0 },
          { text: "do now?” he", start: 1.47 },
          { text: "thinks.", start: 2.94 },
        ],
        [
          { text: "He leaves the", start: 0 },
          { text: "palace and begins", start: 1.71 },
          { text: "to walk home.", start: 3.66 },
        ],
        [
          { text: "But ten minutes", start: 0 },
          { text: "later he passes", start: 1.83 },
          { text: "two men in", start: 3.66 },
          { text: "the market.", start: 5.19 },
        ],
        [
          { text: "“Cleopatra’s women are", start: 0 },
          { text: "coming here tomorrow", start: 2.13 },
          { text: "morning,” says one.", start: 4.26 },
        ],
        [
          { text: "“They’re arriving very", start: 0 },
          { text: "early. They want", start: 2.13 },
          { text: "to buy lots", start: 3.96 },
          { text: "of new clothes", start: 5.55 },
          { text: "for her.”", start: 7.32 },
        ],
        [
          { text: "“That’s very good", start: 0 },
          { text: "news,” Hapu thinks.", start: 1.83 },
        ],
      ]),
      questions: [
        {
          question: "What does Hapu hear in the market?",
          options: [
            { option: "He hears that the guards are looking for him." },
            {
              option:
                "He hears that Cleopatra’s women are coming to the market the next morning.",
              isCorrect: true,
            },
            { option: "He hears that Queen Cleopatra is ill." },
          ],
        },
        {
          question: "Why is it good news for him?",
          options: [
            { option: "He can sell the necklace to the guards." },
            {
              option: "He can give them the necklace for the Queen.",
              isCorrect: true,
            },
          ],
        },
      ],
      title: "Page 7",
      timestamp: "4:56",
      prose: `Hapu is very unhappy. “What do I do now?” he thinks. He leaves the palace and begins to walk home. But ten minutes later he passes two men in the market. “Cleopatra's women are coming here tomorrow morning,” says one. “They're arriving very early. They want to buy lots of new clothes for her.” “That's very good news,” Hapu thinks.`,
      localMedia: `${localBase}/page-7.avif`,
      r2: `${imageBase}/page-7.avif`,
      imageAlt: "Hapu hearing two men talk in the market.",
      mediaPosition: "left",
    },
    {
      id: "page-8",
      sentences: sentenceTracks("page-8", [
        [
          { text: "The next day", start: 0 },
          { text: "the fireboy gets", start: 1.65 },
          { text: "up very early.", start: 3.54 },
        ],
        [
          { text: "He makes a", start: 0 },
          { text: "cup of sweet", start: 1.53 },
          { text: "tea for Bak.", start: 3.18 },
        ],
        [
          { text: "Then he goes", start: 0 },
          { text: "to the market.", start: 1.65 },
        ],
        [
          { text: "“I can give", start: 0 },
          { text: "the necklace to", start: 1.53 },
          { text: "Cleopatra’s women,” he", start: 3.36 },
          { text: "thinks.", start: 5.43 },
        ],
        [
          { text: "“They can give", start: 0 },
          { text: "it to the", start: 1.71 },
          { text: "Queen for me.”", start: 3.18 },
        ],
        [
          { text: "He waits and", start: 0 },
          { text: "waits.", start: 1.65 },
        ],
        [
          { text: "For a long", start: 0 },
          { text: "time, nothing happens.", start: 1.53 },
        ],
        [
          { text: "Then the music", start: 0 },
          { text: "starts to play.", start: 1.77 },
        ],
        [
          { text: "A moment later", start: 0 },
          { text: "Hapu sees a", start: 1.77 },
          { text: "long line of", start: 3.36 },
          { text: "people.", start: 5.01 },
        ],
        [
          { text: "They are coming", start: 0 },
          { text: "from the palace.", start: 1.83 },
        ],
      ]),
      questions: [
        {
          question: "What does Hapu make for Bak?",
          options: [
            { option: "He makes a cup of sweet tea.", isCorrect: true },
            { option: "He makes a new table for the factory." },
            { option: "He makes a second gold necklace." },
          ],
        },
        {
          question: "What is Hapu waiting for in the market?",
          options: [
            { option: "He is waiting for his father." },
            { option: "He is waiting for the palace guards." },
            { option: "He is waiting for Cleopatra’s women.", isCorrect: true },
          ],
        },
      ],
      title: "Page 8",
      timestamp: "5:39",
      prose: `The next day the fireboy gets up very early. He makes a cup of sweet tea for Bak. Then he goes to the market. “I can give the necklace to Cleopatra's women,” he thinks. “They can give it to the Queen for me.” He waits and waits. For a long time, nothing happens. Then the music starts to play. A moment later Hapu sees a long line of people. They are coming from the palace.`,
    },
    {
      id: "page-9",
      sentences: sentenceTracks("page-9", [
        [
          { text: "Four men are", start: 0 },
          { text: "carrying a very", start: 1.65 },
          { text: "beautiful chair.", start: 3.48 },
        ],
        [
          { text: "A woman is", start: 0 },
          { text: "sitting in it.", start: 1.53 },
        ],
        [
          { text: "Hapu puts one", start: 0 },
          { text: "hand across his", start: 1.71 },
          { text: "eyes.", start: 3.54 },
        ],
        [
          { text: "“It’s the Queen!”", start: 0 },
          { text: "he thinks.", start: 1.71 },
        ],
        [
          { text: "“She’s coming, too!”", start: 0 },
        ],
        [
          { text: "A minute later", start: 0 },
          { text: "Cleopatra arrives.", start: 1.77 },
        ],
        [
          { text: "Suddenly, everyone is", start: 0 },
          { text: "very quiet.", start: 2.13 },
        ],
        [
          { text: "Then Hapu thinks,", start: 0 },
          { text: "“This is the", start: 2.29 },
          { text: "moment.”", start: 3.88 },
        ],
        [
          { text: "He runs in", start: 0 },
          { text: "front of Cleopatra’s", start: 1.53 },
          { text: "chair.", start: 3.6 },
        ],
        [
          { text: "“Stop!” he says.", start: 0 },
        ],
        [
          { text: "“Please, stop!”", start: 0 },
        ],
      ]),
      questions: [
        {
          question: "Who arrives at the market?",
          options: [
            {
              option: "Queen Cleopatra arrives at the market.",
              isCorrect: true,
            },
            { option: "Bak arrives at the market." },
            { option: "The palace guards arrive without the Queen." },
          ],
        },
        {
          question: "How does Hapu stop her?",
          options: [
            { option: "He calls to the guards to stop the chair." },
            {
              option: "He runs in front of her chair and asks her to stop.",
              isCorrect: true,
            },
          ],
        },
      ],
      title: "Page 9",
      timestamp: "6:36",
      prose: `Four men are carrying a very beautiful chair. A woman is sitting in it. Hapu puts one hand across his eyes. “It's the Queen!” he thinks. “She's coming, too!” A minute later Cleopatra arrives. Suddenly, everyone is very quiet. Then Hapu thinks, “This is the moment.” He runs in front of Cleopatra's chair. “Stop!” he says. “Please, stop!”`,
      localMedia: `${localBase}/page-8-9.avif`,
      r2: `${imageBase}/page-8-9.avif`,
      imageAlt:
        "Hapu stepping in front of Queen Cleopatra's procession in the market.",
      mediaPosition: "bottom",
    },
    {
      id: "page-10",
      sentences: sentenceTracks("page-10", [
        [
          { text: "The Queen looks", start: 0 },
          { text: "at him.", start: 1.83 },
        ],
        [
          { text: "“What do you", start: 0 },
          { text: "want?” she asks.", start: 1.59 },
        ],
        [
          { text: "Hapu gives her", start: 0 },
          { text: "the necklace.", start: 1.77 },
        ],
        [
          { text: "“Is this really", start: 0 },
          { text: "your work?” asks", start: 1.77 },
          { text: "Cleopatra.", start: 3.54 },
        ],
        [
          { text: "“Yes, it is,”", start: 0 },
          { text: "Hapu answers.", start: 1.47 },
        ],
        [
          { text: "“Guards!” says Cleopatra.", start: 0 },
        ],
        [
          { text: "“Give this boy", start: 0 },
          { text: "some money.”", start: 1.71 },
        ],
        [
          { text: "She holds the", start: 0 },
          { text: "necklace in her", start: 1.71 },
          { text: "hands.", start: 3.54 },
        ],
        [
          { text: "“This is beautiful,”", start: 0 },
          { text: "she says.", start: 1.95 },
        ],
        [
          { text: "Then she leaves.", start: 0 },
        ],
      ]),
      questions: [
        {
          question: "What does Hapu give Cleopatra?",
          options: [
            { option: "He gives her a cup of sweet tea." },
            { option: "He gives her his gold necklace.", isCorrect: true },
            { option: "He gives her a gold table and chairs." },
          ],
        },
        {
          question: "How does she reward him?",
          options: [
            {
              option: "She tells the guards to give him some money.",
              isCorrect: true,
            },
            { option: "She gives him a job in the market." },
            { option: "She gives him one of her own necklaces." },
          ],
        },
      ],
      title: "Page 10",
      timestamp: "7:30",
      prose: `The Queen looks at him. “What do you want?” she asks. Hapu gives her the necklace. “Is this really your work?” asks Cleopatra. “Yes, it is,” Hapu answers. “Guards!” says Cleopatra. “Give this boy some money.” She holds the necklace in her hands. “This is beautiful,” she says. Then she leaves.`,
      localMedia: `${localBase}/page-10.avif`,
      r2: `${imageBase}/page-10.avif`,
      imageAlt: "Hapu giving his necklace to Queen Cleopatra.",
      mediaPosition: "left",
    },
    {
      id: "page-11",
      sentences: sentenceTracks("page-11", [
        [
          { text: "Hapu runs home.", start: 0 },
        ],
        [
          { text: "He is very,", start: 0 },
          { text: "very happy.", start: 1.93 },
        ],
        [
          { text: "Bak is in", start: 0 },
          { text: "bed.", start: 1.47 },
        ],
        [
          { text: "“Look!” Hapu says.", start: 0 },
        ],
        [
          { text: "He shows the", start: 0 },
          { text: "money from Cleopatra’s", start: 1.65 },
          { text: "necklace to his", start: 3.84 },
          { text: "father.", start: 5.67 },
        ],
        [
          { text: "“But how...?”", start: 0 },
        ],
        [
          { text: "Bak closes his", start: 0 },
          { text: "eyes, then opens", start: 1.77 },
          { text: "them again.", start: 3.6 },
        ],
        [
          { text: "“I don’t understand,”", start: 0 },
          { text: "he says.", start: 1.95 },
        ],
        [
          { text: "Hapu smiles.", start: 0 },
        ],
        [
          { text: "He sits down", start: 0 },
          { text: "and tells his", start: 1.65 },
          { text: "father everything.", start: 3.36 },
        ],
        [
          { text: "At the end", start: 0 },
          { text: "of the story,", start: 1.53 },
          { text: "Bak says, “You’re", start: 3.58 },
          { text: "a good son,", start: 5.35 },
          { text: "Hapu. Thank you.”", start: 7.28 },
        ],
      ]),
      questions: [
        {
          question: "What does Hapu show Bak?",
          options: [
            { option: "He shows him a new table from the factory." },
            { option: "He shows him the palace guard’s sword." },
            {
              option: "He shows him the money from Cleopatra’s necklace.",
              isCorrect: true,
            },
          ],
        },
        {
          question: "What does Bak say to his son?",
          options: [
            {
              option: "He says Hapu is a good son and thanks him.",
              isCorrect: true,
            },
            { option: "He says Hapu must go back to the market." },
          ],
        },
      ],
      title: "Page 11",
      timestamp: "8:18",
      prose: `Hapu runs home. He is very, very happy. Bak is in bed. “Look!” Hapu says. He shows the money from Cleopatra's necklace to his father. “But how...?” Bak closes his eyes, then opens them again. “I don't understand,” he says. Hapu smiles. He sits down and tells his father everything. At the end of the story, Bak says, “You're a good son, Hapu. Thank you.”`,
      localMedia: `${localBase}/page-11.avif`,
      r2: `${imageBase}/page-11.avif`,
      imageAlt: "Hapu showing Cleopatra's money to his father.",
      mediaPosition: "left",
    },
    {
      id: "page-12",
      sentences: sentenceTracks("page-12", [
        [
          { text: "That night Hapu", start: 0 },
          { text: "looks up at", start: 1.83 },
          { text: "the stars.", start: 3.42 },
        ],
        [
          { text: "“Now I can", start: 0 },
          { text: "pay for a", start: 1.47 },
          { text: "doctor to visit", start: 2.94 },
          { text: "Father,” he thinks.", start: 4.77 },
        ],
        [
          { text: "“Then, after Father", start: 0 },
          { text: "is strong again...”", start: 1.95 },
        ],
        [
          { text: "But at that", start: 0 },
          { text: "moment he stops.", start: 1.59 },
        ],
        [
          { text: "One of Cleopatra’s", start: 0 },
          { text: "guards is standing", start: 1.95 },
          { text: "in front of", start: 3.96 },
          { text: "him.", start: 5.55 },
        ],
        [
          { text: "He has a", start: 0 },
          { text: "big sword.", start: 1.41 },
        ],
        [
          { text: "“Are you Hapu,", start: 0 },
          { text: "son of Bak?”", start: 2.05 },
          { text: "he asks.", start: 3.58 },
        ],
        [
          { text: "Hapu looks at", start: 0 },
          { text: "him.", start: 1.71 },
        ],
        [
          { text: "“Yes. Yes, I", start: 0 },
          { text: "am,” he answers.", start: 1.47 },
        ],
      ]),
      questions: [
        {
          question: "What does Hapu want to use the money for?",
          options: [
            { option: "He wants to buy a bigger factory." },
            {
              option: "He wants to pay for a doctor for his father.",
              isCorrect: true,
            },
            { option: "He wants to buy a necklace for the Queen." },
          ],
        },
        {
          question: "Who comes to find him?",
          options: [
            {
              option: "One of Cleopatra’s guards comes to find him.",
              isCorrect: true,
            },
            { option: "His father comes to find him." },
            { option: "Two men from the market come to find him." },
          ],
        },
      ],
      title: "Page 12",
      timestamp: "9:15",
      prose: `That night Hapu looks up at the stars. “Now I can pay for a doctor to visit Father,” he thinks. “Then, after Father is strong again...” But at that moment he stops. One of Cleopatra's guards is standing in front of him. He has a big sword. “Are you Hapu, son of Bak?” he asks. Hapu looks at him. “Yes. Yes, I am,” he answers.`,
      localMedia: `${localBase}/page-12.avif`,
      r2: `${imageBase}/page-12.avif`,
      imageAlt: "A palace guard finding Hapu beneath the night sky.",
      mediaPosition: "left",
    },
    {
      id: "page-13",
      sentences: sentenceTracks("page-13", [
        [
          { text: "“Come with me,”", start: 0 },
          { text: "says the guard.", start: 1.65 },
        ],
        [
          { text: "“Queen Cleopatra likes", start: 0 },
          { text: "your work. She", start: 2.19 },
          { text: "wants to give", start: 3.9 },
          { text: "you a job", start: 5.61 },
          { text: "at the palace.”", start: 7.08 },
        ],
        [
          { text: "“But I have", start: 0 },
          { text: "a job,” Hapu", start: 1.53 },
          { text: "says.", start: 3.06 },
        ],
        [
          { text: "“I work with", start: 0 },
          { text: "my father. I", start: 1.59 },
          { text: "can’t leave him.", start: 3.18 },
          { text: "You don’t underst...”", start: 5.3 },
        ],
        [
          { text: "“No, you don’t", start: 0 },
          { text: "understand,” the guard", start: 1.59 },
          { text: "says.", start: 3.72 },
        ],
        [
          { text: "“When the Queen", start: 0 },
          { text: "gives you a", start: 1.77 },
          { text: "job, you take", start: 3.36 },
          { text: "it.”", start: 5.01 },
        ],
        [
          { text: "He puts one", start: 0 },
          { text: "hand on his", start: 1.59 },
          { text: "sword.", start: 3.18 },
        ],
        [
          { text: "“Now go and", start: 0 },
          { text: "say goodbye to", start: 1.53 },
          { text: "your father.”", start: 3.3 },
        ],
      ]),
      questions: [
        {
          question: "What does the guard tell Hapu about the Queen?",
          options: [
            {
              option:
                "He tells him that the Queen wants to give him a job at the palace.",
              isCorrect: true,
            },
            {
              option:
                "He tells him that the Queen wants to buy a gold necklace.",
            },
            {
              option:
                "He tells him that the Queen wants him to work in the market.",
            },
          ],
        },
        {
          question: "Why doesn’t he want to leave his current job?",
          options: [
            {
              option: "He does not want to leave his father.",
              isCorrect: true,
            },
            { option: "He does not like the Queen’s necklace." },
          ],
        },
      ],
      title: "Page 13",
      timestamp: "10:06",
      prose: `“Come with me,” says the guard. “Queen Cleopatra likes your work. She wants to give you a job at the palace.” “But I have a job,” Hapu says. “I work with my father. I can't leave him. You don't underst...” “No, you don't understand,” the guard says. “When the Queen gives you a job, you take it.” He puts one hand on his sword. “Now go and say goodbye to your father.”`,
      localMedia: `${localBase}/page-13.avif`,
      r2: `${imageBase}/page-13.avif`,
      imageAlt: "The guard ordering Hapu to come to the palace.",
      mediaPosition: "left",
    },
    {
      id: "page-14",
      sentences: sentenceTracks("page-14", [
        [
          { text: "At the palace,", start: 0 },
          { text: "Cleopatra talks to", start: 2.11 },
          { text: "Hapu.", start: 4.12 },
        ],
        [
          { text: "She is wearing", start: 0 },
          { text: "his necklace.", start: 1.77 },
        ],
        [
          { text: "“I want you", start: 0 },
          { text: "to live here", start: 1.53 },
          { text: "and make lots", start: 3.18 },
          { text: "of beautiful things", start: 4.89 },
          { text: "for me,” she", start: 6.96 },
          { text: "says.", start: 8.49 },
        ],
        [
          { text: "“Thank you, Queen", start: 0 },
          { text: "of the Nile,”", start: 1.83 },
          { text: "Hapu says.", start: 3.42 },
        ],
        [
          { text: "“But...”", start: 0 },
        ],
        [
          { text: "“But?”", start: 0 },
        ],
        [
          { text: "The Queen looks", start: 0 },
          { text: "at Hapu.", start: 1.83 },
        ],
        [
          { text: "“But... I can’t", start: 0 },
          { text: "live here. You", start: 1.53 },
          { text: "see, my father", start: 3.24 },
          { text: "is very ill", start: 4.95 },
          { text: "and...”", start: 6.54 },
        ],
        [
          { text: "Hapu tells the", start: 0 },
          { text: "Queen everything.", start: 1.77 },
        ],
      ]),
      questions: [
        {
          question: "Where does Cleopatra want Hapu to live?",
          options: [
            { option: "She wants him to live in the market." },
            { option: "She wants him to live in his father’s factory." },
            {
              option:
                "She wants him to live at the palace, making beautiful things for her.",
              isCorrect: true,
            },
          ],
        },
        {
          question: "Why does he say he cannot live there?",
          options: [
            { option: "His father is very ill.", isCorrect: true },
            { option: "He has no money for the palace." },
            { option: "He wants to work only in the market." },
          ],
        },
      ],
      title: "Page 14",
      timestamp: "10:58",
      prose: `At the palace, Cleopatra talks to Hapu. She is wearing his necklace. “I want you to live here and make lots of beautiful things for me,” she says. “Thank you, Queen of the Nile,” Hapu says. “But...” “But?” The Queen looks at Hapu. “But... I can't live here. You see, my father is very ill and...” Hapu tells the Queen everything.`,
      localMedia: `${localBase}/page-14.avif`,
      r2: `${imageBase}/page-14.avif`,
      imageAlt: "Hapu explaining his father's illness to Cleopatra.",
      mediaPosition: "left",
    },
    {
      id: "page-15",
      sentences: sentenceTracks("page-15", [
        [
          { text: "At the end", start: 0 },
          { text: "of Hapu’s story,", start: 1.53 },
          { text: "Cleopatra looks at", start: 3.7 },
          { text: "him.", start: 5.71 },
        ],
        [
          { text: "“All right,” she", start: 0 },
          { text: "says.", start: 1.71 },
        ],
        [
          { text: "“You can go", start: 0 },
          { text: "home to your", start: 1.53 },
          { text: "father. But...”", start: 3.18 },
        ],
        [
          { text: "“But?” asks Hapu.", start: 0 },
        ],
        [
          { text: "“But from today,", start: 0 },
          { text: "the two of", start: 2.17 },
          { text: "you work only", start: 3.7 },
          { text: "for me. Do", start: 5.41 },
          { text: "you understand?”", start: 6.88 },
        ],
        [
          { text: "“Oh, yes!”", start: 0 },
        ],
        [
          { text: "Hapu smiles.", start: 0 },
        ],
        [
          { text: "He is very", start: 0 },
          { text: "happy.", start: 1.53 },
        ],
        [
          { text: "Now he and", start: 0 },
          { text: "his father can", start: 1.53 },
          { text: "make lots of", start: 3.3 },
          { text: "beautiful things and", start: 4.95 },
          { text: "be rich.", start: 7.08 },
        ],
        [
          { text: "“Yes, I understand.”", start: 0 },
        ],
      ]),
      questions: [
        {
          question: "What solution does Cleopatra offer?",
          options: [
            {
              option:
                "Hapu can go home, and both he and his father will work only for her.",
              isCorrect: true,
            },
            {
              option:
                "Hapu can go home, but he must never make necklaces again.",
            },
            { option: "Hapu must stay at the palace and forget his father." },
          ],
        },
        {
          question: "How does Hapu feel?",
          options: [
            { option: "He feels very angry." },
            { option: "He feels very happy.", isCorrect: true },
            { option: "He feels very tired." },
          ],
        },
      ],
      title: "Page 15",
      timestamp: "11:42",
      prose: `At the end of Hapu's story, Cleopatra looks at him. “All right,” she says. “You can go home to your father. But...” “But?” asks Hapu. “But from today, the two of you work only for me. Do you understand?” “Oh, yes!” Hapu smiles. He is very happy. Now he and his father can make lots of beautiful things and be rich. “Yes, I understand.”`,
      localMedia: `${localBase}/page-15.avif`,
      r2: `${imageBase}/page-15.avif`,
      imageAlt: "Hapu smiling after Cleopatra gives him and his father work.",
      mediaPosition: "left",
    },
    {
      id: "retell-the-story",
      title: "Retell the Story",
      retell: {
        cards: [
          {
            img: `${imageBase}/page-1.avif`,
            alt: "Hapu working as a fireboy in his father's factory.",
            summary:
              "Hapu is a fireboy in his father’s small factory in Egypt.",
          },
          {
            img: `${imageBase}/page-2.avif`,
            alt: "Hapu and Bak talking beside the Nile.",
            summary:
              "Hapu and Bak sit beside the Nile and talk about becoming rich.",
          },
          {
            img: `${imageBase}/page-3.avif`,
            alt: "Hapu helping Bak after he falls in the factory.",
            summary: "Bak feels ill and falls down in the hot factory.",
          },
          {
            img: `${imageBase}/page-4.avif`,
            alt: "Hapu speaking to his ill father in bed.",
            summary: "Bak is ill in bed, so Hapu has an idea.",
          },
          {
            img: `${imageBase}/page-5.avif`,
            alt: "Hapu holding the gold necklace he made.",
            summary: "Hapu makes a beautiful gold necklace for the Queen.",
          },
          {
            img: `${imageBase}/page-6.avif`,
            alt: "The palace guards refusing to let Hapu see Cleopatra.",
            summary:
              "The palace guards laugh and do not let Hapu see the Queen.",
          },
          {
            img: `${imageBase}/page-7.avif`,
            alt: "Hapu hearing two men talk in the market.",
            summary:
              "Hapu hears in the market that Cleopatra’s women are coming tomorrow.",
          },
          {
            img: `${imageBase}/page-8-9.avif`,
            alt: "Hapu stepping in front of Queen Cleopatra's procession in the market.",
            summary:
              "Hapu waits in the market, then runs in front of Cleopatra’s chair.",
          },
          {
            img: `${imageBase}/page-10.avif`,
            alt: "Hapu giving his necklace to Queen Cleopatra.",
            summary:
              "Hapu gives Cleopatra his necklace, and she pays him money.",
          },
          {
            img: `${imageBase}/page-11.avif`,
            alt: "Hapu showing Cleopatra's money to his father.",
            summary: "Hapu runs home and shows his father the money.",
          },
          {
            img: `${imageBase}/page-12.avif`,
            alt: "A palace guard finding Hapu beneath the night sky.",
            summary: "That night a palace guard comes to find Hapu.",
          },
          {
            img: `${imageBase}/page-13.avif`,
            alt: "The guard ordering Hapu to come to the palace.",
            summary: "A guard tells Hapu that he must work at the palace.",
          },
          {
            img: `${imageBase}/page-14.avif`,
            alt: "Hapu explaining his father's illness to Cleopatra.",
            summary:
              "Cleopatra asks Hapu to live at the palace and work for her.",
          },
          {
            img: `${imageBase}/page-15.avif`,
            alt: "Hapu smiling after Cleopatra gives him and his father work.",
            summary:
              "Cleopatra lets Hapu go home, and he and his father work for her.",
          },
        ],
      },
    },
  ] satisfies AudiobookSection[],
};
