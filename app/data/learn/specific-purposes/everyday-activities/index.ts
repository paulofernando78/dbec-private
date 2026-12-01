export type EverydayUnit = {
  number: number;
  title: string;
  group?: string;
  href?: string;
};

export type EverydaySection = {
  number: number;
  title: string;
  units: EverydayUnit[];
};

export const everydaySections: EverydaySection[] = [
  {
    number: 1,
    title: "Starting the Day",
    units: [
      { number: 1, title: "First Thing in the Morning", href: "/everyday-activities/first-thing-in-the-morning" },
      { number: 2, title: "Taking a Shower", href: "/everyday-activities/taking-a-shower" },
      { number: 3, title: "Brushing Your Teeth / Flossing", href: "/everyday-activities/brushing-your-teeth-flossing" },
      { number: 4, title: "Getting Dressed—A Man", href: "/everyday-activities/getting-dressed-a-man" },
      { number: 5, title: "Getting Dressed—A Woman", href: "/everyday-activities/getting-dressed-a-woman" },
      { number: 6, title: "Making a Bed" },
      { number: 7, title: "Making Coffee / Making Tea", group: "Making Breakfast 1" },
      { number: 8, title: "Preparing Cold Cereal / Making Toast", group: "Making Breakfast 2" },
      { number: 9, title: "Frying an Egg", group: "Making Breakfast 3" },
      { number: 10, title: "Eating Breakfast" },
      { number: 11, title: "Leaving the House" },
    ],
  },
  {
    number: 2,
    title: "Getting Around",
    units: [
      { number: 12, title: "Taking a Bus" },
      { number: 13, title: "Starting Out", group: "Driving a Car 1" },
      { number: 14, title: "Operating a Car", group: "Driving a Car 2" },
      { number: 15, title: "Driving Along", group: "Driving a Car 3" },
      { number: 16, title: "Taking a Train" },
      { number: 17, title: "Taking a Taxi" },
      { number: 18, title: "Walking Somewhere" },
      { number: 19, title: "Riding a Bicycle" },
    ],
  },
  {
    number: 3,
    title: "At Home in the Evening",
    units: [
      { number: 20, title: "Returning Home" },
      { number: 21, title: "Making a Salad", group: "Making Dinner 1" },
      { number: 22, title: "Preparing Vegetables", group: "Making Dinner 2" },
      { number: 23, title: "Making Spaghetti", group: "Making Dinner 3" },
      { number: 24, title: "Cooking Rice", group: "Making Dinner 4" },
      { number: 25, title: "Eating Dinner" },
      { number: 26, title: "Clearing the Table" },
      { number: 27, title: "Doing Dishes" },
      { number: 28, title: "Using the Internet", group: "Relaxing at Home 1" },
      { number: 29, title: "Using a Portable Media Player", group: "Relaxing at Home 2" },
      { number: 30, title: "Reading", group: "Relaxing at Home 3" },
      { number: 31, title: "Watching Television", group: "Relaxing at Home 4" },
      { number: 32, title: "Watching a DVD", group: "Relaxing at Home 5" },
      { number: 33, title: "Going to Bed" },
    ],
  },
  {
    number: 4,
    title: "Managing a Household",
    units: [
      { number: 34, title: "Doing Laundry" },
      { number: 35, title: "Cleaning the House" },
      { number: 36, title: "Taking Care of a Cat", group: "Taking Care of Pets 1" },
      { number: 37, title: "Taking Care of a Dog", group: "Taking Care of Pets 2" },
      { number: 38, title: "Cleaning a Car" },
      { number: 39, title: "Taking a Car to a Garage for Repairs" },
      { number: 40, title: "Shopping for Groceries" },
      { number: 41, title: "Paying for Things" },
      { number: 42, title: "Going to a Bank" },
      { number: 43, title: "Using an ATM" },
    ],
  },
  {
    number: 5,
    title: "Keeping in Touch",
    units: [
      { number: 44, title: "Getting and Sending Email" },
      { number: 45, title: "Using a Cell Phone / Texting", group: "Using the Telephone 1" },
      { number: 46, title: "Making a Phone Call", group: "Using the Telephone 2" },
      { number: 47, title: "Answering a Telephone", group: "Using the Telephone 3" },
      { number: 48, title: "Leaving a Message", group: "Using the Telephone 4" },
      { number: 49, title: "Taking a Message", group: "Using the Telephone 5" },
      { number: 50, title: "Using an Answering Machine", group: "Using the Telephone 6" },
      { number: 51, title: "Writing a Personal Letter" },
      { number: 52, title: "Mailing a Letter" },
    ],
  },
  {
    number: 6,
    title: "Having Fun with Friends",
    units: [
      { number: 53, title: "Going to a Birthday Party" },
      { number: 54, title: "Going to a Dinner Party" },
      { number: 55, title: "Going to a Movie" },
      { number: 56, title: "Eating at a Fast Food Restaurant" },
      { number: 57, title: "Having Coffee at a Coffee Shop" },
    ],
  },
];
