import type { AudiobookSection } from "../index";

const imageBase = "/media/images/skills/listening/audiobooks/elementary/robin-hood";
const localBase = "local-media/images/skills/listening/audiobooks/elementary/robin-hood";

const picture = (chapter: number, name: string, imageAlt: string) => ({
  localMedia: `${localBase}/chapter-${chapter}/${name}.avif`,
  r2: `${imageBase}/chapter-${chapter}/${name}.avif?v=1`,
  imageAlt,
});

export const robinHood = {
  slug: "robin-hood",
  title: "Robin Hood",
  audio: "",
  sections: [
    {
      id: "summary",
      title: "Introduction",
      // LISTEN
      prose: [
        {
          localMedia: `${localBase}/cover.avif`,
          r2: `${imageBase}/cover.avif?v=1`,
          imageAlt: "Cover of Robin Hood showing Robin Hood and Lady Marian in Sherwood Forest.",
        },
        {
          text: "Lord Gamwell followed the man to the middle of Sherwood Forest. There, in the spring sunshine, he saw his daughter. He also saw a baby boy in her arms. Joanna looked up at her father and smiled. “This is Robin, your grandson,” she said.",
        },
        {
          text: "Robin Hood was born in the forest, and the forest was his home for much of his life. His story is hundreds of years old. At that time, in England, many Saxon people lived in small villages on the lands of important Norman lords (from Normandy, now in France). Other people lived on church lands. Life was hard for these villagers because they had to give money and food to their lord and to the church.",
        },
        {
          text: "So village people loved to hear stories about Robin Hood. Robin Hood was clever, strong and brave. He loved adventure, and he was the best fighter in England. He took money from rich people and gave it to the poor villagers.",
        },
        {
          text: "The most famous Robin Hood stories are in this book. They are about beautiful Lady Marian, the greedy Sheriff of Nottingham, good King Richard, and his bad brother, Prince John.",
        },
        {
          text: "Many countries have stories about brave and clever adventurers. But is Robin Hood only a story? Perhaps Robin really did live, and perhaps not. There was a King Richard; he was king from 1189 to 1199. He left England and fought in Jerusalem. When he was away, Prince John was the most important man in England. Then, when Richard died, John was the next king.",
        },
        {
          text: "The stories say that Robin Hood lived with his men in Sherwood Forest, near the town of Nottingham. Sherwood Forest and Nottingham are about two hundred kilometres north of London. Many people there say that Robin Hood really lived in the forest.",
        },
      ],
    },
    {
      id: "chapter-1",
      title: "Chapter 1 · Robin Fitzooth is Born in Sherwood Forest",
      // LISTEN
      prose: [
        {
          text: "The Robin Hood stories are very famous. Most people know that Robin lived in Saxon and Norman times. He robbed rich people and gave the money to poor people. But not everybody knows that he came from a rich family. And not many people know that Robin Hood was half-Saxon and half-Norman.",
        },
        {
          text: "The story begins with Robin Hood’s Saxon grandfather, Sir George Gamwell. Gamwell lived near a Norman lord. This lord wanted to take Gamwell’s house and his lands. The two men fought, and the Norman lord killed Gamwell’s two sons. Gamwell’s wife also died.",
        },
        {
          text: "But Sir George also had a young daughter, Joanna.\n\n“I have no sons,” Gamwell said to Joanna. “So I will teach you to fight with a sword, and with a bow and arrow.”",
        },
        {
          text: "Five years later, Joanna was nineteen years old and very beautiful. One day, a young man visited Sir George. His name was William Fitzooth, and he was a Norman.\n\n“Sir George,” he began, “I love your daughter. I hope that she loves me. I would like to marry her. I have money and land…”\n\nBut Sir George was very angry.\n\n“Never!” he answered. “My daughter will never marry you. Get off my land. Do not come here again or I will kill you!”\n\nJoanna loved this young man. So she tried to talk to her father, but he didn’t want to listen.\n\n“Go to your room!” he shouted. “I do not want to hear that man’s name again.”",
        },
        {
          text: "That night, William came back to Sir George’s home. He stood under Joanna’s window and called to her. Joanna took some clothes and came quietly out of the house.\n\nWilliam took her hand. “Will you come with me and marry me?” he asked. “We cannot live in my home because your father’s men will look for you there. So we will live in the green forest.”\n\n“I am sorry for my father,” Joanna said sadly, “but I love you. I know you are a good man. I will marry you.”\n\nIn the morning, Sir George woke late. He called to his men, “Where is my daughter? I want to speak to her.”\n\nBut Joanna was nowhere in the house.\n\nSir George was very angry, then very sad.\n\n“I have no family now,” he thought.",
        },
        {
          text: "One fine day in April, a year later, a man came to the house.\n\n“Your daughter sent me here,” he said. “She wants you to come and see her.”\n\nSir George followed the man to the middle of Sherwood Forest. There, in the spring sunshine, he saw his daughter. He also saw a baby boy in her arms. Joanna looked up at her father and smiled.\n\n“This is Robin, your grandson,” she said.\n\nShe gave the baby to her father. Sir George wanted to be angry, but he was very happy with his grandson in his arms.\n\n“Robin? Is that your name?” he said. “Well, little Robin, I wanted to kill your father but that is not possible now. Please, daughter, come with your husband and live near me. Let’s forget the past.”\n\n“We will come and live near you, father,” said Joanna. “But I will often bring my son to the forest. I will teach him to find his way in the forest in the day and at night. He will learn to make arrows for his bow, and to catch forest animals. He will make a fire and cook the meat. The forest will always be his second home.”",
        },
      ],
      // ANSWER
      questions: [
        {
          question: "Who did Joanna want to marry?",
          options: [
            { option: "She wanted to marry William Fitzooth.", isCorrect: true },
            { option: "She wanted to marry the Sheriff of Nottingham." },
            { option: "She wanted to marry Prince John." },
          ],
        },
        {
          question: "Why did William and Joanna live in the forest?",
          options: [
            {
              option:
                "Sir George’s men would look for Joanna at William’s house.",
              isCorrect: true,
            },
            { option: "They did not have any money for a house." },
            { option: "William wanted to hunt the king’s deer." },
          ],
        },
        {
          question: "How did Sir George feel when he held his grandson Robin?",
          options: [
            { option: "He was very angry and called his men." },
            {
              option: "He was very happy and wanted to forget the past.",
              isCorrect: true,
            },
            { option: "He was afraid of the baby." },
          ],
        },
      ],
      footnotes: [
        "Sir, Lord, Lady: Important men had the words Sir or Lord before their names; important women had the word Lady.",
      ],
    },
    {
      id: "chapter-2",
      title: "Chapter 2 · The Sheriff of Nottingham Finds Robin Hood",
      // LISTEN
      prose: [
        {
          text: "Robin’s grandfather died, then his mother and father. After twenty-five years, Robin was lord of Gamwell and Locksley, and lived in his father’s home, Locksley House.\n\nThe village people liked Robin Fitzooth.\n\n“He is a good man,” they said. “No man, woman or child is hungry on Robin of Locksley’s lands.”\n\nNot all lords were so kind. The worst person was the greedy Sheriff of Nottingham. The sheriff took everything from the villagers, and often these poor people were very hungry. Robin listened carefully to the stories about the sheriff. He sent food and clothes to the poorest families.",
        },
        {
          text: "At about this time, people began to tell stories about a robber. They called him Robin Hood.\n\n“The sheriff is a hard man,” they said. “He and his rich friends take everything from us. But now brave Robin Hood and his men rob rich people and give their money to poor villagers!”\n\nIn those days, the Great North Road went through Sherwood Forest. Robin Hood’s men often stopped rich men in the forest, and took their money. Sometimes Prince John’s men also used the road. So Robin Hood robbed him too.\n\n“The forest is on your land,” said Prince John to the sheriff. “Why don’t you catch and kill this robber?”\n\n“It is not so easy,” answered the sheriff. “The village people don’t want to tell me much. They say only that the robbers live in or near Sherwood Forest. But they know more than they say. I have a plan to learn more about this man Robin Hood.”\n\n“What is your plan?” asked the prince.\n\n“It is this,” answered the sheriff. “Robin of Locksley lives near Sherwood Forest. Tonight there is going to be a great party at Locksley House. I know that Fitzooth will invite the village people on his land. So I will send one of my men. He can wear village clothes and ask questions about “good” Robin Hood, “the people’s friend”. When I know more about this Robin, I can catch him.”",
        },
        {
          text: "That evening, there were a lot of people at Locksley House. There was food and drink for the villagers, and there was dancing and singing. Everybody was very happy. And Robin was the happiest person there, because he and the lovely Lady Marian Fitzwalter planned to marry the next day.\n\nThe sheriff’s man turned to a villager next to him.\n\n“I often hear the name Robin Hood,” he said. “Who is he? Does he live near here?”\n\nThe man laughed. “Don’t you know, friend? Robin Fitzooth is Robin Hood!”\n\nThe sheriff’s man quickly left Locksley House and went to his lord.\n\n“This is better than I hoped,” said the sheriff. “Tomorrow, Robin Fitzooth will marry Lady Marian at St Mary’s Abbey. But my men will stop him and bring him to me. Prince John will kill him and give me Fitzooth’s money and lands. Lady Marian’s family is also rich. She will not marry Robin, so perhaps I will marry her. Yes, tomorrow will be a great day for me!”",
        },
      ],
      // ANSWER
      questions: [
        {
          question: "Why did the village people like Robin Fitzooth?",
          options: [
            { option: "He had the largest horses in Nottingham." },
            {
              option:
                "He sent food and clothes to the poorest families so nobody was hungry.",
              isCorrect: true,
            },
            { option: "He took money from the villagers for Prince John." },
          ],
        },
        {
          question: "How did the sheriff find out that Robin Fitzooth was Robin Hood?",
          options: [
            {
              option:
                "The sheriff sent a man dressed in village clothes to the party at Locksley House.",
              isCorrect: true,
            },
            { option: "Robin wrote a letter to Prince John." },
            { option: "Lady Marian told the sheriff in secret." },
          ],
        },
        {
          question: "What did the sheriff plan to do at St Mary’s Abbey?",
          options: [
            { option: "He planned to give Robin a gold arrow." },
            {
              option:
                "He planned to stop Robin’s wedding and take his money and lands.",
              isCorrect: true,
            },
            { option: "He planned to marry Joanna." },
          ],
        },
      ],
    },
    {
      id: "chapter-3",
      title: "Chapter 3 · At St Mary’s Abbey",
      // LISTEN
      prose: [
        {
          text: "At 10 o’clock the next morning, Robin Fitzooth and Lady Marian stood in front of the abbot in St Mary’s Abbey. Lady Marian was some years younger than Robin, and very lovely. She wore a white dress, and her long hair was the colour of the forest trees in autumn.\n\nThe abbot began to speak.\n\n“Robin of Locksley,” he began “do you…”\n\n“Stop!” somebody called from the back of the church. Robin turned. It was the Sheriff of Nottingham. Behind the sheriff were twenty men with bows and arrows.\n\n“My Lord Abbot,” called the sheriff loudly. “This man has to come with me. He is the robber, Robin Hood!” Then he turned to his men. “Why are you waiting?” he asked. “Take him!”\n\n“Yes, I am Robin Hood,” answered Robin, “but you will not take me. Look carefully round the church, Sheriff. Do you not see my men?”\n\nThe sheriff looked and saw thirty or more tall, strong men.",
        },
        {
          text: "The abbot was angry and afraid. “What are you doing?” he shouted. “Will you fight in a church?”\n\n“This man has to come with me,” said the sheriff again. “Give me your sword, Robin Hood, and come quietly. The good abbot does not want you to fight!”\n\nRobin walked slowly to the sheriff.\n\n“Here you are, my Lord,” he said — and hit the sheriff hard on the head with the top of his sword. The sheriff fell back.\n\n“Outside! Everybody outside!” shouted Robin.\n\nHis men pushed the sheriff’s men back through the church door. A great fight began outside the abbey.\n\nRobin spoke quickly to Marian.\n\n“We can fight and win today,” he said. “But now the sheriff knows my name, and I cannot go back to Locksley House. Wait for me, my love. King Richard will come back to England — he will hear about the greedy sheriff and his friends. But now I will be Robin Hood of Sherwood Forest and not Robin of Locksley. I will never hurt a woman, a child or a poor man. But rich and greedy men will be afraid to walk near my forest home!”",
        },
      ],
      // ANSWER
      questions: [
        {
          question: "Why did the Sheriff of Nottingham come to St Mary’s Abbey?",
          options: [
            { option: "He came to marry Lady Marian himself." },
            {
              option:
                "He came to take Robin Hood with twenty armed men.",
              isCorrect: true,
            },
            { option: "He came to give money to the abbot." },
          ],
        },
        {
          question: "How did Robin stop the sheriff inside the church?",
          options: [
            {
              option:
                "He hit the sheriff hard on the head with the top of his sword.",
              isCorrect: true,
            },
            { option: "He shot an arrow at the sheriff’s horse." },
            { option: "He gave the sheriff his bag of gold." },
          ],
        },
        {
          question: "Why could Robin not return to Locksley House after the fight?",
          options: [
            { option: "The house was destroyed by a fire." },
            {
              option: "The sheriff knew his real name and identity.",
              isCorrect: true,
            },
            { option: "Robin wanted to sail to Jerusalem." },
          ],
        },
      ],
    },
    {
      id: "chapter-4",
      title: "Chapter 4 · The King’s Deer",
      // LISTEN
      prose: [
        {
          text: "After the fight in the abbey, the Sheriff of Nottingham asked Prince John for Robin Fitzooth’s lands. The prince sold them to him for a lot of money in gold. The greedy sheriff, of course, wanted to get the money back again as fast as possible. So his poor villagers had to pay the sheriff more money than before. The villagers on Robin’s land also had to pay. Their new lord, the sheriff, was a very hard man.\n\nOne of these villages was Farnsfield. It was very close to Sherwood, and the villagers often went into the forest. There they caught small animals and birds for their dinner. On their first visit to Farnsfield, the sheriff and his men took money and food. They also found an old man in the forest, with a dead deer on his back.\n\nThat evening, the sheriff called all the villagers. Then his men brought out the old man and the dead deer.\n\n“Listen well!” said the sheriff loudly. “You know that the deer in the forest are the king’s deer. The king and his lords can catch and kill them — you cannot. This evening, I will help you to remember that!”\n\nThe sheriff looked at the villagers and smiled. Nobody spoke. Then he turned to the old man.\n\n“What is your name, old man?” asked the sheriff, coldly.\n\n“I… I… I am Much the forester, My Lord,” answered the man, very afraid.",
        },
        {
          text: "“Well, Much the forester,” said the sheriff. “You killed a king’s deer. How much are you going to pay me for it?”\n\n“My Lord, you know that I cannot give you anything!” said poor Much. “You… you took our money… and our food. I found the deer, but it was dead. I didn’t kill it!”\n\n“I am not interested in your stories, old man,” said the sheriff. “You cannot pay me any money? Very well, then you will have to pay with your life!”\n\nHe turned to one of his men. “Kill this robber,” he said, “and pull down his home! This will be a lesson for the villagers of Farnsfield!”\n\nThe sheriff’s man took out his sword, and pulled back Much’s head. The villagers could not help the old forester because they were afraid. But Much called out, “No! Kill me, but please do not pull down my house! It is my son’s home, too, and he did not hurt you. He did not take the deer. Wait, please…!” Much turned his eyes to the forest. “Oh, Robin Hood,” he thought, “where are you now? Only you can help me.”\n\n“So you have a son?” said the sheriff’s man. “Well, he can stay in your house when we pull it down!”\n\nHe laughed loudly, but the sheriff looked more carefully at the forester.\n\n“Wait!” he called. “I think this man knows something! Old man, why are you looking into the forest? Do you think that Robin Hood will help you? Do you know something about him? Tell me, and perhaps I will not kill you!”\n\n“I can take you to Robin Hood!” said Much quickly. “I can take you to his home in the forest. It is this way! Follow me!”\n\nThe sheriff’s man took his hands away, and Much began to move slowly to the forest. Then he suddenly ran as fast as he could.\n\n“Catch him!” shouted the sheriff.\n\nMuch was nearly inside the forest now, but the sheriff’s fighters quickly took out their bows. Three arrows hit him, and Much fell to the ground. His open eyes looked up at the sky.",
        },
        {
          text: "“I said “catch him”, not “kill him”,” said the sheriff angrily. “Now the man is dead, he cannot tell us anything.” He looked at the villagers again. “Perhaps one of you can tell me the way through the forest to the robber’s home? I will pay you well!”\n\nBut nobody told the sheriff about Robin Hood.\n\nThe sheriff was now very angry.\n\n“There is nothing more for us here,” he said to his men. “Pull down the forester’s house, and we will go.”\n\nHe turned one last time to the villagers. “The next man with a deer will die too — but not as quickly. Remember that!”\n\nLater in the evening, the villagers carried Much into the centre of the village. The forester’s young son stood outside his father’s house. There was nothing there now.\n\n“We are very sorry,” the villagers said to the boy. “We could not do anything. Do not be too sad — your father died bravely!”\n\nThen a small man with a bow and arrows on his back walked quietly into the village.\n\n“It is Will Scarlet, Robin Hood’s man!” said the villagers.\n\nWill Scarlet put down his bow, and put his hand on the boy’s head.\n\n“Robin knows that the sheriff was here,” he said. “He sent me to help, but I am too late! Who was this man? Was he your father?”\n\n“Yes, he was my father,” answered the young boy sadly. “Now I have no family — and no home!” He turned to Will Scarlet. “Oh, please,” he cried, “take me with you! My father taught me a lot about the forest. You can teach me to be a fighter too! I want to be Robin Hood’s man. I want to fight the sheriff — and Prince John too.”\n\n“You are very young,” said Will. “When you are older, perhaps…”\n\n“I am not young, I am fourteen,” said the boy. “I am small, but I am strong. I learn quickly. I have nothing here. Please take me with you.”\n\nAnd so Will Scarlet took young Much to Robin Hood.\n\nThat year, many young men came to the forest. They all had stories about the sheriff and his men. Robin and Will Scarlet taught them to use a sword and a bow and arrow. But Much, the forester’s son, was always one of the best and bravest of Robin’s men.",
        },
      ],
      // ANSWER
      questions: [
        {
          question: "Why did the sheriff kill Much the forester?",
          options: [
            {
              option:
                "Much had a dead deer that belonged to the king.",
              isCorrect: true,
            },
            { option: "Much refused to cook dinner for the soldiers." },
            { option: "Much stole a white horse from the abbot." },
          ],
        },
        {
          question: "What did Much do when he promised to lead the sheriff to Robin Hood?",
          options: [
            { option: "He guided them safely to Robin’s camp." },
            {
              option: "He ran as fast as he could toward the forest.",
              isCorrect: true,
            },
            { option: "He pulled out a sword and fought the sheriff." },
          ],
        },
        {
          question: "Why did young Much want to go with Will Scarlet?",
          options: [
            { option: "He wanted to become a monk at St Mary’s Abbey." },
            {
              option:
                "His father was dead, his house was pulled down, and he wanted to fight the sheriff.",
              isCorrect: true,
            },
            { option: "He wanted to buy bread in the village." },
          ],
        },
      ],
    },
    {
      id: "chapter-5",
      title: "Chapter 5 · Robin Hood Meets Little John",
      // LISTEN
      prose: [
        {
          text: "“Our drink is strong, our food is good\nCome in and drink with, Robin Hood.\nWhen Robin Hood is not at home\nCome in and drink with Little John.”\n(An old drinking song)\n\nIn the first weeks and months after the fight in the abbey, Robin and his men worked very hard. They cut down young trees and built homes in the centre of the forest. They made arrows from wood and caught forest deer for their food. They bought bread and milk from the villagers.\n\nSometimes Robin liked to leave his men, and look for adventure. One fine autumn morning, he and his friend Will Scarlet woke early.\n\n“It is a beautiful day,” said Robin. “I think I will go for a walk to the river. Will you come with me?”\n\n“I want to make some new arrows for my bow,” answered Will. “But I will meet you at lunch time near the bridge.”\n\nSo Robin left Will and walked quickly through the forest to the river and the little bridge. Robin stood in the middle of the bridge, and looked up at the trees.\n\n“The autumn colours are beautiful,” he thought. Then he looked down at the water. “I will catch a fish for our lunch,” he thought. “Will and I can make a fire. I have some bread, and there is fruit on the trees. We will eat very well. Ah, this is a wonderful life!”",
        },
        {
          text: "Suddenly somebody behind him said, “Well, little man! Are you going to stand there all day? Get out of my way!”\n\nRobin turned. The speaker was a big man, nearly two metres tall.\n\n“Now this will be an interesting adventure,” he thought. “That man is very strong. Can I fight him — and win?” He did not move from the bridge.\n\n“I arrived here first,” he called to the big man, “so you will have to wait. I think I am going to do some fishing. Then, perhaps, I will get out of your way.”\n\nThe big man moved onto the bridge.\n\n“I will not wait!” he said. “And you are not going to fish, you are going to fight!”",
        },
        picture(5, "fight-on-the-bridge", "Robin Hood and Little John fight with wooden staffs in the middle of the bridge."),
        {
          text: "They fought there, in the middle of the bridge. Robin couldn’t win. He knew that after a minute or two. The man wasn’t very fast but he was very strong. So Robin quickly thought of a plan.\n\nHe looked over the top of the big man’s head, and shouted, “Look, the sheriff’s men!”\n\nThe big man turned and looked. Robin quickly kicked the man’s legs as hard as he could. The big man was very angry — but he didn’t fall. He kicked Robin, and Robin fell off the bridge into the water.\n\nThe big man laughed.\n\n“I won the fight,” he said. “Come, I will help you.”\n\nHe looked over the bridge into the water. But Robin was not there.\n\n“Where are you?” called the man. “Are you all right?”\n\nRobin suddenly came up from the water. He was a long way from the bridge.\n\n“Perhaps you won the fight,” laughed Robin, “but you did not catch me!”\n\nHe began to climb onto dry ground. Then Will Scarlet arrived.",
        },
        {
          text: "“What happened, Robin?” he called. “Did this man throw you in the water? He will have to fight me now!”\n\n“No! No!” laughed Robin. “Let’s be friends. So what is your name, friend? And what are you doing in my forest?”\n\n“Your forest?” answered the big man. “It is not your forest! I came here to find brave Robin Hood. But first, I think, I will throw you in the river again!”\n\n“Friend,” said Robin, “you found Robin Hood, and threw him in the water. Please, don’t do it again!”\n\n“What! Are you really Robin Hood?” asked the man. “I am very happy about that. My name is John Little and I want to be one of your men.”\n\nRobin laughed. ““Little” is a good name for you, because you are very small — only the size of a small tree! We will always call you our “little” John. Come to our forest home, Little John!”",
        },
      ],
      // ANSWER
      questions: [
        {
          question: "Where did Robin Hood meet the tall stranger?",
          options: [
            {
              option: "They met on a little bridge over the river.",
              isCorrect: true,
            },
            { option: "They met inside Locksley House." },
            { option: "They met at the gates of Nottingham Castle." },
          ],
        },
        {
          question: "How did Robin fall into the river?",
          options: [
            {
              option:
                "The big man kicked Robin off the bridge after Robin tried to trick him.",
              isCorrect: true,
            },
            { option: "Will Scarlet pushed Robin into the water by mistake." },
            { option: "Robin jumped into the water to catch a fish." },
          ],
        },
        {
          question: "Why did Robin call John Little “Little John”?",
          options: [
            { option: "John was very small and weak." },
            {
              option:
                "It was a joke because John was huge, like a small tree.",
              isCorrect: true,
            },
            { option: "John asked Robin for that name." },
          ],
        },
      ],
    },
    {
      id: "chapter-6",
      title: "Chapter 6 · Robin Hood Helps Sir Richard of Lee",
      // LISTEN
      prose: [
        {
          text: "Autumn went and winter came. One cold but sunny day in January, a man came slowly over the Great North Road on an old horse. The snow on the forest trees shone in the winter sunshine. But the man did not look at the forest. He looked only at the road in front of him.\n\n“It is a beautiful morning,” he heard suddenly. “Why are you so sad?”\n\nWill Scarlet came out of the forest and stood in the middle of the road. The man looked up.\n\n“Who are you?” he asked.\n\n“My name is Will Scarlet,” said Will, “and I am Robin Hood’s man. Are you afraid?”\n\n“No, I am not afraid,” said the man. “I know that Robin Hood helps poor people. But he cannot help me.”",
        },
        {
          text: "Will Scarlet laughed.\n\n“Perhaps we can help you, and perhaps we can’t. Robin Hood and his men love dangerous adventures. Come and eat with us! Tell us your problems!”\n\nSo Will Scarlet took the man to Robin Hood. First, they gave him food and drink. He was very hungry.\n\n“You eat well in your forest home,” said the man. “You eat as well as the King — perhaps better! Thank you for this good food.”\n\nThen he stood up.\n\n“Wait,” said Robin. “Can’t you pay us something for your dinner? With a little gold I can help many poor families.”\n\nThe man did not answer for some time.\n\nThen he said, “I have gold in my bags — six hundred pounds! But I cannot give it to you. I am going to St Mary’s Abbey. This money is for the abbot.”\n\n“That is a lot of money,” said Will, “and the church has too much gold.”\n\n“That is my problem,” said the man. “The abbot wants more — five hundred pounds more — and I cannot pay him this year. Perhaps he will wait another year, but I think not. I think that he will ask for my lands — and my home too.”\n\n“Yes,” said Robin, “the abbot is a greedy man. Tell us your name, friend, and tell us your story too. Perhaps we can help.”",
        },
        {
          text: "So the man told his story. His name was Richard of Lee, and his son killed a man in a fight. The man died, and the Sheriff of Nottingham’s men took the boy away.\n\n“Ah, the sheriff,” said Robin. “Another greedy man! Did he ask for money?”\n\n“You know him well,” answered Richard of Lee. “He said, “Pay me one thousand pounds or your son will die!” I am not a rich man, but the Abbot of St Mary’s paid the money for me. This happened last year. Now I have to pay the abbot. He wants one thousand, one hundred pounds — and I can only give him six hundred.”\n\nRobin laughed. “I can give you the money. But first, let’s try something… perhaps the good abbot is not a bad man. Tell him that you do not have the money. Ask him to help you. Ask him to wait another year!”\n\nThen Robin turned to his men.\n\n“Who will go with this man and listen to the abbot’s answer?”\n\n“I will go with him,” said Little John. “I am ready for an adventure!”",
        },
      ],
      // ANSWER
      questions: [
        {
          question: "Why was Sir Richard of Lee riding sadly on the road?",
          options: [
            { option: "He lost his way in Sherwood Forest." },
            {
              option:
                "He had to pay the abbot 1,100 pounds or lose his house and lands.",
              isCorrect: true,
            },
            { option: "He was looking for his lost white horse." },
          ],
        },
        {
          question: "Why did Sir Richard owe money to the Abbot of St Mary’s?",
          options: [
            {
              option:
                "The abbot had lent him money to pay the sheriff and save his son’s life.",
              isCorrect: true,
            },
            { option: "Sir Richard had bought gold arrows from the church." },
            { option: "Sir Richard lost a bet with Prince John." },
          ],
        },
        {
          question: "What did Robin Hood decide to do for Sir Richard?",
          options: [
            {
              option: "He offered to give Sir Richard the money he needed.",
              isCorrect: true,
            },
            { option: "He told Sir Richard to run away to France." },
            { option: "He took Sir Richard’s remaining gold." },
          ],
        },
      ],
    },
    {
      id: "chapter-7",
      title: "Chapter 7 · Sir Richard Pays the Abbot",
      // LISTEN
      prose: [
        {
          text: "At twelve o’clock the next day, the Abbot of St Mary’s was in his great dining room. On the table there were bags of gold. He went to the window and looked out.\n\n“Sir Richard of Lee is here at the right time, I see,” he thought. “But his clothes are poor, and his horse is old. Good! I think my friend, the sheriff, is right. Sir Richard cannot pay my one thousand, one hundred pounds. So this evening, I will be Lord of his house and his lands!”\n\nA few minutes later, Sir Richard and Little John came into the room.\n\n“Well,” said the abbot, “you are here at the right time. Do you have my money?”\n\n“My Lord Abbot,” Sir Richard began, “you are a church man. I hope you will be kind. Next year…”\n\n“Stop!” shouted the abbot. “Do not ask for more time! I want my money now. Pay me the one thousand, one hundred pounds, or your house and lands will be mine this evening!”\n\nSir Richard then put six bags of gold on the abbot’s table. “Here are six hundred pounds, My Lord,” he said quietly. “There is one hundred in each bag. It is a lot of money for me. Next year I hope…”\n\n“Not next year, or next month, or next week!” shouted the abbot again. “I want all my money today! Do you have my gold — yes or no?”",
        },
        picture(7, "gold-on-the-table", "Little John puts five more bags of gold on the table in front of the Abbot of St Mary's."),
        {
          text: "Then Little John put five more bags on the table.\n\n“Here you are, My Lord,” he said. “Five hundred more pounds. This good man and his family will sleep in their home tonight.”\n\nThe abbot looked at the money, then he looked at Little John. The abbot’s face was very red. He opened his mouth and then closed it again. What could he say?\n\nLater, in the forest, Little John told the story to Robin Hood and the other men.\n\n“The abbot’s face was wonderful,” said Little John. “He was angry, but he had to take the money.”\n\nThey laughed for a long time, but then Robin said,\n\n“This was a fine adventure. But the abbot will tell the sheriff, and the sheriff will also be angry. They are dangerous men. Sir Richard has to be careful.”",
        },
      ],
      // ANSWER
      questions: [
        {
          question: "What did the abbot hope would happen when Sir Richard arrived?",
          options: [
            { option: "He hoped Sir Richard would bring two fat deer." },
            {
              option:
                "He hoped Sir Richard could not pay so he could take his lands and house.",
              isCorrect: true,
            },
            { option: "He hoped Sir Richard would bring news of the king." },
          ],
        },
        {
          question: "How much money did Little John put on the table?",
          options: [
            { option: "Little John put two hundred pounds on the table." },
            {
              option:
                "Little John put five hundred pounds on the table.",
              isCorrect: true,
            },
            { option: "Little John put one thousand pounds on the table." },
          ],
        },
        {
          question: "How did the abbot react when he received all the money?",
          options: [
            {
              option:
                "His face turned very red and he was angry, but he had to take it.",
              isCorrect: true,
            },
            { option: "He smiled and thanked Little John warmly." },
            { option: "He called the guards to arrest Little John immediately." },
          ],
        },
      ],
    },
    {
      id: "chapter-8",
      title: "Chapter 8 · Lady Marian and the Sheriff of Nottingham",
      // LISTEN
      prose: [
        {
          text: "Every year in summer, Marian’s father had a great party. Lords and ladies and the people from the villages came. They ate and drank. This year, the Sheriff of Nottingham came too, with fifty of his men. He watched Marian carefully.\n\n“She is very beautiful,” he thought, “and Robin Hood loves her. I know he will come today. Then my men can catch him.”\n\nThe music started and people began to dance. A man went to Marian and spoke to her. She smiled and gave him her hand.\n\nThe sheriff stood up and called loudly to his men, “That’s him! That’s Robin Hood! Take him!”",
        },
        {
          text: "The sheriff’s men took out their swords and moved through the dancers. Suddenly ten of the dancers ran for their swords too. They were, of course, Robin’s men, and a great fight began. Robin’s men were better fighters than the sheriff’s. Marian wanted to fight too, but her father stopped her.\n\n“Marian, what are you doing? Put down that sword! I am sorry about Robin — no other man will marry you. You are only interested in fighting!”\n\nThe sheriff heard Marian’s father and smiled.\n\n“Lady Marian is really very lovely,” he thought. “Her father wants to find another husband for her? Good. I will marry her, then she will help me find Robin Hood.”",
        },
      ],
      // ANSWER
      questions: [
        {
          question: "Why did the sheriff come to Lord Fitzwalter’s party?",
          options: [
            { option: "He wanted to dance with all the village women." },
            {
              option:
                "He hoped to catch Robin Hood because Robin loved Lady Marian.",
              isCorrect: true,
            },
            { option: "He wanted to collect taxes from Lord Fitzwalter." },
          ],
        },
        {
          question: "What did Marian do when the fight started?",
          options: [
            { option: "She ran away into the forest immediately." },
            {
              option:
                "She wanted to fight with a sword until her father stopped her.",
              isCorrect: true,
            },
            { option: "She helped the sheriff’s men arrest Robin." },
          ],
        },
        {
          question: "What idea did the sheriff have after the party?",
          options: [
            {
              option:
                "He decided to marry Marian so she would help him find Robin Hood.",
              isCorrect: true,
            },
            { option: "He decided never to visit Lord Fitzwalter again." },
            { option: "He decided to leave Nottingham forever." },
          ],
        },
      ],
    },
    {
      id: "chapter-9",
      title: "Chapter 9 · The Sheriff’s Visit",
      // LISTEN
      prose: [
        {
          text: "The next day, the sheriff arrived at Lord Fitzwalter’s house with twenty horsemen. Lord Fitzwalter watched them through a window. He was not happy.\n\n“He wants to talk about yesterday’s fight,” he said to his daughter, “and you nearly fought too! Please go to your room. I will speak to him.”\n\n“I do not want to speak to the sheriff, father,” said Marian, “but I will listen behind the door!”\n\nMarian left the room, and a minute later, the sheriff walked in.\n\n“My Lord Sheriff,” began Lord Fitzwalter, “I am sorry about the fight yesterday, but your men…”\n\n“No, no, I do not want to talk about that,” said the sheriff. He put his hand on Lord Fitzwalter’s arm and smiled. “I want to speak to you about your daughter, the Lady Marian.”\n\n“Ah, Marian,” said Lord Fitzwalter unhappily. “Marian is a good girl but she does not always listen to me. Perhaps one day a husband will…”\n\n“Ah yes!” said the sheriff and smiled. “Well, I am looking for a wife, and I would like to marry your daughter. I like a strong woman — and Marian is also very beautiful. I will be a good husband. I have lands, money — and important friends.”\n\n“My Lord, what can I say?” said Marian’s father. He was now very unhappy. Marian wanted to marry Robin and no other man — he knew that. “You are very kind. I will talk to Marian but…”\n\n“I will come back tomorrow,” said the sheriff. “Remember — Prince John is my very good friend. He can be your friend too. Think carefully!”",
        },
        {
          text: "That evening, Marian and her father talked for a long time about Robin, the sheriff and Prince John.\n\n“Marian, why don’t you marry the sheriff?” said her father. “He is rich and important, and he is a friend of Prince John. I am afraid of the prince. Please marry the sheriff, and forget Robin Fitzooth.”\n\nMarian took her father’s hand. “Father, I am sorry to bring you so many problems. I will not marry the sheriff, but he will be angry with me, not you. Listen. Tomorrow I will leave the house very early and stay with my uncle. The sheriff will come late in the morning. Tell your men to look for me. Look in every room. Be very angry. Then the sheriff will think that you know nothing!”\n\n“You are right, Marian,” said her father. “You will have to marry the sheriff or leave here. Go then to my brother’s house. But who will go with you?”\n\n“Good Friar Tuck is staying here tonight,” answered Marian. “He will help me.”\n\n“That fat churchman?” said her father. “He is a strange friar. He fights too well for a churchman. People say that the Abbot of St Mary’s hates him. The friar had to leave the abbey.”\n\n“Friar Tuck does not like the abbot because the abbot takes a lot of money from the villagers,” answered Marian. “Friar Tuck says that the church has to help poor people.”\n\n“Mm,” said her father. “The abbot does live very well. He is a greedy man. Friar Tuck is greedy too — he eats more than ten men! But he is a brave man and very strong. Yes, take Friar Tuck with you.”",
        },
      ],
      // ANSWER
      questions: [
        {
          question: "Why did Lord Fitzwalter want Marian to marry the sheriff?",
          options: [
            {
              option:
                "He was afraid of Prince John and the sheriff was rich and important.",
              isCorrect: true,
            },
            { option: "He did not like Robin Hood’s mother." },
            { option: "The sheriff promised him fifty horses." },
          ],
        },
        {
          question: "What plan did Marian propose to her father?",
          options: [
            {
              option:
                "She planned to leave early for her uncle’s house so the sheriff would think her father knew nothing.",
              isCorrect: true,
            },
            { option: "She planned to poison the sheriff’s wine." },
            { option: "She planned to marry the sheriff the next day." },
          ],
        },
        {
          question: "Who agreed to leave with Marian to protect her?",
          options: [
            { option: "Will Scarlet agreed to leave with her." },
            { option: "Friar Tuck agreed to leave with her.", isCorrect: true },
            { option: "Little John agreed to leave with her." },
          ],
        },
      ],
    },
    {
      id: "chapter-10",
      title: "Chapter 10 · Marian Goes to Sherwood Forest",
      // LISTEN
      prose: [
        {
          text: "Very early next morning, Marian put on boy’s clothes and a boy’s hat and woke up Friar Tuck. The friar took his staff and Marian took her bow and arrows. Then they left the house and walked on the Great North Road through the forest.\n\nAfter some hours, the friar suddenly left the road and sat down under a tree.\n\n“Please let’s stop, My Lady,” he said. “We had no breakfast and I am very hungry!”\n\nMarian laughed.\n\n“I am sorry, Friar Tuck,” she said, “You are right, we will eat now. Stay here. I will take your staff and my bow and arrow, and catch some animals. We can cook them here in the forest.”\n\nMarian left the friar and moved quietly between the forest trees. She saw a deer. Very quietly, she took out an arrow and put it to her bow.\n\n“Stop there, boy!” said a man behind her. The man spoke very loudly. The deer jumped at the noise and ran away into the trees. Marian was very angry. She turned to the speaker but he wore a big hood. She couldn’t see his face.\n\n“Well, boy,” said the man. “Don’t you know that you cannot eat the king’s deer? The Sheriff of Nottingham killed two men last week because they caught a deer.”\n\n“I am not afraid of the sheriff,” said Marian, “or of you. Leave now — or fight!”\n\n“Fight with you?” the man laughed. “But you are only a boy! Well, you have a staff and I have one too. I will fight with you — with one hand!”\n\nMarian fought well. She was strong and quick. With only one hand, the man could not win. She hit him again and again on his head and across his back.\n\n“Stop, stop!” he laughed. “You are young, but you are a good fighter.” He threw back his hood. “I am Robin Hood. Will you come with me, and be one of my men?”\n\n“Robin!” said Marian, and threw back her hood too. Her lovely red hair fell down her back.",
        },
        picture(10, "marian-throws-back-her-hood", "Lady Marian throws back her hood to reveal her long red hair to Robin Hood in the forest."),
        {
          text: "“Marian!” answered Robin. “What are you doing here, in the forest? Is nobody with you?”\n\n“I am with a friend, Friar Tuck,” said Marian, “and he is very hungry! The deer was for him. But I think that he will be happy to eat at Robin Hood’s table.”\n\nShe and Robin went back to the road and looked for Friar Tuck. They called his name but there was no answer.\n\n“Poor man!” said Marian. “Perhaps he is looking for me. Perhaps he thinks that the sheriff’s men caught me!”\n\nThen she told Robin about her father and the sheriff.\n\n“I cannot go home now, Robin,” she said. “I want to be with you here, in Sherwood Forest. Friar Tuck will marry us. Let’s find him. Perhaps he will want to live with us.”",
        },
      ],
      // ANSWER
      questions: [
        {
          question: "Why did Marian disguise herself when walking through the forest?",
          options: [
            {
              option:
                "She wore boy’s clothes and a hat so nobody would recognize her.",
              isCorrect: true,
            },
            { option: "She was going to an archery contest in London." },
            { option: "Friar Tuck asked her to wear his clothes." },
          ],
        },
        {
          question: "What happened when the hooded man tried to stop Marian?",
          options: [
            {
              option:
                "Marian fought him with a staff and hit him repeatedly.",
              isCorrect: true,
            },
            { option: "Marian dropped her bow and ran away." },
            { option: "The hooded man took Marian’s money." },
          ],
        },
        {
          question: "Who was the hooded man in the forest?",
          options: [
            { option: "The man was the Sheriff of Nottingham." },
            { option: "The man was Robin Hood.", isCorrect: true },
            { option: "The man was Sir Richard of Lee." },
          ],
        },
      ],
    },
    {
      id: "chapter-11",
      title: "Chapter 11 · Robin Hood and Friar Tuck",
      // LISTEN
      prose: [
        {
          text: "They did not find Friar Tuck that day, so Marian stayed with her uncle. She came each day to the forest.\n\n“Another friar lives at my uncle’s home,” she told Robin, “but he is a weak man. He doesn’t want to marry us because he is afraid. And the sheriff will find me at my uncle’s house. Oh, where is Friar Tuck? Only he can help us.”\n\nThen one day, about a month after the fight between Marian and Robin, Will Scarlet told them an interesting story.\n\n“People in the village of River Dale are talking about a fat friar,” he said. “They say he came to the village last month. Now he lives near the river. For one penny, he will take people across the river in his boat. When poor people cannot pay, he carries them across on his back! People say he loves good food and a good fight. He is a very strange friar, I think.”\n\n“And I think that man is Friar Tuck,” laughed Marian. “Robin, please go to River Dale and bring him back with you.”\n\nRobin and Will Scarlet walked with Marian to her uncle’s house and then went back through the forest to the village of River Dale.\n\n“Wait here, Will,” said Robin. “Marian says the friar is a strong man and very brave. I’d like to try him!”\n\nRobin then walked to the river and looked across it. He saw the friar’s little house, and his boat.\n\n“Good friar,” he called, “where are you? Will you take me in your boat? I have some money and I can pay you well.”\n\nFriar Tuck came out of the house and got into the boat. He came quickly across the river.\n\n“Show me your money first,” said the friar. “Then you can get in.”\n\nHe jumped from the boat to dry ground and held out his hand. Robin gave him a penny and walked to the boat. But he didn’t get in. He pushed the boat and it moved slowly away, down the river.\n\n“You stupid man! What are you doing?” shouted Friar Tuck.\n\nRobin took out his sword.\n\n“Now we have no boat, friar,” he said. “Carry me across the river on your back and perhaps I will not kill you!”\n\nThe friar said nothing. He looked at Robin’s sword and then walked into the water.",
        },
        picture(11, "friar-carries-robin", "Friar Tuck carries Robin Hood on his back across the river while Robin holds his sword."),
        {
          text: "Robin climbed onto his back and they went slowly to the middle of the river. Then the friar suddenly stopped, stood up, and threw Robin into the water.\n\nFriar Tuck could swim more quickly than Robin. He got out of the river and called,\n\n“Come here, friend, and fight with me. I do not have a sword because I am a churchman. And I can kill a man with my two hands!”\n\nThen Will Scarlet came out of the forest with ten of Robin’s men.\n\n“Robin, are you hurt?” he called. Robin climbed out of the river.\n\n“What are you going to do now, friar?” said Robin. “Will you fight us?”\n\nFriar Tuck did not answer him. He called loudly, “Hunter! Biter! Here, my boys!”\n\nTwo great dogs came out of the forest.\n\n“My two dogs and I are ready to fight you!” said Friar Tuck. “But tell me first, are you Robin Hood?”\n\n“I am,” said Robin. “Lady Marian sent me. She is right — you are a good fighter! Will you come and live in the forest? Will you be our friar?”\n\nThe next day, Friar Tuck married Robin and Marian in the little church of River Dale. Then he left his house by the river. Now he was one of Robin’s men.",
        },
      ],
      // ANSWER
      questions: [
        {
          question: "What did people in River Dale say about the fat friar?",
          options: [
            {
              option:
                "He carried poor people across the river on his back when they had no money.",
              isCorrect: true,
            },
            { option: "He was a robber who worked for Prince John." },
            { option: "He refused to talk to anyone in the village." },
          ],
        },
        {
          question: "What did Friar Tuck do when Robin asked him to carry him across the river?",
          options: [
            {
              option:
                "Friar Tuck carried Robin halfway and threw him into the water.",
              isCorrect: true,
            },
            { option: "Friar Tuck ran into the forest and hid." },
            { option: "Friar Tuck gave Robin his boat." },
          ],
        },
        {
          question: "What happened the next day in River Dale?",
          options: [
            {
              option:
                "Friar Tuck married Robin and Marian in the little church.",
              isCorrect: true,
            },
            { option: "The sheriff arrested Friar Tuck and Robin." },
            { option: "Robin bought a new boat for Friar Tuck." },
          ],
        },
      ],
    },
    {
      id: "chapter-12",
      title: "Chapter 12 · The Two Churchmen and the Bags of Gold",
      // LISTEN
      prose: [
        {
          text: "Another winter came and went. There was not much snow on the ground and people could again use the Great North Road.\n\n“One day, Sir Richard of Lee will pay us the abbot’s money,” said Robin to Little John and Will Scarlet. “But perhaps we can get the money back from the church first.”\n\n“A good plan, Robin,” answered Little John. “I will find a rich churchman and invite him to a forest dinner. Then he can pay us five hundred pounds. That is not too expensive for our best forest deer, our whitest bread and our finest wine!”\n\nThe next evening, Little John went to the road and waited at the robbers’ usual place behind a tree. He didn’t have to wait long. Two churchmen on beautiful white horses were on the road. The two men wore expensive clothes. They were afraid, and they often looked into the forest.\n\nLittle John came out of the forest and moved to the middle of the road.\n\n“Good evening, brothers,” he called. “Are you going to St Mary’s Abbey?”\n\nThey stopped their horses and the younger churchman answered, “Yes, we are going to visit the abbot. Are we near the abbey? We don’t want to be on this road at night. People say robbers live in the forests near here!”\n\n“I am the abbot’s man,” said Little John. “I can show you a quick way to the abbey. Follow me!”\n\nSo the two men followed Little John into the forest. After a few minutes they saw smoke and then a fire. Robin’s men were there. “Where are we?” cried the churchmen. “Who are these men? This is not the abbey!”",
        },
        {
          text: "“Good evening, brothers!” said Robin. “Don’t be afraid, we will not hurt you. We hope you will stay for dinner!”\n\nThe two churchmen were very unhappy but they could not leave. So they got down from their horses and sat at Robin’s table. Robin’s men brought them meat, wine and bread. The food was very good, but the churchmen couldn’t eat. They were too afraid.\n\n“Not hungry?” asked Robin. “Please eat more because we will ask you to pay something for your dinner. With a little church gold, we can help the abbot’s villagers. On the abbot’s land there are many poor families.”\n\nThe men’s faces were very white. “We are only poor churchmen,” they answered, “and we have no money. Please don’t kill us!”\n\nLittle John went to the churchmen’s horses and looked in their bags. Then he called to Robin Hood.\n\n“They are right, Robin. There is no money in their bags.”\n\n“We told you that,” said one of the men. “Please — it is very late and we want to get to the abbey. My Lord Abbot is waiting for us.”\n\n“Wait!” answered Robin. “You are wearing some fine clothes. You can pay for your dinner with those. Take them off!”\n\n“What? Here, in the forest?” asked the men. “The night is very cold!”\n\n“Take them off,” Robin repeated, “or do you want me to help you?”\n\nHe took out his sword. The two men slowly took off all their clothes.\n\nThe robbers looked at the churchmen and began to laugh… Under their clothes, each man had five large money bags.\n\n“Look at that,” said Little John. “What do we have here? Aha! There is gold in these bags! One hundred pounds in each bag.”\n\n“We will take this gold,” said Robin Hood. “It is not yours because you didn’t have any money. Perhaps somebody put the gold there! Go now and tell the good abbot. Robin Hood found one thousand pounds!”\n\nThe two men began to put on their clothes again.\n\n“No, no,” said Robin. “You can give us your clothes too — and your horses. You can wear our old clothes, and walk to the abbey.”\n\nThe two men ran away and Robin Hood’s men laughed for a long time.\n\n“I would like to see the abbot’s face tomorrow!” said Little John. “This is more money than we gave him. He will not be a happy man.”",
        },
      ],
      // ANSWER
      questions: [
        {
          question: "Who did Little John bring to Robin’s forest camp?",
          options: [
            {
              option: "He brought two rich churchmen riding white horses.",
              isCorrect: true,
            },
            { option: "He brought Prince John and fifty soldiers." },
            { option: "He brought the sheriff’s wife and daughter." },
          ],
        },
        {
          question: "What did Robin tell the churchmen to take off to pay for their dinner?",
          options: [
            { option: "He told them to take off their rings." },
            {
              option: "He told them to take off their fine clothes.",
              isCorrect: true,
            },
            { option: "He told them to take off their boots." },
          ],
        },
        {
          question: "What was hidden under the churchmen’s clothes?",
          options: [
            {
              option:
                "Ten bags of gold with one hundred pounds in each bag.",
              isCorrect: true,
            },
            { option: "Secret letters from King Richard." },
            { option: "Swords and bows for the sheriff." },
          ],
        },
      ],
    },
    {
      id: "chapter-13",
      title: "Chapter 13 · Sir Richard of Lee Comes Back to the Forest",
      // LISTEN
      prose: [
        {
          text: "The next day, Sir Richard arrived.\n\n“Robin, my good friend,” he said, “I have your money, and I am also bringing one hundred arrows for you and your men. My wife and her friends made them.”\n\n“You are a good man,” Robin answered. “We are very happy about the arrows, but I will not take your gold. The abbot took that money last year — and yesterday the church gave it back to me!”\n\nHe told Sir Richard about the two churchmen and the bags of gold under their clothes.\n\n“Now,” said Robin, “I would like to give you and your lady something. I would like to give your wife this beautiful white horse. And for you, I have some fine clothes!”\n\nThe two churchmen arrived at the abbey later the next day and also told their story. The abbot was very angry.\n\n“Robin Hood is laughing now,” he said, “but one day, the sheriff or I will kill him for this.”",
        },
      ],
      // ANSWER
      questions: [
        {
          question: "What did Sir Richard of Lee bring to Robin Hood?",
          options: [
            {
              option:
                "He brought the abbot’s money and one hundred arrows made by his wife and friends.",
              isCorrect: true,
            },
            { option: "He brought a letter from Prince John." },
            { option: "He brought ten barrels of wine." },
          ],
        },
        {
          question: "Why did Robin refuse to take Sir Richard’s gold?",
          options: [
            {
              option:
                "He already took one thousand pounds from two churchmen from the abbey.",
              isCorrect: true,
            },
            { option: "Robin did not need any money." },
            { option: "The gold was not real." },
          ],
        },
        {
          question: "What gift did Robin give to Sir Richard’s wife?",
          options: [
            {
              option:
                "He gave her a beautiful white horse taken from the churchmen.",
              isCorrect: true,
            },
            { option: "He gave her a gold arrow." },
            { option: "He gave her a green dress." },
          ],
        },
      ],
    },
    {
      id: "chapter-14",
      title: "Chapter 14 · Robin Hood and the Gold Arrow",
      // LISTEN
      prose: [
        {
          text: "Every day, the sheriff’s men brought new stories about Robin Hood. Prince John heard the stories too.\n\n“This man Robin Hood only has fifty men,” he said to the sheriff. “You have five hundred men but you cannot catch him. People are laughing at you! What are you going to do?”\n\n“I have another plan, My Lord,” said the sheriff. “I will have a contest with bows and arrows. The winner will get a gold arrow. I know that Robin Hood will come. Everybody says that he is the best bowman in England. He will win the contest and take the gold arrow. Then I will take him.”\n\nRobin and his men heard about the contest. The sheriff was right — they wanted to go.\n\n“You will have to stay at home, Robin,” laughed Little John. “We want to win, and we are better than the sheriff’s men. But you are a better bowman than all of us!”\n\n“Be careful, Robin,” said Marian. “The sheriff is a dangerous man. He knows that you will go. He only wants to find you and kill you!”\n\n“I know that,” said Robin. “This is a fine adventure. I will win the contest, but the sheriff won’t catch me…”\n\n“Then I will come too,” said Marian. “I will wear boy’s clothes again, and my boy’s hat. The sheriff will not know me, and I will play in the contest. Perhaps I will win the gold arrow, not you!”\n\nOn the day of the contest, many people came. Some people played and other people watched. One hundred of the sheriff’s men were there too.\n\n“The winner of this contest will be Robin Hood,” the sheriff told his men. “He will come to take the gold arrow from me — then you can take him. But do not kill him. Prince John wants to meet him first!”\n\nThe contest began. One man was the best.",
        },
        picture(14, "archery-contest", "Robin Hood draws his longbow at the archery contest while the Sheriff watches."),
        {
          text: "“That man is Robin Hood,” thought the Sheriff. “People say he is clever. But we will catch him easily. That big man with him is Little John and the fat man is Friar Tuck. We will take them too. But who is the boy? He is very good with a bow and arrow too.”\n\nThe contest finished and Robin Hood was the winner. He went to the sheriff and smiled.\n\n“The arrow is mine, I think,” he said. The sheriff smiled coldly and gave him the gold arrow. Then Robin turned away.\n\n“Take him now!” shouted the sheriff to his men.\n\nBut twenty of Robin’s men took off their hoods and moved behind Robin. A great swordfight began. Robin’s men and the sheriff’s fought for a long time. Marian fought too this time, and she fought well. Many of the sheriff’s men died that day. The sheriff was very angry.\n\n“Where are Prince John’s men?” he shouted. “They are late, and Robin Hood is winning!”\n\nThen Prince John arrived with fifty men on horses.\n\n“They are too many,” called Robin to his men, “and they are on horses. Get back to the forest! Marian, come!”\n\nThen Will Scarlet called out, “Robin, Marian! They hurt Little John!”\n\n“Don’t wait for me,” said Little John. “It is my leg. I cannot walk. Go! Go!”\n\n“Never!” said Robin.\n\nWith Will and Marian’s help, he put Little John on his back and ran to the forest road. Suddenly a man arrived on a white horse. It was Richard of Lee.\n\n“Quick, Robin, put Little John on the horse and follow me. The sheriff and his men will not look for you in my home!” So Sir Richard helped his friends Robin, Marian, Little John and Will Scarlet. They stayed at Sir Richard’s house that night. Robin told Sir Richard and his wife about the contest and about other adventures in the forest.\n\n“You have many adventures, My Lady,” said Sir Richard’s wife to Marian, “but you live dangerously. You cannot go home or visit your father. How will these adventures end? When will you leave the forest?”\n\n“One day, King Richard will come home,” answered Marian. “Then life will be better for poor people and Robin and I will go home.”",
        },
      ],
      // ANSWER
      questions: [
        {
          question: "Why did the sheriff organize an archery contest?",
          options: [
            { option: "He wanted to give a gift to the villagers." },
            {
              option:
                "He wanted to trap Robin Hood because Robin was the best bowman in England.",
              isCorrect: true,
            },
            { option: "He wanted to find new archers for King Richard." },
          ],
        },
        {
          question: "Who won the gold arrow in the contest?",
          options: [
            { option: "Robin Hood won the contest.", isCorrect: true },
            { option: "The sheriff won the contest." },
            { option: "Little John won the contest." },
          ],
        },
        {
          question: "Who helped Robin and his men escape after Little John was wounded?",
          options: [
            {
              option:
                "Sir Richard of Lee arrived on a horse and took them to his home.",
              isCorrect: true,
            },
            { option: "Friar Tuck brought his two dogs to fight Prince John." },
            { option: "King Richard arrived with an army." },
          ],
        },
      ],
    },
    {
      id: "chapter-15",
      title: "Chapter 15 · The Tall Friar",
      // LISTEN
      prose: [
        {
          text: "People loved King Richard because he was a brave man and a good king. But his brother, Prince John, only wanted to be king and to be rich. People hated him.\n\nWhen King Richard was in England, the prince and other important Norman lords had to listen to their king. They could not take land and money from weaker men. But Richard fought in Jerusalem for many years. When the king was away, Prince John and his friends were greedy and unkind.\n\nThen, one day, the prince got a letter from the Sheriff of Nottingham.\n\n“My Lord Prince,” wrote the sheriff, “the people are saying that your brother Richard is here in the North. They say he is going from town to town and asking questions about me — and about you. We will have to be very careful…”\n\n“So,” thought the prince, “Richard is in England again. Why isn’t he dead? And why didn’t he come here to London? What stories about me is he listening to? I think I too will go to Nottingham and visit my friend the sheriff. Perhaps he can tell me more.”",
        },
        {
          text: "So the prince took the Great North Road to the sheriff’s house. A hundred strong men went with him. They took the road through Sherwood Forest, and there they met a churchman. The man was very tall and strong and he wore a great hood over his face.\n\n“Well, friar,” said the prince, “you are a brave man. Is nobody with you? Aren’t you afraid? Don’t you know that the robber, Robin Hood, lives in Sherwood Forest?”\n\n“People say that Robin Hood does not hurt poor men,” said the friar.\n\n“People say stupid things,” answered the prince angrily. “They say that my brother Richard is in England. But I say that he is dead! I will be king then. Now move out of my way!”\n\nThe tall man moved out of the way of the horses. He looked back at Prince John and his men for some minutes. Then he left the road and walked quickly into the forest. The tall man walked for a long time. Evening came. Then he heard something up in the trees:\n\n“Good evening, brother. Why are you walking in the forest? Is nobody with you? Are you not afraid?”\n\nThe tall man laughed.\n\n“Another person asked me that question. I am not afraid. I am looking for Robin Hood.”\n\nWill Scarlet jumped down lightly from the tree.\n\n“Then I will take you to him,” he said.\n\nWhen they arrived in the middle of the forest, Robin’s men were there. There was good food on the tables again.",
        },
        picture(15, "forest-dinner-with-friar", "Robin Hood and his men sit at a wooden table in the forest eating dinner with the tall friar."),
        {
          text: "“Robin!” called Will. “This good friar wants to meet you.”\n\n“We want to meet him too,” said Robin. “We will eat with rich men, but we ask them to pay for their dinner. Poor people pay us with their stories. What is your story, friend? Why do you want to meet me?”\n\n“This is my story,” said the friar. “I left England with King Richard. Now the king is in England again, and I came too. People everywhere tell me stories about Robin Hood, so I wanted to meet you.”\n\n“Oh, Robin,” said Marian, “this is wonderful. The king is here in England! Let’s go and find him. We can tell him everything about the sheriff and Prince John…”\n\n“I love no man in the world more than the king,” said Robin. “But what will he think? His brother is a greedy man. I can tell him that. But Prince John will say I am a robber. I think, for now, that I will stay quiet.”\n\nThe tall churchman stood up.\n\n“You are wrong, Robin,” he said. Then he called loudly, “To me! To me!”\n\nSuddenly fifty strong men came out of the dark night and stood behind him.\n\n“What is this?” said Robin. “Are you Prince John’s man? Are the prince and his men here? Are they really so brave?”\n\n“Perhaps my brother is not a brave man. But I am Richard, your king, and I wanted to meet the famous Robin Hood. I hear many good stories about you, Robin. And other people also tell me bad stories about my brother. I know that John gave your lands to the sheriff. But from today, you will be Robin of Locksley again, and the king’s friend.”",
        },
      ],
      // ANSWER
      questions: [
        {
          question: "Why was Prince John angry when he rode through Sherwood Forest?",
          options: [
            {
              option:
                "People were saying that King Richard was alive and back in England.",
              isCorrect: true,
            },
            { option: "Robin Hood stole his horse." },
            { option: "The sheriff refused to visit him in London." },
          ],
        },
        {
          question: "Who did the tall friar in Sherwood Forest turn out to be?",
          options: [
            {
              option: "He was King Richard in disguise.",
              isCorrect: true,
            },
            { option: "He was the Abbot of St Mary’s." },
            { option: "He was Much the forester’s brother." },
          ],
        },
        {
          question: "What did King Richard promise Robin Hood?",
          options: [
            {
              option:
                "He told Robin he would be Lord of Locksley again and the king’s friend.",
              isCorrect: true,
            },
            { option: "He told Robin to stay in Sherwood Forest forever." },
            { option: "He told Robin to give all his gold to Prince John." },
          ],
        },
      ],
    },
    {
      id: "chapter-16",
      title: "Chapter 16 · The Last Adventure",
      // LISTEN
      prose: [
        {
          text: "After his visit to Sherwood Forest, King Richard went back to London. Robin and his men left the forest. Will Scarlet went to London with the king, but Little John stayed with Robin and Marian at Locksley House.\n\nOne day, two years later, Robin visited his old friend, Friar Tuck. They talked for a long time about their adventures.\n\n“I eat too well now, Robin,” said the friar. “I am too fat and I cannot fight. People say that King Richard is ill. I hope that he will live for a long time. I hope that John will never be king. I wouldn’t like to sleep on a hard bed in the forest again!”\n\nOn the way home, Robin walked slowly and thought about Friar Tuck’s words. Then he heard the noise of horses’ feet on the road, and looked up. It was the sheriff and his men.\n\n“Robin Fitzooth,” called the sheriff, “I have here a letter from the king. It says that you will come with me!”\n\n“From King Richard?” asked Robin. “Why does the king send you? He knows that we are not friends!”\n\nThe sheriff came nearer, but not too near. He was very afraid of Robin.\n\n“Not King Richard,” he answered. “Richard is dead! I am talking about King John. Take him, men!”\n\nRobin pulled out his sword and began to fight. At the same time he moved slowly away from the road to the forest. There were too many men — he couldn’t win. He had cuts on his right arm, and the arm hurt very badly.\n\nWhen he got to the forest, he ran. He could find his way through forest very well, and the sheriff’s men lost him.\n\nRobin went through the forest to St Mary’s Abbey. In front of the abbey, he fell to the ground. There, the abbot’s men found him.\n\n“It is Robin Hood!” said the abbot. “I would like to kill him, but this is a church. Take him to one of the bedrooms. You, man, go to the sheriff. Tell him that Robin Hood is at the abbey.”\n\nRobin woke up. There was nobody in the room. He was very weak and couldn’t move from the bed. Then he heard a friend. “I am coming, Robin!” called Little John. “Where are you?”",
        },
        picture(16, "little-john-helps-robin", "Little John tends to a wounded Robin Hood resting in bed at the abbey."),
        {
          text: "“Here! I am here!” said Robin weakly.\n\nLittle John broke open the door.\n\nRobin spoke very slowly.\n\n“Little John, help me one last time. Carry me to the window. Good. Now give me your bow.”\n\nLittle John helped Robin to put an arrow in the bow. They pulled. The arrow flew a long way, into the forest.\n\n“Take me to that place and put me in the ground there,” said Robin.\n\nThere is a place in the forest near the abbey. There you can find these words:\n\nUnder this stone is Robin\nHood. Remember Robin and\nhis men — No braver man will\ncome again.",
        },
      ],
      // ANSWER
      questions: [
        {
          question: "Why did the sheriff come with soldiers after two years?",
          options: [
            {
              option:
                "King Richard had died, and King John had ordered Robin’s capture.",
              isCorrect: true,
            },
            { option: "Robin invited the sheriff to Locksley House." },
            { option: "Friar Tuck asked the sheriff for help." },
          ],
        },
        {
          question: "Where did Robin go after escaping into the forest?",
          options: [
            {
              option:
                "He went to St Mary’s Abbey where the abbot sent for the sheriff.",
              isCorrect: true,
            },
            { option: "He sailed to Jerusalem to find King Richard." },
            { option: "He went to River Dale to hide with Friar Tuck." },
          ],
        },
        {
          question: "How did Robin choose his final resting place?",
          options: [
            {
              option:
                "Little John helped him shoot one last arrow from the window into the forest.",
              isCorrect: true,
            },
            { option: "The abbot chose a place near the church door." },
            { option: "Marian carried him back to Locksley House." },
          ],
        },
      ],
    },
  ] satisfies AudiobookSection[],
};
