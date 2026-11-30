import { a1 } from ".";
import type { LessonStepData } from "../lesson-step-types";

type LessonSeed = {
  unit: number;
  lesson: 1 | 2;
  phrases: readonly [string, string, string, string];
};

export type LessonContent = {
  level: string;
  unit: { number: number; title: string };
  lesson: { number: number; title: string };
  finalTask?: string;
  successCriteria?: readonly string[];
  celtaPlan?: {
    objective: string;
    evidence: string;
    stages: readonly {
      name: string;
      interaction: string;
      purpose: string;
    }[];
    feedbackFocus: string;
  };
  steps: readonly LessonStepData[];
  isCheckpoint?: boolean;
};

const seeds: readonly LessonSeed[] = [
  {
    unit: 1,
    lesson: 2,
    phrases: [
      "Goodbye. See you soon.",
      "What's your phone number?",
      "My email address is maria@example.com.",
      "Are you on social media?",
    ],
  },
  {
    unit: 2,
    lesson: 1,
    phrases: [
      "What's this?",
      "It's a notebook.",
      "What are these?",
      "They're keys.",
    ],
  },
  {
    unit: 2,
    lesson: 2,
    phrases: [
      "Where is the phone?",
      "It's on the desk.",
      "Is it under the chair?",
      "Yes, it is.",
    ],
  },
  {
    unit: 3,
    lesson: 1,
    phrases: [
      "Where are you from?",
      "I'm from Brazil.",
      "Are you Brazilian?",
      "Yes, I am.",
    ],
  },
  {
    unit: 3,
    lesson: 2,
    phrases: [
      "Who's that?",
      "She's my cousin.",
      "What's she like?",
      "She's tall and friendly.",
    ],
  },
  {
    unit: 4,
    lesson: 1,
    phrases: [
      "Whose jacket is this?",
      "It's Eric's.",
      "This is my jacket.",
      "The jacket is mine.",
    ],
  },
  {
    unit: 4,
    lesson: 2,
    phrases: [
      "Are you wearing a raincoat?",
      "Yes, I am.",
      "It's raining.",
      "It isn't snowing.",
    ],
  },
  {
    unit: 5,
    lesson: 1,
    phrases: [
      "What time is it?",
      "It's nine o'clock.",
      "It's seven fifteen A.M.",
      "It's noon.",
    ],
  },
  {
    unit: 5,
    lesson: 2,
    phrases: [
      "What are you doing?",
      "I'm studying English.",
      "What's Eva doing?",
      "She's sleeping.",
    ],
  },
  {
    unit: 6,
    lesson: 1,
    phrases: [
      "I take the train.",
      "She goes by bus.",
      "He rides his bike.",
      "They use the subway.",
    ],
  },
  {
    unit: 6,
    lesson: 2,
    phrases: [
      "What time do you get up?",
      "I get up at seven.",
      "Do you study every day?",
      "Yes, I do.",
    ],
  },
  {
    unit: 7,
    lesson: 1,
    phrases: [
      "Do you live in a house?",
      "No, I don't.",
      "Does it have a balcony?",
      "Yes, it does.",
    ],
  },
  {
    unit: 7,
    lesson: 2,
    phrases: [
      "There is a sofa in the living room.",
      "There are two lamps by the bed.",
      "Is there a coffee table?",
      "Yes, there is.",
    ],
  },
  {
    unit: 8,
    lesson: 1,
    phrases: [
      "What do you do?",
      "I'm a designer.",
      "Where do you work?",
      "I work in an office.",
    ],
  },
  {
    unit: 8,
    lesson: 2,
    phrases: [
      "Being a nurse is rewarding.",
      "Her job is tiring.",
      "My job is interesting.",
      "That sounds interesting.",
    ],
  },
  {
    unit: 9,
    lesson: 1,
    phrases: [
      "Is there any milk?",
      "Yes, there is some milk.",
      "We need a few tomatoes.",
      "I don't have any rice.",
    ],
  },
  {
    unit: 9,
    lesson: 2,
    phrases: [
      "I usually eat breakfast.",
      "She often cooks at home.",
      "We hardly ever order food.",
      "He never drinks coffee.",
    ],
  },
  {
    unit: 10,
    lesson: 1,
    phrases: [
      "What sports do you play?",
      "I play volleyball.",
      "Do you watch soccer?",
      "Yes, I watch it every weekend.",
    ],
  },
  {
    unit: 10,
    lesson: 2,
    phrases: [
      "I can play the guitar.",
      "She can dance very well.",
      "Can you draw?",
      "No, I can't.",
    ],
  },
  {
    unit: 11,
    lesson: 1,
    phrases: [
      "What are you going to do tonight?",
      "I'm going to watch a movie.",
      "Are you going to travel this weekend?",
      "No, I'm going to stay home.",
    ],
  },
  {
    unit: 11,
    lesson: 2,
    phrases: [
      "How are you going to celebrate?",
      "We're going to have a party.",
      "Who is going to come?",
      "Our cousins are going to come.",
    ],
  },
  {
    unit: 12,
    lesson: 1,
    phrases: [
      "What's wrong?",
      "I have a cold.",
      "I have a fever.",
      "I feel awful.",
    ],
  },
  {
    unit: 12,
    lesson: 2,
    phrases: [
      "Get some rest.",
      "Drink plenty of water.",
      "Take this medicine.",
      "Don't go to work today.",
    ],
  },
  {
    unit: 13,
    lesson: 1,
    phrases: [
      "Where can I buy cold medicine?",
      "At the drugstore.",
      "Where can I buy stamps?",
      "At the post office.",
    ],
  },
  {
    unit: 13,
    lesson: 2,
    phrases: [
      "How do I get to Times Square?",
      "Walk up Broadway for two blocks.",
      "Turn left on 46th Street.",
      "It's on the right.",
    ],
  },
  {
    unit: 14,
    lesson: 1,
    phrases: [
      "What did you do last weekend?",
      "I visited my grandparents.",
      "I cleaned the house.",
      "We planned a picnic.",
    ],
  },
  {
    unit: 14,
    lesson: 2,
    phrases: [
      "Did you enjoy your vacation?",
      "Yes, I did.",
      "Where did you stay?",
      "We stayed at a small hotel.",
    ],
  },
  {
    unit: 15,
    lesson: 1,
    phrases: [
      "Where were you born?",
      "I was born in Recife.",
      "My grandparents were farmers.",
      "We were a big family.",
    ],
  },
  {
    unit: 15,
    lesson: 2,
    phrases: [
      "Where did you grow up?",
      "I grew up in Curitiba.",
      "What was your favorite subject?",
      "It was science.",
    ],
  },
  {
    unit: 16,
    lesson: 1,
    phrases: [
      "Can I speak to Julia, please?",
      "She's not here right now.",
      "Can I leave her a message?",
      "Please ask her to call me.",
    ],
  },
  {
    unit: 16,
    lesson: 2,
    phrases: [
      "Do you want to go to a concert?",
      "I'd like to, but I have to work.",
      "Would you like to have lunch?",
      "Yes, I'd love to.",
    ],
  },
];

const ccqs: Record<
  string,
  readonly { context?: string; question: string; answer: string }[]
> = {
  "1/2": [
    {
      context: "Goodbye. See you soon.",
      question: "Start or end?",
      answer: "End",
    },
    {
      context: "What’s your phone number?",
      question: "Name or number?",
      answer: "Number",
    },
  ],
  "2/1": [
    { context: "this", question: "One or more than one?", answer: "One" },
    {
      context: "these",
      question: "One or more than one?",
      answer: "More than one",
    },
  ],
  "2/2": [
    { context: "on the desk", question: "On top or below?", answer: "On top" },
    {
      context: "under the chair",
      question: "Above or below?",
      answer: "Below",
    },
  ],
  "3/1": [
    { context: "I’m from Brazil.", question: "Country?", answer: "Brazil" },
    {
      context: "I’m Brazilian.",
      question: "Country or nationality?",
      answer: "Nationality",
    },
  ],
  "3/2": [
    {
      context: "What’s she like?",
      question: "Name or description?",
      answer: "Description",
    },
    {
      context: "How old is he?",
      question: "Appearance or age?",
      answer: "Age",
    },
  ],
  "4/1": [
    {
      context: "It’s mine.",
      question: "My jacket or another person’s jacket?",
      answer: "My jacket",
    },
    { context: "It’s Eric’s.", question: "Owner?", answer: "Eric" },
  ],
  "4/2": [
    {
      context: "It’s cold and windy.",
      question: "Weather now or yesterday?",
      answer: "Now",
    },
    {
      context: "I’m wearing a coat.",
      question: "Now or every day?",
      answer: "Now",
    },
  ],
  "5/1": [
    {
      context: "What time is it?",
      question: "Time now or yesterday?",
      answer: "Now",
    },
    {
      context: "Tokyo: 9 p.m.",
      question: "Morning or evening?",
      answer: "Evening",
    },
  ],
  "5/2": [
    {
      context: "They’re having lunch.",
      question: "Now or every day?",
      answer: "Now",
    },
    {
      context: "He’s taking a break.",
      question: "Working or not working now?",
      answer: "Not working",
    },
  ],
  "6/1": [
    { context: "I take the bus.", question: "Transport?", answer: "Bus" },
    { context: "My sister drives.", question: "Bus or car?", answer: "Car" },
  ],
  "6/2": [
    {
      context: "I get up at seven on weekdays.",
      question: "One time or routine?",
      answer: "Routine",
    },
    {
      context: "on weekdays",
      question: "One day or all days?",
      answer: "All days",
    },
  ],
  "7/1": [
    {
      context: "I live in an apartment.",
      question: "House or apartment?",
      answer: "Apartment",
    },
    {
      context: "There are two bedrooms.",
      question: "One or two?",
      answer: "Two",
    },
  ],
  "7/2": [
    {
      context: "There is a sofa.",
      question: "One or more than one?",
      answer: "One",
    },
    {
      context: "There are two lamps.",
      question: "One or more than one?",
      answer: "More than one",
    },
  ],
  "8/1": [
    { context: "What do you do?", question: "Job or name?", answer: "Job" },
    {
      context: "I work in an office.",
      question: "Workplace?",
      answer: "Office",
    },
  ],
  "8/2": [
    {
      context: "Being a nurse is rewarding.",
      question: "Positive or negative?",
      answer: "Positive",
    },
    {
      context: "My job is interesting.",
      question: "Boring or interesting?",
      answer: "Interesting",
    },
  ],
  "9/1": [
    {
      context: "There is some milk.",
      question: "Milk available?",
      answer: "Yes",
    },
    {
      context: "I don’t have any rice.",
      question: "Rice available?",
      answer: "No",
    },
  ],
  "9/2": [
    {
      context: "usually",
      question: "Most days or zero days?",
      answer: "Most days",
    },
    {
      context: "never",
      question: "Some days or zero days?",
      answer: "Zero days",
    },
  ],
  "10/1": [
    {
      context: "I play volleyball.",
      question: "Play or watch?",
      answer: "Play",
    },
    {
      context: "I watch soccer every weekend.",
      question: "Play or watch?",
      answer: "Watch",
    },
  ],
  "10/2": [
    {
      context: "I can play the guitar.",
      question: "Ability: yes or no?",
      answer: "Yes",
    },
    { context: "I can’t draw.", question: "Ability: yes or no?", answer: "No" },
  ],
  "11/1": [
    {
      context: "I’m going to watch a movie tonight.",
      question: "Past, now, or future?",
      answer: "Future",
    },
    {
      context: "I’m going to watch a movie.",
      question: "Plan or surprise?",
      answer: "Plan",
    },
  ],
  "11/2": [
    {
      context: "We’re going to have a party.",
      question: "Past or future?",
      answer: "Future",
    },
    {
      context: "Friends and family are coming.",
      question: "Guests?",
      answer: "Friends and family",
    },
  ],
  "12/1": [
    {
      context: "I have a cold.",
      question: "Well or sick?",
      answer: "Sick",
    },
    {
      context: "I have a fever.",
      question: "Normal temperature or high?",
      answer: "High",
    },
  ],
  "12/2": [
    {
      context: "Get some rest.",
      question: "Problem or advice?",
      answer: "Advice",
    },
    {
      context: "Don’t go to work.",
      question: "Go or stay home?",
      answer: "Stay home",
    },
  ],
  "13/1": [
    {
      context: "cold medicine",
      question: "Drugstore or bookstore?",
      answer: "Drugstore",
    },
    {
      context: "The drugstore is next to the bookstore.",
      question: "Near or far?",
      answer: "Near",
    },
  ],
  "13/2": [
    {
      context: "Walk up Broadway.",
      question: "Forward or back?",
      answer: "Forward",
    },
    { context: "Turn left.", question: "Left or right?", answer: "Left" },
  ],
  "14/1": [
    {
      context: "I visited my grandparents last weekend.",
      question: "Past or future?",
      answer: "Past",
    },
    {
      context: "last weekend",
      question: "Finished or not finished?",
      answer: "Finished",
    },
  ],
  "14/2": [
    {
      context: "Did you enjoy your vacation?",
      question: "Vacation: finished or future?",
      answer: "Finished",
    },
    { context: "a small hotel", question: "Small or large?", answer: "Small" },
  ],
  "15/1": [
    {
      context: "I was born in Recife.",
      question: "Birthplace?",
      answer: "Recife",
    },
    {
      context: "My grandparents were farmers.",
      question: "Past or present?",
      answer: "Past",
    },
  ],
  "15/2": [
    {
      context: "What was your favorite subject?",
      question: "Past or present?",
      answer: "Past",
    },
    {
      context: "I grew up in Curitiba.",
      question: "Child or adult?",
      answer: "Child",
    },
  ],
  "16/1": [
    {
      context: "She’s not here right now.",
      question: "Julia available now?",
      answer: "No",
    },
    {
      context: "Please ask her to call me.",
      question: "Call now or later?",
      answer: "Later",
    },
  ],
  "16/2": [
    {
      context: "Would you like to come to my party?",
      question: "Invitation or information?",
      answer: "Invitation",
    },
    {
      context: "I’d like to, but I have to work.",
      question: "Accept or decline?",
      answer: "Decline",
    },
  ],
};

const words = (sentence: string) => sentence.split(" ");

const finalTasks: Record<string, string> = {
  "1/2": "Exchange phone numbers and email addresses, then say goodbye politely.",
  "2/1": "Ask a partner about three objects and identify each one as singular or plural.",
  "2/2": "Ask where three objects are and place them correctly in a simple room scene.",
  "3/1": "Interview a partner about their country, nationality, and language, then report one detail.",
  "3/2": "Identify two people in a picture and describe their appearance and personality.",
  "4/1": "Choose clothes for two situations and explain whose items they are.",
  "4/2": "Look at a weather scene and describe the weather and what two people are wearing.",
  "5/1": "Ask a partner what time it is in two cities and record the answers.",
  "5/2": "Ask what two people are doing now and report their activities.",
  "6/1": "Interview a partner about how they travel and report two regular transportation habits.",
  "6/2": "Ask a partner about their daily routine and record three times and activities.",
  "7/1": "Ask and answer questions about a home, then identify two rooms or features.",
  "7/2": "Describe a dream room using there is/there are and at least four items.",
  "8/1": "Ask a partner what they do and where they work, then introduce them.",
  "8/2": "Compare two jobs and state which one sounds more interesting and why.",
  "9/1": "Plan a simple shopping list and ask what food is available or needed.",
  "9/2": "Interview a partner about eating habits and report two frequency patterns.",
  "10/1": "Ask a partner about sports they watch or play and find one shared interest.",
  "10/2": "Find out which skills two partners have and identify one skill to practise.",
  "11/1": "Ask a partner about weekend plans and find one plan you could do together.",
  "11/2": "Plan a small celebration and agree on the event, people, and activity.",
  "12/1": "Ask about a person's symptoms and identify the main health problem.",
  "12/2": "Give three simple pieces of advice for a common health problem.",
  "13/1": "Ask where to buy two items and identify their locations in a town map.",
  "13/2": "Give directions from one place to another using at least three steps.",
  "14/1": "Tell a partner about two things you did last weekend.",
  "14/2": "Ask a partner about a past vacation and report where they went and what they did.",
  "15/1": "Ask a partner about family history and report two past facts.",
  "15/2": "Ask about a school memory and report who, where, and what happened.",
  "16/1": "Make a short phone call and leave a clear message for someone who is unavailable.",
  "16/2": "Invite a partner to an event, respond to the invitation, and agree on the details.",
};

const useItPrompts: Record<string, readonly string[]> = {
  "1/2": [
    "Greet your partner and say your name.",
    "Ask for a phone number.",
    "Listen and repeat the number to check it.",
    "Ask for an email address, then say goodbye.",
  ],
  "2/1": [
    "Point to one object and ask what it is.",
    "Answer with it’s and a singular noun.",
    "Point to two objects and ask what they are.",
    "Answer with they’re and a plural noun.",
  ],
  "2/2": [
    "Choose three objects near you.",
    "Ask where each object is.",
    "Answer with in, on, under, or next to.",
    "Change roles and choose three new objects.",
  ],
  "3/1": [
    "Ask your partner where they are from.",
    "Ask one yes/no question about their city or nationality.",
    "Write one detail about your partner.",
    "Change roles and report one detail to the class.",
  ],
  "3/2": [
    "Choose two people in the picture.",
    "Ask who each person is.",
    "Describe their appearance and personality.",
    "Change roles and describe two new people without the model.",
  ],
  "4/1": [
    "Choose two situations: work and the weekend.",
    "Pick clothes for each situation and ask whose they are.",
    "Say who owns each item.",
    "Change roles and choose two new items.",
  ],
  "4/2": [
    "Look at the weather scene and say what the weather is like.",
    "Describe what two people are wearing.",
    "Ask your partner one yes/no question about their clothes.",
    "Change roles and describe another scene without the model.",
  ],
  "5/1": [
    "Choose two cities with different times.",
    "Ask what time it is in each city.",
    "Write both times.",
    "Change roles, cover the answers, and ask again.",
  ],
  "5/2": [
    "Choose two people in the pictures.",
    "Ask what each person is doing now.",
    "Report both activities.",
    "Change roles and ask about two new people.",
  ],
  "6/1": [
    "Ask your partner how they travel to work or school.",
    "Ask about one more person in their family.",
    "Write two transport habits.",
    "Change roles and report one habit to the class.",
  ],
  "6/2": [
    "Ask what time your partner gets up, eats breakfast, and leaves home.",
    "Write the three times.",
    "Ask one more routine question.",
    "Change roles and compare your routines.",
  ],
  "7/1": [
    "Ask your partner if they live in a house or an apartment.",
    "Ask two questions about rooms and features.",
    "Write two things their home has.",
    "Change roles and describe the home without the model.",
  ],
  "7/2": [
    "Choose your dream room.",
    "Say four things that are in it.",
    "Say one thing that is not in it.",
    "Change roles and ask two questions about your partner’s room.",
  ],
  "8/1": [
    "Ask your partner what they do.",
    "Ask where they work.",
    "Write both answers.",
    "Change roles and introduce your partner to the class.",
  ],
  "8/2": [
    "Choose two jobs from the lesson.",
    "Describe each job with one adjective.",
    "Say which job sounds more interesting and why.",
    "Change roles and compare two new jobs.",
  ],
  "9/1": [
    "Write a shopping list with four foods.",
    "Ask your partner what is available.",
    "Say what you need and what you do not have.",
    "Change roles and complete the list.",
  ],
  "9/2": [
    "Ask your partner about breakfast, lunch, and dinner.",
    "Ask how often they cook and order food.",
    "Write two frequency patterns.",
    "Change roles and report one pattern to the class.",
  ],
  "10/1": [
    "Ask your partner what sports they play.",
    "Ask who they play with and how often.",
    "Ask about a sport they watch.",
    "Change roles and find one shared interest.",
  ],
  "10/2": [
    "Ask your partner about two skills.",
    "Ask one yes/no question with can.",
    "Write one skill your partner has.",
    "Change roles and find one skill to practise.",
  ],
  "11/1": [
    "Ask your partner about their weekend plans.",
    "Ask two yes/no questions with going to.",
    "Write one plan.",
    "Change roles and find one plan you can do together.",
  ],
  "11/2": [
    "Choose a celebration.",
    "Ask who is going to come.",
    "Ask where and when it is going to start.",
    "Change roles and agree on the details.",
  ],
  "12/1": [
    "Choose a health problem for your partner.",
    "Ask what the matter is.",
    "Ask two more questions about symptoms.",
    "Change roles and identify the main problem.",
  ],
  "12/2": [
    "Choose one health problem.",
    "Give three pieces of advice.",
    "Include one negative imperative.",
    "Change roles and respond to the advice.",
  ],
  "13/1": [
    "Choose two items to buy.",
    "Ask where you can buy each item.",
    "Say where each place is on the map.",
    "Change roles and choose two new items.",
  ],
  "13/2": [
    "Choose a start and a place on the map.",
    "Ask how to get there.",
    "Give directions in three steps.",
    "Change roles and choose a new place.",
  ],
  "14/1": [
    "Ask your partner about last weekend.",
    "Listen and write two activities.",
    "Ask one more question with did.",
    "Change roles and report one activity.",
  ],
  "14/2": [
    "Ask your partner about their last vacation.",
    "Ask where they went and where they stayed.",
    "Write two details.",
    "Change roles and report the vacation.",
  ],
  "15/1": [
    "Ask your partner where they were born.",
    "Ask two questions about their family in the past.",
    "Write two past facts.",
    "Change roles and report one fact to the class.",
  ],
  "15/2": [
    "Ask your partner where they grew up.",
    "Ask about their school and favorite subject.",
    "Write who, where, and what happened.",
    "Change roles and report the memory.",
  ],
  "16/1": [
    "Choose a person to call.",
    "Ask to speak to them politely.",
    "Leave a message with your name and number.",
    "Change roles and take the message.",
  ],
  "16/2": [
    "Choose an event and a day.",
    "Invite your partner.",
    "Accept or decline and give a reason.",
    "Change roles and agree on the details.",
  ],
};

const canDos: Record<string, readonly string[]> = {
  "1/1": [
    "Can you greet someone and say your name?",
    "Can you ask someone their name?",
    "Can you introduce a classmate to another person?",
  ],
  "1/2": [
    "Can you ask for someone’s phone number?",
    "Can you give your email address?",
    "Can you end a conversation politely?",
  ],
  "2/1": [
    "Can you ask what an object is?",
    "Can you say what one or more objects are?",
    "Can you say where an object is?",
  ],
  "2/2": [
    "Can you ask where an object is?",
    "Can you answer with in, on, under, and next to?",
    "Can you ask about more than one object?",
  ],
  "3/1": [
    "Can you ask where someone is from?",
    "Can you say your country and nationality?",
    "Can you check if someone is from a city?",
  ],
  "3/2": [
    "Can you ask who someone is?",
    "Can you describe someone’s appearance and personality?",
    "Can you ask and give someone’s age?",
  ],
  "4/1": [
    "Can you ask whose item it is?",
    "Can you say who owns an item?",
    "Can you choose clothes for two situations?",
  ],
  "4/2": [
    "Can you say what someone is wearing now?",
    "Can you ask yes/no questions about clothes?",
    "Can you describe the weather now?",
  ],
  "5/1": [
    "Can you ask what time it is?",
    "Can you tell digital time with o’clock, A.M., and P.M.?",
    "Can you compare times in two cities?",
  ],
  "5/2": [
    "Can you ask what someone is doing now?",
    "Can you say what one or more people are doing?",
    "Can you use the -ing form correctly?",
  ],
  "6/1": [
    "Can you say how you travel?",
    "Can you ask how someone travels?",
    "Can you describe a family member’s transport habit?",
  ],
  "6/2": [
    "Can you ask about a daily routine?",
    "Can you answer with a time and a day?",
    "Can you ask when someone does something?",
  ],
  "7/1": [
    "Can you ask yes/no questions about a home?",
    "Can you answer about rooms and features?",
    "Can you ask if someone has a balcony?",
  ],
  "7/2": [
    "Can you say what is in a room?",
    "Can you say what is not in a room?",
    "Can you describe a dream room with four items?",
  ],
  "8/1": [
    "Can you ask what someone does?",
    "Can you ask where someone works?",
    "Can you introduce a person’s job?",
  ],
  "8/2": [
    "Can you describe a job with an adjective?",
    "Can you say if a job is rewarding or tiring?",
    "Can you compare two jobs and say which sounds more interesting?",
  ],
  "9/1": [
    "Can you ask if there is some milk?",
    "Can you say what food you have or need?",
    "Can you use some, any, and a few?",
  ],
  "9/2": [
    "Can you say how often you do something?",
    "Can you ask about someone’s eating habits?",
    "Can you report two frequency patterns?",
  ],
  "10/1": [
    "Can you ask what sports someone plays?",
    "Can you ask who, where, and how often?",
    "Can you talk about a sport you watch?",
  ],
  "10/2": [
    "Can you say what you can and can’t do?",
    "Can you ask someone about a skill?",
    "Can you find a skill you share with a partner?",
  ],
  "11/1": [
    "Can you ask about weekend plans?",
    "Can you say what you are going to do?",
    "Can you find a plan you can do together?",
  ],
  "11/2": [
    "Can you ask who is going to come?",
    "Can you ask where and when a party is going to start?",
    "Can you plan a celebration with a partner?",
  ],
  "12/1": [
    "Can you ask what the matter is?",
    "Can you name two health problems?",
    "Can you say how you feel?",
  ],
  "12/2": [
    "Can you give affirmative advice?",
    "Can you give negative advice?",
    "Can you give three pieces of advice for one problem?",
  ],
  "13/1": [
    "Can you ask where to buy something?",
    "Can you say where a place is?",
    "Can you locate two places on a map?",
  ],
  "13/2": [
    "Can you ask for directions?",
    "Can you give directions in three steps?",
    "Can you ask if a place is far?",
  ],
  "14/1": [
    "Can you ask what someone did last weekend?",
    "Can you say two things you did?",
    "Can you give a negative past statement?",
  ],
  "14/2": [
    "Can you ask about a past vacation?",
    "Can you say where you went and where you stayed?",
    "Can you answer a past yes/no question?",
  ],
  "15/1": [
    "Can you ask where someone was born?",
    "Can you say two past facts about your family?",
    "Can you use was and were correctly?",
  ],
  "15/2": [
    "Can you ask about a school memory?",
    "Can you ask with did, was, and were?",
    "Can you report who, where, and what happened?",
  ],
  "16/1": [
    "Can you make a short phone call?",
    "Can you ask for someone politely?",
    "Can you leave a clear message?",
  ],
  "16/2": [
    "Can you invite someone to an event?",
    "Can you accept an invitation?",
    "Can you decline an invitation and give a reason?",
  ],
};

const ccqPairs: Record<string, readonly string[]> = {
  End: ["Start", "End"],
  Number: ["Name", "Number"],
  One: ["One", "More than one"],
  "More than one": ["One", "More than one"],
  "On top": ["On top", "Below"],
  Below: ["Above", "Below"],
  Brazil: ["Brazil", "Mexico"],
  Nationality: ["Country", "Nationality"],
  Appearance: ["Appearance", "Age"],
  Description: ["Name", "Description"],
  Age: ["Appearance", "Age"],
  "My jacket": ["My jacket", "Another person’s jacket"],
  "A woman’s scarf": ["A woman’s scarf", "A man’s scarf"],
  Eric: ["Eric", "Laura"],
  Now: ["Now", "Yesterday"],
  Evening: ["Morning", "Evening"],
  "Not working": ["Working", "Not working"],
  Bus: ["Bus", "Car"],
  Car: ["Bus", "Car"],
  Routine: ["One time", "Routine"],
  "All days": ["One day", "All days"],
  Apartment: ["House", "Apartment"],
  Two: ["One", "Two"],
  Job: ["Job", "Name"],
  Office: ["Office", "Home"],
  Positive: ["Positive", "Negative"],
  "Under pressure": ["Relaxed", "Under pressure"],
  "Most days": ["Most days", "Zero days"],
  "Zero days": ["Some days", "Zero days"],
  Play: ["Play", "Watch"],
  Watch: ["Play", "Watch"],
  Future: ["Past", "Now", "Future"],
  Plan: ["Plan", "Surprise"],
  "Friends and family": ["Friends and family", "Nobody"],
  Sick: ["Well", "Sick"],
  Head: ["Head", "Back"],
  Advice: ["Problem", "Advice"],
  "Stay home": ["Go", "Stay home"],
  "Electronics store": ["Electronics store", "Pharmacy"],
  Drugstore: ["Drugstore", "Bookstore"],
  Interesting: ["Boring", "Interesting"],
  High: ["Normal", "High"],
  Near: ["Near", "Far"],
  Forward: ["Forward", "Back"],
  Left: ["Left", "Right"],
  Past: ["Past", "Present"],
  Finished: ["Finished", "Not finished"],
  Small: ["Small", "Large"],
  Recife: ["Recife", "Rio"],
  Kind: ["Kind", "Unkind"],
  Child: ["Child", "Adult"],
  Later: ["Now", "Later"],
  Invitation: ["Invitation", "Information"],
  Decline: ["Accept", "Decline"],
};

const ccqOptions = (answer: string) => {
  const plainAnswer = answer.replace(/\.$/, "");
  if (plainAnswer === "Yes") return ["Yes", "No"];
  if (plainAnswer === "No") return ["Yes", "No"];
  if (plainAnswer === "We don't know") return ["Yes", "No", "We don't know"];
  const options = ccqPairs[plainAnswer];
  if (!options)
    throw new Error(`Missing planned CCQ options for: ${plainAnswer}`);
  return options;
};

const createLesson = ({
  unit,
  lesson,
  phrases,
}: LessonSeed): LessonContent => {
  const unitData = a1.units[unit - 1];
  const lessonData = unitData.lessons[lesson - 1];
  const lessonObjective = lessonData.description.replace(
    /^By the end of this lesson, students will be (?:better )?able to /,
    "",
  );
  const finalTask = finalTasks[`${unit}/${lesson}`] ?? `Complete a short exchange about ${lessonData.title.toLowerCase()} and communicate one clear result.`;
  const canDo = canDos[`${unit}/${lesson}`] ?? [
    "Can you use the target expressions from this lesson?",
    "Can you respond to your partner?",
    "Can you complete the task?",
  ];
  const steps: readonly LessonStepData[] = [
    {
      type: "get-ready",
      slug: "get-ready",
      label: "Get ready",
      slides: [
        {
          image: "",
          audio: false,
          quote: "",
        },
      ],
    },
    {
      type: "listen",
      slug: "listen",
      label: "Listen",
      instruction: `Listen to a short conversation about ${lessonData.title.toLowerCase()}.`,
      audio: "",
      dialogue: phrases.map(
        (line, index) => [index % 2 === 0 ? "A" : "B", [line]] as const,
      ),
      questionInstruction: "Choose the correct answer.",
      question: `The speakers are talking about ${lessonData.title.toLowerCase()}.`,
      options: ["True", "False"],
      answer: "True",
      followUpInstruction: "Answer the open questions.",
      followUp: [
        { question: `Which expression from the audio helps you start the ${lessonData.title.toLowerCase()} task?`, answer: phrases[0] },
        { question: `Which response gives useful information for ${lessonData.title.toLowerCase()}?`, answer: phrases[1] },
        { question: `Which second expression can you reuse in the ${lessonData.title.toLowerCase()} task?`, answer: phrases[2] },
        { question: `Which final response completes the exchange about ${lessonData.title.toLowerCase()}?`, answer: phrases[3] },
      ],
    },
    {
      type: "language-focus",
      slug: "language-focus",
      label: "Language focus",
      instruction: lessonObjective,
      items: phrases.map(
        (phrase) =>
          [
            phrase,
            `Use this expression to communicate about ${lessonData.title.toLowerCase()}.`,
            "Stress the key content word and say the phrase in one clear chunk.",
            "Notice the word order and replace the changing detail in the model.",
            undefined,
            undefined,
          ] as const,
      ),
    },
    {
      type: "concept-check",
      slug: "check-meaning",
      label: "Check meaning",
      instruction: "Check the meaning. Choose the answer that matches the situation, not only the words.",
      questions: (ccqs[`${unit}/${lesson}`] ?? []).map(
        ({ context, question, answer }) => ({
          context,
          question,
          options: ccqOptions(answer),
          answer: answer.replace(/\.$/, ""),
        }),
      ),
    },
    {
      type: "try-it",
      slug: "try-it",
      label: "Try it",
      instruction: "Put the words in order and say the sentence aloud.",
      items: phrases.map((phrase) => {
        const answer = words(phrase);
        return { words: [...answer].reverse(), answer };
      }),
    },
    {
      type: "use-it",
      slug: "use-it",
      label: "Use it",
      instruction: finalTask,
      prompts: useItPrompts[`${unit}/${lesson}`] ?? [
        "Read the model once and identify the information you need to exchange.",
        `Complete this task: ${finalTask}`,
        "Change roles and check that your partner understood the result.",
        "Repeat without the model and improve one unclear expression.",
      ],
      model: phrases.map(
        (line, index) => [index % 2 === 0 ? "A" : "B", line] as const,
      ),
    },
    {
      type: "can-you",
      slug: "can-you",
      label: "Your progress",
      instruction:
        "Do the final task again without the model. Check what you can do now.",
      checks: [...canDo],
    },
  ];

  return {
    level: "a1",
    unit: { number: unitData.number, title: unitData.title },
    lesson: { number: lesson, title: lessonData.title },
    finalTask,
    successCriteria: [...canDo],
    celtaPlan: {
      objective: finalTask,
      evidence: `The learner completes the task and shows: ${canDo[0]}`,
      stages: [
        { name: "Context", interaction: "pairs", purpose: "Activate the situation and essential vocabulary." },
        { name: "Input", interaction: "individual, then pairs", purpose: "Listen for gist and useful details." },
        { name: "Language focus", interaction: "teacher-class, then individual", purpose: "Notice meaning, form, and pronunciation." },
        { name: "Controlled practice", interaction: "individual", purpose: "Build accurate target-language sentences." },
        { name: "Communicative task", interaction: "pairs", purpose: "Complete the final task with a real information gap." },
        { name: "Feedback and retry", interaction: "teacher-class, then pairs", purpose: "Address one priority issue and repeat the task." },
      ],
      feedbackFocus: "Prioritize intelligibility and the language needed to complete the task.",
    },
    steps,
  };
};

export const a1SkeletonLessons = Object.fromEntries(
  seeds.map((seed) => [`${seed.unit}/${seed.lesson}`, createLesson(seed)]),
) as Record<string, LessonContent>;
