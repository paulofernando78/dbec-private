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
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-1", [
        // Sentence 1
        {
          segments: [
            { text: "Kate" },
            { text: "Grant" },
            { text: "is" },
            { text: "fifteen" },
            { text: "and" },
            { text: "comes" },
            { text: "from" },
            { text: "Canada." },
          ],
          translation: "Kate Grant tem quinze anos e é do Canadá.",
        },
        // Sentence 2
        {
          segments: [
            { text: "She" },
            { text: "is" },
            { text: "visiting" },
            { text: "the" },
            { text: "Netherlands" },
            { text: "with" },
            { text: "her" },
            { text: "mother" },
            { text: "and" },
            { text: "father." },
          ],
          translation: "Ela está visitando a Holanda com a mãe e o pai.",
        },
        // Sentence 3
        {
          segments: [
            { text: "On" },
            { text: "June" },
            { text: "8th," },
            { text: "the" },
            { text: "Grants" },
            { text: "are" },
            { text: "at" },
            { text: "a" },
            { text: "museum" },
            { text: "in" },
            { text: "The" },
            { text: "Hague." },
          ],
          translation: "No dia 8 de junho, os Grant estão num museu em Haia.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“This" },
            { text: "is" },
            { text: "very" },
            { text: "good,”" },
            { text: "Mr." },
            { text: "Grant" },
            { text: "says." },
          ],
          translation: "“Isto é muito bom”, diz o sr. Grant.",
        },
        // Sentence 5
        {
          segments: [
            { text: "He" },
            { text: "is" },
            { text: "looking" },
            { text: "at" },
            { text: "a" },
            { text: "picture" },
            { text: "of" },
            { text: "an" },
            { text: "old" },
            { text: "man." },
          ],
          translation: "Ele está olhando para um quadro de um homem idoso.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“Yes,”" },
            { text: "Mrs." },
            { text: "Grant" },
            { text: "says." },
          ],
          translation: "“Sim”, diz a sra. Grant.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“What" },
            { text: "do" },
            { text: "you" },
            { text: "think," },
            { text: "Kate?”" },
          ],
          translation: "“O que você acha, Kate?”",
        },
        // Sentence 8
        {
          segments: [
            { text: "“It’s" },
            { text: "OK,”" },
            { text: "Kate" },
            { text: "says." },
          ],
          translation: "“É legal”, diz Kate.",
        },
        // Sentence 9
        {
          segments: [
            { text: "She" },
            { text: "looks" },
            { text: "at" },
            { text: "her" },
            { text: "watch." },
          ],
          translation: "Ela olha para o relógio.",
        },
        // Sentence 10
        {
          segments: [
            { text: "It" },
            { text: "is" },
            { text: "4:45." },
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
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-2", [
        // Sentence 1
        {
          segments: [
            { text: "Two" },
            { text: "minutes" },
            { text: "later" },
            { text: "she" },
            { text: "sees" },
            { text: "a" },
            { text: "picture" },
            { text: "of" },
            { text: "a" },
            { text: "young" },
            { text: "girl" },
            { text: "with" },
            { text: "an" },
            { text: "earring." },
          ],
          translation: "Dois minutos depois, ela vê um quadro de uma jovem com um brinco.",
        },
        // Sentence 2
        {
          segments: [
            { text: "Kate" },
            { text: "smiles." },
          ],
          translation: "Kate sorri.",
        },
        // Sentence 3
        {
          segments: [
            { text: "She" },
            { text: "loves" },
            { text: "earrings." },
          ],
          translation: "Ela adora brincos.",
        },
        // Sentence 4
        {
          segments: [
            { text: "She" },
            { text: "looks" },
            { text: "at" },
            { text: "the" },
            { text: "girl’s" },
            { text: "face." },
          ],
          translation: "Ela olha para o rosto da moça.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“Who" },
            { text: "are" },
            { text: "you?”" },
            { text: "she" },
            { text: "thinks." },
          ],
          translation: "“Quem é você?”, ela pensa.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“What" },
            { text: "are" },
            { text: "you" },
            { text: "looking" },
            { text: "at?”" },
          ],
          translation: "“Para onde você está olhando?”",
        },
        // Sentence 7
        {
          segments: [
            { text: "“That’s" },
            { text: "a" },
            { text: "very" },
            { text: "famous" },
            { text: "picture,”" },
            { text: "Mrs." },
            { text: "Grant" },
            { text: "says." },
          ],
          translation: "“Esse é um quadro muito famoso”, diz a sra. Grant.",
        },
        // Sentence 8
        {
          segments: [
            { text: "A" },
            { text: "sign" },
            { text: "next" },
            { text: "to" },
            { text: "it" },
            { text: "says," },
            { text: "“Girl" },
            { text: "with" },
            { text: "a" },
            { text: "Pearl" },
            { text: "Earring.”" },
          ],
          translation: "Uma placa ao lado diz: “Moça com Brinco de Pérola”.",
        },
        // Sentence 9
        {
          segments: [
            { text: "“It’s" },
            { text: "beautiful,”" },
            { text: "Kate" },
            { text: "says." },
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
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-3", [
        // Sentence 1
        {
          segments: [
            { text: "At" },
            { text: "4:58" },
            { text: "the" },
            { text: "Grants" },
            { text: "are" },
            { text: "drinking" },
            { text: "coffee" },
            { text: "near" },
            { text: "the" },
            { text: "museum." },
          ],
          translation: "Às 4h58, os Grant estão tomando café perto do museu.",
        },
        // Sentence 2
        {
          segments: [
            { text: "“Julia," },
            { text: "do" },
            { text: "you" },
            { text: "have" },
            { text: "the" },
            { text: "guidebook?”" },
            { text: "Mr." },
            { text: "Grant" },
            { text: "asks." },
          ],
          translation: "“Julia, você está com o guia?”, pergunta o sr. Grant.",
        },
        // Sentence 3
        {
          segments: [
            { text: "“No," },
            { text: "Carl." },
            { text: "You" },
            { text: "have" },
            { text: "it,”" },
            { text: "Mrs." },
            { text: "Grant" },
            { text: "says." },
          ],
          translation: "“Não, Carl. Você é que está com ele”, diz a sra. Grant.",
        },
        // Sentence 4
        {
          segments: [
            { text: "They" },
            { text: "look" },
            { text: "for" },
            { text: "the" },
            { text: "guidebook" },
            { text: "in" },
            { text: "their" },
            { text: "bags," },
            { text: "then" },
            { text: "Mr." },
            { text: "Grant" },
            { text: "says," },
            { text: "“Oh" },
            { text: "no," },
            { text: "I" },
            { text: "remember" },
            { text: "now." },
            { text: "It’s" },
            { text: "on" },
            { text: "a" },
            { text: "chair" },
            { text: "near" },
            { text: "Girl" },
            { text: "with" },
            { text: "a" },
            { text: "Pearl" },
            { text: "Earring." },
            { text: "My" },
            { text: "passport" },
            { text: "is" },
            { text: "in" },
            { text: "that" },
            { text: "book!”" },
          ],
          translation: "Eles procuram o guia nas bolsas, e então o sr. Grant diz: “Ah, não, agora me lembrei. Ele está numa cadeira perto de Moça com Brinco de Pérola. O meu passaporte está dentro desse livro!”",
        },
        // Sentence 5
        {
          segments: [
            { text: "Kate" },
            { text: "gets" },
            { text: "up" },
            { text: "quickly." },
          ],
          translation: "Kate se levanta depressa.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“Stay" },
            { text: "here,”" },
            { text: "she" },
            { text: "says." },
          ],
          translation: "“Fiquem aqui”, ela diz.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“I" },
            { text: "can" },
            { text: "find" },
            { text: "it.”" },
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
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-4", [
        // Sentence 1
        {
          segments: [
            { text: "Kate" },
            { text: "runs" },
            { text: "to" },
            { text: "the" },
            { text: "museum." },
          ],
          translation: "Kate corre para o museu.",
        },
        // Sentence 2
        {
          segments: [
            { text: "A" },
            { text: "guard" },
            { text: "is" },
            { text: "closing" },
            { text: "the" },
            { text: "door." },
          ],
          translation: "Um guarda está fechando a porta.",
        },
        // Sentence 3
        {
          segments: [
            { text: "“Stop!”" },
            { text: "Kate" },
            { text: "says." },
          ],
          translation: "“Pare!”, diz Kate.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“My" },
            { text: "father’s" },
            { text: "passport" },
            { text: "is" },
            { text: "in" },
            { text: "the" },
            { text: "museum.”" },
          ],
          translation: "“O passaporte do meu pai está no museu.”",
        },
        // Sentence 5
        {
          segments: [
            { text: "“I’m" },
            { text: "sorry," },
            { text: "but" },
            { text: "we" },
            { text: "close" },
            { text: "at" },
            { text: "five" },
            { text: "o’clock,”" },
            { text: "the" },
            { text: "guard" },
            { text: "says." },
          ],
          translation: "“Sinto muito, mas fechamos às cinco horas”, diz o guarda.",
        },
        // Sentence 6
        {
          segments: [
            { text: "A" },
            { text: "sign" },
            { text: "on" },
            { text: "his" },
            { text: "shirt" },
            { text: "says," },
            { text: "“Paul" },
            { text: "Van" },
            { text: "Dyck.”" },
          ],
          translation: "Um crachá na camisa dele diz: “Paul Van Dyck”.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“Please,”" },
            { text: "Kate" },
            { text: "says." },
          ],
          translation: "“Por favor”, diz Kate.",
        },
        // Sentence 8
        {
          segments: [
            { text: "“It’s" },
            { text: "very" },
            { text: "important.”" },
          ],
          translation: "“É muito importante.”",
        },
        // Sentence 9
        {
          segments: [
            { text: "The" },
            { text: "guard" },
            { text: "looks" },
            { text: "at" },
            { text: "his" },
            { text: "watch," },
            { text: "then" },
            { text: "at" },
            { text: "Kate." },
          ],
          translation: "O guarda olha para o relógio e depois para Kate.",
        },
        // Sentence 10
        {
          segments: [
            { text: "“OK,”" },
            { text: "he" },
            { text: "says" },
            { text: "and" },
            { text: "smiles." },
          ],
          translation: "“Está bem”, ele diz e sorri.",
        },
        // Sentence 11
        {
          segments: [
            { text: "“Come" },
            { text: "with" },
            { text: "me.”" },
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
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-5", [
        // Sentence 1
        {
          segments: [
            { text: "Kate" },
            { text: "goes" },
            { text: "into" },
            { text: "the" },
            { text: "museum" },
            { text: "with" },
            { text: "Paul" },
            { text: "Van" },
            { text: "Dyck." },
          ],
          translation: "Kate entra no museu com Paul Van Dyck.",
        },
        // Sentence 2
        {
          segments: [
            { text: "It" },
            { text: "is" },
            { text: "dark" },
            { text: "and" },
            { text: "there" },
            { text: "aren’t" },
            { text: "any" },
            { text: "people" },
            { text: "in" },
            { text: "the" },
            { text: "rooms." },
          ],
          translation: "Está escuro e não há ninguém nas salas.",
        },
        // Sentence 3
        {
          segments: [
            { text: "“Where" },
            { text: "is" },
            { text: "the" },
            { text: "passport?”" },
            { text: "Paul" },
            { text: "asks." },
          ],
          translation: "“Onde está o passaporte?”, pergunta Paul.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“Do" },
            { text: "you" },
            { text: "know?”" },
          ],
          translation: "“Você sabe?”",
        },
        // Sentence 5
        {
          segments: [
            { text: "“Yes." },
            { text: "It’s" },
            { text: "on" },
            { text: "a" },
            { text: "chair" },
            { text: "near" },
            { text: "that" },
            { text: "picture" },
            { text: "of" },
            { text: "a" },
            { text: "girl" },
            { text: "with" },
            { text: "an" },
            { text: "earring,”" },
            { text: "Kate" },
            { text: "says." },
          ],
          translation: "“Sei. Está numa cadeira perto daquele quadro da moça com um brinco”, diz Kate.",
        },
        // Sentence 6
        {
          segments: [
            { text: "They" },
            { text: "walk" },
            { text: "for" },
            { text: "a" },
            { text: "minute," },
            { text: "then" },
            { text: "Paul" },
            { text: "Van" },
            { text: "Dyck" },
            { text: "stops." },
          ],
          translation: "Eles caminham durante um minuto, e então Paul Van Dyck para.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“Shh!”" },
            { text: "he" },
            { text: "says." },
          ],
          translation: "“Shh!”, ele diz.",
        },
        // Sentence 8
        {
          segments: [
            { text: "“I" },
            { text: "can" },
            { text: "hear" },
            { text: "voices.”" },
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
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-6", [
        // Sentence 1
        {
          segments: [
            { text: "Kate" },
            { text: "looks" },
            { text: "at" },
            { text: "Paul." },
          ],
          translation: "Kate olha para Paul.",
        },
        // Sentence 2
        {
          segments: [
            { text: "He" },
            { text: "isn’t" },
            { text: "smiling" },
            { text: "now." },
          ],
          translation: "Ele não está mais sorrindo.",
        },
        // Sentence 3
        {
          segments: [
            { text: "Then" },
            { text: "she" },
            { text: "hears" },
            { text: "voices," },
            { text: "too." },
          ],
          translation: "Então ela também ouve vozes.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“Be" },
            { text: "very," },
            { text: "very" },
            { text: "quiet,”" },
            { text: "Paul" },
            { text: "says." },
          ],
          translation: "“Faça muito, muito silêncio”, diz Paul.",
        },
        // Sentence 5
        {
          segments: [
            { text: "He" },
            { text: "takes" },
            { text: "a" },
            { text: "phone" },
            { text: "from" },
            { text: "his" },
            { text: "coat" },
            { text: "pocket," },
            { text: "but" },
            { text: "suddenly" },
            { text: "there" },
            { text: "are" },
            { text: "two" },
            { text: "men" },
            { text: "in" },
            { text: "the" },
            { text: "room." },
          ],
          translation: "Ele tira um celular do bolso do casaco, mas de repente há dois homens na sala.",
        },
        // Sentence 6
        {
          segments: [
            { text: "One" },
            { text: "is" },
            { text: "tall" },
            { text: "and" },
            { text: "has" },
            { text: "a" },
            { text: "big," },
            { text: "black" },
            { text: "bag" },
            { text: "in" },
            { text: "his" },
            { text: "hands." },
          ],
          translation: "Um deles é alto e segura uma bolsa preta e grande nas mãos.",
        },
        // Sentence 7
        {
          segments: [
            { text: "The" },
            { text: "short" },
            { text: "man" },
            { text: "has" },
            { text: "a" },
            { text: "gun." },
          ],
          translation: "O homem baixo tem uma arma.",
        },
        // Sentence 8
        {
          segments: [
            { text: "They" },
            { text: "look" },
            { text: "at" },
            { text: "Kate" },
            { text: "and" },
            { text: "Paul." },
          ],
          translation: "Eles olham para Kate e Paul.",
        },
        // Sentence 9
        {
          segments: [
            { text: "Kate" },
            { text: "and" },
            { text: "Paul" },
            { text: "look" },
            { text: "at" },
            { text: "the" },
            { text: "men." },
          ],
          translation: "Kate e Paul olham para os homens.",
        },
        // Sentence 10
        {
          segments: [
            { text: "Time" },
            { text: "stops." },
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
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-7", [
        // Sentence 1
        {
          segments: [
            { text: "“Put" },
            { text: "your" },
            { text: "phone" },
            { text: "on" },
            { text: "the" },
            { text: "floor,”" },
            { text: "the" },
            { text: "short" },
            { text: "man" },
            { text: "says." },
          ],
          translation: "“Ponha o celular no chão”, diz o homem baixo.",
        },
        // Sentence 2
        {
          segments: [
            { text: "“Now!”" },
          ],
          translation: "“Agora!”",
        },
        // Sentence 3
        {
          segments: [
            { text: "His" },
            { text: "voice" },
            { text: "is" },
            { text: "cold." },
          ],
          translation: "A voz dele é fria.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“No,”" },
            { text: "Paul" },
            { text: "says." },
          ],
          translation: "“Não”, diz Paul.",
        },
        // Sentence 5
        {
          segments: [
            { text: "Suddenly" },
            { text: "there" },
            { text: "is" },
            { text: "a" },
            { text: "bang!" },
          ],
          translation: "De repente, ouve-se um estrondo!",
        },
        // Sentence 6
        {
          segments: [
            { text: "Paul" },
            { text: "falls" },
            { text: "down" },
            { text: "and" },
            { text: "says," },
            { text: "“My" },
            { text: "leg!”" },
          ],
          translation: "Paul cai e diz: “A minha perna!”",
        },
        // Sentence 7
        {
          segments: [
            { text: "Kate" },
            { text: "looks" },
            { text: "at" },
            { text: "him." },
          ],
          translation: "Kate olha para ele.",
        },
        // Sentence 8
        {
          segments: [
            { text: "“Get" },
            { text: "the" },
            { text: "girl,”" },
            { text: "says" },
            { text: "the" },
            { text: "tall" },
            { text: "man." },
          ],
          translation: "“Peguem a menina”, diz o homem alto.",
        },
        // Sentence 9
        {
          segments: [
            { text: "The" },
            { text: "short" },
            { text: "man" },
            { text: "puts" },
            { text: "his" },
            { text: "cold" },
            { text: "hand" },
            { text: "across" },
            { text: "Kate’s" },
            { text: "mouth." },
          ],
          translation: "O homem baixo tapa a boca de Kate com a mão fria.",
        },
        // Sentence 10
        {
          segments: [
            { text: "She" },
            { text: "is" },
            { text: "very" },
            { text: "scared." },
          ],
          translation: "Ela está com muito medo.",
        },
        // Sentence 11
        {
          segments: [
            { text: "“Come" },
            { text: "with" },
            { text: "us,”" },
            { text: "he" },
            { text: "says." },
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
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-8", [
        // Sentence 1
        {
          segments: [
            { text: "A" },
            { text: "minute" },
            { text: "later" },
            { text: "Kate" },
            { text: "and" },
            { text: "the" },
            { text: "thieves" },
            { text: "are" },
            { text: "in" },
            { text: "a" },
            { text: "small" },
            { text: "street" },
            { text: "behind" },
            { text: "the" },
            { text: "museum." },
          ],
          translation: "Um minuto depois, Kate e os ladrões estão numa rua pequena atrás do museu.",
        },
        // Sentence 2
        {
          segments: [
            { text: "They" },
            { text: "get" },
            { text: "into" },
            { text: "a" },
            { text: "car," },
            { text: "and" },
            { text: "the" },
            { text: "tall" },
            { text: "thief" },
            { text: "drives" },
            { text: "very" },
            { text: "quickly" },
            { text: "for" },
            { text: "thirty" },
            { text: "minutes." },
          ],
          translation: "Eles entram num carro, e o ladrão alto dirige muito depressa por trinta minutos.",
        },
        // Sentence 3
        {
          segments: [
            { text: "The" },
            { text: "men" },
            { text: "don’t" },
            { text: "talk." },
          ],
          translation: "Os homens não falam nada.",
        },
        // Sentence 4
        {
          segments: [
            { text: "Kate" },
            { text: "is" },
            { text: "on" },
            { text: "the" },
            { text: "floor." },
          ],
          translation: "Kate está no chão.",
        },
        // Sentence 5
        {
          segments: [
            { text: "She" },
            { text: "can" },
            { text: "see" },
            { text: "a" },
            { text: "picture" },
            { text: "in" },
            { text: "the" },
            { text: "black" },
            { text: "bag." },
          ],
          translation: "Ela consegue ver um quadro dentro da bolsa preta.",
        },
        // Sentence 6
        {
          segments: [
            { text: "It" },
            { text: "is" },
            { text: "Girl" },
            { text: "with" },
            { text: "a" },
            { text: "Pearl" },
            { text: "Earring." },
          ],
          translation: "É Moça com Brinco de Pérola.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“Where" },
            { text: "are" },
            { text: "we" },
            { text: "going?”" },
            { text: "she" },
            { text: "thinks." },
          ],
          translation: "“Para onde estamos indo?”, ela pensa.",
        },
        // Sentence 8
        {
          segments: [
            { text: "Then" },
            { text: "she" },
            { text: "looks" },
            { text: "up" },
            { text: "and" },
            { text: "sees" },
            { text: "a" },
            { text: "sign." },
          ],
          translation: "Então ela olha para cima e vê uma placa.",
        },
        // Sentence 9
        {
          segments: [
            { text: "It" },
            { text: "says," },
            { text: "“Amsterdam" },
            { text: "10.”" },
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
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-9", [
        // Sentence 1
        {
          segments: [
            { text: "At" },
            { text: "5:40" },
            { text: "the" },
            { text: "car" },
            { text: "stops." },
          ],
          translation: "Às 5h40, o carro para.",
        },
        // Sentence 2
        {
          segments: [
            { text: "“Get" },
            { text: "up,”" },
            { text: "the" },
            { text: "short" },
            { text: "thief" },
            { text: "says." },
          ],
          translation: "“Levante-se”, diz o ladrão baixo.",
        },
        // Sentence 3
        {
          segments: [
            { text: "His" },
            { text: "voice" },
            { text: "is" },
            { text: "very" },
            { text: "quiet." },
          ],
          translation: "A voz dele é muito baixa.",
        },
        // Sentence 4
        {
          segments: [
            { text: "He" },
            { text: "opens" },
            { text: "the" },
            { text: "car" },
            { text: "door." },
          ],
          translation: "Ele abre a porta do carro.",
        },
        // Sentence 5
        {
          segments: [
            { text: "The" },
            { text: "gun" },
            { text: "is" },
            { text: "under" },
            { text: "his" },
            { text: "coat." },
          ],
          translation: "A arma está por baixo do casaco.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“Smile,”" },
            { text: "he" },
            { text: "says." },
          ],
          translation: "“Sorria”, ele diz.",
        },
        // Sentence 7
        {
          segments: [
            { text: "Kate" },
            { text: "is" },
            { text: "scared" },
            { text: "but" },
            { text: "she" },
            { text: "smiles." },
          ],
          translation: "Kate está com medo, mas sorri.",
        },
        // Sentence 8
        {
          segments: [
            { text: "There" },
            { text: "are" },
            { text: "people" },
            { text: "in" },
            { text: "the" },
            { text: "street." },
          ],
          translation: "Há pessoas na rua.",
        },
        // Sentence 9
        {
          segments: [
            { text: "She" },
            { text: "can" },
            { text: "see" },
            { text: "a" },
            { text: "boat." },
          ],
          translation: "Ela consegue ver um barco.",
        },
        // Sentence 10
        {
          segments: [
            { text: "Its" },
            { text: "name" },
            { text: "is" },
            { text: "the" },
            { text: "Black" },
            { text: "Dog." },
          ],
          translation: "O nome dele é Black Dog.",
        },
        // Sentence 11
        {
          segments: [
            { text: "The" },
            { text: "cold" },
            { text: "gun" },
            { text: "is" },
            { text: "next" },
            { text: "to" },
            { text: "her" },
            { text: "back." },
          ],
          translation: "A arma fria está junto das costas dela.",
        },
        // Sentence 12
        {
          segments: [
            { text: "The" },
            { text: "tall" },
            { text: "thief" },
            { text: "is" },
            { text: "behind" },
            { text: "them" },
            { text: "with" },
            { text: "his" },
            { text: "black" },
            { text: "bag." },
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
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-10", [
        // Sentence 1
        {
          segments: [
            { text: "“Sit" },
            { text: "down" },
            { text: "and" },
            { text: "be" },
            { text: "quiet!”" },
            { text: "says" },
            { text: "the" },
            { text: "short" },
            { text: "thief." },
          ],
          translation: "“Sente-se e fique quieta!”, diz o ladrão baixo.",
        },
        // Sentence 2
        {
          segments: [
            { text: "They" },
            { text: "are" },
            { text: "in" },
            { text: "the" },
            { text: "Black" },
            { text: "Dog’s" },
            { text: "kitchen." },
          ],
          translation: "Eles estão na cozinha do Black Dog.",
        },
        // Sentence 3
        {
          segments: [
            { text: "It" },
            { text: "has" },
            { text: "one" },
            { text: "small" },
            { text: "window." },
          ],
          translation: "Ela tem apenas uma janela pequena.",
        },
        // Sentence 4
        {
          segments: [
            { text: "Kate" },
            { text: "sits" },
            { text: "on" },
            { text: "a" },
            { text: "chair," },
            { text: "and" },
            { text: "the" },
            { text: "men" },
            { text: "close" },
            { text: "the" },
            { text: "door" },
            { text: "and" },
            { text: "go." },
          ],
          translation: "Kate senta numa cadeira, e os homens fecham a porta e vão embora.",
        },
        // Sentence 5
        {
          segments: [
            { text: "Later," },
            { text: "Kate" },
            { text: "hears" },
            { text: "their" },
            { text: "voices." },
          ],
          translation: "Mais tarde, Kate ouve as vozes deles.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“What" },
            { text: "do" },
            { text: "we" },
            { text: "do" },
            { text: "now?”" },
            { text: "the" },
            { text: "short" },
            { text: "man" },
            { text: "says." },
          ],
          translation: "“E agora, o que fazemos?”, diz o homem baixo.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“We" },
            { text: "send" },
            { text: "a" },
            { text: "note" },
            { text: "to" },
            { text: "her" },
            { text: "family,”" },
            { text: "the" },
            { text: "tall" },
            { text: "thief" },
            { text: "answers." },
          ],
          translation: "“Mandamos um bilhete para a família dela”, responde o ladrão alto.",
        },
        // Sentence 8
        {
          segments: [
            { text: "“They" },
            { text: "want" },
            { text: "the" },
            { text: "girl" },
            { text: "back." },
            { text: "We" },
            { text: "want" },
            { text: "money." },
            { text: "It" },
            { text: "isn’t" },
            { text: "difficult.”" },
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
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-11", [
        // Sentence 1
        {
          segments: [
            { text: "Kate" },
            { text: "is" },
            { text: "very" },
            { text: "scared." },
          ],
          translation: "Kate está com muito medo.",
        },
        // Sentence 2
        {
          segments: [
            { text: "She" },
            { text: "looks" },
            { text: "around" },
            { text: "the" },
            { text: "kitchen." },
          ],
          translation: "Ela olha em volta da cozinha.",
        },
        // Sentence 3
        {
          segments: [
            { text: "Suddenly," },
            { text: "she" },
            { text: "sees" },
            { text: "a" },
            { text: "ship" },
            { text: "in" },
            { text: "a" },
            { text: "bottle." },
          ],
          translation: "De repente, ela vê um navio dentro de uma garrafa.",
        },
        // Sentence 4
        {
          segments: [
            { text: "There" },
            { text: "is" },
            { text: "a" },
            { text: "pen" },
            { text: "next" },
            { text: "to" },
            { text: "it." },
          ],
          translation: "Há uma caneta ao lado.",
        },
        // Sentence 5
        {
          segments: [
            { text: "Quickly" },
            { text: "she" },
            { text: "writes" },
            { text: "a" },
            { text: "note." },
          ],
          translation: "Depressa, ela escreve um bilhete.",
        },
        // Sentence 6
        {
          segments: [
            { text: "It" },
            { text: "says:" },
            { text: "“I’m" },
            { text: "on" },
            { text: "the" },
            { text: "Black" },
            { text: "Dog" },
            { text: "with" },
            { text: "two" },
            { text: "thieves." },
            { text: "They" },
            { text: "have" },
            { text: "Girl" },
            { text: "with" },
            { text: "a" },
            { text: "Pearl" },
            { text: "Earring." },
            { text: "Call" },
            { text: "the" },
            { text: "police!" },
            { text: "My" },
            { text: "name" },
            { text: "is" },
            { text: "Kate" },
            { text: "Grant.”" },
          ],
          translation: "Nele está escrito: “Estou no Black Dog com dois ladrões. Eles estão com Moça com Brinco de Pérola. Chamem a polícia! Meu nome é Kate Grant.”",
        },
        // Sentence 7
        {
          segments: [
            { text: "Then" },
            { text: "she" },
            { text: "puts" },
            { text: "her" },
            { text: "note" },
            { text: "in" },
            { text: "the" },
            { text: "bottle." },
          ],
          translation: "Depois, ela coloca o bilhete dentro da garrafa.",
        },
        // Sentence 8
        {
          segments: [
            { text: "She" },
            { text: "opens" },
            { text: "the" },
            { text: "small" },
            { text: "window" },
            { text: "and" },
            { text: "throws" },
            { text: "the" },
            { text: "bottle" },
            { text: "into" },
            { text: "the" },
            { text: "canal." },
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
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-12", [
        // Sentence 1
        {
          segments: [
            { text: "At" },
            { text: "9:15" },
            { text: "that" },
            { text: "evening" },
            { text: "the" },
            { text: "bottle" },
            { text: "is" },
            { text: "a" },
            { text: "kilometre" },
            { text: "from" },
            { text: "the" },
            { text: "Black" },
            { text: "Dog." },
          ],
          translation: "Às 9h15 daquela noite, a garrafa está a um quilômetro do Black Dog.",
        },
        // Sentence 2
        {
          segments: [
            { text: "An" },
            { text: "old" },
            { text: "man" },
            { text: "is" },
            { text: "walking" },
            { text: "next" },
            { text: "to" },
            { text: "the" },
            { text: "canal." },
          ],
          translation: "Um homem idoso está caminhando ao lado do canal.",
        },
        // Sentence 3
        {
          segments: [
            { text: "He" },
            { text: "stops." },
          ],
          translation: "Ele para.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“A" },
            { text: "ship" },
            { text: "in" },
            { text: "a" },
            { text: "bottle!”" },
            { text: "he" },
            { text: "thinks." },
          ],
          translation: "“Um navio numa garrafa!”, ele pensa.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“That’s" },
            { text: "interesting.”" },
          ],
          translation: "“Que interessante.”",
        },
        // Sentence 6
        {
          segments: [
            { text: "He" },
            { text: "picks" },
            { text: "the" },
            { text: "bottle" },
            { text: "out" },
            { text: "of" },
            { text: "the" },
            { text: "water." },
          ],
          translation: "Ele tira a garrafa da água.",
        },
        // Sentence 7
        {
          segments: [
            { text: "Then" },
            { text: "he" },
            { text: "sees" },
            { text: "Kate’s" },
            { text: "note" },
            { text: "and" },
            { text: "reads" },
            { text: "it." },
          ],
          translation: "Então ele vê o bilhete de Kate e o lê.",
        },
        // Sentence 8
        {
          segments: [
            { text: "“Thieves!”" },
            { text: "he" },
            { text: "thinks." },
          ],
          translation: "“Ladrões!”, ele pensa.",
        },
        // Sentence 9
        {
          segments: [
            { text: "“This" },
            { text: "is" },
            { text: "important.”" },
          ],
          translation: "“Isto é importante.”",
        },
        // Sentence 10
        {
          segments: [
            { text: "He" },
            { text: "makes" },
            { text: "a" },
            { text: "call." },
          ],
          translation: "Ele faz uma ligação.",
        },
        // Sentence 11
        {
          segments: [
            { text: "“Hello?" },
            { text: "Police?”" },
            { text: "he" },
            { text: "says." },
          ],
          translation: "“Alô? Polícia?”, ele diz.",
        },
        // Sentence 12
        {
          segments: [
            { text: "He" },
            { text: "is" },
            { text: "talking" },
            { text: "very" },
            { text: "quickly." },
          ],
          translation: "Ele fala muito depressa.",
        },
        // Sentence 13
        {
          segments: [
            { text: "“Listen" },
            { text: "to" },
            { text: "this.”" },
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
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-13", [
        // Sentence 1
        {
          segments: [
            { text: "At" },
            { text: "11:25" },
            { text: "Kate" },
            { text: "is" },
            { text: "trying" },
            { text: "to" },
            { text: "sleep" },
            { text: "in" },
            { text: "the" },
            { text: "Black" },
            { text: "Dog’s" },
            { text: "kitchen." },
          ],
          translation: "Às 11h25, Kate está tentando dormir na cozinha do Black Dog.",
        },
        // Sentence 2
        {
          segments: [
            { text: "Suddenly" },
            { text: "her" },
            { text: "eyes" },
            { text: "open." },
          ],
          translation: "De repente, ela abre os olhos.",
        },
        // Sentence 3
        {
          segments: [
            { text: "She" },
            { text: "can" },
            { text: "hear" },
            { text: "a" },
            { text: "woman’s" },
            { text: "voice." },
          ],
          translation: "Ela consegue ouvir a voz de uma mulher.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“Police!”" },
            { text: "the" },
            { text: "woman" },
            { text: "says." },
          ],
          translation: "“Polícia!”, diz a mulher.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“Put" },
            { text: "the" },
            { text: "gun" },
            { text: "on" },
            { text: "the" },
            { text: "floor." },
            { text: "That’s" },
            { text: "right." },
            { text: "Now" },
            { text: "put" },
            { text: "your" },
            { text: "hands" },
            { text: "on" },
            { text: "your" },
            { text: "head." },
            { text: "Quickly!”" },
          ],
          translation: "“Ponha a arma no chão. Isso. Agora ponha as mãos na cabeça. Depressa!”",
        },
        // Sentence 6
        {
          segments: [
            { text: "Then" },
            { text: "the" },
            { text: "kitchen" },
            { text: "door" },
            { text: "opens." },
          ],
          translation: "Então a porta da cozinha se abre.",
        },
        // Sentence 7
        {
          segments: [
            { text: "Kate" },
            { text: "sees" },
            { text: "three" },
            { text: "policemen" },
            { text: "and" },
            { text: "two" },
            { text: "policewomen." },
          ],
          translation: "Kate vê três policiais homens e duas policiais.",
        },
        // Sentence 8
        {
          segments: [
            { text: "“It’s" },
            { text: "OK,”" },
            { text: "one" },
            { text: "of" },
            { text: "the" },
            { text: "policemen" },
            { text: "says." },
          ],
          translation: "“Está tudo bem”, diz um dos policiais.",
        },
        // Sentence 9
        {
          segments: [
            { text: "“We’re" },
            { text: "here" },
            { text: "now.”" },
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
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-14", [
        // Sentence 1
        {
          segments: [
            { text: "Two" },
            { text: "days" },
            { text: "later" },
            { text: "Kate" },
            { text: "is" },
            { text: "in" },
            { text: "The" },
            { text: "Hague" },
            { text: "again" },
            { text: "with" },
            { text: "her" },
            { text: "mother" },
            { text: "and" },
            { text: "father." },
          ],
          translation: "Dois dias depois, Kate está em Haia de novo, com a mãe e o pai.",
        },
        // Sentence 2
        {
          segments: [
            { text: "Some" },
            { text: "TV" },
            { text: "people" },
            { text: "are" },
            { text: "there," },
            { text: "too." },
          ],
          translation: "Algumas pessoas da televisão também estão lá.",
        },
        // Sentence 3
        {
          segments: [
            { text: "The" },
            { text: "museum’s" },
            { text: "director" },
            { text: "and" },
            { text: "Paul" },
            { text: "Van" },
            { text: "Dyck" },
            { text: "are" },
            { text: "standing" },
            { text: "next" },
            { text: "to" },
            { text: "her." },
          ],
          translation: "O diretor do museu e Paul Van Dyck estão ao lado dela.",
        },
        // Sentence 4
        {
          segments: [
            { text: "The" },
            { text: "director" },
            { text: "smiles." },
          ],
          translation: "O diretor sorri.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“Thank" },
            { text: "you" },
            { text: "very" },
            { text: "much," },
            { text: "Kate,”" },
            { text: "he" },
            { text: "says." },
          ],
          translation: "“Muito obrigado, Kate”, ele diz.",
        },
        // Sentence 6
        {
          segments: [
            { text: "Then" },
            { text: "he" },
            { text: "gives" },
            { text: "her" },
            { text: "a" },
            { text: "small" },
            { text: "bag." },
          ],
          translation: "Depois, ele entrega a ela uma bolsa pequena.",
        },
        // Sentence 7
        {
          segments: [
            { text: "Kate" },
            { text: "opens" },
            { text: "it" },
            { text: "and" },
            { text: "smiles." },
          ],
          translation: "Kate abre a bolsa e sorri.",
        },
        // Sentence 8
        {
          segments: [
            { text: "In" },
            { text: "the" },
            { text: "bag," },
            { text: "there" },
            { text: "are" },
            { text: "two" },
            { text: "beautiful" },
            { text: "pearl" },
            { text: "earrings." },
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
