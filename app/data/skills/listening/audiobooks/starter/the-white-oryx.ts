import { createSentenceTracks } from "../sentence-tracks";
import type { AudiobookSection } from "./a-new-zealand-adventure";

const imageBase =
  "/media/images/skills/listening/audiobooks/starter/the-white-oryx";

const audioBase =
  "/media/audio/skills/listening/audiobooks/starter/the-white-oryx";
const sentenceTracks = createSentenceTracks(audioBase);

export const theWhiteOryx = {
  slug: "the-white-oryx",
  title: "The White Oryx",
  audio: "",
  sections: [
    {
      id: "summary",
      title: "Summary",
      // LISTEN
      localMedia: `local-media/images/skills/listening/audiobooks/starter/the-white-oryx/cover.avif`,
      r2: `${imageBase}/cover.avif`,
      imageAlt: "Cover of The White Oryx.",
      mediaPosition: "left",
      prose: "Mandy Brown is in the desert with Abdullah, an oryx ranger. But there are poachers in the desert too - and a mother oryx is dead. Can Mandy and Abdullah catch the poachers? And can they find the dead oryx’s baby?",
    },
    {
      id: "page-1",
      title: "Page 1",
      // LISTEN
      localMedia: `local-media/images/skills/listening/audiobooks/starter/the-white-oryx/page-1.avif`,
      r2: `${imageBase}/page-1.avif`,
      imageAlt: "Abdullah and Mandy in the desert looking toward trees.",
      mediaPosition: "left",
      prose: `‘There! Near the trees. Can you see them? They’re the white oryx of Arabia,’ Abdullah says very quietly. Mandy Brown takes some photos of the oryx. She is writing a book about the animals of Arabia. Today she is in the desert with Abdullah. He is an oryx ranger. ‘They’re beautiful animals,’ Mandy says. ‘But the desert is very big. How do you find them?’`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-1", [
        // Sentence 1
        {
          segments: [
            { text: "‘There! Near the", start: 0 },
            { text: "trees. Can you", start: 1.77 },
            { text: "see them? They’re", start: 3.48 },
            { text: "the white oryx", start: 5.31 },
            { text: "of Arabia,’ Abdullah", start: 7.08 },
            { text: "says very quietly.", start: 9.09 },
          ],
          translation: "“Ali! Perto das árvores. Você está vendo? São os órix brancos da Arábia”, diz Abdullah, bem baixinho.",
        },
        // Sentence 2
        {
          segments: [
            { text: "Mandy Brown takes", start: 0 },
            { text: "some photos of", start: 1.95 },
            { text: "the oryx.", start: 3.72 },
          ],
          translation: "Mandy Brown tira algumas fotos dos órix.",
        },
        // Sentence 3
        {
          segments: [
            { text: "She is writing", start: 0 },
            { text: "a book about", start: 1.77 },
            { text: "the animals of", start: 3.42 },
            { text: "Arabia.", start: 5.19 },
          ],
          translation: "Ela está escrevendo um livro sobre os animais da Arábia.",
        },
        // Sentence 4
        {
          segments: [
            { text: "Today she is", start: 0 },
            { text: "in the desert", start: 1.65 },
            { text: "with Abdullah.", start: 3.36 },
          ],
          translation: "Hoje ela está no deserto com Abdullah.",
        },
        // Sentence 5
        {
          segments: [
            { text: "He is an", start: 0 },
            { text: "oryx ranger.", start: 1.41 },
          ],
          translation: "Ele é um guarda-florestal de órix.",
        },
        // Sentence 6
        {
          segments: [
            { text: "‘They’re beautiful animals,’", start: 0 },
            { text: "Mandy says.", start: 2.37 },
          ],
          translation: "“São animais lindos”, diz Mandy.",
        },
        // Sentence 7
        {
          segments: [
            { text: "‘But the desert", start: 0 },
            { text: "is very big.", start: 1.77 },
            { text: "How do you", start: 3.71 },
            { text: "find them?’", start: 5.24 },
          ],
          translation: "“Mas o deserto é muito grande. Como você faz para encontrá-los?”",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "Who is taking photographs of the oryx?",
          options: [
            { option: "Abdullah is taking photographs of the oryx." },
            {
              option: "Mandy Brown is taking photographs of the oryx.",
              isCorrect: true,
            },
            { option: "The police are taking photographs of the oryx." },
          ],
        },
        {
          question: "What is Abdullah's job?",
          options: [
            { option: "He is an oryx ranger.", isCorrect: true },
            { option: "He is a taxi driver." },
            { option: "He is a policeman." },
          ],
        },
      ],
    },
    {
      id: "page-2",
      title: "Page 2",
      // LISTEN
      localMedia: `local-media/images/skills/listening/audiobooks/starter/the-white-oryx/page-2.avif`,
      r2: `${imageBase}/page-2.avif`,
      imageAlt:
        "Abdullah talking on the radio next to the car while Mandy watches.",
      mediaPosition: "left",
      prose: `‘We put little radios on the oryx,’ Abdullah says. ‘You can see one there, on its neck. With the radios we can usually find them.’ Suddenly there is a noise behind them. It is the big radio in the car. The oryx look up and run away quickly. ‘Abdullah!’ the radio says. ‘Can you hear me? There’s a problem in Wadi Bidbid. Perhaps poachers.’`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-2", [
        // Sentence 1
        {
          segments: [
            { text: "‘We put little", start: 0 },
            { text: "radios on the", start: 1.71 },
            { text: "oryx,’ Abdullah says.", start: 3.42 },
          ],
          translation: "“Colocamos pequenos rádios nos órix”, diz Abdullah.",
        },
        // Sentence 2
        {
          segments: [
            { text: "‘You can see", start: 0 },
            { text: "one there, on", start: 1.59 },
            { text: "its neck. With", start: 3.24 },
            { text: "the radios we", start: 4.95 },
            { text: "can usually find", start: 6.66 },
            { text: "them.’", start: 8.55 },
          ],
          translation: "“Dá para ver um ali, no pescoço. Com os rádios, normalmente conseguimos encontrá-los.”",
        },
        // Sentence 3
        {
          segments: [
            { text: "Suddenly there is", start: 0 },
            { text: "a noise behind", start: 1.95 },
            { text: "them.", start: 3.72 },
          ],
          translation: "De repente, há um barulho atrás deles.",
        },
        // Sentence 4
        {
          segments: [
            { text: "It is the", start: 0 },
            { text: "big radio in", start: 1.47 },
            { text: "the car.", start: 3.12 },
          ],
          translation: "É o rádio grande do carro.",
        },
        // Sentence 5
        {
          segments: [
            { text: "The oryx look", start: 0 },
            { text: "up and run", start: 1.71 },
            { text: "away quickly.", start: 3.24 },
          ],
          translation: "Os órix levantam a cabeça e fogem depressa.",
        },
        // Sentence 6
        {
          segments: [
            { text: "‘Abdullah!’ the radio", start: 0 },
            { text: "says.", start: 2.01 },
          ],
          translation: "“Abdullah!”, diz o rádio.",
        },
        // Sentence 7
        {
          segments: [
            { text: "‘Can you hear", start: 0 },
            { text: "me? There’s a", start: 1.65 },
            { text: "problem in Wadi", start: 3.24 },
            { text: "Bidbid. Perhaps poachers.’", start: 5.07 },
          ],
          translation: "“Você consegue me ouvir? Há um problema no Wadi Bidbid. Talvez caçadores furtivos.”",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "How do the rangers find the oryx?",
          options: [
            { option: "They follow the tracks of the oryx in the sand." },
            { option: "They look for the oryx from a helicopter." },
            {
              option: "They put little radios on the oryx.",
              isCorrect: true,
            },
          ],
        },
        {
          question: "Where might there be poachers?",
          options: [
            { option: "There might be poachers near the trees." },
            {
              option: "There might be poachers in Wadi Bidbid.",
              isCorrect: true,
            },
            { option: "There might be poachers near the airport." },
          ],
        },
      ],
    },
    {
      id: "page-3",
      title: "Page 3",
      // LISTEN
      localMedia: `local-media/images/skills/listening/audiobooks/starter/the-white-oryx/page-3.avif`,
      r2: `${imageBase}/page-3.avif`,
      imageAlt: "The car driving fast across the desert.",
      mediaPosition: "left",
      prose: `‘I’m very near there,’ Abdullah says. ‘I can go there, but I’ve got the Australian woman with me.’ ‘That’s OK,’ Mandy says. ‘I can come with you. Perhaps I can help you.’ ‘OK,’ Abdullah says. ‘Let’s go.’ Mandy gets into the car and they drive away quickly across the desert.`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-3", [
        // Sentence 1
        {
          segments: [
            { text: "‘I’m very near", start: 0 },
            { text: "there,’ Abdullah says.", start: 1.65 },
          ],
          translation: "“Estou bem perto daí”, diz Abdullah.",
        },
        // Sentence 2
        {
          segments: [
            { text: "‘I can go", start: 0 },
            { text: "there, but I’ve", start: 1.41 },
            { text: "got the Australian", start: 3.12 },
            { text: "woman with me.’", start: 5.13 },
          ],
          translation: "“Posso ir até lá, mas estou com a australiana.”",
        },
        // Sentence 3
        {
          segments: [
            { text: "‘That’s OK,’ Mandy", start: 0 },
            { text: "says.", start: 1.77 },
          ],
          translation: "“Tudo bem”, diz Mandy.",
        },
        // Sentence 4
        {
          segments: [
            { text: "‘I can come", start: 0 },
            { text: "with you. Perhaps", start: 1.53 },
            { text: "I can help", start: 3.42 },
            { text: "you.’", start: 4.95 },
          ],
          translation: "“Posso ir com você. Talvez eu possa ajudar.”",
        },
        // Sentence 5
        {
          segments: [
            { text: "‘OK,’ Abdullah says.", start: 0 },
          ],
          translation: "“Certo”, diz Abdullah.",
        },
        // Sentence 6
        {
          segments: [
            { text: "‘Let’s go.’", start: 0 },
          ],
          translation: "“Vamos.”",
        },
        // Sentence 7
        {
          segments: [
            { text: "Mandy gets into", start: 0 },
            { text: "the car and", start: 1.83 },
            { text: "they drive away", start: 3.42 },
            { text: "quickly across the", start: 5.25 },
            { text: "desert.", start: 7.26 },
          ],
          translation: "Mandy entra no carro e eles partem depressa pelo deserto.",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "Who goes with Abdullah to Wadi Bidbid?",
          options: [
            { option: "The Australian woman goes with him.", isCorrect: true },
            { option: "The police go with him." },
            { option: "Nobody goes with him." },
          ],
        },
        {
          question: "How do they travel there?",
          options: [
            { option: "They walk across the desert." },
            { option: "They fly in a helicopter." },
            {
              option: "They drive across the desert in the car.",
              isCorrect: true,
            },
          ],
        },
      ],
    },
    {
      id: "page-4",
      title: "Page 4",
      // LISTEN
      localMedia: `local-media/images/skills/listening/audiobooks/starter/the-white-oryx/page-4.avif`,
      r2: `${imageBase}/page-4.avif`,
      imageAlt: "The car in the desert with tracks and blood in the sand.",
      mediaPosition: "left",
      prose: `The sand makes a long yellow cloud behind the car. ‘Poachers?’ Mandy asks. ‘What do they do?’ ‘They’re a big problem,’ Abdullah says. ‘Usually they shoot the oryx. They sell the heads. And sometimes they catch the young oryx and sell them.’ ‘There’s Wadi Bidbid in front of us,’ Abdullah says. ‘I can’t see any oryx. Let’s look for tracks in the sand.’`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-4", [
        // Sentence 1
        {
          segments: [
            { text: "The sand makes", start: 0 },
            { text: "a long yellow", start: 1.77 },
            { text: "cloud behind the", start: 3.48 },
            { text: "car.", start: 5.37 },
          ],
          translation: "A areia forma uma longa nuvem amarela atrás do carro.",
        },
        // Sentence 2
        {
          segments: [
            { text: "‘Poachers?’ Mandy asks.", start: 0 },
          ],
          translation: "“Caçadores furtivos?”, pergunta Mandy.",
        },
        // Sentence 3
        {
          segments: [
            { text: "‘What do they", start: 0 },
            { text: "do?’", start: 1.65 },
          ],
          translation: "“O que eles fazem?”",
        },
        // Sentence 4
        {
          segments: [
            { text: "‘They’re a big", start: 0 },
            { text: "problem,’ Abdullah says.", start: 1.65 },
          ],
          translation: "“Eles são um grande problema”, diz Abdullah.",
        },
        // Sentence 5
        {
          segments: [
            { text: "‘Usually they shoot", start: 0 },
            { text: "the oryx. They", start: 2.01 },
            { text: "sell the heads.", start: 3.72 },
            { text: "And sometimes they", start: 5.84 },
            { text: "catch the young", start: 7.85 },
            { text: "oryx and sell", start: 9.68 },
            { text: "them.’", start: 11.39 },
          ],
          translation: "“Normalmente eles atiram nos órix. Vendem as cabeças. E, às vezes, capturam os filhotes de órix e os vendem.”",
        },
        // Sentence 6
        {
          segments: [
            { text: "‘There’s Wadi Bidbid", start: 0 },
            { text: "in front of", start: 2.01 },
            { text: "us,’ Abdullah says.", start: 3.6 },
          ],
          translation: "“Ali na frente está o Wadi Bidbid”, diz Abdullah.",
        },
        // Sentence 7
        {
          segments: [
            { text: "‘I can’t see", start: 0 },
            { text: "any oryx. Let’s", start: 1.53 },
            { text: "look for tracks", start: 3.24 },
            { text: "in the sand.’", start: 5.07 },
          ],
          translation: "“Não consigo ver nenhum órix. Vamos procurar pegadas na areia.”",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "What do the poachers do to the oryx?",
          options: [
            { option: "They take photographs of the oryx." },
            {
              option: "They shoot the oryx and sell the heads.",
              isCorrect: true,
            },
            { option: "They put radios on the oryx." },
          ],
        },
        {
          question: "What does Abdullah look for in the sand?",
          options: [
            { option: "He looks for tracks in the sand.", isCorrect: true },
            { option: "He looks for water in the sand." },
            { option: "He looks for trees in the sand." },
          ],
        },
      ],
    },
    {
      id: "page-5",
      title: "Page 5",
      // LISTEN
      localMedia: `local-media/images/skills/listening/audiobooks/starter/the-white-oryx/page-5.avif`,
      r2: `${imageBase}/page-5.avif`,
      imageAlt: "Mandy and Abdullah looking at a dead oryx under a tree.",
      mediaPosition: "left",
      prose: `They open the windows and drive slowly. ‘Look! There!’ Mandy says. ‘I can see tracks.’ ‘You’re right,’ Abdullah says. ‘There are the tracks of a truck, and some oryx. And look! There’s some blood in the sand here - and there. This is the work of poachers.’ They follow the tracks of the truck slowly across the sand.`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-5", [
        // Sentence 1
        {
          segments: [
            { text: "They open the", start: 0 },
            { text: "windows and drive", start: 1.71 },
            { text: "slowly.", start: 3.66 },
          ],
          translation: "Eles abrem as janelas e dirigem devagar.",
        },
        // Sentence 2
        {
          segments: [
            { text: "‘Look! There!’ Mandy", start: 0 },
            { text: "says.", start: 1.89 },
          ],
          translation: "“Olha! Ali!”, diz Mandy.",
        },
        // Sentence 3
        {
          segments: [
            { text: "‘I can see", start: 0 },
            { text: "tracks.’", start: 1.47 },
          ],
          translation: "“Estou vendo pegadas.”",
        },
        // Sentence 4
        {
          segments: [
            { text: "‘You’re right,’ Abdullah", start: 0 },
            { text: "says.", start: 2.13 },
          ],
          translation: "“Você tem razão”, diz Abdullah.",
        },
        // Sentence 5
        {
          segments: [
            { text: "‘There are the", start: 0 },
            { text: "tracks of a", start: 1.71 },
            { text: "truck, and some", start: 3.3 },
            { text: "oryx. And look!", start: 5.07 },
            { text: "There’s some blood", start: 7.13 },
            { text: "in the sand", start: 9.08 },
            { text: "here - and", start: 10.67 },
            { text: "there. This is", start: 12.14 },
            { text: "the work of", start: 13.85 },
            { text: "poachers.’", start: 15.44 },
          ],
          translation: "“Ali estão as marcas de um caminhão e de alguns órix. E olha! Tem sangue na areia aqui — e ali. Isso é obra de caçadores furtivos.”",
        },
        // Sentence 6
        {
          segments: [
            { text: "They follow the", start: 0 },
            { text: "tracks of the", start: 1.83 },
            { text: "truck slowly across", start: 3.54 },
            { text: "the sand.", start: 5.61 },
          ],
          translation: "Eles seguem devagar as marcas do caminhão pela areia.",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "What tracks do Mandy and Abdullah find?",
          options: [
            { option: "They find the tracks of a helicopter." },
            { option: "They find the tracks of a camel." },
            {
              option: "They find the tracks of a truck and some oryx.",
              isCorrect: true,
            },
          ],
        },
        {
          question: "What else do they find in the sand?",
          options: [
            { option: "They find some blood in the sand.", isCorrect: true },
            { option: "They find a gun in the sand." },
          ],
        },
      ],
    },
    {
      id: "page-6",
      title: "Page 6",
      // LISTEN
      localMedia: `local-media/images/skills/listening/audiobooks/starter/the-white-oryx/page-6.avif`,
      r2: `${imageBase}/page-6.avif`,
      imageAlt:
        "Mandy looking out the car window while Abdullah speaks on the radio.",
      mediaPosition: "left",
      prose: `Under the tree they find an oryx with a big hole in its neck. It is dead. ‘We’ve got a problem,’ Abdullah says. ‘Look! I can see the tracks of a young oryx here. This dead oryx is its mother. But the baby oryx isn’t here.’ ‘Can we follow the tracks of their truck in the sand?’ Mandy asks. ‘Can we catch them?’`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-6", [
        // Sentence 1
        {
          segments: [
            { text: "Under the tree", start: 0 },
            { text: "they find an", start: 1.77 },
            { text: "oryx with a", start: 3.42 },
            { text: "big hole in", start: 5.01 },
            { text: "its neck.", start: 6.6 },
          ],
          translation: "Debaixo da árvore, eles encontram um órix com um buraco enorme no pescoço.",
        },
        // Sentence 2
        {
          segments: [
            { text: "It is dead.", start: 0 },
          ],
          translation: "Está morto.",
        },
        // Sentence 3
        {
          segments: [
            { text: "‘We’ve got a", start: 0 },
            { text: "problem,’ Abdullah says.", start: 1.53 },
          ],
          translation: "“Temos um problema”, diz Abdullah.",
        },
        // Sentence 4
        {
          segments: [
            { text: "‘Look! I can", start: 0 },
            { text: "see the tracks", start: 1.53 },
            { text: "of a young", start: 3.3 },
            { text: "oryx here. This", start: 4.83 },
            { text: "dead oryx is", start: 6.6 },
            { text: "its mother. But", start: 8.25 },
            { text: "the baby oryx", start: 10.02 },
            { text: "isn’t here.’", start: 11.73 },
          ],
          translation: "“Olha! Estou vendo aqui as pegadas de um órix jovem. Este órix morto é a mãe dele. Mas o filhote não está aqui.”",
        },
        // Sentence 5
        {
          segments: [
            { text: "‘Can we follow", start: 0 },
            { text: "the tracks of", start: 1.71 },
            { text: "their truck in", start: 3.42 },
            { text: "the sand?’ Mandy", start: 5.19 },
            { text: "asks.", start: 6.96 },
          ],
          translation: "“Dá para seguir as marcas do caminhão deles na areia?”, pergunta Mandy.",
        },
        // Sentence 6
        {
          segments: [
            { text: "‘Can we catch", start: 0 },
            { text: "them?’", start: 1.65 },
          ],
          translation: "“A gente consegue alcançá-los?”",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "What happened to the mother oryx?",
          options: [
            { option: "A truck hit her on the road." },
            { option: "Poachers shot her.", isCorrect: true },
            { option: "She died of old age under the tree." },
          ],
        },
        {
          question: "What is missing?",
          options: [
            { option: "Her young oryx is missing.", isCorrect: true },
            { option: "Her radio is missing." },
          ],
        },
      ],
    },
    {
      id: "page-7",
      title: "Page 7",
      // LISTEN
      localMedia: `local-media/images/skills/listening/audiobooks/starter/the-white-oryx/page-7.avif`,
      r2: `${imageBase}/page-7.avif`,
      imageAlt:
        "Mandy on top of the car pointing left while Abdullah checks the road.",
      mediaPosition: "left",
      prose: `They drive quickly across the desert again. Mandy is watching the tracks. Abdullah is talking on the radio. ‘One mother oryx is dead,’ he says. ‘But the poachers have got her baby. We’re following them.’ Abdullah listens to the radio and smiles. ‘That’s good,’ he says to Mandy. ‘The police have a helicopter near here. They’re coming, too.’`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-7", [
        // Sentence 1
        {
          segments: [
            { text: "They drive quickly", start: 0 },
            { text: "across the desert", start: 2.01 },
            { text: "again.", start: 3.96 },
          ],
          translation: "Eles atravessam o deserto depressa de novo.",
        },
        // Sentence 2
        {
          segments: [
            { text: "Mandy is watching", start: 0 },
            { text: "the tracks.", start: 1.95 },
          ],
          translation: "Mandy está observando as marcas.",
        },
        // Sentence 3
        {
          segments: [
            { text: "Abdullah is talking", start: 0 },
            { text: "on the radio.", start: 2.07 },
          ],
          translation: "Abdullah está falando no rádio.",
        },
        // Sentence 4
        {
          segments: [
            { text: "‘One mother oryx", start: 0 },
            { text: "is dead,’ he", start: 1.83 },
            { text: "says.", start: 3.36 },
          ],
          translation: "“Uma fêmea de órix morreu”, ele diz.",
        },
        // Sentence 5
        {
          segments: [
            { text: "‘But the poachers", start: 0 },
            { text: "have got her", start: 1.89 },
            { text: "baby. We’re following", start: 3.54 },
            { text: "them.’", start: 5.61 },
          ],
          translation: "“Mas os caçadores furtivos pegaram o filhote dela. Estamos seguindo eles.”",
        },
        // Sentence 6
        {
          segments: [
            { text: "Abdullah listens to", start: 0 },
            { text: "the radio and", start: 2.07 },
            { text: "smiles.", start: 3.78 },
          ],
          translation: "Abdullah escuta o rádio e sorri.",
        },
        // Sentence 7
        {
          segments: [
            { text: "‘That’s good,’ he", start: 0 },
            { text: "says to Mandy.", start: 1.71 },
          ],
          translation: "“Ótimo”, ele diz a Mandy.",
        },
        // Sentence 8
        {
          segments: [
            { text: "‘The police have", start: 0 },
            { text: "a helicopter near", start: 1.83 },
            { text: "here. They’re coming,", start: 3.78 },
            { text: "too.’", start: 6.19 },
          ],
          translation: "“A polícia tem um helicóptero por perto. Eles também estão vindo.”",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "Who is coming to help Mandy and Abdullah?",
          options: [
            { option: "The rangers in a car are coming to help." },
            { option: "The police in a truck are coming to help." },
            {
              option: "The police in a helicopter are coming to help.",
              isCorrect: true,
            },
          ],
        },
        {
          question: "What are they following?",
          options: [
            {
              option: "They are following the tracks of the poachers’ truck.",
              isCorrect: true,
            },
            { option: "They are following the police helicopter." },
            { option: "They are following the young oryx." },
          ],
        },
      ],
    },
    {
      id: "page-8",
      title: "Page 8",
      // LISTEN
      localMedia: `local-media/images/skills/listening/audiobooks/starter/the-white-oryx/page-8.avif`,
      r2: `${imageBase}/page-8.avif`,
      imageAlt:
        "Mandy and Abdullah reacting to a bullet hole in the car window.",
      mediaPosition: "left",
      prose: `Suddenly they come to a road in the desert. Now they can’t see the tracks of the truck. ‘Left or right?’ Abdullah says. ‘What do you think?’ Mandy climbs quickly on the car. ‘Go to the left,’ she says. ‘I can see a small cloud of sand on the left. It’s the poachers!’ She climbs down and they follow the road to the left.`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-8", [
        // Sentence 1
        {
          segments: [
            { text: "Suddenly they come", start: 0 },
            { text: "to a road", start: 2.01 },
            { text: "in the desert.", start: 3.48 },
          ],
          translation: "De repente, eles chegam a uma estrada no deserto.",
        },
        // Sentence 2
        {
          segments: [
            { text: "Now they can’t", start: 0 },
            { text: "see the tracks", start: 1.71 },
            { text: "of the truck.", start: 3.48 },
          ],
          translation: "Agora eles não conseguem ver as marcas do caminhão.",
        },
        // Sentence 3
        {
          segments: [
            { text: "‘Left or right?’", start: 0 },
            { text: "Abdullah says.", start: 1.71 },
          ],
          translation: "“Esquerda ou direita?”, diz Abdullah.",
        },
        // Sentence 4
        {
          segments: [
            { text: "‘What do you", start: 0 },
            { text: "think?’", start: 1.59 },
          ],
          translation: "“O que você acha?”",
        },
        // Sentence 5
        {
          segments: [
            { text: "Mandy climbs quickly", start: 0 },
            { text: "on the car.", start: 2.13 },
          ],
          translation: "Mandy sobe rapidamente no carro.",
        },
        // Sentence 6
        {
          segments: [
            { text: "‘Go to the", start: 0 },
            { text: "left,’ she says.", start: 1.47 },
          ],
          translation: "“Vai para a esquerda”, ela diz.",
        },
        // Sentence 7
        {
          segments: [
            { text: "‘I can see", start: 0 },
            { text: "a small cloud", start: 1.47 },
            { text: "of sand on", start: 3.18 },
            { text: "the left. It’s", start: 4.71 },
            { text: "the poachers!’", start: 6.36 },
          ],
          translation: "“Estou vendo uma pequena nuvem de areia à esquerda. São os caçadores furtivos!”",
        },
        // Sentence 8
        {
          segments: [
            { text: "She climbs down", start: 0 },
            { text: "and they follow", start: 1.83 },
            { text: "the road to", start: 3.66 },
            { text: "the left.", start: 5.25 },
          ],
          translation: "Ela desce e eles seguem pela estrada à esquerda.",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "Why can they no longer follow the truck tracks?",
          options: [
            { option: "The wind covers the tracks with sand." },
            {
              option: "They come to a road, so they can’t see the tracks.",
              isCorrect: true,
            },
            { option: "The police helicopter lands on the tracks." },
          ],
        },
        {
          question: "Why does Mandy tell Abdullah to turn left?",
          options: [
            { option: "She sees the police helicopter on the left." },
            { option: "She sees a road sign on the left." },
            {
              option:
                "She sees a cloud of sand from the poachers’ truck on the left.",
              isCorrect: true,
            },
          ],
        },
      ],
    },
    {
      id: "page-9",
      title: "Page 9",
      // LISTEN
      localMedia: `local-media/images/skills/listening/audiobooks/starter/the-white-oryx/page-9.avif`,
      r2: `${imageBase}/page-9.avif`,
      imageAlt:
        "The poachers' truck kicking up sand as Mandy and Abdullah take cover.",
      mediaPosition: "left",
      prose: `Now they can see the cloud of sand behind the poachers. ‘We’re very near them now,’ Mandy says. ‘Look! They’re not moving. We can catch them. Oh no! There’s a man with a gun near the truck.’ Suddenly there is a loud noise in the car. ‘Get down!’ Abdullah says quickly. ‘They’re shooting at us. Look at the hole in the window.’`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-9", [
        // Sentence 1
        {
          segments: [
            { text: "Now they can", start: 0 },
            { text: "see the cloud", start: 1.65 },
            { text: "of sand behind", start: 3.36 },
            { text: "the poachers.", start: 5.13 },
          ],
          translation: "Agora eles conseguem ver a nuvem de areia atrás dos caçadores furtivos.",
        },
        // Sentence 2
        {
          segments: [
            { text: "‘We’re very near", start: 0 },
            { text: "them now,’ Mandy", start: 1.77 },
            { text: "says.", start: 3.54 },
          ],
          translation: "“Agora estamos bem perto deles”, diz Mandy.",
        },
        // Sentence 3
        {
          segments: [
            { text: "‘Look! They’re not", start: 0 },
            { text: "moving. We can", start: 1.83 },
            { text: "catch them. Oh", start: 3.54 },
            { text: "no! There’s a", start: 5.25 },
            { text: "man with a", start: 6.84 },
            { text: "gun near the", start: 8.37 },
            { text: "truck.’", start: 10.02 },
          ],
          translation: "“Olha! Eles não estão se mexendo. Conseguimos pegá-los. Ah, não! Tem um homem com uma arma perto do caminhão.”",
        },
        // Sentence 4
        {
          segments: [
            { text: "Suddenly there is", start: 0 },
            { text: "a loud noise", start: 1.95 },
            { text: "in the car.", start: 3.6 },
          ],
          translation: "De repente, há um barulho alto no carro.",
        },
        // Sentence 5
        {
          segments: [
            { text: "‘Get down!’ Abdullah", start: 0 },
            { text: "says quickly.", start: 1.95 },
          ],
          translation: "“Abaixe-se!”, diz Abdullah, depressa.",
        },
        // Sentence 6
        {
          segments: [
            { text: "‘They’re shooting at", start: 0 },
            { text: "us. Look at", start: 2.01 },
            { text: "the hole in", start: 3.54 },
            { text: "the window.’", start: 5.13 },
          ],
          translation: "“Eles estão atirando na gente. Olha o buraco na janela.”",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "What does Mandy see beside the truck?",
          options: [
            {
              option: "She sees a man with a gun beside the truck.",
              isCorrect: true,
            },
            { option: "She sees a policeman beside the truck." },
            { option: "She sees the young oryx beside the truck." },
          ],
        },
        {
          question: "What happens to their car window?",
          options: [
            { option: "The sand breaks the window." },
            {
              option: "A shot makes a hole in the window.",
              isCorrect: true,
            },
            { option: "The helicopter breaks the window." },
          ],
        },
      ],
    },
    {
      id: "page-10",
      title: "Page 10",
      // LISTEN
      localMedia: `local-media/images/skills/listening/audiobooks/starter/the-white-oryx/page-10.avif`,
      r2: `${imageBase}/page-10.avif`,
      imageAlt:
        "A police helicopter hovering above the poachers' truck in the sand.",
      mediaPosition: "left",
      prose: `Abdullah drives into some small trees and stops the car. He gets his gun and talks on the radio again. Mandy goes into the trees and looks at the road. ‘The poachers are moving again!’ she says. ‘They’re in the truck. And the man with the gun is on the back.’ ‘Are they driving away?’ Abdullah asks. ‘No!’ Mandy says. ‘Help! They’re coming back here!’`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-10", [
        // Sentence 1
        {
          segments: [
            { text: "Abdullah drives into", start: 0 },
            { text: "some small trees", start: 2.13 },
            { text: "and stops the", start: 4.02 },
            { text: "car.", start: 5.73 },
          ],
          translation: "Abdullah entra com o carro entre umas árvores pequenas e para.",
        },
        // Sentence 2
        {
          segments: [
            { text: "He gets his", start: 0 },
            { text: "gun and talks", start: 1.59 },
            { text: "on the radio", start: 3.3 },
            { text: "again.", start: 4.95 },
          ],
          translation: "Ele pega a arma e fala de novo no rádio.",
        },
        // Sentence 3
        {
          segments: [
            { text: "Mandy goes into", start: 0 },
            { text: "the trees and", start: 1.83 },
            { text: "looks at the", start: 3.54 },
            { text: "road.", start: 5.19 },
          ],
          translation: "Mandy entra entre as árvores e olha para a estrada.",
        },
        // Sentence 4
        {
          segments: [
            { text: "‘The poachers are", start: 0 },
            { text: "moving again!’ she", start: 1.89 },
            { text: "says.", start: 3.78 },
          ],
          translation: "“Os caçadores furtivos estão se mexendo de novo!”, ela diz.",
        },
        // Sentence 5
        {
          segments: [
            { text: "‘They’re in the", start: 0 },
            { text: "truck. And the", start: 1.71 },
            { text: "man with the", start: 3.42 },
            { text: "gun is on", start: 5.07 },
            { text: "the back.’", start: 6.54 },
          ],
          translation: "“Eles estão no caminhão. E o homem com a arma está na traseira.”",
        },
        // Sentence 6
        {
          segments: [
            { text: "‘Are they driving", start: 0 },
            { text: "away?’ Abdullah asks.", start: 1.89 },
          ],
          translation: "“Eles estão indo embora?”, pergunta Abdullah.",
        },
        // Sentence 7
        {
          segments: [
            { text: "‘No!’ Mandy says.", start: 0 },
          ],
          translation: "“Não!”, diz Mandy.",
        },
        // Sentence 8
        {
          segments: [
            { text: "‘Help! They’re coming", start: 0 },
            { text: "back here!’", start: 2.01 },
          ],
          translation: "“Socorro! Eles estão voltando para cá!”",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "Where does Abdullah stop the car?",
          options: [
            { option: "He stops the car on the road." },
            { option: "He stops the car near the police helicopter." },
            {
              option: "He stops the car among some small trees.",
              isCorrect: true,
            },
          ],
        },
        {
          question: "What does Mandy see the poachers doing?",
          options: [
            {
              option: "She sees them driving back towards Mandy and Abdullah.",
              isCorrect: true,
            },
            { option: "She sees them driving away across the desert." },
            { option: "She sees them running into the trees." },
          ],
        },
      ],
    },
    {
      id: "page-11",
      title: "Page 11",
      // LISTEN
      localMedia: `local-media/images/skills/listening/audiobooks/starter/the-white-oryx/page-11.avif`,
      r2: `${imageBase}/page-11.avif`,
      imageAlt:
        "The young oryx in the truck while police arrest the poachers outside.",
      mediaPosition: "left",
      prose: `Abdullah starts the car again. But it is in the sand now and it doesn’t move. He goes in front of the car with his gun. Mandy goes behind the car. Suddenly there is a very loud noise and they see a helicopter in front of them. It makes a big cloud of sand and the poachers can’t see the road. The truck stops in the sand and two men run from it into the desert.`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-11", [
        // Sentence 1
        {
          segments: [
            { text: "Abdullah starts the", start: 0 },
            { text: "car again.", start: 2.07 },
          ],
          translation: "Abdullah liga o carro de novo.",
        },
        // Sentence 2
        {
          segments: [
            { text: "But it is", start: 0 },
            { text: "in the sand", start: 1.47 },
            { text: "now and it", start: 3.06 },
            { text: "doesn’t move.", start: 4.59 },
          ],
          translation: "Mas agora ele está na areia e não sai do lugar.",
        },
        // Sentence 3
        {
          segments: [
            { text: "He goes in", start: 0 },
            { text: "front of the", start: 1.53 },
            { text: "car with his", start: 3.18 },
            { text: "gun.", start: 4.83 },
          ],
          translation: "Ele vai para a frente do carro com a arma.",
        },
        // Sentence 4
        {
          segments: [
            { text: "Mandy goes behind", start: 0 },
            { text: "the car.", start: 1.95 },
          ],
          translation: "Mandy vai para trás do carro.",
        },
        // Sentence 5
        {
          segments: [
            { text: "Suddenly there is", start: 0 },
            { text: "a very loud", start: 1.95 },
            { text: "noise and they", start: 3.54 },
            { text: "see a helicopter", start: 5.31 },
            { text: "in front of", start: 7.2 },
            { text: "them.", start: 8.79 },
          ],
          translation: "De repente, há um barulho muito alto e eles veem um helicóptero na frente deles.",
        },
        // Sentence 6
        {
          segments: [
            { text: "It makes a", start: 0 },
            { text: "big cloud of", start: 1.53 },
            { text: "sand and the", start: 3.18 },
            { text: "poachers can’t see", start: 4.83 },
            { text: "the road.", start: 6.78 },
          ],
          translation: "Ele levanta uma grande nuvem de areia e os caçadores furtivos não conseguem ver a estrada.",
        },
        // Sentence 7
        {
          segments: [
            { text: "The truck stops", start: 0 },
            { text: "in the sand", start: 1.83 },
            { text: "and two men", start: 3.42 },
            { text: "run from it", start: 5.01 },
            { text: "into the desert.", start: 6.6 },
          ],
          translation: "O caminhão para na areia e dois homens saem correndo dele para o deserto.",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "Why can Abdullah’s car not move?",
          options: [
            { option: "The poachers’ truck is in front of it." },
            { option: "It is stuck in the sand.", isCorrect: true },
            { option: "It has no petrol." },
          ],
        },
        {
          question: "What makes the poachers stop?",
          options: [
            { option: "The police shoot at their truck." },
            { option: "Mandy and Abdullah stand in front of the truck." },
            {
              option:
                "A police helicopter blows sand across the road, so they can’t see it.",
              isCorrect: true,
            },
          ],
        },
      ],
    },
    {
      id: "page-12",
      title: "Page 12",
      // LISTEN
      localMedia: `local-media/images/skills/listening/audiobooks/starter/the-white-oryx/page-12.avif`,
      r2: `${imageBase}/page-12.avif`,
      imageAlt:
        "Abdullah checking the young oryx in the truck while Mandy takes photos.",
      mediaPosition: "left",
      prose: `The police helicopter comes down near the poachers. The poachers quickly put their guns on the sand and put up their hands. Abdullah and Mandy run to the truck. The young oryx is in the back of the truck. There is no blood, but it isn’t moving. ‘Is it dead?’ Mandy asks quietly.`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-12", [
        // Sentence 1
        {
          segments: [
            { text: "The police helicopter", start: 0 },
            { text: "comes down near", start: 2.19 },
            { text: "the poachers.", start: 4.02 },
          ],
          translation: "O helicóptero da polícia desce perto dos caçadores furtivos.",
        },
        // Sentence 2
        {
          segments: [
            { text: "The poachers quickly", start: 0 },
            { text: "put their guns", start: 2.13 },
            { text: "on the sand", start: 3.9 },
            { text: "and put up", start: 5.49 },
            { text: "their hands.", start: 7.02 },
          ],
          translation: "Os caçadores furtivos logo largam as armas na areia e levantam as mãos.",
        },
        // Sentence 3
        {
          segments: [
            { text: "Abdullah and Mandy", start: 0 },
            { text: "run to the", start: 2.01 },
            { text: "truck.", start: 3.54 },
          ],
          translation: "Abdullah e Mandy correm até o caminhão.",
        },
        // Sentence 4
        {
          segments: [
            { text: "The young oryx", start: 0 },
            { text: "is in the", start: 1.77 },
            { text: "back of the", start: 3.24 },
            { text: "truck.", start: 4.83 },
          ],
          translation: "O órix jovem está na traseira do caminhão.",
        },
        // Sentence 5
        {
          segments: [
            { text: "There is no", start: 0 },
            { text: "blood, but it", start: 1.59 },
            { text: "isn’t moving.", start: 3.24 },
          ],
          translation: "Não tem sangue, mas ele não se mexe.",
        },
        // Sentence 6
        {
          segments: [
            { text: "‘Is it dead?’", start: 0 },
            { text: "Mandy asks quietly.", start: 1.53 },
          ],
          translation: "“Ele morreu?”, pergunta Mandy baixinho.",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "Where is the young oryx?",
          options: [
            {
              option: "It is in the back of the truck.",
              isCorrect: true,
            },
            { option: "It is under a tree in the desert." },
            { option: "It is in the police helicopter." },
          ],
        },
        {
          question: "What do the poachers do when the police arrive?",
          options: [
            { option: "They run into the desert with their guns." },
            { option: "They drive away in their truck." },
            {
              option: "They put down their guns and put up their hands.",
              isCorrect: true,
            },
          ],
        },
      ],
    },
    {
      id: "page-13",
      title: "Page 13",
      // LISTEN
      localMedia: `local-media/images/skills/listening/audiobooks/starter/the-white-oryx/page-13.avif`,
      r2: `${imageBase}/page-13.avif`,
      imageAlt: "A policeman talking to Abdullah and Mandy by the young oryx.",
      mediaPosition: "left",
      prose: `Abdullah takes its head in his hands. The little oryx opens its eyes and moves its legs. ‘No, it’s OK.’ Abdullah smiles. ‘But its mother is dead,’ Mandy says. ‘Can it live?’ ‘Yes,’ Abdullah says. ‘It’s young, but it isn’t a baby. We can find it a new mother. No problem.’ ‘Wait,’ Mandy says suddenly. ‘I want some photos.’`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-13", [
        // Sentence 1
        {
          segments: [
            { text: "Abdullah takes its", start: 0 },
            { text: "head in his", start: 2.01 },
            { text: "hands.", start: 3.6 },
          ],
          translation: "Abdullah segura a cabeça dele com as mãos.",
        },
        // Sentence 2
        {
          segments: [
            { text: "The little oryx", start: 0 },
            { text: "opens its eyes", start: 1.83 },
            { text: "and moves its", start: 3.6 },
            { text: "legs.", start: 5.31 },
          ],
          translation: "O pequeno órix abre os olhos e mexe as pernas.",
        },
        // Sentence 3
        {
          segments: [
            { text: "‘No, it’s OK.’", start: 0 },
          ],
          translation: "“Não, ele está bem.”",
        },
        // Sentence 4
        {
          segments: [
            { text: "Abdullah smiles.", start: 0 },
          ],
          translation: "Abdullah sorri.",
        },
        // Sentence 5
        {
          segments: [
            { text: "‘But its mother", start: 0 },
            { text: "is dead,’ Mandy", start: 1.77 },
            { text: "says.", start: 3.48 },
          ],
          translation: "“Mas a mãe dele morreu”, diz Mandy.",
        },
        // Sentence 6
        {
          segments: [
            { text: "‘Can it live?’", start: 0 },
          ],
          translation: "“Ele pode viver?”",
        },
        // Sentence 7
        {
          segments: [
            { text: "‘Yes,’ Abdullah says.", start: 0 },
          ],
          translation: "“Sim”, diz Abdullah.",
        },
        // Sentence 8
        {
          segments: [
            { text: "‘It’s young, but", start: 0 },
            { text: "it isn’t a", start: 1.71 },
            { text: "baby. We can", start: 3.18 },
            { text: "find it a", start: 4.77 },
            { text: "new mother. No", start: 6.24 },
            { text: "problem.’", start: 7.95 },
          ],
          translation: "“Ele é jovem, mas não é um bebê. Podemos encontrar uma nova mãe para ele. Sem problema.”",
        },
        // Sentence 9
        {
          segments: [
            { text: "‘Wait,’ Mandy says", start: 0 },
            { text: "suddenly.", start: 1.83 },
          ],
          translation: "“Espera”, diz Mandy de repente.",
        },
        // Sentence 10
        {
          segments: [
            { text: "‘I want some", start: 0 },
            { text: "photos.’", start: 1.59 },
          ],
          translation: "“Quero tirar algumas fotos.”",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "Is the young oryx dead?",
          options: [
            { option: "Yes, it is dead in the back of the truck." },
            {
              option: "No, it opens its eyes and moves its legs.",
              isCorrect: true,
            },
          ],
        },
        {
          question: "How can it survive without its mother?",
          options: [
            {
              option: "The rangers can find it a new mother.",
              isCorrect: true,
            },
            { option: "Mandy can take it home to Australia." },
            { option: "The police can take it to the city." },
          ],
        },
      ],
    },
    {
      id: "page-14",
      title: "Page 14",
      // LISTEN
      localMedia: `local-media/images/skills/listening/audiobooks/starter/the-white-oryx/page-14.avif`,
      r2: `${imageBase}/page-14.avif`,
      imageAlt:
        "Abdullah holding the young oryx while talking with the policeman and Mandy.",
      mediaPosition: "left",
      prose: `Mandy takes photos of Abdullah and the young oryx. Then she takes photos of the police and their helicopter. She takes pictures of the poachers, too. A policeman comes and looks at the young oryx. ‘Not a bad day,’ the policeman says. ‘No,’ Abdullah says. ‘The mother oryx is dead, but this young oryx is OK. And you’ve got two poachers.’`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-14", [
        // Sentence 1
        {
          segments: [
            { text: "Mandy takes photos", start: 0 },
            { text: "of Abdullah and", start: 2.01 },
            { text: "the young oryx.", start: 3.84 },
          ],
          translation: "Mandy tira fotos de Abdullah e do órix jovem.",
        },
        // Sentence 2
        {
          segments: [
            { text: "Then she takes", start: 0 },
            { text: "photos of the", start: 1.77 },
            { text: "police and their", start: 3.48 },
            { text: "helicopter.", start: 5.37 },
          ],
          translation: "Depois ela tira fotos dos policiais e do helicóptero deles.",
        },
        // Sentence 3
        {
          segments: [
            { text: "She takes pictures", start: 0 },
            { text: "of the poachers,", start: 2.01 },
            { text: "too.", start: 4.24 },
          ],
          translation: "Ela tira fotos dos caçadores furtivos também.",
        },
        // Sentence 4
        {
          segments: [
            { text: "A policeman comes", start: 0 },
            { text: "and looks at", start: 1.95 },
            { text: "the young oryx.", start: 3.6 },
          ],
          translation: "Um policial se aproxima e olha para o órix jovem.",
        },
        // Sentence 5
        {
          segments: [
            { text: "‘Not a bad", start: 0 },
            { text: "day,’ the policeman", start: 1.47 },
            { text: "says.", start: 3.42 },
          ],
          translation: "“Não foi um dia ruim”, diz o policial.",
        },
        // Sentence 6
        {
          segments: [
            { text: "‘No,’ Abdullah says.", start: 0 },
          ],
          translation: "“Não”, diz Abdullah.",
        },
        // Sentence 7
        {
          segments: [
            { text: "‘The mother oryx", start: 0 },
            { text: "is dead, but", start: 1.83 },
            { text: "this young oryx", start: 3.42 },
            { text: "is OK. And", start: 5.25 },
            { text: "you’ve got two", start: 6.72 },
            { text: "poachers.’", start: 8.43 },
          ],
          translation: "“A mãe órix está morta, mas este órix jovem está bem. E você pegou dois caçadores furtivos.”",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "What does Mandy photograph?",
          options: [
            { option: "She photographs only the young oryx." },
            { option: "She photographs the dead mother oryx." },
            {
              option:
                "She photographs the young oryx, Abdullah, the police, their helicopter and the poachers.",
              isCorrect: true,
            },
          ],
        },
        {
          question: "How many poachers do the police catch?",
          options: [
            { option: "The police catch one poacher." },
            { option: "The police catch two poachers.", isCorrect: true },
            { option: "The police catch three poachers." },
          ],
        },
      ],
    },
    {
      id: "page-15",
      title: "Page 15",
      // LISTEN
      localMedia: `local-media/images/skills/listening/audiobooks/starter/the-white-oryx/page-15.avif`,
      r2: `${imageBase}/page-15.avif`,
      imageAlt: "Abdullah holding the young oryx with Mandy and the policeman.",
      mediaPosition: "left",
      prose: `‘It’s a good day for me, too.’ Mandy smiles. ‘I’ve got some very interesting pictures for my book about the animals of the desert.’ ‘Perhaps you can write a new book,’ the policeman says. ‘A book about the oryx poachers and the famous ranger, Abdullah.’ ‘Why not?’ Mandy smiles again.`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-15", [
        // Sentence 1
        {
          segments: [
            { text: "‘It’s a good", start: 0 },
            { text: "day for me,", start: 1.53 },
            { text: "too.’", start: 3.46 },
          ],
          translation: "“Também é um bom dia para mim.”",
        },
        // Sentence 2
        {
          segments: [
            { text: "Mandy smiles.", start: 0 },
          ],
          translation: "Mandy sorri.",
        },
        // Sentence 3
        {
          segments: [
            { text: "‘I’ve got some", start: 0 },
            { text: "very interesting pictures", start: 1.65 },
            { text: "for my book", start: 4.08 },
            { text: "about the animals", start: 5.67 },
            { text: "of the desert.’", start: 7.62 },
          ],
          translation: "“Tenho fotos muito interessantes para o meu livro sobre os animais do deserto.”",
        },
        // Sentence 4
        {
          segments: [
            { text: "‘Perhaps you can", start: 0 },
            { text: "write a new", start: 1.83 },
            { text: "book,’ the policeman", start: 3.42 },
            { text: "says.", start: 5.43 },
          ],
          translation: "“Talvez você possa escrever um novo livro”, diz o policial.",
        },
        // Sentence 5
        {
          segments: [
            { text: "‘A book about", start: 0 },
            { text: "the oryx poachers", start: 1.65 },
            { text: "and the famous", start: 3.6 },
            { text: "ranger, Abdullah.’", start: 5.37 },
          ],
          translation: "“Um livro sobre os caçadores furtivos de órix e o famoso guarda-florestal, Abdullah.”",
        },
        // Sentence 6
        {
          segments: [
            { text: "‘Why not?’", start: 0 },
          ],
          translation: "“Por que não?”",
        },
        // Sentence 7
        {
          segments: [
            { text: "Mandy smiles again.", start: 0 },
          ],
          translation: "Mandy sorri de novo.",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "Why is it a good day for Mandy?",
          options: [
            {
              option: "She has interesting photographs for her book.",
              isCorrect: true,
            },
            { option: "She has caught the poachers herself." },
            { option: "She has a new car for the desert." },
          ],
        },
        {
          question: "What new book does the policeman suggest?",
          options: [
            { option: "A book about the police helicopter." },
            { option: "A book about the trees of the desert." },
            {
              option: "A book about the oryx poachers and Abdullah.",
              isCorrect: true,
            },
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
            alt: "Abdullah and Mandy in the desert looking toward trees.",
            summary: "Mandy takes photos of the white oryx in the desert.",
          },
          {
            img: `${imageBase}/page-2.avif`,
            alt: "Abdullah talking on the radio next to the car while Mandy watches.",
            summary:
              "The radio in the car calls about poachers in Wadi Bidbid.",
          },
          {
            img: `${imageBase}/page-3.avif`,
            alt: "The car driving fast across the desert.",
            summary:
              "Mandy and Abdullah drive quickly to Wadi Bidbid in the car.",
          },
          {
            img: `${imageBase}/page-4.avif`,
            alt: "The car in the desert with tracks and blood in the sand.",
            summary:
              "Abdullah says the poachers shoot the oryx and sell the heads.",
          },
          {
            img: `${imageBase}/page-5.avif`,
            alt: "Mandy and Abdullah looking at a dead oryx under a tree.",
            summary: "They find the tracks of a truck and blood in the sand.",
          },
          {
            img: `${imageBase}/page-6.avif`,
            alt: "Mandy looking out the car window while Abdullah speaks on the radio.",
            summary:
              "Under a tree they find a dead mother oryx without her baby.",
          },
          {
            img: `${imageBase}/page-7.avif`,
            alt: "Mandy on top of the car pointing left while Abdullah checks the road.",
            summary: "The police are coming in a helicopter to help them.",
          },
          {
            img: `${imageBase}/page-8.avif`,
            alt: "Mandy and Abdullah reacting to a bullet hole in the car window.",
            summary: "They come to a road and Mandy sees sand on the left.",
          },
          {
            img: `${imageBase}/page-9.avif`,
            alt: "The poachers' truck kicking up sand as Mandy and Abdullah take cover.",
            summary: "A man shoots at them and makes a hole in the car window.",
          },
          {
            img: `${imageBase}/page-10.avif`,
            alt: "A police helicopter hovering above the poachers' truck in the sand.",
            summary:
              "Abdullah stops the car in some trees and the truck comes back.",
          },
          {
            img: `${imageBase}/page-11.avif`,
            alt: "The young oryx in the truck while police arrest the poachers outside.",
            summary:
              "The car is stuck, but a helicopter comes and stops the poachers.",
          },
          {
            img: `${imageBase}/page-12.avif`,
            alt: "Abdullah checking the young oryx in the truck while Mandy takes photos.",
            summary:
              "The poachers put up their hands, and the young oryx is in the truck.",
          },
          {
            img: `${imageBase}/page-13.avif`,
            alt: "A policeman talking to Abdullah and Mandy by the young oryx.",
            summary: "The young oryx opens its eyes, so it is alive.",
          },
          {
            img: `${imageBase}/page-14.avif`,
            alt: "Abdullah holding the young oryx while talking with the policeman and Mandy.",
            summary: "Mandy takes photos, and the police catch two poachers.",
          },
          {
            img: `${imageBase}/page-15.avif`,
            alt: "Abdullah holding the young oryx with Mandy and the policeman.",
            summary:
              "Mandy has good photos for her book, and the policeman suggests a new book.",
          },
        ],
      },
    },
  ] satisfies AudiobookSection[],
};
