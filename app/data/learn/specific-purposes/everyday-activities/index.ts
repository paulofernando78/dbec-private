export type EverydayUnit = {
  number: number;
  title: string;
  group?: string;
  /** Subsecção desta unidade dentro da secção (ex.: “Waking Up”). */
  subsection?: string;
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
      {
        number: 1,
        title: "First Thing in the Morning",
        subsection: "Waking Up",
        href: "/everyday-activities/first-thing-in-the-morning",
      },
      { number: 2, title: "Making a Bed", subsection: "Waking Up" },
      {
        number: 3,
        title: "Taking a Shower / Shaving",
        subsection: "Getting Ready",
        href: "/everyday-activities/taking-a-shower",
      },
      {
        number: 4,
        title: "Brushing Your Teeth / Flossing",
        subsection: "Getting Ready",
        href: "/everyday-activities/brushing-your-teeth-flossing",
      },
      {
        number: 5,
        title: "Getting Dressed",
        subsection: "Getting Ready",
        href: "/everyday-activities/getting-dressed",
      },
      {
        number: 6,
        title: "Making Coffee / Making Tea",
        group: "Making Breakfast 1",
        subsection: "Breakfast",
      },
      {
        number: 7,
        title: "Preparing Cold Cereal / Making Toast",
        group: "Making Breakfast 2",
        subsection: "Breakfast",
      },
      {
        number: 8,
        title: "Frying an Egg",
        group: "Making Breakfast 3",
        subsection: "Breakfast",
      },
      { number: 9, title: "Eating Breakfast", subsection: "Breakfast" },
      { number: 10, title: "Leaving the House", subsection: "Heading Out" },
    ],
  },
  {
    number: 2,
    title: "Getting Around",
    units: [
      { number: 11, title: "Starting Out", subsection: "Driving a Car" },
      { number: 12, title: "Operating a Car", subsection: "Driving a Car" },
      { number: 13, title: "Driving Along", subsection: "Driving a Car" },
      { number: 14, title: "Getting Gas", subsection: "Driving a Car" },
      {
        number: 15,
        title: "Taking a Bus",
        subsection: "Public Transportation",
      },
      {
        number: 16,
        title: "Taking a Train",
        subsection: "Public Transportation",
      },
      {
        number: 17,
        title: "Taking a Taxi",
        subsection: "Public Transportation",
      },
      {
        number: 18,
        title: "Asking for Directions",
        subsection: "Walking and Cycling",
      },
      {
        number: 19,
        title: "Walking Somewhere",
        subsection: "Walking and Cycling",
      },
      {
        number: 20,
        title: "Riding a Bicycle",
        subsection: "Walking and Cycling",
      },
      { number: 21, title: "In the Library" },
      { number: 22, title: "At an Internet Café" },
      {
        number: 23,
        title: "Locations",
        href: "/everyday-activities/locations",
      },
    ],
  },
  {
    number: 3,
    title: "At Home in the Evening",
    units: [
      { number: 24, title: "Returning Home" },
      { number: 25, title: "Making a Salad", subsection: "In the Kitchen" },
      {
        number: 26,
        title: "Preparing Vegetables",
        subsection: "In the Kitchen",
      },
      { number: 27, title: "Making Spaghetti", subsection: "In the Kitchen" },
      { number: 28, title: "Cooking Rice", subsection: "In the Kitchen" },
      {
        number: 29,
        title: "Eating Dinner",
        subsection: "Dinner and Clean-up",
      },
      {
        number: 30,
        title: "Clearing the Table",
        subsection: "Dinner and Clean-up",
      },
      {
        number: 31,
        title: "Doing Dishes",
        subsection: "Dinner and Clean-up",
      },
      {
        number: 32,
        title: "Using the Internet",
        subsection: "Relaxing at Home",
      },
      {
        number: 33,
        title: "Listening to Music",
        subsection: "Relaxing at Home",
      },
      { number: 34, title: "Reading", subsection: "Relaxing at Home" },
      {
        number: 35,
        title: "Watching Television",
        subsection: "Relaxing at Home",
      },
      { number: 36, title: "Streaming a Show", subsection: "Relaxing at Home" },
      { number: 37, title: "Going to Bed", subsection: "Going to Bed" },
      { number: 38, title: "A Cooking Lesson" },
    ],
  },
  {
    number: 4,
    title: "Managing a Household",
    units: [
      { number: 39, title: "Doing Laundry", subsection: "Around the House" },
      {
        number: 40,
        title: "Cleaning the House",
        subsection: "Around the House",
      },
      { number: 41, title: "Taking Care of a Cat", subsection: "Pets" },
      { number: 42, title: "Taking Care of a Dog", subsection: "Pets" },
      { number: 43, title: "Washing the Car", subsection: "The Car" },
      {
        number: 44,
        title: "Taking the Car to the Garage",
        subsection: "The Car",
      },
      {
        number: 45,
        title: "Shopping for Groceries",
        subsection: "At the Supermarket",
      },
      {
        number: 46,
        title: "Arriving at the Supermarket",
        subsection: "At the Supermarket",
      },
      {
        number: 47,
        title: "Shopping in the Aisles",
        subsection: "At the Supermarket",
      },
      {
        number: 48,
        title: "In the Baked Goods Section",
        subsection: "At the Supermarket",
      },
      {
        number: 49,
        title: "At the Deli Counter",
        subsection: "At the Supermarket",
      },
      {
        number: 50,
        title: "In the Produce Section",
        subsection: "At the Supermarket",
      },
      {
        number: 51,
        title: "Paying for the Groceries",
        subsection: "At the Supermarket",
      },
      {
        number: 52,
        title: "Paying with a Card",
        subsection: "Money and Errands",
      },
      { number: 53, title: "In the Bank", subsection: "Money and Errands" },
      { number: 54, title: "Using an ATM", subsection: "Money and Errands" },
      {
        number: 55,
        title: "At the Post Office",
        subsection: "Money and Errands",
      },
      {
        number: 56,
        title: "At the Dry Cleaner",
        subsection: "Money and Errands",
      },
      {
        number: 57,
        title: "Getting a Haircut",
        subsection: "Money and Errands",
      },
      { number: 58, title: "Picking Up a Package", subsection: "Parcels" },
      { number: 59, title: "Returning an Online Order", subsection: "Parcels" },
    ],
  },
  {
    number: 5,
    title: "Keeping in Touch",
    units: [
      { number: 60, title: "Getting and Sending Email" },
      {
        number: 61,
        title: "Using a Cell Phone / Texting",
        group: "Using the Telephone 1",
      },
      {
        number: 62,
        title: "Making a Phone Call",
        group: "Using the Telephone 2",
      },
      {
        number: 63,
        title: "Answering a Telephone",
        group: "Using the Telephone 3",
      },
      {
        number: 64,
        title: "Leaving a Message",
        group: "Using the Telephone 4",
      },
      { number: 65, title: "Taking a Message", group: "Using the Telephone 5" },
      {
        number: 66,
        title: "Using an Answering Machine",
        group: "Using the Telephone 6",
      },
      { number: 67, title: "Writing a Personal Letter" },
      { number: 68, title: "Mailing a Letter" },
    ],
  },
  {
    number: 6,
    title: "Having Fun with Friends",
    units: [
      { number: 69, title: "Going to a Birthday Party" },
      { number: 70, title: "Going to a Dinner Party" },
      { number: 71, title: "Going to a Movie" },
      { number: 72, title: "Eating at a Fast Food Restaurant" },
      { number: 73, title: "Having Coffee at a Coffee Shop" },
      { number: 74, title: "Ordering Pizza" },
      { number: 75, title: "Helping a Neighbor" },
      { number: 76, title: "At the Museum" },
      { number: 77, title: "The Date" },
      { number: 78, title: "A Movie Discussion" },
    ],
  },
  {
    number: 7,
    title: "Meeting People",
    units: [
      { number: 79, title: "Introductions" },
      { number: 80, title: "The Visit" },
      { number: 81, title: "Occupations" },
      { number: 82, title: "School" },
      { number: 83, title: "Family" },
      { number: 84, title: "Saying Goodbye" },
    ],
  },
  {
    number: 8,
    title: "Shopping",
    units: [
      { number: 85, title: "Women’s Clothing" },
      { number: 86, title: "Sizes and Trying Things On" },
      { number: 87, title: "Men’s Clothing" },
      { number: 88, title: "Paying at the Counter" },
      { number: 89, title: "Electronics" },
      { number: 90, title: "Returning an Item" },
    ],
  },
  {
    number: 9,
    title: "At a Restaurant",
    units: [
      { number: 91, title: "Arriving at the Restaurant" },
      { number: 92, title: "Ordering Drinks and an Appetizer" },
      { number: 93, title: "The Waiter Returns" },
      { number: 94, title: "The Food Arrives" },
      { number: 95, title: "A Lovely Meal" },
      { number: 96, title: "Paying the Bill" },
    ],
  },
  {
    number: 10,
    title: "At the Airport",
    units: [
      { number: 97, title: "Check-in" },
      { number: 98, title: "Security" },
      { number: 99, title: "Boarding" },
      { number: 100, title: "The Flight" },
      { number: 101, title: "Immigration (Arrival)" },
      { number: 102, title: "Lost Luggage" },
    ],
  },
  {
    number: 11,
    title: "Travel",
    units: [
      { number: 103, title: "Car Rental" },
      { number: 104, title: "Hotel Check-In" },
      { number: 105, title: "A Telephone Call (from the Hotel)" },
      { number: 106, title: "The Hotel Concierge" },
      { number: 107, title: "Sightseeing" },
      { number: 108, title: "Hotel Check-out" },
      { number: 109, title: "Lost and Found" },
      { number: 110, title: "Vacation Pictures" },
    ],
  },
  {
    number: 12,
    title: "Health",
    units: [
      { number: 111, title: "Exercise" },
      { number: 112, title: "An Accident" },
      { number: 113, title: "Making a Doctor’s Appointment" },
      { number: 114, title: "In the Doctor’s Office" },
      { number: 115, title: "The Examination" },
      { number: 116, title: "At the Pharmacy" },
    ],
  },
  {
    number: 13,
    title: "Special Occasions",
    units: [
      { number: 117, title: "Planning a Party" },
      { number: 118, title: "An Invitation" },
      { number: 119, title: "Other Plans" },
      { number: 120, title: "Party Preparation" },
      { number: 121, title: "Wrapping a Gift" },
      { number: 122, title: "At the Party" },
    ],
  },
];
