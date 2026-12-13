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
      {
        number: 2,
        title: "Making a Bed",
        subsection: "Waking Up",
        href: "/everyday-activities/making-the-bed",
      },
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
    title: "At Work",
    units: [
      {
        number: 11,
        title: "Arriving at the Office",
        subsection: "Arriving at Work",
      },
      {
        number: 12,
        title: "Going through Security",
        subsection: "Arriving at Work",
      },
      {
        number: 13,
        title: "Reporting for Work",
        subsection: "Arriving at Work",
      },
      {
        number: 14,
        title: "Getting Settled at the Office",
        subsection: "Arriving at Work",
      },
      {
        number: 15,
        title: "Planning Your Day / Scheduling",
        subsection: "Planning the Day",
      },
      {
        number: 16,
        title: "Checking Voicemail and Email",
        subsection: "Planning the Day",
      },
      { number: 17, title: "Taking a Coffee Break", subsection: "Breaks" },
      {
        number: 18,
        title: "Eating Lunch in a Cafeteria",
        subsection: "Breaks",
      },
      { number: 19, title: "Eating a Bag Lunch", subsection: "Breaks" },
      { number: 20, title: "Taking a Walk at Lunch", subsection: "Breaks" },
      { number: 21, title: "Ending the Workday", subsection: "End of the Day" },
    ],
  },
  {
    number: 3,
    title: "Getting Around",
    units: [
      { number: 22, title: "Starting Out", subsection: "Driving a Car" },
      { number: 23, title: "Operating a Car", subsection: "Driving a Car" },
      { number: 24, title: "Driving Along", subsection: "Driving a Car" },
      { number: 25, title: "Getting Gas", subsection: "Driving a Car" },
      {
        number: 26,
        title: "Taking a Bus",
        subsection: "Public Transportation",
      },
      {
        number: 27,
        title: "Taking a Train",
        subsection: "Public Transportation",
      },
      {
        number: 28,
        title: "Taking a Taxi",
        subsection: "Public Transportation",
      },
      {
        number: 29,
        title: "Asking for Directions",
        subsection: "Walking and Cycling",
      },
      {
        number: 30,
        title: "Walking Somewhere",
        subsection: "Walking and Cycling",
      },
      {
        number: 31,
        title: "Riding a Bicycle",
        subsection: "Walking and Cycling",
      },
      { number: 32, title: "In the Library" },
      { number: 33, title: "At an Internet Café" },
      {
        number: 34,
        title: "Locations",
        href: "/everyday-activities/locations",
      },
    ],
  },
  {
    number: 4,
    title: "At Home in the Evening",
    units: [
      { number: 35, title: "Returning Home" },
      { number: 36, title: "Making a Salad", subsection: "In the Kitchen" },
      {
        number: 37,
        title: "Preparing Vegetables",
        subsection: "In the Kitchen",
      },
      { number: 38, title: "Making Spaghetti", subsection: "In the Kitchen" },
      { number: 39, title: "Cooking Rice", subsection: "In the Kitchen" },
      { number: 40, title: "Eating Dinner", subsection: "Dinner and Clean-up" },
      {
        number: 41,
        title: "Clearing the Table",
        subsection: "Dinner and Clean-up",
      },
      { number: 42, title: "Doing Dishes", subsection: "Dinner and Clean-up" },
      {
        number: 43,
        title: "Using the Internet",
        subsection: "Relaxing at Home",
      },
      {
        number: 44,
        title: "Listening to Music",
        subsection: "Relaxing at Home",
      },
      { number: 45, title: "Reading", subsection: "Relaxing at Home" },
      {
        number: 46,
        title: "Watching Television",
        subsection: "Relaxing at Home",
      },
      { number: 47, title: "Streaming a Show", subsection: "Relaxing at Home" },
      { number: 48, title: "Going to Bed", subsection: "Going to Bed" },
      { number: 49, title: "A Cooking Lesson" },
    ],
  },
  {
    number: 5,
    title: "Managing a Household",
    units: [
      { number: 50, title: "Doing Laundry", subsection: "Around the House" },
      {
        number: 51,
        title: "Cleaning the House",
        subsection: "Around the House",
      },
      { number: 52, title: "Taking Care of a Cat", subsection: "Pets" },
      { number: 53, title: "Taking Care of a Dog", subsection: "Pets" },
      { number: 54, title: "Washing the Car", subsection: "The Car" },
      {
        number: 55,
        title: "Taking the Car to the Garage",
        subsection: "The Car",
      },
      {
        number: 56,
        title: "Shopping for Groceries",
        subsection: "At the Supermarket",
      },
      {
        number: 57,
        title: "Arriving at the Supermarket",
        subsection: "At the Supermarket",
      },
      {
        number: 58,
        title: "In the Produce Section",
        subsection: "At the Supermarket",
      },
      {
        number: 59,
        title: "In the Baked Goods Section",
        subsection: "At the Supermarket",
      },
      {
        number: 60,
        title: "At the Deli Counter",
        subsection: "At the Supermarket",
      },
      {
        number: 61,
        title: "Shopping in the Aisles",
        subsection: "At the Supermarket",
      },
      {
        number: 62,
        title: "Paying for the Groceries",
        subsection: "At the Supermarket",
      },
      {
        number: 63,
        title: "Paying with a Card",
        subsection: "Money and Errands",
      },
      { number: 64, title: "In the Bank", subsection: "Money and Errands" },
      { number: 65, title: "Using an ATM", subsection: "Money and Errands" },
      {
        number: 66,
        title: "At the Post Office",
        subsection: "Money and Errands",
      },
      {
        number: 67,
        title: "At the Dry Cleaner",
        subsection: "Money and Errands",
      },
      {
        number: 68,
        title: "Getting a Haircut",
        subsection: "Money and Errands",
      },
      { number: 69, title: "Picking Up a Package", subsection: "Parcels" },
      { number: 70, title: "Returning an Online Order", subsection: "Parcels" },
    ],
  },
  {
    number: 6,
    title: "Keeping in Touch",
    units: [
      { number: 71, title: "Getting and Sending Email" },
      {
        number: 72,
        title: "Using a Cell Phone / Texting",
        group: "Using the Telephone 1",
      },
      {
        number: 73,
        title: "Making a Phone Call",
        group: "Using the Telephone 2",
      },
      {
        number: 74,
        title: "Answering a Telephone",
        group: "Using the Telephone 3",
      },
      {
        number: 75,
        title: "Leaving a Message",
        group: "Using the Telephone 4",
      },
      { number: 76, title: "Taking a Message", group: "Using the Telephone 5" },
      {
        number: 77,
        title: "Using an Answering Machine",
        group: "Using the Telephone 6",
      },
      { number: 78, title: "Writing a Personal Letter" },
      { number: 79, title: "Mailing a Letter" },
    ],
  },
  {
    number: 7,
    title: "Having Fun with Friends",
    units: [
      { number: 80, title: "Going to a Birthday Party" },
      { number: 81, title: "Going to a Dinner Party" },
      { number: 82, title: "Going to a Movie" },
      { number: 83, title: "Eating at a Fast Food Restaurant" },
      { number: 84, title: "Having Coffee at a Coffee Shop" },
      { number: 85, title: "Ordering Pizza" },
      { number: 86, title: "Helping a Neighbor" },
      { number: 87, title: "At the Museum" },
      { number: 88, title: "The Date" },
      { number: 89, title: "A Movie Discussion" },
    ],
  },
  {
    number: 8,
    title: "Meeting People",
    units: [
      { number: 90, title: "Introductions" },
      { number: 91, title: "The Visit" },
      { number: 92, title: "Occupations" },
      { number: 93, title: "School" },
      { number: 94, title: "Family" },
      { number: 95, title: "Saying Goodbye" },
    ],
  },
  {
    number: 9,
    title: "Shopping",
    units: [
      { number: 96, title: "Women’s Clothing" },
      { number: 97, title: "Sizes and Trying Things On" },
      { number: 98, title: "Men’s Clothing" },
      { number: 99, title: "Paying at the Counter" },
      { number: 100, title: "Electronics" },
      { number: 101, title: "Returning an Item" },
    ],
  },
  {
    number: 10,
    title: "At a Restaurant",
    units: [
      { number: 102, title: "Arriving at the Restaurant" },
      { number: 103, title: "Ordering Drinks and an Appetizer" },
      { number: 104, title: "The Waiter Returns" },
      { number: 105, title: "The Food Arrives" },
      { number: 106, title: "A Lovely Meal" },
      { number: 107, title: "Paying the Bill" },
    ],
  },
  {
    number: 11,
    title: "At the Airport",
    units: [
      { number: 108, title: "Check-in" },
      { number: 109, title: "Security" },
      { number: 110, title: "Boarding" },
      { number: 111, title: "The Flight" },
      { number: 112, title: "Immigration (Arrival)" },
      { number: 113, title: "Lost Luggage" },
    ],
  },
  {
    number: 12,
    title: "Travel",
    units: [
      { number: 114, title: "Car Rental" },
      { number: 115, title: "Hotel Check-In" },
      { number: 116, title: "A Telephone Call (from the Hotel)" },
      { number: 117, title: "The Hotel Concierge" },
      { number: 118, title: "Sightseeing" },
      { number: 119, title: "Hotel Check-out" },
      { number: 120, title: "Lost and Found" },
      { number: 121, title: "Vacation Pictures" },
    ],
  },
  {
    number: 13,
    title: "Health",
    units: [
      { number: 122, title: "Exercise" },
      { number: 123, title: "An Accident" },
      { number: 124, title: "Making a Doctor’s Appointment" },
      { number: 125, title: "In the Doctor’s Office" },
      { number: 126, title: "The Examination" },
      { number: 127, title: "At the Pharmacy" },
    ],
  },
  {
    number: 14,
    title: "Special Occasions",
    units: [
      { number: 128, title: "Planning a Party" },
      { number: 129, title: "An Invitation" },
      { number: 130, title: "Other Plans" },
      { number: 131, title: "Party Preparation" },
      { number: 132, title: "Wrapping a Gift" },
      { number: 133, title: "At the Party" },
    ],
  },
];
