import type { AudiobookSentenceSegment } from "../index";

export const whoWantsToBeAStarSegments: Partial<
  Record<string, readonly (readonly AudiobookSentenceSegment[] | undefined)[]>
> = {
  "paragraph-1": [
    [
      { text: "Tina Daniels is", start: 0 },
      { text: "thirteen years old", start: 1.83 },
      { text: "and she is", start: 3.84 },
      { text: "a star.", start: 5.37 },
    ],
    [
      { text: "She can sing", start: 0 },
      { text: "and dance.", start: 1.65 },
    ],
    [{ text: "Everyone knows her.", start: 0 }],
    [{ text: "Everyone loves her.", start: 0 }],
    [
      { text: "They call her", start: 0 },
      { text: "“Curls” because she", start: 1.71 },
      { text: "has beautiful curly", start: 3.66 },
      { text: "hair.", start: 5.73 },
    ],
    [
      { text: "They all want", start: 0 },
      { text: "her photo.", start: 1.71 },
    ],
    [
      { text: "She can have", start: 0 },
      { text: "anything she wants.", start: 1.65 },
    ],
    [
      { text: "But is she", start: 0 },
      { text: "happy?", start: 1.53 },
    ],
    [
      { text: "Does she want", start: 0 },
      { text: "to be a", start: 1.71 },
      { text: "star?", start: 3.06 },
    ],
  ],

  "paragraph-2": [
    [
      { text: "“Tina, why are", start: 0 },
      { text: "you eating chocolates?”", start: 1.65 },
      { text: "her mother asks.", start: 3.84 },
    ],
    [
      { text: "“I like them.", start: 0 },
      { text: "They’re nice!” Tina", start: 1.94 },
      { text: "says.", start: 3.83 },
    ],
    [
      { text: "“You’re getting fat,", start: 0 },
      { text: "and a fat", start: 2.35 },
      { text: "girl doesn’t get", start: 3.82 },
      { text: "lots of money", start: 5.65 },
      { text: "in Hollywood,” Mrs.", start: 7.36 },
      { text: "Daniels says.", start: 9.6 },
    ],
    [
      { text: "“You want the", start: 0 },
      { text: "money—I don’t!” Tina", start: 1.65 },
      { text: "says.", start: 3.54 },
    ],
    [
      { text: "Tina is angry", start: 0 },
      { text: "with her mother", start: 1.71 },
      { text: "and Mrs. Daniels", start: 3.54 },
      { text: "is angry with", start: 5.37 },
      { text: "Tina.", start: 7.08 },
    ],
    [
      { text: "Tina leaves the", start: 0 },
      { text: "room and cries.", start: 1.83 },
    ],
  ],

  "paragraph-3": [
    [
      { text: "Tina is very", start: 0 },
      { text: "sad.", start: 1.65 },
    ],
    [
      { text: "She doesn’t want", start: 0 },
      { text: "to be a", start: 1.83 },
      { text: "star.", start: 3.18 },
    ],
    [
      { text: "She wants a", start: 0 },
      { text: "quiet life.", start: 1.59 },
    ],
    [
      { text: "One day she", start: 0 },
      { text: "has an idea.", start: 1.59 },
    ],
    [
      { text: "Her school friend", start: 0 },
      { text: "Mary has a", start: 1.95 },
      { text: "grandmother, Mrs. White.", start: 3.48 },
    ],
    [
      { text: "Old Mrs. White", start: 0 },
      { text: "lives in the", start: 1.71 },
      { text: "country, in Stonechurch.", start: 3.36 },
    ],
    [
      { text: "Tina has a", start: 0 },
      { text: "photo of Mary", start: 1.53 },
      { text: "in front of", start: 3.24 },
      { text: "Mrs. White’s house.", start: 4.83 },
    ],
    [
      { text: "It looks very", start: 0 },
      { text: "pretty—not like the", start: 1.71 },
      { text: "city!", start: 3.72 },
    ],
    [
      { text: "Tina decides to", start: 0 },
      { text: "go there.", start: 1.83 },
    ],
  ],

  "paragraph-4": [
    [
      { text: "Tina is at", start: 0 },
      { text: "the city station.", start: 1.53 },
    ],
    [
      { text: "She is wearing", start: 0 },
      { text: "jeans and an", start: 1.77 },
      { text: "old jumper.", start: 3.42 },
    ],
    [
      { text: "People do not", start: 0 },
      { text: "know who she", start: 1.71 },
      { text: "is.", start: 3.36 },
    ],
    [
      { text: "“Where do you", start: 0 },
      { text: "want to go,", start: 1.65 },
      { text: "young girl?” the", start: 3.58 },
      { text: "man at the", start: 5.35 },
      { text: "ticket office asks", start: 6.88 },
      { text: "her.", start: 8.89 },
    ],
    [
      { text: "“Stonechurch, please. When’s", start: 0 },
      { text: "the next train?”", start: 2.37 },
      { text: "Tina asks.", start: 4.14 },
    ],
    [
      { text: "“The train leaves", start: 0 },
      { text: "at two o’clock", start: 1.89 },
      { text: "from platform three,”", start: 3.6 },
      { text: "the man says.", start: 5.67 },
    ],
    [
      { text: "Tina buys her", start: 0 },
      { text: "ticket.", start: 1.71 },
    ],
  ],

  "paragraph-5": [
    [
      { text: "Tina arrives at", start: 0 },
      { text: "Stonechurch.", start: 1.83 },
    ],
    [
      { text: "She sees an", start: 0 },
      { text: "old house near", start: 1.59 },
      { text: "the river.", start: 3.36 },
    ],
    [
      { text: "It is the", start: 0 },
      { text: "house in the", start: 1.47 },
      { text: "photo!", start: 3.12 },
    ],
    [
      { text: "There are flowers", start: 0 },
      { text: "and trees in", start: 1.95 },
      { text: "the garden.", start: 3.6 },
    ],
    [
      { text: "“Mrs. White must", start: 0 },
      { text: "live here,” Tina", start: 1.77 },
      { text: "thinks.", start: 3.54 },
    ],
    [
      { text: "She goes to", start: 0 },
      { text: "the front door", start: 1.59 },
      { text: "and rings the", start: 3.36 },
      { text: "bell.", start: 5.07 },
    ],
    [
      { text: "An old lady", start: 0 },
      { text: "with white hair", start: 1.59 },
      { text: "and a kind", start: 3.42 },
      { text: "face opens the", start: 4.95 },
      { text: "door.", start: 6.72 },
    ],
    [
      { text: "A black cat", start: 0 },
      { text: "comes out, too.", start: 1.59 },
    ],
  ],

  "paragraph-6": [
    [
      { text: "“Good afternoon. Who", start: 0 },
      { text: "are you?” the", start: 2.01 },
      { text: "old lady asks.", start: 3.6 },
    ],
    [
      { text: "“Oh, hello, Mrs.", start: 0 },
      { text: "White. My name", start: 2 },
      { text: "is Tina. I", start: 3.71 },
      { text: "am a school", start: 5.18 },
      { text: "friend of your", start: 6.77 },
      { text: "granddaughter, Mary.”", start: 8.54 },
    ],
    [
      { text: "“Mary’s school friend—how", start: 0 },
      { text: "nice to meet", start: 2.25 },
      { text: "you! What are", start: 3.9 },
      { text: "you doing in", start: 5.55 },
      { text: "Stonechurch, Tina?” Mrs.", start: 7.2 },
      { text: "White asks.", start: 9.68 },
    ],
    [
      { text: "Tina says she", start: 0 },
      { text: "hates city life.", start: 1.71 },
    ],
    [
      { text: "“Well,” says Mrs.", start: 0 },
      { text: "White, “come in", start: 2.06 },
      { text: "and have a", start: 3.77 },
      { text: "cup of tea,", start: 5.3 },
      { text: "my dear.”", start: 7.23 },
    ],
  ],

  "paragraph-7": [
    [
      { text: "Tina and Mrs.", start: 0 },
      { text: "White drink tea", start: 2 },
      { text: "and talk.", start: 3.83 },
    ],
    [
      { text: "Mrs. White doesn’t", start: 0 },
      { text: "know Tina is", start: 1.89 },
      { text: "a star.", start: 3.54 },
    ],
    [
      { text: "She does not", start: 0 },
      { text: "have a television", start: 1.65 },
      { text: "or a radio.", start: 3.6 },
    ],
    [
      { text: "Tina is very", start: 0 },
      { text: "happy!", start: 1.65 },
    ],
    [
      { text: "Mrs. White says,", start: 0 },
      { text: "“Tina, you can", start: 2.17 },
      { text: "stay with me", start: 3.82 },
      { text: "for a week,", start: 5.47 },
      { text: "but first you", start: 7.4 },
      { text: "have to telephone", start: 9.11 },
      { text: "your mother.”", start: 11.06 },
    ],
    [
      { text: "Tina is angry", start: 0 },
      { text: "with her mother", start: 1.71 },
      { text: "and doesn’t telephone", start: 3.54 },
      { text: "her.", start: 5.67 },
    ],
    [
      { text: "“Mother says yes!”", start: 0 },
      { text: "she says to", start: 1.83 },
      { text: "Mrs. White later.", start: 3.42 },
    ],
    [
      { text: "Her face is", start: 0 },
      { text: "a little red.", start: 1.59 },
    ],
  ],

  "paragraph-8": [
    [
      { text: "Two days later,", start: 0 },
      { text: "Mrs. White is", start: 2.17 },
      { text: "taking Tina for", start: 3.82 },
      { text: "a walk.", start: 5.65 },
    ],
    [
      { text: "“Look at the", start: 0 },
      { text: "lambs!” Mrs. White", start: 1.59 },
      { text: "says.", start: 3.42 },
    ],
    [
      { text: "“Yes, I love", start: 0 },
      { text: "them. I want", start: 1.53 },
      { text: "to be a", start: 3.12 },
      { text: "lamb. They can", start: 4.47 },
      { text: "jump and run", start: 6.18 },
      { text: "and be happy.”", start: 7.83 },
    ],
    [
      { text: "“You can run", start: 0 },
      { text: "and jump and", start: 1.59 },
      { text: "be happy too,", start: 3.24 },
      { text: "Tina.”", start: 5.29 },
    ],
    [
      { text: "“No, I can’t.", start: 0 },
      { text: "I—” “Tina, you’re", start: 1.82 },
      { text: "young. Run!”", start: 3.47 },
    ],
  ],

  "paragraph-9": [
    [
      { text: "Tina is living", start: 0 },
      { text: "a very different", start: 1.77 },
      { text: "life in the", start: 3.66 },
      { text: "country.", start: 5.25 },
    ],
    [
      { text: "She sees new", start: 0 },
      { text: "things all the", start: 1.65 },
      { text: "time.", start: 3.42 },
    ],
    [
      { text: "Now it is", start: 0 },
      { text: "night, and Tina", start: 1.47 },
      { text: "and Mrs. White", start: 3.24 },
      { text: "are waiting.", start: 4.95 },
    ],
    [
      { text: "It is very", start: 0 },
      { text: "quiet.", start: 1.53 },
    ],
    [
      { text: "Every night some", start: 0 },
      { text: "hedgehogs come to", start: 1.89 },
      { text: "the garden.", start: 3.84 },
    ],
    [
      { text: "Mrs. White puts", start: 0 },
      { text: "out food for", start: 1.77 },
      { text: "them.", start: 3.42 },
    ],
    [
      { text: "“I love their", start: 0 },
      { text: "long brown noses,”", start: 1.65 },
      { text: "Mrs. White says.", start: 3.54 },
    ],
    [
      { text: "“So do I,”", start: 0 },
      { text: "says Tina.", start: 1.35 },
    ],
  ],

  "paragraph-10": [
    [
      { text: "“Oh, look!” says", start: 0 },
      { text: "Tina.", start: 1.65 },
    ],
    [
      { text: "A big brown", start: 0 },
      { text: "fox is running", start: 1.59 },
      { text: "across the garden.", start: 3.36 },
    ],
    [
      { text: "At first, Tina", start: 0 },
      { text: "is very happy", start: 1.71 },
      { text: "to see the", start: 3.42 },
      { text: "fox.", start: 4.95 },
    ],
    [
      { text: "There aren’t any", start: 0 },
      { text: "foxes in the", start: 1.83 },
      { text: "gardens in the", start: 3.48 },
      { text: "city!", start: 5.25 },
    ],
    [
      { text: "Then she sees", start: 0 },
      { text: "the fox has", start: 1.71 },
      { text: "something in its", start: 3.3 },
      { text: "mouth.", start: 5.19 },
    ],
    [
      { text: "The “something” is", start: 0 },
      { text: "Mrs. White’s chicken!", start: 1.89 },
    ],
    [
      { text: "Mrs. White is", start: 0 },
      { text: "very angry and", start: 1.65 },
      { text: "wants to kill", start: 3.42 },
      { text: "the fox!", start: 5.13 },
    ],
  ],

  "paragraph-11": [
    [
      { text: "Mrs. White and", start: 0 },
      { text: "Tina look at", start: 1.71 },
      { text: "the fox’s work.", start: 3.36 },
    ],
    [
      { text: "The chickens are", start: 0 },
      { text: "making a terrible", start: 1.89 },
      { text: "noise.", start: 3.84 },
    ],
    [
      { text: "“We can’t have", start: 0 },
      { text: "eggs for breakfast", start: 1.65 },
      { text: "this morning, Tina,”", start: 3.66 },
      { text: "says Mrs. White.", start: 5.61 },
    ],
    [
      { text: "“Why not?” asks", start: 0 },
      { text: "Tina.", start: 1.65 },
    ],
    [
      { text: "“The chickens aren’t", start: 0 },
      { text: "very happy. When", start: 2.01 },
      { text: "they aren’t happy,", start: 3.84 },
      { text: "they can’t give", start: 6.13 },
      { text: "us eggs,” Mrs.", start: 7.9 },
      { text: "White explains.", start: 9.84 },
    ],
    [
      { text: "For breakfast, Tina", start: 0 },
      { text: "has toast and", start: 2.01 },
      { text: "fresh orange juice.", start: 3.72 },
    ],
  ],

  "paragraph-12": [
    [
      { text: "Three days later", start: 0 },
      { text: "Tina is with", start: 1.89 },
      { text: "Bella, the horse.", start: 3.54 },
    ],
    [
      { text: "She loves Bella", start: 0 },
      { text: "and gives her", start: 1.83 },
      { text: "some sugar.", start: 3.54 },
    ],
    [
      { text: "Today the postman", start: 0 },
      { text: "has a letter", start: 1.95 },
      { text: "for Mrs. White.", start: 3.6 },
    ],
    [
      { text: "When he sees", start: 0 },
      { text: "Tina, he says,", start: 1.65 },
      { text: "“I don’t believe", start: 3.7 },
      { text: "it—it’s Curls!”", start: 5.47 },
    ],
    [
      { text: "Then he says", start: 0 },
      { text: "to her, “Everyone’s", start: 1.65 },
      { text: "looking for you.", start: 3.54 },
      { text: "You’re in all", start: 5.72 },
      { text: "the newspapers!”", start: 7.37 },
    ],
    [
      { text: "He runs to", start: 0 },
      { text: "his red van", start: 1.53 },
      { text: "to find his", start: 3.12 },
      { text: "newspaper.", start: 4.71 },
    ],
  ],

  "paragraph-13": [
    [
      { text: "Mrs. White reads", start: 0 },
      { text: "the postman’s newspaper.", start: 1.83 },
    ],
    [
      { text: "“Tina,” says Mrs.", start: 0 },
      { text: "White, “you’re the", start: 2.06 },
      { text: "‘Lost TV Star’,", start: 3.89 },
      { text: "aren’t you? I", start: 5.94 },
      { text: "don’t understand... Your", start: 7.53 },
      { text: "mother...”", start: 9.66 },
    ],
    [
      { text: "“Yes, I’m Curls,", start: 0 },
      { text: "but please don’t", start: 2.05 },
      { text: "send me home.", start: 3.88 },
      { text: "I’m happy here", start: 5.88 },
      { text: "with you.”", start: 7.59 },
    ],
    [
      { text: "“I’m coming with", start: 0 },
      { text: "you to see", start: 1.77 },
      { text: "your mother. I’ve", start: 3.3 },
      { text: "got a good", start: 5.13 },
      { text: "idea,” Mrs. White", start: 6.66 },
      { text: "says.", start: 8.43 },
    ],
  ],

  "paragraph-14": [
    [
      { text: "Tina’s mother is", start: 0 },
      { text: "very happy to", start: 1.83 },
      { text: "see Tina again.", start: 3.54 },
    ],
    [
      { text: "Mrs. White explains", start: 0 },
      { text: "her idea: Tina", start: 2.01 },
      { text: "can go to", start: 3.72 },
      { text: "her friend’s school", start: 5.19 },
      { text: "on the island", start: 7.2 },
      { text: "of Guernsey, between", start: 8.91 },
      { text: "England and France.", start: 10.98 },
    ],
    [
      { text: "Tina can have", start: 0 },
      { text: "friends there who", start: 1.71 },
      { text: "do not know", start: 3.66 },
      { text: "she is Curls.", start: 5.25 },
    ],
    [
      { text: "“What? I want", start: 0 },
      { text: "Tina to be", start: 1.59 },
      { text: "a star!” Mrs.", start: 3.12 },
      { text: "Daniels says.", start: 5 },
    ],
    [
      { text: "“She wants to", start: 0 },
      { text: "be happy,” Mrs.", start: 1.65 },
      { text: "White says quietly.", start: 3.65 },
    ],
  ],

  "paragraph-15": [
    [
      { text: "Tina is at", start: 0 },
      { text: "school in Guernsey.", start: 1.53 },
    ],
    [
      { text: "She has new", start: 0 },
      { text: "friends and new", start: 1.59 },
      { text: "interests.", start: 3.42 },
    ],
    [
      { text: "One day, Tina’s", start: 0 },
      { text: "friend is reading", start: 1.71 },
      { text: "a magazine.", start: 3.66 },
    ],
    [
      { text: "It’s about film", start: 0 },
      { text: "and television stars.", start: 1.77 },
    ],
    [
      { text: "There are lots", start: 0 },
      { text: "of beautiful photos", start: 1.77 },
      { text: "of beautiful people.", start: 3.84 },
    ],
    [
      { text: "Everyone looks very", start: 0 },
      { text: "happy.", start: 2.07 },
    ],
    [
      { text: "“What a wonderful", start: 0 },
      { text: "life!” the friend", start: 1.89 },
      { text: "says.", start: 3.72 },
    ],
    [
      { text: "Tina smiles to", start: 0 },
      { text: "herself.", start: 1.77 },
    ],
    [
      { text: "“Who wants to", start: 0 },
      { text: "be a star?”", start: 1.65 },
      { text: "she says.", start: 3.12 },
    ],
    [{ text: "“I don’t.”", start: 0 }],
  ],
};
