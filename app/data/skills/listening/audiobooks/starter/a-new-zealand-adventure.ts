import type { AudiobookQuestion, AudiobookRetell } from "../index";

import { underline } from "@/helpers/content";

import { createSentenceTracks } from "../sentence-tracks";

type AudiobookImage = {
  localMedia?: string;
  r2?: string;
  imageAlt?: string;
};

type AudiobookBlock =
  | { text: string; r2?: never }
  | (AudiobookImage & { r2: string; text?: never });

export type AudiobookSection = AudiobookImage & {
  id: string;
  title: string;
  timestamp?: string;
  prose?: string | readonly AudiobookBlock[];
  sentences?: readonly { text: string; audio: string }[];
  questions?: readonly (string | AudiobookQuestion)[];
  answers?: readonly string[];
  retell?: AudiobookRetell;
  mediaPosition?: "left" | "right" | "top" | "bottom";
  localAudio?: string;
  r2Audio?: string;
};

const imageBase =
  "/media/images/skills/listening/audiobooks/starter/a-new-zealand-adventure";
const audioBase =
  "/media/audio/skills/listening/audiobooks/starter/a-new-zealand-adventure";

const sentenceTracks = createSentenceTracks(audioBase);

export const newZealandAdventure = {
  slug: "a-new-zealand-adventure",
  title: "A New Zealand Adventure",
  audio: "",
  sections: [
    {
      id: "summary",
      title: "Summary",
      // LISTEN
      localMedia: `local-media/images/skills/listening/audiobooks/starter/a-new-zealand-adventure/cover.avif`,
      r2: `${imageBase}/cover.avif`,
      imageAlt: "Cover of A New Zealand Adventure.",
      mediaPosition: "left",
      prose:
        "Sarah and Jessica arrive in New Zealand for a holiday. They find a mobile phone in the taxi from the airport. It is Michael's mobile, but can they find him? He has messages from home — are they important? Go with the girls on a New Zealand adventure.",
    },
    // Page 1
    {
      id: "page-1",
      title: "Page 1",
      // LISTEN
      localMedia: `local-media/images/skills/listening/audiobooks/starter/a-new-zealand-adventure/page-1.avif`,
      r2: `${imageBase}/page-1.avif`,
      imageAlt: "Sarah and Jessica arriving in New Zealand by plane.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-1", [
        // Sentence 1
        {
          segments: [
            { text: "Sarah" },
            { text: "and" },
            { text: "Jessica" },
            { text: "are" },
            { text: "going" },
            { text: "to" },
            { text: "New" },
            { text: "Zealand" },
            { text: "for" },
            { text: "a" },
            { text: "holiday." },
          ],
          linkingSounds: [
            { text: ["Sar", underline("ah a"), "nd"] },
            { text: ["fo", underline("r a")] },
          ],
          translation: "Sarah e Jessica vão passar as férias na Nova Zelândia.",
        },
        // Sentence 2
        {
          segments: [
            { text: "They" },
            { text: "are" },
            { text: "very" },
            { text: "excited." },
          ],
          translation: "Elas estão muito animadas.",
        },
        // Sentence 3
        {
          segments: [
            { text: "Jessica" },
            { text: "is" },
            { text: "near" },
            { text: "the" },
            { text: "window." },
          ],
          translation: "Jessica está perto da janela.",
        },
        // Sentence 4
        {
          segments: [{ text: "“Look!”" }, { text: "she" }, { text: "says," }],
          translation: "“Olha!”, ela diz",
        },
        // Sentence 5
        {
          segments: [
            { text: "“There’s" },
            { text: "Auckland!" },
            { text: "We’re" },
            { text: "here!”" },
          ],
          translation: "“Ali está Auckland! Chegamos!”",
        },
        // Sentence 6
        {
          segments: [
            { text: "“But" },
            { text: "we’re" },
            { text: "late,”" },
            { text: "Sarah" },
            { text: "answers." },
          ],
          translation: "“Mas… estamos atrasadas”, diz Sarah.",
        },
        // Sentence 7
        {
          segments: [{ text: "“When’s" }, { text: "our" }, { text: "bus?”" }],
          linkingSounds: [{ text: ["“When’", underline("s o"), "ur"] }],
          translation: "“Que horas é o nosso ônibus?”",
        },
        // Sentence 8
        {
          segments: [
            { text: "“At" },
            { text: "one" },
            { text: "o’clock,”" },
            { text: "Jessica" },
            { text: "says." },
          ],
          translation: "“À uma hora”, responde Jessica.",
        },
        // Sentence 9
        {
          segments: [
            { text: "“We" },
            { text: "can" },
            { text: "get" },
            { text: "a" },
            { text: "taxi" },
            { text: "from" },
            { text: "the" },
            { text: "airport" },
            { text: "to" },
            { text: "the" },
            { text: "bus" },
            { text: "station.”" },
          ],
          translation: "“Podemos pegar um táxi do aeroporto até a rodoviária.”",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "Where are Sarah and Jessica going?",
          options: [
            { option: "They are going to New Zealand.", isCorrect: true },
            { option: "They are going to Australia." },
            { option: "They are going to Japan." },
          ],
        },
        {
          question: "Who is sitting near the window?",
          options: [
            { option: "Sarah is sitting near the window." },
            { option: "Jessica is sitting near the window.", isCorrect: true },
            { option: "The driver is sitting near the window." },
          ],
        },
        {
          question: "How will they get to the bus station?",
          options: [
            { option: "They will walk from the airport." },
            { option: "They will take a bus from the airport." },
            {
              option: "They will get a taxi from the airport.",
              isCorrect: true,
            },
          ],
        },
      ],
    },
    // Page 2
    {
      id: "page-2",
      title: "Page 2",
      timestamp: "0:31",
      // LISTEN
      localMedia: `local-media/images/skills/listening/audiobooks/starter/a-new-zealand-adventure/page-2.avif`,
      r2: `${imageBase}/page-2.avif`,
      imageAlt: "The girls finding a taxi outside the airport.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-2", [
        // Sentence 1
        {
          segments: [
            { text: "At" },
            { text: "the" },
            { text: "airport," },
            { text: "the" },
            { text: "girls" },
            { text: "look" },
            { text: "for" },
            { text: "a" },
            { text: "taxi." },
          ],
          translation: "No aeroporto, as meninas procuram um táxi.",
        },
        // Sentence 2
        {
          segments: [
            { text: "“Look!”" },
            { text: "Jessica" },
            { text: "says." },
            { text: "“That" },
            { text: "boy’s" },
            { text: "waving" },
            { text: "to" },
            { text: "us!”" },
          ],
          translation:
            "“Olha!”, diz Jessica. Aquele garoto está acenando para a gente!",
        },
        // Sentence 3
        {
          segments: [
            { text: "“Excuse" },
            { text: "me!" },
            { text: "Are" },
            { text: "you" },
            { text: "late?”" },
            { text: "the" },
            { text: "boy" },
            { text: "calls" },
            { text: "to" },
            { text: "them." },
          ],
          translation: "“Com licença! Vocês estão atrasadas?”, o garoto chama.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“Do" },
            { text: "you" },
            { text: "want" },
            { text: "this" },
            { text: "taxi?" },
            { text: "I" },
            { text: "can" },
            { text: "wait.”" },
          ],
          translation: "“Querem este táxi? Eu posso esperar.”",
        },
        // Sentence 5
        {
          segments: [
            { text: "“Thank" },
            { text: "you" },
            { text: "very" },
            { text: "much!”" },
            { text: "the" },
            { text: "girls" },
            { text: "answer." },
          ],
          translation: "“Muito obrigada!”, respondem as meninas.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“To" },
            { text: "the" },
            { text: "bus" },
            { text: "station," },
            { text: "please,”" },
            { text: "Sarah" },
            { text: "says" },
            { text: "to" },
            { text: "the" },
            { text: "driver." },
          ],
          translation:
            "“Para a rodoviária, por favor”, diz Sarah ao motorista.",
        },
        // Sentence 7
        {
          segments: [
            { text: "She" },
            { text: "smiles" },
            { text: "at" },
            { text: "the" },
            { text: "boy" },
            { text: "and" },
            { text: "they" },
            { text: "drive" },
            { text: "away." },
          ],
          translation: "Ela sorri para o garoto e eles vão embora.",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "Who offers the taxi to the girls?",
          options: [
            { option: "The taxi driver offers the taxi to them." },
            { option: "A woman at the bus station offers the taxi to them." },
            {
              option: "A boy at the airport offers the taxi to them.",
              isCorrect: true,
            },
          ],
        },
        {
          question: "Where do they ask the driver to go?",
          options: [
            { option: "They ask the driver to go to the airport." },
            {
              option: "They ask the driver to go to the bus station.",
              isCorrect: true,
            },
            { option: "They ask the driver to go to a hotel." },
          ],
        },
      ],
    },
    // Page 3
    {
      id: "page-3",
      title: "Page 3",
      timestamp: "1:08",
      // LISTEN
      localMedia: `local-media/images/skills/listening/audiobooks/starter/a-new-zealand-adventure/page-3.avif`,
      r2: `${imageBase}/page-3.avif`,
      imageAlt: "Sarah and Jessica discovering a mobile phone in the taxi.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-3", [
        // Sentence 1
        {
          segments: [
            { text: "The" },
            { text: "taxi" },
            { text: ["stop", underline("s a"), "t"] },
            { text: "the" },
            { text: ["bu", underline("s s"), "tation"] },
          ],
          translation: "O táxi para na rodoviária.",
        },
        // Sentence 2
        {
          segments: [
            { text: "Suddenly," },
            { text: "Jessica" },
            { text: ["see", underline("s a")] },
            { text: "mobile" },
            { text: "phone" },
            { text: "on" },
            { text: "the" },
            { text: "taxi" },
            { text: "floor." },
          ],
          translation: "De repente, Jessica vê um celular no chão do táxi.",
        },
        // Sentence 3
        {
          segments: [
            { text: "“Is" },
            { text: "that" },
            { text: "your" },
            { text: "mobile" },
            { text: "phone?,”" },
          ],
          translation: "“Esse celular é seu?”,",
        },
        // Sentence 4
        {
          segments: [
            { text: "she" },
            { text: "asks" },
            { text: "the" },
            { text: "driver." },
          ],
          translation: "ela pergunta ao motorista.",
        },
        // Sentence 5
        {
          segments: [
            { text: "He" },
            { text: ["look", underline("s at i"), "t"] },
          ],
          translation: "Ele olha para o aparelho.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“No,”" },
            { text: "he" },
            { text: "answers." },
            { text: "“It's" },
            { text: "the" },
            { text: "boy’s phone.”" },
          ],
          translation: "“Não”, ele responde. É o celular do garoto",
        },
        // Sentence 7
        {
          segments: [
            { text: "Sarah" },
            { text: ["take", underline("s i"), "t"] },
          ],
          translation: "Sarah o pega.",
        },
        // Sentence 8
        {
          segments: [
            { text: "“Perhaps" },
            { text: "I" },
            { text: "can" },
            { text: "find" },
            { text: "his" },
            { text: "address,”" },
            { text: "she" },
            { text: "says." },
          ],
          translation: "“Talvez eu consiga achar o endereço dele”, ela diz.",
        },
        // Sentence 9
        {
          segments: [
            { text: "“Yes!" },
            { text: "His" },
            { text: "name’s" },
            { text: "Michael." },
          ],
          translation:
            "“Sim! O nome dele é Michael.",
        },
        // Sentence 10
        {
          segments: [
            { text: "Tomorrow" },
            { text: "he’s" },
            { text: "at" },
            { text: "Ninety" },
            { text: "Mile" },
            { text: "Beach." }
          ],
          translation:
            "Amanhã ele vai estar na Ninety Mile Beach.",
        },
        // Sentence 11
        {
          segments: [
            { text: "We" },
            { text: "can" },
            { text: "give" },
            { text: "it" },
            { text: "to" },
            { text: "him" },
            { text: "there.”" },
          ],
          translation:
            "Podemos devolver para ele lá.”",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "What does Jessica find in the taxi?",
          options: [
            { option: "She finds a bag in the taxi." },
            {
              option: "She finds a mobile phone in the taxi.",
              isCorrect: true,
            },
            { option: "She finds some money in the taxi." },
          ],
        },
        {
          question: "Who does the mobile phone belong to?",
          options: [
            { option: "It belongs to the taxi driver." },
            { option: "It belongs to Sarah." },
            {
              option: "It belongs to the boy at the airport.",
              isCorrect: true,
            },
          ],
        },
        {
          question: "Where will Michael be tomorrow?",
          options: [
            {
              option: "He will be at Ninety Mile Beach.",
              isCorrect: true,
            },
            { option: "He will be in Auckland." },
            { option: "He will be at the bus station." },
          ],
        },
      ],
    },
    // Page 4
    {
      id: "page-4",
      title: "Page 4",
      timestamp: "1:47",
      // LISTEN
      localMedia: `local-media/images/skills/listening/audiobooks/starter/a-new-zealand-adventure/page-4.avif`,
      r2: `${imageBase}/page-4.avif`,
      imageAlt: "The girls watching buses drive along Ninety Mile Beach.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-4", [
        // Sentence 1
        {
          segments: [
            { text: "The" },
            { text: "girls" },
            { text: "wait" },
            { text: "at" },
            { text: "Ninety" },
            { text: "Mile" },
            { text: "Beach." },
          ],
          translation: "As meninas esperam na Ninety Mile Beach.",
        },
        // Sentence 2
        {
          segments: [
            { text: "They" },
            { text: "eat" },
            { text: "and" },
            { text: "watch" },
            { text: "the" },
            { text: "buses." },
          ],
          translation: "Elas comem e ficam observando os ônibus.",
        },
        // Sentence 3
        {
          segments: [
            { text: "The" },
            { text: "buses" },
            { text: "aren’t" },
            { text: "driving" },
            { text: "on" },
            { text: "a" },
            { text: "road" },
            { text: "—" },
            { text: "they" },
            { text: "are" },
            { text: "driving" },
            { text: "on" },
            { text: "the" },
            { text: "long" },
            { text: "beach." },
          ],
          translation:
            "Os ônibus não estão andando numa estrada — estão andando na praia comprida.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“Look" },
            { text: "for" },
            { text: "Michael!”" },
            { text: "Jessica" },
            { text: "says." },
          ],
          translation: "“Procura o Michael!”, diz Jessica.",
        },
        // Sentence 5
        {
          segments: [
            { text: "But" },
            { text: "Sarah" },
            { text: "is" },
            { text: "looking" },
            { text: "at" },
            { text: "the" },
            { text: "sea." },
          ],
          translation: "Mas Sarah está olhando para o mar.",
        },
        // Sentence 6
        {
          segments: [
            { text: "Suddenly," },
            { text: "Jessica" },
            { text: "sees" },
            { text: "him." },
          ],
          translation: "De repente, Jessica o vê.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“He’s" },
            { text: "on" },
            { text: "that" },
            { text: "bus!”" },
            { text: "she" },
            { text: "says." },
          ],
          translation: "“Ele está naquele ônibus!”, ela diz.",
        },
        // Sentence 8
        {
          segments: [{ text: "She" }, { text: "waves." }],
          translation: "Ela acena.",
        },
        // Sentence 9
        {
          segments: [
            { text: "Michael" },
            { text: "waves" },
            { text: "to" },
            { text: "her," },
            { text: "but" },
            { text: "the" },
            { text: "bus" },
            { text: "doesn’t" },
            { text: "stop." },
          ],
          translation: "Michael acena para ela, mas o ônibus não para.",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "Where are the buses driving?",
          options: [
            { option: "They are driving on a road." },
            { option: "They are driving through the city." },
            {
              option: "They are driving on the long beach.",
              isCorrect: true,
            },
          ],
        },
        {
          question: "Who sees Michael?",
          options: [
            { option: "Sarah sees him on the bus." },
            { option: "Jessica sees him on the bus.", isCorrect: true },
            { option: "The bus driver sees him on the bus." },
          ],
        },
        {
          question: "Does his bus stop?",
          options: [
            { option: "No, the bus does not stop.", isCorrect: true },
            { option: "Yes, the bus stops for the girls." },
            { option: "Yes, it stops at the beach later." },
          ],
        },
      ],
    },
    // Page 5
    {
      id: "page-5",
      title: "Page 5",
      timestamp: "2:22",
      // LISTEN
      localMedia: `local-media/images/skills/listening/audiobooks/starter/a-new-zealand-adventure/page-5.avif`,
      r2: `${imageBase}/page-5.avif`,
      imageAlt: "Sarah reading Michael's message on a bus.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-5", [
        // Sentence 1
        {
          segments: [
            { text: "The" },
            { text: "girls" },
            { text: "get" },
            { text: "on" },
            { text: "a" },
            { text: "bus." },
          ],
          translation: "As meninas sobem num ônibus.",
        },
        // Sentence 2
        {
          segments: [
            { text: "“Can" },
            { text: "we" },
            { text: "catch" },
            { text: "him?”" },
            { text: "Jessica" },
            { text: "asks." },
          ],
          translation: "“A gente consegue alcançar ele?”, pergunta Jessica.",
        },
        // Sentence 3
        {
          segments: [
            { text: "“I" },
            { text: "don’t" },
            { text: "know,”" },
            { text: "Sarah" },
            { text: "answers." },
          ],
          translation: "“Não sei”, responde Sarah.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“I" },
            { text: "can’t" },
            { text: "see" },
            { text: "his" },
            { text: "bus" },
            { text: "now.”" },
          ],
          translation: "“Não consigo mais ver o ônibus dele.”",
        },
        // Sentence 5
        {
          segments: [
            { text: "Suddenly," },
            { text: "they" },
            { text: "hear" },
            { text: "a" },
            { text: "beep." },
          ],
          translation: "De repente, elas ouvem um bipe.",
        },
        // Sentence 6
        {
          segments: [
            { text: "Sarah" },
            { text: "looks" },
            { text: "at" },
            { text: "the" },
            { text: "mobile." },
          ],
          translation: "Sarah olha para o celular.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“There’s" },
            { text: "a" },
            { text: "message" },
            { text: "for" },
            { text: "Michael,”" },
            { text: "she" },
            { text: "says." },
          ],
          translation: "“Tem uma mensagem para o Michael”, ela diz.",
        },
        // Sentence 8
        {
          segments: [
            { text: "She" },
            { text: "reads" },
            { text: "the" },
            { text: "message." },
          ],
          translation: "Ela lê a mensagem.",
        },
        // Sentence 9
        {
          segments: [
            { text: "“It’s" },
            { text: "important,”" },
            { text: "she" },
            { text: "says." },
          ],
          translation: "“É importante”, ela diz.",
        },
        // Sentence 10
        {
          segments: [
            { text: "“Perhaps" },
            { text: "we" },
            { text: "can" },
            { text: "find" },
            { text: "him" },
            { text: "tomorrow" },
            { text: "at" },
            { text: "the" },
            { text: "Sky" },
            { text: "Tower" },
            { text: "in" },
            { text: "Auckland.”" },
          ],
          translation:
            "“Talvez a gente consiga encontrá-lo amanhã na Sky Tower, em Auckland.”",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "What sound do the girls hear?",
          options: [
            { option: "They hear a bus behind them." },
            {
              option: "They hear a beep from the mobile phone.",
              isCorrect: true,
            },
            { option: "They hear a message on the radio." },
          ],
        },
        {
          question: "Where does Sarah think they can find Michael tomorrow?",
          options: [
            {
              option: "She thinks they can find him at Ninety Mile Beach.",
            },
            { option: "She thinks they can find him at the bus station." },
            {
              option:
                "She thinks they can find him at the Sky Tower in Auckland.",
              isCorrect: true,
            },
          ],
        },
      ],
    },
    // Page 6
    {
      id: "page-6",
      title: "Page 6",
      timestamp: "2:59",
      // LISTEN
      localMedia: `local-media/images/skills/listening/audiobooks/starter/a-new-zealand-adventure/page-6.avif`,
      r2: `${imageBase}/page-6.avif`,
      imageAlt: "Sarah and Jessica at Auckland's Sky Tower.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-6", [
        // Sentence 1
        {
          segments: [
            { text: "At" },
            { text: "the" },
            { text: "Sky" },
            { text: "Tower," },
            { text: "the" },
            { text: "girls" },
            { text: "can’t" },
            { text: "see" },
            { text: "Michael." },
          ],
          translation: "Na Sky Tower, as meninas não conseguem ver Michael.",
        },
        // Sentence 2
        {
          segments: [
            { text: "“He" },
            { text: "isn’t" },
            { text: "here,”" },
            { text: "Sarah" },
            { text: "says." },
          ],
          translation: "“Ele não está aqui”, diz Sarah.",
        },
        // Sentence 3
        {
          segments: [
            { text: "A" },
            { text: "woman" },
            { text: "bungy" },
            { text: "jumps" },
            { text: "from" },
            { text: "the" },
            { text: "tower." },
          ],
          translation: "Uma mulher salta de bungee jump da torre.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“I" },
            { text: "can" },
            { text: "do" },
            { text: "that,”" },
            { text: "she" },
            { text: "says." },
          ],
          translation: "“Eu consigo fazer isso”, ela diz.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“Are" },
            { text: "you" },
            { text: "coming," },
            { text: "Jessica?”" },
          ],
          translation: "“Você vem, Jessica?”",
        },
        // Sentence 6
        {
          segments: [
            { text: "“No,”" },
            { text: "Jessica" },
            { text: "answers." },
          ],
          translation: "“Não”, responde Jessica.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“But" },
            { text: "I" },
            { text: "can" },
            { text: "watch" },
            { text: "you" },
            { text: "from" },
            { text: "here.”" },
          ],
          translation: "“Mas posso ficar olhando você daqui.”",
        },
        // Sentence 8
        {
          segments: [
            { text: "“Please" },
            { text: "watch" },
            { text: "my" },
            { text: "bag," },
            { text: "too,”" },
            { text: "Sarah" },
            { text: "says." },
          ],
          translation: "“Olha a minha bolsa também, por favor”, diz Sarah.",
        },
        // Sentence 9
        {
          segments: [
            { text: "She" },
            { text: "gives" },
            { text: "her" },
            { text: "bag" },
            { text: "to" },
            { text: "Jessica" },
            { text: "and" },
            { text: "she" },
            { text: "goes" },
            { text: "up" },
            { text: "the" },
            { text: "tower." },
          ],
          translation: "Ela entrega a bolsa para Jessica e sobe a torre.",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "What does Sarah want to do at the Sky Tower?",
          options: [
            {
              option: "She wants to bungy jump from the tower.",
              isCorrect: true,
            },
            { option: "She wants to take photos of the tower." },
            { option: "She wants to go up and look at the city." },
          ],
        },
        {
          question: "Who watches her bag?",
          options: [
            { option: "Michael watches her bag." },
            { option: "A woman at the tower watches her bag." },
            { option: "Jessica watches her bag.", isCorrect: true },
          ],
        },
      ],
    },
    // Page 7
    {
      id: "page-7",
      title: "Page 7",
      timestamp: "3:34",
      // LISTEN
      localMedia: `local-media/images/skills/listening/audiobooks/starter/a-new-zealand-adventure/page-7.avif`,
      r2: `${imageBase}/page-7.avif`,
      imageAlt: "Sarah bungy jumping from the Sky Tower.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-7", [
        // Sentence 1
        {
          segments: [{ text: "Sarah" }, { text: "jumps." }],
          translation: "Sarah pula.",
        },
        // Sentence 2
        {
          segments: [
            { text: "It" },
            { text: "is" },
            { text: "a" },
            { text: "very" },
            { text: "long" },
            { text: "jump." },
          ],
          translation: "É um salto muito longo.",
        },
        // Sentence 3
        {
          segments: [
            { text: "She" },
            { text: "comes" },
            { text: "down" },
            { text: "near" },
            { text: "the" },
            { text: "street" },
            { text: "and" },
            { text: "she" },
            { text: "sees" },
            { text: "Michael." },
          ],
          translation: "Ela desce perto da rua e vê Michael.",
        },
        // Sentence 4
        {
          segments: [
            { text: "Jessica" },
            { text: "sees" },
            { text: "him," },
            { text: "too." },
          ],
          translation: "Jessica também o vê.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“Michael!" },
            { text: "Come" },
            { text: "back!" },
            { text: "We’ve" },
            { text: "got" },
            { text: "your" },
            { text: "mobile!”" },
            { text: "she" },
            { text: "calls" },
            { text: "to" },
            { text: "him." },
          ],
          translation:
            "“Michael! Volta! Estamos com o seu celular!”, ela grita para ele.",
        },
        // Sentence 6
        {
          segments: [
            { text: "But" },
            { text: "Michael" },
            { text: "is" },
            { text: "walking" },
            { text: "away." },
          ],
          translation: "Mas Michael está indo embora.",
        },
        // Sentence 7
        {
          segments: [
            { text: "She" },
            { text: "runs" },
            { text: "after" },
            { text: "him." },
          ],
          translation: "Ela corre atrás dele.",
        },
        // Sentence 8
        {
          segments: [
            { text: "She" },
            { text: "doesn’t" },
            { text: "take" },
            { text: "Sarah’s" },
            { text: "bag." },
          ],
          translation: "Ela não leva a bolsa de Sarah.",
        },
        // Sentence 9
        {
          segments: [
            { text: "“Jessica!" },
            { text: "My" },
            { text: "bag!”" },
            { text: "Sarah" },
            { text: "calls." },
          ],
          translation: "“Jessica! Minha bolsa!”, chama Sarah.",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "Who do the girls see near the street?",
          options: [
            { option: "They see the taxi driver near the street." },
            { option: "They see the bus driver near the street." },
            { option: "They see Michael near the street.", isCorrect: true },
          ],
        },
        {
          question: "Why does Jessica run after him?",
          options: [
            { option: "She runs after him to ask about the bag." },
            {
              option: "She runs after him to give him his mobile phone.",
              isCorrect: true,
            },
            { option: "She runs after him to take a photo." },
          ],
        },
        {
          question: "What does she forget?",
          options: [
            { option: "She forgets Sarah's bag.", isCorrect: true },
            { option: "She forgets her ticket." },
            { option: "She forgets the mobile phone." },
          ],
        },
      ],
    },
    // Page 8
    {
      id: "page-8",
      title: "Page 8",
      timestamp: "4:10",
      // LISTEN
      localMedia: `local-media/images/skills/listening/audiobooks/starter/a-new-zealand-adventure/page-8.avif`,
      r2: `${imageBase}/page-8.avif`,
      imageAlt: "Sarah and Jessica in their room planning the next day.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-8", [
        // Sentence 1
        {
          segments: [
            { text: "Jessica" },
            { text: "and" },
            { text: "Sarah" },
            { text: "are" },
            { text: "very" },
            { text: "unhappy." },
          ],
          translation: "Jessica e Sarah estão muito chateadas.",
        },
        // Sentence 2
        {
          segments: [
            { text: "They" },
            { text: "can’t" },
            { text: "find" },
            { text: "Michael" },
            { text: "and" },
            { text: "they" },
            { text: "can’t" },
            { text: "find" },
            { text: "Sarah’s" },
            { text: "bag." },
          ],
          translation:
            "Elas não conseguem encontrar Michael nem a bolsa de Sarah.",
        },
        // Sentence 3
        {
          segments: [
            { text: "Sarah" },
            { text: "has" },
            { text: "no" },
            { text: "money" },
            { text: "now." },
          ],
          translation: "Sarah está sem dinheiro agora.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“Sorry,”" },
            { text: "Jessica" },
            { text: "says." },
          ],
          translation: "“Desculpa”, diz Jessica.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“But" },
            { text: "I’ve" },
            { text: "got" },
            { text: "some" },
            { text: "money" },
            { text: "—" },
            { text: "and" },
            { text: "we’ve" },
            { text: "got" },
            { text: "tickets" },
            { text: "for" },
            { text: "the" },
            { text: "glow-worm" },
            { text: "caves.”" },
          ],
          translation:
            "“Mas eu tenho algum dinheiro — e temos ingressos para as cavernas dos vaga-lumes.”",
        },
        // Sentence 6
        {
          segments: [
            { text: "“OK." },
            { text: "Let’s" },
            { text: "go" },
            { text: "there" },
            { text: "tomorrow,”" },
            { text: "Sarah" },
            { text: "says." },
          ],
          translation: "“Tudo bem. Vamos lá amanhã”, diz Sarah.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“Michael" },
            { text: "is" },
            { text: "going," },
            { text: "too." },
            { text: "We" },
            { text: "can" },
            { text: "look" },
            { text: "for" },
            { text: "him" },
            { text: "there.”" },
          ],
          translation: "“Michael também vai. Podemos procurá-lo lá.”",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "Why are the girls unhappy?",
          options: [
            { option: "They are unhappy because they have no bus tickets." },
            {
              option:
                "They are unhappy because they cannot find Michael or Sarah's bag.",
              isCorrect: true,
            },
            { option: "They are unhappy because the caves are closed." },
          ],
        },
        {
          question: "Where will they look for Michael next?",
          options: [
            { option: "They will look for him at the Sky Tower." },
            { option: "They will look for him at the beach." },
            {
              option: "They will look for him at the glow-worm caves.",
              isCorrect: true,
            },
          ],
        },
      ],
    },
    // Page 9
    {
      id: "page-9",
      title: "Page 9",
      timestamp: "4:42",
      // LISTEN
      localMedia: `local-media/images/skills/listening/audiobooks/starter/a-new-zealand-adventure/page-9.avif`,
      r2: `${imageBase}/page-9.avif`,
      imageAlt: "Visitors riding a boat through the glow-worm caves.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-9", [
        // Sentence 1
        {
          segments: [
            { text: "The" },
            { text: "girls" },
            { text: "go" },
            { text: "on" },
            { text: "a" },
            { text: "boat" },
            { text: "into" },
            { text: "the" },
            { text: "dark" },
            { text: "cave." },
          ],
          translation: "As meninas entram de barco na caverna escura.",
        },
        // Sentence 2
        {
          segments: [
            { text: "The" },
            { text: "lights" },
            { text: "from" },
            { text: "the" },
            { text: "glow-worms" },
            { text: "are" },
            { text: "very" },
            { text: "beautiful" },
            { text: "and" },
            { text: "it" },
            { text: "is" },
            { text: "very" },
            { text: "quiet." },
          ],
          translation:
            "As luzes dos vaga-lumes são muito bonitas e o lugar é muito silencioso.",
        },
        // Sentence 3
        {
          segments: [
            { text: "Suddenly," },
            { text: "there" },
            { text: "is" },
            { text: "a" },
            { text: "beep" },
            { text: "from" },
            { text: "Michael’s" },
            { text: "mobile." },
          ],
          translation: "De repente, toca um bipe no celular de Michael.",
        },
        // Sentence 4
        {
          segments: [
            { text: "The" },
            { text: "lights" },
            { text: "go" },
            { text: "dark." },
          ],
          translation: "As luzes se apagam.",
        },
        // Sentence 5
        {
          segments: [
            { text: "The" },
            { text: "people" },
            { text: "in" },
            { text: "the" },
            { text: "boat" },
            { text: "are" },
            { text: "angry." },
          ],
          translation: "As pessoas no barco ficam irritadas.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“No" },
            { text: "mobiles!”" },
            { text: "they" },
            { text: "say." },
          ],
          translation: "“Nada de celulares!”, elas dizem.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“We’re" },
            { text: "very" },
            { text: "sorry,”" },
            { text: "Sarah" },
            { text: "says." },
          ],
          translation: "“Sentimos muito”, diz Sarah.",
        },
        // Sentence 8
        {
          segments: [
            { text: "She" },
            { text: "sees" },
            { text: "a" },
            { text: "new" },
            { text: "message" },
            { text: "for" },
            { text: "Michael." },
          ],
          translation: "Ela vê uma nova mensagem para Michael.",
        },
        // Sentence 9
        {
          segments: [
            { text: "“Perhaps" },
            { text: "we" },
            { text: "can" },
            { text: "find" },
            { text: "him" },
            { text: "in" },
            { text: "Rotorua.”" },
          ],
          translation: "“Talvez a gente consiga encontrá-lo em Rotorua.”",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "What makes the cave's lights?",
          options: [
            {
              option: "The glow-worms make the lights in the cave.",
              isCorrect: true,
            },
            { option: "The boat's lights make the lights in the cave." },
            { option: "The moon makes the lights in the cave." },
          ],
        },
        {
          question: "Why are the people in the boat angry?",
          options: [
            { option: "They are angry because the boat is very slow." },
            { option: "They are angry because Sarah is talking loudly." },
            {
              option: "They are angry because Michael's mobile phone beeps.",
              isCorrect: true,
            },
          ],
        },
        {
          question: "Where does Sarah think they can find Michael now?",
          options: [
            { option: "She thinks they can find him in Auckland." },
            {
              option: "She thinks they can find him in Rotorua.",
              isCorrect: true,
            },
            { option: "She thinks they can find him in Kaikoura." },
          ],
        },
      ],
    },
    // Page
    {
      id: "page-10",
      title: "Page 10",
      timestamp: "5:19",
      // LISTEN
      localMedia: `local-media/images/skills/listening/audiobooks/starter/a-new-zealand-adventure/page-10.avif`,
      r2: `${imageBase}/page-10.avif`,
      imageAlt: "Sarah and Jessica visiting Rotorua.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-10", [
        // Sentence 1
        {
          segments: [
            { text: "“Rotorua" },
            { text: "is" },
            { text: "very" },
            { text: "interesting,”" },
            { text: "Jessica" },
            { text: "says." },
          ],
          translation: "“Rotorua é muito interessante”, diz Jessica.",
        },
        // Sentence 2
        {
          segments: [
            { text: "“I" },
            { text: "like" },
            { text: "the" },
            { text: "hot" },
            { text: "water.”" },
          ],
          translation: "“Eu gosto da água quente.”",
        },
        // Sentence 3
        {
          segments: [
            { text: "“Yes,”" },
            { text: "Sarah" },
            { text: "answers," },
            { text: "“but" },
            { text: "I" },
            { text: "can’t" },
            { text: "see" },
            { text: "Michael.”" },
          ],
          translation:
            "“Sim”, responde Sarah, “mas não consigo ver o Michael.”",
        },
        // Sentence 4
        {
          segments: [
            { text: "“Where" },
            { text: "is" },
            { text: "he" },
            { text: "tomorrow?”" },
            { text: "Jessica" },
            { text: "asks." },
          ],
          translation: "“Onde ele vai estar amanhã?”, pergunta Jessica.",
        },
        // Sentence 5
        {
          segments: [
            { text: "Sarah" },
            { text: "looks" },
            { text: "at" },
            { text: "the" },
            { text: "mobile." },
          ],
          translation: "Sarah olha para o celular.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“He’s" },
            { text: "in" },
            { text: "the" },
            { text: "South" },
            { text: "Island,”" },
            { text: "she" },
            { text: "says." },
          ],
          translation: "“Ele está na Ilha Sul”, ela diz.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“The" },
            { text: "boat’s" },
            { text: "very" },
            { text: "expensive." },
            { text: "Can" },
            { text: "we" },
            { text: "go?”" },
          ],
          translation: "“O barco é muito caro. A gente pode ir?”",
        },
        // Sentence 8
        {
          segments: [
            { text: "“Yes,”" },
            { text: "Jessica" },
            { text: "says." },
          ],
          translation: "“Sim”, diz Jessica.",
        },
        // Sentence 9
        {
          segments: [
            { text: "“I’ve" },
            { text: "got" },
            { text: "money" },
            { text: "for" },
            { text: "the" },
            { text: "tickets.”" },
          ],
          translation: "“Eu tenho dinheiro para os ingressos.”",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "What does Jessica like in Rotorua?",
          options: [
            { option: "She likes the boats." },
            { option: "She likes the hot water.", isCorrect: true },
            { option: "She likes the beaches." },
          ],
        },
        {
          question: "Where will Michael be tomorrow?",
          options: [
            { option: "He will be in Rotorua." },
            { option: "He will be in Auckland." },
            {
              option: "He will be in the South Island.",
              isCorrect: true,
            },
          ],
        },
        {
          question: "Who can pay for the boat tickets?",
          options: [
            {
              option: "Jessica can pay for the boat tickets.",
              isCorrect: true,
            },
            { option: "Sarah can pay for the boat tickets." },
            { option: "Michael can pay for the boat tickets." },
          ],
        },
      ],
    },
    // Page 11
    {
      id: "page-11",
      title: "Page 11",
      timestamp: "5:55",
      // LISTEN
      localMedia: `local-media/images/skills/listening/audiobooks/starter/a-new-zealand-adventure/page-11.avif`,
      r2: `${imageBase}/page-11.avif`,
      imageAlt: "Sarah and Jessica travelling by boat to the South Island.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-11", [
        // Sentence 1
        {
          segments: [
            { text: "Sarah" },
            { text: "and" },
            { text: "Jessica" },
            { text: "take" },
            { text: "a" },
            { text: "boat" },
            { text: "to" },
            { text: "the" },
            { text: "South" },
            { text: "Island." },
          ],
          translation: "Sarah e Jessica pegam um barco para a Ilha Sul.",
        },
        // Sentence 2
        {
          segments: [
            { text: "It" },
            { text: "is" },
            { text: "very" },
            { text: "cold," },
            { text: "but" },
            { text: "the" },
            { text: "café" },
            { text: "is" },
            { text: "expensive." },
          ],
          translation: "Está muito frio, mas o café é caro.",
        },
        // Sentence 3
        {
          segments: [
            { text: "Suddenly," },
            { text: "there" },
            { text: "is" },
            { text: "a" },
            { text: "beep" },
            { text: "from" },
            { text: "Michael’s" },
            { text: "mobile" },
            { text: "phone." },
          ],
          translation: "De repente, toca um bipe no celular de Michael.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“Oh," },
            { text: "no!" },
            { text: "Not" },
            { text: "again!”" },
            { text: "Sarah" },
            { text: "says." },
          ],
          translation: "“Ah, não! De novo não!”, diz Sarah.",
        },
        // Sentence 5
        {
          segments: [
            { text: "She" },
            { text: "reads" },
            { text: "the" },
            { text: "message." },
          ],
          translation: "Ela lê a mensagem.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“Michael’s" },
            { text: "mother" },
            { text: "and" },
            { text: "father" },
            { text: "are" },
            { text: "worrying" },
            { text: "about" },
            { text: "him," },
            { text: "and" },
            { text: "we" },
            { text: "can’t" },
            { text: "find" },
            { text: "him." },
            { text: "Let’s" },
            { text: "take" },
            { text: "his" },
            { text: "mobile" },
            { text: "phone" },
            { text: "to" },
            { text: "the" },
            { text: "police" },
            { text: "station" },
            { text: "in" },
            { text: "Kaikoura.”" },
          ],
          translation:
            "“A mãe e o pai do Michael estão preocupados com ele, e não conseguimos encontrá-lo. Vamos levar o celular dele para a delegacia de Kaikoura.”",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "Who is worried about Michael?",
          options: [
            { option: "Sarah and Jessica are worried about him." },
            { option: "The police are worried about him." },
            {
              option: "His mother and father are worried about him.",
              isCorrect: true,
            },
          ],
        },
        {
          question: "Why do the girls decide to go to the police?",
          options: [
            {
              option:
                "They decide to go because they want to buy boat tickets.",
            },
            {
              option:
                "They decide to go because they cannot find Michael and his parents are worried.",
              isCorrect: true,
            },
            {
              option:
                "They decide to go because they have no money for the café.",
            },
          ],
        },
      ],
    },
    // Page 12
    {
      id: "page-12",
      title: "Page 12",
      timestamp: "6:29",
      // LISTEN
      localMedia: `local-media/images/skills/listening/audiobooks/starter/a-new-zealand-adventure/page-12.avif`,
      r2: `${imageBase}/page-12.avif`,
      imageAlt: "The girls near a whale-watching ticket office.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-12", [
        // Sentence 1
        {
          segments: [
            { text: "The" },
            { text: "girls" },
            { text: "take" },
            { text: "the" },
            { text: "phone" },
            { text: "to" },
            { text: "the" },
            { text: "police" },
            { text: "station." },
          ],
          translation: "As meninas levam o telefone para a delegacia.",
        },
        // Sentence 2
        {
          segments: [
            { text: "Then" },
            { text: "they" },
            { text: "go" },
            { text: "down" },
            { text: "to" },
            { text: "the" },
            { text: "sea." },
          ],
          translation: "Depois descem para o mar.",
        },
        // Sentence 3
        {
          segments: [
            { text: "“Let’s" },
            { text: "go" },
            { text: "and" },
            { text: "see" },
            { text: "the" },
            { text: "whales,”" },
            { text: "Jessica" },
            { text: "says." },
          ],
          translation: "“Vamos ver as baleias”, diz Jessica.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“We" },
            { text: "can’t,”" },
            { text: "Sarah" },
            { text: "answers." },
          ],
          translation: "“Não podemos”, responde Sarah.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“The" },
            { text: "tickets" },
            { text: "are" },
            { text: "expensive.”" },
          ],
          translation: "“Os ingressos são caros.”",
        },
        // Sentence 6
        {
          segments: [
            { text: "Suddenly," },
            { text: "Jessica" },
            { text: "sees" },
            { text: "Michael." },
          ],
          translation: "De repente, Jessica vê Michael.",
        },
        // Sentence 7
        {
          segments: [
            { text: "She" },
            { text: "runs" },
            { text: "to" },
            { text: "him." },
          ],
          translation: "Ela corre até ele.",
        },
        // Sentence 8
        {
          segments: [
            { text: "“Your" },
            { text: "mobile’s" },
            { text: "at" },
            { text: "the" },
            { text: "police" },
            { text: "station,”" },
            { text: "she" },
            { text: "says," },
            { text: "“and" },
            { text: "you’ve" },
            { text: "got" },
            { text: "messages" },
            { text: "from" },
            { text: "home.”" },
          ],
          translation:
            "“Seu celular está na delegacia”, ela diz, “e você tem mensagens de casa.”",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "Why can't the girls go whale watching?",
          options: [
            {
              option: "They can't go because the tickets are expensive.",
              isCorrect: true,
            },
            { option: "They can't go because the boats are full." },
            { option: "They can't go because the sea is very cold." },
          ],
        },
        {
          question: "Who sees Michael near the sea?",
          options: [
            { option: "Sarah sees him near the sea." },
            { option: "The police officer sees him near the sea." },
            { option: "Jessica sees him near the sea.", isCorrect: true },
          ],
        },
        {
          question: "Where is his mobile phone?",
          options: [
            { option: "His mobile phone is in Sarah's bag." },
            {
              option: "His mobile phone is at the police station.",
              isCorrect: true,
            },
            { option: "His mobile phone is on the boat." },
          ],
        },
      ],
    },
    // Page 13
    {
      id: "page-13",
      title: "Page 13",
      timestamp: "7:03",
      // LISTEN
      localMedia: `local-media/images/skills/listening/audiobooks/starter/a-new-zealand-adventure/page-13.avif`,
      r2: `${imageBase}/page-13.avif`,
      imageAlt: "Michael meeting Sarah and Jessica outside the police station.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-13", [
        // Sentence 1
        {
          segments: [
            { text: "Michael" },
            { text: "quickly" },
            { text: "calls" },
            { text: "home." },
          ],
          translation: "Michael liga rapidamente para casa.",
        },
        // Sentence 2
        {
          segments: [{ text: "He" }, { text: "smiles." }],
          translation: "Ele sorri.",
        },
        // Sentence 3
        {
          segments: [
            { text: "“My" },
            { text: "mother" },
            { text: "and" },
            { text: "father" },
            { text: "are" },
            { text: "well,”" },
            { text: "he" },
            { text: "says," },
            { text: "“and" },
            { text: "they’ve" },
            { text: "got" },
            { text: "£100,000" },
            { text: "from" },
            { text: "the" },
            { text: "lottery!" },
            { text: "They’re" },
            { text: "sending" },
            { text: "some" },
            { text: "money" },
            { text: "to" },
            { text: "me" },
            { text: "for" },
            { text: "my" },
            { text: "holiday." },
            { text: "Now" },
            { text: "I" },
            { text: "can" },
            { text: "give" },
            { text: "you" },
            { text: "a" },
            { text: "surprise.”" },
          ],
          translation:
            "“Meu pai e minha mãe estão bem”, ele diz, “e ganharam £100.000 na loteria! Vão me mandar um dinheiro para as minhas férias. Agora eu posso dar uma surpresa para vocês.”",
        },
        // Sentence 4
        {
          segments: [
            { text: "“What" },
            { text: "surprise?”" },
            { text: "Jessica" },
            { text: "asks." },
          ],
          translation: "“Que surpresa?”, pergunta Jessica.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“Wait" },
            { text: "and" },
            { text: "see,”" },
            { text: "Michael" },
            { text: "says." },
          ],
          translation: "“Espera e vai ver”, diz Michael.",
        },
        // Sentence 6
        {
          segments: [
            { text: "He" },
            { text: "walks" },
            { text: "to" },
            { text: "the" },
            { text: "Whale" },
            { text: "Watch" },
            { text: "ticket" },
            { text: "office." },
          ],
          translation: "Ele caminha até a bilheteria da Whale Watch.",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "What good news does Michael receive from home?",
          options: [
            {
              option: "His parents are coming to New Zealand to see him.",
            },
            {
              option: "His parents have won £100,000 in the lottery.",
              isCorrect: true,
            },
            {
              option: "His parents have sent him a new mobile phone.",
            },
          ],
        },
        {
          question: "Where does he go after the call?",
          options: [
            {
              option: "He goes to the Whale Watch ticket office.",
              isCorrect: true,
            },
            { option: "He goes to the police station." },
            { option: "He goes to the bus station." },
          ],
        },
      ],
    },
    // Page 14
    {
      id: "page-14",
      title: "Page 14",
      timestamp: "7:35",
      // LISTEN
      localMedia: `local-media/images/skills/listening/audiobooks/starter/a-new-zealand-adventure/page-14.avif`,
      r2: `${imageBase}/page-14.avif`,
      imageAlt: "The friends enjoying a whale-watching trip.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-14", [
        // Sentence 1
        {
          segments: [
            { text: "“Thank" },
            { text: "you" },
            { text: "for" },
            { text: "my" },
            { text: "mobile,”" },
            { text: "Michael" },
            { text: "says" },
            { text: "to" },
            { text: "the" },
            { text: "girls." },
          ],
          translation: "“Obrigado pelo meu celular”, diz Michael às meninas.",
        },
        // Sentence 2
        {
          segments: [
            { text: "“Thank" },
            { text: "you" },
            { text: "for" },
            { text: "the" },
            { text: "surprise,”" },
            { text: "Jessica" },
            { text: "says." },
          ],
          translation: "“Obrigada pela surpresa”, diz Jessica.",
        },
        // Sentence 3
        {
          segments: [
            { text: "She" },
            { text: "is" },
            { text: "very" },
            { text: "excited." },
          ],
          translation: "Ela está muito animada.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“Do" },
            { text: "you" },
            { text: "like" },
            { text: "the" },
            { text: "whales?”" },
            { text: "Michael" },
            { text: "asks." },
          ],
          translation: "“Vocês gostam das baleias?”, pergunta Michael.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“I" },
            { text: "love" },
            { text: "them,”" },
            { text: "Jessica" },
            { text: "answers." },
          ],
          translation: "“Eu adoro”, responde Jessica.",
        },
        // Sentence 6
        {
          segments: [{ text: "“They’re" }, { text: "beautiful.”" }],
          translation: "“Elas são lindas.”",
        },
        // Sentence 7
        {
          segments: [
            { text: "“Yes," },
            { text: "and" },
            { text: "New" },
            { text: "Zealand" },
            { text: "is" },
            { text: "beautiful," },
            { text: "too,”" },
            { text: "Sarah" },
            { text: "says." },
          ],
          translation: "“Sim, e a Nova Zelândia também é linda”, diz Sarah.",
        },
        // Sentence 8
        {
          segments: [
            { text: "“This" },
            { text: "is" },
            { text: "an" },
            { text: "adventure!”" },
          ],
          translation: "“Isso é uma aventura!”",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "What does Michael thank the girls for?",
          options: [
            { option: "He thanks them for the money." },
            { option: "He thanks them for the boat tickets." },
            {
              option: "He thanks them for returning his mobile phone.",
              isCorrect: true,
            },
          ],
        },
        {
          question: "What surprise does he give them?",
          options: [
            { option: "He gives them a new mobile phone." },
            {
              option: "He gives them a whale-watching trip.",
              isCorrect: true,
            },
            { option: "He gives them money for the bus." },
          ],
        },
        {
          question: "How does Sarah describe New Zealand?",
          options: [
            { option: "She says New Zealand is beautiful.", isCorrect: true },
            { option: "She says New Zealand is very cold." },
            { option: "She says New Zealand is expensive." },
          ],
        },
      ],
    },
    // Page 15
    {
      id: "retell-the-story",
      title: "Retell the Story",
      retell: {
        cards: [
          {
            img: `${imageBase}/page-1.avif`,
            alt: "Sarah and Jessica arriving in New Zealand by plane.",
            summary: "They take a taxi from the airport to the bus station.",
          },
          {
            img: `${imageBase}/page-2.avif`,
            alt: "The girls finding a taxi outside the airport.",
            summary:
              "A boy at the airport gives them his taxi to the bus station.",
          },
          {
            img: `${imageBase}/page-3.avif`,
            alt: "Sarah and Jessica discovering a mobile phone in the taxi.",
            summary:
              "In the taxi, Jessica finds Michael's mobile phone on the floor.",
          },
          {
            img: `${imageBase}/page-4.avif`,
            alt: "The girls watching buses drive along Ninety Mile Beach.",
            summary:
              "Jessica sees Michael on a bus, but the bus does not stop.",
          },
          {
            img: `${imageBase}/page-5.avif`,
            alt: "Sarah reading Michael's message on a bus.",
            summary:
              "Sarah reads a message and they look for Michael at the Sky Tower.",
          },
          {
            img: `${imageBase}/page-6.avif`,
            alt: "Sarah and Jessica at Auckland's Sky Tower.",
            summary:
              "Sarah bungy jumps from the Sky Tower while Jessica watches her bag.",
          },
          {
            img: `${imageBase}/page-7.avif`,
            alt: "Sarah bungy jumping from the Sky Tower.",
            summary: "Jessica runs after Michael and forgets Sarah's bag.",
          },
          {
            img: `${imageBase}/page-8.avif`,
            alt: "Sarah and Jessica in their room planning the next day.",
            summary:
              "They lose Sarah's bag and plan to go to the glow-worm caves.",
          },
          {
            img: `${imageBase}/page-9.avif`,
            alt: "Visitors riding a boat through the glow-worm caves.",
            summary:
              "Michael's phone beeps in the cave, so they look for him in Rotorua.",
          },
          {
            img: `${imageBase}/page-10.avif`,
            alt: "Sarah and Jessica visiting Rotorua.",
            summary:
              "They learn Michael is in the South Island and buy boat tickets.",
          },
          {
            img: `${imageBase}/page-11.avif`,
            alt: "Sarah and Jessica travelling by boat to the South Island.",
            summary:
              "They take Michael's phone to the police station in Kaikoura.",
          },
          {
            img: `${imageBase}/page-12.avif`,
            alt: "The girls near a whale-watching ticket office.",
            summary:
              "Jessica finds Michael near the sea and tells him about his phone.",
          },
          {
            img: `${imageBase}/page-13.avif`,
            alt: "Michael meeting Sarah and Jessica outside the police station.",
            summary:
              "Michael calls home, and his parents win £100,000 in the lottery.",
          },
          {
            img: `${imageBase}/page-14.avif`,
            alt: "The friends enjoying a whale-watching trip.",
            summary: "Michael thanks the girls and takes them whale watching.",
          },
        ],
      },
    },
  ] satisfies AudiobookSection[],
};
