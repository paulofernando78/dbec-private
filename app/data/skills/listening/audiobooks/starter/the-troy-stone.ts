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
            { text: "The Jackson family", start: 0 },
            { text: "are on holiday", start: 2.01 },
            { text: "in Turkey.", start: 3.78 },
          ],
          translation: "A família Jackson está de férias na Turquia.",
        },
        // Sentence 2
        {
          segments: [
            { text: "They are staying", start: 0 },
            { text: "at a big", start: 1.89 },
            { text: "hotel in Istanbul.", start: 3.3 },
          ],
          translation: "Estão hospedados em um grande hotel em Istambul.",
        },
        // Sentence 3
        {
          segments: [
            { text: "Mark (13), his", start: 0 },
            { text: "sister Fay (12)", start: 2.19 },
            { text: "and their parents", start: 4.5 },
            { text: "like Turkey.", start: 6.45 },
          ],
          translation: "Mark (13 anos), sua irmã Fay (12 anos) e os pais deles gostam da Turquia.",
        },
        // Sentence 4
        {
          segments: [
            { text: "It is beautiful,", start: 0 },
            { text: "the weather is", start: 2.23 },
            { text: "hot and the", start: 4 },
            { text: "food is good.", start: 5.59 },
          ],
          translation: "O lugar é lindo, o tempo está quente e a comida é boa.",
        },
        // Sentence 5
        {
          segments: [
            { text: "There is a", start: 0 },
            { text: "lot to see,", start: 1.53 },
            { text: "too.", start: 3.46 },
          ],
          translation: "Também há muita coisa para ver.",
        },
        // Sentence 6
        {
          segments: [
            { text: "Today they are", start: 0 },
            { text: "visiting the city", start: 1.77 },
            { text: "of Troy.", start: 3.72 },
          ],
          translation: "Hoje eles estão visitando a cidade de Troia.",
        },
        // Sentence 7
        {
          segments: [
            { text: "It is 9", start: 0 },
            { text: "o’clock in the", start: 1.65 },
            { text: "morning.", start: 3.36 },
          ],
          translation: "São 9 horas da manhã.",
        },
        // Sentence 8
        {
          segments: [
            { text: "They are getting", start: 0 },
            { text: "on a bus", start: 1.89 },
            { text: "in front of", start: 3.3 },
            { text: "their hotel.", start: 4.89 },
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
            { text: "There are forty", start: 0 },
            { text: "people on the", start: 1.83 },
            { text: "bus.", start: 3.54 },
          ],
          translation: "Há quarenta pessoas no ônibus.",
        },
        // Sentence 2
        {
          segments: [
            { text: "They come from", start: 0 },
            { text: "Britain, America, France,", start: 1.77 },
            { text: "Italy and Holland.", start: 4.42 },
          ],
          translation: "Eles vêm da Grã-Bretanha, dos Estados Unidos, da França, da Itália e da Holanda.",
        },
        // Sentence 3
        {
          segments: [
            { text: "At Troy they", start: 0 },
            { text: "all have lunch.", start: 1.65 },
          ],
          translation: "Em Troia, todos almoçam.",
        },
        // Sentence 4
        {
          segments: [
            { text: "Then they start", start: 0 },
            { text: "to look at", start: 1.83 },
            { text: "the old city.", start: 3.36 },
          ],
          translation: "Depois, começam a conhecer a cidade antiga.",
        },
        // Sentence 5
        {
          segments: [
            { text: "It is a", start: 0 },
            { text: "very hot day.", start: 1.35 },
          ],
          translation: "Está um dia muito quente.",
        },
        // Sentence 6
        {
          segments: [
            { text: "After an hour,", start: 0 },
            { text: "Mark sits under", start: 2.11 },
            { text: "a tree.", start: 3.94 },
          ],
          translation: "Depois de uma hora, Mark se senta debaixo de uma árvore.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“I’m going to", start: 0 },
            { text: "stop here for", start: 1.59 },
            { text: "a moment,” he", start: 3.3 },
            { text: "tells Fay.", start: 4.89 },
          ],
          translation: "“Vou ficar aqui um instante”, diz ele a Fay.",
        },
        // Sentence 8
        {
          segments: [
            { text: "“OK,” she answers.", start: 0 },
          ],
          translation: "“Está bem”, responde ela.",
        },
        // Sentence 9
        {
          segments: [
            { text: "Then Mark sees", start: 0 },
            { text: "something on the", start: 1.77 },
            { text: "ground.", start: 3.66 },
          ],
          translation: "Então, Mark vê algo no chão.",
        },
        // Sentence 10
        {
          segments: [
            { text: "“What’s that?” he", start: 0 },
            { text: "thinks.", start: 1.71 },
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
            { text: "It is a", start: 0 },
            { text: "flat, yellow stone.", start: 1.35 },
          ],
          translation: "É uma pedra amarela e achatada.",
        },
        // Sentence 2
        {
          segments: [
            { text: "Mark picks it", start: 0 },
            { text: "up.", start: 1.71 },
          ],
          translation: "Mark pega a pedra.",
        },
        // Sentence 3
        {
          segments: [
            { text: "Then he starts", start: 0 },
            { text: "to clean it", start: 1.77 },
            { text: "with his hands.", start: 3.36 },
          ],
          translation: "Depois, começa a limpá-la com as mãos.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“But I know", start: 0 },
            { text: "this stone,” he", start: 1.53 },
            { text: "thinks.", start: 3.24 },
          ],
          translation: "“Mas eu conheço essa pedra”, pensa ele.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“It comes from", start: 0 },
            { text: "... from ...”", start: 1.71 },
          ],
          translation: "“Ela vem de... de...”",
        },
        // Sentence 6
        {
          segments: [
            { text: "Suddenly there is", start: 0 },
            { text: "a white light", start: 1.95 },
            { text: "in his eyes.", start: 3.66 },
          ],
          translation: "De repente, há uma luz branca em seus olhos.",
        },
        // Sentence 7
        {
          segments: [
            { text: "Mark closes them.", start: 0 },
          ],
          translation: "Mark fecha os olhos.",
        },
        // Sentence 8
        {
          segments: [
            { text: "The light is", start: 0 },
            { text: "strong.", start: 1.65 },
          ],
          translation: "A luz é forte.",
        },
        // Sentence 9
        {
          segments: [
            { text: "Now there is", start: 0 },
            { text: "a loud wind", start: 1.65 },
            { text: "in his ears.", start: 3.24 },
          ],
          translation: "Agora, um vento forte e barulhento sopra em seus ouvidos.",
        },
        // Sentence 10
        {
          segments: [
            { text: "He cannot hear", start: 0 },
            { text: "or see anything.", start: 1.77 },
          ],
          translation: "Ele não consegue ouvir nem ver nada.",
        },
        // Sentence 11
        {
          segments: [
            { text: "“What’s happening?” he", start: 0 },
            { text: "thinks.", start: 2.01 },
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
            { text: "Ten seconds later", start: 0 },
            { text: "the light and", start: 1.95 },
            { text: "the wind stop.", start: 3.66 },
          ],
          translation: "Dez segundos depois, a luz e o vento param.",
        },
        // Sentence 2
        {
          segments: [
            { text: "Mark opens his", start: 0 },
            { text: "eyes.", start: 1.77 },
          ],
          translation: "Mark abre os olhos.",
        },
        // Sentence 3
        {
          segments: [
            { text: "He is standing", start: 0 },
            { text: "on a beach.", start: 1.77 },
          ],
          translation: "Ele está em pé em uma praia.",
        },
        // Sentence 4
        {
          segments: [
            { text: "He can see", start: 0 },
            { text: "hundreds of ships", start: 1.53 },
            { text: "and men.", start: 3.48 },
          ],
          translation: "Ele consegue ver centenas de navios e homens.",
        },
        // Sentence 5
        {
          segments: [
            { text: "Behind him there", start: 0 },
            { text: "is a beautiful", start: 1.89 },
            { text: "city with high", start: 3.66 },
            { text: "walls.", start: 5.43 },
          ],
          translation: "Atrás dele, há uma cidade linda com muralhas altas.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“Where am I?”", start: 0 },
            { text: "he thinks.", start: 1.53 },
          ],
          translation: "“Onde estou?”, pensa ele.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“Where’s my family?”", start: 0 },
          ],
          translation: "“Onde está a minha família?”",
        },
        // Sentence 8
        {
          segments: [
            { text: "He puts the", start: 0 },
            { text: "yellow stone in", start: 1.59 },
            { text: "his pocket.", start: 3.42 },
          ],
          translation: "Ele guarda a pedra amarela no bolso.",
        },
        // Sentence 9
        {
          segments: [
            { text: "Then one of", start: 0 },
            { text: "the men says", start: 1.59 },
            { text: "to him, “Boy!", start: 3.24 },
            { text: "Come here!”", start: 5.12 },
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
            { text: "“Me?”", start: 0 },
          ],
          translation: "“Eu?”",
        },
        // Sentence 2
        {
          segments: [
            { text: "Mark walks across", start: 0 },
            { text: "the beach to", start: 1.95 },
            { text: "a long, black", start: 3.6 },
            { text: "ship.", start: 5.25 },
          ],
          translation: "Mark atravessa a praia até um navio comprido e preto.",
        },
        // Sentence 3
        {
          segments: [
            { text: "“Carry this,” the", start: 0 },
            { text: "man says.", start: 1.77 },
          ],
          translation: "“Carregue isto”, diz o homem.",
        },
        // Sentence 4
        {
          segments: [
            { text: "He gives Mark", start: 0 },
            { text: "a lot of", start: 1.71 },
            { text: "wood.", start: 3.12 },
          ],
          translation: "Ele entrega muita madeira a Mark.",
        },
        // Sentence 5
        {
          segments: [
            { text: "Then he gets", start: 0 },
            { text: "off the ship.", start: 1.65 },
          ],
          translation: "Depois, desce do navio.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“Follow me,” he", start: 0 },
            { text: "says.", start: 1.65 },
          ],
          translation: "“Siga-me”, diz ele.",
        },
        // Sentence 7
        {
          segments: [
            { text: "Mark follows him.", start: 0 },
          ],
          translation: "Mark o segue.",
        },
        // Sentence 8
        {
          segments: [
            { text: "The man is", start: 0 },
            { text: "very tall and", start: 1.53 },
            { text: "has a short,", start: 3.24 },
            { text: "brown beard.", start: 5.23 },
          ],
          translation: "O homem é muito alto e tem uma barba curta e castanha.",
        },
        // Sentence 9
        {
          segments: [
            { text: "“I don’t know", start: 0 },
            { text: "your face,” he", start: 1.59 },
            { text: "says.", start: 3.24 },
          ],
          translation: "“Não reconheço seu rosto”, diz ele.",
        },
        // Sentence 10
        {
          segments: [
            { text: "“Are you new", start: 0 },
            { text: "here?”", start: 1.59 },
          ],
          translation: "“Você é novo por aqui?”",
        },
        // Sentence 11
        {
          segments: [
            { text: "“Y-yes,” Mark answers.", start: 0 },
          ],
          translation: "“S-sim”, responde Mark.",
        },
        // Sentence 12
        {
          segments: [
            { text: "“That’s right. I’m", start: 0 },
            { text: "new here.”", start: 1.77 },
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
            { text: "“My name is", start: 0 },
            { text: "Andros,” says the", start: 1.53 },
            { text: "man.", start: 3.36 },
          ],
          translation: "“Meu nome é Andros”, diz o homem.",
        },
        // Sentence 2
        {
          segments: [
            { text: "He and Mark", start: 0 },
            { text: "walk for another", start: 1.59 },
            { text: "ten minutes.", start: 3.48 },
          ],
          translation: "Ele e Mark caminham por mais dez minutos.",
        },
        // Sentence 3
        {
          segments: [
            { text: "Then they climb", start: 0 },
            { text: "a small hill.", start: 1.83 },
          ],
          translation: "Depois, sobem uma pequena colina.",
        },
        // Sentence 4
        {
          segments: [
            { text: "At the top", start: 0 },
            { text: "Mark stops.", start: 1.53 },
          ],
          translation: "No alto, Mark para.",
        },
        // Sentence 5
        {
          segments: [
            { text: "There, in front", start: 0 },
            { text: "of them, is", start: 1.77 },
            { text: "a big wooden", start: 3.3 },
            { text: "horse.", start: 4.95 },
          ],
          translation: "Ali, diante deles, está um grande cavalo de madeira.",
        },
        // Sentence 6
        {
          segments: [
            { text: "Andros sees Mark’s", start: 0 },
            { text: "face and smiles.", start: 1.95 },
          ],
          translation: "Andros vê o rosto de Mark e sorri.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“Well ... what", start: 0 },
            { text: "do you think", start: 1.53 },
            { text: "of it?” he", start: 3.18 },
            { text: "asks.", start: 4.59 },
          ],
          translation: "“Então... o que você acha dele?”, pergunta ele.",
        },
        // Sentence 8
        {
          segments: [
            { text: "Mark does not", start: 0 },
            { text: "answer, and Andros", start: 1.71 },
            { text: "says, “This horse", start: 3.66 },
            { text: "is going to", start: 5.49 },
            { text: "win the war", start: 7.08 },
            { text: "for us Greeks.”", start: 8.67 },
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
            { text: "They walk down", start: 0 },
            { text: "the hill.", start: 1.77 },
          ],
          translation: "Eles descem a colina.",
        },
        // Sentence 2
        {
          segments: [
            { text: "There are a", start: 0 },
            { text: "lot of men", start: 1.59 },
            { text: "working under the", start: 3.12 },
            { text: "horse.", start: 5.07 },
          ],
          translation: "Há muitos homens trabalhando debaixo do cavalo.",
        },
        // Sentence 3
        {
          segments: [
            { text: "One of them", start: 0 },
            { text: "talks to Andros.", start: 1.59 },
          ],
          translation: "Um deles fala com Andros.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“There’s a problem,”", start: 0 },
            { text: "he says.", start: 1.89 },
          ],
          translation: "“Há um problema”, diz ele.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“We can’t find", start: 0 },
            { text: "a stone for", start: 1.65 },
            { text: "the second eye.", start: 3.24 },
            { text: "We must find", start: 5.36 },
            { text: "one before tomorrow.”", start: 7.01 },
          ],
          translation: "“Não conseguimos encontrar uma pedra para o segundo olho. Precisamos achar uma até amanhã.”",
        },
        // Sentence 6
        {
          segments: [
            { text: "Mark looks at", start: 0 },
            { text: "the horse’s one", start: 1.71 },
            { text: "bright eye.", start: 3.48 },
          ],
          translation: "Mark olha para o único olho brilhante do cavalo.",
        },
        // Sentence 7
        {
          segments: [
            { text: "Then he remembers", start: 0 },
            { text: "the stone in", start: 1.95 },
            { text: "his pocket.", start: 3.6 },
          ],
          translation: "Então, ele se lembra da pedra no bolso.",
        },
        // Sentence 8
        {
          segments: [
            { text: "“Wait!” he says.", start: 0 },
          ],
          translation: "“Espere!”, diz ele.",
        },
        // Sentence 9
        {
          segments: [
            { text: "“I think I", start: 0 },
            { text: "can help you.”", start: 1.47 },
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
            { text: "He takes the", start: 0 },
            { text: "stone out of", start: 1.65 },
            { text: "his pocket.", start: 3.3 },
          ],
          translation: "Ele tira a pedra do bolso.",
        },
        // Sentence 2
        {
          segments: [
            { text: "“But how ...?!”", start: 0 },
            { text: "says Andros.", start: 1.41 },
          ],
          translation: "“Mas como...?!”, diz Andros.",
        },
        // Sentence 3
        {
          segments: [
            { text: "The man smiles.", start: 0 },
          ],
          translation: "O homem sorri.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“That’s it. That’s", start: 0 },
            { text: "it!”", start: 1.77 },
          ],
          translation: "“É essa. É essa!”",
        },
        // Sentence 5
        {
          segments: [
            { text: "He looks at", start: 0 },
            { text: "Mark.", start: 1.59 },
          ],
          translation: "Ele olha para Mark.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“What’s your name,", start: 0 },
            { text: "boy?”", start: 2.23 },
          ],
          translation: "“Qual é o seu nome, garoto?”",
        },
        // Sentence 7
        {
          segments: [
            { text: "Mark tells him.", start: 0 },
          ],
          translation: "Mark fala seu nome.",
        },
        // Sentence 8
        {
          segments: [
            { text: "“He’s new here,”", start: 0 },
            { text: "says Andros.", start: 1.65 },
          ],
          translation: "“Ele é novo por aqui”, diz Andros.",
        },
        // Sentence 9
        {
          segments: [
            { text: "“Ah!”", start: 0 },
          ],
          translation: "“Ah!”",
        },
        // Sentence 10
        {
          segments: [
            { text: "The man is", start: 0 },
            { text: "very happy.", start: 1.53 },
          ],
          translation: "O homem está muito feliz.",
        },
        // Sentence 11
        {
          segments: [
            { text: "“Well ... we", start: 0 },
            { text: "must thank him.", start: 1.41 },
            { text: "I know. You", start: 3.53 },
            { text: "can come with", start: 5.06 },
            { text: "us in the", start: 6.77 },
            { text: "horse tomorrow night.”", start: 8.24 },
          ],
          translation: "“Bem... precisamos agradecer a ele. Já sei. Você pode vir com a gente dentro do cavalo amanhã à noite.”",
        },
        // Sentence 12
        {
          segments: [
            { text: "Mark’s mouth opens.", start: 0 },
          ],
          translation: "A boca de Mark se abre.",
        },
        // Sentence 13
        {
          segments: [
            { text: "“Me?!”", start: 0 },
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
            { text: "That evening Mark", start: 0 },
            { text: "sits near a", start: 1.95 },
            { text: "big fire on", start: 3.54 },
            { text: "the beach.", start: 5.13 },
          ],
          translation: "Naquela noite, Mark se senta perto de uma grande fogueira na praia.",
        },
        // Sentence 2
        {
          segments: [
            { text: "There is an", start: 0 },
            { text: "old woman beside", start: 1.59 },
            { text: "him.", start: 3.48 },
          ],
          translation: "Há uma senhora idosa ao lado dele.",
        },
        // Sentence 3
        {
          segments: [
            { text: "Her name is", start: 0 },
            { text: "Ana and she", start: 1.59 },
            { text: "is a cook.", start: 3.18 },
          ],
          translation: "O nome dela é Ana, e ela é cozinheira.",
        },
        // Sentence 4
        {
          segments: [
            { text: "She tells Mark", start: 0 },
            { text: "lots of stories.", start: 1.77 },
          ],
          translation: "Ela conta muitas histórias para Mark.",
        },
        // Sentence 5
        {
          segments: [
            { text: "Stories about Greece,", start: 0 },
            { text: "the war, and", start: 2.53 },
            { text: "the beautiful princess", start: 4.12 },
            { text: "— Helen.", start: 6.37 },
          ],
          translation: "Histórias sobre a Grécia, a guerra e a bela princesa — Helen.",
        },
        // Sentence 6
        {
          segments: [
            { text: "In the end", start: 0 },
            { text: "she goes to", start: 1.53 },
            { text: "bed.", start: 3.12 },
          ],
          translation: "Por fim, ela vai dormir.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“Goodbye, boy,” she", start: 0 },
            { text: "says.", start: 1.83 },
          ],
          translation: "“Adeus, garoto”, diz ela.",
        },
        // Sentence 8
        {
          segments: [
            { text: "“Come and see", start: 0 },
            { text: "me again one", start: 1.65 },
            { text: "day. Come and", start: 3.3 },
            { text: "see me again.”", start: 4.95 },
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
            { text: "Next morning the", start: 0 },
            { text: "horse is ready.", start: 1.89 },
          ],
          translation: "Na manhã seguinte, o cavalo está pronto.",
        },
        // Sentence 2
        {
          segments: [
            { text: "Greek soldiers pull", start: 0 },
            { text: "it to the", start: 2.07 },
            { text: "gates of Troy.", start: 3.54 },
          ],
          translation: "Soldados gregos o puxam até os portões de Troia.",
        },
        // Sentence 3
        {
          segments: [
            { text: "Then they leave", start: 0 },
            { text: "it there.", start: 1.83 },
          ],
          translation: "Depois, o deixam ali.",
        },
        // Sentence 4
        {
          segments: [
            { text: "Inside the horse", start: 0 },
            { text: "there are forty", start: 1.89 },
            { text: "Greeks.", start: 3.72 },
          ],
          translation: "Dentro do cavalo há quarenta gregos.",
        },
        // Sentence 5
        {
          segments: [
            { text: "They wait all", start: 0 },
            { text: "afternoon under the", start: 1.71 },
            { text: "hot, yellow sun.", start: 3.78 },
          ],
          translation: "Eles esperam a tarde toda sob o sol quente e amarelo.",
        },
        // Sentence 6
        {
          segments: [
            { text: "Mark is sitting", start: 0 },
            { text: "in the horse’s", start: 1.83 },
            { text: "head.", start: 3.54 },
          ],
          translation: "Mark está sentado na cabeça do cavalo.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“What happens now?”", start: 0 },
            { text: "he thinks.", start: 1.89 },
          ],
          translation: "“O que acontece agora?”, pensa ele.",
        },
        // Sentence 8
        {
          segments: [
            { text: "Suddenly the gates", start: 0 },
            { text: "open.", start: 2.01 },
          ],
          translation: "De repente, os portões se abrem.",
        },
        // Sentence 9
        {
          segments: [
            { text: "Trojan soldiers walk", start: 0 },
            { text: "out.", start: 2.13 },
          ],
          translation: "Soldados troianos saem.",
        },
        // Sentence 10
        {
          segments: [
            { text: "They pull the", start: 0 },
            { text: "horse inside and", start: 1.71 },
            { text: "shut the gates", start: 3.6 },
            { text: "again.", start: 5.37 },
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
            { text: "Mark can hear", start: 0 },
            { text: "the Trojans.", start: 1.71 },
          ],
          translation: "Mark consegue ouvir os troianos.",
        },
        // Sentence 2
        {
          segments: [
            { text: "“Why are the", start: 0 },
            { text: "Greeks giving us", start: 1.59 },
            { text: "this horse?” asks", start: 3.48 },
            { text: "one.", start: 5.31 },
          ],
          translation: "“Por que os gregos estão nos dando este cavalo?”, pergunta um deles.",
        },
        // Sentence 3
        {
          segments: [
            { text: "“Do you think", start: 0 },
            { text: "they want to", start: 1.65 },
            { text: "end the war?”", start: 3.3 },
          ],
          translation: "“Vocês acham que eles querem acabar com a guerra?”",
        },
        // Sentence 4
        {
          segments: [
            { text: "“Yes! Look!” says", start: 0 },
            { text: "a soldier on", start: 1.71 },
            { text: "top of the", start: 3.36 },
            { text: "city walls.", start: 4.89 },
          ],
          translation: "“Sim! Olhem!”, diz um soldado no alto das muralhas da cidade.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“Their ships are", start: 0 },
            { text: "leaving!”", start: 1.83 },
          ],
          translation: "“Os navios deles estão indo embora!”",
        },
        // Sentence 6
        {
          segments: [
            { text: "After that the", start: 0 },
            { text: "Trojans eat, sing", start: 1.77 },
            { text: "and dance all", start: 3.66 },
            { text: "evening.", start: 5.37 },
          ],
          translation: "Depois disso, os troianos comem, cantam e dançam a noite toda.",
        },
        // Sentence 7
        {
          segments: [
            { text: "Then they go", start: 0 },
            { text: "to bed very", start: 1.65 },
            { text: "late and Troy", start: 3.24 },
            { text: "is quiet.", start: 4.95 },
          ],
          translation: "Depois, vão dormir muito tarde, e Troia fica em silêncio.",
        },
        // Sentence 8
        {
          segments: [
            { text: "At that moment", start: 0 },
            { text: "the Greeks climb", start: 1.77 },
            { text: "out of the", start: 3.66 },
            { text: "horse.", start: 5.19 },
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
            { text: "Four men go", start: 0 },
            { text: "to the gates", start: 1.59 },
            { text: "and open them.", start: 3.24 },
          ],
          translation: "Quatro homens vão até os portões e os abrem.",
        },
        // Sentence 2
        {
          segments: [
            { text: "A minute later", start: 0 },
            { text: "there are thousands", start: 1.77 },
            { text: "of Greek soldiers", start: 3.84 },
            { text: "in the city.", start: 5.79 },
          ],
          translation: "Um minuto depois, há milhares de soldados gregos na cidade.",
        },
        // Sentence 3
        {
          segments: [
            { text: "They and their", start: 0 },
            { text: "ships are back!", start: 1.77 },
          ],
          translation: "Eles e seus navios estão de volta!",
        },
        // Sentence 4
        {
          segments: [
            { text: "They run from", start: 0 },
            { text: "one building to", start: 1.71 },
            { text: "another.", start: 3.54 },
          ],
          translation: "Eles correm de um prédio a outro.",
        },
        // Sentence 5
        {
          segments: [
            { text: "In five minutes", start: 0 },
            { text: "Troy is on", start: 1.83 },
            { text: "fire.", start: 3.36 },
          ],
          translation: "Em cinco minutos, Troia está em chamas.",
        },
        // Sentence 6
        {
          segments: [
            { text: "Mark watches all", start: 0 },
            { text: "this.", start: 1.89 },
          ],
          translation: "Mark observa tudo isso.",
        },
        // Sentence 7
        {
          segments: [
            { text: "Suddenly he sees", start: 0 },
            { text: "a beautiful woman.", start: 1.89 },
          ],
          translation: "De repente, ele vê uma mulher linda.",
        },
        // Sentence 8
        {
          segments: [
            { text: "She is running", start: 0 },
            { text: "along the city", start: 1.77 },
            { text: "walls.", start: 3.54 },
          ],
          translation: "Ela corre pelas muralhas da cidade.",
        },
        // Sentence 9
        {
          segments: [
            { text: "“It’s Helen,” he", start: 0 },
            { text: "thinks, “Helen of", start: 1.65 },
            { text: "Troy!”", start: 3.48 },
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
            { text: "At that moment", start: 0 },
            { text: "Andros says, “Follow", start: 1.77 },
            { text: "me, boy.”", start: 3.78 },
          ],
          translation: "Nesse momento, Andros diz: “Siga-me, garoto.”",
        },
        // Sentence 2
        {
          segments: [
            { text: "He runs down", start: 0 },
            { text: "a small street", start: 1.65 },
            { text: "very fast.", start: 3.42 },
          ],
          translation: "Ele corre por uma rua estreita, bem rápido.",
        },
        // Sentence 3
        {
          segments: [
            { text: "Mark follows, but", start: 0 },
            { text: "the street is", start: 1.89 },
            { text: "full of smoke.", start: 3.6 },
          ],
          translation: "Mark o segue, mas a rua está cheia de fumaça.",
        },
        // Sentence 4
        {
          segments: [
            { text: "After a minute", start: 0 },
            { text: "he cannot see", start: 1.77 },
            { text: "anything.", start: 3.48 },
          ],
          translation: "Depois de um minuto, ele não consegue ver nada.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“Andros!” he says.", start: 0 },
          ],
          translation: "“Andros!”, diz ele.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“Where are you?”", start: 0 },
          ],
          translation: "“Onde você está?”",
        },
        // Sentence 7
        {
          segments: [
            { text: "Then suddenly two", start: 0 },
            { text: "Trojans with swords", start: 1.95 },
            { text: "come out of", start: 4.02 },
            { text: "the smoke.", start: 5.61 },
          ],
          translation: "Então, de repente, dois troianos com espadas saem da fumaça.",
        },
        // Sentence 8
        {
          segments: [
            { text: "Mark looks at", start: 0 },
            { text: "them.", start: 1.71 },
          ],
          translation: "Mark olha para eles.",
        },
        // Sentence 9
        {
          segments: [
            { text: "“Please don’t kill", start: 0 },
            { text: "me,” he says.", start: 1.89 },
          ],
          translation: "“Por favor, não me matem”, diz ele.",
        },
        // Sentence 10
        {
          segments: [
            { text: "“Don’t kill me!", start: 0 },
            { text: "Please!”", start: 2 },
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
            { text: "“Mark! Mark! It’s", start: 0 },
            { text: "4 o’clock. The", start: 1.71 },
            { text: "bus is leaving", start: 3.66 },
            { text: "in a minute.”", start: 5.43 },
          ],
          translation: "“Mark! Mark! São 4 horas. O ônibus sai daqui a um minuto.”",
        },
        // Sentence 2
        {
          segments: [
            { text: "Fay is looking", start: 0 },
            { text: "down at Mark.", start: 1.77 },
          ],
          translation: "Fay está olhando para Mark lá de cima.",
        },
        // Sentence 3
        {
          segments: [
            { text: "After a moment", start: 0 },
            { text: "he suddenly wakes", start: 1.77 },
            { text: "up.", start: 3.72 },
          ],
          translation: "Depois de um instante, ele acorda de sobressalto.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“What?” he asks.", start: 0 },
          ],
          translation: "“O quê?”, pergunta ele.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“The bus is", start: 0 },
            { text: "leaving,” Fay says", start: 1.53 },
            { text: "again.", start: 3.42 },
          ],
          translation: "“O ônibus vai sair”, diz Fay de novo.",
        },
        // Sentence 6
        {
          segments: [
            { text: "Then she asks,", start: 0 },
            { text: "“Are you OK?", start: 2.11 },
            { text: "Your face is", start: 3.99 },
            { text: "white. And what’s", start: 5.64 },
            { text: "that dirty stone?”", start: 7.47 },
          ],
          translation: "Depois, ela pergunta: “Você está bem? Seu rosto está branco. E que pedra suja é essa?”",
        },
        // Sentence 7
        {
          segments: [
            { text: "Mark looks at", start: 0 },
            { text: "the yellow stone", start: 1.71 },
            { text: "in his hand.", start: 3.6 },
          ],
          translation: "Mark olha para a pedra amarela em sua mão.",
        },
        // Sentence 8
        {
          segments: [
            { text: "“This? Oh ...", start: 0 },
            { text: "it’s nothing,” he", start: 1.76 },
            { text: "says.", start: 3.53 },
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
            { text: "Mark stands up.", start: 0 },
          ],
          translation: "Mark se levanta.",
        },
        // Sentence 2
        {
          segments: [
            { text: "He sees an", start: 0 },
            { text: "old woman.", start: 1.53 },
          ],
          translation: "Ele vê uma senhora idosa.",
        },
        // Sentence 3
        {
          segments: [
            { text: "She has lots", start: 0 },
            { text: "of small wooden", start: 1.65 },
            { text: "horses in a", start: 3.48 },
            { text: "basket.", start: 5.07 },
          ],
          translation: "Ela tem muitos cavalinhos de madeira em uma cesta.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“Do you want", start: 0 },
            { text: "one, boy?” she", start: 1.59 },
            { text: "asks.", start: 3.18 },
          ],
          translation: "“Quer um, garoto?”, pergunta ela.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“Yes. Why not?”", start: 0 },
          ],
          translation: "“Sim. Por que não?”",
        },
        // Sentence 6
        {
          segments: [
            { text: "Mark buys a", start: 0 },
            { text: "horse and looks", start: 1.59 },
            { text: "at the woman.", start: 3.42 },
          ],
          translation: "Mark compra um cavalo e olha para a mulher.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“No. It can’t", start: 0 },
            { text: "be,” he thinks.", start: 1.53 },
          ],
          translation: "“Não. Não pode ser”, pensa ele.",
        },
        // Sentence 8
        {
          segments: [
            { text: "He walks to", start: 0 },
            { text: "the bus.", start: 1.59 },
          ],
          translation: "Ele caminha até o ônibus.",
        },
        // Sentence 9
        {
          segments: [
            { text: "Behind him the", start: 0 },
            { text: "old woman smiles.", start: 1.77 },
          ],
          translation: "Atrás dele, a senhora idosa sorri.",
        },
        // Sentence 10
        {
          segments: [
            { text: "“Goodbye, boy,” she", start: 0 },
            { text: "says.", start: 1.83 },
          ],
          translation: "“Adeus, garoto”, diz ela.",
        },
        // Sentence 11
        {
          segments: [
            { text: "“Come and see", start: 0 },
            { text: "me again one", start: 1.65 },
            { text: "day. Come and", start: 3.3 },
            { text: "see me again.”", start: 4.95 },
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
