import type { AudiobookQuestion } from "../index";

type AudiobookImage = {
  localMedia?: string;
  r2?: string;
  imageAlt?: string;
};

type AudiobookBlock =
  | { text: string; r2?: never }
  | (AudiobookImage & { r2: string; text?: never });

export type AudiobookSection = AudiobookImage & {
  id: string;
  title: string;
  timestamp?: string;
  prose?: string | readonly AudiobookBlock[];
  questions?: readonly (string | AudiobookQuestion)[];
  answers?: readonly string[];
  footnotes?: readonly string[];
  mediaPosition?: "left" | "right" | "top" | "bottom";
  localAudio?: string;
  r2Audio?: string;
};

const imageBase =
  "/media/images/skills/listening/audiobooks/beginner/mother-teresa";

export const motherTeresa = {
  slug: "mother-teresa",
  title: "Mother Teresa",
  audio: "",
  sections: [
    {
      id: "introduction",
      title: "Introduction",
      // LISTEN
      localMedia: `local-media/images/skills/listening/audiobooks/beginner/mother-teresa/cover.avif`,
      r2: `${imageBase}/cover.avif`,
      imageAlt: "Cover of Mother Teresa.",
      mediaPosition: "left",
      prose: [
        {
          text: "There are a lot of good people in the world, but not many of them are world-famous. Mother Teresa was a small, quiet nun. She died in 1997 in India, but people in many countries remember her. They talk about her and they love her. Why? Read her story. The answer is here.",
        },
      ],
      // ANSWER
      questions: [
        {
          question: "Who was Mother Teresa?",
          options: [
            {
              option: "She was a small, quiet nun who lived in India and helped poor people.",
              isCorrect: true,
            },
            {
              option: "She was a famous doctor who worked in London hospitals.",
            },
            {
              option: "She was a writer who traveled across North America.",
            },
          ],
        },
        {
          question: "When did Mother Teresa die?",
          options: [
            {
              option: "She died in 1980 in Rome.",
            },
            {
              option: "She died in 1997 in India.",
              isCorrect: true,
            },
            {
              option: "She died in 2005 in Dublin.",
            },
          ],
        },
      ],
    },
    {
      id: "chapter-1",
      title: "Chapter 1 Agnes Gonxha",
      // LISTEN
      localMedia: `local-media/images/skills/listening/audiobooks/beginner/mother-teresa/chapter-1.avif`,
      r2: `${imageBase}/chapter-1.avif`,
      imageAlt: "Young Agnes Gonxha with her family in Skopje.",
      mediaPosition: "left",
      prose: [
        {
          text: "For her first eighteen years, her name was not Teresa. It was Agnes. Her family name was Bojaxhiu. There were two children in the family before her: a boy and a girl. Then little Agnes Gonxha came into the world on 26 August 1910.",
        },
        {
          text: "Her mother and father were from Albania, but they lived in the town of Skopje. At that time, Skopje was in Serbia. They had a good home because her father did well in his work.",
        },
        {
          text: "Then her father suddenly died. Agnes was only eight years old. Her sister was fourteen and her brother was eleven. Things were difficult for Agnes’s mother, but she was strong for her children. She worked and did well. She loved the children, and they had a happy home.",
        },
        {
          text: "There were some poor people near their home. These people did not have much money for food, and Agnes’s mother was good to them too. She was a Christian — a Catholic — and God was very important to her. She prayed to God every evening with her children, and they all went to church every week.",
        },
        {
          text: "At the church, there were stories about Christian missionaries in India and poor African countries. These people lived for God. They went to India and Africa because they wanted to bring God’s love to poor people there. Some of the missionaries in India were men from Skopje.",
        },
        {
          text: "Agnes loved hearing about the work of these missionaries. She started to think, “What am I going to do for God?” She wanted to live for God, but how? Did she want to be a nun? Did she want to live only for God? She prayed for answers.",
        },
        {
          text: "After five years, the answer came to her. She wanted to live only for Him. She wanted to be a nun in India.",
        },
        {
          text: "Her mother was very unhappy about this. She loved her daughter and did not want to say goodbye to her. She went to her bedroom and stayed there all day. But after a day and a night, she came out and said to Agnes, “Put your hand in His hand and walk with Him.”",
        },
        {
          text: "On 25 September 1928, Agnes said goodbye to her friends and her home in Skopje. At the station, she said goodbye to her family. She was eighteen years old, and she did not see her mother or her sister again.",
        },
      ],
      // ANSWER
      questions: [
        {
          question: "Where did Agnes live with her family when she was a child?",
          options: [
            {
              option: "She lived in Dublin in Ireland.",
            },
            {
              option: "She lived in the town of Skopje.",
              isCorrect: true,
            },
            {
              option: "She lived in Calcutta in India.",
            },
          ],
        },
        {
          question: "How old was Agnes when her father suddenly died?",
          options: [
            {
              option: "Agnes was eighteen years old.",
            },
            {
              option: "Agnes was fourteen years old.",
            },
            {
              option: "Agnes was only eight years old.",
              isCorrect: true,
            },
          ],
        },
        {
          question: "Why did Agnes leave her home on 25 September 1928?",
          options: [
            {
              option: "She left her home because she wanted to be a nun in India.",
              isCorrect: true,
            },
            {
              option: "She left her home because she wanted to live in New York.",
            },
            {
              option: "She left her home to study medicine at a university.",
            },
          ],
        },
      ],
    },
    {
      id: "chapter-2",
      title: "Chapter 2 To India",
      // LISTEN
      localMedia: `local-media/images/skills/listening/audiobooks/beginner/mother-teresa/chapter-2.avif`,
      r2: `${imageBase}/chapter-2.avif`,
      imageAlt: "Sister Teresa arriving and teaching in India.",
      mediaPosition: "left",
      prose: [
        {
          text: "She went by train and boat to Ireland. There she went to the home of the Loreto nuns. She wanted to be a Loreto nun because many of them worked in India.",
        },
        {
          text: "Agnes stayed with the nuns at Loreto House in Dublin for six weeks. Then she was on a boat again — to India. She was now Sister Teresa.",
        },
        {
          text: "These days, you can get from Ireland to India very quickly, but in those days people were on the boat for seven weeks. It went from Ireland to Spain, then across the Mediterranean Sea to Suez in Egypt, down the Red Sea, across the Arabian Sea to Sri Lanka, and then up to Calcutta in India. From Calcutta, she went by train to Darjeeling. Calcutta was a big place with a lot of noise, but Darjeeling was quiet and beautiful.",
        },
        {
          text: "Young Sister Teresa did not know much English, but she was a good student. She was friendly too and she often smiled. She was very happy there. After two years, her English was good, and she started to teach children in the nuns’ school.",
        },
        {
          text: "Then she moved to one of the Loreto nuns’ schools in Calcutta. Its name was Loreto Entally, a big school for girls. Many of the girls were from poor families.",
        },
        {
          text: "The school days started early in the morning, but the nuns’ days started before that. Every morning, the nuns prayed for a long time. Then they worked in the school in the morning and the afternoon. They worked in the evening too, because many of the girls lived at the school. After a long day, they prayed again and then went to bed.",
        },
        {
          text: "The nuns did not have holidays. They did not listen to music or go shopping. They did not see their families. But they were happy because they lived for God. They were happy and strong all day because they remembered His love every morning.",
        },
        {
          text: "Sister Teresa liked teaching, and she was good at it. She was a teacher at Loreto Entally for twelve years, and then, from 1944, she was the head teacher for four years.",
        },
      ],
      // ANSWER
      questions: [
        {
          question: "How did people travel from Ireland to India in those days, and how long did it take?",
          options: [
            {
              option: "They traveled by boat for seven weeks.",
              isCorrect: true,
            },
            {
              option: "They traveled by train for two weeks.",
            },
            {
              option: "They flew by plane in seven hours.",
            },
          ],
        },
        {
          question: "What was Loreto Entally?",
          options: [
            {
              option: "It was a big hospital for sick children.",
            },
            {
              option: "It was a big girls’ school in Calcutta where many girls were from poor families.",
              isCorrect: true,
            },
            {
              option: "It was a small hotel for travelers in Darjeeling.",
            },
          ],
        },
        {
          question: "How long was Sister Teresa a teacher at Loreto Entally before becoming head teacher?",
          options: [
            {
              option: "She was a teacher there for twelve years.",
              isCorrect: true,
            },
            {
              option: "She was a teacher there for two months.",
            },
            {
              option: "She was a teacher there for twenty-five years.",
            },
          ],
        },
      ],
    },
    {
      id: "chapter-3",
      title: "Chapter 3 The Streets of Calcutta",
      // LISTEN
      localMedia: `local-media/images/skills/listening/audiobooks/beginner/mother-teresa/chapter-3.avif`,
      r2: `${imageBase}/chapter-3.avif`,
      imageAlt: "The crowded streets and slums of Calcutta.",
      mediaPosition: "left",
      prose: [
        {
          text: "Calcutta (or Kolkata) today has 15,000,000 people. In the 1940s it was a very big place too, and many new people arrived every year. The people were Hindus, Muslims, Christians, Sikhs and Buddhists. Calcutta had beautiful buildings: big hotels, offices, banks and houses. Many writers and famous people lived there.",
        },
        {
          text: "But Calcutta had some big problems. A lot of people were very poor. They did not have any money, and they lived in slums — bad places with bad houses. Many people did not have a home. They lived and died in the streets.",
        },
        {
          text: "The years 1943–46 were very bad years for Calcutta. There was not much food, and it was very expensive. Poor families did not have money for this expensive food, and in those three years about 3,000,000 people died. Every day there were dead people in the streets.",
        },
        {
          text: "Mother Teresa wanted to help the poor people in the slums, but this was difficult for her. She was a nun, and nuns did not often go out into the streets. Many nuns helped poor people in schools, big food kitchens and hospitals, but nuns did not usually go out to poor people in slums.",
        },
        {
          text: "She prayed to God for an answer to her problem. On 10 September 1946, she was on a train from Calcutta to Darjeeling, and the answer came to her. The answer was, “Go and work in the slums with the poor people.”",
        },
        {
          text: "This was new work for a nun, and the head of the Catholic Church in Calcutta said, “Wait.” He wanted to think about it first. Mother Teresa wanted to start quickly, but she waited two years. Then in August 1948, a letter came from him: he was happy about her new work.",
        },
        {
          text: "Loreto Entally was her home, and the nuns were her only friends. But she said goodbye and moved into a small room near a slum.",
        },
      ],
      // ANSWER
      questions: [
        {
          question: "What was a major problem in Calcutta in the 1940s?",
          options: [
            {
              option: "There were too many big hotels and offices.",
            },
            {
              option: "Many people were very poor, lived in slums, and died in the streets.",
              isCorrect: true,
            },
            {
              option: "Nobody wanted to live in the city anymore.",
            },
          ],
        },
        {
          question: "What happened on the train from Calcutta to Darjeeling on 10 September 1946?",
          options: [
            {
              option: "Sister Teresa met her brother after many years.",
            },
            {
              option: "The answer came to her to go and work in the slums with the poor people.",
              isCorrect: true,
            },
            {
              option: "She decided to leave India and go back to Ireland.",
            },
          ],
        },
        {
          question: "Where did Mother Teresa move in August 1948 when she received permission to start her new work?",
          options: [
            {
              option: "She moved into a small room near a slum.",
              isCorrect: true,
            },
            {
              option: "She moved to a big house in Darjeeling.",
            },
            {
              option: "She moved back to Dublin.",
            },
          ],
        },
      ],
      footnotes: [
        "“Today” refers to 2006, the year this Penguin Readers edition was published.",
      ],
    },
    {
      id: "chapter-4",
      title: "Chapter 4 The Blue and White Sari",
      // LISTEN
      localMedia: `local-media/images/skills/listening/audiobooks/beginner/mother-teresa/chapter-4.avif`,
      r2: `${imageBase}/chapter-4.avif`,
      imageAlt: "Mother Teresa in a blue and white sari caring for poor and sick people.",
      mediaPosition: "left",
      prose: [
        {
          text: "Indian women usually dress in saris. There are beautiful, expensive saris, and there are poor saris for poor women. Mother Teresa dressed in a poor blue and white sari because she wanted to work with very poor people.",
        },
        {
          text: "Today, there are many nuns in these blue and white saris, but on her first day in the slum, Mother Teresa was alone. She was only one small woman, with no helpers and no money. How did she start her new work?",
        },
        {
          text: "First, she prayed to God, and then she walked into the slum. There she talked to poor children. Many of them lived in the street. They had no home, no family and no school. She started to teach them in the street. The children liked her, and the day after that, a lot of children came to her new “school”. Then they came every day.",
        },
        {
          text: "One day, there was a poor old woman in the street. She did not have a home and she was very ill. The doctors in the hospital did not want her because she was poor and very old. She was a dying woman. She did not have a family; she was alone. People in the street did not want to go near her. But Mother Teresa went to her and talked to her. She washed the woman and stayed with her. The woman died, but she did not die alone. She died with a friend, with her hand in Mother Teresa’s hand.",
        },
        {
          text: "There were often dying people in those streets. Mother Teresa stayed with them, and they did not die alone.",
        },
        {
          text: "Many poor street people did not have any food. Mother Teresa asked people for food for them. Some people helped her. Some people were angry and did not help.",
        },
        {
          text: "For two months, Mother Teresa worked alone. It was a difficult time for her. Then two of her Indian students from Loreto Entally came to her and worked with her. After two years, there were twelve nuns with her. They all had blue and white saris, and they had a name: “The Missionaries of Charity”. They worked in street schools and they opened street clinics. These clinics were not hospitals, but they were a big help for people in the slums.",
        },
        {
          text: "People in Calcutta started to talk about Mother Teresa and her Missionaries of Charity. Many people wanted to help her and to give money to her. In 1952, the government of Calcutta gave her a big building, and she started a home for dying people there.",
        },
        {
          text: "After this, the nuns started a big home for children. Many poor children in Calcutta did not have a home or a mother or father. At the nuns’ new children’s home, there was food and a bed for them, and love too.",
        },
        {
          text: "For ten years, Mother Teresa and her Missionaries of Charity worked only in Calcutta. Every year, there were new nuns. After ten years, they started to work away from Calcutta too. They opened new homes for dying people, homes for children, schools, clinics and food kitchens in twenty-three places in India.",
        },
      ],
      // ANSWER
      questions: [
        {
          question: "How did Mother Teresa help the dying woman in the street?",
          options: [
            {
              option: "She washed the woman, stayed with her, and held her hand so she did not die alone.",
              isCorrect: true,
            },
            {
              option: "She called a taxi to take her to another town.",
            },
            {
              option: "She left her outside the hospital door.",
            },
          ],
        },
        {
          question: "Who joined Mother Teresa first after she worked alone for two months?",
          options: [
            {
              option: "Two doctors from the city hospital joined her.",
            },
            {
              option: "Two of her former Indian students from Loreto Entally joined her.",
              isCorrect: true,
            },
            {
              option: "Her sister and mother arrived from Skopje to help.",
            },
          ],
        },
        {
          question: "What did the nuns provide for children at their new children’s home?",
          options: [
            {
              option: "They provided expensive toys and clothes from Europe.",
            },
            {
              option: "They provided food, a bed, and love for poor children without parents.",
              isCorrect: true,
            },
            {
              option: "They trained children to work in the factories.",
            },
          ],
        },
      ],
    },
    {
      id: "chapter-5",
      title: "Chapter 5 A Love Letter to the World",
      // LISTEN
      localMedia: `local-media/images/skills/listening/audiobooks/beginner/mother-teresa/chapter-5.avif`,
      r2: `${imageBase}/chapter-5.avif`,
      imageAlt: "Mother Teresa receiving international recognition and the Nobel Peace Prize.",
      mediaPosition: "left",
      prose: [
        {
          text: "There are poor people in every country. In 1965, the Missionaries of Charity started working in Venezuela, South America. After that, they opened a home in Rome. Then they went to Tanzania and many countries in Africa, Europe and Asia.",
        },
        {
          text: "In 1969, there was a television programme about Mother Teresa and her work. It was a BBC programme, and it was on British TV first. After the programme, many letters arrived for her. A lot of people wanted to work with her or give money. Then people in Europe, the US and Asia watched the programme. People in many countries wanted to help her. Suddenly, Mother Teresa was world-famous.",
        },
        {
          text: "She did not like being famous. The Missionaries of Charity were not hers; they were God’s. She was only a pen in God’s hand, she often said, “And He is sending a love letter to the world.”",
        },
        {
          text: "People often asked her about her work. One question was, “You are with ill people and dying people every day. Is it difficult? How do you do it?”",
        },
        {
          text: "Her answer was, “I see God in every person.” For Mother Teresa, love of God was the important thing. She wanted to give her love to God, but we cannot see God. We can only see God in people. She loved poor people and dying people because she loved God in them. For her, this was beautiful, not difficult.",
        },
        {
          text: "She was on television again in 1979 because the Nobel Peace Prize went to her. This famous prize was $150,000 in that year — a lot of money then. Every year, the prize goes to an important worker for world peace. Many important people go to Oslo from many countries for the prize day. On that day in 1979, Mother Teresa talked to them about love and peace. They asked her, “How can we get world peace?” She answered, “Go home and love your family.”",
        },
        {
          text: "In the 1980s, there were Missionaries of Charity in 100 countries. They were not only in poor countries: there was a home for dying people in New York too. Mother Teresa often talked to heads of government in these countries, but she always dressed in her poor woman’s sari.",
        },
        {
          text: "In 1990, Mother Teresa was 80 years old but she did not stop working. Her days started at four o’clock in the morning. She worked all day and into the night. She had little sleep.",
        },
      ],
      // ANSWER
      questions: [
        {
          question: "What famous award was given to Mother Teresa in 1979?",
          options: [
            {
              option: "She received the Nobel Peace Prize in Oslo.",
              isCorrect: true,
            },
            {
              option: "She received an Olympic gold medal.",
            },
            {
              option: "She was given a prize for writing children’s stories.",
            },
          ],
        },
        {
          question: "What was Mother Teresa’s answer when asked how she could be with dying people every day?",
          options: [
            {
              option: "She said she was very well paid for her work.",
            },
            {
              option: "She said she saw God in every person and loved God in them.",
              isCorrect: true,
            },
            {
              option: "She said she did not feel anything when people were sick.",
            },
          ],
        },
        {
          question: "Where did the Missionaries of Charity open a home for dying people in the 1980s, outside of poor countries?",
          options: [
            {
              option: "They opened a home for dying people in New York.",
              isCorrect: true,
            },
            {
              option: "They opened a home in Sydney.",
            },
            {
              option: "They opened a home in Tokyo.",
            },
          ],
        },
      ],
    },
    {
      id: "chapter-6",
      title: "Chapter 6 A Light in a Dark Time",
      // LISTEN
      localMedia: `local-media/images/skills/listening/audiobooks/beginner/mother-teresa/chapter-6.avif`,
      r2: `${imageBase}/chapter-6.avif`,
      imageAlt: "People honoring Mother Teresa in Calcutta.",
      mediaPosition: "left",
      prose: [
        {
          text: "Mother Teresa died in September 1997 at the home of the Missionaries of Charity in Calcutta. At that time, there were 4,000 Missionaries of Charity in 123 countries, and 3,000,000 people worked with them.",
        },
        {
          text: "People wanted to see her and say goodbye to her. Poor people from Calcutta and people from the government of India came. Important people arrived from many countries.",
        },
        {
          text: "One person said about her, “She was a light in a dark time.”",
        },
        {
          text: "Mother Teresa was a light for the poor people of Calcutta, but she is a light for all of us too, in every country of the world.",
        },
      ],
      // ANSWER
      questions: [
        {
          question: "Where and when did Mother Teresa die?",
          options: [
            {
              option: "She died in September 1997 at the home of the Missionaries of Charity in Calcutta.",
              isCorrect: true,
            },
            {
              option: "She died in Dublin in December 1999.",
            },
            {
              option: "She died in Skopje in August 1990.",
            },
          ],
        },
        {
          question: "Why did one person call Mother Teresa “a light in a dark time”?",
          options: [
            {
              option: "Because she worked as an electrician in Calcutta.",
            },
            {
              option: "Because she brought love, comfort, and hope to the poorest and most forgotten people.",
              isCorrect: true,
            },
            {
              option: "Because she wrote a book about stars and lights.",
            },
          ],
        },
      ],
    },
  ] satisfies AudiobookSection[],
};
