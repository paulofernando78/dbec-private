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
            { word: "Kate" },
            { word: "Grant" },
            { word: "is" },
            { word: "fifteen" },
            { word: "and" },
            { word: "comes" },
            { word: "from" },
            { word: "Canada." },
          ],
          translation: "Kate Grant tem quinze anos e é do Canadá.",
        },
        // Sentence 2
        {
          segments: [
            { word: "She" },
            { word: "is" },
            { word: "visiting" },
            { word: "the" },
            { word: "Netherlands" },
            { word: "with" },
            { word: "her" },
            { word: "mother" },
            { word: "and" },
            { word: "father." },
          ],
          translation: "Ela está visitando a Holanda com a mãe e o pai.",
        },
        // Sentence 3
        {
          segments: [
            { word: "On" },
            { word: "June" },
            { word: "8th," },
            { word: "the" },
            { word: "Grants" },
            { word: "are" },
            { word: "at" },
            { word: "a" },
            { word: "museum" },
            { word: "in" },
            { word: "The" },
            { word: "Hague." },
          ],
          translation: "No dia 8 de junho, os Grant estão num museu em Haia.",
        },
        // Sentence 4
        {
          segments: [
            { word: "“This" },
            { word: "is" },
            { word: "very" },
            { word: "good,”" },
            { word: "Mr." },
            { word: "Grant" },
            { word: "says." },
          ],
          translation: "“Isto é muito bom”, diz o sr. Grant.",
        },
        // Sentence 5
        {
          segments: [
            { word: "He" },
            { word: "is" },
            { word: "looking" },
            { word: "at" },
            { word: "a" },
            { word: "picture" },
            { word: "of" },
            { word: "an" },
            { word: "old" },
            { word: "man." },
          ],
          translation: "Ele está olhando para um quadro de um homem idoso.",
        },
        // Sentence 6
        {
          segments: [
            { word: "“Yes,”" },
            { word: "Mrs." },
            { word: "Grant" },
            { word: "says." },
          ],
          translation: "“Sim”, diz a sra. Grant.",
        },
        // Sentence 7
        {
          segments: [
            { word: "“What" },
            { word: "do" },
            { word: "you" },
            { word: "think," },
            { word: "Kate?”" },
          ],
          translation: "“O que você acha, Kate?”",
        },
        // Sentence 8
        {
          segments: [
            { word: "“It’s" },
            { word: "OK,”" },
            { word: "Kate" },
            { word: "says." },
          ],
          translation: "“É legal”, diz Kate.",
        },
        // Sentence 9
        {
          segments: [
            { word: "She" },
            { word: "looks" },
            { word: "at" },
            { word: "her" },
            { word: "watch." },
          ],
          translation: "Ela olha para o relógio.",
        },
        // Sentence 10
        {
          segments: [
            { word: "It" },
            { word: "is" },
            { word: "4:45." },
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
            { word: "Two" },
            { word: "minutes" },
            { word: "later" },
            { word: "she" },
            { word: "sees" },
            { word: "a" },
            { word: "picture" },
            { word: "of" },
            { word: "a" },
            { word: "young" },
            { word: "girl" },
            { word: "with" },
            { word: "an" },
            { word: "earring." },
          ],
          translation: "Dois minutos depois, ela vê um quadro de uma jovem com um brinco.",
        },
        // Sentence 2
        {
          segments: [
            { word: "Kate" },
            { word: "smiles." },
          ],
          translation: "Kate sorri.",
        },
        // Sentence 3
        {
          segments: [
            { word: "She" },
            { word: "loves" },
            { word: "earrings." },
          ],
          translation: "Ela adora brincos.",
        },
        // Sentence 4
        {
          segments: [
            { word: "She" },
            { word: "looks" },
            { word: "at" },
            { word: "the" },
            { word: "girl’s" },
            { word: "face." },
          ],
          translation: "Ela olha para o rosto da moça.",
        },
        // Sentence 5
        {
          segments: [
            { word: "“Who" },
            { word: "are" },
            { word: "you?”" },
            { word: "she" },
            { word: "thinks." },
          ],
          translation: "“Quem é você?”, ela pensa.",
        },
        // Sentence 6
        {
          segments: [
            { word: "“What" },
            { word: "are" },
            { word: "you" },
            { word: "looking" },
            { word: "at?”" },
          ],
          translation: "“Para onde você está olhando?”",
        },
        // Sentence 7
        {
          segments: [
            { word: "“That’s" },
            { word: "a" },
            { word: "very" },
            { word: "famous" },
            { word: "picture,”" },
            { word: "Mrs." },
            { word: "Grant" },
            { word: "says." },
          ],
          translation: "“Esse é um quadro muito famoso”, diz a sra. Grant.",
        },
        // Sentence 8
        {
          segments: [
            { word: "A" },
            { word: "sign" },
            { word: "next" },
            { word: "to" },
            { word: "it" },
            { word: "says," },
            { word: "“Girl" },
            { word: "with" },
            { word: "a" },
            { word: "Pearl" },
            { word: "Earring.”" },
          ],
          translation: "Uma placa ao lado diz: “Moça com Brinco de Pérola”.",
        },
        // Sentence 9
        {
          segments: [
            { word: "“It’s" },
            { word: "beautiful,”" },
            { word: "Kate" },
            { word: "says." },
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
            { word: "At" },
            { word: "4:58" },
            { word: "the" },
            { word: "Grants" },
            { word: "are" },
            { word: "drinking" },
            { word: "coffee" },
            { word: "near" },
            { word: "the" },
            { word: "museum." },
          ],
          translation: "Às 4h58, os Grant estão tomando café perto do museu.",
        },
        // Sentence 2
        {
          segments: [
            { word: "“Julia," },
            { word: "do" },
            { word: "you" },
            { word: "have" },
            { word: "the" },
            { word: "guidebook?”" },
            { word: "Mr." },
            { word: "Grant" },
            { word: "asks." },
          ],
          translation: "“Julia, você está com o guia?”, pergunta o sr. Grant.",
        },
        // Sentence 3
        {
          segments: [
            { word: "“No," },
            { word: "Carl." },
            { word: "You" },
            { word: "have" },
            { word: "it,”" },
            { word: "Mrs." },
            { word: "Grant" },
            { word: "says." },
          ],
          translation: "“Não, Carl. Você é que está com ele”, diz a sra. Grant.",
        },
        // Sentence 4
        {
          segments: [
            { word: "They" },
            { word: "look" },
            { word: "for" },
            { word: "the" },
            { word: "guidebook" },
            { word: "in" },
            { word: "their" },
            { word: "bags," },
            { word: "then" },
            { word: "Mr." },
            { word: "Grant" },
            { word: "says," },
            { word: "“Oh" },
            { word: "no," },
            { word: "I" },
            { word: "remember" },
            { word: "now." },
            { word: "It’s" },
            { word: "on" },
            { word: "a" },
            { word: "chair" },
            { word: "near" },
            { word: "Girl" },
            { word: "with" },
            { word: "a" },
            { word: "Pearl" },
            { word: "Earring." },
            { word: "My" },
            { word: "passport" },
            { word: "is" },
            { word: "in" },
            { word: "that" },
            { word: "book!”" },
          ],
          translation: "Eles procuram o guia nas bolsas, e então o sr. Grant diz: “Ah, não, agora me lembrei. Ele está numa cadeira perto de Moça com Brinco de Pérola. O meu passaporte está dentro desse livro!”",
        },
        // Sentence 5
        {
          segments: [
            { word: "Kate" },
            { word: "gets" },
            { word: "up" },
            { word: "quickly." },
          ],
          translation: "Kate se levanta depressa.",
        },
        // Sentence 6
        {
          segments: [
            { word: "“Stay" },
            { word: "here,”" },
            { word: "she" },
            { word: "says." },
          ],
          translation: "“Fiquem aqui”, ela diz.",
        },
        // Sentence 7
        {
          segments: [
            { word: "“I" },
            { word: "can" },
            { word: "find" },
            { word: "it.”" },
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
            { word: "Kate" },
            { word: "runs" },
            { word: "to" },
            { word: "the" },
            { word: "museum." },
          ],
          translation: "Kate corre para o museu.",
        },
        // Sentence 2
        {
          segments: [
            { word: "A" },
            { word: "guard" },
            { word: "is" },
            { word: "closing" },
            { word: "the" },
            { word: "door." },
          ],
          translation: "Um guarda está fechando a porta.",
        },
        // Sentence 3
        {
          segments: [
            { word: "“Stop!”" },
            { word: "Kate" },
            { word: "says." },
          ],
          translation: "“Pare!”, diz Kate.",
        },
        // Sentence 4
        {
          segments: [
            { word: "“My" },
            { word: "father’s" },
            { word: "passport" },
            { word: "is" },
            { word: "in" },
            { word: "the" },
            { word: "museum.”" },
          ],
          translation: "“O passaporte do meu pai está no museu.”",
        },
        // Sentence 5
        {
          segments: [
            { word: "“I’m" },
            { word: "sorry," },
            { word: "but" },
            { word: "we" },
            { word: "close" },
            { word: "at" },
            { word: "five" },
            { word: "o’clock,”" },
            { word: "the" },
            { word: "guard" },
            { word: "says." },
          ],
          translation: "“Sinto muito, mas fechamos às cinco horas”, diz o guarda.",
        },
        // Sentence 6
        {
          segments: [
            { word: "A" },
            { word: "sign" },
            { word: "on" },
            { word: "his" },
            { word: "shirt" },
            { word: "says," },
            { word: "“Paul" },
            { word: "Van" },
            { word: "Dyck.”" },
          ],
          translation: "Um crachá na camisa dele diz: “Paul Van Dyck”.",
        },
        // Sentence 7
        {
          segments: [
            { word: "“Please,”" },
            { word: "Kate" },
            { word: "says." },
          ],
          translation: "“Por favor”, diz Kate.",
        },
        // Sentence 8
        {
          segments: [
            { word: "“It’s" },
            { word: "very" },
            { word: "important.”" },
          ],
          translation: "“É muito importante.”",
        },
        // Sentence 9
        {
          segments: [
            { word: "The" },
            { word: "guard" },
            { word: "looks" },
            { word: "at" },
            { word: "his" },
            { word: "watch," },
            { word: "then" },
            { word: "at" },
            { word: "Kate." },
          ],
          translation: "O guarda olha para o relógio e depois para Kate.",
        },
        // Sentence 10
        {
          segments: [
            { word: "“OK,”" },
            { word: "he" },
            { word: "says" },
            { word: "and" },
            { word: "smiles." },
          ],
          translation: "“Está bem”, ele diz e sorri.",
        },
        // Sentence 11
        {
          segments: [
            { word: "“Come" },
            { word: "with" },
            { word: "me.”" },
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
            { word: "Kate" },
            { word: "goes" },
            { word: "into" },
            { word: "the" },
            { word: "museum" },
            { word: "with" },
            { word: "Paul" },
            { word: "Van" },
            { word: "Dyck." },
          ],
          translation: "Kate entra no museu com Paul Van Dyck.",
        },
        // Sentence 2
        {
          segments: [
            { word: "It" },
            { word: "is" },
            { word: "dark" },
            { word: "and" },
            { word: "there" },
            { word: "aren’t" },
            { word: "any" },
            { word: "people" },
            { word: "in" },
            { word: "the" },
            { word: "rooms." },
          ],
          translation: "Está escuro e não há ninguém nas salas.",
        },
        // Sentence 3
        {
          segments: [
            { word: "“Where" },
            { word: "is" },
            { word: "the" },
            { word: "passport?”" },
            { word: "Paul" },
            { word: "asks." },
          ],
          translation: "“Onde está o passaporte?”, pergunta Paul.",
        },
        // Sentence 4
        {
          segments: [
            { word: "“Do" },
            { word: "you" },
            { word: "know?”" },
          ],
          translation: "“Você sabe?”",
        },
        // Sentence 5
        {
          segments: [
            { word: "“Yes." },
            { word: "It’s" },
            { word: "on" },
            { word: "a" },
            { word: "chair" },
            { word: "near" },
            { word: "that" },
            { word: "picture" },
            { word: "of" },
            { word: "a" },
            { word: "girl" },
            { word: "with" },
            { word: "an" },
            { word: "earring,”" },
            { word: "Kate" },
            { word: "says." },
          ],
          translation: "“Sei. Está numa cadeira perto daquele quadro da moça com um brinco”, diz Kate.",
        },
        // Sentence 6
        {
          segments: [
            { word: "They" },
            { word: "walk" },
            { word: "for" },
            { word: "a" },
            { word: "minute," },
            { word: "then" },
            { word: "Paul" },
            { word: "Van" },
            { word: "Dyck" },
            { word: "stops." },
          ],
          translation: "Eles caminham durante um minuto, e então Paul Van Dyck para.",
        },
        // Sentence 7
        {
          segments: [
            { word: "“Shh!”" },
            { word: "he" },
            { word: "says." },
          ],
          translation: "“Shh!”, ele diz.",
        },
        // Sentence 8
        {
          segments: [
            { word: "“I" },
            { word: "can" },
            { word: "hear" },
            { word: "voices.”" },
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
            { word: "Kate" },
            { word: "looks" },
            { word: "at" },
            { word: "Paul." },
          ],
          translation: "Kate olha para Paul.",
        },
        // Sentence 2
        {
          segments: [
            { word: "He" },
            { word: "isn’t" },
            { word: "smiling" },
            { word: "now." },
          ],
          translation: "Ele não está mais sorrindo.",
        },
        // Sentence 3
        {
          segments: [
            { word: "Then" },
            { word: "she" },
            { word: "hears" },
            { word: "voices," },
            { word: "too." },
          ],
          translation: "Então ela também ouve vozes.",
        },
        // Sentence 4
        {
          segments: [
            { word: "“Be" },
            { word: "very," },
            { word: "very" },
            { word: "quiet,”" },
            { word: "Paul" },
            { word: "says." },
          ],
          translation: "“Faça muito, muito silêncio”, diz Paul.",
        },
        // Sentence 5
        {
          segments: [
            { word: "He" },
            { word: "takes" },
            { word: "a" },
            { word: "phone" },
            { word: "from" },
            { word: "his" },
            { word: "coat" },
            { word: "pocket," },
            { word: "but" },
            { word: "suddenly" },
            { word: "there" },
            { word: "are" },
            { word: "two" },
            { word: "men" },
            { word: "in" },
            { word: "the" },
            { word: "room." },
          ],
          translation: "Ele tira um celular do bolso do casaco, mas de repente há dois homens na sala.",
        },
        // Sentence 6
        {
          segments: [
            { word: "One" },
            { word: "is" },
            { word: "tall" },
            { word: "and" },
            { word: "has" },
            { word: "a" },
            { word: "big," },
            { word: "black" },
            { word: "bag" },
            { word: "in" },
            { word: "his" },
            { word: "hands." },
          ],
          translation: "Um deles é alto e segura uma bolsa preta e grande nas mãos.",
        },
        // Sentence 7
        {
          segments: [
            { word: "The" },
            { word: "short" },
            { word: "man" },
            { word: "has" },
            { word: "a" },
            { word: "gun." },
          ],
          translation: "O homem baixo tem uma arma.",
        },
        // Sentence 8
        {
          segments: [
            { word: "They" },
            { word: "look" },
            { word: "at" },
            { word: "Kate" },
            { word: "and" },
            { word: "Paul." },
          ],
          translation: "Eles olham para Kate e Paul.",
        },
        // Sentence 9
        {
          segments: [
            { word: "Kate" },
            { word: "and" },
            { word: "Paul" },
            { word: "look" },
            { word: "at" },
            { word: "the" },
            { word: "men." },
          ],
          translation: "Kate e Paul olham para os homens.",
        },
        // Sentence 10
        {
          segments: [
            { word: "Time" },
            { word: "stops." },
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
            { word: "“Put" },
            { word: "your" },
            { word: "phone" },
            { word: "on" },
            { word: "the" },
            { word: "floor,”" },
            { word: "the" },
            { word: "short" },
            { word: "man" },
            { word: "says." },
          ],
          translation: "“Ponha o celular no chão”, diz o homem baixo.",
        },
        // Sentence 2
        {
          segments: [
            { word: "“Now!”" },
          ],
          translation: "“Agora!”",
        },
        // Sentence 3
        {
          segments: [
            { word: "His" },
            { word: "voice" },
            { word: "is" },
            { word: "cold." },
          ],
          translation: "A voz dele é fria.",
        },
        // Sentence 4
        {
          segments: [
            { word: "“No,”" },
            { word: "Paul" },
            { word: "says." },
          ],
          translation: "“Não”, diz Paul.",
        },
        // Sentence 5
        {
          segments: [
            { word: "Suddenly" },
            { word: "there" },
            { word: "is" },
            { word: "a" },
            { word: "bang!" },
          ],
          translation: "De repente, ouve-se um estrondo!",
        },
        // Sentence 6
        {
          segments: [
            { word: "Paul" },
            { word: "falls" },
            { word: "down" },
            { word: "and" },
            { word: "says," },
            { word: "“My" },
            { word: "leg!”" },
          ],
          translation: "Paul cai e diz: “A minha perna!”",
        },
        // Sentence 7
        {
          segments: [
            { word: "Kate" },
            { word: "looks" },
            { word: "at" },
            { word: "him." },
          ],
          translation: "Kate olha para ele.",
        },
        // Sentence 8
        {
          segments: [
            { word: "“Get" },
            { word: "the" },
            { word: "girl,”" },
            { word: "says" },
            { word: "the" },
            { word: "tall" },
            { word: "man." },
          ],
          translation: "“Peguem a menina”, diz o homem alto.",
        },
        // Sentence 9
        {
          segments: [
            { word: "The" },
            { word: "short" },
            { word: "man" },
            { word: "puts" },
            { word: "his" },
            { word: "cold" },
            { word: "hand" },
            { word: "across" },
            { word: "Kate’s" },
            { word: "mouth." },
          ],
          translation: "O homem baixo tapa a boca de Kate com a mão fria.",
        },
        // Sentence 10
        {
          segments: [
            { word: "She" },
            { word: "is" },
            { word: "very" },
            { word: "scared." },
          ],
          translation: "Ela está com muito medo.",
        },
        // Sentence 11
        {
          segments: [
            { word: "“Come" },
            { word: "with" },
            { word: "us,”" },
            { word: "he" },
            { word: "says." },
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
            { word: "A" },
            { word: "minute" },
            { word: "later" },
            { word: "Kate" },
            { word: "and" },
            { word: "the" },
            { word: "thieves" },
            { word: "are" },
            { word: "in" },
            { word: "a" },
            { word: "small" },
            { word: "street" },
            { word: "behind" },
            { word: "the" },
            { word: "museum." },
          ],
          translation: "Um minuto depois, Kate e os ladrões estão numa rua pequena atrás do museu.",
        },
        // Sentence 2
        {
          segments: [
            { word: "They" },
            { word: "get" },
            { word: "into" },
            { word: "a" },
            { word: "car," },
            { word: "and" },
            { word: "the" },
            { word: "tall" },
            { word: "thief" },
            { word: "drives" },
            { word: "very" },
            { word: "quickly" },
            { word: "for" },
            { word: "thirty" },
            { word: "minutes." },
          ],
          translation: "Eles entram num carro, e o ladrão alto dirige muito depressa por trinta minutos.",
        },
        // Sentence 3
        {
          segments: [
            { word: "The" },
            { word: "men" },
            { word: "don’t" },
            { word: "talk." },
          ],
          translation: "Os homens não falam nada.",
        },
        // Sentence 4
        {
          segments: [
            { word: "Kate" },
            { word: "is" },
            { word: "on" },
            { word: "the" },
            { word: "floor." },
          ],
          translation: "Kate está no chão.",
        },
        // Sentence 5
        {
          segments: [
            { word: "She" },
            { word: "can" },
            { word: "see" },
            { word: "a" },
            { word: "picture" },
            { word: "in" },
            { word: "the" },
            { word: "black" },
            { word: "bag." },
          ],
          translation: "Ela consegue ver um quadro dentro da bolsa preta.",
        },
        // Sentence 6
        {
          segments: [
            { word: "It" },
            { word: "is" },
            { word: "Girl" },
            { word: "with" },
            { word: "a" },
            { word: "Pearl" },
            { word: "Earring." },
          ],
          translation: "É Moça com Brinco de Pérola.",
        },
        // Sentence 7
        {
          segments: [
            { word: "“Where" },
            { word: "are" },
            { word: "we" },
            { word: "going?”" },
            { word: "she" },
            { word: "thinks." },
          ],
          translation: "“Para onde estamos indo?”, ela pensa.",
        },
        // Sentence 8
        {
          segments: [
            { word: "Then" },
            { word: "she" },
            { word: "looks" },
            { word: "up" },
            { word: "and" },
            { word: "sees" },
            { word: "a" },
            { word: "sign." },
          ],
          translation: "Então ela olha para cima e vê uma placa.",
        },
        // Sentence 9
        {
          segments: [
            { word: "It" },
            { word: "says," },
            { word: "“Amsterdam" },
            { word: "10.”" },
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
            { word: "At" },
            { word: "5:40" },
            { word: "the" },
            { word: "car" },
            { word: "stops." },
          ],
          translation: "Às 5h40, o carro para.",
        },
        // Sentence 2
        {
          segments: [
            { word: "“Get" },
            { word: "up,”" },
            { word: "the" },
            { word: "short" },
            { word: "thief" },
            { word: "says." },
          ],
          translation: "“Levante-se”, diz o ladrão baixo.",
        },
        // Sentence 3
        {
          segments: [
            { word: "His" },
            { word: "voice" },
            { word: "is" },
            { word: "very" },
            { word: "quiet." },
          ],
          translation: "A voz dele é muito baixa.",
        },
        // Sentence 4
        {
          segments: [
            { word: "He" },
            { word: "opens" },
            { word: "the" },
            { word: "car" },
            { word: "door." },
          ],
          translation: "Ele abre a porta do carro.",
        },
        // Sentence 5
        {
          segments: [
            { word: "The" },
            { word: "gun" },
            { word: "is" },
            { word: "under" },
            { word: "his" },
            { word: "coat." },
          ],
          translation: "A arma está por baixo do casaco.",
        },
        // Sentence 6
        {
          segments: [
            { word: "“Smile,”" },
            { word: "he" },
            { word: "says." },
          ],
          translation: "“Sorria”, ele diz.",
        },
        // Sentence 7
        {
          segments: [
            { word: "Kate" },
            { word: "is" },
            { word: "scared" },
            { word: "but" },
            { word: "she" },
            { word: "smiles." },
          ],
          translation: "Kate está com medo, mas sorri.",
        },
        // Sentence 8
        {
          segments: [
            { word: "There" },
            { word: "are" },
            { word: "people" },
            { word: "in" },
            { word: "the" },
            { word: "street." },
          ],
          translation: "Há pessoas na rua.",
        },
        // Sentence 9
        {
          segments: [
            { word: "She" },
            { word: "can" },
            { word: "see" },
            { word: "a" },
            { word: "boat." },
          ],
          translation: "Ela consegue ver um barco.",
        },
        // Sentence 10
        {
          segments: [
            { word: "Its" },
            { word: "name" },
            { word: "is" },
            { word: "the" },
            { word: "Black" },
            { word: "Dog." },
          ],
          translation: "O nome dele é Black Dog.",
        },
        // Sentence 11
        {
          segments: [
            { word: "The" },
            { word: "cold" },
            { word: "gun" },
            { word: "is" },
            { word: "next" },
            { word: "to" },
            { word: "her" },
            { word: "back." },
          ],
          translation: "A arma fria está junto das costas dela.",
        },
        // Sentence 12
        {
          segments: [
            { word: "The" },
            { word: "tall" },
            { word: "thief" },
            { word: "is" },
            { word: "behind" },
            { word: "them" },
            { word: "with" },
            { word: "his" },
            { word: "black" },
            { word: "bag." },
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
            { word: "“Sit" },
            { word: "down" },
            { word: "and" },
            { word: "be" },
            { word: "quiet!”" },
            { word: "says" },
            { word: "the" },
            { word: "short" },
            { word: "thief." },
          ],
          translation: "“Sente-se e fique quieta!”, diz o ladrão baixo.",
        },
        // Sentence 2
        {
          segments: [
            { word: "They" },
            { word: "are" },
            { word: "in" },
            { word: "the" },
            { word: "Black" },
            { word: "Dog’s" },
            { word: "kitchen." },
          ],
          translation: "Eles estão na cozinha do Black Dog.",
        },
        // Sentence 3
        {
          segments: [
            { word: "It" },
            { word: "has" },
            { word: "one" },
            { word: "small" },
            { word: "window." },
          ],
          translation: "Ela tem apenas uma janela pequena.",
        },
        // Sentence 4
        {
          segments: [
            { word: "Kate" },
            { word: "sits" },
            { word: "on" },
            { word: "a" },
            { word: "chair," },
            { word: "and" },
            { word: "the" },
            { word: "men" },
            { word: "close" },
            { word: "the" },
            { word: "door" },
            { word: "and" },
            { word: "go." },
          ],
          translation: "Kate senta numa cadeira, e os homens fecham a porta e vão embora.",
        },
        // Sentence 5
        {
          segments: [
            { word: "Later," },
            { word: "Kate" },
            { word: "hears" },
            { word: "their" },
            { word: "voices." },
          ],
          translation: "Mais tarde, Kate ouve as vozes deles.",
        },
        // Sentence 6
        {
          segments: [
            { word: "“What" },
            { word: "do" },
            { word: "we" },
            { word: "do" },
            { word: "now?”" },
            { word: "the" },
            { word: "short" },
            { word: "man" },
            { word: "says." },
          ],
          translation: "“E agora, o que fazemos?”, diz o homem baixo.",
        },
        // Sentence 7
        {
          segments: [
            { word: "“We" },
            { word: "send" },
            { word: "a" },
            { word: "note" },
            { word: "to" },
            { word: "her" },
            { word: "family,”" },
            { word: "the" },
            { word: "tall" },
            { word: "thief" },
            { word: "answers." },
          ],
          translation: "“Mandamos um bilhete para a família dela”, responde o ladrão alto.",
        },
        // Sentence 8
        {
          segments: [
            { word: "“They" },
            { word: "want" },
            { word: "the" },
            { word: "girl" },
            { word: "back." },
            { word: "We" },
            { word: "want" },
            { word: "money." },
            { word: "It" },
            { word: "isn’t" },
            { word: "difficult.”" },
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
            { word: "Kate" },
            { word: "is" },
            { word: "very" },
            { word: "scared." },
          ],
          translation: "Kate está com muito medo.",
        },
        // Sentence 2
        {
          segments: [
            { word: "She" },
            { word: "looks" },
            { word: "around" },
            { word: "the" },
            { word: "kitchen." },
          ],
          translation: "Ela olha em volta da cozinha.",
        },
        // Sentence 3
        {
          segments: [
            { word: "Suddenly," },
            { word: "she" },
            { word: "sees" },
            { word: "a" },
            { word: "ship" },
            { word: "in" },
            { word: "a" },
            { word: "bottle." },
          ],
          translation: "De repente, ela vê um navio dentro de uma garrafa.",
        },
        // Sentence 4
        {
          segments: [
            { word: "There" },
            { word: "is" },
            { word: "a" },
            { word: "pen" },
            { word: "next" },
            { word: "to" },
            { word: "it." },
          ],
          translation: "Há uma caneta ao lado.",
        },
        // Sentence 5
        {
          segments: [
            { word: "Quickly" },
            { word: "she" },
            { word: "writes" },
            { word: "a" },
            { word: "note." },
          ],
          translation: "Depressa, ela escreve um bilhete.",
        },
        // Sentence 6
        {
          segments: [
            { word: "It" },
            { word: "says:" },
            { word: "“I’m" },
            { word: "on" },
            { word: "the" },
            { word: "Black" },
            { word: "Dog" },
            { word: "with" },
            { word: "two" },
            { word: "thieves." },
            { word: "They" },
            { word: "have" },
            { word: "Girl" },
            { word: "with" },
            { word: "a" },
            { word: "Pearl" },
            { word: "Earring." },
            { word: "Call" },
            { word: "the" },
            { word: "police!" },
            { word: "My" },
            { word: "name" },
            { word: "is" },
            { word: "Kate" },
            { word: "Grant.”" },
          ],
          translation: "Nele está escrito: “Estou no Black Dog com dois ladrões. Eles estão com Moça com Brinco de Pérola. Chamem a polícia! Meu nome é Kate Grant.”",
        },
        // Sentence 7
        {
          segments: [
            { word: "Then" },
            { word: "she" },
            { word: "puts" },
            { word: "her" },
            { word: "note" },
            { word: "in" },
            { word: "the" },
            { word: "bottle." },
          ],
          translation: "Depois, ela coloca o bilhete dentro da garrafa.",
        },
        // Sentence 8
        {
          segments: [
            { word: "She" },
            { word: "opens" },
            { word: "the" },
            { word: "small" },
            { word: "window" },
            { word: "and" },
            { word: "throws" },
            { word: "the" },
            { word: "bottle" },
            { word: "into" },
            { word: "the" },
            { word: "canal." },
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
            { word: "At" },
            { word: "9:15" },
            { word: "that" },
            { word: "evening" },
            { word: "the" },
            { word: "bottle" },
            { word: "is" },
            { word: "a" },
            { word: "kilometre" },
            { word: "from" },
            { word: "the" },
            { word: "Black" },
            { word: "Dog." },
          ],
          translation: "Às 9h15 daquela noite, a garrafa está a um quilômetro do Black Dog.",
        },
        // Sentence 2
        {
          segments: [
            { word: "An" },
            { word: "old" },
            { word: "man" },
            { word: "is" },
            { word: "walking" },
            { word: "next" },
            { word: "to" },
            { word: "the" },
            { word: "canal." },
          ],
          translation: "Um homem idoso está caminhando ao lado do canal.",
        },
        // Sentence 3
        {
          segments: [
            { word: "He" },
            { word: "stops." },
          ],
          translation: "Ele para.",
        },
        // Sentence 4
        {
          segments: [
            { word: "“A" },
            { word: "ship" },
            { word: "in" },
            { word: "a" },
            { word: "bottle!”" },
            { word: "he" },
            { word: "thinks." },
          ],
          translation: "“Um navio numa garrafa!”, ele pensa.",
        },
        // Sentence 5
        {
          segments: [
            { word: "“That’s" },
            { word: "interesting.”" },
          ],
          translation: "“Que interessante.”",
        },
        // Sentence 6
        {
          segments: [
            { word: "He" },
            { word: "picks" },
            { word: "the" },
            { word: "bottle" },
            { word: "out" },
            { word: "of" },
            { word: "the" },
            { word: "water." },
          ],
          translation: "Ele tira a garrafa da água.",
        },
        // Sentence 7
        {
          segments: [
            { word: "Then" },
            { word: "he" },
            { word: "sees" },
            { word: "Kate’s" },
            { word: "note" },
            { word: "and" },
            { word: "reads" },
            { word: "it." },
          ],
          translation: "Então ele vê o bilhete de Kate e o lê.",
        },
        // Sentence 8
        {
          segments: [
            { word: "“Thieves!”" },
            { word: "he" },
            { word: "thinks." },
          ],
          translation: "“Ladrões!”, ele pensa.",
        },
        // Sentence 9
        {
          segments: [
            { word: "“This" },
            { word: "is" },
            { word: "important.”" },
          ],
          translation: "“Isto é importante.”",
        },
        // Sentence 10
        {
          segments: [
            { word: "He" },
            { word: "makes" },
            { word: "a" },
            { word: "call." },
          ],
          translation: "Ele faz uma ligação.",
        },
        // Sentence 11
        {
          segments: [
            { word: "“Hello?" },
            { word: "Police?”" },
            { word: "he" },
            { word: "says." },
          ],
          translation: "“Alô? Polícia?”, ele diz.",
        },
        // Sentence 12
        {
          segments: [
            { word: "He" },
            { word: "is" },
            { word: "talking" },
            { word: "very" },
            { word: "quickly." },
          ],
          translation: "Ele fala muito depressa.",
        },
        // Sentence 13
        {
          segments: [
            { word: "“Listen" },
            { word: "to" },
            { word: "this.”" },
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
            { word: "At" },
            { word: "11:25" },
            { word: "Kate" },
            { word: "is" },
            { word: "trying" },
            { word: "to" },
            { word: "sleep" },
            { word: "in" },
            { word: "the" },
            { word: "Black" },
            { word: "Dog’s" },
            { word: "kitchen." },
          ],
          translation: "Às 11h25, Kate está tentando dormir na cozinha do Black Dog.",
        },
        // Sentence 2
        {
          segments: [
            { word: "Suddenly" },
            { word: "her" },
            { word: "eyes" },
            { word: "open." },
          ],
          translation: "De repente, ela abre os olhos.",
        },
        // Sentence 3
        {
          segments: [
            { word: "She" },
            { word: "can" },
            { word: "hear" },
            { word: "a" },
            { word: "woman’s" },
            { word: "voice." },
          ],
          translation: "Ela consegue ouvir a voz de uma mulher.",
        },
        // Sentence 4
        {
          segments: [
            { word: "“Police!”" },
            { word: "the" },
            { word: "woman" },
            { word: "says." },
          ],
          translation: "“Polícia!”, diz a mulher.",
        },
        // Sentence 5
        {
          segments: [
            { word: "“Put" },
            { word: "the" },
            { word: "gun" },
            { word: "on" },
            { word: "the" },
            { word: "floor." },
            { word: "That’s" },
            { word: "right." },
            { word: "Now" },
            { word: "put" },
            { word: "your" },
            { word: "hands" },
            { word: "on" },
            { word: "your" },
            { word: "head." },
            { word: "Quickly!”" },
          ],
          translation: "“Ponha a arma no chão. Isso. Agora ponha as mãos na cabeça. Depressa!”",
        },
        // Sentence 6
        {
          segments: [
            { word: "Then" },
            { word: "the" },
            { word: "kitchen" },
            { word: "door" },
            { word: "opens." },
          ],
          translation: "Então a porta da cozinha se abre.",
        },
        // Sentence 7
        {
          segments: [
            { word: "Kate" },
            { word: "sees" },
            { word: "three" },
            { word: "policemen" },
            { word: "and" },
            { word: "two" },
            { word: "policewomen." },
          ],
          translation: "Kate vê três policiais homens e duas policiais.",
        },
        // Sentence 8
        {
          segments: [
            { word: "“It’s" },
            { word: "OK,”" },
            { word: "one" },
            { word: "of" },
            { word: "the" },
            { word: "policemen" },
            { word: "says." },
          ],
          translation: "“Está tudo bem”, diz um dos policiais.",
        },
        // Sentence 9
        {
          segments: [
            { word: "“We’re" },
            { word: "here" },
            { word: "now.”" },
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
            { word: "Two" },
            { word: "days" },
            { word: "later" },
            { word: "Kate" },
            { word: "is" },
            { word: "in" },
            { word: "The" },
            { word: "Hague" },
            { word: "again" },
            { word: "with" },
            { word: "her" },
            { word: "mother" },
            { word: "and" },
            { word: "father." },
          ],
          translation: "Dois dias depois, Kate está em Haia de novo, com a mãe e o pai.",
        },
        // Sentence 2
        {
          segments: [
            { word: "Some" },
            { word: "TV" },
            { word: "people" },
            { word: "are" },
            { word: "there," },
            { word: "too." },
          ],
          translation: "Algumas pessoas da televisão também estão lá.",
        },
        // Sentence 3
        {
          segments: [
            { word: "The" },
            { word: "museum’s" },
            { word: "director" },
            { word: "and" },
            { word: "Paul" },
            { word: "Van" },
            { word: "Dyck" },
            { word: "are" },
            { word: "standing" },
            { word: "next" },
            { word: "to" },
            { word: "her." },
          ],
          translation: "O diretor do museu e Paul Van Dyck estão ao lado dela.",
        },
        // Sentence 4
        {
          segments: [
            { word: "The" },
            { word: "director" },
            { word: "smiles." },
          ],
          translation: "O diretor sorri.",
        },
        // Sentence 5
        {
          segments: [
            { word: "“Thank" },
            { word: "you" },
            { word: "very" },
            { word: "much," },
            { word: "Kate,”" },
            { word: "he" },
            { word: "says." },
          ],
          translation: "“Muito obrigado, Kate”, ele diz.",
        },
        // Sentence 6
        {
          segments: [
            { word: "Then" },
            { word: "he" },
            { word: "gives" },
            { word: "her" },
            { word: "a" },
            { word: "small" },
            { word: "bag." },
          ],
          translation: "Depois, ele entrega a ela uma bolsa pequena.",
        },
        // Sentence 7
        {
          segments: [
            { word: "Kate" },
            { word: "opens" },
            { word: "it" },
            { word: "and" },
            { word: "smiles." },
          ],
          translation: "Kate abre a bolsa e sorri.",
        },
        // Sentence 8
        {
          segments: [
            { word: "In" },
            { word: "the" },
            { word: "bag," },
            { word: "there" },
            { word: "are" },
            { word: "two" },
            { word: "beautiful" },
            { word: "pearl" },
            { word: "earrings." },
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
