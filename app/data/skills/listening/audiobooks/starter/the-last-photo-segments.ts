import type { AudiobookSentenceSegment } from "../index";

export const theLastPhotoSegments: Partial<
  Record<string, readonly (readonly AudiobookSentenceSegment[] | undefined)[]>
> = {
  "paragraph-1": [
    [
      { text: "It is Saturday", start: 0 },
      { text: "afternoon.", start: 1.77 },
    ],
    [
      { text: "Martin and his", start: 0 },
      { text: "sister Pam are", start: 1.77 },
      { text: "in Cambridge for", start: 3.54 },
      { text: "the day.", start: 5.43 },
    ],
    [
      { text: "They are looking", start: 0 },
      { text: "at the beautiful", start: 1.89 },
      { text: "old buildings of", start: 3.78 },
      { text: "this university city.", start: 5.67 },
    ],
    [
      { text: "Pam has a", start: 0 },
      { text: "camera with her.", start: 1.47 },
    ],
    [
      { text: "She likes taking", start: 0 },
      { text: "photos and sometimes", start: 1.89 },
      { text: "they are very", start: 4.02 },
      { text: "good.", start: 5.73 },
    ],
    [
      { text: "But sometimes they", start: 0 },
      { text: "are not very", start: 2.01 },
      { text: "good and Martin", start: 3.66 },
      { text: "laughs at them.", start: 5.49 },
    ],
  ],

  "paragraph-2": [
    [
      { text: "It is five", start: 0 },
      { text: "o’clock.", start: 1.53 },
    ],
    [
      { text: "Pam and Martin", start: 0 },
      { text: "are going home", start: 1.77 },
      { text: "now.", start: 3.54 },
    ],
    [
      { text: "They are tired", start: 0 },
      { text: "after their long", start: 1.77 },
      { text: "day.", start: 3.66 },
    ],
    [
      { text: "They are in", start: 0 },
      { text: "the garden near", start: 1.59 },
      { text: "the bus station.", start: 3.42 },
    ],
    [
      { text: "“Let’s have a", start: 0 },
      { text: "last photo of", start: 1.59 },
      { text: "you,” says Pam.", start: 3.3 },
    ],
    [
      { text: "“Oh no, not", start: 0 },
      { text: "again,” says Martin.", start: 1.47 },
    ],
    [
      { text: "“Come on,” says", start: 0 },
      { text: "Pam.", start: 1.65 },
    ],
    [
      { text: "“It’s the last", start: 0 },
      { text: "one. I want", start: 1.65 },
      { text: "to finish the", start: 3.18 },
      { text: "film in my", start: 4.89 },
      { text: "camera.”", start: 6.42 },
    ],
  ],

  "paragraph-3": [
    [
      { text: "“Oh, all right,”", start: 0 },
      { text: "says Martin.", start: 1.65 },
    ],
    [
      { text: "He stands in", start: 0 },
      { text: "front of the", start: 1.65 },
      { text: "flowers.", start: 3.3 },
    ],
    [
      { text: "“Look at me,”", start: 0 },
      { text: "says Pam and", start: 1.53 },
      { text: "takes a photo.", start: 3.18 },
    ],
    [
      { text: "A man with", start: 0 },
      { text: "a big rucksack", start: 1.53 },
      { text: "on his back", start: 3.3 },
      { text: "walks between Pam", start: 4.89 },
      { text: "and Martin.", start: 6.84 },
    ],
    [
      { text: "“Oh no,” says", start: 0 },
      { text: "Pam.", start: 1.53 },
    ],
    [
      { text: "“Now I’ve got", start: 0 },
      { text: "a picture of", start: 1.59 },
      { text: "that man, not", start: 3.24 },
      { text: "of you, Martin.”", start: 4.89 },
    ],
  ],

  "paragraph-4": [
    [
      { text: "The man looks", start: 0 },
      { text: "at Pam.", start: 1.71 },
    ],
    [{ text: "He is angry.", start: 0 }],
    [
      { text: "He goes across", start: 0 },
      { text: "the road without", start: 1.77 },
      { text: "a word.", start: 3.66 },
    ],
    [
      { text: "“That man isn’t", start: 0 },
      { text: "very nice, is", start: 1.71 },
      { text: "he?” says Martin.", start: 3.36 },
    ],
    [{ text: "“No,” says Pam.", start: 0 }],
    [
      { text: "“And that was", start: 0 },
      { text: "the last picture", start: 1.65 },
      { text: "on the film,", start: 3.54 },
      { text: "too.”", start: 5.53 },
    ],
    [
      { text: "The man with", start: 0 },
      { text: "the rucksack on", start: 1.65 },
      { text: "his back goes", start: 3.48 },
      { text: "into the bus", start: 5.19 },
      { text: "station.", start: 6.84 },
    ],
    [
      { text: "He’s got sunglasses", start: 0 },
      { text: "and a blue", start: 2.01 },
      { text: "hat.", start: 3.54 },
    ],
  ],

  "paragraph-5": [
    [
      { text: "“Come on,” says", start: 0 },
      { text: "Martin.", start: 1.65 },
    ],
    [
      { text: "“Let’s find our", start: 0 },
      { text: "bus.”", start: 1.71 },
    ],
    [
      { text: "They go into", start: 0 },
      { text: "the bus station.", start: 1.65 },
    ],
    [{ text: "“Look,” says Martin.", start: 0 }],
    [
      { text: "“There’s that man", start: 0 },
      { text: "again. He’s getting", start: 1.83 },
      { text: "into that bus.", start: 3.78 },
      { text: "He’s going to", start: 5.84 },
      { text: "Aberdeen. That’s in", start: 7.49 },
      { text: "Scotland.”", start: 9.44 },
    ],
    [{ text: "“Good,” says Pam.", start: 0 }],
    [
      { text: "“Far from here", start: 0 },
      { text: "and far from", start: 1.71 },
      { text: "me!”", start: 3.36 },
    ],
    [
      { text: "She is angry", start: 0 },
      { text: "with the man.", start: 1.65 },
    ],
  ],

  "paragraph-6": [
    [
      { text: "Three days later,", start: 0 },
      { text: "on Tuesday, Pam", start: 2.29 },
      { text: "has got her", start: 4.06 },
      { text: "photos from the", start: 5.65 },
      { text: "shop.", start: 7.48 },
    ],
    [
      { text: "“Look at these,”", start: 0 },
      { text: "she says to", start: 1.71 },
      { text: "Martin.", start: 3.3 },
    ],
    [
      { text: "“They’re the photos", start: 0 },
      { text: "of us in", start: 1.95 },
      { text: "Cambridge.”", start: 3.36 },
    ],
    [
      { text: "“Oh, these are", start: 0 },
      { text: "all very good,”", start: 1.65 },
      { text: "says Martin.", start: 3.36 },
    ],
    [
      { text: "“But not this", start: 0 },
      { text: "last one,” says", start: 1.65 },
      { text: "Pam.", start: 3.36 },
    ],
    [
      { text: "“Look, it’s that", start: 0 },
      { text: "man with the", start: 1.71 },
      { text: "rucksack.”", start: 3.36 },
    ],
  ],

  "paragraph-7": [
    [
      { text: "In the photo,", start: 0 },
      { text: "the man is", start: 2.05 },
      { text: "in front of", start: 3.58 },
      { text: "Martin.", start: 5.17 },
    ],
    [
      { text: "You can’t see", start: 0 },
      { text: "Martin behind the", start: 1.65 },
      { text: "man’s rucksack.", start: 3.6 },
    ],
    [
      { text: "“Wait a minute,”", start: 0 },
      { text: "says Martin.", start: 1.71 },
    ],
    [
      { text: "“I know that", start: 0 },
      { text: "face. It’s in", start: 1.59 },
      { text: "the newspaper. Have", start: 3.18 },
      { text: "you got it?”", start: 5.19 },
    ],
    [
      { text: "“Today’s newspaper?” says", start: 0 },
      { text: "Pam.", start: 2.19 },
    ],
    [
      { text: "“Yes, it’s here.", start: 0 },
      { text: "Why?”", start: 2 },
    ],
    [
      { text: "“Yes, here he", start: 0 },
      { text: "is. Look at", start: 1.59 },
      { text: "this picture,” says", start: 3.12 },
      { text: "Martin.", start: 5.07 },
    ],
    [
      { text: "Pam looks at", start: 0 },
      { text: "the photo in", start: 1.65 },
      { text: "the newspaper.", start: 3.3 },
    ],
  ],

  "paragraph-8": [
    [
      { text: "“Who’s that?” she", start: 0 },
      { text: "asks.", start: 1.71 },
    ],
    [
      { text: "“It says in", start: 0 },
      { text: "the paper his", start: 1.53 },
      { text: "name’s Alan Rook,”", start: 3.24 },
      { text: "says Martin.", start: 5.07 },
    ],
    [
      { text: "“And he works", start: 0 },
      { text: "in a bank", start: 1.65 },
      { text: "in London. But", start: 3.12 },
      { text: "on Monday morning—yesterday", start: 4.83 },
      { text: "morning—no Alan Rook!", start: 7.32 },
      { text: "The people at", start: 9.74 },
      { text: "the bank don’t", start: 11.45 },
      { text: "know where he", start: 13.16 },
      { text: "is. And they", start: 14.87 },
      { text: "say he’s got", start: 16.46 },
      { text: "a hundred thousand", start: 18.05 },
      { text: "pounds with him.", start: 20.06 },
      { text: "The police are", start: 22.24 },
      { text: "looking for him,", start: 24.01 },
      { text: "too.”", start: 26.24 },
    ],
  ],

  "paragraph-9": [
    [
      { text: "“But is that", start: 0 },
      { text: "the man in", start: 1.59 },
      { text: "my photo?” asks", start: 3.12 },
      { text: "Pam.", start: 4.83 },
    ],
    [
      { text: "“He hasn’t got", start: 0 },
      { text: "a beard and", start: 1.65 },
      { text: "he hasn’t any", start: 3.24 },
      { text: "hair.”", start: 4.89 },
    ],
    [
      { text: "“Look at his", start: 0 },
      { text: "ears. Look at", start: 1.59 },
      { text: "his nose,” says", start: 3.24 },
      { text: "Martin.", start: 4.95 },
    ],
    [
      { text: "“It’s him. I", start: 0 },
      { text: "know it is.”", start: 1.47 },
    ],
    [
      { text: "Martin has an", start: 0 },
      { text: "idea.", start: 1.71 },
    ],
    [
      { text: "He takes a", start: 0 },
      { text: "pencil and starts", start: 1.53 },
      { text: "to draw on", start: 3.48 },
      { text: "the newspaper.", start: 5.01 },
    ],
    [
      { text: "“What are you", start: 0 },
      { text: "doing?” asks Pam.", start: 1.65 },
    ],
  ],

  "paragraph-10": [
    [{ text: "“Look,” says Martin.", start: 0 }],
    [
      { text: "“I’m putting dark", start: 0 },
      { text: "glasses and a", start: 1.83 },
      { text: "two-day beard on", start: 3.54 },
      { text: "the man in", start: 5.37 },
      { text: "this photo. Now", start: 6.9 },
      { text: "I’m drawing a", start: 8.67 },
      { text: "hat on his", start: 10.32 },
      { text: "head. See? Now,", start: 11.85 },
      { text: "look at the", start: 13.9 },
      { text: "two pictures.”", start: 15.49 },
    ],
    [
      { text: "“You’re right,” says", start: 0 },
      { text: "Pam.", start: 1.89 },
    ],
    [
      { text: "“It’s him. It’s", start: 0 },
      { text: "Alan Rook.”", start: 1.59 },
    ],
    [
      { text: "“Come on,” says", start: 0 },
      { text: "Martin.", start: 1.65 },
    ],
    [
      { text: "“Let’s take these", start: 0 },
      { text: "pictures to the", start: 1.83 },
      { text: "police.”", start: 3.66 },
    ],
  ],

  "paragraph-11": [
    [
      { text: "At the police", start: 0 },
      { text: "station, Pam and", start: 1.71 },
      { text: "Martin speak to", start: 3.54 },
      { text: "a policeman.", start: 5.37 },
    ],
    [
      { text: "They put Pam’s", start: 0 },
      { text: "photo and the", start: 1.71 },
      { text: "newspaper on the", start: 3.42 },
      { text: "table and they", start: 5.31 },
      { text: "tell their story.", start: 7.08 },
    ],
    [
      { text: "“That’s Alan Rook,”", start: 0 },
      { text: "says the policeman.", start: 1.83 },
    ],
    [
      { text: "“In Cambridge at", start: 0 },
      { text: "5 o’clock on", start: 1.83 },
      { text: "Saturday. The big", start: 3.72 },
      { text: "question is—where is", start: 5.61 },
      { text: "he now?”", start: 7.68 },
    ],
  ],

  "paragraph-12": [
    [
      { text: "“We think we", start: 0 },
      { text: "know. He’s in", start: 1.59 },
      { text: "Scotland, in Aberdeen,”", start: 3.18 },
      { text: "says Pam.", start: 5.31 },
    ],
    [
      { text: "“Or he’s near", start: 0 },
      { text: "there.”", start: 1.59 },
    ],
    [
      { text: "They tell the", start: 0 },
      { text: "policeman about the", start: 1.71 },
      { text: "man and the", start: 3.78 },
      { text: "bus to Aberdeen.", start: 5.37 },
    ],
    [
      { text: "“He’s got a", start: 0 },
      { text: "rucksack and a", start: 1.47 },
      { text: "tent on his", start: 3.24 },
      { text: "back in the", start: 4.83 },
      { text: "photo,” says the", start: 6.42 },
      { text: "policeman.", start: 8.19 },
    ],
    [
      { text: "“He isn’t living", start: 0 },
      { text: "in a hotel.", start: 1.77 },
      { text: "He’s camping. If", start: 3.65 },
      { text: "we’re lucky, he’s", start: 5.42 },
      { text: "still in Scotland.", start: 7.19 },
      { text: "I must make", start: 9.49 },
      { text: "a telephone call.”", start: 11.08 },
    ],
  ],

  "paragraph-13": [
    [
      { text: "The policeman telephones", start: 0 },
      { text: "the police station", start: 2.37 },
      { text: "in Aberdeen.", start: 4.38 },
    ],
    [
      { text: "“Alan Rook’s in", start: 0 },
      { text: "Scotland,” he says.", start: 1.71 },
    ],
    [
      { text: "“We think he’s", start: 0 },
      { text: "camping near Aberdeen.", start: 1.65 },
      { text: "He’s got a", start: 4.19 },
      { text: "short beard now.”", start: 5.66 },
    ],
    [
      { text: "The next day", start: 0 },
      { text: "the police in", start: 1.65 },
      { text: "Aberdeen find Alan", start: 3.36 },
      { text: "Rook in a", start: 5.37 },
      { text: "tent in the", start: 6.84 },
      { text: "mountains near Aberdeen.", start: 8.43 },
    ],
    [
      { text: "The money from", start: 0 },
      { text: "the bank is", start: 1.77 },
      { text: "in his rucksack.", start: 3.36 },
    ],
  ],

  "paragraph-14": [
    [
      { text: "The next morning", start: 0 },
      { text: "Pam and Martin’s", start: 1.89 },
      { text: "story is in", start: 3.72 },
      { text: "all the newspapers.", start: 5.31 },
    ],
    [
      { text: "There is Pam’s", start: 0 },
      { text: "photo of Alan", start: 1.71 },
      { text: "Rook at the", start: 3.42 },
      { text: "bus station.", start: 5.01 },
    ],
    [
      { text: "There is a", start: 0 },
      { text: "picture of Martin", start: 1.53 },
      { text: "and Pam, too.", start: 3.48 },
    ],
    [
      { text: "In the newspaper,", start: 0 },
      { text: "it says: “Camera", start: 2.29 },
      { text: "girl gets photo", start: 4.06 },
      { text: "of Rook. Police", start: 5.89 },
      { text: "in Aberdeen find", start: 7.66 },
      { text: "bank money.”", start: 9.55 },
    ],
  ],

  "paragraph-15": [
    [
      { text: "The people at", start: 0 },
      { text: "the bank are", start: 1.71 },
      { text: "very happy.", start: 3.36 },
    ],
    [
      { text: "They give Pam", start: 0 },
      { text: "and Martin a", start: 1.71 },
      { text: "thousand pounds.", start: 3.36 },
    ],
    [
      { text: "“My last photo’s", start: 0 },
      { text: "a good one", start: 1.77 },
      { text: "after all,” laughs", start: 3.3 },
      { text: "Pam.", start: 5.19 },
    ],
    [
      { text: "“Now I can", start: 0 },
      { text: "buy a very", start: 1.47 },
      { text: "good new camera.”", start: 3 },
    ],
  ],
};
