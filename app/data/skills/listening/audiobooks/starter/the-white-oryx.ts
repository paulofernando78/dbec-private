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
            { word: "‘There!" },
            { word: "Near" },
            { word: "the" },
            { word: "trees." },
            { word: "Can" },
            { word: "you" },
            { word: "see" },
            { word: "them?" },
            { word: "They’re" },
            { word: "the" },
            { word: "white" },
            { word: "oryx" },
            { word: "of" },
            { word: "Arabia,’" },
            { word: "Abdullah" },
            { word: "says" },
            { word: "very" },
            { word: "quietly." },
          ],
          translation: "“Ali! Perto das árvores. Você está vendo? São os órix brancos da Arábia”, diz Abdullah, bem baixinho.",
        },
        // Sentence 2
        {
          segments: [
            { word: "Mandy" },
            { word: "Brown" },
            { word: "takes" },
            { word: "some" },
            { word: "photos" },
            { word: "of" },
            { word: "the" },
            { word: "oryx." },
          ],
          translation: "Mandy Brown tira algumas fotos dos órix.",
        },
        // Sentence 3
        {
          segments: [
            { word: "She" },
            { word: "is" },
            { word: "writing" },
            { word: "a" },
            { word: "book" },
            { word: "about" },
            { word: "the" },
            { word: "animals" },
            { word: "of" },
            { word: "Arabia." },
          ],
          translation: "Ela está escrevendo um livro sobre os animais da Arábia.",
        },
        // Sentence 4
        {
          segments: [
            { word: "Today" },
            { word: "she" },
            { word: "is" },
            { word: "in" },
            { word: "the" },
            { word: "desert" },
            { word: "with" },
            { word: "Abdullah." },
          ],
          translation: "Hoje ela está no deserto com Abdullah.",
        },
        // Sentence 5
        {
          segments: [
            { word: "He" },
            { word: "is" },
            { word: "an" },
            { word: "oryx" },
            { word: "ranger." },
          ],
          translation: "Ele é um guarda-florestal de órix.",
        },
        // Sentence 6
        {
          segments: [
            { word: "‘They’re" },
            { word: "beautiful" },
            { word: "animals,’" },
            { word: "Mandy" },
            { word: "says." },
          ],
          translation: "“São animais lindos”, diz Mandy.",
        },
        // Sentence 7
        {
          segments: [
            { word: "‘But" },
            { word: "the" },
            { word: "desert" },
            { word: "is" },
            { word: "very" },
            { word: "big." },
            { word: "How" },
            { word: "do" },
            { word: "you" },
            { word: "find" },
            { word: "them?’" },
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
            { word: "‘We" },
            { word: "put" },
            { word: "little" },
            { word: "radios" },
            { word: "on" },
            { word: "the" },
            { word: "oryx,’" },
            { word: "Abdullah" },
            { word: "says." },
          ],
          translation: "“Colocamos pequenos rádios nos órix”, diz Abdullah.",
        },
        // Sentence 2
        {
          segments: [
            { word: "‘You" },
            { word: "can" },
            { word: "see" },
            { word: "one" },
            { word: "there," },
            { word: "on" },
            { word: "its" },
            { word: "neck." },
            { word: "With" },
            { word: "the" },
            { word: "radios" },
            { word: "we" },
            { word: "can" },
            { word: "usually" },
            { word: "find" },
            { word: "them.’" },
          ],
          translation: "“Dá para ver um ali, no pescoço. Com os rádios, normalmente conseguimos encontrá-los.”",
        },
        // Sentence 3
        {
          segments: [
            { word: "Suddenly" },
            { word: "there" },
            { word: "is" },
            { word: "a" },
            { word: "noise" },
            { word: "behind" },
            { word: "them." },
          ],
          translation: "De repente, há um barulho atrás deles.",
        },
        // Sentence 4
        {
          segments: [
            { word: "It" },
            { word: "is" },
            { word: "the" },
            { word: "big" },
            { word: "radio" },
            { word: "in" },
            { word: "the" },
            { word: "car." },
          ],
          translation: "É o rádio grande do carro.",
        },
        // Sentence 5
        {
          segments: [
            { word: "The" },
            { word: "oryx" },
            { word: "look" },
            { word: "up" },
            { word: "and" },
            { word: "run" },
            { word: "away" },
            { word: "quickly." },
          ],
          translation: "Os órix levantam a cabeça e fogem depressa.",
        },
        // Sentence 6
        {
          segments: [
            { word: "‘Abdullah!’" },
            { word: "the" },
            { word: "radio" },
            { word: "says." },
          ],
          translation: "“Abdullah!”, diz o rádio.",
        },
        // Sentence 7
        {
          segments: [
            { word: "‘Can" },
            { word: "you" },
            { word: "hear" },
            { word: "me?" },
            { word: "There’s" },
            { word: "a" },
            { word: "problem" },
            { word: "in" },
            { word: "Wadi" },
            { word: "Bidbid." },
            { word: "Perhaps" },
            { word: "poachers.’" },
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
            { word: "‘I’m" },
            { word: "very" },
            { word: "near" },
            { word: "there,’" },
            { word: "Abdullah" },
            { word: "says." },
          ],
          translation: "“Estou bem perto daí”, diz Abdullah.",
        },
        // Sentence 2
        {
          segments: [
            { word: "‘I" },
            { word: "can" },
            { word: "go" },
            { word: "there," },
            { word: "but" },
            { word: "I’ve" },
            { word: "got" },
            { word: "the" },
            { word: "Australian" },
            { word: "woman" },
            { word: "with" },
            { word: "me.’" },
          ],
          translation: "“Posso ir até lá, mas estou com a australiana.”",
        },
        // Sentence 3
        {
          segments: [
            { word: "‘That’s" },
            { word: "OK,’" },
            { word: "Mandy" },
            { word: "says." },
          ],
          translation: "“Tudo bem”, diz Mandy.",
        },
        // Sentence 4
        {
          segments: [
            { word: "‘I" },
            { word: "can" },
            { word: "come" },
            { word: "with" },
            { word: "you." },
            { word: "Perhaps" },
            { word: "I" },
            { word: "can" },
            { word: "help" },
            { word: "you.’" },
          ],
          translation: "“Posso ir com você. Talvez eu possa ajudar.”",
        },
        // Sentence 5
        {
          segments: [
            { word: "‘OK,’" },
            { word: "Abdullah" },
            { word: "says." },
          ],
          translation: "“Certo”, diz Abdullah.",
        },
        // Sentence 6
        {
          segments: [
            { word: "‘Let’s" },
            { word: "go.’" },
          ],
          translation: "“Vamos.”",
        },
        // Sentence 7
        {
          segments: [
            { word: "Mandy" },
            { word: "gets" },
            { word: "into" },
            { word: "the" },
            { word: "car" },
            { word: "and" },
            { word: "they" },
            { word: "drive" },
            { word: "away" },
            { word: "quickly" },
            { word: "across" },
            { word: "the" },
            { word: "desert." },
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
            { word: "The" },
            { word: "sand" },
            { word: "makes" },
            { word: "a" },
            { word: "long" },
            { word: "yellow" },
            { word: "cloud" },
            { word: "behind" },
            { word: "the" },
            { word: "car." },
          ],
          translation: "A areia forma uma longa nuvem amarela atrás do carro.",
        },
        // Sentence 2
        {
          segments: [
            { word: "‘Poachers?’" },
            { word: "Mandy" },
            { word: "asks." },
          ],
          translation: "“Caçadores furtivos?”, pergunta Mandy.",
        },
        // Sentence 3
        {
          segments: [
            { word: "‘What" },
            { word: "do" },
            { word: "they" },
            { word: "do?’" },
          ],
          translation: "“O que eles fazem?”",
        },
        // Sentence 4
        {
          segments: [
            { word: "‘They’re" },
            { word: "a" },
            { word: "big" },
            { word: "problem,’" },
            { word: "Abdullah" },
            { word: "says." },
          ],
          translation: "“Eles são um grande problema”, diz Abdullah.",
        },
        // Sentence 5
        {
          segments: [
            { word: "‘Usually" },
            { word: "they" },
            { word: "shoot" },
            { word: "the" },
            { word: "oryx." },
            { word: "They" },
            { word: "sell" },
            { word: "the" },
            { word: "heads." },
            { word: "And" },
            { word: "sometimes" },
            { word: "they" },
            { word: "catch" },
            { word: "the" },
            { word: "young" },
            { word: "oryx" },
            { word: "and" },
            { word: "sell" },
            { word: "them.’" },
          ],
          translation: "“Normalmente eles atiram nos órix. Vendem as cabeças. E, às vezes, capturam os filhotes de órix e os vendem.”",
        },
        // Sentence 6
        {
          segments: [
            { word: "‘There’s" },
            { word: "Wadi" },
            { word: "Bidbid" },
            { word: "in" },
            { word: "front" },
            { word: "of" },
            { word: "us,’" },
            { word: "Abdullah" },
            { word: "says." },
          ],
          translation: "“Ali na frente está o Wadi Bidbid”, diz Abdullah.",
        },
        // Sentence 7
        {
          segments: [
            { word: "‘I" },
            { word: "can’t" },
            { word: "see" },
            { word: "any" },
            { word: "oryx." },
            { word: "Let’s" },
            { word: "look" },
            { word: "for" },
            { word: "tracks" },
            { word: "in" },
            { word: "the" },
            { word: "sand.’" },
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
            { word: "They" },
            { word: "open" },
            { word: "the" },
            { word: "windows" },
            { word: "and" },
            { word: "drive" },
            { word: "slowly." },
          ],
          translation: "Eles abrem as janelas e dirigem devagar.",
        },
        // Sentence 2
        {
          segments: [
            { word: "‘Look!" },
            { word: "There!’" },
            { word: "Mandy" },
            { word: "says." },
          ],
          translation: "“Olha! Ali!”, diz Mandy.",
        },
        // Sentence 3
        {
          segments: [
            { word: "‘I" },
            { word: "can" },
            { word: "see" },
            { word: "tracks.’" },
          ],
          translation: "“Estou vendo pegadas.”",
        },
        // Sentence 4
        {
          segments: [
            { word: "‘You’re" },
            { word: "right,’" },
            { word: "Abdullah" },
            { word: "says." },
          ],
          translation: "“Você tem razão”, diz Abdullah.",
        },
        // Sentence 5
        {
          segments: [
            { word: "‘There" },
            { word: "are" },
            { word: "the" },
            { word: "tracks" },
            { word: "of" },
            { word: "a" },
            { word: "truck," },
            { word: "and" },
            { word: "some" },
            { word: "oryx." },
            { word: "And" },
            { word: "look!" },
            { word: "There’s" },
            { word: "some" },
            { word: "blood" },
            { word: "in" },
            { word: "the" },
            { word: "sand" },
            { word: "here" },
            { word: "-" },
            { word: "and" },
            { word: "there." },
            { word: "This" },
            { word: "is" },
            { word: "the" },
            { word: "work" },
            { word: "of" },
            { word: "poachers.’" },
          ],
          translation: "“Ali estão as marcas de um caminhão e de alguns órix. E olha! Tem sangue na areia aqui — e ali. Isso é obra de caçadores furtivos.”",
        },
        // Sentence 6
        {
          segments: [
            { word: "They" },
            { word: "follow" },
            { word: "the" },
            { word: "tracks" },
            { word: "of" },
            { word: "the" },
            { word: "truck" },
            { word: "slowly" },
            { word: "across" },
            { word: "the" },
            { word: "sand." },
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
            { word: "Under" },
            { word: "the" },
            { word: "tree" },
            { word: "they" },
            { word: "find" },
            { word: "an" },
            { word: "oryx" },
            { word: "with" },
            { word: "a" },
            { word: "big" },
            { word: "hole" },
            { word: "in" },
            { word: "its" },
            { word: "neck." },
          ],
          translation: "Debaixo da árvore, eles encontram um órix com um buraco enorme no pescoço.",
        },
        // Sentence 2
        {
          segments: [
            { word: "It" },
            { word: "is" },
            { word: "dead." },
          ],
          translation: "Está morto.",
        },
        // Sentence 3
        {
          segments: [
            { word: "‘We’ve" },
            { word: "got" },
            { word: "a" },
            { word: "problem,’" },
            { word: "Abdullah" },
            { word: "says." },
          ],
          translation: "“Temos um problema”, diz Abdullah.",
        },
        // Sentence 4
        {
          segments: [
            { word: "‘Look!" },
            { word: "I" },
            { word: "can" },
            { word: "see" },
            { word: "the" },
            { word: "tracks" },
            { word: "of" },
            { word: "a" },
            { word: "young" },
            { word: "oryx" },
            { word: "here." },
            { word: "This" },
            { word: "dead" },
            { word: "oryx" },
            { word: "is" },
            { word: "its" },
            { word: "mother." },
            { word: "But" },
            { word: "the" },
            { word: "baby" },
            { word: "oryx" },
            { word: "isn’t" },
            { word: "here.’" },
          ],
          translation: "“Olha! Estou vendo aqui as pegadas de um órix jovem. Este órix morto é a mãe dele. Mas o filhote não está aqui.”",
        },
        // Sentence 5
        {
          segments: [
            { word: "‘Can" },
            { word: "we" },
            { word: "follow" },
            { word: "the" },
            { word: "tracks" },
            { word: "of" },
            { word: "their" },
            { word: "truck" },
            { word: "in" },
            { word: "the" },
            { word: "sand?’" },
            { word: "Mandy" },
            { word: "asks." },
          ],
          translation: "“Dá para seguir as marcas do caminhão deles na areia?”, pergunta Mandy.",
        },
        // Sentence 6
        {
          segments: [
            { word: "‘Can" },
            { word: "we" },
            { word: "catch" },
            { word: "them?’" },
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
            { word: "They" },
            { word: "drive" },
            { word: "quickly" },
            { word: "across" },
            { word: "the" },
            { word: "desert" },
            { word: "again." },
          ],
          translation: "Eles atravessam o deserto depressa de novo.",
        },
        // Sentence 2
        {
          segments: [
            { word: "Mandy" },
            { word: "is" },
            { word: "watching" },
            { word: "the" },
            { word: "tracks." },
          ],
          translation: "Mandy está observando as marcas.",
        },
        // Sentence 3
        {
          segments: [
            { word: "Abdullah" },
            { word: "is" },
            { word: "talking" },
            { word: "on" },
            { word: "the" },
            { word: "radio." },
          ],
          translation: "Abdullah está falando no rádio.",
        },
        // Sentence 4
        {
          segments: [
            { word: "‘One" },
            { word: "mother" },
            { word: "oryx" },
            { word: "is" },
            { word: "dead,’" },
            { word: "he" },
            { word: "says." },
          ],
          translation: "“Uma fêmea de órix morreu”, ele diz.",
        },
        // Sentence 5
        {
          segments: [
            { word: "‘But" },
            { word: "the" },
            { word: "poachers" },
            { word: "have" },
            { word: "got" },
            { word: "her" },
            { word: "baby." },
            { word: "We’re" },
            { word: "following" },
            { word: "them.’" },
          ],
          translation: "“Mas os caçadores furtivos pegaram o filhote dela. Estamos seguindo eles.”",
        },
        // Sentence 6
        {
          segments: [
            { word: "Abdullah" },
            { word: "listens" },
            { word: "to" },
            { word: "the" },
            { word: "radio" },
            { word: "and" },
            { word: "smiles." },
          ],
          translation: "Abdullah escuta o rádio e sorri.",
        },
        // Sentence 7
        {
          segments: [
            { word: "‘That’s" },
            { word: "good,’" },
            { word: "he" },
            { word: "says" },
            { word: "to" },
            { word: "Mandy." },
          ],
          translation: "“Ótimo”, ele diz a Mandy.",
        },
        // Sentence 8
        {
          segments: [
            { word: "‘The" },
            { word: "police" },
            { word: "have" },
            { word: "a" },
            { word: "helicopter" },
            { word: "near" },
            { word: "here." },
            { word: "They’re" },
            { word: "coming," },
            { word: "too.’" },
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
            { word: "Suddenly" },
            { word: "they" },
            { word: "come" },
            { word: "to" },
            { word: "a" },
            { word: "road" },
            { word: "in" },
            { word: "the" },
            { word: "desert." },
          ],
          translation: "De repente, eles chegam a uma estrada no deserto.",
        },
        // Sentence 2
        {
          segments: [
            { word: "Now" },
            { word: "they" },
            { word: "can’t" },
            { word: "see" },
            { word: "the" },
            { word: "tracks" },
            { word: "of" },
            { word: "the" },
            { word: "truck." },
          ],
          translation: "Agora eles não conseguem ver as marcas do caminhão.",
        },
        // Sentence 3
        {
          segments: [
            { word: "‘Left" },
            { word: "or" },
            { word: "right?’" },
            { word: "Abdullah" },
            { word: "says." },
          ],
          translation: "“Esquerda ou direita?”, diz Abdullah.",
        },
        // Sentence 4
        {
          segments: [
            { word: "‘What" },
            { word: "do" },
            { word: "you" },
            { word: "think?’" },
          ],
          translation: "“O que você acha?”",
        },
        // Sentence 5
        {
          segments: [
            { word: "Mandy" },
            { word: "climbs" },
            { word: "quickly" },
            { word: "on" },
            { word: "the" },
            { word: "car." },
          ],
          translation: "Mandy sobe rapidamente no carro.",
        },
        // Sentence 6
        {
          segments: [
            { word: "‘Go" },
            { word: "to" },
            { word: "the" },
            { word: "left,’" },
            { word: "she" },
            { word: "says." },
          ],
          translation: "“Vai para a esquerda”, ela diz.",
        },
        // Sentence 7
        {
          segments: [
            { word: "‘I" },
            { word: "can" },
            { word: "see" },
            { word: "a" },
            { word: "small" },
            { word: "cloud" },
            { word: "of" },
            { word: "sand" },
            { word: "on" },
            { word: "the" },
            { word: "left." },
            { word: "It’s" },
            { word: "the" },
            { word: "poachers!’" },
          ],
          translation: "“Estou vendo uma pequena nuvem de areia à esquerda. São os caçadores furtivos!”",
        },
        // Sentence 8
        {
          segments: [
            { word: "She" },
            { word: "climbs" },
            { word: "down" },
            { word: "and" },
            { word: "they" },
            { word: "follow" },
            { word: "the" },
            { word: "road" },
            { word: "to" },
            { word: "the" },
            { word: "left." },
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
            { word: "Now" },
            { word: "they" },
            { word: "can" },
            { word: "see" },
            { word: "the" },
            { word: "cloud" },
            { word: "of" },
            { word: "sand" },
            { word: "behind" },
            { word: "the" },
            { word: "poachers." },
          ],
          translation: "Agora eles conseguem ver a nuvem de areia atrás dos caçadores furtivos.",
        },
        // Sentence 2
        {
          segments: [
            { word: "‘We’re" },
            { word: "very" },
            { word: "near" },
            { word: "them" },
            { word: "now,’" },
            { word: "Mandy" },
            { word: "says." },
          ],
          translation: "“Agora estamos bem perto deles”, diz Mandy.",
        },
        // Sentence 3
        {
          segments: [
            { word: "‘Look!" },
            { word: "They’re" },
            { word: "not" },
            { word: "moving." },
            { word: "We" },
            { word: "can" },
            { word: "catch" },
            { word: "them." },
            { word: "Oh" },
            { word: "no!" },
            { word: "There’s" },
            { word: "a" },
            { word: "man" },
            { word: "with" },
            { word: "a" },
            { word: "gun" },
            { word: "near" },
            { word: "the" },
            { word: "truck.’" },
          ],
          translation: "“Olha! Eles não estão se mexendo. Conseguimos pegá-los. Ah, não! Tem um homem com uma arma perto do caminhão.”",
        },
        // Sentence 4
        {
          segments: [
            { word: "Suddenly" },
            { word: "there" },
            { word: "is" },
            { word: "a" },
            { word: "loud" },
            { word: "noise" },
            { word: "in" },
            { word: "the" },
            { word: "car." },
          ],
          translation: "De repente, há um barulho alto no carro.",
        },
        // Sentence 5
        {
          segments: [
            { word: "‘Get" },
            { word: "down!’" },
            { word: "Abdullah" },
            { word: "says" },
            { word: "quickly." },
          ],
          translation: "“Abaixe-se!”, diz Abdullah, depressa.",
        },
        // Sentence 6
        {
          segments: [
            { word: "‘They’re" },
            { word: "shooting" },
            { word: "at" },
            { word: "us." },
            { word: "Look" },
            { word: "at" },
            { word: "the" },
            { word: "hole" },
            { word: "in" },
            { word: "the" },
            { word: "window.’" },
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
            { word: "Abdullah" },
            { word: "drives" },
            { word: "into" },
            { word: "some" },
            { word: "small" },
            { word: "trees" },
            { word: "and" },
            { word: "stops" },
            { word: "the" },
            { word: "car." },
          ],
          translation: "Abdullah entra com o carro entre umas árvores pequenas e para.",
        },
        // Sentence 2
        {
          segments: [
            { word: "He" },
            { word: "gets" },
            { word: "his" },
            { word: "gun" },
            { word: "and" },
            { word: "talks" },
            { word: "on" },
            { word: "the" },
            { word: "radio" },
            { word: "again." },
          ],
          translation: "Ele pega a arma e fala de novo no rádio.",
        },
        // Sentence 3
        {
          segments: [
            { word: "Mandy" },
            { word: "goes" },
            { word: "into" },
            { word: "the" },
            { word: "trees" },
            { word: "and" },
            { word: "looks" },
            { word: "at" },
            { word: "the" },
            { word: "road." },
          ],
          translation: "Mandy entra entre as árvores e olha para a estrada.",
        },
        // Sentence 4
        {
          segments: [
            { word: "‘The" },
            { word: "poachers" },
            { word: "are" },
            { word: "moving" },
            { word: "again!’" },
            { word: "she" },
            { word: "says." },
          ],
          translation: "“Os caçadores furtivos estão se mexendo de novo!”, ela diz.",
        },
        // Sentence 5
        {
          segments: [
            { word: "‘They’re" },
            { word: "in" },
            { word: "the" },
            { word: "truck." },
            { word: "And" },
            { word: "the" },
            { word: "man" },
            { word: "with" },
            { word: "the" },
            { word: "gun" },
            { word: "is" },
            { word: "on" },
            { word: "the" },
            { word: "back.’" },
          ],
          translation: "“Eles estão no caminhão. E o homem com a arma está na traseira.”",
        },
        // Sentence 6
        {
          segments: [
            { word: "‘Are" },
            { word: "they" },
            { word: "driving" },
            { word: "away?’" },
            { word: "Abdullah" },
            { word: "asks." },
          ],
          translation: "“Eles estão indo embora?”, pergunta Abdullah.",
        },
        // Sentence 7
        {
          segments: [
            { word: "‘No!’" },
            { word: "Mandy" },
            { word: "says." },
          ],
          translation: "“Não!”, diz Mandy.",
        },
        // Sentence 8
        {
          segments: [
            { word: "‘Help!" },
            { word: "They’re" },
            { word: "coming" },
            { word: "back" },
            { word: "here!’" },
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
            { word: "Abdullah" },
            { word: "starts" },
            { word: "the" },
            { word: "car" },
            { word: "again." },
          ],
          translation: "Abdullah liga o carro de novo.",
        },
        // Sentence 2
        {
          segments: [
            { word: "But" },
            { word: "it" },
            { word: "is" },
            { word: "in" },
            { word: "the" },
            { word: "sand" },
            { word: "now" },
            { word: "and" },
            { word: "it" },
            { word: "doesn’t" },
            { word: "move." },
          ],
          translation: "Mas agora ele está na areia e não sai do lugar.",
        },
        // Sentence 3
        {
          segments: [
            { word: "He" },
            { word: "goes" },
            { word: "in" },
            { word: "front" },
            { word: "of" },
            { word: "the" },
            { word: "car" },
            { word: "with" },
            { word: "his" },
            { word: "gun." },
          ],
          translation: "Ele vai para a frente do carro com a arma.",
        },
        // Sentence 4
        {
          segments: [
            { word: "Mandy" },
            { word: "goes" },
            { word: "behind" },
            { word: "the" },
            { word: "car." },
          ],
          translation: "Mandy vai para trás do carro.",
        },
        // Sentence 5
        {
          segments: [
            { word: "Suddenly" },
            { word: "there" },
            { word: "is" },
            { word: "a" },
            { word: "very" },
            { word: "loud" },
            { word: "noise" },
            { word: "and" },
            { word: "they" },
            { word: "see" },
            { word: "a" },
            { word: "helicopter" },
            { word: "in" },
            { word: "front" },
            { word: "of" },
            { word: "them." },
          ],
          translation: "De repente, há um barulho muito alto e eles veem um helicóptero na frente deles.",
        },
        // Sentence 6
        {
          segments: [
            { word: "It" },
            { word: "makes" },
            { word: "a" },
            { word: "big" },
            { word: "cloud" },
            { word: "of" },
            { word: "sand" },
            { word: "and" },
            { word: "the" },
            { word: "poachers" },
            { word: "can’t" },
            { word: "see" },
            { word: "the" },
            { word: "road." },
          ],
          translation: "Ele levanta uma grande nuvem de areia e os caçadores furtivos não conseguem ver a estrada.",
        },
        // Sentence 7
        {
          segments: [
            { word: "The" },
            { word: "truck" },
            { word: "stops" },
            { word: "in" },
            { word: "the" },
            { word: "sand" },
            { word: "and" },
            { word: "two" },
            { word: "men" },
            { word: "run" },
            { word: "from" },
            { word: "it" },
            { word: "into" },
            { word: "the" },
            { word: "desert." },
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
            { word: "The" },
            { word: "police" },
            { word: "helicopter" },
            { word: "comes" },
            { word: "down" },
            { word: "near" },
            { word: "the" },
            { word: "poachers." },
          ],
          translation: "O helicóptero da polícia desce perto dos caçadores furtivos.",
        },
        // Sentence 2
        {
          segments: [
            { word: "The" },
            { word: "poachers" },
            { word: "quickly" },
            { word: "put" },
            { word: "their" },
            { word: "guns" },
            { word: "on" },
            { word: "the" },
            { word: "sand" },
            { word: "and" },
            { word: "put" },
            { word: "up" },
            { word: "their" },
            { word: "hands." },
          ],
          translation: "Os caçadores furtivos logo largam as armas na areia e levantam as mãos.",
        },
        // Sentence 3
        {
          segments: [
            { word: "Abdullah" },
            { word: "and" },
            { word: "Mandy" },
            { word: "run" },
            { word: "to" },
            { word: "the" },
            { word: "truck." },
          ],
          translation: "Abdullah e Mandy correm até o caminhão.",
        },
        // Sentence 4
        {
          segments: [
            { word: "The" },
            { word: "young" },
            { word: "oryx" },
            { word: "is" },
            { word: "in" },
            { word: "the" },
            { word: "back" },
            { word: "of" },
            { word: "the" },
            { word: "truck." },
          ],
          translation: "O órix jovem está na traseira do caminhão.",
        },
        // Sentence 5
        {
          segments: [
            { word: "There" },
            { word: "is" },
            { word: "no" },
            { word: "blood," },
            { word: "but" },
            { word: "it" },
            { word: "isn’t" },
            { word: "moving." },
          ],
          translation: "Não tem sangue, mas ele não se mexe.",
        },
        // Sentence 6
        {
          segments: [
            { word: "‘Is" },
            { word: "it" },
            { word: "dead?’" },
            { word: "Mandy" },
            { word: "asks" },
            { word: "quietly." },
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
            { word: "Abdullah" },
            { word: "takes" },
            { word: "its" },
            { word: "head" },
            { word: "in" },
            { word: "his" },
            { word: "hands." },
          ],
          translation: "Abdullah segura a cabeça dele com as mãos.",
        },
        // Sentence 2
        {
          segments: [
            { word: "The" },
            { word: "little" },
            { word: "oryx" },
            { word: "opens" },
            { word: "its" },
            { word: "eyes" },
            { word: "and" },
            { word: "moves" },
            { word: "its" },
            { word: "legs." },
          ],
          translation: "O pequeno órix abre os olhos e mexe as pernas.",
        },
        // Sentence 3
        {
          segments: [
            { word: "‘No," },
            { word: "it’s" },
            { word: "OK.’" },
          ],
          translation: "“Não, ele está bem.”",
        },
        // Sentence 4
        {
          segments: [
            { word: "Abdullah" },
            { word: "smiles." },
          ],
          translation: "Abdullah sorri.",
        },
        // Sentence 5
        {
          segments: [
            { word: "‘But" },
            { word: "its" },
            { word: "mother" },
            { word: "is" },
            { word: "dead,’" },
            { word: "Mandy" },
            { word: "says." },
          ],
          translation: "“Mas a mãe dele morreu”, diz Mandy.",
        },
        // Sentence 6
        {
          segments: [
            { word: "‘Can" },
            { word: "it" },
            { word: "live?’" },
          ],
          translation: "“Ele pode viver?”",
        },
        // Sentence 7
        {
          segments: [
            { word: "‘Yes,’" },
            { word: "Abdullah" },
            { word: "says." },
          ],
          translation: "“Sim”, diz Abdullah.",
        },
        // Sentence 8
        {
          segments: [
            { word: "‘It’s" },
            { word: "young," },
            { word: "but" },
            { word: "it" },
            { word: "isn’t" },
            { word: "a" },
            { word: "baby." },
            { word: "We" },
            { word: "can" },
            { word: "find" },
            { word: "it" },
            { word: "a" },
            { word: "new" },
            { word: "mother." },
            { word: "No" },
            { word: "problem.’" },
          ],
          translation: "“Ele é jovem, mas não é um bebê. Podemos encontrar uma nova mãe para ele. Sem problema.”",
        },
        // Sentence 9
        {
          segments: [
            { word: "‘Wait,’" },
            { word: "Mandy" },
            { word: "says" },
            { word: "suddenly." },
          ],
          translation: "“Espera”, diz Mandy de repente.",
        },
        // Sentence 10
        {
          segments: [
            { word: "‘I" },
            { word: "want" },
            { word: "some" },
            { word: "photos.’" },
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
            { word: "Mandy" },
            { word: "takes" },
            { word: "photos" },
            { word: "of" },
            { word: "Abdullah" },
            { word: "and" },
            { word: "the" },
            { word: "young" },
            { word: "oryx." },
          ],
          translation: "Mandy tira fotos de Abdullah e do órix jovem.",
        },
        // Sentence 2
        {
          segments: [
            { word: "Then" },
            { word: "she" },
            { word: "takes" },
            { word: "photos" },
            { word: "of" },
            { word: "the" },
            { word: "police" },
            { word: "and" },
            { word: "their" },
            { word: "helicopter." },
          ],
          translation: "Depois ela tira fotos dos policiais e do helicóptero deles.",
        },
        // Sentence 3
        {
          segments: [
            { word: "She" },
            { word: "takes" },
            { word: "pictures" },
            { word: "of" },
            { word: "the" },
            { word: "poachers," },
            { word: "too." },
          ],
          translation: "Ela tira fotos dos caçadores furtivos também.",
        },
        // Sentence 4
        {
          segments: [
            { word: "A" },
            { word: "policeman" },
            { word: "comes" },
            { word: "and" },
            { word: "looks" },
            { word: "at" },
            { word: "the" },
            { word: "young" },
            { word: "oryx." },
          ],
          translation: "Um policial se aproxima e olha para o órix jovem.",
        },
        // Sentence 5
        {
          segments: [
            { word: "‘Not" },
            { word: "a" },
            { word: "bad" },
            { word: "day,’" },
            { word: "the" },
            { word: "policeman" },
            { word: "says." },
          ],
          translation: "“Não foi um dia ruim”, diz o policial.",
        },
        // Sentence 6
        {
          segments: [
            { word: "‘No,’" },
            { word: "Abdullah" },
            { word: "says." },
          ],
          translation: "“Não”, diz Abdullah.",
        },
        // Sentence 7
        {
          segments: [
            { word: "‘The" },
            { word: "mother" },
            { word: "oryx" },
            { word: "is" },
            { word: "dead," },
            { word: "but" },
            { word: "this" },
            { word: "young" },
            { word: "oryx" },
            { word: "is" },
            { word: "OK." },
            { word: "And" },
            { word: "you’ve" },
            { word: "got" },
            { word: "two" },
            { word: "poachers.’" },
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
            { word: "‘It’s" },
            { word: "a" },
            { word: "good" },
            { word: "day" },
            { word: "for" },
            { word: "me," },
            { word: "too.’" },
          ],
          translation: "“Também é um bom dia para mim.”",
        },
        // Sentence 2
        {
          segments: [
            { word: "Mandy" },
            { word: "smiles." },
          ],
          translation: "Mandy sorri.",
        },
        // Sentence 3
        {
          segments: [
            { word: "‘I’ve" },
            { word: "got" },
            { word: "some" },
            { word: "very" },
            { word: "interesting" },
            { word: "pictures" },
            { word: "for" },
            { word: "my" },
            { word: "book" },
            { word: "about" },
            { word: "the" },
            { word: "animals" },
            { word: "of" },
            { word: "the" },
            { word: "desert.’" },
          ],
          translation: "“Tenho fotos muito interessantes para o meu livro sobre os animais do deserto.”",
        },
        // Sentence 4
        {
          segments: [
            { word: "‘Perhaps" },
            { word: "you" },
            { word: "can" },
            { word: "write" },
            { word: "a" },
            { word: "new" },
            { word: "book,’" },
            { word: "the" },
            { word: "policeman" },
            { word: "says." },
          ],
          translation: "“Talvez você possa escrever um novo livro”, diz o policial.",
        },
        // Sentence 5
        {
          segments: [
            { word: "‘A" },
            { word: "book" },
            { word: "about" },
            { word: "the" },
            { word: "oryx" },
            { word: "poachers" },
            { word: "and" },
            { word: "the" },
            { word: "famous" },
            { word: "ranger," },
            { word: "Abdullah.’" },
          ],
          translation: "“Um livro sobre os caçadores furtivos de órix e o famoso guarda-florestal, Abdullah.”",
        },
        // Sentence 6
        {
          segments: [
            { word: "‘Why" },
            { word: "not?’" },
          ],
          translation: "“Por que não?”",
        },
        // Sentence 7
        {
          segments: [
            { word: "Mandy" },
            { word: "smiles" },
            { word: "again." },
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
