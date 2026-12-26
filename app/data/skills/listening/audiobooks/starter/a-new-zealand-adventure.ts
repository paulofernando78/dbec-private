import type { AudiobookQuestion, AudiobookRetell } from "../index";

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
      prose: "Sarah and Jessica arrive in New Zealand for a holiday. They find a mobile phone in the taxi from the airport. It is Michael's mobile, but can they find him? He has messages from home — are they important? Go with the girls on a New Zealand adventure.",
      localMedia: `local-media/images/skills/listening/audiobooks/starter/a-new-zealand-adventure/cover.avif`,
      r2: `${imageBase}/cover.avif`,
      imageAlt: "Cover of A New Zealand Adventure.",
      mediaPosition: "left",
    },
    // Page 1
    {
      id: "page-1",
      title: "Page 1",
      prose: `Sarah and Jessica are going to New Zealand for a holiday. They are very excited. Jessica is near the window. “Look!” she says, “There's Auckland! We're here!” “But we're late,” Sarah answers. “When's our bus?” “At one o'clock,” Jessica says. “We can get a taxi from the airport to the bus station.”`,
      sentences: sentenceTracks("page-1", [
        // Sentence 1
        [
          { text: "Sarah and Jessica", start: 0 },
          { text: "are going to", start: 1.7 },
          { text: "New Zealand", start: 3.1 },
          { text: "for a", start: 4.6 },
          { text: "holiday.", start: 5.6 },
        ],
        // Sentence 2
        [
          { text: "They are", start: 0 },
          { text: "very", start: 1.1 },
          { text: "excited.", start: 2 },
        ],
        // Sentence 3
        [
          { text: "Jessica is", start: 0 },
          { text: "near", start: 1.5 },
          { text: "the", start: 2.7 },
          { text: "window.", start: 4 },
        ],
        // Sentence 4
        [
          { text: "“Look!”", start: 0 },
          { text: "she says", start: 1.1 },
        ],
        // Sentence 5
        [
          { text: "“There’s Auckland!", start: 0 },
          { text: "We’re", start: 1.7 },
          { text: "here!”", start: 2.95 },
        ],
        // Sentence 6
        [
          { text: "“But”", start: 0 },
          { text: "“we’re”", start: 0.63 },
          { text: "“late,”", start: 1.69 },
          { text: "Sarah", start: 2.90 },
          { text: "answers.", start: 3.9 },
        ],
        // Sentence 7
        [
          { text: "“When’s", start: 0 },
          { text: "“our", start: 0.62 },
          { text: "“bus?”", start: 1.3 }
        ],
        // Sentence 8
        [
          { text: "“At one", start: 0 },
          { text: "“o’clock,”", start: 0.78 },
          { text: "Jessica says.", start: 1.75 },
        ],
        // Sentence 9
        [
          { text: "“We can", start: 0 },
          { text: "“get a", start: 1.3 },
          { text: "taxi", start: 2.1 },
          { text: "from", start: 3 },
          { text: "the", start: 4.1 },
          { text: "airport to", start: 5 },
          { text: "the", start: 7 },
          { text: "bus station.”", start: 7.8 },
        ],
      ]),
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
      localMedia: `local-media/images/skills/listening/audiobooks/starter/a-new-zealand-adventure/page-1.avif`,
      r2: `${imageBase}/page-1.avif`,
      imageAlt: "Sarah and Jessica arriving in New Zealand by plane.",
      mediaPosition: "left",
    },
    // Page 2
    {
      id: "page-2",
      title: "Page 2",
      timestamp: "0:31",
      prose: `At the airport, the girls look for a taxi. “Look!” Jessica says. “That boy's waving to us!” “Excuse me! Are you late?” the boy calls to them. “Do you want this taxi? I can wait.” “Thank you very much!” the girls answer. “To the bus station, please,” Sarah says to the driver. She smiles at the boy and they drive away.`,
      sentences: sentenceTracks("page-2", [
        [
          { text: "At the airport,", start: 0 },
          { text: "the girls look", start: 1.28 },
          { text: "for a taxi.", start: 2.31 },
        ],
        [
          { text: "“Look!”", start: 0 },
          { text: "Jessica says.", start: 1.06 },
        ],
        [
          { text: "“That boy’s waving", start: 0 },
          { text: "to us!”", start: 1.45 },
        ],
        [
          { text: "“Excuse me! Are", start: 0 },
          { text: "you late?” the", start: 1.23 },
          { text: "boy calls", start: 2.42 },
          { text: "to them.", start: 2.95 },
        ],
        [
          { text: "“Do you want", start: 0 },
          { text: "this taxi?", start: 0.6 },
          { text: "I can wait.”", start: 1.7 },
        ],
        [
          { text: "“Thank you very", start: 0 },
          { text: "much!” the", start: 0.92 },
          { text: "girls answer.", start: 1.95 },
        ],
        [
          { text: "“To the bus", start: 0 },
          { text: "station, please,”", start: 0.51 },
          { text: "Sarah says to", start: 1.77 },
          { text: "the driver.", start: 2.4 },
        ],
        [
          { text: "She smiles at", start: 0 },
          { text: "the boy", start: 0.99 },
          { text: "and they", start: 2.28 },
          { text: "drive away.", start: 2.8 },
        ],
      ]),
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
      localMedia: `local-media/images/skills/listening/audiobooks/starter/a-new-zealand-adventure/page-2.avif`,
      r2: `${imageBase}/page-2.avif`,
      imageAlt: "The girls finding a taxi outside the airport.",
      mediaPosition: "left",
    },
    // Page 3
    {
      id: "page-3",
      title: "Page 3",
      timestamp: "1:08",
      prose: `The taxi stops at the bus station. Suddenly, Jessica sees a mobile phone on the taxi floor. “Is that your mobile phone?” she asks the driver. He looks at it. “No,” he answers. “It's the boy's mobile.” Sarah takes it. “Perhaps I can find his address,” she says. “Yes! His name's Michael. Tomorrow he's at Ninety Mile Beach. We can give it to him there.”`,
      sentences: sentenceTracks("page-3", [
        [
          { text: "The taxi", start: 0 },
          { text: "stops at", start: 0.64 },
          { text: "the bus station.", start: 1.71 },
        ],
        [
          { text: "Suddenly, Jessica", start: 0 },
          { text: "sees a mobile", start: 1.01 },
          { text: "phone on the", start: 2.06 },
          { text: "taxi floor.", start: 3.01 },
        ],
        [
          { text: "“Is that", start: 0 },
          { text: "your mobile", start: 0.45 },
          { text: "phone?”", start: 1.33 },
          { text: "she asks", start: 2.12 },
          { text: "the driver.", start: 2.57 },
        ],
        [
          { text: "He looks", start: 0.12 },
          { text: "at it.", start: 0.52 },
        ],
        [
          { text: "“No,”", start: 0 },
          { text: "he", start: 1.12 },
          { text: "answers.", start: 1.69 },
        ],
        [
          { text: "“It’s the", start: 0 },
          { text: "boy’s mobile.”", start: 0.48 },
        ],
        [{ text: "Sarah takes it.", start: 0 }],
        [
          { text: "“Perhaps I can", start: 0 },
          { text: "find his address,”", start: 0.81 },
          { text: "she", start: 2.35 },
          { text: "says.", start: 2.8 },
        ],
        [
          { text: "“Yes! His", start: 0 },
          { text: "name’s Michael. Tomorrow", start: 0.88 },
          { text: "he’s at Ninety", start: 2.22 },
          { text: "Mile Beach. We", start: 3.1 },
          { text: "can", start: 3.97 },
          { text: "give", start: 4.87 },
          { text: "it to", start: 5.32 },
          { text: "him there.”", start: 5.66 },
        ],
      ]),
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
      localMedia: `local-media/images/skills/listening/audiobooks/starter/a-new-zealand-adventure/page-3.avif`,
      r2: `${imageBase}/page-3.avif`,
      imageAlt: "Sarah and Jessica discovering a mobile phone in the taxi.",
      mediaPosition: "left",
    },
    // Page 4
    {
      id: "page-4",
      title: "Page 4",
      timestamp: "1:47",
      prose: `The girls wait at Ninety Mile Beach. They eat and watch the buses. The buses aren't driving on a road — they are driving on the long beach. “Look for Michael!” Jessica says. But Sarah is looking at the sea. Suddenly, Jessica sees him. “He's on that bus!” she says. She waves. Michael waves to her, but the bus doesn't stop.`,
      sentences: sentenceTracks("page-4", [
        [
          { text: "The girls wait", start: 0 },
          { text: "at Ninety", start: 1.47 },
          { text: "Mile Beach.", start: 2.32 },
        ],
        [
          { text: "They eat", start: 0 },
          { text: "and watch", start: 0.98 },
          { text: "the buses.", start: 1.64 },
        ],
        [
          { text: "The buses aren’t", start: 0 },
          { text: "driving on a", start: 1.21 },
          { text: "road", start: 2.14 },
          { text: "— they are", start: 3 },
          { text: "driving on the", start: 4.32 },
          { text: "long beach.", start: 5.27 },
        ],
        [
          { text: "“Look for Michael!”", start: 0 },
          { text: "Jessica says.", start: 1.59 },
        ],
        [
          { text: "But Sarah", start: 0 },
          { text: "is looking at", start: 1.11 },
          { text: "the sea.", start: 2.25 },
        ],
        [
          { text: "Suddenly,", start: 0 },
          { text: "Jessica sees him.", start: 0.92 },
        ],
        [
          { text: "“He’s on", start: 0 },
          { text: "that bus!”", start: 0.57 },
          { text: "she says.", start: 1.65 },
        ],
        [{ text: "She waves.", start: 0 }],
        [
          { text: "Michael waves to", start: 0 },
          { text: "her, but", start: 1.03 },
          { text: "the", start: 2 },
          { text: "bus", start: 2.46 },
          { text: "doesn’t stop.", start: 3.21 },
        ],
      ]),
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
      localMedia: `local-media/images/skills/listening/audiobooks/starter/a-new-zealand-adventure/page-4.avif`,
      r2: `${imageBase}/page-4.avif`,
      imageAlt: "The girls watching buses drive along Ninety Mile Beach.",
      mediaPosition: "left",
    },
    // Page 5
    {
      id: "page-5",
      title: "Page 5",
      timestamp: "2:22",
      prose: `The girls get on a bus. “Can we catch him?” Jessica asks. “I don't know,” Sarah answers. “I can't see his bus now.” Suddenly, they hear a beep. Sarah looks at the mobile. “There's a message for Michael,” she says. She reads the message. “It's important,” she says. “Perhaps we can find him tomorrow at the Sky Tower in Auckland.”`,
      sentences: sentenceTracks("page-5", [
        [
          { text: "The girls get", start: 0 },
          { text: "on a bus.", start: 1.71 },
        ],
        [
          { text: "“Can", start: 0 },
          { text: "we catch", start: 0.49 },
          { text: "him?” Jessica asks.", start: 1.52 },
        ],
        [
          { text: "“I don’t know,”", start: 0 },
          { text: "Sarah answers.", start: 1.59 },
        ],
        [
          { text: "“I can’t see", start: 0 },
          { text: "his bus now.”", start: 1.53 },
        ],
        [
          { text: "Suddenly, they hear", start: 0 },
          { text: "a beep.", start: 2.01 },
        ],
        [
          { text: "Sarah looks at", start: 0 },
          { text: "the mobile.", start: 1.77 },
        ],
        [
          { text: "“There’s a message", start: 0 },
          { text: "for Michael,” she", start: 1.89 },
          { text: "says.", start: 3.72 },
        ],
        [
          { text: "She reads the", start: 0 },
          { text: "message.", start: 1.71 },
        ],
        [
          { text: "“It’s important,” she", start: 0 },
          { text: "says.", start: 1.95 },
        ],
        [
          { text: "“Perhaps we can", start: 0 },
          { text: "find him tomorrow", start: 1.04 },
          { text: "at", start: 2.34 },
          { text: "the Sky Tower", start: 2.83 },
          { text: "in Auckland.”", start: 4.26 },
        ],
      ]),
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
      localMedia: `local-media/images/skills/listening/audiobooks/starter/a-new-zealand-adventure/page-5.avif`,
      r2: `${imageBase}/page-5.avif`,
      imageAlt: "Sarah reading Michael's message on a bus.",
      mediaPosition: "left",
    },
    // Page 6
    {
      id: "page-6",
      title: "Page 6",
      timestamp: "2:59",
      prose: `At the Sky Tower, the girls can't see Michael. “He isn't here,” Sarah says. A woman bungy jumps from the tower. “I can do that,” she says. “Are you coming, Jessica?” “No,” Jessica answers. “But I can watch you from here.” “Please watch my bag, too,” Sarah says. She gives her bag to Jessica and she goes up the tower.`,
      sentences: sentenceTracks("page-6", [
        [
          { text: "At the", start: 0 },
          { text: "Sky Tower,", start: 0.46 },
          { text: "the girls", start: 1.64 },
          { text: "can’t see Michael.", start: 2.3 },
        ],
        [
          { text: "“He isn’t here,”", start: 0 },
          { text: "Sarah says.", start: 1.65 },
        ],
        [
          { text: "A woman bungy", start: 0 },
          { text: "jumps from the", start: 1.71 },
          { text: "tower.", start: 3.48 },
        ],
        [
          { text: "“I can do", start: 0 },
          { text: "that,” she says.", start: 1.41 },
        ],
        [
          { text: "“Are you coming,", start: 0 },
          { text: "Jessica?”", start: 2.17 },
        ],
        [{ text: "“No,” Jessica answers.", start: 0 }],
        [
          { text: "“But I can", start: 0 },
          { text: "watch you from", start: 1.47 },
          { text: "here.”", start: 3.24 },
        ],
        [
          { text: "“Please watch my", start: 0 },
          { text: "bag, too,”", start: 1.16 },
          { text: "Sarah says.", start: 1.96 },
        ],
        [
          { text: "She gives her", start: 0 },
          { text: "bag to Jessica", start: 0.84 },
          { text: "and", start: 1.76 },
          { text: "she goes up", start: 2.57 },
          { text: "the tower.", start: 3.42 },
        ],
      ]),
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
      localMedia: `local-media/images/skills/listening/audiobooks/starter/a-new-zealand-adventure/page-6.avif`,
      r2: `${imageBase}/page-6.avif`,
      imageAlt: "Sarah and Jessica at Auckland's Sky Tower.",
      mediaPosition: "left",
    },
    // Page 7
    {
      id: "page-7",
      title: "Page 7",
      timestamp: "3:34",
      prose: `Sarah jumps. It is a very long jump. She comes down near the street and she sees Michael. Jessica sees him, too. “Michael! Come back! We've got your mobile!” she calls to him. But Michael is walking away. She runs after him. She doesn't take Sarah's bag. “Jessica! My bag!” Sarah calls.`,
      sentences: sentenceTracks("page-7", [
        [{ text: "Sarah jumps.", start: 0 }],
        [
          { text: "It is a", start: 0 },
          { text: "very long jump.", start: 1.35 },
        ],
        [
          { text: "She comes down", start: 0 },
          { text: "near the street", start: 1.77 },
          { text: "and she sees", start: 3.6 },
          { text: "Michael.", start: 5.25 },
        ],
        [
          { text: "Jessica sees him,", start: 0 },
          { text: "too.", start: 2.29 },
        ],
        [
          { text: "“Michael! Come back!", start: 0 },
          { text: "We’ve got your", start: 2.3 },
          { text: "mobile!” she calls", start: 4.01 },
          { text: "to him.", start: 5.9 },
        ],
        [
          { text: "But Michael is", start: 0 },
          { text: "walking away.", start: 1.77 },
        ],
        [
          { text: "She runs", start: 0 },
          { text: "after him.", start: 0.76 },
        ],
        [
          { text: "She doesn’t", start: 0 },
          { text: "take Sarah’s bag.", start: 0.76 },
        ],
        [
          { text: "“Jessica! My bag!”", start: 0 },
          { text: "Sarah calls.", start: 1.77 },
        ],
      ]),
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
      localMedia: `local-media/images/skills/listening/audiobooks/starter/a-new-zealand-adventure/page-7.avif`,
      r2: `${imageBase}/page-7.avif`,
      imageAlt: "Sarah bungy jumping from the Sky Tower.",
      mediaPosition: "left",
    },
    // Page 8
    {
      id: "page-8",
      title: "Page 8",
      timestamp: "4:10",
      prose: `Jessica and Sarah are very unhappy. They can't find Michael and they can't find Sarah's bag. Sarah has no money now. “Sorry,” Jessica says. “But I've got some money — and we've got tickets for the glow-worm caves.” “OK. Let's go there tomorrow,” Sarah says. “Michael is going, too. We can look for him there.”`,
      sentences: sentenceTracks("page-8", [
        [
          { text: "Jessica and Sarah", start: 0 },
          { text: "are very unhappy.", start: 1.95 },
        ],
        [
          { text: "They can’t find", start: 0 },
          { text: "Michael and they", start: 1.77 },
          { text: "can’t find Sarah’s", start: 3.66 },
          { text: "bag.", start: 5.55 },
        ],
        [
          { text: "Sarah has no", start: 0 },
          { text: "money now.", start: 1.65 },
        ],
        [{ text: "“Sorry,” Jessica says.", start: 0 }],
        [
          { text: "“But I’ve got", start: 0 },
          { text: "some money —", start: 1.59 },
          { text: "and we’ve got", start: 3.18 },
          { text: "tickets for the", start: 4.83 },
          { text: "glow-worm caves.”", start: 6.66 },
        ],
        [
          { text: "“OK. Let’s go", start: 0 },
          { text: "there tomorrow,” Sarah", start: 1.53 },
          { text: "says.", start: 3.66 },
        ],
        [
          { text: "“Michael is going,", start: 0 },
          { text: "too. We", start: 1.15 },
          { text: "can look for", start: 2.09 },
          { text: "him there.”", start: 2.81 },
        ],
      ]),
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
      localMedia: `local-media/images/skills/listening/audiobooks/starter/a-new-zealand-adventure/page-8.avif`,
      r2: `${imageBase}/page-8.avif`,
      imageAlt: "Sarah and Jessica in their room planning the next day.",
      mediaPosition: "left",
    },
    // Page 9
    {
      id: "page-9",
      title: "Page 9",
      timestamp: "4:42",
      prose: `The girls go on a boat into the dark cave. The lights from the glow-worms are very beautiful and it is very quiet. Suddenly, there is a beep from Michael's mobile. The lights go dark. The people in the boat are angry. “No mobiles!” they say. “We're very sorry,” Sarah says. She sees a new message for Michael. “Perhaps we can find him in Rotorua.”`,
      sentences: sentenceTracks("page-9", [
        [
          { text: "The girls go", start: 0 },
          { text: "on a boat", start: 1.65 },
          { text: "into the dark", start: 3.12 },
          { text: "cave.", start: 4.83 },
        ],
        [
          { text: "The lights from", start: 0 },
          { text: "the glow-worms are", start: 1.83 },
          { text: "very beautiful and", start: 3.78 },
          { text: "it is very", start: 5.79 },
          { text: "quiet.", start: 7.32 },
        ],
        [
          { text: "Suddenly, there is", start: 0 },
          { text: "a beep from", start: 1.95 },
          { text: "Michael’s mobile.", start: 3.54 },
        ],
        [
          { text: "The lights", start: 0 },
          { text: "go dark.", start: 1.05 },
        ],
        [
          { text: "The people in", start: 0 },
          { text: "the boat are", start: 1.71 },
          { text: "angry.", start: 3.36 },
        ],
        [
          { text: "“No mobiles!” they", start: 0 },
          { text: "say.", start: 1.83 },
        ],
        [
          { text: "“We’re very sorry,”", start: 0 },
          { text: "Sarah says.", start: 1.83 },
        ],
        [
          { text: "She sees a", start: 0 },
          { text: "new message for", start: 1.53 },
          { text: "Michael.", start: 3.36 },
        ],
        [
          { text: "“Perhaps we can", start: 0 },
          { text: "find him in", start: 1.77 },
          { text: "Rotorua.”", start: 3.36 },
        ],
      ]),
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
      localMedia: `local-media/images/skills/listening/audiobooks/starter/a-new-zealand-adventure/page-9.avif`,
      r2: `${imageBase}/page-9.avif`,
      imageAlt: "Visitors riding a boat through the glow-worm caves.",
      mediaPosition: "left",
    },
    // Page
    {
      id: "page-10",
      title: "Page 10",
      timestamp: "5:19",
      prose: `“Rotorua is very interesting,” Jessica says. “I like the hot water.” “Yes,” Sarah answers, “but I can't see Michael.” “Where is he tomorrow?” Jessica asks. Sarah looks at the mobile. “He's in the South Island,” she says. “The boat's very expensive. Can we go?” “Yes,” Jessica says. “I've got money for the tickets.”`,
      sentences: sentenceTracks("page-10", [
        [
          { text: "“Rotorua is very", start: 0 },
          { text: "interesting,” Jessica says.", start: 1.83 },
        ],
        [
          { text: "“I like the", start: 0 },
          { text: "hot water.”", start: 1.53 },
        ],
        [
          { text: "“Yes,” Sarah answers,", start: 0 },
          { text: "“but I can’t", start: 2.35 },
          { text: "see Michael.”", start: 3.88 },
        ],
        [
          { text: "“Where is he", start: 0 },
          { text: "tomorrow?” Jessica asks.", start: 1.59 },
        ],
        [
          { text: "Sarah looks at", start: 0 },
          { text: "the mobile.", start: 1.77 },
        ],
        [
          { text: "“He’s in the", start: 0 },
          { text: "South Island,” she", start: 1.53 },
          { text: "says.", start: 3.42 },
        ],
        [
          { text: "“The boat’s very", start: 0 },
          { text: "expensive. Can we", start: 1.77 },
          { text: "go?”", start: 3.66 },
        ],
        [{ text: "“Yes,” Jessica says.", start: 0 }],
        [
          { text: "“I’ve got money", start: 0 },
          { text: "for the tickets.”", start: 1.71 },
        ],
      ]),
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
      localMedia: `local-media/images/skills/listening/audiobooks/starter/a-new-zealand-adventure/page-10.avif`,
      r2: `${imageBase}/page-10.avif`,
      imageAlt: "Sarah and Jessica visiting Rotorua.",
      mediaPosition: "left",
    },
    // Page 11
    {
      id: "page-11",
      title: "Page 11",
      timestamp: "5:55",
      prose: `Sarah and Jessica take a boat to the South Island. It is very cold, but the café is expensive. Suddenly, there is a beep from Michael's mobile phone. “Oh, no! Not again!” Sarah says. She reads the message. “Michael's mother and father are worrying about him, and we can't find him. Let's take his mobile phone to the police station in Kaikoura.”`,
      sentences: sentenceTracks("page-11", [
        [
          { text: "Sarah and Jessica", start: 0 },
          { text: "take a boat", start: 1.95 },
          { text: "to the South", start: 3.54 },
          { text: "Island.", start: 5.19 },
        ],
        [
          { text: "It is very", start: 0 },
          { text: "cold, but the", start: 1.53 },
          { text: "café is expensive.", start: 3.18 },
        ],
        [
          { text: "Suddenly, there is", start: 0 },
          { text: "a beep from", start: 1.95 },
          { text: "Michael’s mobile phone.", start: 3.54 },
        ],
        [
          { text: "“Oh, no! Not", start: 0 },
          { text: "again!” Sarah says.", start: 1.47 },
        ],
        [
          { text: "She reads the", start: 0 },
          { text: "message.", start: 1.71 },
        ],
        [
          { text: "“Michael’s mother and", start: 0 },
          { text: "father are worrying", start: 2.07 },
          { text: "about him, and", start: 4.14 },
          { text: "we can’t find", start: 5.85 },
          { text: "him. Let’s take", start: 7.5 },
          { text: "his mobile phone", start: 9.21 },
          { text: "to the police", start: 11.1 },
          { text: "station in Kaikoura.”", start: 12.81 },
        ],
      ]),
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
      localMedia: `local-media/images/skills/listening/audiobooks/starter/a-new-zealand-adventure/page-11.avif`,
      r2: `${imageBase}/page-11.avif`,
      imageAlt: "Sarah and Jessica travelling by boat to the South Island.",
      mediaPosition: "left",
    },
    // Page 12
    {
      id: "page-12",
      title: "Page 12",
      timestamp: "6:29",
      prose: `The girls take the phone to the police station. Then they go down to the sea. “Let's go and see the whales,” Jessica says. “We can't,” Sarah answers. “The tickets are expensive.” Suddenly, Jessica sees Michael. She runs to him. “Your mobile's at the police station,” she says, “and you've got messages from home.”`,
      sentences: sentenceTracks("page-12", [
        [
          { text: "The girls take", start: 0 },
          { text: "the phone to", start: 1.77 },
          { text: "the police station.", start: 3.42 },
        ],
        [
          { text: "Then they go", start: 0 },
          { text: "down to the", start: 1.65 },
          { text: "sea.", start: 3.24 },
        ],
        [
          { text: "“Let’s go and", start: 0 },
          { text: "see the whales,”", start: 1.59 },
          { text: "Jessica says.", start: 3.36 },
        ],
        [
          { text: "“We can’t,” Sarah", start: 0 },
          { text: "answers.", start: 1.71 },
        ],
        [
          { text: "“The tickets are", start: 0 },
          { text: "expensive.”", start: 1.83 },
        ],
        [
          { text: "Suddenly, Jessica sees", start: 0 },
          { text: "Michael.", start: 2.19 },
        ],
        [
          { text: "She runs to", start: 0 },
          { text: "him.", start: 1.59 },
        ],
        [
          { text: "“Your mobile’s at", start: 0 },
          { text: "the police station,”", start: 1.83 },
          { text: "she says, “and", start: 3.84 },
          { text: "you’ve got messages", start: 5.49 },
          { text: "from home.”", start: 7.5 },
        ],
      ]),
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
      localMedia: `local-media/images/skills/listening/audiobooks/starter/a-new-zealand-adventure/page-12.avif`,
      r2: `${imageBase}/page-12.avif`,
      imageAlt: "The girls near a whale-watching ticket office.",
      mediaPosition: "left",
    },
    // Page 13
    {
      id: "page-13",
      title: "Page 13",
      timestamp: "7:03",
      prose: `Michael quickly calls home. He smiles. “My mother and father are well,” he says, “and they've got £100,000 from the lottery! They're sending some money to me for my holiday. Now I can give you a surprise.” “What surprise?” Jessica asks. “Wait and see,” Michael says. He walks to the Whale Watch ticket office.`,
      sentences: sentenceTracks("page-13", [
        [
          { text: "Michael quickly calls", start: 0 },
          { text: "home.", start: 2.19 },
        ],
        [{ text: "He smiles.", start: 0 }],
        [
          { text: "“My mother and", start: 0 },
          { text: "father are well,”", start: 1.71 },
          { text: "he says, “and", start: 3.54 },
          { text: "they’ve got £100,000", start: 5.13 },
          { text: "from the lottery!", start: 8.88 },
          { text: "They’re sending some", start: 11.12 },
          { text: "money to me", start: 13.19 },
          { text: "for my holiday.", start: 14.78 },
          { text: "Now I can", start: 16.9 },
          { text: "give you a", start: 18.37 },
          { text: "surprise.”", start: 19.9 },
        ],
        [
          { text: "“What surprise?” Jessica", start: 0 },
          { text: "asks.", start: 2.19 },
        ],
        [
          { text: "“Wait and see,”", start: 0 },
          { text: "Michael says.", start: 1.65 },
        ],
        [
          { text: "He walks to", start: 0 },
          { text: "the Whale Watch", start: 1.59 },
          { text: "ticket office.", start: 3.42 },
        ],
      ]),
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
      localMedia: `local-media/images/skills/listening/audiobooks/starter/a-new-zealand-adventure/page-13.avif`,
      r2: `${imageBase}/page-13.avif`,
      imageAlt: "Michael meeting Sarah and Jessica outside the police station.",
      mediaPosition: "left",
    },
    // Page 14
    {
      id: "page-14",
      title: "Page 14",
      timestamp: "7:35",
      prose: `“Thank you for my mobile,” Michael says to the girls. “Thank you for the surprise,” Jessica says. She is very excited. “Do you like the whales?” Michael asks. “I love them,” Jessica answers. “They're beautiful.” “Yes, and New Zealand is beautiful, too,” Sarah says. “This is an adventure!”`,
      sentences: sentenceTracks("page-14", [
        [
          { text: "“Thank you for", start: 0 },
          { text: "my mobile,” Michael", start: 1.71 },
          { text: "says to the", start: 3.66 },
          { text: "girls.", start: 5.25 },
        ],
        [
          { text: "“Thank you for", start: 0 },
          { text: "the surprise,” Jessica", start: 1.71 },
          { text: "says.", start: 3.84 },
        ],
        [
          { text: "She is very", start: 0 },
          { text: "excited.", start: 1.59 },
        ],
        [
          { text: "“Do you like", start: 0 },
          { text: "the whales?” Michael", start: 1.59 },
          { text: "asks.", start: 3.6 },
        ],
        [
          { text: "“I love them,”", start: 0 },
          { text: "Jessica answers.", start: 1.59 },
        ],
        [{ text: "“They’re beautiful.”", start: 0 }],
        [
          { text: "“Yes, and New", start: 0 },
          { text: "Zealand is beautiful,", start: 1.59 },
          { text: "too,” Sarah says.", start: 4.12 },
        ],
        [
          { text: "“This is an", start: 0 },
          { text: "adventure!”", start: 1.53 },
        ],
      ]),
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
      localMedia: `local-media/images/skills/listening/audiobooks/starter/a-new-zealand-adventure/page-14.avif`,
      r2: `${imageBase}/page-14.avif`,
      imageAlt: "The friends enjoying a whale-watching trip.",
      mediaPosition: "left",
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
