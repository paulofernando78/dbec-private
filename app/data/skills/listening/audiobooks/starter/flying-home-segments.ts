import type { AudiobookSentenceSegment } from "../index";

export const flyingHomeSegments: Partial<
  Record<string, readonly (readonly AudiobookSentenceSegment[] | undefined)[]>
> = {
  "paragraph-1": [
    [
      { text: "Felix is a", start: 0.36 },
      { text: "blue and yellow", start: 1.23 },
      { text: "bird", start: 2.63 },
      { text: "from Brazil.", start: 3.18 },
    ],
    [
      { text: "He lives with", start: 0.23 },
      { text: "the Baxter family", start: 0.98 },
      { text: "in New York.", start: 2.01 },
    ],
    [
      { text: "His home", start: 0.24 },
      { text: "is", start: 1.11 },
      { text: "a", start: 1.6 },
      { text: "big", start: 2.02 },
      { text: "cage.", start: 2.54 },
    ],
    [
      { text: "It is", start: 0.22 },
      { text: "on the", start: 1.08 },
      { text: "fortieth floor", start: 1.74 },
      { text: "of a", start: 2.43 },
      { text: "tall building.", start: 2.68 },
    ],
    [
      { text: "Felix likes the", start: 0.32 },
      { text: "Baxters, and", start: 1.38 },
      { text: "the Baxters", start: 2.47 },
      { text: "like him.", start: 3.5 },
    ],
    [
      { text: "They give", start: 0.19 },
      { text: "him food.", start: 0.87 },
    ],
    [
      { text: "They talk to", start: 0.23 },
      { text: "him and", start: 1.55 },
      { text: "show him", start: 1.99 },
      { text: "to all", start: 2.73 },
      { text: "their friends.", start: 3.09 },
    ],
    [
      { text: "But Felix", start: 0.2 },
      { text: "isn’t happy.", start: 1.43 },
    ],
    [
      { text: "He wants to", start: 0.27 },
      { text: "go home to", start: 1.07 },
      { text: "Brazil.", start: 1.78 },
    ],
  ],

  "paragraph-2": [
    [
      { text: "Every night Felix", start: 0 },
      { text: "looks up at", start: 1.95 },
      { text: "the sky.", start: 3.54 },
    ],
    [
      { text: "He can see", start: 0 },
      { text: "the whole city.", start: 1.53 },
    ],
    [
      { text: "It is big", start: 0 },
      { text: "and exciting.", start: 1.47 },
    ],
    [
      { text: "It is home", start: 0 },
      { text: "for the Baxters,", start: 1.53 },
      { text: "but not for", start: 3.76 },
      { text: "Felix.", start: 5.35 },
    ],
    [
      { text: "He remembers the", start: 0 },
      { text: "big, yellow moon", start: 1.89 },
      { text: "in Brazil.", start: 3.72 },
    ],
    [
      { text: "Then he remembers", start: 0 },
      { text: "his last day", start: 1.95 },
      { text: "in the jungle.", start: 3.6 },
    ],
    [
      { text: "The two men", start: 0 },
      { text: "with white hats.", start: 1.59 },
    ],
    [{ text: "The big box.", start: 0 }],
    [
      { text: "The long plane", start: 0 },
      { text: "journey.", start: 1.77 },
    ],
    [
      { text: "The shop —", start: 0 },
      { text: "“Beautiful Birds” —", start: 1.47 },
      { text: "in New York.", start: 3.36 },
    ],
  ],

  "paragraph-3": [
    [
      { text: "Felix closes his", start: 0 },
      { text: "eyes.", start: 1.89 },
    ],
    [
      { text: "Now he can’t", start: 0 },
      { text: "see the city", start: 1.59 },
      { text: "and the snow.", start: 3.24 },
    ],
    [
      { text: "He can see", start: 0 },
      { text: "other things.", start: 1.53 },
    ],
    [
      { text: "He can see", start: 0 },
      { text: "the life he", start: 1.53 },
      { text: "loves.", start: 3.12 },
    ],
    [
      { text: "“I want to", start: 0 },
      { text: "be with my", start: 1.47 },
      { text: "family again,” he", start: 3 },
      { text: "thinks.", start: 4.83 },
    ],
    [
      { text: "“I want to", start: 0 },
      { text: "fly home to", start: 1.47 },
      { text: "the jungle. It’s", start: 3.06 },
      { text: "warm there and", start: 4.83 },
      { text: "the trees are", start: 6.6 },
      { text: "always green.”", start: 8.31 },
    ],
    [
      { text: "He puts his", start: 0 },
      { text: "head under one", start: 1.59 },
      { text: "wing.", start: 3.36 },
    ],
    [
      { text: "“One day,” he", start: 0 },
      { text: "says.", start: 1.53 },
    ],
    [{ text: "“One day.”", start: 0 }],
  ],

  "paragraph-4": [
    [
      { text: "“One day” comes", start: 0 },
      { text: "two weeks later.", start: 1.71 },
    ],
    [
      { text: "Mr Baxter opens", start: 0 },
      { text: "Felix’s cage to", start: 1.83 },
      { text: "give him some", start: 3.6 },
      { text: "food.", start: 5.31 },
    ],
    [
      { text: "Then he hears", start: 0 },
      { text: "the telephone.", start: 1.71 },
    ],
    [
      { text: "“Can you answer", start: 0 },
      { text: "that, George?” asks", start: 1.77 },
      { text: "Mrs Baxter, “I’m", start: 3.66 },
      { text: "in the bath.”", start: 5.37 },
    ],
    [
      { text: "“OK,” says Mr", start: 0 },
      { text: "Baxter.", start: 1.53 },
    ],
    [
      { text: "He goes to", start: 0 },
      { text: "the phone, but", start: 1.53 },
      { text: "forgets to shut", start: 3.24 },
      { text: "Felix’s cage.", start: 5.07 },
    ],
    [
      { text: "Felix can see", start: 0 },
      { text: "an open window.", start: 1.71 },
    ],
    [
      { text: "“This is it!”", start: 0 },
      { text: "he thinks.", start: 1.53 },
    ],
  ],

  "paragraph-5": [
    [
      { text: "He flies out", start: 0 },
      { text: "of his cage", start: 1.65 },
      { text: "and out of", start: 3.24 },
      { text: "the window.", start: 4.77 },
    ],
    [
      { text: "The air under", start: 0 },
      { text: "his wings is", start: 1.71 },
      { text: "very cold.", start: 3.36 },
    ],
    [
      { text: "Behind him, he", start: 0 },
      { text: "hears, “Hey! Felix!”", start: 1.71 },
    ],
    [
      { text: "But he doesn’t", start: 0 },
      { text: "go back.", start: 1.71 },
    ],
    [
      { text: "He looks down", start: 0 },
      { text: "at the streets", start: 1.71 },
      { text: "and buildings and", start: 3.48 },
      { text: "flies through the", start: 5.43 },
      { text: "city.", start: 7.38 },
    ],
    [
      { text: "A girl in", start: 0 },
      { text: "a café with", start: 1.47 },
      { text: "her mother sees", start: 3 },
      { text: "him.", start: 4.83 },
    ],
    [{ text: "“Look!” she says.", start: 0 }],
    [
      { text: "Her mother does", start: 0 },
      { text: "not hear.", start: 1.83 },
    ],
    [
      { text: "She is reading", start: 0 },
      { text: "her newspaper.", start: 1.77 },
    ],
  ],

  "paragraph-6": [
    [
      { text: "After an hour", start: 0 },
      { text: "Felix stops.", start: 1.71 },
    ],
    [
      { text: "He stands on", start: 0 },
      { text: "the head of", start: 1.65 },
      { text: "the Statue of", start: 3.24 },
      { text: "Liberty.", start: 4.95 },
    ],
    [
      { text: "“Where are you", start: 0 },
      { text: "from?” asks a", start: 1.71 },
      { text: "small, grey and", start: 3.3 },
      { text: "white bird beside", start: 5.07 },
      { text: "him.", start: 7.02 },
    ],
    [
      { text: "“I’m from Brazil,”", start: 0 },
      { text: "answers Felix.", start: 1.77 },
    ],
    [
      { text: "“And where are", start: 0 },
      { text: "you going?” asks", start: 1.71 },
      { text: "the bird.", start: 3.48 },
    ],
    [
      { text: "Felix flies up", start: 0 },
      { text: "into the cold,", start: 1.77 },
      { text: "blue sky again.", start: 3.88 },
    ],
    [
      { text: "“I’m going home,”", start: 0 },
      { text: "he says.", start: 1.71 },
    ],
    [{ text: "“Goodbye.”", start: 0 }],
  ],

  "paragraph-7": [
    [{ text: "Felix flies south.", start: 0 }],
    [
      { text: "Soon he can’t", start: 0 },
      { text: "see New York.", start: 1.65 },
    ],
    [
      { text: "All he can", start: 0 },
      { text: "see is the", start: 1.53 },
      { text: "Atlantic Ocean.", start: 3.06 },
    ],
    [
      { text: "In the evening", start: 0 },
      { text: "the sun starts", start: 1.77 },
      { text: "to go down.", start: 3.54 },
    ],
    [
      { text: "Then the sky", start: 0 },
      { text: "is red, yellow", start: 1.65 },
      { text: "and blue.", start: 3.36 },
    ],
    [
      { text: "It is very", start: 0 },
      { text: "beautiful.", start: 1.53 },
    ],
    [
      { text: "Felix is hungry,", start: 0 },
      { text: "but he is", start: 2.23 },
      { text: "happy, too.", start: 3.7 },
    ],
    [
      { text: "For the first", start: 0 },
      { text: "time in two", start: 1.71 },
      { text: "years, he is", start: 3.3 },
      { text: "free.", start: 4.89 },
    ],
    [
      { text: "He wants to", start: 0 },
      { text: "fly all night.", start: 1.59 },
    ],
  ],

  "paragraph-8": [
    [
      { text: "Two hours later", start: 0 },
      { text: "it starts to", start: 1.83 },
      { text: "rain.", start: 3.48 },
    ],
    [
      { text: "Now the sky", start: 0 },
      { text: "is black.", start: 1.59 },
    ],
    [
      { text: "Soon, Felix can’t", start: 0 },
      { text: "see the moon", start: 1.83 },
      { text: "or the stars.", start: 3.48 },
    ],
    [
      { text: "“Where am I?”", start: 0 },
      { text: "he thinks.", start: 1.53 },
    ],
    [
      { text: "He remembers his", start: 0 },
      { text: "warm cage.", start: 1.89 },
    ],
    [
      { text: "“Am I doing", start: 0 },
      { text: "the right thing?”", start: 1.53 },
    ],
    [
      { text: "He looks down", start: 0 },
      { text: "at the cold", start: 1.71 },
      { text: "sea.", start: 3.3 },
    ],
    [
      { text: "Then he sees", start: 0 },
      { text: "something.", start: 1.65 },
    ],
    [
      { text: "Is it a", start: 0 },
      { text: "star in the", start: 1.35 },
      { text: "black water?", start: 2.94 },
    ],
    [
      { text: "No, it can’t", start: 0 },
      { text: "be a star.", start: 1.53 },
    ],
    [{ text: "He looks again.", start: 0 }],
    [
      { text: "It is a", start: 0 },
      { text: "ship!", start: 1.35 },
    ],
  ],

  "paragraph-9": [
    [
      { text: "Felix flies down", start: 0 },
      { text: "to the ship.", start: 1.89 },
    ],
    [
      { text: "There are hundreds", start: 0 },
      { text: "of fish on", start: 2.01 },
      { text: "it.", start: 3.54 },
    ],
    [
      { text: "He eats twenty", start: 0 },
      { text: "in five minutes,", start: 1.77 },
      { text: "then he sleeps.", start: 4 },
    ],
    [
      { text: "In the morning", start: 0 },
      { text: "a man on", start: 1.77 },
      { text: "the ship sees", start: 3.18 },
      { text: "him.", start: 4.89 },
    ],
    [
      { text: "“Oh no!” thinks", start: 0 },
      { text: "Felix, but it", start: 1.65 },
      { text: "is all right.", start: 3.3 },
    ],
    [
      { text: "The man only", start: 0 },
      { text: "wants to take", start: 1.65 },
      { text: "a photograph of", start: 3.36 },
      { text: "him.", start: 5.19 },
    ],
    [
      { text: "Felix flies into", start: 0 },
      { text: "the sky again.", start: 1.89 },
    ],
    [{ text: "“Good,” he thinks.", start: 0 }],
    [
      { text: "“It’s not raining", start: 0 },
      { text: "now, and I’m", start: 1.83 },
      { text: "not hungry.”", start: 3.36 },
    ],
  ],

  "paragraph-10": [
    [
      { text: "Two days later", start: 0 },
      { text: "Felix flies across", start: 1.77 },
      { text: "Peru.", start: 3.78 },
    ],
    [
      { text: "He looks down", start: 0 },
      { text: "and sees the", start: 1.71 },
      { text: "Inca city of", start: 3.36 },
      { text: "Machu Picchu.", start: 5.01 },
    ],
    [
      { text: "“Those old stone", start: 0 },
      { text: "buildings look interesting,”", start: 1.83 },
      { text: "he thinks.", start: 4.32 },
    ],
    [
      { text: "“I know —", start: 0 },
      { text: "I can stop", start: 1.35 },
      { text: "there tonight.”", start: 2.88 },
    ],
    [
      { text: "Felix starts to", start: 0 },
      { text: "fly down to", start: 1.83 },
      { text: "the buildings.", start: 3.42 },
    ],
    [
      { text: "Then he sees", start: 0 },
      { text: "a big bird", start: 1.65 },
      { text: "with beautiful black", start: 3.18 },
      { text: "and white feathers.", start: 5.31 },
    ],
    [
      { text: "It is sitting", start: 0 },
      { text: "on a stone.", start: 1.71 },
    ],
  ],

  "paragraph-11": [
    [
      { text: "“Hello, you’re not", start: 0 },
      { text: "from Peru, are", start: 1.83 },
      { text: "you?” says the", start: 3.54 },
      { text: "bird.", start: 5.19 },
    ],
    [
      { text: "Felix tells his", start: 0 },
      { text: "story.", start: 1.83 },
    ],
    [
      { text: "“Two years in", start: 0 },
      { text: "a cage in", start: 1.65 },
      { text: "New York?!” says", start: 3.12 },
      { text: "the bird.", start: 4.83 },
    ],
    [
      { text: "“Yes,” answers Felix,", start: 0 },
      { text: "“but now I’m", start: 2.35 },
      { text: "going home. Can", start: 3.88 },
      { text: "you tell me", start: 5.65 },
      { text: "how to get", start: 7.24 },
      { text: "there?”", start: 8.77 },
    ],
    [
      { text: "“I have a", start: 0 },
      { text: "friend — Aca", start: 1.41 },
      { text: "— in Rio,”", start: 3 },
      { text: "says the bird.", start: 4.35 },
    ],
    [
      { text: "“He knows the", start: 0 },
      { text: "jungle. Go there", start: 1.65 },
      { text: "and ask him.”", start: 3.48 },
    ],
  ],

  "paragraph-12": [
    [
      { text: "Felix flies from", start: 0 },
      { text: "Peru to Rio.", start: 1.89 },
    ],
    [
      { text: "There he sees", start: 0 },
      { text: "a lot of", start: 1.71 },
      { text: "people in the", start: 3.12 },
      { text: "street.", start: 4.83 },
    ],
    [
      { text: "He can hear", start: 0 },
      { text: "music and see", start: 1.59 },
      { text: "some birds in", start: 3.3 },
      { text: "a tree.", start: 5.01 },
    ],
    [
      { text: "Is one of", start: 0 },
      { text: "them Aca?", start: 1.47 },
    ],
    [
      { text: "“Aca! Aca!” he", start: 0 },
      { text: "says.", start: 1.53 },
    ],
    [
      { text: "“Yes, that’s me,”", start: 0 },
      { text: "answers one of", start: 1.65 },
      { text: "the birds.", start: 3.42 },
    ],
    [
      { text: "Felix can’t see", start: 0 },
      { text: "him.", start: 1.77 },
    ],
    [
      { text: "Then a boy", start: 0 },
      { text: "sees Felix.", start: 1.53 },
    ],
    [
      { text: "“Look at the", start: 0 },
      { text: "bird,” he says", start: 1.59 },
      { text: "to his father.", start: 3.24 },
    ],
    [
      { text: "“Can I have", start: 0 },
      { text: "him? Can I?", start: 1.53 },
      { text: "Please?”", start: 3.35 },
    ],
  ],

  "paragraph-13": [
    [
      { text: "At first, Felix", start: 0 },
      { text: "doesn’t see the", start: 1.77 },
      { text: "boy or his", start: 3.54 },
      { text: "father.", start: 5.07 },
    ],
    [
      { text: "He is looking", start: 0 },
      { text: "at all the", start: 1.71 },
      { text: "birds in the", start: 3.24 },
      { text: "trees.", start: 4.89 },
    ],
    [
      { text: "“Aca! Aca!” says", start: 0 },
      { text: "Felix.", start: 1.65 },
    ],
    [
      { text: "Then there is", start: 0 },
      { text: "a warm hand", start: 1.71 },
      { text: "on his neck.", start: 3.3 },
    ],
    [
      { text: "He fights with", start: 0 },
      { text: "his wings and", start: 1.77 },
      { text: "his feet.", start: 3.48 },
    ],
    [{ text: "“Help! Help!”", start: 0 }],
    [{ text: "Aca helps him.", start: 0 }],
    [
      { text: "“Aiiieee!!!” says the", start: 0 },
      { text: "man.", start: 1.89 },
    ],
    [
      { text: "The two birds", start: 0 },
      { text: "fly into the", start: 1.71 },
      { text: "sky.", start: 3.36 },
    ],
    [
      { text: "“Thank you,” says", start: 0 },
      { text: "Felix.", start: 1.77 },
    ],
    [
      { text: "Then he tells", start: 0 },
      { text: "Aca his story.", start: 1.71 },
    ],
  ],

  "paragraph-14": [
    [
      { text: "Felix and Aca", start: 0 },
      { text: "fly from Rio", start: 1.71 },
      { text: "to the jungle.", start: 3.36 },
    ],
    [
      { text: "In the evening", start: 0 },
      { text: "Felix says, “Yes,", start: 1.77 },
      { text: "I remember that", start: 3.94 },
      { text: "village. My home’s", start: 5.77 },
      { text: "very near here.", start: 7.66 },
      { text: "It’s only...”", start: 9.78 },
    ],
    [{ text: "Then he stops.", start: 0 }],
    [
      { text: "In front of", start: 0 },
      { text: "them, there are", start: 1.59 },
      { text: "a lot of", start: 3.36 },
      { text: "men and machines.", start: 4.77 },
    ],
    [
      { text: "“Oh no, they’re", start: 0 },
      { text: "making a new", start: 1.65 },
      { text: "road!” says Aca.", start: 3.3 },
    ],
    [
      { text: "“But... where’s my", start: 0 },
      { text: "home?” asks Felix.", start: 1.71 },
    ],
    [
      { text: "“And where’s my", start: 0 },
      { text: "family?”", start: 1.71 },
    ],
  ],

  "paragraph-15": [
    [
      { text: "The two birds", start: 0 },
      { text: "fly over the", start: 1.71 },
      { text: "new road, then", start: 3.36 },
      { text: "they stop in", start: 5.07 },
      { text: "a tree near", start: 6.72 },
      { text: "the village.", start: 8.31 },
    ],
    [
      { text: "Felix is tired", start: 0 },
      { text: "and sad.", start: 1.77 },
    ],
    [
      { text: "“I’m sorry,” says", start: 0 },
      { text: "Aca.", start: 1.71 },
    ],
    [
      { text: "Then Felix sees", start: 0 },
      { text: "a small blue", start: 1.83 },
      { text: "and yellow feather", start: 3.48 },
      { text: "in the air.", start: 5.49 },
    ],
    [{ text: "He looks up.", start: 0 }],
    [
      { text: "There, above the", start: 0 },
      { text: "trees, are four", start: 1.83 },
      { text: "birds.", start: 3.6 },
    ],
    [
      { text: "“It’s them, Aca!”", start: 0 },
      { text: "he says.", start: 1.65 },
    ],
    [{ text: "“It’s my family!”", start: 0 }],
    [
      { text: "Then he flies", start: 0 },
      { text: "into the sky.", start: 1.71 },
    ],
    [
      { text: "The birds see", start: 0 },
      { text: "him.", start: 1.71 },
    ],
    [
      { text: "“Felix, is it", start: 0 },
      { text: "you?” they ask.", start: 1.59 },
    ],
    [{ text: "“Yes,” answers Felix.", start: 0 }],
    [{ text: "“I’m home!!!”", start: 0 }],
  ],
};
