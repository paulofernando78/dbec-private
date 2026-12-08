import type { AudiobookSentenceSegment } from "../index";

export const tinkersIslandSegments: Partial<
  Record<string, readonly (readonly AudiobookSentenceSegment[] | undefined)[]>
> = {
  "paragraph-1": [
    [
      { text: "London,", start: 0 },
      { text: "November", start: 1 },
      { text: "1798", start: 1.75 },
    ],
    [
      { text: "Jenny Tinker", start: 0 },
      { text: "is", start: 1.3 },
      { text: "fourteen.", start: 1.65 },
    ],
    [
      { text: "She and her father,", start: 0 },
      { text: "Sam,", start: 0.82 },
      { text: "work in", start: 1.5 },
      { text: "Covent", start: 2 },
      { text: "Garden", start: 2.4 },
      { text: "market.", start: 2.73 },
    ],
    [
      { text: "They sell", start: 0 },
      { text: "fruit", start: 0.87 },
      { text: "and", start: 1.47 },
      { text: "vegetables.", start: 2.29 },
    ],
    [
      { text: "The Tinkers get", start: 0 },
      { text: "up early", start: 1.01 },
      { text: "every morning", start: 1.69 },
      { text: "and", start: 2.9 },
      { text: "work very hard.", start: 4.11 },
    ],
    [
      { text: "One day", start: 0 },
      { text: "after work", start: 0.5 },
      { text: "Jenny sees", start: 1.69 },
      { text: "a man.", start: 2.44 },
    ],
    [
      { text: "He is", start: 0 },
      { text: "running and", start: 0.22 },
      { text: "he has got", start: 1.21 },
      { text: "a watch in", start: 1.83 },
      { text: "his hand.", start: 2.46 },
    ],
  ],

  "paragraph-2": [
    [
      { text: "“Here", start: 0 },
      { text: "– take this,”", start: 0.87 },
      { text: "he says,", start: 1.84 },
      { text: "and gives", start: 2.75 },
      { text: "Sam the", start: 3.45 },
      { text: "watch.", start: 4.11 },
    ],
    [
      { text: "Five seconds", start: 0 },
      { text: "later a", start: 0.67 },
      { text: "lot of angry", start: 1.27 },
      { text: "people run down", start: 2.03 },
      { text: "the street after", start: 3.03 },
      { text: "Sam.", start: 4.1 },
    ],
    [
      { text: "“There’s the thief!", start: 0 },
      { text: "He’s got", start: 1.22 },
      { text: "my watch", start: 1.75 },
      { text: "– stop", start: 2.6 },
      { text: "him!” says", start: 2.92 },
      { text: "an old man.", start: 4.05 },
    ],
    [
      { text: "“You’re coming", start: 0 },
      { text: "with us,”", start: 0.93 },
      { text: "two policemen say", start: 1.95 },
      { text: "to Sam.", start: 3.11 },
    ],
    [
      { text: "They", start: 0 },
      { text: "do not", start: 0.6 },
      { text: "listen to", start: 1.65 },
      { text: "Jenny’s story.", start: 2.44 },
    ],
  ],

  "paragraph-3": [
    [
      { text: "Jenny does not", start: 0 },
      { text: "have a", start: 1.08 },
      { text: "mother or any", start: 1.82 },
      { text: "brothers and sisters.", start: 2.43 },
    ],
    [
      { text: "Who can", start: 0 },
      { text: "she talk", start: 0.49 },
      { text: "to?", start: 1.2 },
    ],
    [
      { text: "She goes to", start: 0 },
      { text: "Peter Stone’s house.", start: 0.72 },
    ],
    [
      { text: "Peter works in", start: 0 },
      { text: "the market.", start: 0.73 },
    ],
    [
      { text: "“What’s going", start: 0 },
      { text: "to happen?”", start: 0.58 },
      { text: "asks Jenny.", start: 1.68 },
    ],
    [{ text: "Peter looks sad.", start: 0 }],
    [
      { text: "“They send", start: 0 },
      { text: "thieves to Australia,”", start: 0.87 },
      { text: "he", start: 3.12 },
      { text: "says.", start: 3.69 },
    ],
    [
      { text: "Peter", start: 0 },
      { text: "is right.", start: 0.83 },
    ],
    [
      { text: "A week later", start: 0 },
      { text: "Jenny watches", start: 1.33 },
      { text: "a big", start: 2.11 },
      { text: "ship –", start: 2.58 },
      { text: "the Black", start: 3.68 },
      { text: "Star –", start: 4.5 },
      { text: "on the River", start: 5.43 },
      { text: "Thames.", start: 6.69 },
    ],
    [
      { text: "One of", start: 0.12 },
      { text: "the men", start: 0.64 },
      { text: "on it is", start: 1.58 },
      { text: "her father.", start: 2.56 },
    ],
  ],

  "paragraph-4": [
    [
      { text: "“How can", start: 0 },
      { text: "I help", start: 0.55 },
      { text: "him?” thinks Jenny.", start: 1.94 },
    ],
    [
      { text: "Then she sees", start: 0 },
      { text: "a pair of", start: 0.89 },
      { text: "trousers", start: 1.46 },
      { text: "and a shirt", start: 2.24 },
      { text: "on a line", start: 3.32 },
      { text: "above the street.", start: 3.89 },
    ],
    [
      { text: "“Yes,” she", start: 0 },
      { text: "says.", start: 0.87 },
    ],
    [{ text: "“That’s it!”", start: 0 }],
    [
      { text: "Five minutes later", start: 0 },
      { text: "she talks to", start: 0.92 },
      { text: "the ship’s captain.", start: 1.5 },
    ],
    [
      { text: "“I want", start: 0 },
      { text: "a job,”", start: 0.6 },
      { text: "she says.", start: 1.59 },
    ],
    [
      { text: "“My name’s", start: 0 },
      { text: "Ned Bell.”", start: 0.67 },
    ],
    [
      { text: "“Well ...", start: 0 },
      { text: "why not,”", start: 1.1 },
      { text: "says the captain.", start: 2.18 },
    ],
    [
      { text: "“OK, Ned –", start: 0 },
      { text: "you can help", start: 1.17 },
      { text: "the cook.”", start: 1.79 },
    ],
  ],

  "paragraph-5": [
    [
      { text: "For six weeks", start: 0 },
      { text: "Jenny works very", start: 1.58 },
      { text: "hard on", start: 2.97 },
      { text: "the", start: 3.96 },
      { text: "Black Star.", start: 4.39 },
    ],
    [
      { text: "Then one night", start: 0 },
      { text: "she", start: 1.37 },
      { text: "goes to the", start: 1.65 },
      { text: "captain’s room.", start: 2.3 },
    ],
    [
      { text: "Usually his keys", start: 0.15 },
      { text: "are next to", start: 1.32 },
      { text: "the", start: 2.08 },
      { text: "bed.", start: 2.49 },
    ],
    [
      { text: "Tonight they", start: 0 },
      { text: "are on", start: 1.11 },
      { text: "the table.", start: 1.95 },
    ],
    [
      { text: "Jenny takes them", start: 0.14 },
      { text: "and goes down", start: 1.32 },
      { text: "to the bottom", start: 2.01 },
      { text: "of the ship.", start: 2.69 },
    ],
    [
      { text: "There she", start: 0 },
      { text: "finds", start: 0.98 },
      { text: "her", start: 1.36 },
      { text: "father.", start: 2.02 },
    ],
    [
      { text: "“Jenny!” he", start: 0 },
      { text: "says.", start: 1.14 },
    ],
    [{ text: "“But how ...?”", start: 0 }],
    [
      { text: "“Ssshh –", start: 0 },
      { text: "don’t", start: 1.37 },
      { text: "ask", start: 1.69 },
      { text: "questions,”", start: 2.41 },
      { text: "says", start: 3.18 },
      { text: "Jenny.", start: 3.78 },
    ],
    [{ text: "“Come with me.”", start: 0 }],
  ],

  "paragraph-6": [
    [
      { text: "Fifteen minutes", start: 0 },
      { text: "later the", start: 0.75 },
      { text: "Tinkers are", start: 1.64 },
      { text: "in a", start: 2.6 },
      { text: "small boat.", start: 2.87 },
    ],
    [
      { text: "The Black Star", start: 0 },
      { text: "is behind them.", start: 1.47 },
    ],
    [
      { text: "They can hear", start: 0 },
      { text: "nothing but the", start: 0.86 },
      { text: "sea and", start: 1.89 },
      { text: "the wind.", start: 2.98 },
    ],
    [
      { text: "It is", start: 0 },
      { text: "a beautiful", start: 0.69 },
      { text: "night and", start: 1.23 },
      { text: "there is a", start: 2.57 },
      { text: "big", start: 3.65 },
      { text: "moon.", start: 4.05 },
    ],
    [
      { text: "It shines", start: 0 },
      { text: "on Sam", start: 1.24 },
      { text: "Tinker’s", start: 2.28 },
      { text: "thin,", start: 3.26 },
      { text: "tired", start: 3.97 },
      { text: "face.", start: 4.25 },
    ],
    [
      { text: "Jenny looks at", start: 0 },
      { text: "her father.", start: 0.85 },
    ],
    [
      { text: "“Oh,", start: 0 },
      { text: "Dad,” she", start: 0.57 },
      { text: "says.", start: 1.69 },
    ],
    [
      { text: "“You’re", start: 0 },
      { text: "free!”", start: 0.66 },
    ],
    [
      { text: "Then she tells", start: 0 },
      { text: "him her story.", start: 0.99 },
    ],
  ],

  "paragraph-7": [
    [
      { text: "After three", start: 0 },
      { text: "days Sam", start: 1.06 },
      { text: "and Jenny are", start: 2.31 },
      { text: "very hungry", start: 3.89 },
      { text: "and", start: 5.68 },
      { text: "thirsty.", start: 6.21 },
    ],
    [
      { text: "Then,", start: 0 },
      { text: "after", start: 0.76 },
      { text: "five days", start: 1.22 },
      { text: "Jenny sees", start: 2.34 },
      { text: "a big white", start: 3.38 },
      { text: "bird.", start: 4.36 },
    ],
    [
      { text: "It is carrying", start: 0 },
      { text: "some grass.", start: 1.02 },
    ],
    [
      { text: "“Look Dad,”", start: 0 },
      { text: "she says.", start: 1.38 },
    ],
    [
      { text: "“Do you think", start: 0 },
      { text: "there’s an island", start: 0.65 },
      { text: "near here?”", start: 1.56 },
    ],
    [
      { text: "Sam Tinker stands", start: 0 },
      { text: "up in the", start: 1.23 },
      { text: "small boat.", start: 1.8 },
    ],
    [
      { text: "He puts one", start: 0 },
      { text: "hand across his", start: 0.84 },
      { text: "eyes.", start: 2.19 },
    ],
    [
      { text: "“Yes, Jenny, you’re", start: 0 },
      { text: "right! I", start: 1.17 },
      { text: "can see it.", start: 2.31 },
      { text: "There is", start: 3.61 },
      { text: "an island!”", start: 4.28 },
    ],
  ],

  "paragraph-8": [
    [
      { text: "The island", start: 0 },
      { text: "is big", start: 0.88 },
      { text: "and has lots", start: 1.89 },
      { text: "of", start: 3.12 },
      { text: "tall,", start: 3.89 },
      { text: "thick", start: 4.29 },
      { text: "trees.", start: 4.92 },
    ],
    [
      { text: "First", start: 0 },
      { text: "Sam and Jenny", start: 0.95 },
      { text: "look for", start: 1.91 },
      { text: "food and water.", start: 2.74 },
    ],
    [
      { text: "They find a", start: 0 },
      { text: "small river.", start: 0.85 },
    ],
    [
      { text: "The water", start: 0 },
      { text: "is cold", start: 1.12 },
      { text: "and clean.", start: 2.13 },
    ],
    [
      { text: "They drink", start: 0 },
      { text: "and", start: 1.14 },
      { text: "drink", start: 2.46 },
      { text: "and", start: 2.97 },
      { text: "drink.", start: 3.62 },
    ],
    [
      { text: "There are coconuts", start: 0 },
      { text: "on the island,", start: 0.81 },
      { text: "too.", start: 1.51 },
    ],
    [
      { text: "The Tinkers know", start: 0 },
      { text: "coconuts from Covent", start: 0.93 },
      { text: "Garden market.", start: 2.12 },
    ],
    [
      { text: "Sam opens two", start: 0 },
      { text: "of them and", start: 0.76 },
      { text: "gives the first", start: 1.76 },
      { text: "one to Jenny.", start: 2.67 },
    ],
  ],

  "paragraph-9": [
    [
      { text: "That night", start: 0 },
      { text: "Sam and", start: 1.12 },
      { text: "Jenny sleep", start: 1.52 },
      { text: "on the", start: 2.32 },
      { text: "beach.", start: 3.36 },
    ],
    [
      { text: "They are", start: 0 },
      { text: "very", start: 0.76 },
      { text: "tired.", start: 1.39 },
    ],
    [
      { text: "In the morning", start: 0 },
      { text: "they start to", start: 1.02 },
      { text: "make a small", start: 1.82 },
      { text: "house", start: 2.54 },
      { text: "with", start: 3.14 },
      { text: "grass and", start: 3.37 },
      { text: "wood.", start: 4.15 },
    ],
    [
      { text: "They work", start: 0 },
      { text: "very hard.", start: 1.35 },
    ],
    [
      { text: "After", start: 0 },
      { text: "four days", start: 0.51 },
      { text: "they finish.", start: 1.55 },
    ],
    [
      { text: "Then Sam makes", start: 0 },
      { text: "a flag", start: 0.75 },
      { text: "with his", start: 1.19 },
      { text: "shirt and", start: 1.59 },
      { text: "puts", start: 2.53 },
      { text: "it on", start: 2.81 },
      { text: "the roof.", start: 3.1 },
    ],
    [
      { text: "He and Jenny", start: 0 },
      { text: "look up at", start: 0.72 },
      { text: "the flag.", start: 1.3 },
    ],
    [
      { text: "“This is ‘Tinkers", start: 0.13 },
      { text: "Island’ now,”", start: 1.26 },
      { text: "Sam", start: 2.65 },
      { text: "says.", start: 3.33 },
    ],
    [
      { text: "“It’s our", start: 0 },
      { text: "new home", start: 0.53 },
      { text: "and we’re going", start: 1.57 },
      { text: "to be happy", start: 2.51 },
      { text: "here.”", start: 3.21 },
    ],
  ],

  "paragraph-10": [
    [
      { text: "Sam and Jenny", start: 0 },
      { text: "are very happy", start: 0.98 },
      { text: "for the", start: 2.05 },
      { text: "first year.", start: 2.75 },
    ],
    [
      { text: "Every day", start: 0 },
      { text: "they work,", start: 0.67 },
      { text: "talk,", start: 1.96 },
      { text: "eat", start: 2.86 },
      { text: "and swim.", start: 3.5 },
    ],
    [
      { text: "They like their", start: 0 },
      { text: "new home.", start: 1.15 },
    ],
    [
      { text: "It is", start: 0 },
      { text: "quiet", start: 0.63 },
      { text: "and beautiful.", start: 1.67 },
    ],
    [
      { text: "Then one day", start: 0 },
      { text: "something", start: 1.8 },
      { text: "happens.", start: 2.87 },
    ],
    [
      { text: "It is", start: 0 },
      { text: "early in", start: 0.56 },
      { text: "the morning.", start: 1.21 },
    ],
    [
      { text: "Jenny is", start: 0 },
      { text: "fishing.", start: 0.8 },
    ],
    [
      { text: "Sam is looking", start: 0 },
      { text: "for coconuts.", start: 1.27 },
    ],
    [
      { text: "He does not", start: 0 },
      { text: "see a long,", start: 0.81 },
      { text: "thick", start: 1.53 },
      { text: "snake on", start: 2.19 },
      { text: "the ground.", start: 2.79 },
    ],
    [
      { text: "He puts his", start: 0 },
      { text: "foot on", start: 0.76 },
      { text: "the snake", start: 1.12 },
      { text: "and", start: 2.1 },
      { text: "it bites him.", start: 2.61 },
    ],
  ],

  "paragraph-11": [
    [
      { text: "Two hours later", start: 0 },
      { text: "Jenny finds her", start: 1.07 },
      { text: "father on", start: 2.03 },
      { text: "the ground.", start: 2.56 },
    ],
    [
      { text: "He", start: 0 },
      { text: "cannot walk.", start: 0.34 },
    ],
    [
      { text: "She pulls him", start: 0 },
      { text: "along the beach", start: 0.71 },
      { text: "to the house.", start: 1.85 },
    ],
    [
      { text: "After that there", start: 0 },
      { text: "is nothing she", start: 1.55 },
      { text: "can do.", start: 2.69 },
    ],
    [
      { text: "Sam is very,", start: 0 },
      { text: "very weak.", start: 1.54 },
    ],
    [
      { text: "He cannot eat", start: 0 },
      { text: "or", start: 0.8 },
      { text: "drink.", start: 1.9 },
    ],
    [
      { text: "Jenny sits next", start: 0 },
      { text: "to his bed", start: 1.05 },
      { text: "for", start: 2.3 },
      { text: "three days", start: 2.58 },
      { text: "and", start: 3.94 },
      { text: "nights.", start: 4.51 },
    ],
    [
      { text: "Then Sam", start: 0 },
      { text: "opens his", start: 1.1 },
      { text: "eyes.", start: 2.2 },
    ],
    [
      { text: "“Jenny?”", start: 0 },
      { text: "he asks.", start: 1.07 },
    ],
    [
      { text: "“Jenny –", start: 0 },
      { text: "is that you?”", start: 1.15 },
    ],
  ],

  "paragraph-12": [
    [
      { text: "After ten", start: 0 },
      { text: "days Sam", start: 0.65 },
      { text: "is well", start: 1.63 },
      { text: "again, but", start: 2.11 },
      { text: "not very strong.", start: 3.48 },
    ],
    [
      { text: "He sleeps", start: 0 },
      { text: "a lot", start: 0.67 },
      { text: "and Jenny", start: 1.48 },
      { text: "does all", start: 1.98 },
      { text: "the work.", start: 2.57 },
    ],
    [
      { text: "She catches", start: 0 },
      { text: "fish,", start: 1.94 },
      { text: "finds", start: 2.89 },
      { text: "coconuts,", start: 3.46 },
      { text: "makes", start: 4.35 },
      { text: "fires", start: 4.86 },
      { text: "and", start: 5.17 },
      { text: "cooks.", start: 5.54 },
    ],
    [
      { text: "Then,", start: 0.16 },
      { text: "one morning,", start: 1.07 },
      { text: "she sees something.", start: 2.47 },
    ],
    [
      { text: "It is a", start: 0 },
      { text: "ship and it", start: 1.57 },
      { text: "is coming to", start: 2.31 },
      { text: "the island.", start: 2.97 },
    ],
    [
      { text: "She runs to", start: 0 },
      { text: "the house", start: 0.73 },
      { text: "to", start: 1.76 },
      { text: "find her father.", start: 1.98 },
    ],
    [
      { text: "“Dad,", start: 0 },
      { text: "Dad!”", start: 0.69 },
      { text: "she says.", start: 1.54 },
    ],
    [{ text: "“Come and look!”", start: 0 }],
  ],

  "paragraph-13": [
    [
      { text: "Sam walks to", start: 0 },
      { text: "the door of", start: 0.74 },
      { text: "the small house.", start: 1.56 },
    ],
    [
      { text: "“Do you think", start: 0 },
      { text: "it’s the", start: 1.14 },
      { text: "Black Star?”", start: 1.51 },
      { text: "he asks.", start: 2.46 },
    ],
    [
      { text: "“I don’t know,”", start: 0 },
      { text: "Jenny answers.", start: 1.31 },
    ],
    [
      { text: "Sam looks at", start: 0 },
      { text: "the ship.", start: 0.78 },
    ],
    [
      { text: "He can see", start: 0 },
      { text: "three men.", start: 1.39 },
    ],
    [
      { text: "They are", start: 0 },
      { text: "putting a", start: 0.41 },
      { text: "boat", start: 1.05 },
      { text: "in the water.", start: 1.48 },
    ],
    [
      { text: "“I don’t", start: 0 },
      { text: "like this,”", start: 0.61 },
      { text: "he says.", start: 1.98 },
    ],
    [
      { text: "“I", start: 0 },
      { text: "don’t like this", start: 0.36 },
      { text: "at all.", start: 1.3 },
      { text: "Come on.”", start: 2.2 },
    ],
    [
      { text: "He starts", start: 0 },
      { text: "to run", start: 0.68 },
      { text: "and Jenny", start: 1.25 },
      { text: "helps him.", start: 1.86 },
    ],
  ],

  "paragraph-14": [
    [
      { text: "Twenty minutes", start: 0 },
      { text: "later the", start: 0.62 },
      { text: "three", start: 1.48 },
      { text: "men are", start: 1.7 },
      { text: "on Tinkers Island.", start: 2.57 },
    ],
    [
      { text: "Sam and Jenny", start: 0 },
      { text: "stand behind a", start: 0.77 },
      { text: "big", start: 1.61 },
      { text: "tree and", start: 1.96 },
      { text: "look at them.", start: 3.11 },
    ],
    [
      { text: "“It’s OK, Dad,”", start: 0 },
      { text: "says Jenny.", start: 1.7 },
    ],
    [
      { text: "“They’re not", start: 0 },
      { text: "from the", start: 0.8 },
      { text: "Black Star.”", start: 1.3 },
    ],
    [
      { text: "At that moment", start: 0 },
      { text: "one of the", start: 1.26 },
      { text: "men turns and", start: 1.86 },
      { text: "says,", start: 2.69 },
      { text: "“Who’s there?”", start: 3.69 },
    ],
    [
      { text: "He has", start: 0 },
      { text: "got", start: 0.77 },
      { text: "a gun.", start: 1.39 },
    ],
    [
      { text: "“P-please", start: 0 },
      { text: "don’t k-kill", start: 0.78 },
      { text: "us,” says", start: 2.01 },
      { text: "Jenny.", start: 3.34 },
    ],
    [
      { text: "The man", start: 0 },
      { text: "looks at", start: 0.52 },
      { text: "her and", start: 1.52 },
      { text: "his mouth", start: 1.99 },
      { text: "opens.", start: 2.75 },
    ],
    [
      { text: "“You’re", start: 0 },
      { text: "English!!” he", start: 0.74 },
      { text: "says.", start: 1.78 },
    ],
  ],

  "paragraph-15": [
    [
      { text: "That evening", start: 0 },
      { text: "one of the", start: 1.05 },
      { text: "men says", start: 2.04 },
      { text: "to the", start: 3.61 },
      { text: "Tinkers, “Our", start: 4.64 },
      { text: "ship, the", start: 5.33 },
      { text: "Red", start: 6.1 },
      { text: "Rose, is going", start: 6.47 },
      { text: "to America.", start: 7.51 },
    ],
    [
      { text: "Come with", start: 0 },
      { text: "us.", start: 0.7 },
    ],
    [
      { text: "You can start", start: 0 },
      { text: "a new life", start: 1.01 },
      { text: "there.”", start: 1.75 },
    ],
    [
      { text: "The next", start: 0 },
      { text: "day is January", start: 1.01 },
      { text: "1st, 1800.", start: 2.97 },
    ],
    [
      { text: "Sam and Jenny", start: 0 },
      { text: "are on the", start: 0.95 },
      { text: "Red Rose.", start: 1.64 },
    ],
    [
      { text: "They are happy,", start: 0 },
      { text: "but sad,", start: 1.85 },
      { text: "too.", start: 2.65 },
    ],
    [
      { text: "The island is", start: 0 },
      { text: "very small now.", start: 0.83 },
    ],
    [
      { text: "“Goodbye, Tinkers Island,”", start: 0 },
      { text: "they", start: 1.94 },
      { text: "say.", start: 3.1 },
      { text: "“Goodbye. Goodbye.”", start: 5.42 },
    ],
  ],
};
