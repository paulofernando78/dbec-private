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
      // LISTEN
      localMedia: `${localBase}/cover.avif`,
      r2: `${imageBase}/cover.avif`,
      imageAlt: "Cover of The Fireboy.",
      mediaPosition: "left",
      prose: "This is the story of Hapu, who lives in Ancient Egypt. Hapu works with his father, a goldsmith. They work long, hard hours making gold tables and chairs, but they are poor. Then one day Hapu has an idea that will change their lives: he decides to make a beautiful gold necklace for Queen Cleopatra.",
    },
    {
      id: "page-1",
      title: "Page 1",
      // LISTEN
      localMedia: `${localBase}/page-1.avif`,
      r2: `${imageBase}/page-1.avif`,
      imageAlt: "Hapu working as a fireboy in his father's factory.",
      mediaPosition: "left",
      prose: `This is the story of Hapu. He lives in Ancient Egypt at the time of Queen Cleopatra. His father, Bak, has a small factory. He makes gold tables and chairs. Hapu helps him. He is a “fireboy”. Every day he pushes a long handle up and down. The work is hot and very hard. But what can he and his father do? They are poor people. They need to make money.`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-1", [
        // Sentence 1
        {
          segments: [
            { text: "This is the", start: 0 },
            { text: "story of Hapu.", start: 1.59 },
          ],
          translation: "Esta é a história de Hapu.",
        },
        // Sentence 2
        {
          segments: [
            { text: "He lives in", start: 0 },
            { text: "Ancient Egypt at", start: 1.59 },
            { text: "the time of", start: 3.48 },
            { text: "Queen Cleopatra.", start: 5.07 },
          ],
          translation: "Ele vive no Egito Antigo, na época da rainha Cleópatra.",
        },
        // Sentence 3
        {
          segments: [
            { text: "His father, Bak,", start: 0 },
            { text: "has a small", start: 2.17 },
            { text: "factory.", start: 3.76 },
          ],
          translation: "Seu pai, Bak, tem uma pequena oficina.",
        },
        // Sentence 4
        {
          segments: [
            { text: "He makes gold", start: 0 },
            { text: "tables and chairs.", start: 1.71 },
          ],
          translation: "Ele faz mesas e cadeiras de ouro.",
        },
        // Sentence 5
        {
          segments: [
            { text: "Hapu helps him.", start: 0 },
          ],
          translation: "Hapu o ajuda.",
        },
        // Sentence 6
        {
          segments: [
            { text: "He is a", start: 0 },
            { text: "“fireboy”.", start: 1.35 },
          ],
          translation: "Ele é um “menino do fogo”.",
        },
        // Sentence 7
        {
          segments: [
            { text: "Every day he", start: 0 },
            { text: "pushes a long", start: 1.65 },
            { text: "handle up and", start: 3.36 },
            { text: "down.", start: 5.07 },
          ],
          translation: "Todos os dias, ele empurra uma haste comprida para cima e para baixo.",
        },
        // Sentence 8
        {
          segments: [
            { text: "The work is", start: 0 },
            { text: "hot and very", start: 1.59 },
            { text: "hard.", start: 3.24 },
          ],
          translation: "O trabalho é quente e muito pesado.",
        },
        // Sentence 9
        {
          segments: [
            { text: "But what can", start: 0 },
            { text: "he and his", start: 1.65 },
            { text: "father do?", start: 3.18 },
          ],
          translation: "Mas o que ele e o pai podem fazer?",
        },
        // Sentence 10
        {
          segments: [
            { text: "They are poor", start: 0 },
            { text: "people.", start: 1.71 },
          ],
          translation: "Eles são pobres.",
        },
        // Sentence 11
        {
          segments: [
            { text: "They need to", start: 0 },
            { text: "make money.", start: 1.65 },
          ],
          translation: "Eles precisam ganhar dinheiro.",
        },
      ]),
      // ANSWER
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
    },
    {
      id: "page-2",
      title: "Page 2",
      timestamp: "0:52",
      // LISTEN
      localMedia: `${localBase}/page-2.avif`,
      r2: `${imageBase}/page-2.avif`,
      imageAlt: "Hapu and Bak talking beside the Nile.",
      mediaPosition: "left",
      prose: `Every evening they sit beside the Nile. Bak talks to his son about the factory, tomorrow's work—everything. “One day we're going to be very rich,” he tells Hapu. “Are we?” The fireboy looks into his father's tired eyes. “Yes,” Bak smiles. “I don't know how and I don't know when, but we are.” Then he stands up. “Come on,” he says. “It's late. Let's go home.”`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-2", [
        // Sentence 1
        {
          segments: [
            { text: "Every evening they", start: 0 },
            { text: "sit beside the", start: 2.01 },
            { text: "Nile.", start: 3.78 },
          ],
          translation: "Todas as noites, eles se sentam à beira do Nilo.",
        },
        // Sentence 2
        {
          segments: [
            { text: "Bak talks to", start: 0 },
            { text: "his son about", start: 1.65 },
            { text: "the factory, tomorrow’s", start: 3.36 },
            { text: "work—everything.", start: 5.55 },
          ],
          translation: "Bak conversa com o filho sobre a oficina, o trabalho do dia seguinte — tudo.",
        },
        // Sentence 3
        {
          segments: [
            { text: "“One day we’re", start: 0 },
            { text: "going to be", start: 1.65 },
            { text: "very rich,” he", start: 3.24 },
            { text: "tells Hapu.", start: 4.89 },
          ],
          translation: "“Um dia nós vamos ser muito ricos”, ele diz a Hapu.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“Are we?”", start: 0 },
          ],
          translation: "“Será?”",
        },
        // Sentence 5
        {
          segments: [
            { text: "The fireboy looks", start: 0 },
            { text: "into his father’s", start: 1.95 },
            { text: "tired eyes.", start: 3.84 },
          ],
          translation: "O menino do fogo olha nos olhos cansados do pai.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“Yes,” Bak smiles.", start: 0 },
          ],
          translation: "“Sim”, sorri Bak.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“I don’t know", start: 0 },
            { text: "how and I", start: 1.59 },
            { text: "don’t know when,", start: 3.06 },
            { text: "but we are.”", start: 5.23 },
          ],
          translation: "“Não sei como nem quando, mas vamos.”",
        },
        // Sentence 8
        {
          segments: [
            { text: "Then he stands", start: 0 },
            { text: "up.", start: 1.77 },
          ],
          translation: "Então ele se levanta.",
        },
        // Sentence 9
        {
          segments: [
            { text: "“Come on,” he", start: 0 },
            { text: "says.", start: 1.53 },
          ],
          translation: "“Vamos”, ele diz.",
        },
        // Sentence 10
        {
          segments: [
            { text: "“It’s late. Let’s", start: 0 },
            { text: "go home.”", start: 1.71 },
          ],
          translation: "“Está tarde. Vamos para casa.”",
        },
      ]),
      // ANSWER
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
    },
    {
      id: "page-3",
      title: "Page 3",
      timestamp: "1:44",
      // LISTEN
      localMedia: `${localBase}/page-3.avif`,
      r2: `${imageBase}/page-3.avif`,
      imageAlt: "Hapu helping Bak after he falls in the factory.",
      mediaPosition: "left",
      prose: `Three days later Hapu and Bak are making a table. It is very hot in the room. Suddenly, Bak stops work. “What is it, Father?” Hapu asks. “Is something wrong?” “I don't know,” Bak answers. He closes his eyes. “It's my head. I can't...” And then he falls on the ground. “Father!” Hapu runs to Bak and puts one hand under his head. “Father—are you all right?”`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-3", [
        // Sentence 1
        {
          segments: [
            { text: "Three days later", start: 0 },
            { text: "Hapu and Bak", start: 1.89 },
            { text: "are making a", start: 3.54 },
            { text: "table.", start: 5.19 },
          ],
          translation: "Três dias depois, Hapu e Bak estão fazendo uma mesa.",
        },
        // Sentence 2
        {
          segments: [
            { text: "It is very", start: 0 },
            { text: "hot in the", start: 1.53 },
            { text: "room.", start: 3.06 },
          ],
          translation: "Está muito calor na sala.",
        },
        // Sentence 3
        {
          segments: [
            { text: "Suddenly, Bak stops", start: 0 },
            { text: "work.", start: 2.01 },
          ],
          translation: "De repente, Bak para de trabalhar.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“What is it,", start: 0 },
            { text: "Father?” Hapu asks.", start: 1.93 },
          ],
          translation: "“O que foi, pai?”, pergunta Hapu.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“Is something wrong?”", start: 0 },
          ],
          translation: "“Aconteceu alguma coisa?”",
        },
        // Sentence 6
        {
          segments: [
            { text: "“I don’t know,”", start: 0 },
            { text: "Bak answers.", start: 1.59 },
          ],
          translation: "“Não sei”, responde Bak.",
        },
        // Sentence 7
        {
          segments: [
            { text: "He closes his", start: 0 },
            { text: "eyes.", start: 1.71 },
          ],
          translation: "Ele fecha os olhos.",
        },
        // Sentence 8
        {
          segments: [
            { text: "“It’s my head.", start: 0 },
            { text: "I can’t...”", start: 1.94 },
          ],
          translation: "“É a minha cabeça. Eu não consigo...”",
        },
        // Sentence 9
        {
          segments: [
            { text: "And then he", start: 0 },
            { text: "falls on the", start: 1.59 },
            { text: "ground.", start: 3.24 },
          ],
          translation: "E então ele cai no chão.",
        },
        // Sentence 10
        {
          segments: [
            { text: "“Father!”", start: 0 },
          ],
          translation: "“Pai!”",
        },
        // Sentence 11
        {
          segments: [
            { text: "Hapu runs to", start: 0 },
            { text: "Bak and puts", start: 1.65 },
            { text: "one hand under", start: 3.3 },
            { text: "his head.", start: 5.07 },
          ],
          translation: "Hapu corre até Bak e coloca uma mão por baixo da cabeça dele.",
        },
        // Sentence 12
        {
          segments: [
            { text: "“Father—are you all", start: 0 },
            { text: "right?”", start: 1.95 },
          ],
          translation: "“Pai... você está bem?”",
        },
      ]),
      // ANSWER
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
    },
    {
      id: "page-4",
      title: "Page 4",
      timestamp: "2:40",
      // LISTEN
      localMedia: `${localBase}/page-4.avif`,
      r2: `${imageBase}/page-4.avif`,
      imageAlt: "Hapu speaking to his ill father in bed.",
      mediaPosition: "left",
      prose: `The next day Bak stays in bed. “I'm sorry, Hapu,” he says. “I want to work but I can't. I'm ill.” Hapu is very sad. “Father works too hard,” he thinks. “That's why he's ill. We need more money—but what can I do?” Then he has an idea. “Of course!” he thinks. “I must make something for somebody very rich. Somebody like... the Queen!”`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-4", [
        // Sentence 1
        {
          segments: [
            { text: "The next day", start: 0 },
            { text: "Bak stays in", start: 1.65 },
            { text: "bed.", start: 3.3 },
          ],
          translation: "No dia seguinte, Bak fica na cama.",
        },
        // Sentence 2
        {
          segments: [
            { text: "“I’m sorry, Hapu,”", start: 0 },
            { text: "he says.", start: 1.71 },
          ],
          translation: "“Desculpe, Hapu”, ele diz.",
        },
        // Sentence 3
        {
          segments: [
            { text: "“I want to", start: 0 },
            { text: "work but I", start: 1.47 },
            { text: "can’t. I’m ill.”", start: 3 },
          ],
          translation: "“Eu quero trabalhar, mas não consigo. Estou doente.”",
        },
        // Sentence 4
        {
          segments: [
            { text: "Hapu is very", start: 0 },
            { text: "sad.", start: 1.65 },
          ],
          translation: "Hapu fica muito triste.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“Father works too", start: 0 },
            { text: "hard,” he thinks.", start: 1.89 },
          ],
          translation: "“O pai trabalha demais”, ele pensa.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“That’s why he’s", start: 0 },
            { text: "ill. We need", start: 1.71 },
            { text: "more money—but what", start: 3.3 },
            { text: "can I do?”", start: 5.31 },
          ],
          translation: "“É por isso que ele adoeceu. Precisamos de mais dinheiro — mas o que eu posso fazer?”",
        },
        // Sentence 7
        {
          segments: [
            { text: "Then he has", start: 0 },
            { text: "an idea.", start: 1.59 },
          ],
          translation: "Então ele tem uma ideia.",
        },
        // Sentence 8
        {
          segments: [
            { text: "“Of course!” he", start: 0 },
            { text: "thinks.", start: 1.65 },
          ],
          translation: "“Claro!”, ele pensa.",
        },
        // Sentence 9
        {
          segments: [
            { text: "“I must make", start: 0 },
            { text: "something for somebody", start: 1.59 },
            { text: "very rich. Somebody", start: 3.84 },
            { text: "like... the Queen!”", start: 5.85 },
          ],
          translation: "“Preciso fazer algo para alguém muito rico. Alguém como... a rainha!”",
        },
      ]),
      // ANSWER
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
    },
    {
      id: "page-5",
      title: "Page 5",
      timestamp: "3:30",
      // LISTEN
      localMedia: `${localBase}/page-5.avif`,
      r2: `${imageBase}/page-5.avif`,
      imageAlt: "Hapu holding the gold necklace he made.",
      mediaPosition: "left",
      prose: `Bak is ill for two weeks. In that time, Hapu makes a lot of tables and chairs. But not only tables and chairs. He makes a gold necklace, too. “There!” he thinks late one night. “It's ready.” He smiles. The necklace is very beautiful. “Queen Cleopatra is going to like this,” Hapu thinks. “She's going to pay a lot of money for it, too. I know she is.”`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-5", [
        // Sentence 1
        {
          segments: [
            { text: "Bak is ill", start: 0 },
            { text: "for two weeks.", start: 1.53 },
          ],
          translation: "Bak fica doente por duas semanas.",
        },
        // Sentence 2
        {
          segments: [
            { text: "In that time,", start: 0 },
            { text: "Hapu makes a", start: 2.05 },
            { text: "lot of tables", start: 3.7 },
            { text: "and chairs.", start: 5.41 },
          ],
          translation: "Nesse período, Hapu faz muitas mesas e cadeiras.",
        },
        // Sentence 3
        {
          segments: [
            { text: "But not only", start: 0 },
            { text: "tables and chairs.", start: 1.65 },
          ],
          translation: "Mas não só mesas e cadeiras.",
        },
        // Sentence 4
        {
          segments: [
            { text: "He makes a", start: 0 },
            { text: "gold necklace, too.", start: 1.53 },
          ],
          translation: "Ele também faz um colar de ouro.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“There!” he thinks", start: 0 },
            { text: "late one night.", start: 1.83 },
          ],
          translation: "“Pronto!”, ele pensa numa noite, já tarde.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“It’s ready.”", start: 0 },
          ],
          translation: "“Está pronto.”",
        },
        // Sentence 7
        {
          segments: [
            { text: "He smiles.", start: 0 },
          ],
          translation: "Ele sorri.",
        },
        // Sentence 8
        {
          segments: [
            { text: "The necklace is", start: 0 },
            { text: "very beautiful.", start: 1.83 },
          ],
          translation: "O colar é muito bonito.",
        },
        // Sentence 9
        {
          segments: [
            { text: "“Queen Cleopatra is", start: 0 },
            { text: "going to like", start: 2.01 },
            { text: "this,” Hapu thinks.", start: 3.72 },
          ],
          translation: "“A rainha Cleópatra vai gostar disso”, pensa Hapu.",
        },
        // Sentence 10
        {
          segments: [
            { text: "“She’s going to", start: 0 },
            { text: "pay a lot", start: 1.71 },
            { text: "of money for", start: 3.18 },
            { text: "it, too. I", start: 4.83 },
            { text: "know she is.”", start: 6.24 },
          ],
          translation: "“Ela também vai pagar muito dinheiro por ele. Eu sei que vai.”",
        },
      ]),
      // ANSWER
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
    },
    {
      id: "page-6",
      title: "Page 6",
      timestamp: "4:15",
      // LISTEN
      localMedia: `${localBase}/page-6.avif`,
      r2: `${imageBase}/page-6.avif`,
      imageAlt: "The palace guards refusing to let Hapu see Cleopatra.",
      mediaPosition: "left",
      prose: `The next morning he goes to Cleopatra's palace. The necklace is in a bag under his shirt. “What do you want?” asks a palace guard. There are two guards. Each one has a sword. “I want to see the Queen,” Hapu answers. Both guards laugh. “Go home, boy,” says one of them. “Queen Cleopatra doesn't see people like you.”`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-6", [
        // Sentence 1
        {
          segments: [
            { text: "The next morning", start: 0 },
            { text: "he goes to", start: 1.89 },
            { text: "Cleopatra’s palace.", start: 3.42 },
          ],
          translation: "Na manhã seguinte, ele vai ao palácio de Cleópatra.",
        },
        // Sentence 2
        {
          segments: [
            { text: "The necklace is", start: 0 },
            { text: "in a bag", start: 1.83 },
            { text: "under his shirt.", start: 3.24 },
          ],
          translation: "O colar está numa bolsa por baixo da camisa.",
        },
        // Sentence 3
        {
          segments: [
            { text: "“What do you", start: 0 },
            { text: "want?” asks a", start: 1.59 },
            { text: "palace guard.", start: 3.18 },
          ],
          translation: "“O que você quer?”, pergunta um guarda do palácio.",
        },
        // Sentence 4
        {
          segments: [
            { text: "There are two", start: 0 },
            { text: "guards.", start: 1.71 },
          ],
          translation: "Há dois guardas.",
        },
        // Sentence 5
        {
          segments: [
            { text: "Each one has", start: 0 },
            { text: "a sword.", start: 1.65 },
          ],
          translation: "Cada um tem uma espada.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“I want to", start: 0 },
            { text: "see the Queen,”", start: 1.47 },
            { text: "Hapu answers.", start: 3.18 },
          ],
          translation: "“Quero ver a rainha”, responde Hapu.",
        },
        // Sentence 7
        {
          segments: [
            { text: "Both guards laugh.", start: 0 },
          ],
          translation: "Os dois guardas riem.",
        },
        // Sentence 8
        {
          segments: [
            { text: "“Go home, boy,”", start: 0 },
            { text: "says one of", start: 1.59 },
            { text: "them.", start: 3.18 },
          ],
          translation: "“Vá para casa, menino”, diz um deles.",
        },
        // Sentence 9
        {
          segments: [
            { text: "“Queen Cleopatra doesn’t", start: 0 },
            { text: "see people like", start: 2.25 },
            { text: "you.”", start: 4.08 },
          ],
          translation: "“A rainha Cleópatra não recebe gente como você.”",
        },
      ]),
      // ANSWER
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
    },
    {
      id: "page-7",
      title: "Page 7",
      timestamp: "4:56",
      // LISTEN
      localMedia: `${localBase}/page-7.avif`,
      r2: `${imageBase}/page-7.avif`,
      imageAlt: "Hapu hearing two men talk in the market.",
      mediaPosition: "left",
      prose: `Hapu is very unhappy. “What do I do now?” he thinks. He leaves the palace and begins to walk home. But ten minutes later he passes two men in the market. “Cleopatra's women are coming here tomorrow morning,” says one. “They're arriving very early. They want to buy lots of new clothes for her.” “That's very good news,” Hapu thinks.`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-7", [
        // Sentence 1
        {
          segments: [
            { text: "Hapu is very", start: 0 },
            { text: "unhappy.", start: 1.65 },
          ],
          translation: "Hapu fica muito infeliz.",
        },
        // Sentence 2
        {
          segments: [
            { text: "“What do I", start: 0 },
            { text: "do now?” he", start: 1.47 },
            { text: "thinks.", start: 2.94 },
          ],
          translation: "“E agora, o que eu faço?”, ele pensa.",
        },
        // Sentence 3
        {
          segments: [
            { text: "He leaves the", start: 0 },
            { text: "palace and begins", start: 1.71 },
            { text: "to walk home.", start: 3.66 },
          ],
          translation: "Ele sai do palácio e começa a voltar para casa.",
        },
        // Sentence 4
        {
          segments: [
            { text: "But ten minutes", start: 0 },
            { text: "later he passes", start: 1.83 },
            { text: "two men in", start: 3.66 },
            { text: "the market.", start: 5.19 },
          ],
          translation: "Mas, dez minutos depois, ele passa por dois homens no mercado.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“Cleopatra’s women are", start: 0 },
            { text: "coming here tomorrow", start: 2.13 },
            { text: "morning,” says one.", start: 4.26 },
          ],
          translation: "“As mulheres de Cleópatra vêm aqui amanhã de manhã”, diz um deles.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“They’re arriving very", start: 0 },
            { text: "early. They want", start: 2.13 },
            { text: "to buy lots", start: 3.96 },
            { text: "of new clothes", start: 5.55 },
            { text: "for her.”", start: 7.32 },
          ],
          translation: "“Elas vão chegar bem cedo. Querem comprar muitas roupas novas para ela.”",
        },
        // Sentence 7
        {
          segments: [
            { text: "“That’s very good", start: 0 },
            { text: "news,” Hapu thinks.", start: 1.83 },
          ],
          translation: "“Essa é uma ótima notícia”, pensa Hapu.",
        },
      ]),
      // ANSWER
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
    },
    {
      id: "page-8",
      title: "Page 8",
      timestamp: "5:39",
      // LISTEN
      prose: `The next day the fireboy gets up very early. He makes a cup of sweet tea for Bak. Then he goes to the market. “I can give the necklace to Cleopatra's women,” he thinks. “They can give it to the Queen for me.” He waits and waits. For a long time, nothing happens. Then the music starts to play. A moment later Hapu sees a long line of people. They are coming from the palace.`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-8", [
        // Sentence 1
        {
          segments: [
            { text: "The next day", start: 0 },
            { text: "the fireboy gets", start: 1.65 },
            { text: "up very early.", start: 3.54 },
          ],
          translation: "No dia seguinte, o menino do fogo acorda bem cedo.",
        },
        // Sentence 2
        {
          segments: [
            { text: "He makes a", start: 0 },
            { text: "cup of sweet", start: 1.53 },
            { text: "tea for Bak.", start: 3.18 },
          ],
          translation: "Ele prepara uma xícara de chá adoçado para Bak.",
        },
        // Sentence 3
        {
          segments: [
            { text: "Then he goes", start: 0 },
            { text: "to the market.", start: 1.65 },
          ],
          translation: "Depois, vai para o mercado.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“I can give", start: 0 },
            { text: "the necklace to", start: 1.53 },
            { text: "Cleopatra’s women,” he", start: 3.36 },
            { text: "thinks.", start: 5.43 },
          ],
          translation: "“Posso dar o colar às mulheres de Cleópatra”, ele pensa.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“They can give", start: 0 },
            { text: "it to the", start: 1.71 },
            { text: "Queen for me.”", start: 3.18 },
          ],
          translation: "“Elas podem entregá-lo à rainha para mim.”",
        },
        // Sentence 6
        {
          segments: [
            { text: "He waits and", start: 0 },
            { text: "waits.", start: 1.65 },
          ],
          translation: "Ele espera e espera.",
        },
        // Sentence 7
        {
          segments: [
            { text: "For a long", start: 0 },
            { text: "time, nothing happens.", start: 1.53 },
          ],
          translation: "Por muito tempo, nada acontece.",
        },
        // Sentence 8
        {
          segments: [
            { text: "Then the music", start: 0 },
            { text: "starts to play.", start: 1.77 },
          ],
          translation: "Então a música começa a tocar.",
        },
        // Sentence 9
        {
          segments: [
            { text: "A moment later", start: 0 },
            { text: "Hapu sees a", start: 1.77 },
            { text: "long line of", start: 3.36 },
            { text: "people.", start: 5.01 },
          ],
          translation: "Um instante depois, Hapu vê uma longa fila de pessoas.",
        },
        // Sentence 10
        {
          segments: [
            { text: "They are coming", start: 0 },
            { text: "from the palace.", start: 1.83 },
          ],
          translation: "Eles estão vindo do palácio.",
        },
      ]),
      // ANSWER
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
    },
    {
      id: "page-9",
      title: "Page 9",
      timestamp: "6:36",
      // LISTEN
      localMedia: `${localBase}/page-8-9.avif`,
      r2: `${imageBase}/page-8-9.avif`,
      imageAlt:
        "Hapu stepping in front of Queen Cleopatra's procession in the market.",
      mediaPosition: "bottom",
      prose: `Four men are carrying a very beautiful chair. A woman is sitting in it. Hapu puts one hand across his eyes. “It's the Queen!” he thinks. “She's coming, too!” A minute later Cleopatra arrives. Suddenly, everyone is very quiet. Then Hapu thinks, “This is the moment.” He runs in front of Cleopatra's chair. “Stop!” he says. “Please, stop!”`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-9", [
        // Sentence 1
        {
          segments: [
            { text: "Four men are", start: 0 },
            { text: "carrying a very", start: 1.65 },
            { text: "beautiful chair.", start: 3.48 },
          ],
          translation: "Quatro homens carregam uma cadeira muito bonita.",
        },
        // Sentence 2
        {
          segments: [
            { text: "A woman is", start: 0 },
            { text: "sitting in it.", start: 1.53 },
          ],
          translation: "Uma mulher está sentada nela.",
        },
        // Sentence 3
        {
          segments: [
            { text: "Hapu puts one", start: 0 },
            { text: "hand across his", start: 1.71 },
            { text: "eyes.", start: 3.54 },
          ],
          translation: "Hapu põe uma mão sobre os olhos.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“It’s the Queen!”", start: 0 },
            { text: "he thinks.", start: 1.71 },
          ],
          translation: "“É a rainha!”, ele pensa.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“She’s coming, too!”", start: 0 },
          ],
          translation: "“Ela também está vindo!”",
        },
        // Sentence 6
        {
          segments: [
            { text: "A minute later", start: 0 },
            { text: "Cleopatra arrives.", start: 1.77 },
          ],
          translation: "Um minuto depois, Cleópatra chega.",
        },
        // Sentence 7
        {
          segments: [
            { text: "Suddenly, everyone is", start: 0 },
            { text: "very quiet.", start: 2.13 },
          ],
          translation: "De repente, todos ficam em silêncio.",
        },
        // Sentence 8
        {
          segments: [
            { text: "Then Hapu thinks,", start: 0 },
            { text: "“This is the", start: 2.29 },
            { text: "moment.”", start: 3.88 },
          ],
          translation: "Então Hapu pensa: “Este é o momento.”",
        },
        // Sentence 9
        {
          segments: [
            { text: "He runs in", start: 0 },
            { text: "front of Cleopatra’s", start: 1.53 },
            { text: "chair.", start: 3.6 },
          ],
          translation: "Ele corre para a frente da cadeira de Cleópatra.",
        },
        // Sentence 10
        {
          segments: [
            { text: "“Stop!” he says.", start: 0 },
          ],
          translation: "“Parem!”, ele diz.",
        },
        // Sentence 11
        {
          segments: [
            { text: "“Please, stop!”", start: 0 },
          ],
          translation: "“Por favor, parem!”",
        },
      ]),
      // ANSWER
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
    },
    {
      id: "page-10",
      title: "Page 10",
      timestamp: "7:30",
      // LISTEN
      localMedia: `${localBase}/page-10.avif`,
      r2: `${imageBase}/page-10.avif`,
      imageAlt: "Hapu giving his necklace to Queen Cleopatra.",
      mediaPosition: "left",
      prose: `The Queen looks at him. “What do you want?” she asks. Hapu gives her the necklace. “Is this really your work?” asks Cleopatra. “Yes, it is,” Hapu answers. “Guards!” says Cleopatra. “Give this boy some money.” She holds the necklace in her hands. “This is beautiful,” she says. Then she leaves.`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-10", [
        // Sentence 1
        {
          segments: [
            { text: "The Queen looks", start: 0 },
            { text: "at him.", start: 1.83 },
          ],
          translation: "A rainha olha para ele.",
        },
        // Sentence 2
        {
          segments: [
            { text: "“What do you", start: 0 },
            { text: "want?” she asks.", start: 1.59 },
          ],
          translation: "“O que você quer?”, pergunta ela.",
        },
        // Sentence 3
        {
          segments: [
            { text: "Hapu gives her", start: 0 },
            { text: "the necklace.", start: 1.77 },
          ],
          translation: "Hapu entrega o colar a ela.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“Is this really", start: 0 },
            { text: "your work?” asks", start: 1.77 },
            { text: "Cleopatra.", start: 3.54 },
          ],
          translation: "“Este trabalho é mesmo seu?”, pergunta Cleópatra.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“Yes, it is,”", start: 0 },
            { text: "Hapu answers.", start: 1.47 },
          ],
          translation: "“Sim, é”, responde Hapu.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“Guards!” says Cleopatra.", start: 0 },
          ],
          translation: "“Guardas!”, diz Cleópatra.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“Give this boy", start: 0 },
            { text: "some money.”", start: 1.71 },
          ],
          translation: "“Deem algum dinheiro a este menino.”",
        },
        // Sentence 8
        {
          segments: [
            { text: "She holds the", start: 0 },
            { text: "necklace in her", start: 1.71 },
            { text: "hands.", start: 3.54 },
          ],
          translation: "Ela segura o colar nas mãos.",
        },
        // Sentence 9
        {
          segments: [
            { text: "“This is beautiful,”", start: 0 },
            { text: "she says.", start: 1.95 },
          ],
          translation: "“Isto é lindo”, ela diz.",
        },
        // Sentence 10
        {
          segments: [
            { text: "Then she leaves.", start: 0 },
          ],
          translation: "Depois, ela vai embora.",
        },
      ]),
      // ANSWER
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
    },
    {
      id: "page-11",
      title: "Page 11",
      timestamp: "8:18",
      // LISTEN
      localMedia: `${localBase}/page-11.avif`,
      r2: `${imageBase}/page-11.avif`,
      imageAlt: "Hapu showing Cleopatra's money to his father.",
      mediaPosition: "left",
      prose: `Hapu runs home. He is very, very happy. Bak is in bed. “Look!” Hapu says. He shows the money from Cleopatra's necklace to his father. “But how...?” Bak closes his eyes, then opens them again. “I don't understand,” he says. Hapu smiles. He sits down and tells his father everything. At the end of the story, Bak says, “You're a good son, Hapu. Thank you.”`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-11", [
        // Sentence 1
        {
          segments: [
            { text: "Hapu runs home.", start: 0 },
          ],
          translation: "Hapu corre para casa.",
        },
        // Sentence 2
        {
          segments: [
            { text: "He is very,", start: 0 },
            { text: "very happy.", start: 1.93 },
          ],
          translation: "Ele está muito, muito feliz.",
        },
        // Sentence 3
        {
          segments: [
            { text: "Bak is in", start: 0 },
            { text: "bed.", start: 1.47 },
          ],
          translation: "Bak está na cama.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“Look!” Hapu says.", start: 0 },
          ],
          translation: "“Olha!”, diz Hapu.",
        },
        // Sentence 5
        {
          segments: [
            { text: "He shows the", start: 0 },
            { text: "money from Cleopatra’s", start: 1.65 },
            { text: "necklace to his", start: 3.84 },
            { text: "father.", start: 5.67 },
          ],
          translation: "Ele mostra ao pai o dinheiro do colar de Cleópatra.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“But how...?”", start: 0 },
          ],
          translation: "“Mas como...?”",
        },
        // Sentence 7
        {
          segments: [
            { text: "Bak closes his", start: 0 },
            { text: "eyes, then opens", start: 1.77 },
            { text: "them again.", start: 3.6 },
          ],
          translation: "Bak fecha os olhos e depois os abre de novo.",
        },
        // Sentence 8
        {
          segments: [
            { text: "“I don’t understand,”", start: 0 },
            { text: "he says.", start: 1.95 },
          ],
          translation: "“Não estou entendendo”, ele diz.",
        },
        // Sentence 9
        {
          segments: [
            { text: "Hapu smiles.", start: 0 },
          ],
          translation: "Hapu sorri.",
        },
        // Sentence 10
        {
          segments: [
            { text: "He sits down", start: 0 },
            { text: "and tells his", start: 1.65 },
            { text: "father everything.", start: 3.36 },
          ],
          translation: "Ele se senta e conta tudo ao pai.",
        },
        // Sentence 11
        {
          segments: [
            { text: "At the end", start: 0 },
            { text: "of the story,", start: 1.53 },
            { text: "Bak says, “You’re", start: 3.58 },
            { text: "a good son,", start: 5.35 },
            { text: "Hapu. Thank you.”", start: 7.28 },
          ],
          translation: "No fim da história, Bak diz: “Você é um bom filho, Hapu. Obrigado.”",
        },
      ]),
      // ANSWER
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
    },
    {
      id: "page-12",
      title: "Page 12",
      timestamp: "9:15",
      // LISTEN
      localMedia: `${localBase}/page-12.avif`,
      r2: `${imageBase}/page-12.avif`,
      imageAlt: "A palace guard finding Hapu beneath the night sky.",
      mediaPosition: "left",
      prose: `That night Hapu looks up at the stars. “Now I can pay for a doctor to visit Father,” he thinks. “Then, after Father is strong again...” But at that moment he stops. One of Cleopatra's guards is standing in front of him. He has a big sword. “Are you Hapu, son of Bak?” he asks. Hapu looks at him. “Yes. Yes, I am,” he answers.`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-12", [
        // Sentence 1
        {
          segments: [
            { text: "That night Hapu", start: 0 },
            { text: "looks up at", start: 1.83 },
            { text: "the stars.", start: 3.42 },
          ],
          translation: "Naquela noite, Hapu olha para as estrelas.",
        },
        // Sentence 2
        {
          segments: [
            { text: "“Now I can", start: 0 },
            { text: "pay for a", start: 1.47 },
            { text: "doctor to visit", start: 2.94 },
            { text: "Father,” he thinks.", start: 4.77 },
          ],
          translation: "“Agora posso pagar um médico para atender o meu pai”, ele pensa.",
        },
        // Sentence 3
        {
          segments: [
            { text: "“Then, after Father", start: 0 },
            { text: "is strong again...”", start: 1.95 },
          ],
          translation: "“Depois, quando o meu pai estiver forte de novo...”",
        },
        // Sentence 4
        {
          segments: [
            { text: "But at that", start: 0 },
            { text: "moment he stops.", start: 1.59 },
          ],
          translation: "Mas, naquele instante, ele para.",
        },
        // Sentence 5
        {
          segments: [
            { text: "One of Cleopatra’s", start: 0 },
            { text: "guards is standing", start: 1.95 },
            { text: "in front of", start: 3.96 },
            { text: "him.", start: 5.55 },
          ],
          translation: "Um dos guardas de Cleópatra está parado diante dele.",
        },
        // Sentence 6
        {
          segments: [
            { text: "He has a", start: 0 },
            { text: "big sword.", start: 1.41 },
          ],
          translation: "Ele tem uma espada grande.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“Are you Hapu,", start: 0 },
            { text: "son of Bak?”", start: 2.05 },
            { text: "he asks.", start: 3.58 },
          ],
          translation: "“Você é Hapu, filho de Bak?”, pergunta ele.",
        },
        // Sentence 8
        {
          segments: [
            { text: "Hapu looks at", start: 0 },
            { text: "him.", start: 1.71 },
          ],
          translation: "Hapu olha para ele.",
        },
        // Sentence 9
        {
          segments: [
            { text: "“Yes. Yes, I", start: 0 },
            { text: "am,” he answers.", start: 1.47 },
          ],
          translation: "“Sim. Sim, sou eu”, responde ele.",
        },
      ]),
      // ANSWER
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
    },
    {
      id: "page-13",
      title: "Page 13",
      timestamp: "10:06",
      // LISTEN
      localMedia: `${localBase}/page-13.avif`,
      r2: `${imageBase}/page-13.avif`,
      imageAlt: "The guard ordering Hapu to come to the palace.",
      mediaPosition: "left",
      prose: `“Come with me,” says the guard. “Queen Cleopatra likes your work. She wants to give you a job at the palace.” “But I have a job,” Hapu says. “I work with my father. I can't leave him. You don't underst...” “No, you don't understand,” the guard says. “When the Queen gives you a job, you take it.” He puts one hand on his sword. “Now go and say goodbye to your father.”`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-13", [
        // Sentence 1
        {
          segments: [
            { text: "“Come with me,”", start: 0 },
            { text: "says the guard.", start: 1.65 },
          ],
          translation: "“Venha comigo”, diz o guarda.",
        },
        // Sentence 2
        {
          segments: [
            { text: "“Queen Cleopatra likes", start: 0 },
            { text: "your work. She", start: 2.19 },
            { text: "wants to give", start: 3.9 },
            { text: "you a job", start: 5.61 },
            { text: "at the palace.”", start: 7.08 },
          ],
          translation: "“A rainha Cleópatra gostou do seu trabalho. Ela quer lhe dar um emprego no palácio.”",
        },
        // Sentence 3
        {
          segments: [
            { text: "“But I have", start: 0 },
            { text: "a job,” Hapu", start: 1.53 },
            { text: "says.", start: 3.06 },
          ],
          translation: "“Mas eu já tenho um trabalho”, diz Hapu.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“I work with", start: 0 },
            { text: "my father. I", start: 1.59 },
            { text: "can’t leave him.", start: 3.18 },
            { text: "You don’t underst...”", start: 5.3 },
          ],
          translation: "“Eu trabalho com o meu pai. Não posso deixá-lo. Você não entende...”",
        },
        // Sentence 5
        {
          segments: [
            { text: "“No, you don’t", start: 0 },
            { text: "understand,” the guard", start: 1.59 },
            { text: "says.", start: 3.72 },
          ],
          translation: "“Não, você é que não entende”, diz o guarda.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“When the Queen", start: 0 },
            { text: "gives you a", start: 1.77 },
            { text: "job, you take", start: 3.36 },
            { text: "it.”", start: 5.01 },
          ],
          translation: "“Quando a rainha oferece um trabalho, você aceita.”",
        },
        // Sentence 7
        {
          segments: [
            { text: "He puts one", start: 0 },
            { text: "hand on his", start: 1.59 },
            { text: "sword.", start: 3.18 },
          ],
          translation: "Ele coloca uma mão na espada.",
        },
        // Sentence 8
        {
          segments: [
            { text: "“Now go and", start: 0 },
            { text: "say goodbye to", start: 1.53 },
            { text: "your father.”", start: 3.3 },
          ],
          translation: "“Agora vá se despedir do seu pai.”",
        },
      ]),
      // ANSWER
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
    },
    {
      id: "page-14",
      title: "Page 14",
      timestamp: "10:58",
      // LISTEN
      localMedia: `${localBase}/page-14.avif`,
      r2: `${imageBase}/page-14.avif`,
      imageAlt: "Hapu explaining his father's illness to Cleopatra.",
      mediaPosition: "left",
      prose: `At the palace, Cleopatra talks to Hapu. She is wearing his necklace. “I want you to live here and make lots of beautiful things for me,” she says. “Thank you, Queen of the Nile,” Hapu says. “But...” “But?” The Queen looks at Hapu. “But... I can't live here. You see, my father is very ill and...” Hapu tells the Queen everything.`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-14", [
        // Sentence 1
        {
          segments: [
            { text: "At the palace,", start: 0 },
            { text: "Cleopatra talks to", start: 2.11 },
            { text: "Hapu.", start: 4.12 },
          ],
          translation: "No palácio, Cleópatra conversa com Hapu.",
        },
        // Sentence 2
        {
          segments: [
            { text: "She is wearing", start: 0 },
            { text: "his necklace.", start: 1.77 },
          ],
          translation: "Ela está usando o colar dele.",
        },
        // Sentence 3
        {
          segments: [
            { text: "“I want you", start: 0 },
            { text: "to live here", start: 1.53 },
            { text: "and make lots", start: 3.18 },
            { text: "of beautiful things", start: 4.89 },
            { text: "for me,” she", start: 6.96 },
            { text: "says.", start: 8.49 },
          ],
          translation: "“Quero que você more aqui e faça muitas coisas bonitas para mim”, ela diz.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“Thank you, Queen", start: 0 },
            { text: "of the Nile,”", start: 1.83 },
            { text: "Hapu says.", start: 3.42 },
          ],
          translation: "“Obrigado, rainha do Nilo”, diz Hapu.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“But...”", start: 0 },
          ],
          translation: "“Mas...”",
        },
        // Sentence 6
        {
          segments: [
            { text: "“But?”", start: 0 },
          ],
          translation: "“Mas...?”",
        },
        // Sentence 7
        {
          segments: [
            { text: "The Queen looks", start: 0 },
            { text: "at Hapu.", start: 1.83 },
          ],
          translation: "A rainha olha para Hapu.",
        },
        // Sentence 8
        {
          segments: [
            { text: "“But... I can’t", start: 0 },
            { text: "live here. You", start: 1.53 },
            { text: "see, my father", start: 3.24 },
            { text: "is very ill", start: 4.95 },
            { text: "and...”", start: 6.54 },
          ],
          translation: "“Mas... eu não posso morar aqui. É que o meu pai está muito doente e...”",
        },
        // Sentence 9
        {
          segments: [
            { text: "Hapu tells the", start: 0 },
            { text: "Queen everything.", start: 1.77 },
          ],
          translation: "Hapu conta tudo à rainha.",
        },
      ]),
      // ANSWER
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
    },
    {
      id: "page-15",
      title: "Page 15",
      timestamp: "11:42",
      // LISTEN
      localMedia: `${localBase}/page-15.avif`,
      r2: `${imageBase}/page-15.avif`,
      imageAlt: "Hapu smiling after Cleopatra gives him and his father work.",
      mediaPosition: "left",
      prose: `At the end of Hapu's story, Cleopatra looks at him. “All right,” she says. “You can go home to your father. But...” “But?” asks Hapu. “But from today, the two of you work only for me. Do you understand?” “Oh, yes!” Hapu smiles. He is very happy. Now he and his father can make lots of beautiful things and be rich. “Yes, I understand.”`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-15", [
        // Sentence 1
        {
          segments: [
            { text: "At the end", start: 0 },
            { text: "of Hapu’s story,", start: 1.53 },
            { text: "Cleopatra looks at", start: 3.7 },
            { text: "him.", start: 5.71 },
          ],
          translation: "No fim da história de Hapu, Cleópatra olha para ele.",
        },
        // Sentence 2
        {
          segments: [
            { text: "“All right,” she", start: 0 },
            { text: "says.", start: 1.71 },
          ],
          translation: "“Está bem”, ela diz.",
        },
        // Sentence 3
        {
          segments: [
            { text: "“You can go", start: 0 },
            { text: "home to your", start: 1.53 },
            { text: "father. But...”", start: 3.18 },
          ],
          translation: "“Você pode voltar para casa, para o seu pai. Mas...”",
        },
        // Sentence 4
        {
          segments: [
            { text: "“But?” asks Hapu.", start: 0 },
          ],
          translation: "“Mas...?”, pergunta Hapu.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“But from today,", start: 0 },
            { text: "the two of", start: 2.17 },
            { text: "you work only", start: 3.7 },
            { text: "for me. Do", start: 5.41 },
            { text: "you understand?”", start: 6.88 },
          ],
          translation: "“Mas, a partir de hoje, vocês dois trabalham só para mim. Entendeu?”",
        },
        // Sentence 6
        {
          segments: [
            { text: "“Oh, yes!”", start: 0 },
          ],
          translation: "“Ah, sim!”",
        },
        // Sentence 7
        {
          segments: [
            { text: "Hapu smiles.", start: 0 },
          ],
          translation: "Hapu sorri.",
        },
        // Sentence 8
        {
          segments: [
            { text: "He is very", start: 0 },
            { text: "happy.", start: 1.53 },
          ],
          translation: "Ele está muito feliz.",
        },
        // Sentence 9
        {
          segments: [
            { text: "Now he and", start: 0 },
            { text: "his father can", start: 1.53 },
            { text: "make lots of", start: 3.3 },
            { text: "beautiful things and", start: 4.95 },
            { text: "be rich.", start: 7.08 },
          ],
          translation: "Agora ele e o pai podem fazer muitas coisas bonitas e ficar ricos.",
        },
        // Sentence 10
        {
          segments: [
            { text: "“Yes, I understand.”", start: 0 },
          ],
          translation: "“Sim, eu entendo.”",
        },
      ]),
      // ANSWER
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
