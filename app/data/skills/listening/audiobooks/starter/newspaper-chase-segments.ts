import type { AudiobookSentenceSegment } from "../index";

export const newspaperChaseSegments: Partial<
  Record<string, readonly (readonly AudiobookSentenceSegment[] | undefined)[]>
> = {
  "paragraph-1": [
    [
      { text: "The time is", start: 0 },
      { text: "one o’clock in", start: 1.59 },
      { text: "the morning.", start: 3.3 },
    ],
    [
      { text: "The place is", start: 0 },
      { text: "the Ritesville town", start: 1.65 },
      { text: "art gallery.", start: 3.72 },
    ],
    [
      { text: "A window opens", start: 0 },
      { text: "and a man", start: 1.77 },
      { text: "comes in.", start: 3.24 },
    ],
    [
      { text: "His name is", start: 0 },
      { text: "Harry Black, and", start: 1.59 },
      { text: "he is a", start: 3.42 },
      { text: "thief.", start: 4.77 },
    ],
    [
      { text: "It is dark", start: 0 },
      { text: "in the art", start: 1.53 },
      { text: "gallery, but Harry", start: 3.06 },
      { text: "has a light.", start: 5.01 },
    ],
    [
      { text: "He looks across", start: 0 },
      { text: "the room at", start: 1.83 },
      { text: "a painting.", start: 3.42 },
    ],
    [
      { text: "“There it is!”", start: 0 },
      { text: "he says.", start: 1.59 },
    ],
  ],

  "paragraph-2": [
    [
      { text: "Harry moves quickly", start: 0 },
      { text: "across the room.", start: 2.07 },
    ],
    [
      { text: "He stands and", start: 0 },
      { text: "looks at the", start: 1.71 },
      { text: "painting.", start: 3.36 },
    ],
    [
      { text: "“A million dollars", start: 0 },
      { text: "for this?” he", start: 1.95 },
      { text: "thinks.", start: 3.54 },
    ],
    [
      { text: "“I don’t understand", start: 0 },
      { text: "it.”", start: 1.95 },
    ],
    [
      { text: "But he takes", start: 0 },
      { text: "a knife from", start: 1.65 },
      { text: "his coat.", start: 3.3 },
    ],
    [
      { text: "Then he takes", start: 0 },
      { text: "the painting very,", start: 1.71 },
      { text: "very slowly from", start: 4.06 },
      { text: "its frame.", start: 5.95 },
    ],
  ],

  "paragraph-3": [
    [
      { text: "Harry goes back", start: 0 },
      { text: "across the room", start: 1.83 },
      { text: "to the window,", start: 3.66 },
      { text: "but he walks", start: 5.77 },
      { text: "into a table.", start: 7.42 },
    ],
    [
      { text: "There is a", start: 0 },
      { text: "beautiful blue glass", start: 1.53 },
      { text: "vase on the", start: 3.66 },
      { text: "table.", start: 5.25 },
    ],
    [
      { text: "It falls on", start: 0 },
      { text: "the floor and", start: 1.59 },
      { text: "breaks into a", start: 3.3 },
      { text: "hundred pieces.", start: 5.01 },
    ],
    [{ text: "Harry smiles.", start: 0 }],
    [
      { text: "“Is that a", start: 0 },
      { text: "million-dollar vase?” he", start: 1.47 },
      { text: "thinks.", start: 3.66 },
    ],
    [{ text: "“It isn’t now!”", start: 0 }],
    [
      { text: "He runs across", start: 0 },
      { text: "the pieces of", start: 1.77 },
      { text: "glass to the", start: 3.48 },
      { text: "window.", start: 5.13 },
    ],
  ],

  "paragraph-4": [
    [
      { text: "Harry has a", start: 0 },
      { text: "room in Mrs.", start: 1.59 },
      { text: "Allen’s rooming house.", start: 3.53 },
    ],
    [
      { text: "He goes quietly", start: 0 },
      { text: "up to his", start: 1.83 },
      { text: "room and closes", start: 3.3 },
      { text: "the door.", start: 5.13 },
    ],
    [
      { text: "Mrs. Allen and", start: 0 },
      { text: "her daughter, Janey,", start: 1.71 },
      { text: "are sleeping.", start: 4.12 },
    ],
    [
      { text: "They don’t hear", start: 0 },
      { text: "him.", start: 1.77 },
    ],
    [
      { text: "In his room,", start: 0 },
      { text: "Harry takes the", start: 1.99 },
      { text: "painting from his", start: 3.82 },
      { text: "bag.", start: 5.77 },
    ],
    [
      { text: "He puts it", start: 0 },
      { text: "in a newspaper,", start: 1.53 },
      { text: "then he puts", start: 3.7 },
      { text: "the newspaper under", start: 5.35 },
      { text: "his bed.", start: 7.42 },
    ],
  ],

  "paragraph-5": [
    [
      { text: "In the morning,", start: 0 },
      { text: "Janey Allen is", start: 2.17 },
      { text: "in the kitchen.", start: 3.94 },
    ],
    [
      { text: "She is putting", start: 0 },
      { text: "old bottles into", start: 1.77 },
      { text: "a box.", start: 3.66 },
    ],
    [
      { text: "“Recycling is important,”", start: 0 },
      { text: "Janey thinks.", start: 2.25 },
    ],
    [
      { text: "On the TV,", start: 0 },
      { text: "a reporter is", start: 1.87 },
      { text: "at the Ritesville", start: 3.58 },
      { text: "Art Gallery.", start: 5.53 },
    ],
    [
      { text: "He is talking", start: 0 },
      { text: "about the painting.", start: 1.71 },
    ],
    [
      { text: "“It’s a million-dollar", start: 0 },
      { text: "painting,” he is", start: 2.07 },
      { text: "saying.", start: 3.84 },
    ],
    [
      { text: "“Here’s a photo", start: 0 },
      { text: "of it.”", start: 1.71 },
    ],
  ],

  "paragraph-6": [
    [
      { text: "Now the reporter", start: 0 },
      { text: "is talking about", start: 1.89 },
      { text: "the blue glass", start: 3.78 },
      { text: "vase.", start: 5.55 },
    ],
    [
      { text: "“It’s in a", start: 0 },
      { text: "hundred pieces now,”", start: 1.41 },
      { text: "he says.", start: 3.42 },
    ],
    [
      { text: "Janey looks at", start: 0 },
      { text: "the photo of", start: 1.77 },
      { text: "the vase, then", start: 3.42 },
      { text: "she asks her", start: 5.13 },
      { text: "mother, “Do you", start: 6.78 },
      { text: "have any old", start: 8.49 },
      { text: "bottles?”", start: 10.14 },
    ],
    [
      { text: "“No,” Mrs. Allen", start: 0 },
      { text: "says.", start: 1.65 },
    ],
    [
      { text: "“That’s all, Janey.", start: 0 },
      { text: "But the newspaper", start: 2.18 },
      { text: "recycling truck is", start: 4.13 },
      { text: "coming today.”", start: 6.14 },
    ],
    [
      { text: "“Of course!” Janey", start: 0 },
      { text: "says.", start: 1.83 },
    ],
    [{ text: "“It’s Friday!”", start: 0 }],
  ],

  "paragraph-7": [
    [
      { text: "Harry isn’t in", start: 0 },
      { text: "his room.", start: 1.71 },
    ],
    [
      { text: "He is talking", start: 0 },
      { text: "on his telephone", start: 1.71 },
      { text: "to a man", start: 3.6 },
      { text: "in Seattle.", start: 5.01 },
    ],
    [
      { text: "The man wants", start: 0 },
      { text: "the painting, but", start: 1.71 },
      { text: "Harry isn’t happy.", start: 3.6 },
    ],
    [
      { text: "“Five thousand dollars?”", start: 0 },
      { text: "Harry says.", start: 2.19 },
    ],
    [
      { text: "“No! It’s a", start: 0 },
      { text: "million-dollar painting! ...", start: 1.41 },
      { text: "What? ... No,", start: 4.07 },
      { text: "I want fifty", start: 5.88 },
      { text: "thousand, not five!", start: 7.53 },
      { text: "... What? ...", start: 9.83 },
      { text: "The painting? Yes,", start: 11.47 },
      { text: "I have it,", start: 13.76 },
      { text: "and it’s OK.”", start: 15.63 },
    ],
  ],

  "paragraph-8": [
    [
      { text: "Janey is looking", start: 0 },
      { text: "for old newspapers.", start: 1.89 },
    ],
    [
      { text: "Early on Friday", start: 0 },
      { text: "morning, she takes", start: 1.83 },
      { text: "them from every", start: 3.78 },
      { text: "room in the", start: 5.61 },
      { text: "house.", start: 7.2 },
    ],
    [
      { text: "Then later, the", start: 0 },
      { text: "newspaper recycling truck", start: 1.77 },
      { text: "arrives.", start: 4.2 },
    ],
    [
      { text: "Janey opens Harry’s", start: 0 },
      { text: "door and looks", start: 2.01 },
      { text: "into his room.", start: 3.78 },
    ],
    [
      { text: "She always takes", start: 0 },
      { text: "his old newspapers", start: 1.89 },
      { text: "or bottles for", start: 3.9 },
      { text: "recycling.", start: 5.67 },
    ],
    [{ text: "“Ah!” she thinks.", start: 0 }],
    [
      { text: "“There’s a newspaper", start: 0 },
      { text: "under Harry’s bed.”", start: 2.01 },
    ],
  ],

  "paragraph-9": [
    [
      { text: "Janey puts the", start: 0 },
      { text: "old newspapers into", start: 1.77 },
      { text: "a black recycling", start: 3.84 },
      { text: "box.", start: 5.79 },
    ],
    [
      { text: "She runs from", start: 0 },
      { text: "the house and", start: 1.71 },
      { text: "sees the truck.", start: 3.42 },
    ],
    [{ text: "“Wait!” she says.", start: 0 }],
    [
      { text: "And she quickly", start: 0 },
      { text: "gives the box", start: 1.83 },
      { text: "to one of", start: 3.54 },
      { text: "the men.", start: 5.01 },
    ],
    [
      { text: "Harry is coming", start: 0 },
      { text: "back to the", start: 1.83 },
      { text: "house.", start: 3.42 },
    ],
    [
      { text: "He sees the", start: 0 },
      { text: "recycling truck, and", start: 1.59 },
      { text: "he sees Janey.", start: 3.66 },
    ],
    [
      { text: "“It’s Friday!” he", start: 0 },
      { text: "says.", start: 1.71 },
    ],
    [
      { text: "“The newspaper—! Oh,", start: 0 },
      { text: "no!”", start: 2.29 },
    ],
  ],

  "paragraph-10": [
    [
      { text: "Harry chases after", start: 0 },
      { text: "the truck.", start: 2.01 },
    ],
    [
      { text: "“Wait! Wait!” he", start: 0 },
      { text: "says.", start: 1.65 },
    ],
    [{ text: "Janey watches him.", start: 0 }],
    [
      { text: "“What is he", start: 0 },
      { text: "doing?” she thinks.", start: 1.53 },
    ],
    [
      { text: "Harry jumps into", start: 0 },
      { text: "the back of", start: 1.89 },
      { text: "the truck.", start: 3.48 },
    ],
    [
      { text: "“I want my", start: 0 },
      { text: "newspaper!” he says.", start: 1.47 },
    ],
    [{ text: "“Where’s my newspaper?”", start: 0 }],
    [
      { text: "But there are", start: 0 },
      { text: "thousands of newspapers", start: 1.71 },
      { text: "in the truck.", start: 4.02 },
    ],
  ],

  "paragraph-11": [
    [
      { text: "Janey walks quickly", start: 0 },
      { text: "from the house", start: 2.07 },
      { text: "to the truck.", start: 3.84 },
    ],
    [
      { text: "“Why is your", start: 0 },
      { text: "newspaper important, Harry?”", start: 1.59 },
      { text: "she asks.", start: 4.02 },
    ],
    [
      { text: "“It’s two days", start: 0 },
      { text: "old.”", start: 1.65 },
    ],
    [
      { text: "But Harry doesn’t", start: 0 },
      { text: "hear her.", start: 1.89 },
    ],
    [
      { text: "He is thinking,", start: 0 },
      { text: "“My million-dollar painting!", start: 2.17 },
      { text: "Where is it?”", start: 4.95 },
    ],
    [
      { text: "The men from", start: 0 },
      { text: "the recycling truck", start: 1.65 },
      { text: "are watching Harry,", start: 3.72 },
      { text: "too.", start: 6.13 },
    ],
    [
      { text: "But now Janey", start: 0 },
      { text: "is looking at", start: 1.71 },
      { text: "Harry’s shoe.", start: 3.42 },
    ],
  ],

  "paragraph-12": [
    [
      { text: "“There’s some blue", start: 0 },
      { text: "glass in Harry’s", start: 1.89 },
      { text: "shoe,” Janey thinks.", start: 3.72 },
    ],
    [{ text: "“Where—? Oh!”", start: 0 }],
    [
      { text: "Suddenly, she remembers", start: 0 },
      { text: "the photo of", start: 2.25 },
      { text: "the blue glass", start: 3.9 },
      { text: "vase on the", start: 5.67 },
      { text: "TV. She looks", start: 7.26 },
      { text: "again at the", start: 8.91 },
      { text: "piece of glass", start: 10.56 },
      { text: "in Harry’s shoe.", start: 12.33 },
    ],
    [
      { text: "“Is it from", start: 0 },
      { text: "the vase in", start: 1.53 },
      { text: "the art gallery?”", start: 3.12 },
      { text: "she thinks.", start: 4.95 },
    ],
    [
      { text: "“Is Harry Black", start: 0 },
      { text: "the thief?”", start: 1.77 },
    ],
  ],

  "paragraph-13": [
    [
      { text: "The men from", start: 0 },
      { text: "the recycling truck", start: 1.65 },
      { text: "are angry.", start: 3.72 },
    ],
    [
      { text: "“We’re going now,”", start: 0 },
      { text: "they are saying.", start: 1.77 },
    ],
    [{ text: "“We’re late.”", start: 0 }],
    [
      { text: "“But I want", start: 0 },
      { text: "my newspaper!” Harry", start: 1.53 },
      { text: "says.", start: 3.54 },
    ],
    [
      { text: "In the house,", start: 0 },
      { text: "Janey is talking", start: 2.05 },
      { text: "to the police", start: 3.94 },
      { text: "on the telephone.", start: 5.65 },
    ],
    [
      { text: "“Maybe I’m wrong,”", start: 0 },
      { text: "she is saying.", start: 1.77 },
    ],
    [
      { text: "“But there’s blue", start: 0 },
      { text: "glass in his", start: 1.83 },
      { text: "shoe ... What?", start: 3.48 },
      { text: "... Yes, he’s", start: 5.36 },
      { text: "looking for the", start: 6.77 },
      { text: "newspaper now.”", start: 8.6 },
    ],
  ],

  "paragraph-14": [
    [
      { text: "Two policemen arrive", start: 0 },
      { text: "quickly.", start: 2.13 },
    ],
    [
      { text: "“Let’s look at", start: 0 },
      { text: "your shoe,” they", start: 1.65 },
      { text: "say to Harry.", start: 3.42 },
    ],
    [{ text: "Harry doesn’t understand.", start: 0 }],
    [
      { text: "“What’s wrong?” he", start: 0 },
      { text: "asks.", start: 1.77 },
    ],
    [
      { text: "One of the", start: 0 },
      { text: "policemen takes the", start: 1.53 },
      { text: "glass from Harry’s", start: 3.6 },
      { text: "shoe.", start: 5.55 },
    ],
    [
      { text: "“This is a", start: 0 },
      { text: "very expensive piece", start: 1.47 },
      { text: "of glass,” he", start: 3.6 },
      { text: "says.", start: 5.19 },
    ],
    [
      { text: "“From a very", start: 0 },
      { text: "expensive vase. Remember?”", start: 1.59 },
    ],
    [{ text: "Suddenly, Harry understands.", start: 0 }],
    [
      { text: "“Oh, no!” he", start: 0 },
      { text: "says.", start: 1.41 },
    ],
  ],

  "paragraph-15": [
    [
      { text: "Police cars and", start: 0 },
      { text: "policemen arrive.", start: 1.83 },
    ],
    [
      { text: "The men look", start: 0 },
      { text: "in the truck", start: 1.65 },
      { text: "for the million-dollar", start: 3.3 },
      { text: "painting.", start: 5.49 },
    ],
    [
      { text: "Later, they find", start: 0 },
      { text: "the right newspaper", start: 1.83 },
      { text: "— and they", start: 3.9 },
      { text: "find the painting.", start: 5.37 },
    ],
    [
      { text: "“Good work, Janey,”", start: 0 },
      { text: "one of the", start: 1.83 },
      { text: "policemen says.", start: 3.36 },
    ],
    [
      { text: "“And there’s a", start: 0 },
      { text: "reward.”", start: 1.65 },
    ],
    [
      { text: "“Maybe I can", start: 0 },
      { text: "buy a painting", start: 1.59 },
      { text: "with the reward!”", start: 3.36 },
      { text: "Janey says.", start: 5.19 },
    ],
    [{ text: "“I like pictures!”", start: 0 }],
  ],
};
