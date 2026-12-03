import type { AudiobookSentenceSegment } from "../index";

export const aNewZealandAdventureSegments: Partial<
  Record<string, readonly (readonly AudiobookSentenceSegment[] | undefined)[]>
> = {
  "paragraph-1": [
    [
      { text: "Sarah and Jessica", start: 0 },
      { text: "are going to", start: 1.06 },
      { text: "New Zealand for", start: 1.77 },
      { text: "a holiday.", start: 2.69 },
    ],
    [
      { text: "They are", start: 0.12 },
      { text: "very excited.", start: 0.98 },
    ],
    [
      { text: "Jessica is near", start: 0 },
      { text: "the window.", start: 1.13 },
    ],
    [
      { text: "“Look!”", start: 0 },
      { text: "she", start: 0.77 },
      { text: "says, “There’s Auckland!", start: 1.78 },
      { text: "We’re here!”", start: 3.1 },
    ],
    [
      { text: "“But we’re late,”", start: 0.13 },
      { text: "Sarah answers.", start: 1.73 },
    ],
    [{ text: "“When’s our bus?”", start: 0.12 }],
    [
      { text: "“At one o’clock,”", start: 0 },
      { text: "Jessica says.", start: 1.52 },
    ],
    [
      { text: "“We can get", start: 0 },
      { text: "a taxi from", start: 0.55 },
      { text: "the airport to", start: 1.16 },
      { text: "the bus station.”", start: 1.98 },
    ],
  ],

  "paragraph-2": [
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
  ],

  "paragraph-3": [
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
  ],

  "paragraph-4": [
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
  ],

  "paragraph-5": [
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
  ],

  "paragraph-6": [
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
  ],

  "paragraph-7": [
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
  ],

  "paragraph-8": [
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
  ],

  "paragraph-9": [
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
  ],

  "paragraph-10": [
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
  ],

  "paragraph-11": [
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
  ],

  "paragraph-12": [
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
  ],

  "paragraph-13": [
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
  ],

  "paragraph-14": [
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
  ],
};
