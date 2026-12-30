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
      prose: `Sarah and Jessica are going to New Zealand for a holiday. They are very excited. Jessica is near the window. “Look!” she says, “There's Auckland! We're here!” “But we're late,” Sarah answers. “When's our bus?” “At one o'clock,” Jessica says. “We can get a taxi from the airport to the bus station.”`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-1", [
        // Sentence 1
        {
          segments: [
            { word: "Sarah" },
            { word: "and" },
            { word: "Jessica" },
            { word: "are" },
            { word: "going" },
            { word: "to" },
            { word: "New" },
            { word: "Zealand" },
            { word: "for" },
            { word: "a" },
            { word: "holiday." },
          ],
          linkingSounds: [
            { words: ["Sar", underline("ah a"), "nd"] },
            { words: ["fo", underline("r a")] },
          ],
          translation: "Sarah e Jessica vão passar as férias na Nova Zelândia.",
        },
        // Sentence 2
        {
          segments: [
            { word: "They" },
            { word: "are" },
            { word: "very" },
            { word: "excited." },
          ],
          translation: "Elas estão muito animadas.",
        },
        // Sentence 3
        {
          segments: [
            { word: "Jessica" },
            { word: "is" },
            { word: "near" },
            { word: "the" },
            { word: "window." },
          ],
          translation: "Jessica está perto da janela.",
        },
        // Sentence 4
        {
          segments: [{ word: "“Look!”" }, { word: "she" }, { word: "says," }],
          translation: "“Olha!”, ela diz",
        },
        // Sentence 5
        {
          segments: [
            { word: "“There’s" },
            { word: "Auckland!" },
            { word: "We’re" },
            { word: "here!”" },
          ],
          translation: "“Ali está Auckland! Chegamos!”",
        },
        // Sentence 6
        {
          segments: [
            { word: "“But" },
            { word: "we’re" },
            { word: "late,”" },
            { word: "Sarah" },
            { word: "answers." },
          ],
          translation: "“Mas… estamos atrasadas”, diz Sarah.",
        },
        // Sentence 7
        {
          segments: [
            { word: "“When’s" },
            { word: "our" },
            { word: "bus?”" }],
          linkingSounds: [
            { words: ["“When’", underline("s o"), "ur"] },
          ],
          translation: "“Que horas é o nosso ônibus?”",
        },
        // Sentence 8
        {
          segments: [
            { word: "“At" },
            { word: "one" },
            { word: "o’clock,”" },
            { word: "Jessica" },
            { word: "says." },
          ],
          translation: "“À uma hora”, responde Jessica.",
        },
        // Sentence 9
        {
          segments: [
            { word: "“We" },
            { word: "can" },
            { word: "get" },
            { word: "a" },
            { word: "taxi" },
            { word: "from" },
            { word: "the" },
            { word: "airport" },
            { word: "to" },
            { word: "the" },
            { word: "bus" },
            { word: "station.”" },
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
      prose: `At the airport, the girls look for a taxi. “Look!” Jessica says. “That boy's waving to us!” “Excuse me! Are you late?” the boy calls to them. “Do you want this taxi? I can wait.” “Thank you very much!” the girls answer. “To the bus station, please,” Sarah says to the driver. She smiles at the boy and they drive away.`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-2", [
        // Sentence 1
        {
          segments: [
            { word: "At" },
            { word: "the" },
            { word: "airport," },
            { word: "the" },
            { word: "girls" },
            { word: "look" },
            { word: "for" },
            { word: "a" },
            { word: "taxi." },
          ],
          translation: "No aeroporto, as meninas procuram um táxi.",
        },
        // Sentence 2
        {
          segments: [
            { word: "“Look!”" },
            { word: "Jessica" },
            { word: "says." },
            { word: "“That" },
            { word: "boy’s" },
            { word: "waving" },
            { word: "to" },
            { word: "us!”" },
          ],
          translation:
            "“Olha!”, diz Jessica. Aquele garoto está acenando para a gente!",
        },
        // Sentence 3
        {
          segments: [
            { word: "“Excuse" },
            { word: "me!" },
            { word: "Are" },
            { word: "you" },
            { word: "late?”" },
            { word: "the" },
            { word: "boy" },
            { word: "calls" },
            { word: "to" },
            { word: "them." },
          ],
          translation: "“Com licença! Vocês estão atrasadas?”, o garoto chama.",
        },
        // Sentence 4
        {
          segments: [
            { word: "“Do" },
            { word: "you" },
            { word: "want" },
            { word: "this" },
            { word: "taxi?" },
            { word: "I" },
            { word: "can" },
            { word: "wait.”" },
          ],
          translation: "“Querem este táxi? Eu posso esperar.”",
        },
        // Sentence 5
        {
          segments: [
            { word: "“Thank" },
            { word: "you" },
            { word: "very" },
            { word: "much!”" },
            { word: "the" },
            { word: "girls" },
            { word: "answer." },
          ],
          translation: "“Muito obrigada!”, respondem as meninas.",
        },
        // Sentence 6
        {
          segments: [
            { word: "“To" },
            { word: "the" },
            { word: "bus" },
            { word: "station," },
            { word: "please,”" },
            { word: "Sarah" },
            { word: "says" },
            { word: "to" },
            { word: "the" },
            { word: "driver." },
          ],
          translation:
            "“Para a rodoviária, por favor”, diz Sarah ao motorista.",
        },
        // Sentence 7
        {
          segments: [
            { word: "She" },
            { word: "smiles" },
            { word: "at" },
            { word: "the" },
            { word: "boy" },
            { word: "and" },
            { word: "they" },
            { word: "drive" },
            { word: "away." },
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
      prose: `The taxi stops at the bus station. Suddenly, Jessica sees a mobile phone on the taxi floor. “Is that your mobile phone?” she asks the driver. He looks at it. “No,” he answers. “It's the boy's mobile.” Sarah takes it. “Perhaps I can find his address,” she says. “Yes! His name's Michael. Tomorrow he's at Ninety Mile Beach. We can give it to him there.”`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-3", [
        // Sentence 1
        {
          segments: [
            { word: "The" },
            { word: "taxi" },
            { word: "stops" },
            { word: "at" },
            { word: "the" },
            { word: "bus" },
            { word: "station." },
          ],
          translation: "O táxi para na rodoviária.",
        },
        // Sentence 2
        {
          segments: [
            { word: "Suddenly," },
            { word: "Jessica" },
            { word: "sees" },
            { word: "a" },
            { word: "mobile" },
            { word: "phone" },
            { word: "on" },
            { word: "the" },
            { word: "taxi" },
            { word: "floor." },
          ],
          translation: "De repente, Jessica vê um celular no chão do táxi.",
        },
        // Sentence 3
        {
          segments: [
            { word: "“Is" },
            { word: "that" },
            { word: "your" },
            { word: "mobile" },
            { word: "phone?”" },
            { word: "she" },
            { word: "asks" },
            { word: "the" },
            { word: "driver." },
          ],
          translation: "“Esse celular é seu?”, ela pergunta ao motorista.",
        },
        // Sentence 4
        {
          segments: [
            { word: "He" },
            { word: "looks" },
            { word: "at" },
            { word: "it." },
          ],
          translation: "Ele olha para o aparelho.",
        },
        // Sentence 5
        {
          segments: [{ word: "“No,”" }, { word: "he" }, { word: "answers." }],
          translation: "“Não”, ele responde.",
        },
        // Sentence 6
        {
          segments: [
            { word: "“It’s" },
            { word: "the" },
            { word: "boy’s" },
            { word: "mobile.”" },
          ],
          translation: "“É o celular do garoto.”",
        },
        // Sentence 7
        {
          segments: [{ word: "Sarah" }, { word: "takes" }, { word: "it." }],
          translation: "Sarah o pega.",
        },
        // Sentence 8
        {
          segments: [
            { word: "“Perhaps" },
            { word: "I" },
            { word: "can" },
            { word: "find" },
            { word: "his" },
            { word: "address,”" },
            { word: "she" },
            { word: "says." },
          ],
          translation: "“Talvez eu consiga achar o endereço dele”, ela diz.",
        },
        // Sentence 9
        {
          segments: [
            { word: "“Yes!" },
            { word: "His" },
            { word: "name’s" },
            { word: "Michael." },
            { word: "Tomorrow" },
            { word: "he’s" },
            { word: "at" },
            { word: "Ninety" },
            { word: "Mile" },
            { word: "Beach." },
            { word: "We" },
            { word: "can" },
            { word: "give" },
            { word: "it" },
            { word: "to" },
            { word: "him" },
            { word: "there.”" },
          ],
          translation:
            "“Sim! O nome dele é Michael. Amanhã ele vai estar na Ninety Mile Beach. Podemos devolver para ele lá.”",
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
      prose: `The girls wait at Ninety Mile Beach. They eat and watch the buses. The buses aren't driving on a road — they are driving on the long beach. “Look for Michael!” Jessica says. But Sarah is looking at the sea. Suddenly, Jessica sees him. “He's on that bus!” she says. She waves. Michael waves to her, but the bus doesn't stop.`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-4", [
        // Sentence 1
        {
          segments: [
            { word: "The" },
            { word: "girls" },
            { word: "wait" },
            { word: "at" },
            { word: "Ninety" },
            { word: "Mile" },
            { word: "Beach." },
          ],
          translation: "As meninas esperam na Ninety Mile Beach.",
        },
        // Sentence 2
        {
          segments: [
            { word: "They" },
            { word: "eat" },
            { word: "and" },
            { word: "watch" },
            { word: "the" },
            { word: "buses." },
          ],
          translation: "Elas comem e ficam observando os ônibus.",
        },
        // Sentence 3
        {
          segments: [
            { word: "The" },
            { word: "buses" },
            { word: "aren’t" },
            { word: "driving" },
            { word: "on" },
            { word: "a" },
            { word: "road" },
            { word: "—" },
            { word: "they" },
            { word: "are" },
            { word: "driving" },
            { word: "on" },
            { word: "the" },
            { word: "long" },
            { word: "beach." },
          ],
          translation:
            "Os ônibus não estão andando numa estrada — estão andando na praia comprida.",
        },
        // Sentence 4
        {
          segments: [
            { word: "“Look" },
            { word: "for" },
            { word: "Michael!”" },
            { word: "Jessica" },
            { word: "says." },
          ],
          translation: "“Procura o Michael!”, diz Jessica.",
        },
        // Sentence 5
        {
          segments: [
            { word: "But" },
            { word: "Sarah" },
            { word: "is" },
            { word: "looking" },
            { word: "at" },
            { word: "the" },
            { word: "sea." },
          ],
          translation: "Mas Sarah está olhando para o mar.",
        },
        // Sentence 6
        {
          segments: [
            { word: "Suddenly," },
            { word: "Jessica" },
            { word: "sees" },
            { word: "him." },
          ],
          translation: "De repente, Jessica o vê.",
        },
        // Sentence 7
        {
          segments: [
            { word: "“He’s" },
            { word: "on" },
            { word: "that" },
            { word: "bus!”" },
            { word: "she" },
            { word: "says." },
          ],
          translation: "“Ele está naquele ônibus!”, ela diz.",
        },
        // Sentence 8
        {
          segments: [{ word: "She" }, { word: "waves." }],
          translation: "Ela acena.",
        },
        // Sentence 9
        {
          segments: [
            { word: "Michael" },
            { word: "waves" },
            { word: "to" },
            { word: "her," },
            { word: "but" },
            { word: "the" },
            { word: "bus" },
            { word: "doesn’t" },
            { word: "stop." },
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
      prose: `The girls get on a bus. “Can we catch him?” Jessica asks. “I don't know,” Sarah answers. “I can't see his bus now.” Suddenly, they hear a beep. Sarah looks at the mobile. “There's a message for Michael,” she says. She reads the message. “It's important,” she says. “Perhaps we can find him tomorrow at the Sky Tower in Auckland.”`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-5", [
        // Sentence 1
        {
          segments: [
            { word: "The" },
            { word: "girls" },
            { word: "get" },
            { word: "on" },
            { word: "a" },
            { word: "bus." },
          ],
          translation: "As meninas sobem num ônibus.",
        },
        // Sentence 2
        {
          segments: [
            { word: "“Can" },
            { word: "we" },
            { word: "catch" },
            { word: "him?”" },
            { word: "Jessica" },
            { word: "asks." },
          ],
          translation: "“A gente consegue alcançar ele?”, pergunta Jessica.",
        },
        // Sentence 3
        {
          segments: [
            { word: "“I" },
            { word: "don’t" },
            { word: "know,”" },
            { word: "Sarah" },
            { word: "answers." },
          ],
          translation: "“Não sei”, responde Sarah.",
        },
        // Sentence 4
        {
          segments: [
            { word: "“I" },
            { word: "can’t" },
            { word: "see" },
            { word: "his" },
            { word: "bus" },
            { word: "now.”" },
          ],
          translation: "“Não consigo mais ver o ônibus dele.”",
        },
        // Sentence 5
        {
          segments: [
            { word: "Suddenly," },
            { word: "they" },
            { word: "hear" },
            { word: "a" },
            { word: "beep." },
          ],
          translation: "De repente, elas ouvem um bipe.",
        },
        // Sentence 6
        {
          segments: [
            { word: "Sarah" },
            { word: "looks" },
            { word: "at" },
            { word: "the" },
            { word: "mobile." },
          ],
          translation: "Sarah olha para o celular.",
        },
        // Sentence 7
        {
          segments: [
            { word: "“There’s" },
            { word: "a" },
            { word: "message" },
            { word: "for" },
            { word: "Michael,”" },
            { word: "she" },
            { word: "says." },
          ],
          translation: "“Tem uma mensagem para o Michael”, ela diz.",
        },
        // Sentence 8
        {
          segments: [
            { word: "She" },
            { word: "reads" },
            { word: "the" },
            { word: "message." },
          ],
          translation: "Ela lê a mensagem.",
        },
        // Sentence 9
        {
          segments: [
            { word: "“It’s" },
            { word: "important,”" },
            { word: "she" },
            { word: "says." },
          ],
          translation: "“É importante”, ela diz.",
        },
        // Sentence 10
        {
          segments: [
            { word: "“Perhaps" },
            { word: "we" },
            { word: "can" },
            { word: "find" },
            { word: "him" },
            { word: "tomorrow" },
            { word: "at" },
            { word: "the" },
            { word: "Sky" },
            { word: "Tower" },
            { word: "in" },
            { word: "Auckland.”" },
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
      prose: `At the Sky Tower, the girls can't see Michael. “He isn't here,” Sarah says. A woman bungy jumps from the tower. “I can do that,” she says. “Are you coming, Jessica?” “No,” Jessica answers. “But I can watch you from here.” “Please watch my bag, too,” Sarah says. She gives her bag to Jessica and she goes up the tower.`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-6", [
        // Sentence 1
        {
          segments: [
            { word: "At" },
            { word: "the" },
            { word: "Sky" },
            { word: "Tower," },
            { word: "the" },
            { word: "girls" },
            { word: "can’t" },
            { word: "see" },
            { word: "Michael." },
          ],
          translation: "Na Sky Tower, as meninas não conseguem ver Michael.",
        },
        // Sentence 2
        {
          segments: [
            { word: "“He" },
            { word: "isn’t" },
            { word: "here,”" },
            { word: "Sarah" },
            { word: "says." },
          ],
          translation: "“Ele não está aqui”, diz Sarah.",
        },
        // Sentence 3
        {
          segments: [
            { word: "A" },
            { word: "woman" },
            { word: "bungy" },
            { word: "jumps" },
            { word: "from" },
            { word: "the" },
            { word: "tower." },
          ],
          translation: "Uma mulher salta de bungee jump da torre.",
        },
        // Sentence 4
        {
          segments: [
            { word: "“I" },
            { word: "can" },
            { word: "do" },
            { word: "that,”" },
            { word: "she" },
            { word: "says." },
          ],
          translation: "“Eu consigo fazer isso”, ela diz.",
        },
        // Sentence 5
        {
          segments: [
            { word: "“Are" },
            { word: "you" },
            { word: "coming," },
            { word: "Jessica?”" },
          ],
          translation: "“Você vem, Jessica?”",
        },
        // Sentence 6
        {
          segments: [
            { word: "“No,”" },
            { word: "Jessica" },
            { word: "answers." },
          ],
          translation: "“Não”, responde Jessica.",
        },
        // Sentence 7
        {
          segments: [
            { word: "“But" },
            { word: "I" },
            { word: "can" },
            { word: "watch" },
            { word: "you" },
            { word: "from" },
            { word: "here.”" },
          ],
          translation: "“Mas posso ficar olhando você daqui.”",
        },
        // Sentence 8
        {
          segments: [
            { word: "“Please" },
            { word: "watch" },
            { word: "my" },
            { word: "bag," },
            { word: "too,”" },
            { word: "Sarah" },
            { word: "says." },
          ],
          translation: "“Olha a minha bolsa também, por favor”, diz Sarah.",
        },
        // Sentence 9
        {
          segments: [
            { word: "She" },
            { word: "gives" },
            { word: "her" },
            { word: "bag" },
            { word: "to" },
            { word: "Jessica" },
            { word: "and" },
            { word: "she" },
            { word: "goes" },
            { word: "up" },
            { word: "the" },
            { word: "tower." },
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
      prose: `Sarah jumps. It is a very long jump. She comes down near the street and she sees Michael. Jessica sees him, too. “Michael! Come back! We've got your mobile!” she calls to him. But Michael is walking away. She runs after him. She doesn't take Sarah's bag. “Jessica! My bag!” Sarah calls.`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-7", [
        // Sentence 1
        {
          segments: [{ word: "Sarah" }, { word: "jumps." }],
          translation: "Sarah pula.",
        },
        // Sentence 2
        {
          segments: [
            { word: "It" },
            { word: "is" },
            { word: "a" },
            { word: "very" },
            { word: "long" },
            { word: "jump." },
          ],
          translation: "É um salto muito longo.",
        },
        // Sentence 3
        {
          segments: [
            { word: "She" },
            { word: "comes" },
            { word: "down" },
            { word: "near" },
            { word: "the" },
            { word: "street" },
            { word: "and" },
            { word: "she" },
            { word: "sees" },
            { word: "Michael." },
          ],
          translation: "Ela desce perto da rua e vê Michael.",
        },
        // Sentence 4
        {
          segments: [
            { word: "Jessica" },
            { word: "sees" },
            { word: "him," },
            { word: "too." },
          ],
          translation: "Jessica também o vê.",
        },
        // Sentence 5
        {
          segments: [
            { word: "“Michael!" },
            { word: "Come" },
            { word: "back!" },
            { word: "We’ve" },
            { word: "got" },
            { word: "your" },
            { word: "mobile!”" },
            { word: "she" },
            { word: "calls" },
            { word: "to" },
            { word: "him." },
          ],
          translation:
            "“Michael! Volta! Estamos com o seu celular!”, ela grita para ele.",
        },
        // Sentence 6
        {
          segments: [
            { word: "But" },
            { word: "Michael" },
            { word: "is" },
            { word: "walking" },
            { word: "away." },
          ],
          translation: "Mas Michael está indo embora.",
        },
        // Sentence 7
        {
          segments: [
            { word: "She" },
            { word: "runs" },
            { word: "after" },
            { word: "him." },
          ],
          translation: "Ela corre atrás dele.",
        },
        // Sentence 8
        {
          segments: [
            { word: "She" },
            { word: "doesn’t" },
            { word: "take" },
            { word: "Sarah’s" },
            { word: "bag." },
          ],
          translation: "Ela não leva a bolsa de Sarah.",
        },
        // Sentence 9
        {
          segments: [
            { word: "“Jessica!" },
            { word: "My" },
            { word: "bag!”" },
            { word: "Sarah" },
            { word: "calls." },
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
      prose: `Jessica and Sarah are very unhappy. They can't find Michael and they can't find Sarah's bag. Sarah has no money now. “Sorry,” Jessica says. “But I've got some money — and we've got tickets for the glow-worm caves.” “OK. Let's go there tomorrow,” Sarah says. “Michael is going, too. We can look for him there.”`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-8", [
        // Sentence 1
        {
          segments: [
            { word: "Jessica" },
            { word: "and" },
            { word: "Sarah" },
            { word: "are" },
            { word: "very" },
            { word: "unhappy." },
          ],
          translation: "Jessica e Sarah estão muito chateadas.",
        },
        // Sentence 2
        {
          segments: [
            { word: "They" },
            { word: "can’t" },
            { word: "find" },
            { word: "Michael" },
            { word: "and" },
            { word: "they" },
            { word: "can’t" },
            { word: "find" },
            { word: "Sarah’s" },
            { word: "bag." },
          ],
          translation:
            "Elas não conseguem encontrar Michael nem a bolsa de Sarah.",
        },
        // Sentence 3
        {
          segments: [
            { word: "Sarah" },
            { word: "has" },
            { word: "no" },
            { word: "money" },
            { word: "now." },
          ],
          translation: "Sarah está sem dinheiro agora.",
        },
        // Sentence 4
        {
          segments: [
            { word: "“Sorry,”" },
            { word: "Jessica" },
            { word: "says." },
          ],
          translation: "“Desculpa”, diz Jessica.",
        },
        // Sentence 5
        {
          segments: [
            { word: "“But" },
            { word: "I’ve" },
            { word: "got" },
            { word: "some" },
            { word: "money" },
            { word: "—" },
            { word: "and" },
            { word: "we’ve" },
            { word: "got" },
            { word: "tickets" },
            { word: "for" },
            { word: "the" },
            { word: "glow-worm" },
            { word: "caves.”" },
          ],
          translation:
            "“Mas eu tenho algum dinheiro — e temos ingressos para as cavernas dos vaga-lumes.”",
        },
        // Sentence 6
        {
          segments: [
            { word: "“OK." },
            { word: "Let’s" },
            { word: "go" },
            { word: "there" },
            { word: "tomorrow,”" },
            { word: "Sarah" },
            { word: "says." },
          ],
          translation: "“Tudo bem. Vamos lá amanhã”, diz Sarah.",
        },
        // Sentence 7
        {
          segments: [
            { word: "“Michael" },
            { word: "is" },
            { word: "going," },
            { word: "too." },
            { word: "We" },
            { word: "can" },
            { word: "look" },
            { word: "for" },
            { word: "him" },
            { word: "there.”" },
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
      prose: `The girls go on a boat into the dark cave. The lights from the glow-worms are very beautiful and it is very quiet. Suddenly, there is a beep from Michael's mobile. The lights go dark. The people in the boat are angry. “No mobiles!” they say. “We're very sorry,” Sarah says. She sees a new message for Michael. “Perhaps we can find him in Rotorua.”`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-9", [
        // Sentence 1
        {
          segments: [
            { word: "The" },
            { word: "girls" },
            { word: "go" },
            { word: "on" },
            { word: "a" },
            { word: "boat" },
            { word: "into" },
            { word: "the" },
            { word: "dark" },
            { word: "cave." },
          ],
          translation: "As meninas entram de barco na caverna escura.",
        },
        // Sentence 2
        {
          segments: [
            { word: "The" },
            { word: "lights" },
            { word: "from" },
            { word: "the" },
            { word: "glow-worms" },
            { word: "are" },
            { word: "very" },
            { word: "beautiful" },
            { word: "and" },
            { word: "it" },
            { word: "is" },
            { word: "very" },
            { word: "quiet." },
          ],
          translation:
            "As luzes dos vaga-lumes são muito bonitas e o lugar é muito silencioso.",
        },
        // Sentence 3
        {
          segments: [
            { word: "Suddenly," },
            { word: "there" },
            { word: "is" },
            { word: "a" },
            { word: "beep" },
            { word: "from" },
            { word: "Michael’s" },
            { word: "mobile." },
          ],
          translation: "De repente, toca um bipe no celular de Michael.",
        },
        // Sentence 4
        {
          segments: [
            { word: "The" },
            { word: "lights" },
            { word: "go" },
            { word: "dark." },
          ],
          translation: "As luzes se apagam.",
        },
        // Sentence 5
        {
          segments: [
            { word: "The" },
            { word: "people" },
            { word: "in" },
            { word: "the" },
            { word: "boat" },
            { word: "are" },
            { word: "angry." },
          ],
          translation: "As pessoas no barco ficam irritadas.",
        },
        // Sentence 6
        {
          segments: [
            { word: "“No" },
            { word: "mobiles!”" },
            { word: "they" },
            { word: "say." },
          ],
          translation: "“Nada de celulares!”, elas dizem.",
        },
        // Sentence 7
        {
          segments: [
            { word: "“We’re" },
            { word: "very" },
            { word: "sorry,”" },
            { word: "Sarah" },
            { word: "says." },
          ],
          translation: "“Sentimos muito”, diz Sarah.",
        },
        // Sentence 8
        {
          segments: [
            { word: "She" },
            { word: "sees" },
            { word: "a" },
            { word: "new" },
            { word: "message" },
            { word: "for" },
            { word: "Michael." },
          ],
          translation: "Ela vê uma nova mensagem para Michael.",
        },
        // Sentence 9
        {
          segments: [
            { word: "“Perhaps" },
            { word: "we" },
            { word: "can" },
            { word: "find" },
            { word: "him" },
            { word: "in" },
            { word: "Rotorua.”" },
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
      prose: `“Rotorua is very interesting,” Jessica says. “I like the hot water.” “Yes,” Sarah answers, “but I can't see Michael.” “Where is he tomorrow?” Jessica asks. Sarah looks at the mobile. “He's in the South Island,” she says. “The boat's very expensive. Can we go?” “Yes,” Jessica says. “I've got money for the tickets.”`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-10", [
        // Sentence 1
        {
          segments: [
            { word: "“Rotorua" },
            { word: "is" },
            { word: "very" },
            { word: "interesting,”" },
            { word: "Jessica" },
            { word: "says." },
          ],
          translation: "“Rotorua é muito interessante”, diz Jessica.",
        },
        // Sentence 2
        {
          segments: [
            { word: "“I" },
            { word: "like" },
            { word: "the" },
            { word: "hot" },
            { word: "water.”" },
          ],
          translation: "“Eu gosto da água quente.”",
        },
        // Sentence 3
        {
          segments: [
            { word: "“Yes,”" },
            { word: "Sarah" },
            { word: "answers," },
            { word: "“but" },
            { word: "I" },
            { word: "can’t" },
            { word: "see" },
            { word: "Michael.”" },
          ],
          translation:
            "“Sim”, responde Sarah, “mas não consigo ver o Michael.”",
        },
        // Sentence 4
        {
          segments: [
            { word: "“Where" },
            { word: "is" },
            { word: "he" },
            { word: "tomorrow?”" },
            { word: "Jessica" },
            { word: "asks." },
          ],
          translation: "“Onde ele vai estar amanhã?”, pergunta Jessica.",
        },
        // Sentence 5
        {
          segments: [
            { word: "Sarah" },
            { word: "looks" },
            { word: "at" },
            { word: "the" },
            { word: "mobile." },
          ],
          translation: "Sarah olha para o celular.",
        },
        // Sentence 6
        {
          segments: [
            { word: "“He’s" },
            { word: "in" },
            { word: "the" },
            { word: "South" },
            { word: "Island,”" },
            { word: "she" },
            { word: "says." },
          ],
          translation: "“Ele está na Ilha Sul”, ela diz.",
        },
        // Sentence 7
        {
          segments: [
            { word: "“The" },
            { word: "boat’s" },
            { word: "very" },
            { word: "expensive." },
            { word: "Can" },
            { word: "we" },
            { word: "go?”" },
          ],
          translation: "“O barco é muito caro. A gente pode ir?”",
        },
        // Sentence 8
        {
          segments: [
            { word: "“Yes,”" },
            { word: "Jessica" },
            { word: "says." },
          ],
          translation: "“Sim”, diz Jessica.",
        },
        // Sentence 9
        {
          segments: [
            { word: "“I’ve" },
            { word: "got" },
            { word: "money" },
            { word: "for" },
            { word: "the" },
            { word: "tickets.”" },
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
      prose: `Sarah and Jessica take a boat to the South Island. It is very cold, but the café is expensive. Suddenly, there is a beep from Michael's mobile phone. “Oh, no! Not again!” Sarah says. She reads the message. “Michael's mother and father are worrying about him, and we can't find him. Let's take his mobile phone to the police station in Kaikoura.”`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-11", [
        // Sentence 1
        {
          segments: [
            { word: "Sarah" },
            { word: "and" },
            { word: "Jessica" },
            { word: "take" },
            { word: "a" },
            { word: "boat" },
            { word: "to" },
            { word: "the" },
            { word: "South" },
            { word: "Island." },
          ],
          translation: "Sarah e Jessica pegam um barco para a Ilha Sul.",
        },
        // Sentence 2
        {
          segments: [
            { word: "It" },
            { word: "is" },
            { word: "very" },
            { word: "cold," },
            { word: "but" },
            { word: "the" },
            { word: "café" },
            { word: "is" },
            { word: "expensive." },
          ],
          translation: "Está muito frio, mas o café é caro.",
        },
        // Sentence 3
        {
          segments: [
            { word: "Suddenly," },
            { word: "there" },
            { word: "is" },
            { word: "a" },
            { word: "beep" },
            { word: "from" },
            { word: "Michael’s" },
            { word: "mobile" },
            { word: "phone." },
          ],
          translation: "De repente, toca um bipe no celular de Michael.",
        },
        // Sentence 4
        {
          segments: [
            { word: "“Oh," },
            { word: "no!" },
            { word: "Not" },
            { word: "again!”" },
            { word: "Sarah" },
            { word: "says." },
          ],
          translation: "“Ah, não! De novo não!”, diz Sarah.",
        },
        // Sentence 5
        {
          segments: [
            { word: "She" },
            { word: "reads" },
            { word: "the" },
            { word: "message." },
          ],
          translation: "Ela lê a mensagem.",
        },
        // Sentence 6
        {
          segments: [
            { word: "“Michael’s" },
            { word: "mother" },
            { word: "and" },
            { word: "father" },
            { word: "are" },
            { word: "worrying" },
            { word: "about" },
            { word: "him," },
            { word: "and" },
            { word: "we" },
            { word: "can’t" },
            { word: "find" },
            { word: "him." },
            { word: "Let’s" },
            { word: "take" },
            { word: "his" },
            { word: "mobile" },
            { word: "phone" },
            { word: "to" },
            { word: "the" },
            { word: "police" },
            { word: "station" },
            { word: "in" },
            { word: "Kaikoura.”" },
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
      prose: `The girls take the phone to the police station. Then they go down to the sea. “Let's go and see the whales,” Jessica says. “We can't,” Sarah answers. “The tickets are expensive.” Suddenly, Jessica sees Michael. She runs to him. “Your mobile's at the police station,” she says, “and you've got messages from home.”`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-12", [
        // Sentence 1
        {
          segments: [
            { word: "The" },
            { word: "girls" },
            { word: "take" },
            { word: "the" },
            { word: "phone" },
            { word: "to" },
            { word: "the" },
            { word: "police" },
            { word: "station." },
          ],
          translation: "As meninas levam o telefone para a delegacia.",
        },
        // Sentence 2
        {
          segments: [
            { word: "Then" },
            { word: "they" },
            { word: "go" },
            { word: "down" },
            { word: "to" },
            { word: "the" },
            { word: "sea." },
          ],
          translation: "Depois descem para o mar.",
        },
        // Sentence 3
        {
          segments: [
            { word: "“Let’s" },
            { word: "go" },
            { word: "and" },
            { word: "see" },
            { word: "the" },
            { word: "whales,”" },
            { word: "Jessica" },
            { word: "says." },
          ],
          translation: "“Vamos ver as baleias”, diz Jessica.",
        },
        // Sentence 4
        {
          segments: [
            { word: "“We" },
            { word: "can’t,”" },
            { word: "Sarah" },
            { word: "answers." },
          ],
          translation: "“Não podemos”, responde Sarah.",
        },
        // Sentence 5
        {
          segments: [
            { word: "“The" },
            { word: "tickets" },
            { word: "are" },
            { word: "expensive.”" },
          ],
          translation: "“Os ingressos são caros.”",
        },
        // Sentence 6
        {
          segments: [
            { word: "Suddenly," },
            { word: "Jessica" },
            { word: "sees" },
            { word: "Michael." },
          ],
          translation: "De repente, Jessica vê Michael.",
        },
        // Sentence 7
        {
          segments: [
            { word: "She" },
            { word: "runs" },
            { word: "to" },
            { word: "him." },
          ],
          translation: "Ela corre até ele.",
        },
        // Sentence 8
        {
          segments: [
            { word: "“Your" },
            { word: "mobile’s" },
            { word: "at" },
            { word: "the" },
            { word: "police" },
            { word: "station,”" },
            { word: "she" },
            { word: "says," },
            { word: "“and" },
            { word: "you’ve" },
            { word: "got" },
            { word: "messages" },
            { word: "from" },
            { word: "home.”" },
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
      prose: `Michael quickly calls home. He smiles. “My mother and father are well,” he says, “and they've got £100,000 from the lottery! They're sending some money to me for my holiday. Now I can give you a surprise.” “What surprise?” Jessica asks. “Wait and see,” Michael says. He walks to the Whale Watch ticket office.`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-13", [
        // Sentence 1
        {
          segments: [
            { word: "Michael" },
            { word: "quickly" },
            { word: "calls" },
            { word: "home." },
          ],
          translation: "Michael liga rapidamente para casa.",
        },
        // Sentence 2
        {
          segments: [{ word: "He" }, { word: "smiles." }],
          translation: "Ele sorri.",
        },
        // Sentence 3
        {
          segments: [
            { word: "“My" },
            { word: "mother" },
            { word: "and" },
            { word: "father" },
            { word: "are" },
            { word: "well,”" },
            { word: "he" },
            { word: "says," },
            { word: "“and" },
            { word: "they’ve" },
            { word: "got" },
            { word: "£100,000" },
            { word: "from" },
            { word: "the" },
            { word: "lottery!" },
            { word: "They’re" },
            { word: "sending" },
            { word: "some" },
            { word: "money" },
            { word: "to" },
            { word: "me" },
            { word: "for" },
            { word: "my" },
            { word: "holiday." },
            { word: "Now" },
            { word: "I" },
            { word: "can" },
            { word: "give" },
            { word: "you" },
            { word: "a" },
            { word: "surprise.”" },
          ],
          translation:
            "“Meu pai e minha mãe estão bem”, ele diz, “e ganharam £100.000 na loteria! Vão me mandar um dinheiro para as minhas férias. Agora eu posso dar uma surpresa para vocês.”",
        },
        // Sentence 4
        {
          segments: [
            { word: "“What" },
            { word: "surprise?”" },
            { word: "Jessica" },
            { word: "asks." },
          ],
          translation: "“Que surpresa?”, pergunta Jessica.",
        },
        // Sentence 5
        {
          segments: [
            { word: "“Wait" },
            { word: "and" },
            { word: "see,”" },
            { word: "Michael" },
            { word: "says." },
          ],
          translation: "“Espera e vai ver”, diz Michael.",
        },
        // Sentence 6
        {
          segments: [
            { word: "He" },
            { word: "walks" },
            { word: "to" },
            { word: "the" },
            { word: "Whale" },
            { word: "Watch" },
            { word: "ticket" },
            { word: "office." },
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
      prose: `“Thank you for my mobile,” Michael says to the girls. “Thank you for the surprise,” Jessica says. She is very excited. “Do you like the whales?” Michael asks. “I love them,” Jessica answers. “They're beautiful.” “Yes, and New Zealand is beautiful, too,” Sarah says. “This is an adventure!”`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-14", [
        // Sentence 1
        {
          segments: [
            { word: "“Thank" },
            { word: "you" },
            { word: "for" },
            { word: "my" },
            { word: "mobile,”" },
            { word: "Michael" },
            { word: "says" },
            { word: "to" },
            { word: "the" },
            { word: "girls." },
          ],
          translation: "“Obrigado pelo meu celular”, diz Michael às meninas.",
        },
        // Sentence 2
        {
          segments: [
            { word: "“Thank" },
            { word: "you" },
            { word: "for" },
            { word: "the" },
            { word: "surprise,”" },
            { word: "Jessica" },
            { word: "says." },
          ],
          translation: "“Obrigada pela surpresa”, diz Jessica.",
        },
        // Sentence 3
        {
          segments: [
            { word: "She" },
            { word: "is" },
            { word: "very" },
            { word: "excited." },
          ],
          translation: "Ela está muito animada.",
        },
        // Sentence 4
        {
          segments: [
            { word: "“Do" },
            { word: "you" },
            { word: "like" },
            { word: "the" },
            { word: "whales?”" },
            { word: "Michael" },
            { word: "asks." },
          ],
          translation: "“Vocês gostam das baleias?”, pergunta Michael.",
        },
        // Sentence 5
        {
          segments: [
            { word: "“I" },
            { word: "love" },
            { word: "them,”" },
            { word: "Jessica" },
            { word: "answers." },
          ],
          translation: "“Eu adoro”, responde Jessica.",
        },
        // Sentence 6
        {
          segments: [{ word: "“They’re" }, { word: "beautiful.”" }],
          translation: "“Elas são lindas.”",
        },
        // Sentence 7
        {
          segments: [
            { word: "“Yes," },
            { word: "and" },
            { word: "New" },
            { word: "Zealand" },
            { word: "is" },
            { word: "beautiful," },
            { word: "too,”" },
            { word: "Sarah" },
            { word: "says." },
          ],
          translation: "“Sim, e a Nova Zelândia também é linda”, diz Sarah.",
        },
        // Sentence 8
        {
          segments: [
            { word: "“This" },
            { word: "is" },
            { word: "an" },
            { word: "adventure!”" },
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
