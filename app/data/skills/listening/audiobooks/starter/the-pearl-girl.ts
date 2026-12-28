import { createSentenceTracks } from "../sentence-tracks";
import type { AudiobookSection } from "./a-new-zealand-adventure";

const imageBase =
  "/media/images/skills/listening/audiobooks/starter/the-pearl-girl";
const localBase =
  "local-media/images/skills/listening/audiobooks/starter/the-pearl-girl";

const audioBase =
  "/media/audio/skills/listening/audiobooks/starter/the-pearl-girl";
const sentenceTracks = createSentenceTracks(audioBase);

export const thePearlGirl = {
  slug: "the-pearl-girl",
  title: "The Pearl Girl",
  audio: "",
  sections: [
    {
      id: "summary",
      title: "Summary",
      // LISTEN
      localMedia: `${localBase}/cover.avif`,
      r2: `${imageBase}/cover.avif`,
      imageAlt: "Cover of The Pearl Girl.",
      mediaPosition: "left",
      prose: "Kate Grant comes from Canada. She is visiting Europe with her mother and father. One evening she sees two men in a museum. They are taking a very famous picture, Girl with a Pearl Earring. What can Kate do?",
    },
    {
      id: "page-1",
      title: "Page 1",
      // LISTEN
      localMedia: `${localBase}/page-1.avif`,
      r2: `${imageBase}/page-1.avif`,
      imageAlt: "Kate and her parents visiting a museum in The Hague.",
      mediaPosition: "left",
      prose: `Kate Grant is fifteen and comes from Canada. She is visiting the Netherlands with her mother and father. On June 8th, the Grants are at a museum in The Hague. “This is very good,” Mr. Grant says. He is looking at a picture of an old man. “Yes,” Mrs. Grant says. “What do you think, Kate?” “It's OK,” Kate says. She looks at her watch. It is 4:45.`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-1", [
        // Sentence 1
        {
          segments: [
            { text: "Kate Grant is", start: 0 },
            { text: "fifteen and comes", start: 1.71 },
            { text: "from Canada.", start: 3.66 },
          ],
          translation: "Kate Grant tem quinze anos e é do Canadá.",
        },
        // Sentence 2
        {
          segments: [
            { text: "She is visiting", start: 0 },
            { text: "the Netherlands with", start: 1.83 },
            { text: "her mother and", start: 3.96 },
            { text: "father.", start: 5.73 },
          ],
          translation: "Ela está visitando a Holanda com a mãe e o pai.",
        },
        // Sentence 3
        {
          segments: [
            { text: "On June 8th,", start: 0 },
            { text: "the Grants are", start: 2.29 },
            { text: "at a museum", start: 4.06 },
            { text: "in The Hague.", start: 5.65 },
          ],
          translation: "No dia 8 de junho, os Grant estão num museu em Haia.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“This is very", start: 0 },
            { text: "good,” Mr. Grant", start: 1.65 },
            { text: "says.", start: 3.36 },
          ],
          translation: "“Isto é muito bom”, diz o sr. Grant.",
        },
        // Sentence 5
        {
          segments: [
            { text: "He is looking", start: 0 },
            { text: "at a picture", start: 1.71 },
            { text: "of an old", start: 3.36 },
            { text: "man.", start: 4.83 },
          ],
          translation: "Ele está olhando para um quadro de um homem idoso.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“Yes,” Mrs. Grant", start: 0 },
            { text: "says.", start: 1.71 },
          ],
          translation: "“Sim”, diz a sra. Grant.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“What do you", start: 0 },
            { text: "think, Kate?”", start: 1.59 },
          ],
          translation: "“O que você acha, Kate?”",
        },
        // Sentence 8
        {
          segments: [
            { text: "“It’s OK,” Kate", start: 0 },
            { text: "says.", start: 1.59 },
          ],
          translation: "“É legal”, diz Kate.",
        },
        // Sentence 9
        {
          segments: [
            { text: "She looks at", start: 0 },
            { text: "her watch.", start: 1.65 },
          ],
          translation: "Ela olha para o relógio.",
        },
        // Sentence 10
        {
          segments: [
            { text: "It is 4:45.", start: 0 },
          ],
          translation: "São 4h45.",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "Where is Kate visiting?",
          options: [
            { option: "She is visiting a museum in Amsterdam." },
            {
              option: "She is visiting a museum in The Hague.",
              isCorrect: true,
            },
            { option: "She is visiting a museum in Paris." },
          ],
        },
        {
          question: "Who is with her?",
          options: [
            { option: "Her mother and father are with her.", isCorrect: true },
            { option: "Her friends from Canada are with her." },
            { option: "Her brother is with her." },
          ],
        },
        {
          question: "What time is it?",
          options: [
            { option: "It is 4:15." },
            { option: "It is 5:40." },
            { option: "It is 4:45.", isCorrect: true },
          ],
        },
      ],
    },
    {
      id: "page-2",
      title: "Page 2",
      timestamp: "0:50",
      // LISTEN
      localMedia: `${localBase}/page-2.avif`,
      r2: `${imageBase}/page-2.avif`,
      imageAlt: "Kate looking at Girl with a Pearl Earring.",
      mediaPosition: "left",
      prose: `Two minutes later she sees a picture of a young girl with an earring. Kate smiles. She loves earrings. She looks at the girl's face. “Who are you?” she thinks. “What are you looking at?” “That's a very famous picture,” Mrs. Grant says. A sign next to it says, “Girl with a Pearl Earring.” “It's beautiful,” Kate says.`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-2", [
        // Sentence 1
        {
          segments: [
            { text: "Two minutes later", start: 0 },
            { text: "she sees a", start: 1.95 },
            { text: "picture of a", start: 3.48 },
            { text: "young girl with", start: 5.13 },
            { text: "an earring.", start: 6.96 },
          ],
          translation: "Dois minutos depois, ela vê um quadro de uma jovem com um brinco.",
        },
        // Sentence 2
        {
          segments: [
            { text: "Kate smiles.", start: 0 },
          ],
          translation: "Kate sorri.",
        },
        // Sentence 3
        {
          segments: [
            { text: "She loves earrings.", start: 0 },
          ],
          translation: "Ela adora brincos.",
        },
        // Sentence 4
        {
          segments: [
            { text: "She looks at", start: 0 },
            { text: "the girl’s face.", start: 1.65 },
          ],
          translation: "Ela olha para o rosto da moça.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“Who are you?”", start: 0 },
            { text: "she thinks.", start: 1.59 },
          ],
          translation: "“Quem é você?”, ela pensa.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“What are you", start: 0 },
            { text: "looking at?”", start: 1.65 },
          ],
          translation: "“Para onde você está olhando?”",
        },
        // Sentence 7
        {
          segments: [
            { text: "“That’s a very", start: 0 },
            { text: "famous picture,” Mrs.", start: 1.65 },
            { text: "Grant says.", start: 4.01 },
          ],
          translation: "“Esse é um quadro muito famoso”, diz a sra. Grant.",
        },
        // Sentence 8
        {
          segments: [
            { text: "A sign next", start: 0 },
            { text: "to it says,", start: 1.59 },
            { text: "“Girl with a", start: 3.52 },
            { text: "Pearl Earring.”", start: 5.11 },
          ],
          translation: "Uma placa ao lado diz: “Moça com Brinco de Pérola”.",
        },
        // Sentence 9
        {
          segments: [
            { text: "“It’s beautiful,” Kate", start: 0 },
            { text: "says.", start: 2.01 },
          ],
          translation: "“É lindo”, diz Kate.",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "Which painting does Kate see?",
          options: [
            { option: "She sees a picture of an old man." },
            {
              option: "She sees Girl with a Pearl Earring.",
              isCorrect: true,
            },
            { option: "She sees a picture of a boat." },
          ],
        },
        {
          question: "Why does she like it?",
          options: [
            {
              option: "She loves earrings and thinks the picture is beautiful.",
              isCorrect: true,
            },
            { option: "She loves the old man in the picture." },
            { option: "She thinks the picture is very old." },
          ],
        },
      ],
    },
    {
      id: "page-3",
      title: "Page 3",
      timestamp: "1:33",
      // LISTEN
      localMedia: `${localBase}/page-3.avif`,
      r2: `${imageBase}/page-3.avif`,
      imageAlt: "The Grants realizing the guidebook is inside the museum.",
      mediaPosition: "left",
      prose: `At 4:58 the Grants are drinking coffee near the museum. “Julia, do you have the guidebook?” Mr. Grant asks. “No, Carl. You have it,” Mrs. Grant says. They look for the guidebook in their bags, then Mr. Grant says, “Oh no, I remember now. It's on a chair near Girl with a Pearl Earring. My passport is in that book!” Kate gets up quickly. “Stay here,” she says. “I can find it.”`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-3", [
        // Sentence 1
        {
          segments: [
            { text: "At 4:58 the", start: 0 },
            { text: "Grants are drinking", start: 2.43 },
            { text: "coffee near the", start: 4.5 },
            { text: "museum.", start: 6.33 },
          ],
          translation: "Às 4h58, os Grant estão tomando café perto do museu.",
        },
        // Sentence 2
        {
          segments: [
            { text: "“Julia, do you", start: 0 },
            { text: "have the guidebook?”", start: 1.65 },
            { text: "Mr. Grant asks.", start: 3.66 },
          ],
          translation: "“Julia, você está com o guia?”, pergunta o sr. Grant.",
        },
        // Sentence 3
        {
          segments: [
            { text: "“No, Carl. You", start: 0 },
            { text: "have it,” Mrs.", start: 1.59 },
            { text: "Grant says.", start: 3.53 },
          ],
          translation: "“Não, Carl. Você é que está com ele”, diz a sra. Grant.",
        },
        // Sentence 4
        {
          segments: [
            { text: "They look for", start: 0 },
            { text: "the guidebook in", start: 1.71 },
            { text: "their bags, then", start: 3.6 },
            { text: "Mr. Grant says,", start: 5.43 },
            { text: "“Oh no, I", start: 7.54 },
            { text: "remember now. It’s", start: 8.89 },
            { text: "on a chair", start: 10.78 },
            { text: "near Girl with", start: 12.31 },
            { text: "a Pearl Earring.", start: 14.08 },
            { text: "My passport is", start: 16.26 },
            { text: "in that book!”", start: 18.03 },
          ],
          translation: "Eles procuram o guia nas bolsas, e então o sr. Grant diz: “Ah, não, agora me lembrei. Ele está numa cadeira perto de Moça com Brinco de Pérola. O meu passaporte está dentro desse livro!”",
        },
        // Sentence 5
        {
          segments: [
            { text: "Kate gets up", start: 0 },
            { text: "quickly.", start: 1.65 },
          ],
          translation: "Kate se levanta depressa.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“Stay here,” she", start: 0 },
            { text: "says.", start: 1.71 },
          ],
          translation: "“Fiquem aqui”, ela diz.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“I can find", start: 0 },
            { text: "it.”", start: 1.53 },
          ],
          translation: "“Eu consigo achar.”",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "Where is Mr. Grant's passport?",
          options: [
            {
              option: "It is in his guidebook on a chair near the painting.",
              isCorrect: true,
            },
            { option: "It is in his coat pocket near the door." },
            { option: "It is in his bag at the café." },
          ],
        },
        {
          question: "Who goes back to find it?",
          options: [
            { option: "Mrs. Grant goes back to find it." },
            { option: "Mr. Grant goes back to find it." },
            { option: "Kate goes back to find it.", isCorrect: true },
          ],
        },
      ],
    },
    {
      id: "page-4",
      title: "Page 4",
      timestamp: "2:26",
      // LISTEN
      localMedia: `${localBase}/page-4.avif`,
      r2: `${imageBase}/page-4.avif`,
      imageAlt: "Kate asking Paul Van Dyck to let her into the museum.",
      mediaPosition: "left",
      prose: `Kate runs to the museum. A guard is closing the door. “Stop!” Kate says. “My father's passport is in the museum.” “I'm sorry, but we close at five o'clock,” the guard says. A sign on his shirt says, “Paul Van Dyck.” “Please,” Kate says. “It's very important.” The guard looks at his watch, then at Kate. “OK,” he says and smiles. “Come with me.”`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-4", [
        // Sentence 1
        {
          segments: [
            { text: "Kate runs to", start: 0 },
            { text: "the museum.", start: 1.65 },
          ],
          translation: "Kate corre para o museu.",
        },
        // Sentence 2
        {
          segments: [
            { text: "A guard is", start: 0 },
            { text: "closing the door.", start: 1.53 },
          ],
          translation: "Um guarda está fechando a porta.",
        },
        // Sentence 3
        {
          segments: [
            { text: "“Stop!” Kate says.", start: 0 },
          ],
          translation: "“Pare!”, diz Kate.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“My father’s passport", start: 0 },
            { text: "is in the", start: 2.07 },
            { text: "museum.”", start: 3.54 },
          ],
          translation: "“O passaporte do meu pai está no museu.”",
        },
        // Sentence 5
        {
          segments: [
            { text: "“I’m sorry, but", start: 0 },
            { text: "we close at", start: 1.65 },
            { text: "five o’clock,” the", start: 3.24 },
            { text: "guard says.", start: 5.07 },
          ],
          translation: "“Sinto muito, mas fechamos às cinco horas”, diz o guarda.",
        },
        // Sentence 6
        {
          segments: [
            { text: "A sign on", start: 0 },
            { text: "his shirt says,", start: 1.47 },
            { text: "“Paul Van Dyck.”", start: 3.64 },
          ],
          translation: "Um crachá na camisa dele diz: “Paul Van Dyck”.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“Please,” Kate says.", start: 0 },
          ],
          translation: "“Por favor”, diz Kate.",
        },
        // Sentence 8
        {
          segments: [
            { text: "“It’s very important.”", start: 0 },
          ],
          translation: "“É muito importante.”",
        },
        // Sentence 9
        {
          segments: [
            { text: "The guard looks", start: 0 },
            { text: "at his watch,", start: 1.83 },
            { text: "then at Kate.", start: 3.88 },
          ],
          translation: "O guarda olha para o relógio e depois para Kate.",
        },
        // Sentence 10
        {
          segments: [
            { text: "“OK,” he says", start: 0 },
            { text: "and smiles.", start: 1.53 },
          ],
          translation: "“Está bem”, ele diz e sorri.",
        },
        // Sentence 11
        {
          segments: [
            { text: "“Come with me.”", start: 0 },
          ],
          translation: "“Venha comigo.”",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "Why does Kate ask to enter the museum?",
          options: [
            { option: "She wants to look at the paintings again." },
            { option: "She wants to find her mother's bag." },
            {
              option: "She wants to find her father's passport.",
              isCorrect: true,
            },
          ],
        },
        {
          question: "Who lets her inside?",
          options: [
            {
              option: "The guard, Paul Van Dyck, lets her inside.",
              isCorrect: true,
            },
            { option: "A policeman lets her inside." },
            { option: "A woman at the door lets her inside." },
          ],
        },
      ],
    },
    {
      id: "page-5",
      title: "Page 5",
      timestamp: "3:14",
      // LISTEN
      localMedia: `${localBase}/page-5.avif`,
      r2: `${imageBase}/page-5.avif`,
      imageAlt: "Kate and Paul hearing voices inside the dark museum.",
      mediaPosition: "left",
      prose: `Kate goes into the museum with Paul Van Dyck. It is dark and there aren't any people in the rooms. “Where is the passport?” Paul asks. “Do you know?” “Yes. It's on a chair near that picture of a girl with an earring,” Kate says. They walk for a minute, then Paul Van Dyck stops. “Shh!” he says. “I can hear voices.”`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-5", [
        // Sentence 1
        {
          segments: [
            { text: "Kate goes into", start: 0 },
            { text: "the museum with", start: 1.77 },
            { text: "Paul Van Dyck.", start: 3.6 },
          ],
          translation: "Kate entra no museu com Paul Van Dyck.",
        },
        // Sentence 2
        {
          segments: [
            { text: "It is dark", start: 0 },
            { text: "and there aren’t", start: 1.53 },
            { text: "any people in", start: 3.36 },
            { text: "the rooms.", start: 5.07 },
          ],
          translation: "Está escuro e não há ninguém nas salas.",
        },
        // Sentence 3
        {
          segments: [
            { text: "“Where is the", start: 0 },
            { text: "passport?” Paul asks.", start: 1.65 },
          ],
          translation: "“Onde está o passaporte?”, pergunta Paul.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“Do you know?”", start: 0 },
          ],
          translation: "“Você sabe?”",
        },
        // Sentence 5
        {
          segments: [
            { text: "“Yes. It’s on", start: 0 },
            { text: "a chair near", start: 1.53 },
            { text: "that picture of", start: 3.18 },
            { text: "a girl with", start: 5.01 },
            { text: "an earring,” Kate", start: 6.6 },
            { text: "says.", start: 8.43 },
          ],
          translation: "“Sei. Está numa cadeira perto daquele quadro da moça com um brinco”, diz Kate.",
        },
        // Sentence 6
        {
          segments: [
            { text: "They walk for", start: 0 },
            { text: "a minute, then", start: 1.71 },
            { text: "Paul Van Dyck", start: 3.42 },
            { text: "stops.", start: 5.13 },
          ],
          translation: "Eles caminham durante um minuto, e então Paul Van Dyck para.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“Shh!” he says.", start: 0 },
          ],
          translation: "“Shh!”, ele diz.",
        },
        // Sentence 8
        {
          segments: [
            { text: "“I can hear", start: 0 },
            { text: "voices.”", start: 1.53 },
          ],
          translation: "“Estou ouvindo vozes.”",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "Where does Kate say the passport is?",
          options: [
            { option: "She says it is in the museum shop." },
            {
              option:
                "She says it is on a chair near the picture of the girl with an earring.",
              isCorrect: true,
            },
            { option: "She says it is in the dark room at the back." },
          ],
        },
        {
          question: "What does Paul hear?",
          options: [
            { option: "He hears voices.", isCorrect: true },
            { option: "He hears a gunshot." },
            { option: "He hears a car in the street." },
          ],
        },
      ],
    },
    {
      id: "page-6",
      title: "Page 6",
      timestamp: "3:56",
      // LISTEN
      localMedia: `${localBase}/page-6.avif`,
      r2: `${imageBase}/page-6.avif`,
      imageAlt: "Kate and Paul confronting two thieves in the museum.",
      mediaPosition: "left",
      prose: `Kate looks at Paul. He isn't smiling now. Then she hears voices, too. “Be very, very quiet,” Paul says. He takes a phone from his coat pocket, but suddenly there are two men in the room. One is tall and has a big, black bag in his hands. The short man has a gun. They look at Kate and Paul. Kate and Paul look at the men. Time stops.`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-6", [
        // Sentence 1
        {
          segments: [
            { text: "Kate looks at", start: 0 },
            { text: "Paul.", start: 1.71 },
          ],
          translation: "Kate olha para Paul.",
        },
        // Sentence 2
        {
          segments: [
            { text: "He isn’t smiling", start: 0 },
            { text: "now.", start: 1.83 },
          ],
          translation: "Ele não está mais sorrindo.",
        },
        // Sentence 3
        {
          segments: [
            { text: "Then she hears", start: 0 },
            { text: "voices, too.", start: 1.77 },
          ],
          translation: "Então ela também ouve vozes.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“Be very, very", start: 0 },
            { text: "quiet,” Paul says.", start: 1.65 },
          ],
          translation: "“Faça muito, muito silêncio”, diz Paul.",
        },
        // Sentence 5
        {
          segments: [
            { text: "He takes a", start: 0 },
            { text: "phone from his", start: 1.53 },
            { text: "coat pocket, but", start: 3.3 },
            { text: "suddenly there are", start: 5.13 },
            { text: "two men in", start: 7.14 },
            { text: "the room.", start: 8.67 },
          ],
          translation: "Ele tira um celular do bolso do casaco, mas de repente há dois homens na sala.",
        },
        // Sentence 6
        {
          segments: [
            { text: "One is tall", start: 0 },
            { text: "and has a", start: 1.59 },
            { text: "big, black bag", start: 3.06 },
            { text: "in his hands.", start: 4.77 },
          ],
          translation: "Um deles é alto e segura uma bolsa preta e grande nas mãos.",
        },
        // Sentence 7
        {
          segments: [
            { text: "The short man", start: 0 },
            { text: "has a gun.", start: 1.71 },
          ],
          translation: "O homem baixo tem uma arma.",
        },
        // Sentence 8
        {
          segments: [
            { text: "They look at", start: 0 },
            { text: "Kate and Paul.", start: 1.65 },
          ],
          translation: "Eles olham para Kate e Paul.",
        },
        // Sentence 9
        {
          segments: [
            { text: "Kate and Paul", start: 0 },
            { text: "look at the", start: 1.71 },
            { text: "men.", start: 3.3 },
          ],
          translation: "Kate e Paul olham para os homens.",
        },
        // Sentence 10
        {
          segments: [
            { text: "Time stops.", start: 0 },
          ],
          translation: "O tempo para.",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "What is the tall man carrying?",
          options: [
            { option: "He is carrying a big black bag.", isCorrect: true },
            { option: "He is carrying a gun." },
            { option: "He is carrying a phone." },
          ],
        },
        {
          question: "Who has a gun?",
          options: [
            { option: "The tall man has a gun." },
            { option: "Paul has a gun." },
            { option: "The short man has a gun.", isCorrect: true },
          ],
        },
      ],
    },
    {
      id: "page-7",
      title: "Page 7",
      timestamp: "4:45",
      // LISTEN
      localMedia: `${localBase}/page-7.avif`,
      r2: `${imageBase}/page-7.avif`,
      imageAlt: "The thieves taking Kate after Paul is injured.",
      mediaPosition: "left",
      prose: `“Put your phone on the floor,” the short man says. “Now!” His voice is cold. “No,” Paul says. Suddenly there is a bang! Paul falls down and says, “My leg!” Kate looks at him. “Get the girl,” says the tall man. The short man puts his cold hand across Kate's mouth. She is very scared. “Come with us,” he says.`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-7", [
        // Sentence 1
        {
          segments: [
            { text: "“Put your phone", start: 0 },
            { text: "on the floor,”", start: 1.77 },
            { text: "the short man", start: 3.42 },
            { text: "says.", start: 5.13 },
          ],
          translation: "“Ponha o celular no chão”, diz o homem baixo.",
        },
        // Sentence 2
        {
          segments: [
            { text: "“Now!”", start: 0 },
          ],
          translation: "“Agora!”",
        },
        // Sentence 3
        {
          segments: [
            { text: "His voice is", start: 0 },
            { text: "cold.", start: 1.65 },
          ],
          translation: "A voz dele é fria.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“No,” Paul says.", start: 0 },
          ],
          translation: "“Não”, diz Paul.",
        },
        // Sentence 5
        {
          segments: [
            { text: "Suddenly there is", start: 0 },
            { text: "a bang!", start: 1.95 },
          ],
          translation: "De repente, ouve-se um estrondo!",
        },
        // Sentence 6
        {
          segments: [
            { text: "Paul falls down", start: 0 },
            { text: "and says, “My", start: 1.83 },
            { text: "leg!”", start: 3.42 },
          ],
          translation: "Paul cai e diz: “A minha perna!”",
        },
        // Sentence 7
        {
          segments: [
            { text: "Kate looks at", start: 0 },
            { text: "him.", start: 1.71 },
          ],
          translation: "Kate olha para ele.",
        },
        // Sentence 8
        {
          segments: [
            { text: "“Get the girl,”", start: 0 },
            { text: "says the tall", start: 1.65 },
            { text: "man.", start: 3.36 },
          ],
          translation: "“Peguem a menina”, diz o homem alto.",
        },
        // Sentence 9
        {
          segments: [
            { text: "The short man", start: 0 },
            { text: "puts his cold", start: 1.71 },
            { text: "hand across Kate’s", start: 3.42 },
            { text: "mouth.", start: 5.37 },
          ],
          translation: "O homem baixo tapa a boca de Kate com a mão fria.",
        },
        // Sentence 10
        {
          segments: [
            { text: "She is very", start: 0 },
            { text: "scared.", start: 1.59 },
          ],
          translation: "Ela está com muito medo.",
        },
        // Sentence 11
        {
          segments: [
            { text: "“Come with us,”", start: 0 },
            { text: "he says.", start: 1.65 },
          ],
          translation: "“Venha conosco”, ele diz.",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "What happens to Paul?",
          options: [
            { option: "He falls and hurts his arm." },
            { option: "He runs away from the thieves." },
            { option: "He is shot in the leg.", isCorrect: true },
          ],
        },
        {
          question: "How does Kate feel?",
          options: [
            { option: "She feels very angry." },
            { option: "She feels very scared.", isCorrect: true },
            { option: "She feels calm and happy." },
          ],
        },
      ],
    },
    {
      id: "page-8",
      title: "Page 8",
      timestamp: "5:32",
      // LISTEN
      localMedia: `${localBase}/page-8.avif`,
      r2: `${imageBase}/page-8.avif`,
      imageAlt: "Kate inside the thieves' car with the stolen painting.",
      mediaPosition: "left",
      prose: `A minute later Kate and the thieves are in a small street behind the museum. They get into a car, and the tall thief drives very quickly for thirty minutes. The men don't talk. Kate is on the floor. She can see a picture in the black bag. It is Girl with a Pearl Earring. “Where are we going?” she thinks. Then she looks up and sees a sign. It says, “Amsterdam 10.”`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-8", [
        // Sentence 1
        {
          segments: [
            { text: "A minute later", start: 0 },
            { text: "Kate and the", start: 1.77 },
            { text: "thieves are in", start: 3.42 },
            { text: "a small street", start: 5.19 },
            { text: "behind the museum.", start: 6.96 },
          ],
          translation: "Um minuto depois, Kate e os ladrões estão numa rua pequena atrás do museu.",
        },
        // Sentence 2
        {
          segments: [
            { text: "They get into", start: 0 },
            { text: "a car, and", start: 1.71 },
            { text: "the tall thief", start: 3.18 },
            { text: "drives very quickly", start: 4.95 },
            { text: "for thirty minutes.", start: 7.02 },
          ],
          translation: "Eles entram num carro, e o ladrão alto dirige muito depressa por trinta minutos.",
        },
        // Sentence 3
        {
          segments: [
            { text: "The men don’t", start: 0 },
            { text: "talk.", start: 1.65 },
          ],
          translation: "Os homens não falam nada.",
        },
        // Sentence 4
        {
          segments: [
            { text: "Kate is on", start: 0 },
            { text: "the floor.", start: 1.53 },
          ],
          translation: "Kate está no chão.",
        },
        // Sentence 5
        {
          segments: [
            { text: "She can see", start: 0 },
            { text: "a picture in", start: 1.59 },
            { text: "the black bag.", start: 3.24 },
          ],
          translation: "Ela consegue ver um quadro dentro da bolsa preta.",
        },
        // Sentence 6
        {
          segments: [
            { text: "It is Girl", start: 0 },
            { text: "with a Pearl", start: 1.53 },
            { text: "Earring.", start: 3.18 },
          ],
          translation: "É Moça com Brinco de Pérola.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“Where are we", start: 0 },
            { text: "going?” she thinks.", start: 1.65 },
          ],
          translation: "“Para onde estamos indo?”, ela pensa.",
        },
        // Sentence 8
        {
          segments: [
            { text: "Then she looks", start: 0 },
            { text: "up and sees", start: 1.77 },
            { text: "a sign.", start: 3.36 },
          ],
          translation: "Então ela olha para cima e vê uma placa.",
        },
        // Sentence 9
        {
          segments: [
            { text: "It says, “Amsterdam", start: 0 },
            { text: "10.”", start: 1.95 },
          ],
          translation: "Nela está escrito “Amsterdam 10”.",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "What is inside the black bag?",
          options: [
            {
              option: "Girl with a Pearl Earring is inside the bag.",
              isCorrect: true,
            },
            { option: "A gun is inside the bag." },
            { option: "Some money is inside the bag." },
          ],
        },
        {
          question: "Which city are the thieves driving toward?",
          options: [
            { option: "They are driving toward The Hague." },
            { option: "They are driving toward Rotterdam." },
            { option: "They are driving toward Amsterdam.", isCorrect: true },
          ],
        },
      ],
    },
    {
      id: "page-9",
      title: "Page 9",
      timestamp: "6:27",
      // LISTEN
      localMedia: `${localBase}/page-9.avif`,
      r2: `${imageBase}/page-9.avif`,
      imageAlt: "The thieves forcing Kate toward the Black Dog.",
      mediaPosition: "left",
      prose: `At 5:40 the car stops. “Get up,” the short thief says. His voice is very quiet. He opens the car door. The gun is under his coat. “Smile,” he says. Kate is scared but she smiles. There are people in the street. She can see a boat. Its name is the Black Dog. The cold gun is next to her back. The tall thief is behind them with his black bag.`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-9", [
        // Sentence 1
        {
          segments: [
            { text: "At 5:40 the", start: 0 },
            { text: "car stops.", start: 2.43 },
          ],
          translation: "Às 5h40, o carro para.",
        },
        // Sentence 2
        {
          segments: [
            { text: "“Get up,” the", start: 0 },
            { text: "short thief says.", start: 1.53 },
          ],
          translation: "“Levante-se”, diz o ladrão baixo.",
        },
        // Sentence 3
        {
          segments: [
            { text: "His voice is", start: 0 },
            { text: "very quiet.", start: 1.65 },
          ],
          translation: "A voz dele é muito baixa.",
        },
        // Sentence 4
        {
          segments: [
            { text: "He opens the", start: 0 },
            { text: "car door.", start: 1.65 },
          ],
          translation: "Ele abre a porta do carro.",
        },
        // Sentence 5
        {
          segments: [
            { text: "The gun is", start: 0 },
            { text: "under his coat.", start: 1.53 },
          ],
          translation: "A arma está por baixo do casaco.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“Smile,” he says.", start: 0 },
          ],
          translation: "“Sorria”, ele diz.",
        },
        // Sentence 7
        {
          segments: [
            { text: "Kate is scared", start: 0 },
            { text: "but she smiles.", start: 1.77 },
          ],
          translation: "Kate está com medo, mas sorri.",
        },
        // Sentence 8
        {
          segments: [
            { text: "There are people", start: 0 },
            { text: "in the street.", start: 1.89 },
          ],
          translation: "Há pessoas na rua.",
        },
        // Sentence 9
        {
          segments: [
            { text: "She can see", start: 0 },
            { text: "a boat.", start: 1.59 },
          ],
          translation: "Ela consegue ver um barco.",
        },
        // Sentence 10
        {
          segments: [
            { text: "Its name is", start: 0 },
            { text: "the Black Dog.", start: 1.59 },
          ],
          translation: "O nome dele é Black Dog.",
        },
        // Sentence 11
        {
          segments: [
            { text: "The cold gun", start: 0 },
            { text: "is next to", start: 1.65 },
            { text: "her back.", start: 3.18 },
          ],
          translation: "A arma fria está junto das costas dela.",
        },
        // Sentence 12
        {
          segments: [
            { text: "The tall thief", start: 0 },
            { text: "is behind them", start: 1.77 },
            { text: "with his black", start: 3.54 },
            { text: "bag.", start: 5.31 },
          ],
          translation: "O ladrão alto está atrás deles com a bolsa preta.",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "What is the boat called?",
          options: [
            { option: "The boat is called the Sea Girl." },
            { option: "The boat is called the Black Dog.", isCorrect: true },
            { option: "The boat is called the Pearl." },
          ],
        },
        {
          question: "Why does Kate smile even though she is scared?",
          options: [
            {
              option:
                "She smiles because the thief orders her to, and the gun is at her back.",
              isCorrect: true,
            },
            { option: "She smiles because she sees her mother." },
            { option: "She smiles because she is happy to leave the museum." },
          ],
        },
      ],
    },
    {
      id: "page-10",
      title: "Page 10",
      timestamp: "7:18",
      // LISTEN
      localMedia: `${localBase}/page-10.avif`,
      r2: `${imageBase}/page-10.avif`,
      imageAlt: "Kate being held in the kitchen of the Black Dog.",
      mediaPosition: "left",
      prose: `“Sit down and be quiet!” says the short thief. They are in the Black Dog's kitchen. It has one small window. Kate sits on a chair, and the men close the door and go. Later, Kate hears their voices. “What do we do now?” the short man says. “We send a note to her family,” the tall thief answers. “They want the girl back. We want money. It isn't difficult.”`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-10", [
        // Sentence 1
        {
          segments: [
            { text: "“Sit down and", start: 0 },
            { text: "be quiet!” says", start: 1.65 },
            { text: "the short thief.", start: 3.36 },
          ],
          translation: "“Sente-se e fique quieta!”, diz o ladrão baixo.",
        },
        // Sentence 2
        {
          segments: [
            { text: "They are in", start: 0 },
            { text: "the Black Dog’s", start: 1.59 },
            { text: "kitchen.", start: 3.36 },
          ],
          translation: "Eles estão na cozinha do Black Dog.",
        },
        // Sentence 3
        {
          segments: [
            { text: "It has one", start: 0 },
            { text: "small window.", start: 1.53 },
          ],
          translation: "Ela tem apenas uma janela pequena.",
        },
        // Sentence 4
        {
          segments: [
            { text: "Kate sits on", start: 0 },
            { text: "a chair, and", start: 1.65 },
            { text: "the men close", start: 3.24 },
            { text: "the door and", start: 4.95 },
            { text: "go.", start: 6.6 },
          ],
          translation: "Kate senta numa cadeira, e os homens fecham a porta e vão embora.",
        },
        // Sentence 5
        {
          segments: [
            { text: "Later, Kate hears", start: 0 },
            { text: "their voices.", start: 1.89 },
          ],
          translation: "Mais tarde, Kate ouve as vozes deles.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“What do we", start: 0 },
            { text: "do now?” the", start: 1.53 },
            { text: "short man says.", start: 3.06 },
          ],
          translation: "“E agora, o que fazemos?”, diz o homem baixo.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“We send a", start: 0 },
            { text: "note to her", start: 1.47 },
            { text: "family,” the tall", start: 3.06 },
            { text: "thief answers.", start: 4.89 },
          ],
          translation: "“Mandamos um bilhete para a família dela”, responde o ladrão alto.",
        },
        // Sentence 8
        {
          segments: [
            { text: "“They want the", start: 0 },
            { text: "girl back. We", start: 1.71 },
            { text: "want money. It", start: 3.36 },
            { text: "isn’t difficult.”", start: 5.07 },
          ],
          translation: "“Eles querem a menina de volta. Nós queremos dinheiro. Não é difícil.”",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "Where do the thieves lock Kate?",
          options: [
            { option: "They lock her in the boat's bedroom." },
            { option: "They lock her in the museum." },
            { option: "They lock her in the boat's kitchen.", isCorrect: true },
          ],
        },
        {
          question: "Why do they want to contact her family?",
          options: [
            { option: "They want to say sorry to her family." },
            {
              option: "They want money in return for Kate.",
              isCorrect: true,
            },
            { option: "They want her family to bring the guidebook." },
          ],
        },
      ],
    },
    {
      id: "page-11",
      title: "Page 11",
      timestamp: "8:11",
      // LISTEN
      localMedia: `${localBase}/page-11.avif`,
      r2: `${imageBase}/page-11.avif`,
      imageAlt: "Kate putting her message inside a bottle.",
      mediaPosition: "left",
      prose: `Kate is very scared. She looks around the kitchen. Suddenly, she sees a ship in a bottle. There is a pen next to it. Quickly she writes a note. It says: “I'm on the Black Dog with two thieves. They have Girl with a Pearl Earring. Call the police! My name is Kate Grant.” Then she puts her note in the bottle. She opens the small window and throws the bottle into the canal.`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-11", [
        // Sentence 1
        {
          segments: [
            { text: "Kate is very", start: 0 },
            { text: "scared.", start: 1.65 },
          ],
          translation: "Kate está com muito medo.",
        },
        // Sentence 2
        {
          segments: [
            { text: "She looks around", start: 0 },
            { text: "the kitchen.", start: 1.89 },
          ],
          translation: "Ela olha em volta da cozinha.",
        },
        // Sentence 3
        {
          segments: [
            { text: "Suddenly, she sees", start: 0 },
            { text: "a ship in", start: 1.95 },
            { text: "a bottle.", start: 3.42 },
          ],
          translation: "De repente, ela vê um navio dentro de uma garrafa.",
        },
        // Sentence 4
        {
          segments: [
            { text: "There is a", start: 0 },
            { text: "pen next to", start: 1.53 },
            { text: "it.", start: 3.12 },
          ],
          translation: "Há uma caneta ao lado.",
        },
        // Sentence 5
        {
          segments: [
            { text: "Quickly she writes", start: 0 },
            { text: "a note.", start: 2.01 },
          ],
          translation: "Depressa, ela escreve um bilhete.",
        },
        // Sentence 6
        {
          segments: [
            { text: "It says: “I’m", start: 0 },
            { text: "on the Black", start: 1.53 },
            { text: "Dog with two", start: 3.18 },
            { text: "thieves. They have", start: 4.83 },
            { text: "Girl with a", start: 6.78 },
            { text: "Pearl Earring. Call", start: 8.37 },
            { text: "the police! My", start: 10.38 },
            { text: "name is Kate", start: 12.09 },
            { text: "Grant.”", start: 13.74 },
          ],
          translation: "Nele está escrito: “Estou no Black Dog com dois ladrões. Eles estão com Moça com Brinco de Pérola. Chamem a polícia! Meu nome é Kate Grant.”",
        },
        // Sentence 7
        {
          segments: [
            { text: "Then she puts", start: 0 },
            { text: "her note in", start: 1.71 },
            { text: "the bottle.", start: 3.3 },
          ],
          translation: "Depois, ela coloca o bilhete dentro da garrafa.",
        },
        // Sentence 8
        {
          segments: [
            { text: "She opens the", start: 0 },
            { text: "small window and", start: 1.71 },
            { text: "throws the bottle", start: 3.6 },
            { text: "into the canal.", start: 5.55 },
          ],
          translation: "Ela abre a janela pequena e joga a garrafa no canal.",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "What does Kate write?",
          options: [
            {
              option: "She writes a note asking someone to call the police.",
              isCorrect: true,
            },
            { option: "She writes a letter to her mother." },
            { option: "She writes a list of the thieves' names." },
          ],
        },
        {
          question: "How does she send her message?",
          options: [
            { option: "She gives the note to a woman in the street." },
            { option: "She calls the police with Paul's phone." },
            {
              option: "She puts it in a bottle and throws it into the canal.",
              isCorrect: true,
            },
          ],
        },
      ],
    },
    {
      id: "page-12",
      title: "Page 12",
      timestamp: "9:04",
      // LISTEN
      localMedia: `${localBase}/page-12.avif`,
      r2: `${imageBase}/page-12.avif`,
      imageAlt: "An old man finding Kate's bottle in the canal.",
      mediaPosition: "left",
      prose: `At 9:15 that evening the bottle is a kilometre from the Black Dog. An old man is walking next to the canal. He stops. “A ship in a bottle!” he thinks. “That's interesting.” He picks the bottle out of the water. Then he sees Kate's note and reads it. “Thieves!” he thinks. “This is important.” He makes a call. “Hello? Police?” he says. He is talking very quickly. “Listen to this.”`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-12", [
        // Sentence 1
        {
          segments: [
            { text: "At 9:15 that", start: 0 },
            { text: "evening the bottle", start: 2.49 },
            { text: "is a kilometre", start: 4.5 },
            { text: "from the Black", start: 6.27 },
            { text: "Dog.", start: 8.04 },
          ],
          translation: "Às 9h15 daquela noite, a garrafa está a um quilômetro do Black Dog.",
        },
        // Sentence 2
        {
          segments: [
            { text: "An old man", start: 0 },
            { text: "is walking next", start: 1.53 },
            { text: "to the canal.", start: 3.36 },
          ],
          translation: "Um homem idoso está caminhando ao lado do canal.",
        },
        // Sentence 3
        {
          segments: [
            { text: "He stops.", start: 0 },
          ],
          translation: "Ele para.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“A ship in", start: 0 },
            { text: "a bottle!” he", start: 1.47 },
            { text: "thinks.", start: 3.06 },
          ],
          translation: "“Um navio numa garrafa!”, ele pensa.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“That’s interesting.”", start: 0 },
          ],
          translation: "“Que interessante.”",
        },
        // Sentence 6
        {
          segments: [
            { text: "He picks the", start: 0 },
            { text: "bottle out of", start: 1.65 },
            { text: "the water.", start: 3.36 },
          ],
          translation: "Ele tira a garrafa da água.",
        },
        // Sentence 7
        {
          segments: [
            { text: "Then he sees", start: 0 },
            { text: "Kate’s note and", start: 1.65 },
            { text: "reads it.", start: 3.42 },
          ],
          translation: "Então ele vê o bilhete de Kate e o lê.",
        },
        // Sentence 8
        {
          segments: [
            { text: "“Thieves!” he thinks.", start: 0 },
          ],
          translation: "“Ladrões!”, ele pensa.",
        },
        // Sentence 9
        {
          segments: [
            { text: "“This is important.”", start: 0 },
          ],
          translation: "“Isto é importante.”",
        },
        // Sentence 10
        {
          segments: [
            { text: "He makes a", start: 0 },
            { text: "call.", start: 1.53 },
          ],
          translation: "Ele faz uma ligação.",
        },
        // Sentence 11
        {
          segments: [
            { text: "“Hello? Police?” he", start: 0 },
            { text: "says.", start: 1.83 },
          ],
          translation: "“Alô? Polícia?”, ele diz.",
        },
        // Sentence 12
        {
          segments: [
            { text: "He is talking", start: 0 },
            { text: "very quickly.", start: 1.71 },
          ],
          translation: "Ele fala muito depressa.",
        },
        // Sentence 13
        {
          segments: [
            { text: "“Listen to this.”", start: 0 },
          ],
          translation: "“Ouça isto.”",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "Who finds the bottle?",
          options: [
            { option: "A policeman finds the bottle." },
            { option: "An old man finds the bottle.", isCorrect: true },
            { option: "A woman in a boat finds the bottle." },
          ],
        },
        {
          question: "Who does he call?",
          options: [
            { option: "He calls the police.", isCorrect: true },
            { option: "He calls the museum." },
            { option: "He calls Kate's family." },
          ],
        },
      ],
    },
    {
      id: "page-13",
      title: "Page 13",
      timestamp: "10:04",
      // LISTEN
      localMedia: `${localBase}/page-13.avif`,
      r2: `${imageBase}/page-13.avif`,
      imageAlt: "Police rescuing Kate from the Black Dog.",
      mediaPosition: "left",
      prose: `At 11:25 Kate is trying to sleep in the Black Dog's kitchen. Suddenly her eyes open. She can hear a woman's voice. “Police!” the woman says. “Put the gun on the floor. That's right. Now put your hands on your head. Quickly!” Then the kitchen door opens. Kate sees three policemen and two policewomen. “It's OK,” one of the policemen says. “We're here now.”`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-13", [
        // Sentence 1
        {
          segments: [
            { text: "At 11:25 Kate", start: 0 },
            { text: "is trying to", start: 2.85 },
            { text: "sleep in the", start: 4.5 },
            { text: "Black Dog’s kitchen.", start: 6.15 },
          ],
          translation: "Às 11h25, Kate está tentando dormir na cozinha do Black Dog.",
        },
        // Sentence 2
        {
          segments: [
            { text: "Suddenly her eyes", start: 0 },
            { text: "open.", start: 1.95 },
          ],
          translation: "De repente, ela abre os olhos.",
        },
        // Sentence 3
        {
          segments: [
            { text: "She can hear", start: 0 },
            { text: "a woman’s voice.", start: 1.65 },
          ],
          translation: "Ela consegue ouvir a voz de uma mulher.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“Police!” the woman", start: 0 },
            { text: "says.", start: 1.89 },
          ],
          translation: "“Polícia!”, diz a mulher.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“Put the gun", start: 0 },
            { text: "on the floor.", start: 1.59 },
            { text: "That’s right. Now", start: 3.59 },
            { text: "put your hands", start: 5.42 },
            { text: "on your head.", start: 7.19 },
            { text: "Quickly!”", start: 9.19 },
          ],
          translation: "“Ponha a arma no chão. Isso. Agora ponha as mãos na cabeça. Depressa!”",
        },
        // Sentence 6
        {
          segments: [
            { text: "Then the kitchen", start: 0 },
            { text: "door opens.", start: 1.89 },
          ],
          translation: "Então a porta da cozinha se abre.",
        },
        // Sentence 7
        {
          segments: [
            { text: "Kate sees three", start: 0 },
            { text: "policemen and two", start: 1.83 },
            { text: "policewomen.", start: 3.78 },
          ],
          translation: "Kate vê três policiais homens e duas policiais.",
        },
        // Sentence 8
        {
          segments: [
            { text: "“It’s OK,” one", start: 0 },
            { text: "of the policemen", start: 1.53 },
            { text: "says.", start: 3.42 },
          ],
          translation: "“Está tudo bem”, diz um dos policiais.",
        },
        // Sentence 9
        {
          segments: [
            { text: "“We’re here now.”", start: 0 },
          ],
          translation: "“Agora nós estamos aqui.”",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "Who arrives on the Black Dog?",
          options: [
            { option: "Two policemen arrive on the boat." },
            { option: "The museum's director arrives on the boat." },
            {
              option: "Three policemen and two policewomen arrive on the boat.",
              isCorrect: true,
            },
          ],
        },
        {
          question: "What happens to Kate?",
          options: [
            { option: "The thieves take her to Amsterdam." },
            { option: "The police rescue her.", isCorrect: true },
            { option: "She escapes from the boat alone." },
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
      imageAlt: "Kate receiving pearl earrings from the museum director.",
      mediaPosition: "left",
      prose: `Two days later Kate is in The Hague again with her mother and father. Some TV people are there, too. The museum's director and Paul Van Dyck are standing next to her. The director smiles. “Thank you very much, Kate,” he says. Then he gives her a small bag. Kate opens it and smiles. In the bag, there are two beautiful pearl earrings.`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-14", [
        // Sentence 1
        {
          segments: [
            { text: "Two days later", start: 0 },
            { text: "Kate is in", start: 1.77 },
            { text: "The Hague again", start: 3.3 },
            { text: "with her mother", start: 5.13 },
            { text: "and father.", start: 6.96 },
          ],
          translation: "Dois dias depois, Kate está em Haia de novo, com a mãe e o pai.",
        },
        // Sentence 2
        {
          segments: [
            { text: "Some TV people", start: 0 },
            { text: "are there, too.", start: 1.77 },
          ],
          translation: "Algumas pessoas da televisão também estão lá.",
        },
        // Sentence 3
        {
          segments: [
            { text: "The museum’s director", start: 0 },
            { text: "and Paul Van", start: 2.13 },
            { text: "Dyck are standing", start: 3.78 },
            { text: "next to her.", start: 5.73 },
          ],
          translation: "O diretor do museu e Paul Van Dyck estão ao lado dela.",
        },
        // Sentence 4
        {
          segments: [
            { text: "The director smiles.", start: 0 },
          ],
          translation: "O diretor sorri.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“Thank you very", start: 0 },
            { text: "much, Kate,” he", start: 1.77 },
            { text: "says.", start: 3.42 },
          ],
          translation: "“Muito obrigado, Kate”, ele diz.",
        },
        // Sentence 6
        {
          segments: [
            { text: "Then he gives", start: 0 },
            { text: "her a small", start: 1.71 },
            { text: "bag.", start: 3.3 },
          ],
          translation: "Depois, ele entrega a ela uma bolsa pequena.",
        },
        // Sentence 7
        {
          segments: [
            { text: "Kate opens it", start: 0 },
            { text: "and smiles.", start: 1.71 },
          ],
          translation: "Kate abre a bolsa e sorri.",
        },
        // Sentence 8
        {
          segments: [
            { text: "In the bag,", start: 0 },
            { text: "there are two", start: 1.93 },
            { text: "beautiful pearl earrings.", start: 3.64 },
          ],
          translation: "Dentro da bolsa, há dois lindos brincos de pérola.",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "Who thanks Kate?",
          options: [
            {
              option: "The museum's director thanks her.",
              isCorrect: true,
            },
            { option: "Paul Van Dyck thanks her." },
            { option: "A TV reporter thanks her." },
          ],
        },
        {
          question: "What gift does she receive?",
          options: [
            { option: "She receives a guidebook." },
            { option: "She receives a picture of the girl." },
            { option: "She receives two pearl earrings.", isCorrect: true },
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
            alt: "Kate and her parents visiting a museum in The Hague.",
            summary: "Kate and her parents visit a museum in The Hague.",
          },
          {
            img: `${imageBase}/page-2.avif`,
            alt: "Kate looking at Girl with a Pearl Earring.",
            summary:
              "Kate sees Girl with a Pearl Earring and thinks it is beautiful.",
          },
          {
            img: `${imageBase}/page-3.avif`,
            alt: "The Grants realizing the guidebook is inside the museum.",
            summary:
              "Mr. Grant remembers his passport is in the guidebook at the museum.",
          },
          {
            img: `${imageBase}/page-4.avif`,
            alt: "Kate asking Paul Van Dyck to let her into the museum.",
            summary: "The guard lets Kate go into the museum with him.",
          },
          {
            img: `${imageBase}/page-5.avif`,
            alt: "Kate and Paul hearing voices inside the dark museum.",
            summary: "Kate and Paul walk in the dark museum and hear voices.",
          },
          {
            img: `${imageBase}/page-6.avif`,
            alt: "Kate and Paul confronting two thieves in the museum.",
            summary: "Kate and Paul see two men with a black bag and a gun.",
          },
          {
            img: `${imageBase}/page-7.avif`,
            alt: "The thieves taking Kate after Paul is injured.",
            summary:
              "The short man shoots Paul’s leg and the thieves take Kate.",
          },
          {
            img: `${imageBase}/page-8.avif`,
            alt: "Kate inside the thieves' car with the stolen painting.",
            summary: "The thieves drive Kate away in a car toward Amsterdam.",
          },
          {
            img: `${imageBase}/page-9.avif`,
            alt: "The thieves forcing Kate toward the Black Dog.",
            summary: "The thieves take Kate to a boat called the Black Dog.",
          },
          {
            img: `${imageBase}/page-10.avif`,
            alt: "Kate being held in the kitchen of the Black Dog.",
            summary:
              "The thieves lock Kate in the boat’s kitchen and want money.",
          },
          {
            img: `${imageBase}/page-11.avif`,
            alt: "Kate putting her message inside a bottle.",
            summary:
              "Kate puts a note in a bottle and throws it into the canal.",
          },
          {
            img: `${imageBase}/page-12.avif`,
            alt: "An old man finding Kate's bottle in the canal.",
            summary: "An old man finds Kate’s bottle and calls the police.",
          },
          {
            img: `${imageBase}/page-13.avif`,
            alt: "Police rescuing Kate from the Black Dog.",
            summary: "The police arrive on the boat and rescue Kate.",
          },
          {
            img: `${imageBase}/page-14.avif`,
            alt: "Kate receiving pearl earrings from the museum director.",
            summary: "The museum director gives Kate two pearl earrings.",
          },
        ],
      },
    },
  ] satisfies AudiobookSection[],
};
