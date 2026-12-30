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
      prose: `The Jackson family are on holiday in Turkey. They are staying at a big hotel in Istanbul. Mark (13), his sister Fay (12) and their parents like Turkey. It is beautiful, the weather is hot and the food is good. There is a lot to see, too. Today they are visiting the city of Troy. It is 9 o’clock in the morning. They are getting on a bus in front of their hotel.`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-1", [
        // Sentence 1
        {
          segments: [
            { word: "The" },
            { word: "Jackson" },
            { word: "family" },
            { word: "are" },
            { word: "on" },
            { word: "holiday" },
            { word: "in" },
            { word: "Turkey." },
          ],
          translation: "A família Jackson está de férias na Turquia.",
        },
        // Sentence 2
        {
          segments: [
            { word: "They" },
            { word: "are" },
            { word: "staying" },
            { word: "at" },
            { word: "a" },
            { word: "big" },
            { word: "hotel" },
            { word: "in" },
            { word: "Istanbul." },
          ],
          translation: "Estão hospedados em um grande hotel em Istambul.",
        },
        // Sentence 3
        {
          segments: [
            { word: "Mark" },
            { word: "(13)," },
            { word: "his" },
            { word: "sister" },
            { word: "Fay" },
            { word: "(12)" },
            { word: "and" },
            { word: "their" },
            { word: "parents" },
            { word: "like" },
            { word: "Turkey." },
          ],
          translation: "Mark (13 anos), sua irmã Fay (12 anos) e os pais deles gostam da Turquia.",
        },
        // Sentence 4
        {
          segments: [
            { word: "It" },
            { word: "is" },
            { word: "beautiful," },
            { word: "the" },
            { word: "weather" },
            { word: "is" },
            { word: "hot" },
            { word: "and" },
            { word: "the" },
            { word: "food" },
            { word: "is" },
            { word: "good." },
          ],
          translation: "O lugar é lindo, o tempo está quente e a comida é boa.",
        },
        // Sentence 5
        {
          segments: [
            { word: "There" },
            { word: "is" },
            { word: "a" },
            { word: "lot" },
            { word: "to" },
            { word: "see," },
            { word: "too." },
          ],
          translation: "Também há muita coisa para ver.",
        },
        // Sentence 6
        {
          segments: [
            { word: "Today" },
            { word: "they" },
            { word: "are" },
            { word: "visiting" },
            { word: "the" },
            { word: "city" },
            { word: "of" },
            { word: "Troy." },
          ],
          translation: "Hoje eles estão visitando a cidade de Troia.",
        },
        // Sentence 7
        {
          segments: [
            { word: "It" },
            { word: "is" },
            { word: "9" },
            { word: "o’clock" },
            { word: "in" },
            { word: "the" },
            { word: "morning." },
          ],
          translation: "São 9 horas da manhã.",
        },
        // Sentence 8
        {
          segments: [
            { word: "They" },
            { word: "are" },
            { word: "getting" },
            { word: "on" },
            { word: "a" },
            { word: "bus" },
            { word: "in" },
            { word: "front" },
            { word: "of" },
            { word: "their" },
            { word: "hotel." },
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
      prose: `There are forty people on the bus. They come from Britain, America, France, Italy and Holland. At Troy they all have lunch. Then they start to look at the old city. It is a very hot day. After an hour, Mark sits under a tree. “I’m going to stop here for a moment,” he tells Fay. “OK,” she answers. Then Mark sees something on the ground. “What’s that?” he thinks.`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-2", [
        // Sentence 1
        {
          segments: [
            { word: "There" },
            { word: "are" },
            { word: "forty" },
            { word: "people" },
            { word: "on" },
            { word: "the" },
            { word: "bus." },
          ],
          translation: "Há quarenta pessoas no ônibus.",
        },
        // Sentence 2
        {
          segments: [
            { word: "They" },
            { word: "come" },
            { word: "from" },
            { word: "Britain," },
            { word: "America," },
            { word: "France," },
            { word: "Italy" },
            { word: "and" },
            { word: "Holland." },
          ],
          translation: "Eles vêm da Grã-Bretanha, dos Estados Unidos, da França, da Itália e da Holanda.",
        },
        // Sentence 3
        {
          segments: [
            { word: "At" },
            { word: "Troy" },
            { word: "they" },
            { word: "all" },
            { word: "have" },
            { word: "lunch." },
          ],
          translation: "Em Troia, todos almoçam.",
        },
        // Sentence 4
        {
          segments: [
            { word: "Then" },
            { word: "they" },
            { word: "start" },
            { word: "to" },
            { word: "look" },
            { word: "at" },
            { word: "the" },
            { word: "old" },
            { word: "city." },
          ],
          translation: "Depois, começam a conhecer a cidade antiga.",
        },
        // Sentence 5
        {
          segments: [
            { word: "It" },
            { word: "is" },
            { word: "a" },
            { word: "very" },
            { word: "hot" },
            { word: "day." },
          ],
          translation: "Está um dia muito quente.",
        },
        // Sentence 6
        {
          segments: [
            { word: "After" },
            { word: "an" },
            { word: "hour," },
            { word: "Mark" },
            { word: "sits" },
            { word: "under" },
            { word: "a" },
            { word: "tree." },
          ],
          translation: "Depois de uma hora, Mark se senta debaixo de uma árvore.",
        },
        // Sentence 7
        {
          segments: [
            { word: "“I’m" },
            { word: "going" },
            { word: "to" },
            { word: "stop" },
            { word: "here" },
            { word: "for" },
            { word: "a" },
            { word: "moment,”" },
            { word: "he" },
            { word: "tells" },
            { word: "Fay." },
          ],
          translation: "“Vou ficar aqui um instante”, diz ele a Fay.",
        },
        // Sentence 8
        {
          segments: [
            { word: "“OK,”" },
            { word: "she" },
            { word: "answers." },
          ],
          translation: "“Está bem”, responde ela.",
        },
        // Sentence 9
        {
          segments: [
            { word: "Then" },
            { word: "Mark" },
            { word: "sees" },
            { word: "something" },
            { word: "on" },
            { word: "the" },
            { word: "ground." },
          ],
          translation: "Então, Mark vê algo no chão.",
        },
        // Sentence 10
        {
          segments: [
            { word: "“What’s" },
            { word: "that?”" },
            { word: "he" },
            { word: "thinks." },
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
      prose: `It is a flat, yellow stone. Mark picks it up. Then he starts to clean it with his hands. “But I know this stone,” he thinks. “It comes from ... from ...” Suddenly there is a white light in his eyes. Mark closes them. The light is strong. Now there is a loud wind in his ears. He cannot hear or see anything. “What’s happening?” he thinks.`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-3", [
        // Sentence 1
        {
          segments: [
            { word: "It" },
            { word: "is" },
            { word: "a" },
            { word: "flat," },
            { word: "yellow" },
            { word: "stone." },
          ],
          translation: "É uma pedra amarela e achatada.",
        },
        // Sentence 2
        {
          segments: [
            { word: "Mark" },
            { word: "picks" },
            { word: "it" },
            { word: "up." },
          ],
          translation: "Mark pega a pedra.",
        },
        // Sentence 3
        {
          segments: [
            { word: "Then" },
            { word: "he" },
            { word: "starts" },
            { word: "to" },
            { word: "clean" },
            { word: "it" },
            { word: "with" },
            { word: "his" },
            { word: "hands." },
          ],
          translation: "Depois, começa a limpá-la com as mãos.",
        },
        // Sentence 4
        {
          segments: [
            { word: "“But" },
            { word: "I" },
            { word: "know" },
            { word: "this" },
            { word: "stone,”" },
            { word: "he" },
            { word: "thinks." },
          ],
          translation: "“Mas eu conheço essa pedra”, pensa ele.",
        },
        // Sentence 5
        {
          segments: [
            { word: "“It" },
            { word: "comes" },
            { word: "from" },
            { word: "..." },
            { word: "from" },
            { word: "...”" },
          ],
          translation: "“Ela vem de... de...”",
        },
        // Sentence 6
        {
          segments: [
            { word: "Suddenly" },
            { word: "there" },
            { word: "is" },
            { word: "a" },
            { word: "white" },
            { word: "light" },
            { word: "in" },
            { word: "his" },
            { word: "eyes." },
          ],
          translation: "De repente, há uma luz branca em seus olhos.",
        },
        // Sentence 7
        {
          segments: [
            { word: "Mark" },
            { word: "closes" },
            { word: "them." },
          ],
          translation: "Mark fecha os olhos.",
        },
        // Sentence 8
        {
          segments: [
            { word: "The" },
            { word: "light" },
            { word: "is" },
            { word: "strong." },
          ],
          translation: "A luz é forte.",
        },
        // Sentence 9
        {
          segments: [
            { word: "Now" },
            { word: "there" },
            { word: "is" },
            { word: "a" },
            { word: "loud" },
            { word: "wind" },
            { word: "in" },
            { word: "his" },
            { word: "ears." },
          ],
          translation: "Agora, um vento forte e barulhento sopra em seus ouvidos.",
        },
        // Sentence 10
        {
          segments: [
            { word: "He" },
            { word: "cannot" },
            { word: "hear" },
            { word: "or" },
            { word: "see" },
            { word: "anything." },
          ],
          translation: "Ele não consegue ouvir nem ver nada.",
        },
        // Sentence 11
        {
          segments: [
            { word: "“What’s" },
            { word: "happening?”" },
            { word: "he" },
            { word: "thinks." },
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
      prose: `Ten seconds later the light and the wind stop. Mark opens his eyes. He is standing on a beach. He can see hundreds of ships and men. Behind him there is a beautiful city with high walls. “Where am I?” he thinks. “Where’s my family?” He puts the yellow stone in his pocket. Then one of the men says to him, “Boy! Come here!”`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-4", [
        // Sentence 1
        {
          segments: [
            { word: "Ten" },
            { word: "seconds" },
            { word: "later" },
            { word: "the" },
            { word: "light" },
            { word: "and" },
            { word: "the" },
            { word: "wind" },
            { word: "stop." },
          ],
          translation: "Dez segundos depois, a luz e o vento param.",
        },
        // Sentence 2
        {
          segments: [
            { word: "Mark" },
            { word: "opens" },
            { word: "his" },
            { word: "eyes." },
          ],
          translation: "Mark abre os olhos.",
        },
        // Sentence 3
        {
          segments: [
            { word: "He" },
            { word: "is" },
            { word: "standing" },
            { word: "on" },
            { word: "a" },
            { word: "beach." },
          ],
          translation: "Ele está em pé em uma praia.",
        },
        // Sentence 4
        {
          segments: [
            { word: "He" },
            { word: "can" },
            { word: "see" },
            { word: "hundreds" },
            { word: "of" },
            { word: "ships" },
            { word: "and" },
            { word: "men." },
          ],
          translation: "Ele consegue ver centenas de navios e homens.",
        },
        // Sentence 5
        {
          segments: [
            { word: "Behind" },
            { word: "him" },
            { word: "there" },
            { word: "is" },
            { word: "a" },
            { word: "beautiful" },
            { word: "city" },
            { word: "with" },
            { word: "high" },
            { word: "walls." },
          ],
          translation: "Atrás dele, há uma cidade linda com muralhas altas.",
        },
        // Sentence 6
        {
          segments: [
            { word: "“Where" },
            { word: "am" },
            { word: "I?”" },
            { word: "he" },
            { word: "thinks." },
          ],
          translation: "“Onde estou?”, pensa ele.",
        },
        // Sentence 7
        {
          segments: [
            { word: "“Where’s" },
            { word: "my" },
            { word: "family?”" },
          ],
          translation: "“Onde está a minha família?”",
        },
        // Sentence 8
        {
          segments: [
            { word: "He" },
            { word: "puts" },
            { word: "the" },
            { word: "yellow" },
            { word: "stone" },
            { word: "in" },
            { word: "his" },
            { word: "pocket." },
          ],
          translation: "Ele guarda a pedra amarela no bolso.",
        },
        // Sentence 9
        {
          segments: [
            { word: "Then" },
            { word: "one" },
            { word: "of" },
            { word: "the" },
            { word: "men" },
            { word: "says" },
            { word: "to" },
            { word: "him," },
            { word: "“Boy!" },
            { word: "Come" },
            { word: "here!”" },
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
      prose: `“Me?” Mark walks across the beach to a long, black ship. “Carry this,” the man says. He gives Mark a lot of wood. Then he gets off the ship. “Follow me,” he says. Mark follows him. The man is very tall and has a short, brown beard. “I don’t know your face,” he says. “Are you new here?” “Y-yes,” Mark answers. “That’s right. I’m new here.”`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-5", [
        // Sentence 1
        {
          segments: [
            { word: "“Me?”" },
          ],
          translation: "“Eu?”",
        },
        // Sentence 2
        {
          segments: [
            { word: "Mark" },
            { word: "walks" },
            { word: "across" },
            { word: "the" },
            { word: "beach" },
            { word: "to" },
            { word: "a" },
            { word: "long," },
            { word: "black" },
            { word: "ship." },
          ],
          translation: "Mark atravessa a praia até um navio comprido e preto.",
        },
        // Sentence 3
        {
          segments: [
            { word: "“Carry" },
            { word: "this,”" },
            { word: "the" },
            { word: "man" },
            { word: "says." },
          ],
          translation: "“Carregue isto”, diz o homem.",
        },
        // Sentence 4
        {
          segments: [
            { word: "He" },
            { word: "gives" },
            { word: "Mark" },
            { word: "a" },
            { word: "lot" },
            { word: "of" },
            { word: "wood." },
          ],
          translation: "Ele entrega muita madeira a Mark.",
        },
        // Sentence 5
        {
          segments: [
            { word: "Then" },
            { word: "he" },
            { word: "gets" },
            { word: "off" },
            { word: "the" },
            { word: "ship." },
          ],
          translation: "Depois, desce do navio.",
        },
        // Sentence 6
        {
          segments: [
            { word: "“Follow" },
            { word: "me,”" },
            { word: "he" },
            { word: "says." },
          ],
          translation: "“Siga-me”, diz ele.",
        },
        // Sentence 7
        {
          segments: [
            { word: "Mark" },
            { word: "follows" },
            { word: "him." },
          ],
          translation: "Mark o segue.",
        },
        // Sentence 8
        {
          segments: [
            { word: "The" },
            { word: "man" },
            { word: "is" },
            { word: "very" },
            { word: "tall" },
            { word: "and" },
            { word: "has" },
            { word: "a" },
            { word: "short," },
            { word: "brown" },
            { word: "beard." },
          ],
          translation: "O homem é muito alto e tem uma barba curta e castanha.",
        },
        // Sentence 9
        {
          segments: [
            { word: "“I" },
            { word: "don’t" },
            { word: "know" },
            { word: "your" },
            { word: "face,”" },
            { word: "he" },
            { word: "says." },
          ],
          translation: "“Não reconheço seu rosto”, diz ele.",
        },
        // Sentence 10
        {
          segments: [
            { word: "“Are" },
            { word: "you" },
            { word: "new" },
            { word: "here?”" },
          ],
          translation: "“Você é novo por aqui?”",
        },
        // Sentence 11
        {
          segments: [
            { word: "“Y-yes,”" },
            { word: "Mark" },
            { word: "answers." },
          ],
          translation: "“S-sim”, responde Mark.",
        },
        // Sentence 12
        {
          segments: [
            { word: "“That’s" },
            { word: "right." },
            { word: "I’m" },
            { word: "new" },
            { word: "here.”" },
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
      prose: `“My name is Andros,” says the man. He and Mark walk for another ten minutes. Then they climb a small hill. At the top Mark stops. There, in front of them, is a big wooden horse. Andros sees Mark’s face and smiles. “Well ... what do you think of it?” he asks. Mark does not answer, and Andros says, “This horse is going to win the war for us Greeks.”`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-6", [
        // Sentence 1
        {
          segments: [
            { word: "“My" },
            { word: "name" },
            { word: "is" },
            { word: "Andros,”" },
            { word: "says" },
            { word: "the" },
            { word: "man." },
          ],
          translation: "“Meu nome é Andros”, diz o homem.",
        },
        // Sentence 2
        {
          segments: [
            { word: "He" },
            { word: "and" },
            { word: "Mark" },
            { word: "walk" },
            { word: "for" },
            { word: "another" },
            { word: "ten" },
            { word: "minutes." },
          ],
          translation: "Ele e Mark caminham por mais dez minutos.",
        },
        // Sentence 3
        {
          segments: [
            { word: "Then" },
            { word: "they" },
            { word: "climb" },
            { word: "a" },
            { word: "small" },
            { word: "hill." },
          ],
          translation: "Depois, sobem uma pequena colina.",
        },
        // Sentence 4
        {
          segments: [
            { word: "At" },
            { word: "the" },
            { word: "top" },
            { word: "Mark" },
            { word: "stops." },
          ],
          translation: "No alto, Mark para.",
        },
        // Sentence 5
        {
          segments: [
            { word: "There," },
            { word: "in" },
            { word: "front" },
            { word: "of" },
            { word: "them," },
            { word: "is" },
            { word: "a" },
            { word: "big" },
            { word: "wooden" },
            { word: "horse." },
          ],
          translation: "Ali, diante deles, está um grande cavalo de madeira.",
        },
        // Sentence 6
        {
          segments: [
            { word: "Andros" },
            { word: "sees" },
            { word: "Mark’s" },
            { word: "face" },
            { word: "and" },
            { word: "smiles." },
          ],
          translation: "Andros vê o rosto de Mark e sorri.",
        },
        // Sentence 7
        {
          segments: [
            { word: "“Well" },
            { word: "..." },
            { word: "what" },
            { word: "do" },
            { word: "you" },
            { word: "think" },
            { word: "of" },
            { word: "it?”" },
            { word: "he" },
            { word: "asks." },
          ],
          translation: "“Então... o que você acha dele?”, pergunta ele.",
        },
        // Sentence 8
        {
          segments: [
            { word: "Mark" },
            { word: "does" },
            { word: "not" },
            { word: "answer," },
            { word: "and" },
            { word: "Andros" },
            { word: "says," },
            { word: "“This" },
            { word: "horse" },
            { word: "is" },
            { word: "going" },
            { word: "to" },
            { word: "win" },
            { word: "the" },
            { word: "war" },
            { word: "for" },
            { word: "us" },
            { word: "Greeks.”" },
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
      prose: `They walk down the hill. There are a lot of men working under the horse. One of them talks to Andros. “There’s a problem,” he says. “We can’t find a stone for the second eye. We must find one before tomorrow.” Mark looks at the horse’s one bright eye. Then he remembers the stone in his pocket. “Wait!” he says. “I think I can help you.”`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-7", [
        // Sentence 1
        {
          segments: [
            { word: "They" },
            { word: "walk" },
            { word: "down" },
            { word: "the" },
            { word: "hill." },
          ],
          translation: "Eles descem a colina.",
        },
        // Sentence 2
        {
          segments: [
            { word: "There" },
            { word: "are" },
            { word: "a" },
            { word: "lot" },
            { word: "of" },
            { word: "men" },
            { word: "working" },
            { word: "under" },
            { word: "the" },
            { word: "horse." },
          ],
          translation: "Há muitos homens trabalhando debaixo do cavalo.",
        },
        // Sentence 3
        {
          segments: [
            { word: "One" },
            { word: "of" },
            { word: "them" },
            { word: "talks" },
            { word: "to" },
            { word: "Andros." },
          ],
          translation: "Um deles fala com Andros.",
        },
        // Sentence 4
        {
          segments: [
            { word: "“There’s" },
            { word: "a" },
            { word: "problem,”" },
            { word: "he" },
            { word: "says." },
          ],
          translation: "“Há um problema”, diz ele.",
        },
        // Sentence 5
        {
          segments: [
            { word: "“We" },
            { word: "can’t" },
            { word: "find" },
            { word: "a" },
            { word: "stone" },
            { word: "for" },
            { word: "the" },
            { word: "second" },
            { word: "eye." },
            { word: "We" },
            { word: "must" },
            { word: "find" },
            { word: "one" },
            { word: "before" },
            { word: "tomorrow.”" },
          ],
          translation: "“Não conseguimos encontrar uma pedra para o segundo olho. Precisamos achar uma até amanhã.”",
        },
        // Sentence 6
        {
          segments: [
            { word: "Mark" },
            { word: "looks" },
            { word: "at" },
            { word: "the" },
            { word: "horse’s" },
            { word: "one" },
            { word: "bright" },
            { word: "eye." },
          ],
          translation: "Mark olha para o único olho brilhante do cavalo.",
        },
        // Sentence 7
        {
          segments: [
            { word: "Then" },
            { word: "he" },
            { word: "remembers" },
            { word: "the" },
            { word: "stone" },
            { word: "in" },
            { word: "his" },
            { word: "pocket." },
          ],
          translation: "Então, ele se lembra da pedra no bolso.",
        },
        // Sentence 8
        {
          segments: [
            { word: "“Wait!”" },
            { word: "he" },
            { word: "says." },
          ],
          translation: "“Espere!”, diz ele.",
        },
        // Sentence 9
        {
          segments: [
            { word: "“I" },
            { word: "think" },
            { word: "I" },
            { word: "can" },
            { word: "help" },
            { word: "you.”" },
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
      prose: `He takes the stone out of his pocket. “But how ...?!” says Andros. The man smiles. “That’s it. That’s it!” He looks at Mark. “What’s your name, boy?” Mark tells him. “He’s new here,” says Andros. “Ah!” The man is very happy. “Well ... we must thank him. I know. You can come with us in the horse tomorrow night.” Mark’s mouth opens. “Me?!”`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-8", [
        // Sentence 1
        {
          segments: [
            { word: "He" },
            { word: "takes" },
            { word: "the" },
            { word: "stone" },
            { word: "out" },
            { word: "of" },
            { word: "his" },
            { word: "pocket." },
          ],
          translation: "Ele tira a pedra do bolso.",
        },
        // Sentence 2
        {
          segments: [
            { word: "“But" },
            { word: "how" },
            { word: "...?!”" },
            { word: "says" },
            { word: "Andros." },
          ],
          translation: "“Mas como...?!”, diz Andros.",
        },
        // Sentence 3
        {
          segments: [
            { word: "The" },
            { word: "man" },
            { word: "smiles." },
          ],
          translation: "O homem sorri.",
        },
        // Sentence 4
        {
          segments: [
            { word: "“That’s" },
            { word: "it." },
            { word: "That’s" },
            { word: "it!”" },
          ],
          translation: "“É essa. É essa!”",
        },
        // Sentence 5
        {
          segments: [
            { word: "He" },
            { word: "looks" },
            { word: "at" },
            { word: "Mark." },
          ],
          translation: "Ele olha para Mark.",
        },
        // Sentence 6
        {
          segments: [
            { word: "“What’s" },
            { word: "your" },
            { word: "name," },
            { word: "boy?”" },
          ],
          translation: "“Qual é o seu nome, garoto?”",
        },
        // Sentence 7
        {
          segments: [
            { word: "Mark" },
            { word: "tells" },
            { word: "him." },
          ],
          translation: "Mark fala seu nome.",
        },
        // Sentence 8
        {
          segments: [
            { word: "“He’s" },
            { word: "new" },
            { word: "here,”" },
            { word: "says" },
            { word: "Andros." },
          ],
          translation: "“Ele é novo por aqui”, diz Andros.",
        },
        // Sentence 9
        {
          segments: [
            { word: "“Ah!”" },
          ],
          translation: "“Ah!”",
        },
        // Sentence 10
        {
          segments: [
            { word: "The" },
            { word: "man" },
            { word: "is" },
            { word: "very" },
            { word: "happy." },
          ],
          translation: "O homem está muito feliz.",
        },
        // Sentence 11
        {
          segments: [
            { word: "“Well" },
            { word: "..." },
            { word: "we" },
            { word: "must" },
            { word: "thank" },
            { word: "him." },
            { word: "I" },
            { word: "know." },
            { word: "You" },
            { word: "can" },
            { word: "come" },
            { word: "with" },
            { word: "us" },
            { word: "in" },
            { word: "the" },
            { word: "horse" },
            { word: "tomorrow" },
            { word: "night.”" },
          ],
          translation: "“Bem... precisamos agradecer a ele. Já sei. Você pode vir com a gente dentro do cavalo amanhã à noite.”",
        },
        // Sentence 12
        {
          segments: [
            { word: "Mark’s" },
            { word: "mouth" },
            { word: "opens." },
          ],
          translation: "A boca de Mark se abre.",
        },
        // Sentence 13
        {
          segments: [
            { word: "“Me?!”" },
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
      prose: `That evening Mark sits near a big fire on the beach. There is an old woman beside him. Her name is Ana and she is a cook. She tells Mark lots of stories. Stories about Greece, the war, and the beautiful princess — Helen. In the end she goes to bed. “Goodbye, boy,” she says. “Come and see me again one day. Come and see me again.”`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-9", [
        // Sentence 1
        {
          segments: [
            { word: "That" },
            { word: "evening" },
            { word: "Mark" },
            { word: "sits" },
            { word: "near" },
            { word: "a" },
            { word: "big" },
            { word: "fire" },
            { word: "on" },
            { word: "the" },
            { word: "beach." },
          ],
          translation: "Naquela noite, Mark se senta perto de uma grande fogueira na praia.",
        },
        // Sentence 2
        {
          segments: [
            { word: "There" },
            { word: "is" },
            { word: "an" },
            { word: "old" },
            { word: "woman" },
            { word: "beside" },
            { word: "him." },
          ],
          translation: "Há uma senhora idosa ao lado dele.",
        },
        // Sentence 3
        {
          segments: [
            { word: "Her" },
            { word: "name" },
            { word: "is" },
            { word: "Ana" },
            { word: "and" },
            { word: "she" },
            { word: "is" },
            { word: "a" },
            { word: "cook." },
          ],
          translation: "O nome dela é Ana, e ela é cozinheira.",
        },
        // Sentence 4
        {
          segments: [
            { word: "She" },
            { word: "tells" },
            { word: "Mark" },
            { word: "lots" },
            { word: "of" },
            { word: "stories." },
          ],
          translation: "Ela conta muitas histórias para Mark.",
        },
        // Sentence 5
        {
          segments: [
            { word: "Stories" },
            { word: "about" },
            { word: "Greece," },
            { word: "the" },
            { word: "war," },
            { word: "and" },
            { word: "the" },
            { word: "beautiful" },
            { word: "princess" },
            { word: "—" },
            { word: "Helen." },
          ],
          translation: "Histórias sobre a Grécia, a guerra e a bela princesa — Helen.",
        },
        // Sentence 6
        {
          segments: [
            { word: "In" },
            { word: "the" },
            { word: "end" },
            { word: "she" },
            { word: "goes" },
            { word: "to" },
            { word: "bed." },
          ],
          translation: "Por fim, ela vai dormir.",
        },
        // Sentence 7
        {
          segments: [
            { word: "“Goodbye," },
            { word: "boy,”" },
            { word: "she" },
            { word: "says." },
          ],
          translation: "“Adeus, garoto”, diz ela.",
        },
        // Sentence 8
        {
          segments: [
            { word: "“Come" },
            { word: "and" },
            { word: "see" },
            { word: "me" },
            { word: "again" },
            { word: "one" },
            { word: "day." },
            { word: "Come" },
            { word: "and" },
            { word: "see" },
            { word: "me" },
            { word: "again.”" },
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
      prose: `Next morning the horse is ready. Greek soldiers pull it to the gates of Troy. Then they leave it there. Inside the horse there are forty Greeks. They wait all afternoon under the hot, yellow sun. Mark is sitting in the horse’s head. “What happens now?” he thinks. Suddenly the gates open. Trojan soldiers walk out. They pull the horse inside and shut the gates again.`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-10", [
        // Sentence 1
        {
          segments: [
            { word: "Next" },
            { word: "morning" },
            { word: "the" },
            { word: "horse" },
            { word: "is" },
            { word: "ready." },
          ],
          translation: "Na manhã seguinte, o cavalo está pronto.",
        },
        // Sentence 2
        {
          segments: [
            { word: "Greek" },
            { word: "soldiers" },
            { word: "pull" },
            { word: "it" },
            { word: "to" },
            { word: "the" },
            { word: "gates" },
            { word: "of" },
            { word: "Troy." },
          ],
          translation: "Soldados gregos o puxam até os portões de Troia.",
        },
        // Sentence 3
        {
          segments: [
            { word: "Then" },
            { word: "they" },
            { word: "leave" },
            { word: "it" },
            { word: "there." },
          ],
          translation: "Depois, o deixam ali.",
        },
        // Sentence 4
        {
          segments: [
            { word: "Inside" },
            { word: "the" },
            { word: "horse" },
            { word: "there" },
            { word: "are" },
            { word: "forty" },
            { word: "Greeks." },
          ],
          translation: "Dentro do cavalo há quarenta gregos.",
        },
        // Sentence 5
        {
          segments: [
            { word: "They" },
            { word: "wait" },
            { word: "all" },
            { word: "afternoon" },
            { word: "under" },
            { word: "the" },
            { word: "hot," },
            { word: "yellow" },
            { word: "sun." },
          ],
          translation: "Eles esperam a tarde toda sob o sol quente e amarelo.",
        },
        // Sentence 6
        {
          segments: [
            { word: "Mark" },
            { word: "is" },
            { word: "sitting" },
            { word: "in" },
            { word: "the" },
            { word: "horse’s" },
            { word: "head." },
          ],
          translation: "Mark está sentado na cabeça do cavalo.",
        },
        // Sentence 7
        {
          segments: [
            { word: "“What" },
            { word: "happens" },
            { word: "now?”" },
            { word: "he" },
            { word: "thinks." },
          ],
          translation: "“O que acontece agora?”, pensa ele.",
        },
        // Sentence 8
        {
          segments: [
            { word: "Suddenly" },
            { word: "the" },
            { word: "gates" },
            { word: "open." },
          ],
          translation: "De repente, os portões se abrem.",
        },
        // Sentence 9
        {
          segments: [
            { word: "Trojan" },
            { word: "soldiers" },
            { word: "walk" },
            { word: "out." },
          ],
          translation: "Soldados troianos saem.",
        },
        // Sentence 10
        {
          segments: [
            { word: "They" },
            { word: "pull" },
            { word: "the" },
            { word: "horse" },
            { word: "inside" },
            { word: "and" },
            { word: "shut" },
            { word: "the" },
            { word: "gates" },
            { word: "again." },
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
      prose: `Mark can hear the Trojans. “Why are the Greeks giving us this horse?” asks one. “Do you think they want to end the war?” “Yes! Look!” says a soldier on top of the city walls. “Their ships are leaving!” After that the Trojans eat, sing and dance all evening. Then they go to bed very late and Troy is quiet. At that moment the Greeks climb out of the horse.`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-11", [
        // Sentence 1
        {
          segments: [
            { word: "Mark" },
            { word: "can" },
            { word: "hear" },
            { word: "the" },
            { word: "Trojans." },
          ],
          translation: "Mark consegue ouvir os troianos.",
        },
        // Sentence 2
        {
          segments: [
            { word: "“Why" },
            { word: "are" },
            { word: "the" },
            { word: "Greeks" },
            { word: "giving" },
            { word: "us" },
            { word: "this" },
            { word: "horse?”" },
            { word: "asks" },
            { word: "one." },
          ],
          translation: "“Por que os gregos estão nos dando este cavalo?”, pergunta um deles.",
        },
        // Sentence 3
        {
          segments: [
            { word: "“Do" },
            { word: "you" },
            { word: "think" },
            { word: "they" },
            { word: "want" },
            { word: "to" },
            { word: "end" },
            { word: "the" },
            { word: "war?”" },
          ],
          translation: "“Vocês acham que eles querem acabar com a guerra?”",
        },
        // Sentence 4
        {
          segments: [
            { word: "“Yes!" },
            { word: "Look!”" },
            { word: "says" },
            { word: "a" },
            { word: "soldier" },
            { word: "on" },
            { word: "top" },
            { word: "of" },
            { word: "the" },
            { word: "city" },
            { word: "walls." },
          ],
          translation: "“Sim! Olhem!”, diz um soldado no alto das muralhas da cidade.",
        },
        // Sentence 5
        {
          segments: [
            { word: "“Their" },
            { word: "ships" },
            { word: "are" },
            { word: "leaving!”" },
          ],
          translation: "“Os navios deles estão indo embora!”",
        },
        // Sentence 6
        {
          segments: [
            { word: "After" },
            { word: "that" },
            { word: "the" },
            { word: "Trojans" },
            { word: "eat," },
            { word: "sing" },
            { word: "and" },
            { word: "dance" },
            { word: "all" },
            { word: "evening." },
          ],
          translation: "Depois disso, os troianos comem, cantam e dançam a noite toda.",
        },
        // Sentence 7
        {
          segments: [
            { word: "Then" },
            { word: "they" },
            { word: "go" },
            { word: "to" },
            { word: "bed" },
            { word: "very" },
            { word: "late" },
            { word: "and" },
            { word: "Troy" },
            { word: "is" },
            { word: "quiet." },
          ],
          translation: "Depois, vão dormir muito tarde, e Troia fica em silêncio.",
        },
        // Sentence 8
        {
          segments: [
            { word: "At" },
            { word: "that" },
            { word: "moment" },
            { word: "the" },
            { word: "Greeks" },
            { word: "climb" },
            { word: "out" },
            { word: "of" },
            { word: "the" },
            { word: "horse." },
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
      prose: `Four men go to the gates and open them. A minute later there are thousands of Greek soldiers in the city. They and their ships are back! They run from one building to another. In five minutes Troy is on fire. Mark watches all this. Suddenly he sees a beautiful woman. She is running along the city walls. “It’s Helen,” he thinks, “Helen of Troy!”`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-12", [
        // Sentence 1
        {
          segments: [
            { word: "Four" },
            { word: "men" },
            { word: "go" },
            { word: "to" },
            { word: "the" },
            { word: "gates" },
            { word: "and" },
            { word: "open" },
            { word: "them." },
          ],
          translation: "Quatro homens vão até os portões e os abrem.",
        },
        // Sentence 2
        {
          segments: [
            { word: "A" },
            { word: "minute" },
            { word: "later" },
            { word: "there" },
            { word: "are" },
            { word: "thousands" },
            { word: "of" },
            { word: "Greek" },
            { word: "soldiers" },
            { word: "in" },
            { word: "the" },
            { word: "city." },
          ],
          translation: "Um minuto depois, há milhares de soldados gregos na cidade.",
        },
        // Sentence 3
        {
          segments: [
            { word: "They" },
            { word: "and" },
            { word: "their" },
            { word: "ships" },
            { word: "are" },
            { word: "back!" },
          ],
          translation: "Eles e seus navios estão de volta!",
        },
        // Sentence 4
        {
          segments: [
            { word: "They" },
            { word: "run" },
            { word: "from" },
            { word: "one" },
            { word: "building" },
            { word: "to" },
            { word: "another." },
          ],
          translation: "Eles correm de um prédio a outro.",
        },
        // Sentence 5
        {
          segments: [
            { word: "In" },
            { word: "five" },
            { word: "minutes" },
            { word: "Troy" },
            { word: "is" },
            { word: "on" },
            { word: "fire." },
          ],
          translation: "Em cinco minutos, Troia está em chamas.",
        },
        // Sentence 6
        {
          segments: [
            { word: "Mark" },
            { word: "watches" },
            { word: "all" },
            { word: "this." },
          ],
          translation: "Mark observa tudo isso.",
        },
        // Sentence 7
        {
          segments: [
            { word: "Suddenly" },
            { word: "he" },
            { word: "sees" },
            { word: "a" },
            { word: "beautiful" },
            { word: "woman." },
          ],
          translation: "De repente, ele vê uma mulher linda.",
        },
        // Sentence 8
        {
          segments: [
            { word: "She" },
            { word: "is" },
            { word: "running" },
            { word: "along" },
            { word: "the" },
            { word: "city" },
            { word: "walls." },
          ],
          translation: "Ela corre pelas muralhas da cidade.",
        },
        // Sentence 9
        {
          segments: [
            { word: "“It’s" },
            { word: "Helen,”" },
            { word: "he" },
            { word: "thinks," },
            { word: "“Helen" },
            { word: "of" },
            { word: "Troy!”" },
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
      prose: `At that moment Andros says, “Follow me, boy.” He runs down a small street very fast. Mark follows, but the street is full of smoke. After a minute he cannot see anything. “Andros!” he says. “Where are you?” Then suddenly two Trojans with swords come out of the smoke. Mark looks at them. “Please don’t kill me,” he says. “Don’t kill me! Please!”`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-13", [
        // Sentence 1
        {
          segments: [
            { word: "At" },
            { word: "that" },
            { word: "moment" },
            { word: "Andros" },
            { word: "says," },
            { word: "“Follow" },
            { word: "me," },
            { word: "boy.”" },
          ],
          translation: "Nesse momento, Andros diz: “Siga-me, garoto.”",
        },
        // Sentence 2
        {
          segments: [
            { word: "He" },
            { word: "runs" },
            { word: "down" },
            { word: "a" },
            { word: "small" },
            { word: "street" },
            { word: "very" },
            { word: "fast." },
          ],
          translation: "Ele corre por uma rua estreita, bem rápido.",
        },
        // Sentence 3
        {
          segments: [
            { word: "Mark" },
            { word: "follows," },
            { word: "but" },
            { word: "the" },
            { word: "street" },
            { word: "is" },
            { word: "full" },
            { word: "of" },
            { word: "smoke." },
          ],
          translation: "Mark o segue, mas a rua está cheia de fumaça.",
        },
        // Sentence 4
        {
          segments: [
            { word: "After" },
            { word: "a" },
            { word: "minute" },
            { word: "he" },
            { word: "cannot" },
            { word: "see" },
            { word: "anything." },
          ],
          translation: "Depois de um minuto, ele não consegue ver nada.",
        },
        // Sentence 5
        {
          segments: [
            { word: "“Andros!”" },
            { word: "he" },
            { word: "says." },
          ],
          translation: "“Andros!”, diz ele.",
        },
        // Sentence 6
        {
          segments: [
            { word: "“Where" },
            { word: "are" },
            { word: "you?”" },
          ],
          translation: "“Onde você está?”",
        },
        // Sentence 7
        {
          segments: [
            { word: "Then" },
            { word: "suddenly" },
            { word: "two" },
            { word: "Trojans" },
            { word: "with" },
            { word: "swords" },
            { word: "come" },
            { word: "out" },
            { word: "of" },
            { word: "the" },
            { word: "smoke." },
          ],
          translation: "Então, de repente, dois troianos com espadas saem da fumaça.",
        },
        // Sentence 8
        {
          segments: [
            { word: "Mark" },
            { word: "looks" },
            { word: "at" },
            { word: "them." },
          ],
          translation: "Mark olha para eles.",
        },
        // Sentence 9
        {
          segments: [
            { word: "“Please" },
            { word: "don’t" },
            { word: "kill" },
            { word: "me,”" },
            { word: "he" },
            { word: "says." },
          ],
          translation: "“Por favor, não me matem”, diz ele.",
        },
        // Sentence 10
        {
          segments: [
            { word: "“Don’t" },
            { word: "kill" },
            { word: "me!" },
            { word: "Please!”" },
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
      prose: `“Mark! Mark! It’s 4 o’clock. The bus is leaving in a minute.” Fay is looking down at Mark. After a moment he suddenly wakes up. “What?” he asks. “The bus is leaving,” Fay says again. Then she asks, “Are you OK? Your face is white. And what’s that dirty stone?” Mark looks at the yellow stone in his hand. “This? Oh ... it’s nothing,” he says.`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-14", [
        // Sentence 1
        {
          segments: [
            { word: "“Mark!" },
            { word: "Mark!" },
            { word: "It’s" },
            { word: "4" },
            { word: "o’clock." },
            { word: "The" },
            { word: "bus" },
            { word: "is" },
            { word: "leaving" },
            { word: "in" },
            { word: "a" },
            { word: "minute.”" },
          ],
          translation: "“Mark! Mark! São 4 horas. O ônibus sai daqui a um minuto.”",
        },
        // Sentence 2
        {
          segments: [
            { word: "Fay" },
            { word: "is" },
            { word: "looking" },
            { word: "down" },
            { word: "at" },
            { word: "Mark." },
          ],
          translation: "Fay está olhando para Mark lá de cima.",
        },
        // Sentence 3
        {
          segments: [
            { word: "After" },
            { word: "a" },
            { word: "moment" },
            { word: "he" },
            { word: "suddenly" },
            { word: "wakes" },
            { word: "up." },
          ],
          translation: "Depois de um instante, ele acorda de sobressalto.",
        },
        // Sentence 4
        {
          segments: [
            { word: "“What?”" },
            { word: "he" },
            { word: "asks." },
          ],
          translation: "“O quê?”, pergunta ele.",
        },
        // Sentence 5
        {
          segments: [
            { word: "“The" },
            { word: "bus" },
            { word: "is" },
            { word: "leaving,”" },
            { word: "Fay" },
            { word: "says" },
            { word: "again." },
          ],
          translation: "“O ônibus vai sair”, diz Fay de novo.",
        },
        // Sentence 6
        {
          segments: [
            { word: "Then" },
            { word: "she" },
            { word: "asks," },
            { word: "“Are" },
            { word: "you" },
            { word: "OK?" },
            { word: "Your" },
            { word: "face" },
            { word: "is" },
            { word: "white." },
            { word: "And" },
            { word: "what’s" },
            { word: "that" },
            { word: "dirty" },
            { word: "stone?”" },
          ],
          translation: "Depois, ela pergunta: “Você está bem? Seu rosto está branco. E que pedra suja é essa?”",
        },
        // Sentence 7
        {
          segments: [
            { word: "Mark" },
            { word: "looks" },
            { word: "at" },
            { word: "the" },
            { word: "yellow" },
            { word: "stone" },
            { word: "in" },
            { word: "his" },
            { word: "hand." },
          ],
          translation: "Mark olha para a pedra amarela em sua mão.",
        },
        // Sentence 8
        {
          segments: [
            { word: "“This?" },
            { word: "Oh" },
            { word: "..." },
            { word: "it’s" },
            { word: "nothing,”" },
            { word: "he" },
            { word: "says." },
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
      prose: `Mark stands up. He sees an old woman. She has lots of small wooden horses in a basket. “Do you want one, boy?” she asks. “Yes. Why not?” Mark buys a horse and looks at the woman. “No. It can’t be,” he thinks. He walks to the bus. Behind him the old woman smiles. “Goodbye, boy,” she says. “Come and see me again one day. Come and see me again.”`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-15", [
        // Sentence 1
        {
          segments: [
            { word: "Mark" },
            { word: "stands" },
            { word: "up." },
          ],
          translation: "Mark se levanta.",
        },
        // Sentence 2
        {
          segments: [
            { word: "He" },
            { word: "sees" },
            { word: "an" },
            { word: "old" },
            { word: "woman." },
          ],
          translation: "Ele vê uma senhora idosa.",
        },
        // Sentence 3
        {
          segments: [
            { word: "She" },
            { word: "has" },
            { word: "lots" },
            { word: "of" },
            { word: "small" },
            { word: "wooden" },
            { word: "horses" },
            { word: "in" },
            { word: "a" },
            { word: "basket." },
          ],
          translation: "Ela tem muitos cavalinhos de madeira em uma cesta.",
        },
        // Sentence 4
        {
          segments: [
            { word: "“Do" },
            { word: "you" },
            { word: "want" },
            { word: "one," },
            { word: "boy?”" },
            { word: "she" },
            { word: "asks." },
          ],
          translation: "“Quer um, garoto?”, pergunta ela.",
        },
        // Sentence 5
        {
          segments: [
            { word: "“Yes." },
            { word: "Why" },
            { word: "not?”" },
          ],
          translation: "“Sim. Por que não?”",
        },
        // Sentence 6
        {
          segments: [
            { word: "Mark" },
            { word: "buys" },
            { word: "a" },
            { word: "horse" },
            { word: "and" },
            { word: "looks" },
            { word: "at" },
            { word: "the" },
            { word: "woman." },
          ],
          translation: "Mark compra um cavalo e olha para a mulher.",
        },
        // Sentence 7
        {
          segments: [
            { word: "“No." },
            { word: "It" },
            { word: "can’t" },
            { word: "be,”" },
            { word: "he" },
            { word: "thinks." },
          ],
          translation: "“Não. Não pode ser”, pensa ele.",
        },
        // Sentence 8
        {
          segments: [
            { word: "He" },
            { word: "walks" },
            { word: "to" },
            { word: "the" },
            { word: "bus." },
          ],
          translation: "Ele caminha até o ônibus.",
        },
        // Sentence 9
        {
          segments: [
            { word: "Behind" },
            { word: "him" },
            { word: "the" },
            { word: "old" },
            { word: "woman" },
            { word: "smiles." },
          ],
          translation: "Atrás dele, a senhora idosa sorri.",
        },
        // Sentence 10
        {
          segments: [
            { word: "“Goodbye," },
            { word: "boy,”" },
            { word: "she" },
            { word: "says." },
          ],
          translation: "“Adeus, garoto”, diz ela.",
        },
        // Sentence 11
        {
          segments: [
            { word: "“Come" },
            { word: "and" },
            { word: "see" },
            { word: "me" },
            { word: "again" },
            { word: "one" },
            { word: "day." },
            { word: "Come" },
            { word: "and" },
            { word: "see" },
            { word: "me" },
            { word: "again.”" },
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
