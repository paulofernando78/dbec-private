import { createSentenceTracks } from "../sentence-tracks";
import type { AudiobookSection } from "./a-new-zealand-adventure";

const imageBase =
  "/media/images/skills/listening/audiobooks/starter/the-troy-stone";
const localBase =
  "local-media/images/skills/listening/audiobooks/starter/the-troy-stone";

const audioBase =
  "/media/audio/skills/listening/audiobooks/starter/the-troy-stone";
const sentenceTracks = createSentenceTracks(audioBase);

export const theTroyStone = {
  slug: "the-troy-stone",
  title: "The Troy Stone",
  audio: "",
  sections: [
    {
      id: "summary",
      title: "Summary",
      // LISTEN
      localMedia: `${localBase}/cover.avif`,
      r2: `${imageBase}/cover.avif`,
      imageAlt: "Cover of The Troy Stone.",
      mediaPosition: "left",
      prose: "Mark Jackson is on holiday in Turkey. He visits the old city of Troy and finds a yellow stone. 'I know this stone,' he thinks. 'It comes from ... from ...' Suddenly Mark goes back in time. He can see a beautiful city, soldiers and a big wooden horse.",
    },
    {
      id: "page-1",
      title: "Page 1",
      // LISTEN
      localMedia: `${localBase}/page-1.avif`,
      r2: `${imageBase}/page-1.avif`,
      imageAlt: "The Jackson family getting on a bus in Istanbul.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-1", [
        // Sentence 1
        {
          segments: [
            { text: "The" },
            { text: "Jackson" },
            { text: "family" },
            { text: "are" },
            { text: "on" },
            { text: "holiday" },
            { text: "in" },
            { text: "Turkey." },
          ],
          translation: "A família Jackson está de férias na Turquia.",
        },
        // Sentence 2
        {
          segments: [
            { text: "They" },
            { text: "are" },
            { text: "staying" },
            { text: "at" },
            { text: "a" },
            { text: "big" },
            { text: "hotel" },
            { text: "in" },
            { text: "Istanbul." },
          ],
          translation: "Estão hospedados em um grande hotel em Istambul.",
        },
        // Sentence 3
        {
          segments: [
            { text: "Mark" },
            { text: "(13)," },
            { text: "his" },
            { text: "sister" },
            { text: "Fay" },
            { text: "(12)" },
            { text: "and" },
            { text: "their" },
            { text: "parents" },
            { text: "like" },
            { text: "Turkey." },
          ],
          translation: "Mark (13 anos), sua irmã Fay (12 anos) e os pais deles gostam da Turquia.",
        },
        // Sentence 4
        {
          segments: [
            { text: "It" },
            { text: "is" },
            { text: "beautiful," },
            { text: "the" },
            { text: "weather" },
            { text: "is" },
            { text: "hot" },
            { text: "and" },
            { text: "the" },
            { text: "food" },
            { text: "is" },
            { text: "good." },
          ],
          translation: "O lugar é lindo, o tempo está quente e a comida é boa.",
        },
        // Sentence 5
        {
          segments: [
            { text: "There" },
            { text: "is" },
            { text: "a" },
            { text: "lot" },
            { text: "to" },
            { text: "see," },
            { text: "too." },
          ],
          translation: "Também há muita coisa para ver.",
        },
        // Sentence 6
        {
          segments: [
            { text: "Today" },
            { text: "they" },
            { text: "are" },
            { text: "visiting" },
            { text: "the" },
            { text: "city" },
            { text: "of" },
            { text: "Troy." },
          ],
          translation: "Hoje eles estão visitando a cidade de Troia.",
        },
        // Sentence 7
        {
          segments: [
            { text: "It" },
            { text: "is" },
            { text: "9" },
            { text: "o’clock" },
            { text: "in" },
            { text: "the" },
            { text: "morning." },
          ],
          translation: "São 9 horas da manhã.",
        },
        // Sentence 8
        {
          segments: [
            { text: "They" },
            { text: "are" },
            { text: "getting" },
            { text: "on" },
            { text: "a" },
            { text: "bus" },
            { text: "in" },
            { text: "front" },
            { text: "of" },
            { text: "their" },
            { text: "hotel." },
          ],
          translation: "Eles estão embarcando em um ônibus em frente ao hotel.",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "Where is the Jackson family on holiday?",
          options: [
            { option: "They are on holiday in Greece." },
            { option: "They are on holiday in Turkey.", isCorrect: true },
            { option: "They are on holiday in Italy." },
          ],
        },
        {
          question: "What time are they getting on the bus?",
          options: [
            { option: "They are getting on the bus at 8 o’clock." },
            { option: "They are getting on the bus at 10 o’clock." },
            {
              option:
                "They are getting on the bus at 9 o’clock in the morning.",
              isCorrect: true,
            },
          ],
        },
      ],
    },
    {
      id: "page-2",
      title: "Page 2",
      // LISTEN
      localMedia: `${localBase}/page-2.avif`,
      r2: `${imageBase}/page-2.avif`,
      imageAlt: "Mark sitting under a tree at Troy.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-2", [
        // Sentence 1
        {
          segments: [
            { text: "There" },
            { text: "are" },
            { text: "forty" },
            { text: "people" },
            { text: "on" },
            { text: "the" },
            { text: "bus." },
          ],
          translation: "Há quarenta pessoas no ônibus.",
        },
        // Sentence 2
        {
          segments: [
            { text: "They" },
            { text: "come" },
            { text: "from" },
            { text: "Britain," },
            { text: "America," },
            { text: "France," },
            { text: "Italy" },
            { text: "and" },
            { text: "Holland." },
          ],
          translation: "Eles vêm da Grã-Bretanha, dos Estados Unidos, da França, da Itália e da Holanda.",
        },
        // Sentence 3
        {
          segments: [
            { text: "At" },
            { text: "Troy" },
            { text: "they" },
            { text: "all" },
            { text: "have" },
            { text: "lunch." },
          ],
          translation: "Em Troia, todos almoçam.",
        },
        // Sentence 4
        {
          segments: [
            { text: "Then" },
            { text: "they" },
            { text: "start" },
            { text: "to" },
            { text: "look" },
            { text: "at" },
            { text: "the" },
            { text: "old" },
            { text: "city." },
          ],
          translation: "Depois, começam a conhecer a cidade antiga.",
        },
        // Sentence 5
        {
          segments: [
            { text: "It" },
            { text: "is" },
            { text: "a" },
            { text: "very" },
            { text: "hot" },
            { text: "day." },
          ],
          translation: "Está um dia muito quente.",
        },
        // Sentence 6
        {
          segments: [
            { text: "After" },
            { text: "an" },
            { text: "hour," },
            { text: "Mark" },
            { text: "sits" },
            { text: "under" },
            { text: "a" },
            { text: "tree." },
          ],
          translation: "Depois de uma hora, Mark se senta debaixo de uma árvore.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“I’m" },
            { text: "going" },
            { text: "to" },
            { text: "stop" },
            { text: "here" },
            { text: "for" },
            { text: "a" },
            { text: "moment,”" },
            { text: "he" },
            { text: "tells" },
            { text: "Fay." },
          ],
          translation: "“Vou ficar aqui um instante”, diz ele a Fay.",
        },
        // Sentence 8
        {
          segments: [
            { text: "“OK,”" },
            { text: "she" },
            { text: "answers." },
          ],
          translation: "“Está bem”, responde ela.",
        },
        // Sentence 9
        {
          segments: [
            { text: "Then" },
            { text: "Mark" },
            { text: "sees" },
            { text: "something" },
            { text: "on" },
            { text: "the" },
            { text: "ground." },
          ],
          translation: "Então, Mark vê algo no chão.",
        },
        // Sentence 10
        {
          segments: [
            { text: "“What’s" },
            { text: "that?”" },
            { text: "he" },
            { text: "thinks." },
          ],
          translation: "“O que é aquilo?”, pensa ele.",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "Where does Mark sit?",
          options: [
            { option: "He sits under a tree.", isCorrect: true },
            { option: "He sits on the bus." },
            { option: "He sits near the hotel." },
          ],
        },
        {
          question: "What does he see on the ground?",
          options: [
            { option: "He sees a coin on the ground." },
            { option: "He sees a stone on the ground.", isCorrect: true },
            { option: "He sees a bag on the ground." },
          ],
        },
      ],
    },
    {
      id: "page-3",
      title: "Page 3",
      // LISTEN
      localMedia: `${localBase}/page-3.avif`,
      r2: `${imageBase}/page-3.avif`,
      imageAlt: "Mark holding the yellow stone as a bright light appears.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-3", [
        // Sentence 1
        {
          segments: [
            { text: "It" },
            { text: "is" },
            { text: "a" },
            { text: "flat," },
            { text: "yellow" },
            { text: "stone." },
          ],
          translation: "É uma pedra amarela e achatada.",
        },
        // Sentence 2
        {
          segments: [
            { text: "Mark" },
            { text: "picks" },
            { text: "it" },
            { text: "up." },
          ],
          translation: "Mark pega a pedra.",
        },
        // Sentence 3
        {
          segments: [
            { text: "Then" },
            { text: "he" },
            { text: "starts" },
            { text: "to" },
            { text: "clean" },
            { text: "it" },
            { text: "with" },
            { text: "his" },
            { text: "hands." },
          ],
          translation: "Depois, começa a limpá-la com as mãos.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“But" },
            { text: "I" },
            { text: "know" },
            { text: "this" },
            { text: "stone,”" },
            { text: "he" },
            { text: "thinks." },
          ],
          translation: "“Mas eu conheço essa pedra”, pensa ele.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“It" },
            { text: "comes" },
            { text: "from" },
            { text: "..." },
            { text: "from" },
            { text: "...”" },
          ],
          translation: "“Ela vem de... de...”",
        },
        // Sentence 6
        {
          segments: [
            { text: "Suddenly" },
            { text: "there" },
            { text: "is" },
            { text: "a" },
            { text: "white" },
            { text: "light" },
            { text: "in" },
            { text: "his" },
            { text: "eyes." },
          ],
          translation: "De repente, há uma luz branca em seus olhos.",
        },
        // Sentence 7
        {
          segments: [
            { text: "Mark" },
            { text: "closes" },
            { text: "them." },
          ],
          translation: "Mark fecha os olhos.",
        },
        // Sentence 8
        {
          segments: [
            { text: "The" },
            { text: "light" },
            { text: "is" },
            { text: "strong." },
          ],
          translation: "A luz é forte.",
        },
        // Sentence 9
        {
          segments: [
            { text: "Now" },
            { text: "there" },
            { text: "is" },
            { text: "a" },
            { text: "loud" },
            { text: "wind" },
            { text: "in" },
            { text: "his" },
            { text: "ears." },
          ],
          translation: "Agora, um vento forte e barulhento sopra em seus ouvidos.",
        },
        // Sentence 10
        {
          segments: [
            { text: "He" },
            { text: "cannot" },
            { text: "hear" },
            { text: "or" },
            { text: "see" },
            { text: "anything." },
          ],
          translation: "Ele não consegue ouvir nem ver nada.",
        },
        // Sentence 11
        {
          segments: [
            { text: "“What’s" },
            { text: "happening?”" },
            { text: "he" },
            { text: "thinks." },
          ],
          translation: "“O que está acontecendo?”, pensa ele.",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "What colour is the stone?",
          options: [
            { option: "The stone is grey." },
            { option: "The stone is brown." },
            { option: "The stone is yellow.", isCorrect: true },
          ],
        },
        {
          question: "What happens when Mark cleans it?",
          options: [
            {
              option: "There is a white light and a loud wind.",
              isCorrect: true,
            },
            { option: "There is a black light and a quiet wind." },
            { option: "There is a loud noise and a lot of rain." },
          ],
        },
      ],
    },
    {
      id: "page-4",
      title: "Page 4",
      // LISTEN
      localMedia: `${localBase}/page-4.avif`,
      r2: `${imageBase}/page-4.avif`,
      imageAlt: "Mark standing on a beach full of ships.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-4", [
        // Sentence 1
        {
          segments: [
            { text: "Ten" },
            { text: "seconds" },
            { text: "later" },
            { text: "the" },
            { text: "light" },
            { text: "and" },
            { text: "the" },
            { text: "wind" },
            { text: "stop." },
          ],
          translation: "Dez segundos depois, a luz e o vento param.",
        },
        // Sentence 2
        {
          segments: [
            { text: "Mark" },
            { text: "opens" },
            { text: "his" },
            { text: "eyes." },
          ],
          translation: "Mark abre os olhos.",
        },
        // Sentence 3
        {
          segments: [
            { text: "He" },
            { text: "is" },
            { text: "standing" },
            { text: "on" },
            { text: "a" },
            { text: "beach." },
          ],
          translation: "Ele está em pé em uma praia.",
        },
        // Sentence 4
        {
          segments: [
            { text: "He" },
            { text: "can" },
            { text: "see" },
            { text: "hundreds" },
            { text: "of" },
            { text: "ships" },
            { text: "and" },
            { text: "men." },
          ],
          translation: "Ele consegue ver centenas de navios e homens.",
        },
        // Sentence 5
        {
          segments: [
            { text: "Behind" },
            { text: "him" },
            { text: "there" },
            { text: "is" },
            { text: "a" },
            { text: "beautiful" },
            { text: "city" },
            { text: "with" },
            { text: "high" },
            { text: "walls." },
          ],
          translation: "Atrás dele, há uma cidade linda com muralhas altas.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“Where" },
            { text: "am" },
            { text: "I?”" },
            { text: "he" },
            { text: "thinks." },
          ],
          translation: "“Onde estou?”, pensa ele.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“Where’s" },
            { text: "my" },
            { text: "family?”" },
          ],
          translation: "“Onde está a minha família?”",
        },
        // Sentence 8
        {
          segments: [
            { text: "He" },
            { text: "puts" },
            { text: "the" },
            { text: "yellow" },
            { text: "stone" },
            { text: "in" },
            { text: "his" },
            { text: "pocket." },
          ],
          translation: "Ele guarda a pedra amarela no bolso.",
        },
        // Sentence 9
        {
          segments: [
            { text: "Then" },
            { text: "one" },
            { text: "of" },
            { text: "the" },
            { text: "men" },
            { text: "says" },
            { text: "to" },
            { text: "him," },
            { text: "“Boy!" },
            { text: "Come" },
            { text: "here!”" },
          ],
          translation: "Então, um dos homens diz a ele: “Garoto! Venha aqui!”",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "Where is Mark standing?",
          options: [
            { option: "He is standing on a ship." },
            { option: "He is standing on a beach.", isCorrect: true },
            { option: "He is standing in a city." },
          ],
        },
        {
          question: "What does he put in his pocket?",
          options: [
            { option: "He puts a wooden horse in his pocket." },
            { option: "He puts a coin in his pocket." },
            {
              option: "He puts the yellow stone in his pocket.",
              isCorrect: true,
            },
          ],
        },
      ],
    },
    {
      id: "page-5",
      title: "Page 5",
      // LISTEN
      localMedia: `${localBase}/page-5.avif`,
      r2: `${imageBase}/page-5.avif`,
      imageAlt: "Mark carrying wood near a black ship.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-5", [
        // Sentence 1
        {
          segments: [
            { text: "“Me?”" },
          ],
          translation: "“Eu?”",
        },
        // Sentence 2
        {
          segments: [
            { text: "Mark" },
            { text: "walks" },
            { text: "across" },
            { text: "the" },
            { text: "beach" },
            { text: "to" },
            { text: "a" },
            { text: "long," },
            { text: "black" },
            { text: "ship." },
          ],
          translation: "Mark atravessa a praia até um navio comprido e preto.",
        },
        // Sentence 3
        {
          segments: [
            { text: "“Carry" },
            { text: "this,”" },
            { text: "the" },
            { text: "man" },
            { text: "says." },
          ],
          translation: "“Carregue isto”, diz o homem.",
        },
        // Sentence 4
        {
          segments: [
            { text: "He" },
            { text: "gives" },
            { text: "Mark" },
            { text: "a" },
            { text: "lot" },
            { text: "of" },
            { text: "wood." },
          ],
          translation: "Ele entrega muita madeira a Mark.",
        },
        // Sentence 5
        {
          segments: [
            { text: "Then" },
            { text: "he" },
            { text: "gets" },
            { text: "off" },
            { text: "the" },
            { text: "ship." },
          ],
          translation: "Depois, desce do navio.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“Follow" },
            { text: "me,”" },
            { text: "he" },
            { text: "says." },
          ],
          translation: "“Siga-me”, diz ele.",
        },
        // Sentence 7
        {
          segments: [
            { text: "Mark" },
            { text: "follows" },
            { text: "him." },
          ],
          translation: "Mark o segue.",
        },
        // Sentence 8
        {
          segments: [
            { text: "The" },
            { text: "man" },
            { text: "is" },
            { text: "very" },
            { text: "tall" },
            { text: "and" },
            { text: "has" },
            { text: "a" },
            { text: "short," },
            { text: "brown" },
            { text: "beard." },
          ],
          translation: "O homem é muito alto e tem uma barba curta e castanha.",
        },
        // Sentence 9
        {
          segments: [
            { text: "“I" },
            { text: "don’t" },
            { text: "know" },
            { text: "your" },
            { text: "face,”" },
            { text: "he" },
            { text: "says." },
          ],
          translation: "“Não reconheço seu rosto”, diz ele.",
        },
        // Sentence 10
        {
          segments: [
            { text: "“Are" },
            { text: "you" },
            { text: "new" },
            { text: "here?”" },
          ],
          translation: "“Você é novo por aqui?”",
        },
        // Sentence 11
        {
          segments: [
            { text: "“Y-yes,”" },
            { text: "Mark" },
            { text: "answers." },
          ],
          translation: "“S-sim”, responde Mark.",
        },
        // Sentence 12
        {
          segments: [
            { text: "“That’s" },
            { text: "right." },
            { text: "I’m" },
            { text: "new" },
            { text: "here.”" },
          ],
          translation: "“Isso mesmo. Sou novo por aqui.”",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "Where does Mark walk?",
          options: [
            { option: "He walks to a long, black ship.", isCorrect: true },
            { option: "He walks to a big hotel." },
            { option: "He walks to the city gates." },
          ],
        },
        {
          question: "What is the man's beard like?",
          options: [
            { option: "It is long and grey." },
            { option: "It is short and brown.", isCorrect: true },
            { option: "It is short and black." },
          ],
        },
      ],
    },
    {
      id: "page-6",
      title: "Page 6",
      // LISTEN
      localMedia: `${localBase}/page-6.avif`,
      r2: `${imageBase}/page-6.avif`,
      imageAlt: "Andros showing Mark the wooden horse.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-6", [
        // Sentence 1
        {
          segments: [
            { text: "“My" },
            { text: "name" },
            { text: "is" },
            { text: "Andros,”" },
            { text: "says" },
            { text: "the" },
            { text: "man." },
          ],
          translation: "“Meu nome é Andros”, diz o homem.",
        },
        // Sentence 2
        {
          segments: [
            { text: "He" },
            { text: "and" },
            { text: "Mark" },
            { text: "walk" },
            { text: "for" },
            { text: "another" },
            { text: "ten" },
            { text: "minutes." },
          ],
          translation: "Ele e Mark caminham por mais dez minutos.",
        },
        // Sentence 3
        {
          segments: [
            { text: "Then" },
            { text: "they" },
            { text: "climb" },
            { text: "a" },
            { text: "small" },
            { text: "hill." },
          ],
          translation: "Depois, sobem uma pequena colina.",
        },
        // Sentence 4
        {
          segments: [
            { text: "At" },
            { text: "the" },
            { text: "top" },
            { text: "Mark" },
            { text: "stops." },
          ],
          translation: "No alto, Mark para.",
        },
        // Sentence 5
        {
          segments: [
            { text: "There," },
            { text: "in" },
            { text: "front" },
            { text: "of" },
            { text: "them," },
            { text: "is" },
            { text: "a" },
            { text: "big" },
            { text: "wooden" },
            { text: "horse." },
          ],
          translation: "Ali, diante deles, está um grande cavalo de madeira.",
        },
        // Sentence 6
        {
          segments: [
            { text: "Andros" },
            { text: "sees" },
            { text: "Mark’s" },
            { text: "face" },
            { text: "and" },
            { text: "smiles." },
          ],
          translation: "Andros vê o rosto de Mark e sorri.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“Well" },
            { text: "..." },
            { text: "what" },
            { text: "do" },
            { text: "you" },
            { text: "think" },
            { text: "of" },
            { text: "it?”" },
            { text: "he" },
            { text: "asks." },
          ],
          translation: "“Então... o que você acha dele?”, pergunta ele.",
        },
        // Sentence 8
        {
          segments: [
            { text: "Mark" },
            { text: "does" },
            { text: "not" },
            { text: "answer," },
            { text: "and" },
            { text: "Andros" },
            { text: "says," },
            { text: "“This" },
            { text: "horse" },
            { text: "is" },
            { text: "going" },
            { text: "to" },
            { text: "win" },
            { text: "the" },
            { text: "war" },
            { text: "for" },
            { text: "us" },
            { text: "Greeks.”" },
          ],
          translation: "Mark não responde, e Andros diz: “Este cavalo vai vencer a guerra para nós, os gregos.”",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "What do they see at the top of the hill?",
          options: [
            { option: "They see a beautiful city." },
            { option: "They see a long, black ship." },
            { option: "They see a big wooden horse.", isCorrect: true },
          ],
        },
        {
          question: "What is the horse going to do?",
          options: [
            {
              option: "It is going to win the war for the Greeks.",
              isCorrect: true,
            },
            { option: "It is going to carry wood for the soldiers." },
            { option: "It is going to take Mark back to his family." },
          ],
        },
      ],
    },
    {
      id: "page-7",
      title: "Page 7",
      // LISTEN
      localMedia: `${localBase}/page-7.avif`,
      r2: `${imageBase}/page-7.avif`,
      imageAlt: "Mark looking at the wooden horse's eye.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-7", [
        // Sentence 1
        {
          segments: [
            { text: "They" },
            { text: "walk" },
            { text: "down" },
            { text: "the" },
            { text: "hill." },
          ],
          translation: "Eles descem a colina.",
        },
        // Sentence 2
        {
          segments: [
            { text: "There" },
            { text: "are" },
            { text: "a" },
            { text: "lot" },
            { text: "of" },
            { text: "men" },
            { text: "working" },
            { text: "under" },
            { text: "the" },
            { text: "horse." },
          ],
          translation: "Há muitos homens trabalhando debaixo do cavalo.",
        },
        // Sentence 3
        {
          segments: [
            { text: "One" },
            { text: "of" },
            { text: "them" },
            { text: "talks" },
            { text: "to" },
            { text: "Andros." },
          ],
          translation: "Um deles fala com Andros.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“There’s" },
            { text: "a" },
            { text: "problem,”" },
            { text: "he" },
            { text: "says." },
          ],
          translation: "“Há um problema”, diz ele.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“We" },
            { text: "can’t" },
            { text: "find" },
            { text: "a" },
            { text: "stone" },
            { text: "for" },
            { text: "the" },
            { text: "second" },
            { text: "eye." },
            { text: "We" },
            { text: "must" },
            { text: "find" },
            { text: "one" },
            { text: "before" },
            { text: "tomorrow.”" },
          ],
          translation: "“Não conseguimos encontrar uma pedra para o segundo olho. Precisamos achar uma até amanhã.”",
        },
        // Sentence 6
        {
          segments: [
            { text: "Mark" },
            { text: "looks" },
            { text: "at" },
            { text: "the" },
            { text: "horse’s" },
            { text: "one" },
            { text: "bright" },
            { text: "eye." },
          ],
          translation: "Mark olha para o único olho brilhante do cavalo.",
        },
        // Sentence 7
        {
          segments: [
            { text: "Then" },
            { text: "he" },
            { text: "remembers" },
            { text: "the" },
            { text: "stone" },
            { text: "in" },
            { text: "his" },
            { text: "pocket." },
          ],
          translation: "Então, ele se lembra da pedra no bolso.",
        },
        // Sentence 8
        {
          segments: [
            { text: "“Wait!”" },
            { text: "he" },
            { text: "says." },
          ],
          translation: "“Espere!”, diz ele.",
        },
        // Sentence 9
        {
          segments: [
            { text: "“I" },
            { text: "think" },
            { text: "I" },
            { text: "can" },
            { text: "help" },
            { text: "you.”" },
          ],
          translation: "“Acho que posso ajudar.”",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "What problem do the men have?",
          options: [
            { option: "They cannot find a horse for the Greeks." },
            {
              option: "They cannot find a stone for the second eye.",
              isCorrect: true,
            },
            { option: "They cannot find wood for the horse." },
          ],
        },
        {
          question: "What does Mark remember?",
          options: [
            {
              option: "He remembers the stone in his pocket.",
              isCorrect: true,
            },
            { option: "He remembers his family in Istanbul." },
            { option: "He remembers the wooden horse on the hill." },
          ],
        },
      ],
    },
    {
      id: "page-8",
      title: "Page 8",
      // LISTEN
      localMedia: `${localBase}/page-8.avif`,
      r2: `${imageBase}/page-8.avif`,
      imageAlt: "Mark giving the stone to the Greek soldiers.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-8", [
        // Sentence 1
        {
          segments: [
            { text: "He" },
            { text: "takes" },
            { text: "the" },
            { text: "stone" },
            { text: "out" },
            { text: "of" },
            { text: "his" },
            { text: "pocket." },
          ],
          translation: "Ele tira a pedra do bolso.",
        },
        // Sentence 2
        {
          segments: [
            { text: "“But" },
            { text: "how" },
            { text: "...?!”" },
            { text: "says" },
            { text: "Andros." },
          ],
          translation: "“Mas como...?!”, diz Andros.",
        },
        // Sentence 3
        {
          segments: [
            { text: "The" },
            { text: "man" },
            { text: "smiles." },
          ],
          translation: "O homem sorri.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“That’s" },
            { text: "it." },
            { text: "That’s" },
            { text: "it!”" },
          ],
          translation: "“É essa. É essa!”",
        },
        // Sentence 5
        {
          segments: [
            { text: "He" },
            { text: "looks" },
            { text: "at" },
            { text: "Mark." },
          ],
          translation: "Ele olha para Mark.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“What’s" },
            { text: "your" },
            { text: "name," },
            { text: "boy?”" },
          ],
          translation: "“Qual é o seu nome, garoto?”",
        },
        // Sentence 7
        {
          segments: [
            { text: "Mark" },
            { text: "tells" },
            { text: "him." },
          ],
          translation: "Mark fala seu nome.",
        },
        // Sentence 8
        {
          segments: [
            { text: "“He’s" },
            { text: "new" },
            { text: "here,”" },
            { text: "says" },
            { text: "Andros." },
          ],
          translation: "“Ele é novo por aqui”, diz Andros.",
        },
        // Sentence 9
        {
          segments: [
            { text: "“Ah!”" },
          ],
          translation: "“Ah!”",
        },
        // Sentence 10
        {
          segments: [
            { text: "The" },
            { text: "man" },
            { text: "is" },
            { text: "very" },
            { text: "happy." },
          ],
          translation: "O homem está muito feliz.",
        },
        // Sentence 11
        {
          segments: [
            { text: "“Well" },
            { text: "..." },
            { text: "we" },
            { text: "must" },
            { text: "thank" },
            { text: "him." },
            { text: "I" },
            { text: "know." },
            { text: "You" },
            { text: "can" },
            { text: "come" },
            { text: "with" },
            { text: "us" },
            { text: "in" },
            { text: "the" },
            { text: "horse" },
            { text: "tomorrow" },
            { text: "night.”" },
          ],
          translation: "“Bem... precisamos agradecer a ele. Já sei. Você pode vir com a gente dentro do cavalo amanhã à noite.”",
        },
        // Sentence 12
        {
          segments: [
            { text: "Mark’s" },
            { text: "mouth" },
            { text: "opens." },
          ],
          translation: "A boca de Mark se abre.",
        },
        // Sentence 13
        {
          segments: [
            { text: "“Me?!”" },
          ],
          translation: "“Eu?!”",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "What does Mark give the man?",
          options: [
            { option: "He gives him a lot of wood." },
            { option: "He gives him a small wooden horse." },
            { option: "He gives him the yellow stone.", isCorrect: true },
          ],
        },
        {
          question: "Where will Mark go tomorrow night?",
          options: [
            { option: "He will go back to his hotel." },
            { option: "He will go in the horse.", isCorrect: true },
            { option: "He will go to Ana's house." },
          ],
        },
      ],
    },
    {
      id: "page-9",
      title: "Page 9",
      // LISTEN
      localMedia: `${localBase}/page-9.avif`,
      r2: `${imageBase}/page-9.avif`,
      imageAlt: "Mark sitting by the fire with Ana.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-9", [
        // Sentence 1
        {
          segments: [
            { text: "That" },
            { text: "evening" },
            { text: "Mark" },
            { text: "sits" },
            { text: "near" },
            { text: "a" },
            { text: "big" },
            { text: "fire" },
            { text: "on" },
            { text: "the" },
            { text: "beach." },
          ],
          translation: "Naquela noite, Mark se senta perto de uma grande fogueira na praia.",
        },
        // Sentence 2
        {
          segments: [
            { text: "There" },
            { text: "is" },
            { text: "an" },
            { text: "old" },
            { text: "woman" },
            { text: "beside" },
            { text: "him." },
          ],
          translation: "Há uma senhora idosa ao lado dele.",
        },
        // Sentence 3
        {
          segments: [
            { text: "Her" },
            { text: "name" },
            { text: "is" },
            { text: "Ana" },
            { text: "and" },
            { text: "she" },
            { text: "is" },
            { text: "a" },
            { text: "cook." },
          ],
          translation: "O nome dela é Ana, e ela é cozinheira.",
        },
        // Sentence 4
        {
          segments: [
            { text: "She" },
            { text: "tells" },
            { text: "Mark" },
            { text: "lots" },
            { text: "of" },
            { text: "stories." },
          ],
          translation: "Ela conta muitas histórias para Mark.",
        },
        // Sentence 5
        {
          segments: [
            { text: "Stories" },
            { text: "about" },
            { text: "Greece," },
            { text: "the" },
            { text: "war," },
            { text: "and" },
            { text: "the" },
            { text: "beautiful" },
            { text: "princess" },
            { text: "—" },
            { text: "Helen." },
          ],
          translation: "Histórias sobre a Grécia, a guerra e a bela princesa — Helen.",
        },
        // Sentence 6
        {
          segments: [
            { text: "In" },
            { text: "the" },
            { text: "end" },
            { text: "she" },
            { text: "goes" },
            { text: "to" },
            { text: "bed." },
          ],
          translation: "Por fim, ela vai dormir.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“Goodbye," },
            { text: "boy,”" },
            { text: "she" },
            { text: "says." },
          ],
          translation: "“Adeus, garoto”, diz ela.",
        },
        // Sentence 8
        {
          segments: [
            { text: "“Come" },
            { text: "and" },
            { text: "see" },
            { text: "me" },
            { text: "again" },
            { text: "one" },
            { text: "day." },
            { text: "Come" },
            { text: "and" },
            { text: "see" },
            { text: "me" },
            { text: "again.”" },
          ],
          translation: "“Venha me ver de novo um dia. Venha me ver de novo.”",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "Who is Ana?",
          options: [
            { option: "She is an old cook.", isCorrect: true },
            { option: "She is a Greek soldier." },
            { option: "She is the princess Helen." },
          ],
        },
        {
          question: "What stories does she tell?",
          options: [
            { option: "She tells stories about her family." },
            { option: "She tells stories about the wooden horse." },
            {
              option: "She tells stories about Greece, the war and Helen.",
              isCorrect: true,
            },
          ],
        },
      ],
    },
    {
      id: "page-10",
      title: "Page 10",
      // LISTEN
      localMedia: `${localBase}/page-10.avif`,
      r2: `${imageBase}/page-10.avif`,
      imageAlt: "Mark looking out from inside the wooden horse.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-10", [
        // Sentence 1
        {
          segments: [
            { text: "Next" },
            { text: "morning" },
            { text: "the" },
            { text: "horse" },
            { text: "is" },
            { text: "ready." },
          ],
          translation: "Na manhã seguinte, o cavalo está pronto.",
        },
        // Sentence 2
        {
          segments: [
            { text: "Greek" },
            { text: "soldiers" },
            { text: "pull" },
            { text: "it" },
            { text: "to" },
            { text: "the" },
            { text: "gates" },
            { text: "of" },
            { text: "Troy." },
          ],
          translation: "Soldados gregos o puxam até os portões de Troia.",
        },
        // Sentence 3
        {
          segments: [
            { text: "Then" },
            { text: "they" },
            { text: "leave" },
            { text: "it" },
            { text: "there." },
          ],
          translation: "Depois, o deixam ali.",
        },
        // Sentence 4
        {
          segments: [
            { text: "Inside" },
            { text: "the" },
            { text: "horse" },
            { text: "there" },
            { text: "are" },
            { text: "forty" },
            { text: "Greeks." },
          ],
          translation: "Dentro do cavalo há quarenta gregos.",
        },
        // Sentence 5
        {
          segments: [
            { text: "They" },
            { text: "wait" },
            { text: "all" },
            { text: "afternoon" },
            { text: "under" },
            { text: "the" },
            { text: "hot," },
            { text: "yellow" },
            { text: "sun." },
          ],
          translation: "Eles esperam a tarde toda sob o sol quente e amarelo.",
        },
        // Sentence 6
        {
          segments: [
            { text: "Mark" },
            { text: "is" },
            { text: "sitting" },
            { text: "in" },
            { text: "the" },
            { text: "horse’s" },
            { text: "head." },
          ],
          translation: "Mark está sentado na cabeça do cavalo.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“What" },
            { text: "happens" },
            { text: "now?”" },
            { text: "he" },
            { text: "thinks." },
          ],
          translation: "“O que acontece agora?”, pensa ele.",
        },
        // Sentence 8
        {
          segments: [
            { text: "Suddenly" },
            { text: "the" },
            { text: "gates" },
            { text: "open." },
          ],
          translation: "De repente, os portões se abrem.",
        },
        // Sentence 9
        {
          segments: [
            { text: "Trojan" },
            { text: "soldiers" },
            { text: "walk" },
            { text: "out." },
          ],
          translation: "Soldados troianos saem.",
        },
        // Sentence 10
        {
          segments: [
            { text: "They" },
            { text: "pull" },
            { text: "the" },
            { text: "horse" },
            { text: "inside" },
            { text: "and" },
            { text: "shut" },
            { text: "the" },
            { text: "gates" },
            { text: "again." },
          ],
          translation: "Eles puxam o cavalo para dentro e fecham os portões de novo.",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "How many Greeks are inside the horse?",
          options: [
            { option: "There are fourteen Greeks inside the horse." },
            {
              option: "There are forty Greeks inside the horse.",
              isCorrect: true,
            },
            { option: "There are four hundred Greeks inside the horse." },
          ],
        },
        {
          question: "Who pulls the horse inside Troy?",
          options: [
            { option: "The Trojan soldiers pull it inside.", isCorrect: true },
            { option: "The Greek soldiers pull it inside." },
            { option: "The old woman pulls it inside." },
          ],
        },
      ],
    },
    {
      id: "page-11",
      title: "Page 11",
      // LISTEN
      localMedia: `${localBase}/page-11.avif`,
      r2: `${imageBase}/page-11.avif`,
      imageAlt: "The wooden horse inside the walls of Troy.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-11", [
        // Sentence 1
        {
          segments: [
            { text: "Mark" },
            { text: "can" },
            { text: "hear" },
            { text: "the" },
            { text: "Trojans." },
          ],
          translation: "Mark consegue ouvir os troianos.",
        },
        // Sentence 2
        {
          segments: [
            { text: "“Why" },
            { text: "are" },
            { text: "the" },
            { text: "Greeks" },
            { text: "giving" },
            { text: "us" },
            { text: "this" },
            { text: "horse?”" },
            { text: "asks" },
            { text: "one." },
          ],
          translation: "“Por que os gregos estão nos dando este cavalo?”, pergunta um deles.",
        },
        // Sentence 3
        {
          segments: [
            { text: "“Do" },
            { text: "you" },
            { text: "think" },
            { text: "they" },
            { text: "want" },
            { text: "to" },
            { text: "end" },
            { text: "the" },
            { text: "war?”" },
          ],
          translation: "“Vocês acham que eles querem acabar com a guerra?”",
        },
        // Sentence 4
        {
          segments: [
            { text: "“Yes!" },
            { text: "Look!”" },
            { text: "says" },
            { text: "a" },
            { text: "soldier" },
            { text: "on" },
            { text: "top" },
            { text: "of" },
            { text: "the" },
            { text: "city" },
            { text: "walls." },
          ],
          translation: "“Sim! Olhem!”, diz um soldado no alto das muralhas da cidade.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“Their" },
            { text: "ships" },
            { text: "are" },
            { text: "leaving!”" },
          ],
          translation: "“Os navios deles estão indo embora!”",
        },
        // Sentence 6
        {
          segments: [
            { text: "After" },
            { text: "that" },
            { text: "the" },
            { text: "Trojans" },
            { text: "eat," },
            { text: "sing" },
            { text: "and" },
            { text: "dance" },
            { text: "all" },
            { text: "evening." },
          ],
          translation: "Depois disso, os troianos comem, cantam e dançam a noite toda.",
        },
        // Sentence 7
        {
          segments: [
            { text: "Then" },
            { text: "they" },
            { text: "go" },
            { text: "to" },
            { text: "bed" },
            { text: "very" },
            { text: "late" },
            { text: "and" },
            { text: "Troy" },
            { text: "is" },
            { text: "quiet." },
          ],
          translation: "Depois, vão dormir muito tarde, e Troia fica em silêncio.",
        },
        // Sentence 8
        {
          segments: [
            { text: "At" },
            { text: "that" },
            { text: "moment" },
            { text: "the" },
            { text: "Greeks" },
            { text: "climb" },
            { text: "out" },
            { text: "of" },
            { text: "the" },
            { text: "horse." },
          ],
          translation: "Nesse momento, os gregos saem de dentro do cavalo.",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "What do the Trojans think about the Greek ships?",
          options: [
            { option: "They think the Greek ships are on fire." },
            { option: "They think the Greek ships are full of soldiers." },
            { option: "They think the Greeks are leaving.", isCorrect: true },
          ],
        },
        {
          question: "When do the Greeks climb out?",
          options: [
            { option: "They climb out in the morning." },
            {
              option: "They climb out at night, when Troy is quiet.",
              isCorrect: true,
            },
            { option: "They climb out after lunch." },
          ],
        },
      ],
    },
    {
      id: "page-12",
      title: "Page 12",
      // LISTEN
      localMedia: `${localBase}/page-12.avif`,
      r2: `${imageBase}/page-12.avif`,
      imageAlt: "Helen running along the burning walls of Troy.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-12", [
        // Sentence 1
        {
          segments: [
            { text: "Four" },
            { text: "men" },
            { text: "go" },
            { text: "to" },
            { text: "the" },
            { text: "gates" },
            { text: "and" },
            { text: "open" },
            { text: "them." },
          ],
          translation: "Quatro homens vão até os portões e os abrem.",
        },
        // Sentence 2
        {
          segments: [
            { text: "A" },
            { text: "minute" },
            { text: "later" },
            { text: "there" },
            { text: "are" },
            { text: "thousands" },
            { text: "of" },
            { text: "Greek" },
            { text: "soldiers" },
            { text: "in" },
            { text: "the" },
            { text: "city." },
          ],
          translation: "Um minuto depois, há milhares de soldados gregos na cidade.",
        },
        // Sentence 3
        {
          segments: [
            { text: "They" },
            { text: "and" },
            { text: "their" },
            { text: "ships" },
            { text: "are" },
            { text: "back!" },
          ],
          translation: "Eles e seus navios estão de volta!",
        },
        // Sentence 4
        {
          segments: [
            { text: "They" },
            { text: "run" },
            { text: "from" },
            { text: "one" },
            { text: "building" },
            { text: "to" },
            { text: "another." },
          ],
          translation: "Eles correm de um prédio a outro.",
        },
        // Sentence 5
        {
          segments: [
            { text: "In" },
            { text: "five" },
            { text: "minutes" },
            { text: "Troy" },
            { text: "is" },
            { text: "on" },
            { text: "fire." },
          ],
          translation: "Em cinco minutos, Troia está em chamas.",
        },
        // Sentence 6
        {
          segments: [
            { text: "Mark" },
            { text: "watches" },
            { text: "all" },
            { text: "this." },
          ],
          translation: "Mark observa tudo isso.",
        },
        // Sentence 7
        {
          segments: [
            { text: "Suddenly" },
            { text: "he" },
            { text: "sees" },
            { text: "a" },
            { text: "beautiful" },
            { text: "woman." },
          ],
          translation: "De repente, ele vê uma mulher linda.",
        },
        // Sentence 8
        {
          segments: [
            { text: "She" },
            { text: "is" },
            { text: "running" },
            { text: "along" },
            { text: "the" },
            { text: "city" },
            { text: "walls." },
          ],
          translation: "Ela corre pelas muralhas da cidade.",
        },
        // Sentence 9
        {
          segments: [
            { text: "“It’s" },
            { text: "Helen,”" },
            { text: "he" },
            { text: "thinks," },
            { text: "“Helen" },
            { text: "of" },
            { text: "Troy!”" },
          ],
          translation: "“É Helen”, pensa ele, “Helen de Troia!”",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "What happens to Troy?",
          options: [
            { option: "Troy is on fire.", isCorrect: true },
            { option: "Troy is very quiet." },
            { option: "Troy wins the war." },
          ],
        },
        {
          question: "Who does Mark see on the city walls?",
          options: [
            { option: "He sees Ana on the city walls." },
            { option: "He sees Andros on the city walls." },
            {
              option: "He sees Helen of Troy on the city walls.",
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
      localMedia: `${localBase}/page-13.avif`,
      r2: `${imageBase}/page-13.avif`,
      imageAlt: "Two Trojan soldiers with swords in the smoke.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-13", [
        // Sentence 1
        {
          segments: [
            { text: "At" },
            { text: "that" },
            { text: "moment" },
            { text: "Andros" },
            { text: "says," },
            { text: "“Follow" },
            { text: "me," },
            { text: "boy.”" },
          ],
          translation: "Nesse momento, Andros diz: “Siga-me, garoto.”",
        },
        // Sentence 2
        {
          segments: [
            { text: "He" },
            { text: "runs" },
            { text: "down" },
            { text: "a" },
            { text: "small" },
            { text: "street" },
            { text: "very" },
            { text: "fast." },
          ],
          translation: "Ele corre por uma rua estreita, bem rápido.",
        },
        // Sentence 3
        {
          segments: [
            { text: "Mark" },
            { text: "follows," },
            { text: "but" },
            { text: "the" },
            { text: "street" },
            { text: "is" },
            { text: "full" },
            { text: "of" },
            { text: "smoke." },
          ],
          translation: "Mark o segue, mas a rua está cheia de fumaça.",
        },
        // Sentence 4
        {
          segments: [
            { text: "After" },
            { text: "a" },
            { text: "minute" },
            { text: "he" },
            { text: "cannot" },
            { text: "see" },
            { text: "anything." },
          ],
          translation: "Depois de um minuto, ele não consegue ver nada.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“Andros!”" },
            { text: "he" },
            { text: "says." },
          ],
          translation: "“Andros!”, diz ele.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“Where" },
            { text: "are" },
            { text: "you?”" },
          ],
          translation: "“Onde você está?”",
        },
        // Sentence 7
        {
          segments: [
            { text: "Then" },
            { text: "suddenly" },
            { text: "two" },
            { text: "Trojans" },
            { text: "with" },
            { text: "swords" },
            { text: "come" },
            { text: "out" },
            { text: "of" },
            { text: "the" },
            { text: "smoke." },
          ],
          translation: "Então, de repente, dois troianos com espadas saem da fumaça.",
        },
        // Sentence 8
        {
          segments: [
            { text: "Mark" },
            { text: "looks" },
            { text: "at" },
            { text: "them." },
          ],
          translation: "Mark olha para eles.",
        },
        // Sentence 9
        {
          segments: [
            { text: "“Please" },
            { text: "don’t" },
            { text: "kill" },
            { text: "me,”" },
            { text: "he" },
            { text: "says." },
          ],
          translation: "“Por favor, não me matem”, diz ele.",
        },
        // Sentence 10
        {
          segments: [
            { text: "“Don’t" },
            { text: "kill" },
            { text: "me!" },
            { text: "Please!”" },
          ],
          translation: "“Não me matem! Por favor!”",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "Who runs down the street with Mark?",
          options: [
            { option: "Fay runs down the street with him." },
            {
              option: "Andros runs down the street with him.",
              isCorrect: true,
            },
            { option: "Ana runs down the street with him." },
          ],
        },
        {
          question: "Who comes out of the smoke?",
          options: [
            {
              option: "Two Trojans with swords come out of the smoke.",
              isCorrect: true,
            },
            { option: "Two Greeks with swords come out of the smoke." },
            { option: "Two soldiers with wood come out of the smoke." },
          ],
        },
      ],
    },
    {
      id: "page-14",
      title: "Page 14",
      // LISTEN
      localMedia: `${localBase}/page-14.avif`,
      r2: `${imageBase}/page-14.avif`,
      imageAlt: "Fay looking down at Mark under the tree.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-14", [
        // Sentence 1
        {
          segments: [
            { text: "“Mark!" },
            { text: "Mark!" },
            { text: "It’s" },
            { text: "4" },
            { text: "o’clock." },
            { text: "The" },
            { text: "bus" },
            { text: "is" },
            { text: "leaving" },
            { text: "in" },
            { text: "a" },
            { text: "minute.”" },
          ],
          translation: "“Mark! Mark! São 4 horas. O ônibus sai daqui a um minuto.”",
        },
        // Sentence 2
        {
          segments: [
            { text: "Fay" },
            { text: "is" },
            { text: "looking" },
            { text: "down" },
            { text: "at" },
            { text: "Mark." },
          ],
          translation: "Fay está olhando para Mark lá de cima.",
        },
        // Sentence 3
        {
          segments: [
            { text: "After" },
            { text: "a" },
            { text: "moment" },
            { text: "he" },
            { text: "suddenly" },
            { text: "wakes" },
            { text: "up." },
          ],
          translation: "Depois de um instante, ele acorda de sobressalto.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“What?”" },
            { text: "he" },
            { text: "asks." },
          ],
          translation: "“O quê?”, pergunta ele.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“The" },
            { text: "bus" },
            { text: "is" },
            { text: "leaving,”" },
            { text: "Fay" },
            { text: "says" },
            { text: "again." },
          ],
          translation: "“O ônibus vai sair”, diz Fay de novo.",
        },
        // Sentence 6
        {
          segments: [
            { text: "Then" },
            { text: "she" },
            { text: "asks," },
            { text: "“Are" },
            { text: "you" },
            { text: "OK?" },
            { text: "Your" },
            { text: "face" },
            { text: "is" },
            { text: "white." },
            { text: "And" },
            { text: "what’s" },
            { text: "that" },
            { text: "dirty" },
            { text: "stone?”" },
          ],
          translation: "Depois, ela pergunta: “Você está bem? Seu rosto está branco. E que pedra suja é essa?”",
        },
        // Sentence 7
        {
          segments: [
            { text: "Mark" },
            { text: "looks" },
            { text: "at" },
            { text: "the" },
            { text: "yellow" },
            { text: "stone" },
            { text: "in" },
            { text: "his" },
            { text: "hand." },
          ],
          translation: "Mark olha para a pedra amarela em sua mão.",
        },
        // Sentence 8
        {
          segments: [
            { text: "“This?" },
            { text: "Oh" },
            { text: "..." },
            { text: "it’s" },
            { text: "nothing,”" },
            { text: "he" },
            { text: "says." },
          ],
          translation: "“Essa? Ah... não é nada”, diz ele.",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "Who wakes Mark up?",
          options: [
            { option: "Andros wakes him up." },
            { option: "His mother wakes him up." },
            { option: "Fay wakes him up.", isCorrect: true },
          ],
        },
        {
          question: "What does Mark say about the stone?",
          options: [
            { option: "He says it is a present for Fay." },
            { option: "He says it is nothing.", isCorrect: true },
            { option: "He says it is very expensive." },
          ],
        },
      ],
    },
    {
      id: "page-15",
      title: "Page 15",
      // LISTEN
      localMedia: `${localBase}/page-15.avif`,
      r2: `${imageBase}/page-15.avif`,
      imageAlt: "Mark walking away as the old woman smiles.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-15", [
        // Sentence 1
        {
          segments: [
            { text: "Mark" },
            { text: "stands" },
            { text: "up." },
          ],
          translation: "Mark se levanta.",
        },
        // Sentence 2
        {
          segments: [
            { text: "He" },
            { text: "sees" },
            { text: "an" },
            { text: "old" },
            { text: "woman." },
          ],
          translation: "Ele vê uma senhora idosa.",
        },
        // Sentence 3
        {
          segments: [
            { text: "She" },
            { text: "has" },
            { text: "lots" },
            { text: "of" },
            { text: "small" },
            { text: "wooden" },
            { text: "horses" },
            { text: "in" },
            { text: "a" },
            { text: "basket." },
          ],
          translation: "Ela tem muitos cavalinhos de madeira em uma cesta.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“Do" },
            { text: "you" },
            { text: "want" },
            { text: "one," },
            { text: "boy?”" },
            { text: "she" },
            { text: "asks." },
          ],
          translation: "“Quer um, garoto?”, pergunta ela.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“Yes." },
            { text: "Why" },
            { text: "not?”" },
          ],
          translation: "“Sim. Por que não?”",
        },
        // Sentence 6
        {
          segments: [
            { text: "Mark" },
            { text: "buys" },
            { text: "a" },
            { text: "horse" },
            { text: "and" },
            { text: "looks" },
            { text: "at" },
            { text: "the" },
            { text: "woman." },
          ],
          translation: "Mark compra um cavalo e olha para a mulher.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“No." },
            { text: "It" },
            { text: "can’t" },
            { text: "be,”" },
            { text: "he" },
            { text: "thinks." },
          ],
          translation: "“Não. Não pode ser”, pensa ele.",
        },
        // Sentence 8
        {
          segments: [
            { text: "He" },
            { text: "walks" },
            { text: "to" },
            { text: "the" },
            { text: "bus." },
          ],
          translation: "Ele caminha até o ônibus.",
        },
        // Sentence 9
        {
          segments: [
            { text: "Behind" },
            { text: "him" },
            { text: "the" },
            { text: "old" },
            { text: "woman" },
            { text: "smiles." },
          ],
          translation: "Atrás dele, a senhora idosa sorri.",
        },
        // Sentence 10
        {
          segments: [
            { text: "“Goodbye," },
            { text: "boy,”" },
            { text: "she" },
            { text: "says." },
          ],
          translation: "“Adeus, garoto”, diz ela.",
        },
        // Sentence 11
        {
          segments: [
            { text: "“Come" },
            { text: "and" },
            { text: "see" },
            { text: "me" },
            { text: "again" },
            { text: "one" },
            { text: "day." },
            { text: "Come" },
            { text: "and" },
            { text: "see" },
            { text: "me" },
            { text: "again.”" },
          ],
          translation: "“Venha me ver de novo um dia. Venha me ver de novo.”",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "What does Mark buy?",
          options: [
            { option: "He buys a big wooden horse." },
            { option: "He buys a small wooden horse.", isCorrect: true },
            { option: "He buys a yellow stone." },
          ],
        },
        {
          question: "What does the old woman say?",
          options: [
            {
              option: "She says he can come and see her again one day.",
              isCorrect: true,
            },
            { option: "She says he must go back to the hotel." },
            { option: "She says the bus is leaving." },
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
            alt: "The Jackson family getting on a bus in Istanbul.",
            summary: "The Jackson family get on a bus to visit Troy.",
          },
          {
            img: `${imageBase}/page-2.avif`,
            alt: "Mark sitting under a tree at Troy.",
            summary: "Mark sits under a tree and sees something on the ground.",
          },
          {
            img: `${imageBase}/page-3.avif`,
            alt: "Mark holding the yellow stone as a bright light appears.",
            summary: "Mark cleans a yellow stone and a light and wind appear.",
          },
          {
            img: `${imageBase}/page-4.avif`,
            alt: "Mark standing on a beach full of ships.",
            summary: "Mark is on a beach with many ships and high walls.",
          },
          {
            img: `${imageBase}/page-5.avif`,
            alt: "Mark carrying wood near a black ship.",
            summary: "A tall man tells Mark to carry wood to a black ship.",
          },
          {
            img: `${imageBase}/page-6.avif`,
            alt: "Andros showing Mark the wooden horse.",
            summary:
              "At the top of a hill, Andros shows Mark a big wooden horse.",
          },
          {
            img: `${imageBase}/page-7.avif`,
            alt: "Mark looking at the wooden horse's eye.",
            summary:
              "The men need a stone for the horse’s second eye, so Mark offers help.",
          },
          {
            img: `${imageBase}/page-8.avif`,
            alt: "Mark giving the stone to the Greek soldiers.",
            summary:
              "Mark gives the yellow stone, so the man invites him into the horse.",
          },
          {
            img: `${imageBase}/page-9.avif`,
            alt: "Mark sitting by the fire with Ana.",
            summary: "Ana, an old cook, tells Mark stories by the fire.",
          },
          {
            img: `${imageBase}/page-10.avif`,
            alt: "Mark looking out from inside the wooden horse.",
            summary: "The Trojans pull the horse inside the gates of Troy.",
          },
          {
            img: `${imageBase}/page-11.avif`,
            alt: "The wooden horse inside the walls of Troy.",
            summary: "At night, the Greeks climb out of the horse.",
          },
          {
            img: `${imageBase}/page-12.avif`,
            alt: "Helen running along the burning walls of Troy.",
            summary: "The Greeks open the gates and Troy is on fire.",
          },
          {
            img: `${imageBase}/page-13.avif`,
            alt: "Two Trojan soldiers with swords in the smoke.",
            summary: "Two Trojans with swords come out of the smoke.",
          },
          {
            img: `${imageBase}/page-14.avif`,
            alt: "Fay looking down at Mark under the tree.",
            summary: "Fay wakes Mark up and says the bus is leaving.",
          },
          {
            img: `${imageBase}/page-15.avif`,
            alt: "Mark walking away as the old woman smiles.",
            summary: "Mark buys a small wooden horse from the old woman.",
          },
        ],
      },
    },
  ] satisfies AudiobookSection[],
};
