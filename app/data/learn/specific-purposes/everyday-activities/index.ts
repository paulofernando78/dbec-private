export type EverydayLesson = {
  title: string;
  /** Grupo mostrado abaixo do título (ex.: “Making Breakfast 1”). */
  group?: string;
  href?: string;
};

export type EverydaySubunit = {
  /** Título do sub-unit; ausente quando as lessons ficam diretamente no unit. */
  title?: string;
  lessons: EverydayLesson[];
};

export type EverydayUnit = {
  title: string;
  subunits: EverydaySubunit[];
};

export const everydayUnits: EverydayUnit[] = [
  {
    title: "Starting the Day",
    subunits: [
      {
        title: "Getting Up",
        lessons: [
          { title: "Waking Up", href: "/everyday-activities/waking-up" },
          { title: "Making a Bed", href: "/everyday-activities/making-the-bed" },
        ],
      },
      {
        title: "Getting Ready",
        lessons: [
          { title: "Taking a Shower / Shaving", href: "/everyday-activities/taking-a-shower" },
          { title: "Brushing Your Teeth / Flossing", href: "/everyday-activities/brushing-your-teeth-flossing" },
          { title: "Getting Dressed", href: "/everyday-activities/getting-dressed" },
          { title: "Dressing for Hot & Cold Weather", href: "/everyday-activities/dressing-for-weather" },
        ],
      },
      {
        title: "Breakfast",
        lessons: [
          { title: "Making Coffee / Making Tea", group: "Making Breakfast 1" },
          { title: "Preparing Cold Cereal / Making Toast", group: "Making Breakfast 2" },
          { title: "Frying an Egg", group: "Making Breakfast 3" },
          { title: "Eating Breakfast" },
        ],
      },
      {
        title: "Heading Out",
        lessons: [
          { title: "Leaving the House" },
        ],
      },
    ],
  },
  {
    title: "At Work",
    subunits: [
      {
        title: "Arriving at Work",
        lessons: [
          { title: "Arriving at the Office" },
          { title: "Going through Security" },
          { title: "Reporting for Work" },
          { title: "Getting Settled at the Office" },
        ],
      },
      {
        title: "Planning the Day",
        lessons: [
          { title: "Planning Your Day / Scheduling" },
          { title: "Checking Voicemail and Email" },
        ],
      },
      {
        title: "Breaks",
        lessons: [
          { title: "Taking a Coffee Break" },
          { title: "Eating Lunch in a Cafeteria" },
          { title: "Eating a Bag Lunch" },
          { title: "Taking a Walk at Lunch" },
        ],
      },
      {
        title: "End of the Day",
        lessons: [
          { title: "Ending the Workday" },
        ],
      },
    ],
  },
  {
    title: "Meeting People",
    subunits: [
      {
        lessons: [
          { title: "Introductions" },
          { title: "The Visit" },
          { title: "Occupations" },
          { title: "School" },
          { title: "Family" },
          { title: "Saying Goodbye" },
        ],
      },
    ],
  },
  {
    title: "Getting Around",
    subunits: [
      {
        title: "Driving a Car",
        lessons: [
          { title: "Starting Out" },
          { title: "Operating a Car" },
          { title: "Driving Along" },
          { title: "Getting Gas" },
        ],
      },
      {
        title: "Public Transportation",
        lessons: [
          { title: "Taking a Bus" },
          { title: "Taking a Train" },
          { title: "Taking a Taxi" },
        ],
      },
      {
        title: "Walking and Cycling",
        lessons: [
          { title: "Asking for Directions" },
          { title: "Walking Somewhere" },
          { title: "Riding a Bicycle" },
        ],
      },
      {
        lessons: [
          { title: "In the Library" },
          { title: "At an Internet Café" },
          { title: "Locations", href: "/everyday-activities/locations" },
        ],
      },
    ],
  },
  {
    title: "Keeping in Touch",
    subunits: [
      {
        lessons: [
          { title: "Getting and Sending Email" },
          { title: "Using a Cell Phone / Texting", group: "Using the Telephone 1" },
          { title: "Making a Phone Call", group: "Using the Telephone 2" },
          { title: "Answering a Telephone", group: "Using the Telephone 3" },
          { title: "Leaving a Message", group: "Using the Telephone 4" },
          { title: "Taking a Message", group: "Using the Telephone 5" },
          { title: "Using an Answering Machine", group: "Using the Telephone 6" },
          { title: "Writing a Personal Letter" },
          { title: "Mailing a Letter" },
        ],
      },
    ],
  },
  {
    title: "At Home in the Evening",
    subunits: [
      {
        lessons: [
          { title: "Returning Home" },
        ],
      },
      {
        title: "In the Kitchen",
        lessons: [
          { title: "Making a Salad" },
          { title: "Preparing Vegetables" },
          { title: "Making Spaghetti" },
          { title: "Cooking Rice" },
        ],
      },
      {
        title: "Dinner and Clean-up",
        lessons: [
          { title: "Eating Dinner" },
          { title: "Clearing the Table" },
          { title: "Doing Dishes" },
        ],
      },
      {
        title: "Relaxing at Home",
        lessons: [
          { title: "Using the Internet" },
          { title: "Listening to Music" },
          { title: "Reading" },
          { title: "Watching Television" },
          { title: "Streaming a Show" },
        ],
      },
      {
        title: "Going to Bed",
        lessons: [
          { title: "Going to Bed" },
        ],
      },
      {
        lessons: [
          { title: "A Cooking Lesson" },
        ],
      },
    ],
  },
  {
    title: "Managing a Household",
    subunits: [
      {
        title: "Around the House",
        lessons: [
          { title: "Doing Laundry" },
          { title: "Cleaning the House" },
        ],
      },
      {
        title: "Pets",
        lessons: [
          { title: "Taking Care of a Cat" },
          { title: "Taking Care of a Dog" },
        ],
      },
      {
        title: "The Car",
        lessons: [
          { title: "Washing the Car" },
          { title: "Taking the Car to the Garage" },
        ],
      },
      {
        title: "At the Supermarket",
        lessons: [
          { title: "Shopping for Groceries" },
          { title: "Arriving at the Supermarket" },
          { title: "In the Produce Section" },
          { title: "In the Baked Goods Section" },
          { title: "At the Deli Counter" },
          { title: "Shopping in the Aisles" },
          { title: "Paying for the Groceries" },
        ],
      },
      {
        title: "Money and Errands",
        lessons: [
          { title: "Paying with a Card" },
          { title: "In the Bank" },
          { title: "Using an ATM" },
          { title: "At the Post Office" },
          { title: "At the Dry Cleaner" },
          { title: "Getting a Haircut" },
        ],
      },
      {
        title: "Parcels",
        lessons: [
          { title: "Picking Up a Package" },
          { title: "Returning an Online Order" },
        ],
      },
    ],
  },
  {
    title: "Having Fun with Friends",
    subunits: [
      {
        lessons: [
          { title: "Going to a Birthday Party" },
          { title: "Going to a Dinner Party" },
          { title: "Going to a Movie" },
          { title: "Eating at a Fast Food Restaurant" },
          { title: "Having Coffee at a Coffee Shop" },
          { title: "Ordering Pizza" },
          { title: "Helping a Neighbor" },
          { title: "At the Museum" },
          { title: "The Date" },
          { title: "A Movie Discussion" },
        ],
      },
    ],
  },
  {
    title: "Shopping",
    subunits: [
      {
        lessons: [
          { title: "Women’s Clothing" },
          { title: "Sizes and Trying Things On" },
          { title: "Men’s Clothing" },
          { title: "Paying at the Counter" },
          { title: "Electronics" },
          { title: "Returning an Item" },
        ],
      },
    ],
  },
  {
    title: "At a Restaurant",
    subunits: [
      {
        lessons: [
          { title: "Arriving at the Restaurant" },
          { title: "Ordering Drinks and an Appetizer" },
          { title: "The Waiter Returns" },
          { title: "The Food Arrives" },
          { title: "A Lovely Meal" },
          { title: "Paying the Bill" },
        ],
      },
    ],
  },
  {
    title: "At the Airport",
    subunits: [
      {
        lessons: [
          { title: "Check-in" },
          { title: "Security" },
          { title: "Boarding" },
          { title: "The Flight" },
          { title: "Immigration (Arrival)" },
          { title: "Lost Luggage" },
        ],
      },
    ],
  },
  {
    title: "Travel",
    subunits: [
      {
        lessons: [
          { title: "Car Rental" },
          { title: "Hotel Check-In" },
          { title: "A Telephone Call (from the Hotel)" },
          { title: "The Hotel Concierge" },
          { title: "Sightseeing" },
          { title: "Hotel Check-out" },
          { title: "Lost and Found" },
          { title: "Vacation Pictures" },
        ],
      },
    ],
  },
  {
    title: "Health",
    subunits: [
      {
        lessons: [
          { title: "Exercise" },
          { title: "An Accident" },
          { title: "Making a Doctor’s Appointment" },
          { title: "In the Doctor’s Office" },
          { title: "The Examination" },
          { title: "At the Pharmacy" },
        ],
      },
    ],
  },
  {
    title: "Special Occasions",
    subunits: [
      {
        lessons: [
          { title: "Planning a Party" },
          { title: "An Invitation" },
          { title: "Other Plans" },
          { title: "Party Preparation" },
          { title: "Wrapping a Gift" },
          { title: "At the Party" },
        ],
      },
    ],
  },
];

/** Número do unit (1-based): 1. */
export function everydayUnitNumber(unitIndex: number) {
  return unitIndex + 1;
}

/** Número do sub-unit (1-based): 1.1. */
export function everydaySubunitNumber(unitIndex: number, subunitIndex: number) {
  return `${unitIndex + 1}.${subunitIndex + 1}`;
}

/** Número sequencial da lesson dentro do unit (1-based): 1, 2, 3... */
export function everydayLessonNumber(
  unitIndex: number,
  subunitIndex: number,
  lessonIndex: number,
) {
  const lessonsBeforeSubunit =
    everydayUnits[unitIndex]?.subunits
      .slice(0, subunitIndex)
      .reduce((count, subunit) => count + subunit.lessons.length, 0) ?? 0;

  return `${lessonsBeforeSubunit + lessonIndex + 1}`;
}

export type EverydayLessonMeta = {
  unitNumber: number;
  unitTitle: string;
  subunitNumber: string;
  subunitTitle?: string;
  lessonNumber: string;
  lessonTitle: string;
  /** Ex.: “Unit 1 • STARTING THE DAY”. */
  unitLabel: string;
  /** Ex.: “1.1 • Getting Up”. */
  subunitLabel: string;
  /** Ex.: “Lesson 1 • Waking Up”. */
  lessonLabel: string;
  /** Ex.: [“Unit 1 • STARTING THE DAY”, “1.1 • Getting Up”, “Lesson 1 • Waking Up”]. */
  subtitleLines: string[];
};

/** Resolve unit, sub-unit e lesson a partir do href da página. */
export function everydayLessonMeta(href: string): EverydayLessonMeta {
  for (const [unitIndex, unit] of everydayUnits.entries()) {
    for (const [subunitIndex, subunit] of unit.subunits.entries()) {
      for (const [lessonIndex, lesson] of subunit.lessons.entries()) {
        if (lesson.href !== href) continue;

        const unitNumber = everydayUnitNumber(unitIndex);
        const subunitNumber = everydaySubunitNumber(unitIndex, subunitIndex);
        const lessonNumber = everydayLessonNumber(
          unitIndex,
          subunitIndex,
          lessonIndex,
        );
        const unitLabel = `Unit ${unitNumber} • ${unit.title.toUpperCase()}`;
        const subunitLabel = subunit.title
          ? `${subunitNumber} • ${subunit.title}`
          : subunitNumber;
        const lessonLabel = `Lesson ${lessonNumber} • ${lesson.title}`;

        return {
          unitNumber,
          unitTitle: unit.title,
          subunitNumber,
          subunitTitle: subunit.title,
          lessonNumber,
          lessonTitle: lesson.title,
          unitLabel,
          subunitLabel,
          lessonLabel,
          subtitleLines: [unitLabel, subunitLabel, lessonLabel],
        };
      }
    }
  }

  throw new Error(`Unknown everyday activity lesson: ${href}`);
}
