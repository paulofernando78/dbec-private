import type { AudiobookSentenceSegment } from "../index";

export const thePearlGirlSegments: Partial<
  Record<string, readonly (readonly AudiobookSentenceSegment[] | undefined)[]>
> = {
  "paragraph-1": [
    [
      { text: "Kate Grant is", start: 0 },
      { text: "fifteen and comes", start: 1.71 },
      { text: "from Canada.", start: 3.66 },
    ],
    [
      { text: "She is visiting", start: 0 },
      { text: "the Netherlands with", start: 1.83 },
      { text: "her mother and", start: 3.96 },
      { text: "father.", start: 5.73 },
    ],
    [
      { text: "On June 8th,", start: 0 },
      { text: "the Grants are", start: 2.29 },
      { text: "at a museum", start: 4.06 },
      { text: "in The Hague.", start: 5.65 },
    ],
    [
      { text: "“This is very", start: 0 },
      { text: "good,” Mr. Grant", start: 1.65 },
      { text: "says.", start: 3.36 },
    ],
    [
      { text: "He is looking", start: 0 },
      { text: "at a picture", start: 1.71 },
      { text: "of an old", start: 3.36 },
      { text: "man.", start: 4.83 },
    ],
    [
      { text: "“Yes,” Mrs. Grant", start: 0 },
      { text: "says.", start: 1.71 },
    ],
    [
      { text: "“What do you", start: 0 },
      { text: "think, Kate?”", start: 1.59 },
    ],
    [
      { text: "“It’s OK,” Kate", start: 0 },
      { text: "says.", start: 1.59 },
    ],
    [
      { text: "She looks at", start: 0 },
      { text: "her watch.", start: 1.65 },
    ],
    [{ text: "It is 4:45.", start: 0 }],
  ],

  "paragraph-2": [
    [
      { text: "Two minutes later", start: 0 },
      { text: "she sees a", start: 1.95 },
      { text: "picture of a", start: 3.48 },
      { text: "young girl with", start: 5.13 },
      { text: "an earring.", start: 6.96 },
    ],
    [{ text: "Kate smiles.", start: 0 }],
    [{ text: "She loves earrings.", start: 0 }],
    [
      { text: "She looks at", start: 0 },
      { text: "the girl’s face.", start: 1.65 },
    ],
    [
      { text: "“Who are you?”", start: 0 },
      { text: "she thinks.", start: 1.59 },
    ],
    [
      { text: "“What are you", start: 0 },
      { text: "looking at?”", start: 1.65 },
    ],
    [
      { text: "“That’s a very", start: 0 },
      { text: "famous picture,” Mrs.", start: 1.65 },
      { text: "Grant says.", start: 4.01 },
    ],
    [
      { text: "A sign next", start: 0 },
      { text: "to it says,", start: 1.59 },
      { text: "“Girl with a", start: 3.52 },
      { text: "Pearl Earring.”", start: 5.11 },
    ],
    [
      { text: "“It’s beautiful,” Kate", start: 0 },
      { text: "says.", start: 2.01 },
    ],
  ],

  "paragraph-3": [
    [
      { text: "At 4:58 the", start: 0 },
      { text: "Grants are drinking", start: 2.43 },
      { text: "coffee near the", start: 4.5 },
      { text: "museum.", start: 6.33 },
    ],
    [
      { text: "“Julia, do you", start: 0 },
      { text: "have the guidebook?”", start: 1.65 },
      { text: "Mr. Grant asks.", start: 3.66 },
    ],
    [
      { text: "“No, Carl. You", start: 0 },
      { text: "have it,” Mrs.", start: 1.59 },
      { text: "Grant says.", start: 3.53 },
    ],
    [
      { text: "They look for", start: 0 },
      { text: "the guidebook in", start: 1.71 },
      { text: "their bags, then", start: 3.6 },
      { text: "Mr. Grant says,", start: 5.43 },
      { text: "“Oh no, I", start: 7.54 },
      { text: "remember now. It’s", start: 8.89 },
      { text: "on a chair", start: 10.78 },
      { text: "near Girl with", start: 12.31 },
      { text: "a Pearl Earring.", start: 14.08 },
      { text: "My passport is", start: 16.26 },
      { text: "in that book!”", start: 18.03 },
    ],
    [
      { text: "Kate gets up", start: 0 },
      { text: "quickly.", start: 1.65 },
    ],
    [
      { text: "“Stay here,” she", start: 0 },
      { text: "says.", start: 1.71 },
    ],
    [
      { text: "“I can find", start: 0 },
      { text: "it.”", start: 1.53 },
    ],
  ],

  "paragraph-4": [
    [
      { text: "Kate runs to", start: 0 },
      { text: "the museum.", start: 1.65 },
    ],
    [
      { text: "A guard is", start: 0 },
      { text: "closing the door.", start: 1.53 },
    ],
    [{ text: "“Stop!” Kate says.", start: 0 }],
    [
      { text: "“My father’s passport", start: 0 },
      { text: "is in the", start: 2.07 },
      { text: "museum.”", start: 3.54 },
    ],
    [
      { text: "“I’m sorry, but", start: 0 },
      { text: "we close at", start: 1.65 },
      { text: "five o’clock,” the", start: 3.24 },
      { text: "guard says.", start: 5.07 },
    ],
    [
      { text: "A sign on", start: 0 },
      { text: "his shirt says,", start: 1.47 },
      { text: "“Paul Van Dyck.”", start: 3.64 },
    ],
    [{ text: "“Please,” Kate says.", start: 0 }],
    [{ text: "“It’s very important.”", start: 0 }],
    [
      { text: "The guard looks", start: 0 },
      { text: "at his watch,", start: 1.83 },
      { text: "then at Kate.", start: 3.88 },
    ],
    [
      { text: "“OK,” he says", start: 0 },
      { text: "and smiles.", start: 1.53 },
    ],
    [{ text: "“Come with me.”", start: 0 }],
  ],

  "paragraph-5": [
    [
      { text: "Kate goes into", start: 0 },
      { text: "the museum with", start: 1.77 },
      { text: "Paul Van Dyck.", start: 3.6 },
    ],
    [
      { text: "It is dark", start: 0 },
      { text: "and there aren’t", start: 1.53 },
      { text: "any people in", start: 3.36 },
      { text: "the rooms.", start: 5.07 },
    ],
    [
      { text: "“Where is the", start: 0 },
      { text: "passport?” Paul asks.", start: 1.65 },
    ],
    [{ text: "“Do you know?”", start: 0 }],
    [
      { text: "“Yes. It’s on", start: 0 },
      { text: "a chair near", start: 1.53 },
      { text: "that picture of", start: 3.18 },
      { text: "a girl with", start: 5.01 },
      { text: "an earring,” Kate", start: 6.6 },
      { text: "says.", start: 8.43 },
    ],
    [
      { text: "They walk for", start: 0 },
      { text: "a minute, then", start: 1.71 },
      { text: "Paul Van Dyck", start: 3.42 },
      { text: "stops.", start: 5.13 },
    ],
    [{ text: "“Shh!” he says.", start: 0 }],
    [
      { text: "“I can hear", start: 0 },
      { text: "voices.”", start: 1.53 },
    ],
  ],

  "paragraph-6": [
    [
      { text: "Kate looks at", start: 0 },
      { text: "Paul.", start: 1.71 },
    ],
    [
      { text: "He isn’t smiling", start: 0 },
      { text: "now.", start: 1.83 },
    ],
    [
      { text: "Then she hears", start: 0 },
      { text: "voices, too.", start: 1.77 },
    ],
    [
      { text: "“Be very, very", start: 0 },
      { text: "quiet,” Paul says.", start: 1.65 },
    ],
    [
      { text: "He takes a", start: 0 },
      { text: "phone from his", start: 1.53 },
      { text: "coat pocket, but", start: 3.3 },
      { text: "suddenly there are", start: 5.13 },
      { text: "two men in", start: 7.14 },
      { text: "the room.", start: 8.67 },
    ],
    [
      { text: "One is tall", start: 0 },
      { text: "and has a", start: 1.59 },
      { text: "big, black bag", start: 3.06 },
      { text: "in his hands.", start: 4.77 },
    ],
    [
      { text: "The short man", start: 0 },
      { text: "has a gun.", start: 1.71 },
    ],
    [
      { text: "They look at", start: 0 },
      { text: "Kate and Paul.", start: 1.65 },
    ],
    [
      { text: "Kate and Paul", start: 0 },
      { text: "look at the", start: 1.71 },
      { text: "men.", start: 3.3 },
    ],
    [{ text: "Time stops.", start: 0 }],
  ],

  "paragraph-7": [
    [
      { text: "“Put your phone", start: 0 },
      { text: "on the floor,”", start: 1.77 },
      { text: "the short man", start: 3.42 },
      { text: "says.", start: 5.13 },
    ],
    [{ text: "“Now!”", start: 0 }],
    [
      { text: "His voice is", start: 0 },
      { text: "cold.", start: 1.65 },
    ],
    [{ text: "“No,” Paul says.", start: 0 }],
    [
      { text: "Suddenly there is", start: 0 },
      { text: "a bang!", start: 1.95 },
    ],
    [
      { text: "Paul falls down", start: 0 },
      { text: "and says, “My", start: 1.83 },
      { text: "leg!”", start: 3.42 },
    ],
    [
      { text: "Kate looks at", start: 0 },
      { text: "him.", start: 1.71 },
    ],
    [
      { text: "“Get the girl,”", start: 0 },
      { text: "says the tall", start: 1.65 },
      { text: "man.", start: 3.36 },
    ],
    [
      { text: "The short man", start: 0 },
      { text: "puts his cold", start: 1.71 },
      { text: "hand across Kate’s", start: 3.42 },
      { text: "mouth.", start: 5.37 },
    ],
    [
      { text: "She is very", start: 0 },
      { text: "scared.", start: 1.59 },
    ],
    [
      { text: "“Come with us,”", start: 0 },
      { text: "he says.", start: 1.65 },
    ],
  ],

  "paragraph-8": [
    [
      { text: "A minute later", start: 0 },
      { text: "Kate and the", start: 1.77 },
      { text: "thieves are in", start: 3.42 },
      { text: "a small street", start: 5.19 },
      { text: "behind the museum.", start: 6.96 },
    ],
    [
      { text: "They get into", start: 0 },
      { text: "a car, and", start: 1.71 },
      { text: "the tall thief", start: 3.18 },
      { text: "drives very quickly", start: 4.95 },
      { text: "for thirty minutes.", start: 7.02 },
    ],
    [
      { text: "The men don’t", start: 0 },
      { text: "talk.", start: 1.65 },
    ],
    [
      { text: "Kate is on", start: 0 },
      { text: "the floor.", start: 1.53 },
    ],
    [
      { text: "She can see", start: 0 },
      { text: "a picture in", start: 1.59 },
      { text: "the black bag.", start: 3.24 },
    ],
    [
      { text: "It is Girl", start: 0 },
      { text: "with a Pearl", start: 1.53 },
      { text: "Earring.", start: 3.18 },
    ],
    [
      { text: "“Where are we", start: 0 },
      { text: "going?” she thinks.", start: 1.65 },
    ],
    [
      { text: "Then she looks", start: 0 },
      { text: "up and sees", start: 1.77 },
      { text: "a sign.", start: 3.36 },
    ],
    [
      { text: "It says, “Amsterdam", start: 0 },
      { text: "10.”", start: 1.95 },
    ],
  ],

  "paragraph-9": [
    [
      { text: "At 5:40 the", start: 0 },
      { text: "car stops.", start: 2.43 },
    ],
    [
      { text: "“Get up,” the", start: 0 },
      { text: "short thief says.", start: 1.53 },
    ],
    [
      { text: "His voice is", start: 0 },
      { text: "very quiet.", start: 1.65 },
    ],
    [
      { text: "He opens the", start: 0 },
      { text: "car door.", start: 1.65 },
    ],
    [
      { text: "The gun is", start: 0 },
      { text: "under his coat.", start: 1.53 },
    ],
    [{ text: "“Smile,” he says.", start: 0 }],
    [
      { text: "Kate is scared", start: 0 },
      { text: "but she smiles.", start: 1.77 },
    ],
    [
      { text: "There are people", start: 0 },
      { text: "in the street.", start: 1.89 },
    ],
    [
      { text: "She can see", start: 0 },
      { text: "a boat.", start: 1.59 },
    ],
    [
      { text: "Its name is", start: 0 },
      { text: "the Black Dog.", start: 1.59 },
    ],
    [
      { text: "The cold gun", start: 0 },
      { text: "is next to", start: 1.65 },
      { text: "her back.", start: 3.18 },
    ],
    [
      { text: "The tall thief", start: 0 },
      { text: "is behind them", start: 1.77 },
      { text: "with his black", start: 3.54 },
      { text: "bag.", start: 5.31 },
    ],
  ],

  "paragraph-10": [
    [
      { text: "“Sit down and", start: 0 },
      { text: "be quiet!” says", start: 1.65 },
      { text: "the short thief.", start: 3.36 },
    ],
    [
      { text: "They are in", start: 0 },
      { text: "the Black Dog’s", start: 1.59 },
      { text: "kitchen.", start: 3.36 },
    ],
    [
      { text: "It has one", start: 0 },
      { text: "small window.", start: 1.53 },
    ],
    [
      { text: "Kate sits on", start: 0 },
      { text: "a chair, and", start: 1.65 },
      { text: "the men close", start: 3.24 },
      { text: "the door and", start: 4.95 },
      { text: "go.", start: 6.6 },
    ],
    [
      { text: "Later, Kate hears", start: 0 },
      { text: "their voices.", start: 1.89 },
    ],
    [
      { text: "“What do we", start: 0 },
      { text: "do now?” the", start: 1.53 },
      { text: "short man says.", start: 3.06 },
    ],
    [
      { text: "“We send a", start: 0 },
      { text: "note to her", start: 1.47 },
      { text: "family,” the tall", start: 3.06 },
      { text: "thief answers.", start: 4.89 },
    ],
    [
      { text: "“They want the", start: 0 },
      { text: "girl back. We", start: 1.71 },
      { text: "want money. It", start: 3.36 },
      { text: "isn’t difficult.”", start: 5.07 },
    ],
  ],

  "paragraph-11": [
    [
      { text: "Kate is very", start: 0 },
      { text: "scared.", start: 1.65 },
    ],
    [
      { text: "She looks around", start: 0 },
      { text: "the kitchen.", start: 1.89 },
    ],
    [
      { text: "Suddenly, she sees", start: 0 },
      { text: "a ship in", start: 1.95 },
      { text: "a bottle.", start: 3.42 },
    ],
    [
      { text: "There is a", start: 0 },
      { text: "pen next to", start: 1.53 },
      { text: "it.", start: 3.12 },
    ],
    [
      { text: "Quickly she writes", start: 0 },
      { text: "a note.", start: 2.01 },
    ],
    [
      { text: "It says: “I’m", start: 0 },
      { text: "on the Black", start: 1.53 },
      { text: "Dog with two", start: 3.18 },
      { text: "thieves. They have", start: 4.83 },
      { text: "Girl with a", start: 6.78 },
      { text: "Pearl Earring. Call", start: 8.37 },
      { text: "the police! My", start: 10.38 },
      { text: "name is Kate", start: 12.09 },
      { text: "Grant.”", start: 13.74 },
    ],
    [
      { text: "Then she puts", start: 0 },
      { text: "her note in", start: 1.71 },
      { text: "the bottle.", start: 3.3 },
    ],
    [
      { text: "She opens the", start: 0 },
      { text: "small window and", start: 1.71 },
      { text: "throws the bottle", start: 3.6 },
      { text: "into the canal.", start: 5.55 },
    ],
  ],

  "paragraph-12": [
    [
      { text: "At 9:15 that", start: 0 },
      { text: "evening the bottle", start: 2.49 },
      { text: "is a kilometre", start: 4.5 },
      { text: "from the Black", start: 6.27 },
      { text: "Dog.", start: 8.04 },
    ],
    [
      { text: "An old man", start: 0 },
      { text: "is walking next", start: 1.53 },
      { text: "to the canal.", start: 3.36 },
    ],
    [{ text: "He stops.", start: 0 }],
    [
      { text: "“A ship in", start: 0 },
      { text: "a bottle!” he", start: 1.47 },
      { text: "thinks.", start: 3.06 },
    ],
    [{ text: "“That’s interesting.”", start: 0 }],
    [
      { text: "He picks the", start: 0 },
      { text: "bottle out of", start: 1.65 },
      { text: "the water.", start: 3.36 },
    ],
    [
      { text: "Then he sees", start: 0 },
      { text: "Kate’s note and", start: 1.65 },
      { text: "reads it.", start: 3.42 },
    ],
    [{ text: "“Thieves!” he thinks.", start: 0 }],
    [{ text: "“This is important.”", start: 0 }],
    [
      { text: "He makes a", start: 0 },
      { text: "call.", start: 1.53 },
    ],
    [
      { text: "“Hello? Police?” he", start: 0 },
      { text: "says.", start: 1.83 },
    ],
    [
      { text: "He is talking", start: 0 },
      { text: "very quickly.", start: 1.71 },
    ],
    [{ text: "“Listen to this.”", start: 0 }],
  ],

  "paragraph-13": [
    [
      { text: "At 11:25 Kate", start: 0 },
      { text: "is trying to", start: 2.85 },
      { text: "sleep in the", start: 4.5 },
      { text: "Black Dog’s kitchen.", start: 6.15 },
    ],
    [
      { text: "Suddenly her eyes", start: 0 },
      { text: "open.", start: 1.95 },
    ],
    [
      { text: "She can hear", start: 0 },
      { text: "a woman’s voice.", start: 1.65 },
    ],
    [
      { text: "“Police!” the woman", start: 0 },
      { text: "says.", start: 1.89 },
    ],
    [
      { text: "“Put the gun", start: 0 },
      { text: "on the floor.", start: 1.59 },
      { text: "That’s right. Now", start: 3.59 },
      { text: "put your hands", start: 5.42 },
      { text: "on your head.", start: 7.19 },
      { text: "Quickly!”", start: 9.19 },
    ],
    [
      { text: "Then the kitchen", start: 0 },
      { text: "door opens.", start: 1.89 },
    ],
    [
      { text: "Kate sees three", start: 0 },
      { text: "policemen and two", start: 1.83 },
      { text: "policewomen.", start: 3.78 },
    ],
    [
      { text: "“It’s OK,” one", start: 0 },
      { text: "of the policemen", start: 1.53 },
      { text: "says.", start: 3.42 },
    ],
    [{ text: "“We’re here now.”", start: 0 }],
  ],

  "paragraph-14": [
    [
      { text: "Two days later", start: 0 },
      { text: "Kate is in", start: 1.77 },
      { text: "The Hague again", start: 3.3 },
      { text: "with her mother", start: 5.13 },
      { text: "and father.", start: 6.96 },
    ],
    [
      { text: "Some TV people", start: 0 },
      { text: "are there, too.", start: 1.77 },
    ],
    [
      { text: "The museum’s director", start: 0 },
      { text: "and Paul Van", start: 2.13 },
      { text: "Dyck are standing", start: 3.78 },
      { text: "next to her.", start: 5.73 },
    ],
    [{ text: "The director smiles.", start: 0 }],
    [
      { text: "“Thank you very", start: 0 },
      { text: "much, Kate,” he", start: 1.77 },
      { text: "says.", start: 3.42 },
    ],
    [
      { text: "Then he gives", start: 0 },
      { text: "her a small", start: 1.71 },
      { text: "bag.", start: 3.3 },
    ],
    [
      { text: "Kate opens it", start: 0 },
      { text: "and smiles.", start: 1.71 },
    ],
    [
      { text: "In the bag,", start: 0 },
      { text: "there are two", start: 1.93 },
      { text: "beautiful pearl earrings.", start: 3.64 },
    ],
  ],
};
