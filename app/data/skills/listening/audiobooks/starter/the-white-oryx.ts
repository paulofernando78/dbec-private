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
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-1", [
        // Sentence 1
        {
          segments: [
            { text: "‘There!" },
            { text: "Near" },
            { text: "the" },
            { text: "trees." },
            { text: "Can" },
            { text: "you" },
            { text: "see" },
            { text: "them?" },
            { text: "They’re" },
            { text: "the" },
            { text: "white" },
            { text: "oryx" },
            { text: "of" },
            { text: "Arabia,’" },
            { text: "Abdullah" },
            { text: "says" },
            { text: "very" },
            { text: "quietly." },
          ],
          translation: "“Ali! Perto das árvores. Você está vendo? São os órix brancos da Arábia”, diz Abdullah, bem baixinho.",
        },
        // Sentence 2
        {
          segments: [
            { text: "Mandy" },
            { text: "Brown" },
            { text: "takes" },
            { text: "some" },
            { text: "photos" },
            { text: "of" },
            { text: "the" },
            { text: "oryx." },
          ],
          translation: "Mandy Brown tira algumas fotos dos órix.",
        },
        // Sentence 3
        {
          segments: [
            { text: "She" },
            { text: "is" },
            { text: "writing" },
            { text: "a" },
            { text: "book" },
            { text: "about" },
            { text: "the" },
            { text: "animals" },
            { text: "of" },
            { text: "Arabia." },
          ],
          translation: "Ela está escrevendo um livro sobre os animais da Arábia.",
        },
        // Sentence 4
        {
          segments: [
            { text: "Today" },
            { text: "she" },
            { text: "is" },
            { text: "in" },
            { text: "the" },
            { text: "desert" },
            { text: "with" },
            { text: "Abdullah." },
          ],
          translation: "Hoje ela está no deserto com Abdullah.",
        },
        // Sentence 5
        {
          segments: [
            { text: "He" },
            { text: "is" },
            { text: "an" },
            { text: "oryx" },
            { text: "ranger." },
          ],
          translation: "Ele é um guarda-florestal de órix.",
        },
        // Sentence 6
        {
          segments: [
            { text: "‘They’re" },
            { text: "beautiful" },
            { text: "animals,’" },
            { text: "Mandy" },
            { text: "says." },
          ],
          translation: "“São animais lindos”, diz Mandy.",
        },
        // Sentence 7
        {
          segments: [
            { text: "‘But" },
            { text: "the" },
            { text: "desert" },
            { text: "is" },
            { text: "very" },
            { text: "big." },
            { text: "How" },
            { text: "do" },
            { text: "you" },
            { text: "find" },
            { text: "them?’" },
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
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-2", [
        // Sentence 1
        {
          segments: [
            { text: "‘We" },
            { text: "put" },
            { text: "little" },
            { text: "radios" },
            { text: "on" },
            { text: "the" },
            { text: "oryx,’" },
            { text: "Abdullah" },
            { text: "says." },
          ],
          translation: "“Colocamos pequenos rádios nos órix”, diz Abdullah.",
        },
        // Sentence 2
        {
          segments: [
            { text: "‘You" },
            { text: "can" },
            { text: "see" },
            { text: "one" },
            { text: "there," },
            { text: "on" },
            { text: "its" },
            { text: "neck." },
            { text: "With" },
            { text: "the" },
            { text: "radios" },
            { text: "we" },
            { text: "can" },
            { text: "usually" },
            { text: "find" },
            { text: "them.’" },
          ],
          translation: "“Dá para ver um ali, no pescoço. Com os rádios, normalmente conseguimos encontrá-los.”",
        },
        // Sentence 3
        {
          segments: [
            { text: "Suddenly" },
            { text: "there" },
            { text: "is" },
            { text: "a" },
            { text: "noise" },
            { text: "behind" },
            { text: "them." },
          ],
          translation: "De repente, há um barulho atrás deles.",
        },
        // Sentence 4
        {
          segments: [
            { text: "It" },
            { text: "is" },
            { text: "the" },
            { text: "big" },
            { text: "radio" },
            { text: "in" },
            { text: "the" },
            { text: "car." },
          ],
          translation: "É o rádio grande do carro.",
        },
        // Sentence 5
        {
          segments: [
            { text: "The" },
            { text: "oryx" },
            { text: "look" },
            { text: "up" },
            { text: "and" },
            { text: "run" },
            { text: "away" },
            { text: "quickly." },
          ],
          translation: "Os órix levantam a cabeça e fogem depressa.",
        },
        // Sentence 6
        {
          segments: [
            { text: "‘Abdullah!’" },
            { text: "the" },
            { text: "radio" },
            { text: "says." },
          ],
          translation: "“Abdullah!”, diz o rádio.",
        },
        // Sentence 7
        {
          segments: [
            { text: "‘Can" },
            { text: "you" },
            { text: "hear" },
            { text: "me?" },
            { text: "There’s" },
            { text: "a" },
            { text: "problem" },
            { text: "in" },
            { text: "Wadi" },
            { text: "Bidbid." },
            { text: "Perhaps" },
            { text: "poachers.’" },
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
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-3", [
        // Sentence 1
        {
          segments: [
            { text: "‘I’m" },
            { text: "very" },
            { text: "near" },
            { text: "there,’" },
            { text: "Abdullah" },
            { text: "says." },
          ],
          translation: "“Estou bem perto daí”, diz Abdullah.",
        },
        // Sentence 2
        {
          segments: [
            { text: "‘I" },
            { text: "can" },
            { text: "go" },
            { text: "there," },
            { text: "but" },
            { text: "I’ve" },
            { text: "got" },
            { text: "the" },
            { text: "Australian" },
            { text: "woman" },
            { text: "with" },
            { text: "me.’" },
          ],
          translation: "“Posso ir até lá, mas estou com a australiana.”",
        },
        // Sentence 3
        {
          segments: [
            { text: "‘That’s" },
            { text: "OK,’" },
            { text: "Mandy" },
            { text: "says." },
          ],
          translation: "“Tudo bem”, diz Mandy.",
        },
        // Sentence 4
        {
          segments: [
            { text: "‘I" },
            { text: "can" },
            { text: "come" },
            { text: "with" },
            { text: "you." },
            { text: "Perhaps" },
            { text: "I" },
            { text: "can" },
            { text: "help" },
            { text: "you.’" },
          ],
          translation: "“Posso ir com você. Talvez eu possa ajudar.”",
        },
        // Sentence 5
        {
          segments: [
            { text: "‘OK,’" },
            { text: "Abdullah" },
            { text: "says." },
          ],
          translation: "“Certo”, diz Abdullah.",
        },
        // Sentence 6
        {
          segments: [
            { text: "‘Let’s" },
            { text: "go.’" },
          ],
          translation: "“Vamos.”",
        },
        // Sentence 7
        {
          segments: [
            { text: "Mandy" },
            { text: "gets" },
            { text: "into" },
            { text: "the" },
            { text: "car" },
            { text: "and" },
            { text: "they" },
            { text: "drive" },
            { text: "away" },
            { text: "quickly" },
            { text: "across" },
            { text: "the" },
            { text: "desert." },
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
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-4", [
        // Sentence 1
        {
          segments: [
            { text: "The" },
            { text: "sand" },
            { text: "makes" },
            { text: "a" },
            { text: "long" },
            { text: "yellow" },
            { text: "cloud" },
            { text: "behind" },
            { text: "the" },
            { text: "car." },
          ],
          translation: "A areia forma uma longa nuvem amarela atrás do carro.",
        },
        // Sentence 2
        {
          segments: [
            { text: "‘Poachers?’" },
            { text: "Mandy" },
            { text: "asks." },
          ],
          translation: "“Caçadores furtivos?”, pergunta Mandy.",
        },
        // Sentence 3
        {
          segments: [
            { text: "‘What" },
            { text: "do" },
            { text: "they" },
            { text: "do?’" },
          ],
          translation: "“O que eles fazem?”",
        },
        // Sentence 4
        {
          segments: [
            { text: "‘They’re" },
            { text: "a" },
            { text: "big" },
            { text: "problem,’" },
            { text: "Abdullah" },
            { text: "says." },
          ],
          translation: "“Eles são um grande problema”, diz Abdullah.",
        },
        // Sentence 5
        {
          segments: [
            { text: "‘Usually" },
            { text: "they" },
            { text: "shoot" },
            { text: "the" },
            { text: "oryx." },
            { text: "They" },
            { text: "sell" },
            { text: "the" },
            { text: "heads." },
            { text: "And" },
            { text: "sometimes" },
            { text: "they" },
            { text: "catch" },
            { text: "the" },
            { text: "young" },
            { text: "oryx" },
            { text: "and" },
            { text: "sell" },
            { text: "them.’" },
          ],
          translation: "“Normalmente eles atiram nos órix. Vendem as cabeças. E, às vezes, capturam os filhotes de órix e os vendem.”",
        },
        // Sentence 6
        {
          segments: [
            { text: "‘There’s" },
            { text: "Wadi" },
            { text: "Bidbid" },
            { text: "in" },
            { text: "front" },
            { text: "of" },
            { text: "us,’" },
            { text: "Abdullah" },
            { text: "says." },
          ],
          translation: "“Ali na frente está o Wadi Bidbid”, diz Abdullah.",
        },
        // Sentence 7
        {
          segments: [
            { text: "‘I" },
            { text: "can’t" },
            { text: "see" },
            { text: "any" },
            { text: "oryx." },
            { text: "Let’s" },
            { text: "look" },
            { text: "for" },
            { text: "tracks" },
            { text: "in" },
            { text: "the" },
            { text: "sand.’" },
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
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-5", [
        // Sentence 1
        {
          segments: [
            { text: "They" },
            { text: "open" },
            { text: "the" },
            { text: "windows" },
            { text: "and" },
            { text: "drive" },
            { text: "slowly." },
          ],
          translation: "Eles abrem as janelas e dirigem devagar.",
        },
        // Sentence 2
        {
          segments: [
            { text: "‘Look!" },
            { text: "There!’" },
            { text: "Mandy" },
            { text: "says." },
          ],
          translation: "“Olha! Ali!”, diz Mandy.",
        },
        // Sentence 3
        {
          segments: [
            { text: "‘I" },
            { text: "can" },
            { text: "see" },
            { text: "tracks.’" },
          ],
          translation: "“Estou vendo pegadas.”",
        },
        // Sentence 4
        {
          segments: [
            { text: "‘You’re" },
            { text: "right,’" },
            { text: "Abdullah" },
            { text: "says." },
          ],
          translation: "“Você tem razão”, diz Abdullah.",
        },
        // Sentence 5
        {
          segments: [
            { text: "‘There" },
            { text: "are" },
            { text: "the" },
            { text: "tracks" },
            { text: "of" },
            { text: "a" },
            { text: "truck," },
            { text: "and" },
            { text: "some" },
            { text: "oryx." },
            { text: "And" },
            { text: "look!" },
            { text: "There’s" },
            { text: "some" },
            { text: "blood" },
            { text: "in" },
            { text: "the" },
            { text: "sand" },
            { text: "here" },
            { text: "-" },
            { text: "and" },
            { text: "there." },
            { text: "This" },
            { text: "is" },
            { text: "the" },
            { text: "work" },
            { text: "of" },
            { text: "poachers.’" },
          ],
          translation: "“Ali estão as marcas de um caminhão e de alguns órix. E olha! Tem sangue na areia aqui — e ali. Isso é obra de caçadores furtivos.”",
        },
        // Sentence 6
        {
          segments: [
            { text: "They" },
            { text: "follow" },
            { text: "the" },
            { text: "tracks" },
            { text: "of" },
            { text: "the" },
            { text: "truck" },
            { text: "slowly" },
            { text: "across" },
            { text: "the" },
            { text: "sand." },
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
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-6", [
        // Sentence 1
        {
          segments: [
            { text: "Under" },
            { text: "the" },
            { text: "tree" },
            { text: "they" },
            { text: "find" },
            { text: "an" },
            { text: "oryx" },
            { text: "with" },
            { text: "a" },
            { text: "big" },
            { text: "hole" },
            { text: "in" },
            { text: "its" },
            { text: "neck." },
          ],
          translation: "Debaixo da árvore, eles encontram um órix com um buraco enorme no pescoço.",
        },
        // Sentence 2
        {
          segments: [
            { text: "It" },
            { text: "is" },
            { text: "dead." },
          ],
          translation: "Está morto.",
        },
        // Sentence 3
        {
          segments: [
            { text: "‘We’ve" },
            { text: "got" },
            { text: "a" },
            { text: "problem,’" },
            { text: "Abdullah" },
            { text: "says." },
          ],
          translation: "“Temos um problema”, diz Abdullah.",
        },
        // Sentence 4
        {
          segments: [
            { text: "‘Look!" },
            { text: "I" },
            { text: "can" },
            { text: "see" },
            { text: "the" },
            { text: "tracks" },
            { text: "of" },
            { text: "a" },
            { text: "young" },
            { text: "oryx" },
            { text: "here." },
            { text: "This" },
            { text: "dead" },
            { text: "oryx" },
            { text: "is" },
            { text: "its" },
            { text: "mother." },
            { text: "But" },
            { text: "the" },
            { text: "baby" },
            { text: "oryx" },
            { text: "isn’t" },
            { text: "here.’" },
          ],
          translation: "“Olha! Estou vendo aqui as pegadas de um órix jovem. Este órix morto é a mãe dele. Mas o filhote não está aqui.”",
        },
        // Sentence 5
        {
          segments: [
            { text: "‘Can" },
            { text: "we" },
            { text: "follow" },
            { text: "the" },
            { text: "tracks" },
            { text: "of" },
            { text: "their" },
            { text: "truck" },
            { text: "in" },
            { text: "the" },
            { text: "sand?’" },
            { text: "Mandy" },
            { text: "asks." },
          ],
          translation: "“Dá para seguir as marcas do caminhão deles na areia?”, pergunta Mandy.",
        },
        // Sentence 6
        {
          segments: [
            { text: "‘Can" },
            { text: "we" },
            { text: "catch" },
            { text: "them?’" },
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
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-7", [
        // Sentence 1
        {
          segments: [
            { text: "They" },
            { text: "drive" },
            { text: "quickly" },
            { text: "across" },
            { text: "the" },
            { text: "desert" },
            { text: "again." },
          ],
          translation: "Eles atravessam o deserto depressa de novo.",
        },
        // Sentence 2
        {
          segments: [
            { text: "Mandy" },
            { text: "is" },
            { text: "watching" },
            { text: "the" },
            { text: "tracks." },
          ],
          translation: "Mandy está observando as marcas.",
        },
        // Sentence 3
        {
          segments: [
            { text: "Abdullah" },
            { text: "is" },
            { text: "talking" },
            { text: "on" },
            { text: "the" },
            { text: "radio." },
          ],
          translation: "Abdullah está falando no rádio.",
        },
        // Sentence 4
        {
          segments: [
            { text: "‘One" },
            { text: "mother" },
            { text: "oryx" },
            { text: "is" },
            { text: "dead,’" },
            { text: "he" },
            { text: "says." },
          ],
          translation: "“Uma fêmea de órix morreu”, ele diz.",
        },
        // Sentence 5
        {
          segments: [
            { text: "‘But" },
            { text: "the" },
            { text: "poachers" },
            { text: "have" },
            { text: "got" },
            { text: "her" },
            { text: "baby." },
            { text: "We’re" },
            { text: "following" },
            { text: "them.’" },
          ],
          translation: "“Mas os caçadores furtivos pegaram o filhote dela. Estamos seguindo eles.”",
        },
        // Sentence 6
        {
          segments: [
            { text: "Abdullah" },
            { text: "listens" },
            { text: "to" },
            { text: "the" },
            { text: "radio" },
            { text: "and" },
            { text: "smiles." },
          ],
          translation: "Abdullah escuta o rádio e sorri.",
        },
        // Sentence 7
        {
          segments: [
            { text: "‘That’s" },
            { text: "good,’" },
            { text: "he" },
            { text: "says" },
            { text: "to" },
            { text: "Mandy." },
          ],
          translation: "“Ótimo”, ele diz a Mandy.",
        },
        // Sentence 8
        {
          segments: [
            { text: "‘The" },
            { text: "police" },
            { text: "have" },
            { text: "a" },
            { text: "helicopter" },
            { text: "near" },
            { text: "here." },
            { text: "They’re" },
            { text: "coming," },
            { text: "too.’" },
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
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-8", [
        // Sentence 1
        {
          segments: [
            { text: "Suddenly" },
            { text: "they" },
            { text: "come" },
            { text: "to" },
            { text: "a" },
            { text: "road" },
            { text: "in" },
            { text: "the" },
            { text: "desert." },
          ],
          translation: "De repente, eles chegam a uma estrada no deserto.",
        },
        // Sentence 2
        {
          segments: [
            { text: "Now" },
            { text: "they" },
            { text: "can’t" },
            { text: "see" },
            { text: "the" },
            { text: "tracks" },
            { text: "of" },
            { text: "the" },
            { text: "truck." },
          ],
          translation: "Agora eles não conseguem ver as marcas do caminhão.",
        },
        // Sentence 3
        {
          segments: [
            { text: "‘Left" },
            { text: "or" },
            { text: "right?’" },
            { text: "Abdullah" },
            { text: "says." },
          ],
          translation: "“Esquerda ou direita?”, diz Abdullah.",
        },
        // Sentence 4
        {
          segments: [
            { text: "‘What" },
            { text: "do" },
            { text: "you" },
            { text: "think?’" },
          ],
          translation: "“O que você acha?”",
        },
        // Sentence 5
        {
          segments: [
            { text: "Mandy" },
            { text: "climbs" },
            { text: "quickly" },
            { text: "on" },
            { text: "the" },
            { text: "car." },
          ],
          translation: "Mandy sobe rapidamente no carro.",
        },
        // Sentence 6
        {
          segments: [
            { text: "‘Go" },
            { text: "to" },
            { text: "the" },
            { text: "left,’" },
            { text: "she" },
            { text: "says." },
          ],
          translation: "“Vai para a esquerda”, ela diz.",
        },
        // Sentence 7
        {
          segments: [
            { text: "‘I" },
            { text: "can" },
            { text: "see" },
            { text: "a" },
            { text: "small" },
            { text: "cloud" },
            { text: "of" },
            { text: "sand" },
            { text: "on" },
            { text: "the" },
            { text: "left." },
            { text: "It’s" },
            { text: "the" },
            { text: "poachers!’" },
          ],
          translation: "“Estou vendo uma pequena nuvem de areia à esquerda. São os caçadores furtivos!”",
        },
        // Sentence 8
        {
          segments: [
            { text: "She" },
            { text: "climbs" },
            { text: "down" },
            { text: "and" },
            { text: "they" },
            { text: "follow" },
            { text: "the" },
            { text: "road" },
            { text: "to" },
            { text: "the" },
            { text: "left." },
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
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-9", [
        // Sentence 1
        {
          segments: [
            { text: "Now" },
            { text: "they" },
            { text: "can" },
            { text: "see" },
            { text: "the" },
            { text: "cloud" },
            { text: "of" },
            { text: "sand" },
            { text: "behind" },
            { text: "the" },
            { text: "poachers." },
          ],
          translation: "Agora eles conseguem ver a nuvem de areia atrás dos caçadores furtivos.",
        },
        // Sentence 2
        {
          segments: [
            { text: "‘We’re" },
            { text: "very" },
            { text: "near" },
            { text: "them" },
            { text: "now,’" },
            { text: "Mandy" },
            { text: "says." },
          ],
          translation: "“Agora estamos bem perto deles”, diz Mandy.",
        },
        // Sentence 3
        {
          segments: [
            { text: "‘Look!" },
            { text: "They’re" },
            { text: "not" },
            { text: "moving." },
            { text: "We" },
            { text: "can" },
            { text: "catch" },
            { text: "them." },
            { text: "Oh" },
            { text: "no!" },
            { text: "There’s" },
            { text: "a" },
            { text: "man" },
            { text: "with" },
            { text: "a" },
            { text: "gun" },
            { text: "near" },
            { text: "the" },
            { text: "truck.’" },
          ],
          translation: "“Olha! Eles não estão se mexendo. Conseguimos pegá-los. Ah, não! Tem um homem com uma arma perto do caminhão.”",
        },
        // Sentence 4
        {
          segments: [
            { text: "Suddenly" },
            { text: "there" },
            { text: "is" },
            { text: "a" },
            { text: "loud" },
            { text: "noise" },
            { text: "in" },
            { text: "the" },
            { text: "car." },
          ],
          translation: "De repente, há um barulho alto no carro.",
        },
        // Sentence 5
        {
          segments: [
            { text: "‘Get" },
            { text: "down!’" },
            { text: "Abdullah" },
            { text: "says" },
            { text: "quickly." },
          ],
          translation: "“Abaixe-se!”, diz Abdullah, depressa.",
        },
        // Sentence 6
        {
          segments: [
            { text: "‘They’re" },
            { text: "shooting" },
            { text: "at" },
            { text: "us." },
            { text: "Look" },
            { text: "at" },
            { text: "the" },
            { text: "hole" },
            { text: "in" },
            { text: "the" },
            { text: "window.’" },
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
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-10", [
        // Sentence 1
        {
          segments: [
            { text: "Abdullah" },
            { text: "drives" },
            { text: "into" },
            { text: "some" },
            { text: "small" },
            { text: "trees" },
            { text: "and" },
            { text: "stops" },
            { text: "the" },
            { text: "car." },
          ],
          translation: "Abdullah entra com o carro entre umas árvores pequenas e para.",
        },
        // Sentence 2
        {
          segments: [
            { text: "He" },
            { text: "gets" },
            { text: "his" },
            { text: "gun" },
            { text: "and" },
            { text: "talks" },
            { text: "on" },
            { text: "the" },
            { text: "radio" },
            { text: "again." },
          ],
          translation: "Ele pega a arma e fala de novo no rádio.",
        },
        // Sentence 3
        {
          segments: [
            { text: "Mandy" },
            { text: "goes" },
            { text: "into" },
            { text: "the" },
            { text: "trees" },
            { text: "and" },
            { text: "looks" },
            { text: "at" },
            { text: "the" },
            { text: "road." },
          ],
          translation: "Mandy entra entre as árvores e olha para a estrada.",
        },
        // Sentence 4
        {
          segments: [
            { text: "‘The" },
            { text: "poachers" },
            { text: "are" },
            { text: "moving" },
            { text: "again!’" },
            { text: "she" },
            { text: "says." },
          ],
          translation: "“Os caçadores furtivos estão se mexendo de novo!”, ela diz.",
        },
        // Sentence 5
        {
          segments: [
            { text: "‘They’re" },
            { text: "in" },
            { text: "the" },
            { text: "truck." },
            { text: "And" },
            { text: "the" },
            { text: "man" },
            { text: "with" },
            { text: "the" },
            { text: "gun" },
            { text: "is" },
            { text: "on" },
            { text: "the" },
            { text: "back.’" },
          ],
          translation: "“Eles estão no caminhão. E o homem com a arma está na traseira.”",
        },
        // Sentence 6
        {
          segments: [
            { text: "‘Are" },
            { text: "they" },
            { text: "driving" },
            { text: "away?’" },
            { text: "Abdullah" },
            { text: "asks." },
          ],
          translation: "“Eles estão indo embora?”, pergunta Abdullah.",
        },
        // Sentence 7
        {
          segments: [
            { text: "‘No!’" },
            { text: "Mandy" },
            { text: "says." },
          ],
          translation: "“Não!”, diz Mandy.",
        },
        // Sentence 8
        {
          segments: [
            { text: "‘Help!" },
            { text: "They’re" },
            { text: "coming" },
            { text: "back" },
            { text: "here!’" },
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
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-11", [
        // Sentence 1
        {
          segments: [
            { text: "Abdullah" },
            { text: "starts" },
            { text: "the" },
            { text: "car" },
            { text: "again." },
          ],
          translation: "Abdullah liga o carro de novo.",
        },
        // Sentence 2
        {
          segments: [
            { text: "But" },
            { text: "it" },
            { text: "is" },
            { text: "in" },
            { text: "the" },
            { text: "sand" },
            { text: "now" },
            { text: "and" },
            { text: "it" },
            { text: "doesn’t" },
            { text: "move." },
          ],
          translation: "Mas agora ele está na areia e não sai do lugar.",
        },
        // Sentence 3
        {
          segments: [
            { text: "He" },
            { text: "goes" },
            { text: "in" },
            { text: "front" },
            { text: "of" },
            { text: "the" },
            { text: "car" },
            { text: "with" },
            { text: "his" },
            { text: "gun." },
          ],
          translation: "Ele vai para a frente do carro com a arma.",
        },
        // Sentence 4
        {
          segments: [
            { text: "Mandy" },
            { text: "goes" },
            { text: "behind" },
            { text: "the" },
            { text: "car." },
          ],
          translation: "Mandy vai para trás do carro.",
        },
        // Sentence 5
        {
          segments: [
            { text: "Suddenly" },
            { text: "there" },
            { text: "is" },
            { text: "a" },
            { text: "very" },
            { text: "loud" },
            { text: "noise" },
            { text: "and" },
            { text: "they" },
            { text: "see" },
            { text: "a" },
            { text: "helicopter" },
            { text: "in" },
            { text: "front" },
            { text: "of" },
            { text: "them." },
          ],
          translation: "De repente, há um barulho muito alto e eles veem um helicóptero na frente deles.",
        },
        // Sentence 6
        {
          segments: [
            { text: "It" },
            { text: "makes" },
            { text: "a" },
            { text: "big" },
            { text: "cloud" },
            { text: "of" },
            { text: "sand" },
            { text: "and" },
            { text: "the" },
            { text: "poachers" },
            { text: "can’t" },
            { text: "see" },
            { text: "the" },
            { text: "road." },
          ],
          translation: "Ele levanta uma grande nuvem de areia e os caçadores furtivos não conseguem ver a estrada.",
        },
        // Sentence 7
        {
          segments: [
            { text: "The" },
            { text: "truck" },
            { text: "stops" },
            { text: "in" },
            { text: "the" },
            { text: "sand" },
            { text: "and" },
            { text: "two" },
            { text: "men" },
            { text: "run" },
            { text: "from" },
            { text: "it" },
            { text: "into" },
            { text: "the" },
            { text: "desert." },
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
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-12", [
        // Sentence 1
        {
          segments: [
            { text: "The" },
            { text: "police" },
            { text: "helicopter" },
            { text: "comes" },
            { text: "down" },
            { text: "near" },
            { text: "the" },
            { text: "poachers." },
          ],
          translation: "O helicóptero da polícia desce perto dos caçadores furtivos.",
        },
        // Sentence 2
        {
          segments: [
            { text: "The" },
            { text: "poachers" },
            { text: "quickly" },
            { text: "put" },
            { text: "their" },
            { text: "guns" },
            { text: "on" },
            { text: "the" },
            { text: "sand" },
            { text: "and" },
            { text: "put" },
            { text: "up" },
            { text: "their" },
            { text: "hands." },
          ],
          translation: "Os caçadores furtivos logo largam as armas na areia e levantam as mãos.",
        },
        // Sentence 3
        {
          segments: [
            { text: "Abdullah" },
            { text: "and" },
            { text: "Mandy" },
            { text: "run" },
            { text: "to" },
            { text: "the" },
            { text: "truck." },
          ],
          translation: "Abdullah e Mandy correm até o caminhão.",
        },
        // Sentence 4
        {
          segments: [
            { text: "The" },
            { text: "young" },
            { text: "oryx" },
            { text: "is" },
            { text: "in" },
            { text: "the" },
            { text: "back" },
            { text: "of" },
            { text: "the" },
            { text: "truck." },
          ],
          translation: "O órix jovem está na traseira do caminhão.",
        },
        // Sentence 5
        {
          segments: [
            { text: "There" },
            { text: "is" },
            { text: "no" },
            { text: "blood," },
            { text: "but" },
            { text: "it" },
            { text: "isn’t" },
            { text: "moving." },
          ],
          translation: "Não tem sangue, mas ele não se mexe.",
        },
        // Sentence 6
        {
          segments: [
            { text: "‘Is" },
            { text: "it" },
            { text: "dead?’" },
            { text: "Mandy" },
            { text: "asks" },
            { text: "quietly." },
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
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-13", [
        // Sentence 1
        {
          segments: [
            { text: "Abdullah" },
            { text: "takes" },
            { text: "its" },
            { text: "head" },
            { text: "in" },
            { text: "his" },
            { text: "hands." },
          ],
          translation: "Abdullah segura a cabeça dele com as mãos.",
        },
        // Sentence 2
        {
          segments: [
            { text: "The" },
            { text: "little" },
            { text: "oryx" },
            { text: "opens" },
            { text: "its" },
            { text: "eyes" },
            { text: "and" },
            { text: "moves" },
            { text: "its" },
            { text: "legs." },
          ],
          translation: "O pequeno órix abre os olhos e mexe as pernas.",
        },
        // Sentence 3
        {
          segments: [
            { text: "‘No," },
            { text: "it’s" },
            { text: "OK.’" },
          ],
          translation: "“Não, ele está bem.”",
        },
        // Sentence 4
        {
          segments: [
            { text: "Abdullah" },
            { text: "smiles." },
          ],
          translation: "Abdullah sorri.",
        },
        // Sentence 5
        {
          segments: [
            { text: "‘But" },
            { text: "its" },
            { text: "mother" },
            { text: "is" },
            { text: "dead,’" },
            { text: "Mandy" },
            { text: "says." },
          ],
          translation: "“Mas a mãe dele morreu”, diz Mandy.",
        },
        // Sentence 6
        {
          segments: [
            { text: "‘Can" },
            { text: "it" },
            { text: "live?’" },
          ],
          translation: "“Ele pode viver?”",
        },
        // Sentence 7
        {
          segments: [
            { text: "‘Yes,’" },
            { text: "Abdullah" },
            { text: "says." },
          ],
          translation: "“Sim”, diz Abdullah.",
        },
        // Sentence 8
        {
          segments: [
            { text: "‘It’s" },
            { text: "young," },
            { text: "but" },
            { text: "it" },
            { text: "isn’t" },
            { text: "a" },
            { text: "baby." },
            { text: "We" },
            { text: "can" },
            { text: "find" },
            { text: "it" },
            { text: "a" },
            { text: "new" },
            { text: "mother." },
            { text: "No" },
            { text: "problem.’" },
          ],
          translation: "“Ele é jovem, mas não é um bebê. Podemos encontrar uma nova mãe para ele. Sem problema.”",
        },
        // Sentence 9
        {
          segments: [
            { text: "‘Wait,’" },
            { text: "Mandy" },
            { text: "says" },
            { text: "suddenly." },
          ],
          translation: "“Espera”, diz Mandy de repente.",
        },
        // Sentence 10
        {
          segments: [
            { text: "‘I" },
            { text: "want" },
            { text: "some" },
            { text: "photos.’" },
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
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-14", [
        // Sentence 1
        {
          segments: [
            { text: "Mandy" },
            { text: "takes" },
            { text: "photos" },
            { text: "of" },
            { text: "Abdullah" },
            { text: "and" },
            { text: "the" },
            { text: "young" },
            { text: "oryx." },
          ],
          translation: "Mandy tira fotos de Abdullah e do órix jovem.",
        },
        // Sentence 2
        {
          segments: [
            { text: "Then" },
            { text: "she" },
            { text: "takes" },
            { text: "photos" },
            { text: "of" },
            { text: "the" },
            { text: "police" },
            { text: "and" },
            { text: "their" },
            { text: "helicopter." },
          ],
          translation: "Depois ela tira fotos dos policiais e do helicóptero deles.",
        },
        // Sentence 3
        {
          segments: [
            { text: "She" },
            { text: "takes" },
            { text: "pictures" },
            { text: "of" },
            { text: "the" },
            { text: "poachers," },
            { text: "too." },
          ],
          translation: "Ela tira fotos dos caçadores furtivos também.",
        },
        // Sentence 4
        {
          segments: [
            { text: "A" },
            { text: "policeman" },
            { text: "comes" },
            { text: "and" },
            { text: "looks" },
            { text: "at" },
            { text: "the" },
            { text: "young" },
            { text: "oryx." },
          ],
          translation: "Um policial se aproxima e olha para o órix jovem.",
        },
        // Sentence 5
        {
          segments: [
            { text: "‘Not" },
            { text: "a" },
            { text: "bad" },
            { text: "day,’" },
            { text: "the" },
            { text: "policeman" },
            { text: "says." },
          ],
          translation: "“Não foi um dia ruim”, diz o policial.",
        },
        // Sentence 6
        {
          segments: [
            { text: "‘No,’" },
            { text: "Abdullah" },
            { text: "says." },
          ],
          translation: "“Não”, diz Abdullah.",
        },
        // Sentence 7
        {
          segments: [
            { text: "‘The" },
            { text: "mother" },
            { text: "oryx" },
            { text: "is" },
            { text: "dead," },
            { text: "but" },
            { text: "this" },
            { text: "young" },
            { text: "oryx" },
            { text: "is" },
            { text: "OK." },
            { text: "And" },
            { text: "you’ve" },
            { text: "got" },
            { text: "two" },
            { text: "poachers.’" },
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
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-15", [
        // Sentence 1
        {
          segments: [
            { text: "‘It’s" },
            { text: "a" },
            { text: "good" },
            { text: "day" },
            { text: "for" },
            { text: "me," },
            { text: "too.’" },
          ],
          translation: "“Também é um bom dia para mim.”",
        },
        // Sentence 2
        {
          segments: [
            { text: "Mandy" },
            { text: "smiles." },
          ],
          translation: "Mandy sorri.",
        },
        // Sentence 3
        {
          segments: [
            { text: "‘I’ve" },
            { text: "got" },
            { text: "some" },
            { text: "very" },
            { text: "interesting" },
            { text: "pictures" },
            { text: "for" },
            { text: "my" },
            { text: "book" },
            { text: "about" },
            { text: "the" },
            { text: "animals" },
            { text: "of" },
            { text: "the" },
            { text: "desert.’" },
          ],
          translation: "“Tenho fotos muito interessantes para o meu livro sobre os animais do deserto.”",
        },
        // Sentence 4
        {
          segments: [
            { text: "‘Perhaps" },
            { text: "you" },
            { text: "can" },
            { text: "write" },
            { text: "a" },
            { text: "new" },
            { text: "book,’" },
            { text: "the" },
            { text: "policeman" },
            { text: "says." },
          ],
          translation: "“Talvez você possa escrever um novo livro”, diz o policial.",
        },
        // Sentence 5
        {
          segments: [
            { text: "‘A" },
            { text: "book" },
            { text: "about" },
            { text: "the" },
            { text: "oryx" },
            { text: "poachers" },
            { text: "and" },
            { text: "the" },
            { text: "famous" },
            { text: "ranger," },
            { text: "Abdullah.’" },
          ],
          translation: "“Um livro sobre os caçadores furtivos de órix e o famoso guarda-florestal, Abdullah.”",
        },
        // Sentence 6
        {
          segments: [
            { text: "‘Why" },
            { text: "not?’" },
          ],
          translation: "“Por que não?”",
        },
        // Sentence 7
        {
          segments: [
            { text: "Mandy" },
            { text: "smiles" },
            { text: "again." },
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
