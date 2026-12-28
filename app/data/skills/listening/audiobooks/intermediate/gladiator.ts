import type { AudiobookSection } from "../index";

const imageBase =
  "/media/images/skills/listening/audiobooks/intermediate/gladiator";
const localBase =
  "local-media/images/skills/listening/audiobooks/intermediate/gladiator";

const picture = (chapter: number, name: string, imageAlt: string) => ({
  localMedia: `${localBase}/chapter-${chapter}/${name}.avif`,
  r2: `${imageBase}/chapter-${chapter}/${name}.avif?v=1`,
  imageAlt,
});

export const gladiator = {
  slug: "gladiator",
  title: "Gladiator",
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
          imageAlt:
            "Cover of Gladiator showing the Roman general Maximus in armor.",
        },
        {
          text: "All eyes turned to the trees. A horseman rode out, toward the Roman army. There was something strange about the way he was riding. Maximus was the first to understand . . .\n\nAs the horse came closer, the other men could see what had happened. The Roman messenger was tied to his horse. His head had been cut off. Maximus knew now what he had to do. Life was suddenly simple.",
        },
        {
          text: "General Maximus, Commander of the Roman Army of the North, fights his last battle in the war against Germania. Then, he hopes to return to his farm and his family in Spain.",
        },
        {
          text: "But there are many serious problems in Rome and Emperor Marcus Aurelius knows he will soon die. Maximus realizes that he must perform another duty for the Emperor before he can go home. He knows it will not be easy, and he is right. Soon he is fighting for his life again, first as a prisoner, then a slave, and finally as a gladiator.",
        },
        {
          text: "One thought keeps Maximus alive: that he will finally meet and kill the man he hates most—the new Emperor, Commodus.",
        },
        {
          text: "The book, Gladiator, was written by Dewey Gram. The screenplay by David Franzoni, John Logan, and William Nicholson was made into a very successful movie. The movie stars Russell Crowe as Maximus and Joaquin Phoenix as Commodus. British actor Oliver Reed (Proximo) died before the movie was finished, although almost all his scenes had been completed.\n\nOn film and on paper, Gladiator is a very exciting story.",
        },
      ],
    },
    {
      id: "chapter-1",
      title: "Chapter 1 · Farmer and Soldier",
      // LISTEN
      prose: [
        {
          text: "At the height of its power, the great Roman Empire stretched from the deserts of Africa to the borders of northern England. Over one quarter of the world’s population lived and died under the rule of the Caesars.\n\nIn the winter of A.D. 180, Emperor Marcus Aurelius’s twelve-year war against the people of Germania was coming to an end. There was one last battle to win. Then there would be peace across the Roman Empire.",
        },
        picture(
          1,
          "maximus-in-germania",
          "General Maximus looks toward the German forest in the winter cold.",
        ),
        {
          text: "The man walked through the sun-warmed Spanish field, his hand touching the wheat. He looked past apple trees to a farmhouse. He heard a child laughing somewhere near. A bird flew onto the branch of a tree close to him and they looked at each other. The man smiled.\n\nSuddenly, the sound of shouts and horses frightened the bird and it flew up into the air. The noise broke through the man’s daydream and he came back to the real world with a crash. He was not dressed in farmer’s clothes, as he had imagined, but in the proud armor of the Roman army. The field was burnt and muddy from battle, without a green leaf on it.",
        },
        {
          text: "Beyond the tree line ahead, somewhere in the forest, the German armies were preparing to attack again. The man knew that behind him an enormous army waited. The Roman army, 40,000 men, his army. Maximus the farmer was Maximus the Commanding General of the Army of the North for one more battle. One last battle, and then he could go home to Spain.",
        },
        {
          text: "He turned his horse and rode back to his men. Thirty-year-old Maximus was a great general—a man they could trust. He moved among them, checking that they were ready for battle. He looked back frequently to the line of trees.\n\nSome of his officers were warming themselves around a fire, and Maximus joined them.\n\n“Still nothing?” he asked Quintus, his second-in-command.\n\nQuintus shook his head. “He’s been gone for almost two hours,” he said. “Why are they taking so long? They only have to say yes or no.”\n\nA young officer gave Maximus a bowl of hot soup. He drank it slowly as they talked, always keeping one eye on the line of trees.\n\n“Snow in the air,” said Maximus. “I can smell it.”\n\n“Anything’s better than this German rain,” Quintus said, looking out at the mud in front of his men.",
        },
        {
          text: "Suddenly, there was a shout. “He’s coming!”\n\nAll eyes turned to the trees. A horseman rode out, toward the Roman army. There was something strange about the way he was riding. Maximus was the first to understand.\n\n“They say no,” he said.\n\nAs the horse came closer, the other men could see what had happened. The Roman messenger was tied to his horse. His head had been cut off. Maximus knew now what he had to do. Life was suddenly simple.\n\nFar away, at the edge of the trees, a German chief appeared. In one hand he was holding the head of the messenger. He screamed his anger at the Roman army, then threw the head toward them.\n\nMaximus’s men stared back and waited for their general’s order to attack.",
        },
        picture(
          1,
          "commodus-and-lucilla-carriage",
          "Commodus and Lucilla travel in a royal carriage toward the battle area.",
        ),
        {
          text: "Several carriages traveled along the road toward the battle area, protected by Roman soldiers. Inside the first carriage were the royal family—the Emperor’s son and daughter. Twenty-eight-year-old Commodus and his beautiful older sister Lucilla were dressed in rich, warm clothes. They had left Rome two weeks before.\n\n“Do you think he’s really dying?” Commodus asked Lucilla.\n\n“He’s been dying for ten years,” she replied.\n\n“I think he’s really sick this time. And he’s sent for us.” He pointed to the following carriages. “He sent for the senators, too. If he isn’t dying, why does he want to see them?”\n\n“Commodus, you’re giving me a headache. Two weeks on the road with you is more than enough,” said Lucilla, impatiently.\n\nCommodus moved closer to her. “No, he’s made his decision,” he said. “He will name me as Emperor. And I know what I shall do first. I shall organize some games . . .”\n\n“I shall have a hot bath,” said Lucilla.",
        },
        {
          text: "The carriage stopped. Commodus stepped down and spoke to one of the guards.\n\n“We are almost there, sir.”\n\n“Good,” said Commodus. “Bring me my horse.”\n\nUnder his warm traveling coat Commodus was wearing Roman armor. He looked handsome and brave, the perfect picture of a new, young emperor. The guard brought Commodus his horse.\n\n“Take me to my father. And take my sister to the camp.”\n\nCommodus reached out a hand to Lucilla. “Kiss,” he said, smiling like a little boy.\n\nLucilla brushed his fingers with her lips, then watched him ride away.",
        },
        {
          text: "Marcus Aurelius, Emperor of Rome, sat on his horse and stared at the army below. His hair and beard were white, but only his eyes really showed his age and state of health. Marcus knew he was dying and soon he must name the next emperor. But first this battle must be won.\n\nFrom another hill, Maximus also looked down onto the Roman army. His men were ready to fight.\n\nThe German soldiers started to move out from the trees. There were thousands of them, dressed in animal skins, shouting at their Roman enemies.\n\nMaximus bent down from his horse and took some earth in his hands, as he did before every battle. Then he let it fall through his fingers. It was a sign his men had seen many times before and they knew what it meant. Maximus gave the command and a flaming arrow shot into the sky. Hundreds more followed.",
        },
        picture(
          1,
          "the-battle-of-germania",
          "Roman foot soldiers and cavalry clash with the German warriors under a sky of flaming arrows.",
        ),
        {
          text: "Thousands of German soldiers rushed forward and met the first line of Romans. The air was filled with the sound of screaming as more arrows landed and men from both armies died terrible deaths.\n\nMaximus led soldiers on horseback into the battle at the same time as 5,000 Roman foot soldiers moved forward from another side. Each man marched behind a large shield, each carried a sword. The Germans were caught between two walls of death. Above them the sky was full of flaming arrows. They were fighting for their lives.\n\nSuddenly, Maximus was trapped between two Germans. He swung his sword around in a circle, striking both men dead. Then he rode forward again, and his sword cut through the enemy soldiers in his path.\n\nMaximus’s horse suddenly fell forward, a German sword in its neck. The General flew over his horse’s head and crashed to the ground. There was danger all around him, but he continued fighting. He found the Roman flag, still in the hand of a dead soldier, and held it high. His men fought their way toward it and defended their position bravely.",
        },
        {
          text: "More and more Roman soldiers moved forward onto the battleground. They were well-trained and had the best equipment and armor. The Germans were not as good as the confident Roman army and finally they began to tire. Maximus saw that he was winning and moved up a little higher on the hill. From there he could see and command his men better. The enemy began to lose confidence and some turned and ran. More joined them and soon the only Germans on the battlefield were dead or dying.\n\nMaximus went back down and walked among them. As he stepped over bodies, he began to relax and let his sword arm fall to his side. Behind him, a dying German suddenly lifted himself from the ground and rushed forward with his sword. Maximus was calling an order to one of his officers when he saw the sudden look of terror on the officer’s face and immediately swung his sword around, cutting off his attacker’s head. There was so much power behind the sword that it flew from his hand and landed in a tree.\n\nMaximus had no strength left to pull it out again. The battle had ended. As he looked at the dead around him, he could only think that his men had won, and he had lived.",
        },
      ],
      // ANSWER
      questions: [
        {
          question:
            "How long had Emperor Marcus Aurelius fought the war against Germania?",
          options: [
            {
              option:
                "He had fought the war against the people of Germania for twelve years.",
              isCorrect: true,
            },
            {
              option:
                "He had fought the war against the people of Germania for twenty-five years.",
            },
            {
              option:
                "He had fought the war against the people of Germania for only two months.",
            },
          ],
        },
        {
          question: "What happened to the Roman messenger sent into the trees?",
          options: [
            {
              option: "He returned tied to his horse with his head cut off.",
              isCorrect: true,
            },
            {
              option:
                "He brought back a peaceful letter signed by the German chief.",
            },
            {
              option:
                "He joined the German army and refused to return to Rome.",
            },
          ],
        },
        {
          question: "What did Maximus do before giving the order to attack?",
          options: [
            {
              option:
                "He bent down from his horse and let some earth fall through his fingers.",
              isCorrect: true,
            },
            {
              option:
                "He rode alone into the forest to speak with the enemy chief.",
            },
            {
              option:
                "He blew a silver trumpet to call the senators to the front.",
            },
          ],
        },
      ],
      footnotes: [
        "Caesar: The title given to the Roman Emperor.",
        "A.D.: After the birth of Christ.",
      ],
    },
    {
      id: "chapter-2",
      title: "Chapter 2 · The Last Battle",
      // LISTEN
      prose: [
        {
          text: "Emperor Marcus Aurelius sat on his horse, on the top of the command hill, with guards on each side to protect him. He watched as the battle slowly progressed and it became clear that the Roman army had won. Marcus hoped it would be many years before they had to go to war again, certainly not before he died. He had no wish to see another battle. He turned to his guards. “I will leave now,” he said. “I have seen enough.”\n\nMaximus looked at his sword in the tree. His face was covered with blood and mud. The beat of his heart was beginning to slow down as the noise of the battle became quieter. There were other sounds now—screams from the dying and cries for help.",
        },
        {
          text: "A small bird flew down from the top of the tree and sat on Maximus’s sword. Could it possibly be the same bird he had seen before the first explosion of battle? That seemed like a hundred years ago. He shook his head and reached for the sword. The frightened bird flew away as Maximus pulled his sword out of the tree.\n\nAcross the field, doctors were trying to help any Roman soldiers who were still alive. Other soldiers were walking slowly through the men on the ground, looking for Germans left alive and killing them quickly.\n\nMaximus walked back toward the command point, sometimes stopping to speak to a dying soldier, sometimes calling for water or medical help. He came to a low hill where the bodies of Roman soldiers had been placed, side by side.\n\n“Let the sun always be warm on your back,” he said softly. “You’ve come home at last.”",
        },
        picture(
          2,
          "emperor-and-maximus-battlefield",
          "Emperor Marcus Aurelius walks with Maximus across the battlefield among the fallen soldiers.",
        ),
        {
          text: "“You’re a brave man, Maximus, and a good commander,” said a voice behind him. “Let us hope it is for the last time.”\n\nMaximus turned and saw the Emperor. “There’s no one left to fight, sir,” he said.\n\n“There are always people to fight. More glory.”\n\n“The glory is theirs, Caesar,” said Maximus, looking at the lines of dead soldiers.\n\n“Tell me,” said Marcus. “How can I reward Rome’s greatest general?”\n\n“Let me go home,” replied Maximus, quickly.\n\n“Ah, home . . .” said Marcus. He gave his arm to Maximus, and they walked together back across the battlefield.\n\nAll eyes followed the long purple coat and white hair of their emperor. They could see that he moved slowly and with difficulty. He was clearly in pain. Most of the soldiers realized that they were probably seeing him for the last time. And they knew Rome was not likely to have such a good emperor again.",
        },
        picture(
          2,
          "commodus-meets-marcus",
          "Commodus dismounts to embrace his father Marcus Aurelius as soldiers cheer for Maximus.",
        ),
        {
          text: "Marcus Aurelius and his general walked along the road, past lines of tired soldiers. Hundreds of men resting on a hill stood and raised their swords high in the air when they saw them pass.\n\n“They honor you, Caesar,” said Maximus.\n\n“No, Maximus, I believe they honor you,” replied the Emperor.\n\nMaximus looked across at the crowd of brave men and raised his own sword. The men cheered him loudly.\n\nSuddenly, Prince Commodus and his guards rode into view. When he heard the cheering and saw the reason for it, Commodus was filled with jealousy. Roman soldiers were honoring a Spaniard above the Emperor and his family—it was not right. But he tried to look pleased as he rode up to Marcus and Maximus.\n\n“Have I missed the battle?” he said, jumping from his horse.\n\n“You’ve missed the war,” said Marcus. “We’re finished here.”\n\nCommodus put his arms around his father. “Father, congratulations,” he said. “I shall kill a hundred animals to honor your success.”\n\n“Let the animals live and honor Maximus,” said Marcus. “He won the battle.”",
        },
        {
          text: "“General,” Commodus said, turning to Maximus, “Rome salutes you, and I salute you as a brother.” He opened his arms and put them around Maximus. “It has been too long since we last met. How long? Ten years, my old friend?” Commodus turned to Marcus. “Here, Father, take my arm.”\n\nMarcus let his hand rest on his son for a minute, then said, “I think maybe I should leave you now.”\n\nCommodus called for Marcus’s horse and some of the guards ran forward to help him. The old man waved them away and looked at Maximus. Maximus came quickly to his side and helped him onto the horse. Without a word to his son he rode slowly away.\n\nCommodus and Maximus stood together and watched the Emperor go, each thinking their own thoughts about him.\n\nMarcus had won many battles for the glory of Rome, but Maximus would always remember him first as a good man.\n\nCommodus’s thoughts were very different. He was angry that his father had not put his arms around him. He was jealous because Maximus was asked to help Marcus onto the horse and the Emperor had spoken privately to him. He swung himself back onto his horse and rode away, followed by his guards.",
        },
        {
          text: "A city of hospital tents had been built. There were thousands of wounded Roman soldiers, and the doctors were busy all night. Maximus came out of one of the tents. He was sad that so many men were badly hurt, and he knew that many more would not live until morning.\n\nHe turned and walked back to the main camp. In the biggest tent many of the officers were celebrating. There was wine and food; they were laughing and shouting. These were the lucky men who had cheated death.\n\nThe Emperor sat in a chair in the center of the tent and received visitors. Two senators, Falco and Gaius, had just arrived.\n\n“We greet you, Marcus Aurelius,” Falco said. “And we bring greetings from Senator Gracchus. He waits to honor you when you return to Rome.”\n\nWhen Maximus entered the tent, officers came forward to meet him. Someone gave him wine, others held their hands out to him, Quintus stopped his conversation when he saw his friend.\n\n“Still alive! The gods must love you!” they both said together, laughing. Maximus moved through the tent, with Quintus and some of his other officers following behind.",
        },
        {
          text: "Through the forest of men Maximus could see Marcus Aurelius surrounded by a group of people. As he got nearer, he saw Commodus at the Emperor’s side, with the two senators. Maximus paused to speak to another officer.\n\n“Back to Rome now, General?” the man asked.\n\n“I’m going home,” Maximus said. “To my wife, my son, and my fields of wheat.”\n\n“Maximus the farmer!” Quintus said, laughing. “I still can’t imagine that.”\n\n“Dirt washes off more easily than blood, Quintus,” replied Maximus.\n\nCommodus, Gaius, and Falco came toward Maximus.\n\n“Here he is,” said Commodus. “The hero of the war!”\n\nMaximus was not happy that Commodus had said this in front of his brave officers. To him they were all heroes.\n\nCommodus introduced the two senators. They were smart politicians and they saw that Maximus could have an interesting future in Rome. The real power was not with the Emperor. It was with whoever had control of the army.\n\nCommodus led Maximus away to a quieter corner. He spoke softly. “Times are changing, General. I’m going to need good men like you.”\n\n“How can I help, sir?”\n\n“You’re a man who can command. You give orders, the men follow your orders, the battle is won.” Commodus looked across at the senators. “We must save Rome from the politicians, my friend. Will you be with me when the time comes?”\n\n“When your father allows me to go, I will return to Spain, sir,” said Maximus.\n\n“Home? Ah yes. But don’t get too comfortable—I may call on you soon.” Then, seeming suddenly to remember, Commodus said, “Lucilla is here. Did you know? She hasn’t forgotten you—and now you are the great hero.” He turned away to watch his father leaving the tent with his guards. “Caesar will sleep early tonight,” he said.\n\nWhen he turned back again, Maximus had gone. Commodus was anxious. Who did the great general really support? Could he be trusted? Commodus took some more wine and thought carefully about Maximus.",
        },
        {
          text: "Marcus’s slaves helped him into the royal tent. Lucilla was already there.\n\n“It’s a pity I only have one son,” Marcus said to her. “You would be a better Caesar than Commodus . . . stronger. I wonder if you would also be fair?”\n\n“I would be whatever you taught me to be,” she replied, smiling. She came to his side and kissed him.\n\n“How was the trip?” Marcus asked.\n\n“Long. Boring. Why have I come?” asked Lucilla.\n\n“I need your help,” said her father. “With your brother. He loves you—he always has. Soon he is going to need you more than ever.” Lucilla did not know what to say. “No more. It is not a night for politics,” Marcus said. “It is a night for an old man and his daughter to look at the moon together. Let us pretend that you are a loving daughter and I am a good father.”\n\nLucilla took his arm and they walked together into the cold night air. “This is a pleasant fiction” she said, smiling at him.\n\nLucilla understood him. She knew that her father would love to be just a simple old man sharing a little time with his daughter. But he was Emperor of Rome, and for him life was much more complicated.",
        },
        {
          text: "In the cold morning, at the edge of the forest, a group of men were training for battle. Commodus and his guards were practicing sword fighting, striking at small trees.\n\nThe young prince was proud of his body. He was strong and healthy as a result of the strict training he did every morning. His training program was taken straight from the gladiator schools, where men learned to fight for their lives. His greatest wish was to fight against real gladiators, although he knew that his father would never allow it. Marcus had ended the tradition of gladiator fights in Rome.\n\nMaximus passed by the small group of men in the early morning light and noticed that the Emperor’s son was among them. He was not surprised. He had heard plenty of stories about Commodus, how strong and skilled he was. He had also heard that Commodus was a cruel man, but he tried not to believe that. There were always jealous people saying bad things about the royal family.\n\nMaximus walked to Marcus’s tent. The Emperor’s guards let him through the entrance without any questions. They were expecting him.",
        },
      ],
      // ANSWER
      questions: [
        {
          question:
            "What reward did Maximus ask of Marcus Aurelius after the victory?",
          options: [
            {
              option: "He asked to be allowed to go home to his farm in Spain.",
              isCorrect: true,
            },
            {
              option:
                "He asked for five thousand bags of gold from the treasury.",
            },
            {
              option: "He asked to be made governor of the Germanic lands.",
            },
          ],
        },
        {
          question:
            "Why was Prince Commodus filled with jealousy when he arrived?",
          options: [
            {
              option:
                "The Roman soldiers cheered and honored a Spaniard above the Emperor’s family.",
              isCorrect: true,
            },
            {
              option:
                "The Emperor ordered the guards to arrest Commodus immediately.",
            },
            {
              option:
                "Maximus refused to shake Commodus’s hand in front of the troops.",
            },
          ],
        },
        {
          question: "What did Marcus Aurelius tell Lucilla in his royal tent?",
          options: [
            {
              option:
                "He told her she would be a better and stronger Caesar than Commodus.",
              isCorrect: true,
            },
            {
              option:
                "He told her she must marry Senator Falco when they reached Rome.",
            },
            {
              option:
                "He told her that the Senate had chosen Commodus as the next ruler.",
            },
          ],
        },
      ],
    },
    {
      id: "chapter-3",
      title: "Chapter 3 · One More Duty",
      // LISTEN
      prose: [
        {
          text: "The only light in the Emperor’s tent came from oil lamps. Marcus sat with his back to Maximus. He was writing his diary and at first he did not realize Maximus had arrived.\n\n“Caesar. You sent for me,” said Maximus. Marcus, lost in his thoughts, did not reply. “Caesar?” Maximus repeated.\n\n“Tell me again, Maximus,” Marcus said. “Why are we here?”\n\n“For the glory of the Empire, sir.”\n\nAt first he thought Marcus had not heard him. Then Marcus slowly got up from his desk and softly said, “Yes, I remember . . .”\n\nHe walked over to a large map of the Roman Empire and waved a hand across it. “Do you see it, Maximus? This is the world I have made. For twenty years I have tried to be a student of life and of men—but what have I really done?” He touched the map. “For twenty years I have fought and won battles. I have defended the Empire and increased it. Since I became Caesar I have only had four years of peace. And for what?”\n\n“To make our borders safe,” said Maximus. “To bring teaching and law.”\n\n“I brought the sword! Nothing more! And while I have fought, Rome has grown fat and diseased. I did this. And nothing can change the fact that Rome is far away and we shouldn’t be here.”\n\n“But Caesar . . .” Maximus started, but Marcus interrupted him.\n\n“Don’t call me that,” he said. “We have to talk together now. Very simply. Just as men. Can we do that?”",
        },
        picture(
          3,
          "marcus-and-maximus-tent",
          "Marcus Aurelius sits at his map table and asks Maximus to become Protector of Rome.",
        ),
        {
          text: "“Forty thousand of my men are out there now, freezing in the mud,” said Maximus. “Eight thousand are wounded and two thousand will never leave this place. I won’t believe they fought and died for nothing.”\n\n“What do you believe, Maximus?”\n\n“That they fought for you—and for Rome,” he replied.\n\n“And what is Rome, Maximus? Tell me.”\n\n“I’ve seen too much of the rest of the world and I know it’s cruel and dark. I have to believe that Rome is the light.”\n\n“But you have never been there,” said Marcus. “You have not seen Rome as it is now.”\n\nMaximus had heard stories about Rome. People in the cities were hungry and food prices were much too high. Some Romans had become very rich, but most were poor. Bridges, roads, and ports all needed repairs, while tax money went into the pockets of the rich. There were many things wrong at the heart of the enormous empire.\n\n“I am dying, Maximus. And I want to see that there has been some purpose to my life.” Marcus sat down again. “It’s strange. I think more about the future than the present. How will the world speak my name in future years?” He held out his hand to Maximus, who took it and came to sit next to Marcus.",
        },
        {
          text: "“You have a son,” said the Emperor. “You must love him very much. Tell me about your home”\n\n“The house is in the hills above Trujillo,” Maximus began. “It’s a simple place, pink stones that warm in the sun. There’s a wall, a gate, and a small field of vegetables.” Maximus looked up and saw that the old man had closed his eyes as he listened. He was smiling. “Through the gate are apple trees. The earth is black, Marcus. As black as my wife’s hair. And we grow fruit and vegetables. There are wild horses near the house—my son loves them.”\n\n“How long is it since you were last home?”\n\n“Two years, two hundred sixty-four days—and one morning.”\n\nMarcus laughed. “I am jealous of you, Maximus. Your home is good—something to fight for. I have one more duty to ask of you before you go home.”\n\n“What would you like me to do, Caesar?”\n\n“Before I die, I will give the people a final gift. An empire at peace should not be ruled by one man. I want to give power back to the Senate.”\n\nMaximus was shocked. “But sir, if no one man holds power, all men will reach for it”\n\n“You’re right. That is why I want you to become the Protector of Rome. Give power back to the people of Rome.” Maximus said nothing. “You don’t want this great honor?”\n\n“With all my heart, no.”\n\n“That is why it must be you,” Marcus replied.\n\n“But what about Commodus?”\n\n“Commodus is not a good man. I think you already know that. He must not rule. You are more of a son to me than he is.” Marcus stood up. “Commodus will accept my decision—he knows the army is loyal to you.”\n\nA piece of ice struck Maximus’s heart. “I need some time sir” he said.\n\n“Of course. By sunrise tomorrow I hope your answer will be yes. Now let me hold you as a son.” Marcus put his arms around Maximus.",
        },
        picture(
          3,
          "maximus-and-lucilla",
          "Maximus meets Lucilla outside the Emperor’s tent in the cold evening air.",
        ),
        {
          text: "Maximus left the Emperor’s tent feeling anxious. One more duty, one he did not want—but could he refuse? He was a loyal soldier, loyal to Rome and to Caesar. He stood outside the tent trying to think clearly. Suddenly, there was a voice behind him.\n\n“You are my father’s favorite now.”\n\nMaximus turned and saw Lucilla. As their eyes met, a shock of emotion ran through them both.\n\n“It was not always true,” said Lucilla.\n\n“Many things have changed since we last met,” said Maximus, and he turned to walk away.\n\n“What did my father want with you?”\n\n“To wish me luck, before I leave for Spain,” he replied.\n\n“You’re lying,” said Lucilla. “I could always tell when you were lying. You’re not very good at it.”\n\n“I was never as good as you, my lady.”\n\nLucilla did not try to deny it. Again, Maximus tried to leave.\n\n“Maximus, please . . . is it really so terrible to see me again?”\n\n“No, I’m sorry. I’m tired from battle,” he said.\n\n“And you’re upset to see my father so weak. Commodus expects our father to name him in a few days as the next Caesar. Will you be as loyal to him as you have been to Marcus?”\n\nThis was a difficult question, but Maximus never forgot that he was talking to one of the royal family.\n\n“I will always be loyal to Rome,” he said.\n\n“Do you know I still remember you when I speak to the gods?” said Lucilla, smiling.\n\n“I was sorry to hear of your husband’s death, I understand you have a son.”\n\n“Yes,” said Lucilla. “Lucius. He’s almost eight years old.”\n\n“I, too, have a son who is eight years old.”\n\nThey smiled at each other again.\n\n“I thank you for your kind thoughts,” said Maximus, and then he walked slowly back to his tent. Lucilla watched him go. Her thoughts were confused, and her emotions reminded her that she had once loved this man.",
        },
        {
          text: "Maximus sat in front of a low table in his tent. On the table were small wooden figures of his family—parents and grandparents. In the center, protected by the others, were the two smallest figures. These were his wife and child.\n\nAs he looked at his family, he tried to imagine what his father or grandfather would do in his situation. What would they decide? How would they advise him? He picked up the figure of his wife and kissed it.\n\n“Cicero,” he called out. Behind him, his servant Cicero appeared and gave him a drink. “Do you ever find it difficult to do your duty?” Maximus asked him.\n\nCicero, a tall, thin man with long hair, thought about the question for a few seconds. “Sometimes I do what I want to do, sir,” he said. “The rest of the time I do what I have to do.”\n\nMaximus smiled. “We may not be able to go home,” he said, sadly.",
        },
        picture(
          3,
          "commodus-murders-marcus",
          "Commodus holds his weeping father Marcus Aurelius close in the dark tent until he stops breathing.",
        ),
        {
          text: "Marcus Aurelius sat in his great tent, lit only by the light of a fire, and prepared himself to tell Commodus of his decision. Finally, he said, “You will do your duty for Rome.”\n\nCommodus stood in front of him, proud and tall, waiting to hear his father name him as the next Caesar. “Yes, Father,” he said.\n\n“But you will not be Emperor,” Marcus said.\n\nCommodus froze as his future suddenly disappeared. “Who will take my place?” he asked.\n\n“My power will pass to Maximus, to hold until the Senate is ready to rule. Rome will be a republic again. I can see that you are not happy, my son . . .”\n\n“You break my heart,” Commodus said. “I have tried to make you proud . . . but I could never do it. Why do you hate me so much? I only wanted to be your son, but I was never quite good enough.” Marcus put his arms around his son, and Commodus cried. “Why does Maximus deserve this instead of me? Why do you love him more than me?”\n\nHis voice grew louder as he held his father’s head tighter and tighter. Marcus could not breathe. He began to move, trying to get away, but Commodus held his father’s face close against his chest. His strength was too great; Marcus could not escape. Commodus did not relax until he felt his father’s body drop in his arms.\n\nHe placed him on the bed, dead. “You didn’t love me enough,” he said softly.",
        },
        {
          text: "Quintus woke Maximus in the middle of the night. Maximus realized immediately that there was trouble.\n\n“The Emperor needs you,” Quintus said. “It’s urgent.”\n\n“What is it?” Maximus asked.\n\n“They did not tell me,” said Quintus.\n\nThey hurried to Marcus’s tent together. At the entrance, the guards let them through without a word.\n\nInside, Maximus saw Commodus first. His face was white but showed no emotion. Lucilla stood in a corner of the tent, looking down at the floor. Then Maximus saw Marcus, lying on his bed. He knew immediately that he was dead.\n\n“How did he die?” he asked.\n\n“In his sleep,” said Commodus. “The doctors say there was no pain.”\n\nMaximus looked at Lucilla, but she turned away. He walked to the bed, bent over Marcus, and kissed the top of his head. Then he stood and faced Commodus. Commodus looked back at him and held out his hand.\n\n“Your Emperor asks for your loyalty,” he said. “Take my hand, Maximus.” Maximus understood the situation exactly. He knew, without a doubt, that Commodus had killed his father. “I shall only offer it once,” said Commodus.\n\nMaximus walked past him and out of the tent. Quintus already had his orders from the new Caesar. Commodus looked across at him and he followed his general out into the night.\n\nLucilla bent over her father and kissed him. Then she turned to her brother. Their eyes met. She hit his face twice, hard. He stepped back, shocked. Then she took his right hand, lifted it to her lips, and kissed it.\n\n“I greet you, Caesar,” Lucilla said without emotion.",
        },
        {
          text: "Back in his own tent, Maximus called to Cicero. “I must talk to the senators,” he said. “Wake Gaius and Falco! I need their advice.”\n\nQuintus arrived just then, and caught the servants arm to stop him. “Maximus, please be careful . . .”\n\n“Careful? The Emperor was murdered!” said Maximus.\n\n“No,” said Quintus. “The Emperor died in his sleep.”\n\nMaximus looked toward the entrance of the tent and saw four royal guards with their swords ready. They came in and quickly tied his hands and arms.\n\n“Please don’t fight, Maximus,” said Quintus. “I’m sorry . . . Caesar has spoken.”\n\nMaximus understood. Quintus was a soldier, and his orders had come from the top. He had to obey.\n\n“Quintus . . . promise me you’ll look after my family” said Maximus.\n\n“Your family will greet you in the next world,” Quintus said, quietly.\n\nMaximus jumped at him in anger. One of the guards hit the prisoner on the back of the head with the handle of his sword and Maximus fell to the ground.\n\n“Take him as far as the sunrise and then kill him,” said Quintus.",
        },
        picture(
          3,
          "maximus-escapes-execution",
          "Maximus catches the executioner’s sword in the forest at dawn.",
        ),
        {
          text: "It was nearly sunrise, and the five horses on the forest road had not passed anybody for several hours. Here there was nothing—no help, no hope.\n\n“All right, this is far enough,” said Cornelius, the oldest of the guards and their leader. “Take him down there. No one will ever find him.”\n\nTwo of the guards climbed from their horses and pulled Maximus from his horse. His hands were still tied in front of him. Cornelius searched in his bag for something to eat. He would make sure the orders from Caesar were obeyed but he did not want to have Roman blood on his hands. The other man, Salvius, stayed with the three horses.\n\nThe two guards led Maximus down the hill. They thought he had given up the fight, but he was like a cat watching a mouse. He could see they were young and their armor was still new. These were royal guards—they almost never left Rome and they did not usually go into battle. They were not experienced fighters.\n\n“This is good enough,” said one of them. “On your knees.”\n\nBehind Maximus, one of the guards was ready with his sword to cut off his head. The second guard stood facing Maximus.\n\nMaximus sunk to his knees and closed his eyes. As the sword came down, he turned very quickly and caught it between his hands. Then he brought the handle of the sword up into the guards face. In the next second he turned again and struck the sword through the other guard. As he got to his feet and turned back to the first man, he saw his chance and pushed the sword through his body.",
        },
        {
          text: "On the road above, Cornelius and Salvius were waiting on their horses. They heard a cry from below, and then it was quiet again. Cornelius sent Salvius down to make certain Maximus was dead. The guard rode down the hill but saw nothing of his friends. Suddenly, he felt there was someone behind him. He turned in time to see Maximus’s sword as it flew through the air toward him and landed in his chest. He fell to his death.\n\nCornelius was still on his horse, eating his bread and meat. He heard some noises below, moved across the road, and looked down into the trees. With no sound at all Maximus came onto the road behind him.\n\n“Guard!” he shouted.\n\nCornelius turned around and rode toward Maximus at full speed, his sword ready. As they met, Maximus struck his sword upward and back. It cut right through Cornelius’s body. Cornelius fell off his horse and lay down to die.\n\nBut Maximus had also been wounded, with a deep cut to his shoulder from Cornelius’s sword. He fought the pain and moved toward the horses.",
        },
      ],
      // ANSWER
      questions: [
        {
          question:
            "What final gift did Marcus Aurelius want to give to the Roman people?",
          options: [
            {
              option:
                "He wanted to give power back to the Senate so Rome would be a republic again.",
              isCorrect: true,
            },
            {
              option:
                "He wanted to build a great new arena in the center of the city.",
            },
            {
              option:
                "He wanted Commodus to rule together with his sister Lucilla.",
            },
          ],
        },
        {
          question:
            "How did Commodus react when Marcus told him he would not be Emperor?",
          options: [
            {
              option:
                "He held his father tightly against his chest until the old man stopped breathing.",
              isCorrect: true,
            },
            {
              option:
                "He smiled calmly and offered his loyalty to General Maximus.",
            },
            {
              option:
                "He left the royal tent and rode immediately back to Rome.",
            },
          ],
        },
        {
          question:
            "How did Maximus escape when the guards took him into the forest to kill him?",
          options: [
            {
              option:
                "He caught the executioner’s falling sword between his hands and killed the guards.",
              isCorrect: true,
            },
            {
              option:
                "Quintus arrived on horseback with forty Roman soldiers to rescue him.",
            },
            {
              option:
                "Lucilla paid the guards with gold coins to set him free.",
            },
          ],
        },
      ],
    },
    {
      id: "chapter-4",
      title: "Chapter 4 · A Prisoner Again",
      // LISTEN
      prose: [
        {
          text: "Maximus rode fast through the German forests on Cornelius’s horse. He was leading one of the other horses behind him. He had put a cloth around the cut in his shoulder, but it was bad and gave him a lot of pain. Blood ran down his arm as he rode, but he did not have time to stop.\n\nBy the middle of the day he had crossed into the east of France. He rode his horse as hard as he could—he had to get home before it was too late.\n\nInto the night he continued riding, not stopping for water, food, or rest. He saw nothing as he passed through the country and he remembered nothing. He could only think that time was passing so quickly. He became hot and tired and decided to throw off his armor. His horse was also tired, and he knew it could not go much further. He changed horses and continued his urgent flight toward Spain and the faraway hills above Trujillo.",
        },
        picture(
          4,
          "maximus-rides-to-spain",
          "A wounded Maximus races his horse through the mountains toward his home in Spain.",
        ),
        {
          text: "In the light of early day, the Spanish hills around the farm and house were unbelievably beautiful.\n\nAn eight-year-old boy with dark hair was in a field beside the pink stone house. He was training a wild horse, making it walk around the field. A beautiful, black-haired woman watched her son working with the horse and smiled. He would have a fine riding horse by the time his father returned.\n\nThe boy stopped—he saw something. Over a hill he could just see a battle flag, coming in their direction. He shouted with excitement and happiness and ran out of the field. He ran toward the flag, calling, “Father! Father!”\n\nThe woman, too, looked toward the flag. But there was something about it that worried her. Something was not right, and she suddenly felt anxious.\n\nThe boy continued to run along the road. Soon soldiers appeared over the hill. But they were not the Roman soldiers he expected to see. He slowed down, then stopped, confused. Twenty royal guards were riding down the road, and his father was not among them. He searched their faces again, looking for his father, hoping.\n\nBehind him his mother started shouting out his name. The horses suddenly came faster, riding over the small boy and crashing him into the dirt of the road. Then they rode straight toward his screaming mother.",
        },
        picture(
          4,
          "ruins-of-the-farm",
          "Maximus weeps over the burnt ruins of his Spanish home and buries his family.",
        ),
        {
          text: "At the hills turned pink and gold with the sunset, a rider raced for his life killing the horse under him. His shoulder was bleeding badly He came to the top of a long, low hill and stopped. There was a line of thick, black smoke in the distance and he tried to see where it was coming from. With a cry of pain he forced the horse forward, racing down the far side of the hill. Would he arrive in time?\n\nMaximus’s worst dream did not equal the sight in front of him. His family home and farm were burning, completely destroyed. The wheat and the apple trees were burnt black, and smoke still curved upward from the last stones of his house. Two pink stone chimneys were left standing—nothing else.\n\nHe stopped the horse violently. It fell over onto its side and Maximus was thrown off. His stomach was sick with fear. He knew now what he would find.\n\nHe stopped before the field of vegetables, looked up, and forced himself to breathe. There, hanging on ropes, were the burnt bodies of his wife and son. There was almost nothing left of them. He reached up with both hands to touch his wife’s feet. A terrible scream came from him, and he sank to the earth. His world was now dead.",
        },
        {
          text: "Maximus dug one deep hole in the black earth on the hillside for his wife and son. He pushed the earth back over their broken, burnt bodies and cried. Me looked down toward the ruin of the house he had built, to the dead apple trees.\n\nHe spoke to his loved ones through his tears. “Lie in the shadow of the trees, my loves, and wait for me there . . .”\n\nHe fell onto the earth beside them.\n\nThey came because they had smelled the smoke in the air. Fire meant there was something to be found and taken.\n\nThese were Spanish thieves, and their chief was a big mountain man with a black beard. They found the man lying dead on the black earth. Hands touched his shoes—expensive, leather shoes. Other hands moved over his soldiers clothes—fine, dark red cloth.\n\nSuddenly, the dead man moved. The hands on his body stopped. Something was said in a strange language. Everyone waited.\n\nThe big man on the ground did not move again. The chief made a sign to his men, and the hands roughly took hold of Maximus and pulled him away.",
        },
        picture(
          4,
          "slave-market-morocco",
          "Proximo inspects Maximus and Juba in the desert slave market of Morocco.",
        ),
        {
          text: "Days and nights passed, and for Maximus it was like a never-ending feverish dream. Terrible pictures crossed his mind as he lay close to death in the open carriage they had thrown him into. He dreamed of wild animals, close to his face . . . then he was on a ship, traveling across water. A large African man smiled down at him . . . he saw views of the desert . . . far-away mountains . . . heard shouts in a strange language. It was hot, too hot to breathe . . .\n\nMaximus’s eyes opened slowly. Centimeters away from his face was a wild tiger—and this one did not go away when he closed his eyes and opened them again.\n\nHe looked around and realized that he was one of several men chained together in a dirty slave carriage. There were small windows at the front and back and on both sides. He looked through one of the windows and saw other carriages traveling with them. Wild animals in chains were walking along with them, some close to the window that he was looking through. He fell back onto the floor, thinking, “This must all be a terrible dream.”\n\nWhen Maximus woke again, he saw twelve slaves, all chained together, all looking at him. Outside the carriage he could hear men talking in a language he did not understand. Someone was looking down at him, a big African man.\n\n“Juba,” said the African, giving his name. He, too, was chained.\n\nMaximus moved with great pain and saw that the sword wound on his shoulder was worse than he had realized. Juba was putting something on the wound. Maximus fell back again and slept.\n\nWhen he woke again, the African was still with him. “You see?” he said. “Now your arm is getting better—it’s clean.” He put his finger gently on the wound. “Don’t die,” said Juba. “They’ll feed you to the tigers. They’re more expensive than we are.”\n\nMaximus stared at him, and Juba looked down with a small smile on his lips.",
        },
        {
          text: "The desert heat of Morocco was not like anything that Maximus had known. The hot air made breathing difficult. He did not care about breathing, though. Maximus did not care about anything.\n\nAll around him men were standing in the sand in a slave market. The buyers walked slowly around, looking at the men and touching them. There was a man with a black beard standing near them, calling out to tell people about his slaves.\n\nMaximus stood with the others, looking far away, beyond the people and the market. Physically, he was getting better with Juba’s help. But nobody could help the darkness inside him. He did not even care about his own life. Maximus the Roman General, Maximus the farmer and husband was already dead.\n\nAcross the market square Aelius Proximo sat in a small, dirty café and watched everything with interest. Proximo was a large man with big, blue eyes and white hair and beard. He looked like a man who enjoyed the good things in life. He drank his tea slowly, as a man measured his feet for new shoes. Two slave girls sat beside him.\n\n“Proximo, my friend!” said the man with the black beard. Proximo recognized the man immediately and turned away. “Every day you are here is a great day,” the man said, smiling. He came to sit with Proximo. “And today is your lucky day”\n\nProximo caught hold of his arm and held it tight. “It wasn’t my lucky day the last time you sold me some animals. They’re no good—they only run around and eat. Give me my money back!”\n\nThe slave-seller tried to pull his arm away. “I’ll give you a special price today—because you are unhappy. Just for you. Come and see the new tigers.”\n\nProximo let him go and followed him across the square. “Look at this one,” said the man. “Isn’t he a beauty?”\n\nProximo looked at the tigers through the bars. “Do they fight?” he asked.\n\n“Of course! For you, my special price, only eight thousand.”\n\n“For me,” said Proximo, “four thousand. That’s my special price.”\n\n“Four? I have to eat . . .”\n\nProximo looked around at the group of men in chains. “Do any of them fight?” he said. “There’s a contest soon.”\n\n“Some are good for fighting, some for dying. You need both.”\n\nProximo walked over to Juba. “Get up,” he commanded the big African.\n\nJuba lifted his head and looked at him. He got up slowly. Proximo looked at him carefully. He turned over Juba’s hands and felt the hard skin.\n\nThen he moved on to Maximus. He saw the wound on his arm and then he saw the mark just above it—the letters “SPQR.” Proximo knew that they meant Senatus Populusque Romanus: The Senate and the Roman People.\n\n“A soldier,” said Proximo. “Did you run away?” he asked Maximus. But Maximus said nothing.\n\n“Probably,” said the slave-seller. “They say he’s a Spaniard.”\n\nProximo walked on and looked at the others. “I’ll take six—a thousand for all of them,” he said. His servant handed him a small brush with red paint on it.\n\n“A thousand!” the slave-seller cried. “The African alone should cost two thousand.” He whispered to Proximo, “Turn your back on him, he’ll kill you.”\n\n“These slaves are no good,” said Proximo, as he walked away. “Wait, wait . . . we can discuss the price.”\n\nProximo made a mark in red paint on the chests of the slaves he had chosen. “I’ll give you two thousand,” he said, “and four for the animals. But it will be five thousand for an old friend.”\n\nThe slave-seller thought for a second and then accepted.\n\n“But those tigers have to fight,” said Proximo.\n\n“Don’t feed them for a day and a half,” said the slave-seller, “and they’ll eat their own mothers.”\n\n“Interesting idea,” said Proximo, as he walked away.\n\nHis servants pulled the chains tied to Juba, Maximus, and the others, and they were led away.",
        },
        {
          text: "Proximo’s carriages arrived in a crowded, Moroccan port city. Maximus and Juba sat together with twelve other new slaves. One was a small, very frightened Greek man. He was probably a teacher or a writer. He was definitely not a fighter.\n\nThe carriage of slaves was followed by several others carrying wild animals—including the tigers. Most of the chained men looked back at the tigers from time to time, not with interest but with fear. They knew what a hungry tiger could do, and they guessed why they and the animals had been bought together.\n\nThey drove through some large iron gates. There was no sign on the gates or on the buildings inside, but everyone in the city knew the place as Proximo’s School. It was not a place to learn Latin, Greek, or mathematics. It was a school where men learned how to fight—to live one more day in the face of death. It was a gladiator school.\n\nProximo’s school was like a castle prison. In the center was a square. On one side were the cages for the animals, and on the opposite side the human prisoners were kept.\n\nMaximus and the other new slaves were pushed into their prison, and the doors crashed shut behind them. Maximus noticed the guards. They all carried short swords and some also had arrows or spears.\n\nAt the far end of the square a group of about ten men were training. “Battle practice,” thought Maximus. “Like Commodus.”\n\nA very big man was teaching two new gladiators how to throw a spear. They were trying to hit a picture of a man, but they were not very good. Both students missed it. The teacher threw his spear and hit the picture in the stomach.\n\n“Haken,” said a voice from behind, naming the teacher.\n\nMaximus turned to see Proximo, who was admiring Haken’s strength. He and Maximus stared at each other.\n\n“Spaniard . . .” Proximo said, naming Maximus. Then he moved along the line, naming each new slave. “Thief . . . murderer . . .”\n\nSuddenly, he stopped and smiled. “Proximo!” he said. “Anyone know the meaning of that? ‘Nearest.’ ‘Dearest.’ ‘Close to.’ I am Proximo. I shall be closer to you in the next days than your own mothers were. I did not pay good money to buy you,” Proximo said. “I paid to buy your death. You may die alone, in pairs, or in groups—who knows? Many different ways with just one ending.” He walked around his new slaves, enjoying himself. “And when you die—and you will die—the sound of cheering will send you to the next world.”\n\nProximo raised his hands and stretched them out to the group of slaves. “Gladiators, I salute you,” he said.",
        },
      ],
      // ANSWER
      questions: [
        {
          question:
            "What terrible sight did Maximus find when he arrived at his farm in Spain?",
          options: [
            {
              option:
                "His house was burnt black and the bodies of his wife and son were hanging on ropes.",
              isCorrect: true,
            },
            {
              option: "His family had escaped safely to a neighboring village.",
            },
            {
              option:
                "The farm was empty because his wife had traveled to Rome.",
            },
          ],
        },
        {
          question:
            "Who helped Maximus survive when he was chained in the slave carriage?",
          options: [
            {
              option: "Juba, a big African man who cleaned his shoulder wound.",
              isCorrect: true,
            },
            {
              option: "A Roman doctor sent secretly by Princess Lucilla.",
            },
            {
              option: "A Spanish merchant who recognized him as a general.",
            },
          ],
        },
        {
          question: "Why did Proximo buy Maximus in the Moroccan slave market?",
          options: [
            {
              option:
                "He recognized that Maximus had the SPQR mark of a soldier and could fight.",
              isCorrect: true,
            },
            {
              option: "He needed a farmer to work in his wheat fields.",
            },
            {
              option:
                "The seller gave Maximus to him for free with the tigers.",
            },
          ],
        },
      ],
      footnotes: [
        "SPQR: Senatus Populusque Romanus (The Senate and the Roman People).",
      ],
    },
    {
      id: "chapter-5",
      title: "Chapter 5 · New Gladiators",
      // LISTEN
      prose: [
        {
          text: "Proximo never missed training for the new boys. He could learn so much about them.\n\nThe more experienced gladiators trained against each other, working with swords and spears and with shields and armor.\n\nThe new ones were put together into a small arena in the center. One by one they were given heavy wooden swords and sent in to face the teacher. He had a similar sword.\n\nProximo watched from a short distance. Very quickly his trained eye could sort the new class into two groups. The fighters were marked with red paint, and the others with yellow.\n\nHaken enjoyed his job as gladiator teacher. He took great pleasure in knocking away the swords of his new students and then hitting them hard so they fell onto the dirt. It was soon Maximus’s turn to face Haken.\n\n“Spaniard,” Haken called to him.\n\nMaximus went forward slowly. Proximo watched more closely, to see what would happen.\n\nMaximus picked up the sword and stood facing Haken. Suddenly everyone, especially Haken, saw that this man was a fighter. There was something about the way he held the sword, the way he stood—but most of all there were his eyes. There was no doubt—he knew how to fight.\n\nMaximus lifted the sword and then dropped it to the ground. He seemed to be saying, “I could kill, but I choose not to.”",
        },
        picture(
          5,
          "haken-training",
          "The gladiator teacher Haken confronts Maximus with heavy wooden swords.",
        ),
        {
          text: "Haken was surprised. Was this an insult? He looked to Proximo for orders. Proximo made a sign to him to continue.\n\nHaken struck Maximus across the stomach. Maximus fell forward but then stood straight again and faced him.\n\nHaken looked again to Proximo, and again he was told to continue.\n\nThis time Haken struck Maximus across his wounded arm. Maximus almost fell to the ground but managed to stay on his feet. All the time he stared straight at Haken, who was becoming very angry. Maximus’s thoughts were clear: “I may be low, but I’m not as low as you. I won’t kill for sport”\n\nProximo found it very interesting. Haken lifted the sword again, ready to hurt Maximus really badly, but Proximo stopped him. “That’s enough for now” he said. “His time will come.” He looked behind him to the servant with the pots of paint. “Mark that one,” he said.",
        },
        {
          text: "In the heat of the late afternoon Haken, Juba, the Greek, and the other new gladiators sat on the ground in the shadows.\n\nMaximus lay by the wall to one side. He had a small, sharp stone and was using it to try to remove the letters SPQR from his arm.\n\nJuba called out to him, “Spaniard! Why didn’t you fight? We all have to fight.”\n\nMaximus did not answer.\n\nThe young Greek was very frightened. “I don’t fight,” he said. “I shouldn’t be here. I’m a secretary—I can write in seven languages.”\n\n“Good,” said Haken. “Tomorrow you can scream in seven languages.”\n\nThe other gladiators laughed.\n\nJuba moved closer to Maximus and watched him digging the stone into his skin. “Is that the sign of your gods?” he asked.\n\nMaximus did not answer.\n\nBehind them Haken was making fun of the Greek. “Maybe the secretary will be the one who wins his freedom,” he laughed.\n\n“Freedom!” the Greek replied. “What do I have to do?”\n\n“You go into the arena and you kill me,” Haken replied. “Then you kill him, and the African, and him, and a hundred more. And when there are no more men to fight, you’re free.”\n\n“I can’t do that,” cried the Greek.\n\n“No,” said Haken, suddenly serious, “but I can.” He looked from one gladiator to the next until his eyes rested on Maximus. Maximus stared back at him, his face like stone.",
        },
        picture(
          5,
          "chained-in-the-arena",
          "Maximus and Juba, chained together at the wrist, defend themselves against armed gladiators.",
        ),
        {
          text: "Proximo and his gladiators walked through the streets of the town on their way to the arena. Haken and the gladiators were chained together, and Proximo’s guards walked with them. They were all carrying short swords.\n\nThe arena was small. It was not like the enormous Colosseum in Rome, although it was there for the same reason—to entertain the people. This arena was just a circle of sandy ground with a lot of seats around it. But the seats were filled with people, and the people were expecting to see blood.\n\nMaximus and the other gladiators were taken to a small area behind the seats. Above them were Proximo’s seats, next to the seats of several other gladiator trainers. This special position gave the trainers a good view of the arena and they could also see the gladiators preparing to fight. They discussed their gladiators together before the contest started—who would live and who would die.\n\n“Has the African fought before?” one of the men asked Proximo.\n\n“No, first time.”\n\n“And that one?” he asked, pointing to Maximus. “Soldier?”\n\n“Him? He’s no good,” said Proximo. “But I have an idea” He called down to his guards. “Chain the Spaniard to the African.” he said.\n\nThe other man was not sure about Maximus. He liked the look of the Spaniard. “I think he’ll live through this fight, you think he’ll die,” he said. “Let’s put money on the result—a thousand?”\n\n“Against my own man? I don’t do that,” said Proximo.\n\n“And if I make it five thousand?”\n\nProximo thought about it. That was a lot of money.",
        },
        {
          text: "Proximo liked to see his new boys before they went to fight. A guard called for silence as he walked into the waiting area.\n\n“Some of you are thinking that you won’t fight,” Proximo said, “and some that you can’t fight. They all say that until they’re out there.” He pulled a sword down from a shelf. “Push this into another man and the crowd will cheer and love you. You may even begin to love them back.” He stuck the point of the sword in a table. “In the end, we are all dead men. Sadly, we cannot choose how. But we can decide how we accept that end, so we are remembered as men. You go out into the arena as slaves. You come back—if you come back—as gladiators.”\n\nOutside, the crowd was getting impatient. Before he left, Proximo walked down the line of men, saying who must be chained together. They were all put in teams of two—and it soon became clear that the method was to chain a “Red” to a “Yellow.” Each good fighter was with a certain loser.\n\nHaken was chained to the crying Greek secretary. Maximus—a “loser” because he had refused to fight Haken—was chained to Juba.",
        },
        {
          text: "Maximus turned to look at the closed door. From the other side they could hear the shouts of the crowd. Suddenly, Maximus bent down and picked up a little sand from the ground, then let it fall through his fingers. Juba watched him but did not understand. When Maximus stood up again, he looked different. He was ready for battle.\n\nOutside, the crowds were cheering and shouting. There was the sound of drums. Everyone stood anxiously waiting.\n\nSuddenly, the doors to the arena crashed open and sunlight poured in. For a few seconds the men were blinded by it. There were trained gladiators already in the arena, waiting, their swords and spears ready for killing.\n\nThe new gladiators ran out, some to immediate death. Side by side, their chain loose between them, Maximus and Juba ran out into the arena.\n\nIt was not a fair fight. The new men had only one small sword and no armor; the experienced gladiators had much better equipment.\n\nMaximus and Juba fought together. Juba was surprised to see that his partner—marked with the yellow of cowards—was fighting bravely. All the anger and pain inside Maximus had come out, and he was better than any man in the arena. He knew this was not his day to die, not like this.\n\nTogether they killed the first pair of gladiators. Others came to fight them and, for a second, Juba lost his sword as he attacked. Maximus pulled him clear of the other man’s sword and then struck the attacker hard. His sword point came out the man’s back. He and Juba worked together as a team. They were strong and fast, and many of the attacking gladiators were killed by them.\n\nHaken fought with great power. The Greek was soon killed, and Haken cut off the man’s hand so it was easier for him to move about in the arena.\n\nProximo watched everything closely.",
        },
        {
          text: "The crowd quickly realized that Juba and Maximus were a strong fighting pair and began to cheer them.\n\nSoon all the attackers were on the ground. Juba and Maximus looked around, and then at each other. But then, as they began to relax, one of the gladiators tried to get to his feet. They ran forward together and pulled their chain tightly around his neck.\n\nThe fighting had ended. The crowd were on their feet, cheering. Maximus looked at the many bodies around him, and then at the excited faces of the crowd. It made him sick that people were entertained by the sight of men killing other men. He walked toward the entrance and threw his sword into the crowd. It only made them cheer louder.\n\nProximo was pleased with the day’s work. He had lost a lot of money but he had found a new fighter.",
        },
      ],
      // ANSWER
      questions: [
        {
          question:
            "What did Maximus do when Haken gave him a wooden training sword?",
          options: [
            {
              option:
                "He lifted the sword and then dropped it to the ground, refusing to kill for sport.",
              isCorrect: true,
            },
            {
              option: "He struck Haken across the chest and knocked him down.",
            },
            {
              option: "He threw the wooden sword at Proximo on the wall.",
            },
          ],
        },
        {
          question:
            "How did Proximo pair the new gladiators for their first arena fight?",
          options: [
            {
              option:
                "He chained a good fighter marked with red paint to a certain loser marked with yellow.",
              isCorrect: true,
            },
            {
              option:
                "He put the strongest fighters together in teams of four.",
            },
            {
              option:
                "He allowed each man to choose his own friend as a partner.",
            },
          ],
        },
        {
          question:
            "How did Maximus and Juba win their first fight in the small arena?",
          options: [
            {
              option:
                "They fought together as a disciplined team and used their chain against the last attacker.",
              isCorrect: true,
            },
            {
              option:
                "They ran out of the arena gates while the guards were sleeping.",
            },
            {
              option:
                "They climbed into the spectators’ seats and hid among the crowd.",
            },
          ],
        },
      ],
      footnotes: [
        "Colosseum: The famous arena in Rome, used for gladiator contests.",
      ],
    },
    {
      id: "chapter-6",
      title: "Chapter 6 · Caesar’s Arrival in Rome",
      // LISTEN
      prose: [
        {
          text: "It was a special day in Rome, a holiday. Fifty black-armored royal guards marched down the main street of Rome, followed by hundreds of men on horses. Behind them came the royal carriage. Commodus, the new Emperor of Rome, was coming home.\n\nHis sister Lucilla was sitting next to him. Another fifty guards marched behind them. Close to the royal carriage, on a beautiful black horse, rode Quintus, the new Commander of the Royal Guards.\n\nCommodus had told the Senate that he was now the Commander of the Roman Army, and that the army was loyal to him. Many senators doubted it, but there was no one in Rome with enough power to take control. And so nothing could stop Commodus.\n\nThe people had been told that their new Emperor would arrive in Rome on this date, at this time. The city was cleaned up and purple flags were hung outside the most important buildings. The citizens of Rome lined the streets at the time he was expected.\n\nThe crowd was not very big and it was not very enthusiastic. They cheered, but not loudly. Commodus was young and had no experience, but the people could forgive that. They were more worried about the stories they had heard—that Commodus was selfish and cruel. He was not his father, and they had loved Marcus Aurelius. Commodus had much work to do to make himself popular and win the support of the people.",
        },
        picture(
          6,
          "commodus-arrival-rome",
          "Commodus arrives in Rome in his royal carriage, greeted on the Senate steps by Gracchus and senators.",
        ),
        {
          text: "Ahead, on the steps of the Senate, a group of senators stood waiting: Falco, Gaius, and Gracchus were among them. Lucius, Lucilla’s eight-year-old son, was standing with them.\n\nSenator Gracchus, a white-haired man in his sixties, was not happy about the new Emperor. “He is entering Rome like a hero—but what has he ever done?” he said.\n\n“Give him time, Gracchus,” Falco answered. “He’s young. I think he could do very well.”\n\n“For Rome?” asked Gracchus. “Or for you?”\n\nFalco turned to Lucius. “It’s a proud day for all of us, isn’t it, Lucius?” he said. “I’m sure Senator Gracchus never thought he’d live to see such a day.”\n\nLucius watched as the royal carriage came closer, then ran down the steps when it arrived. He jumped up into his mother’s arms and she held him tight and kissed him.\n\nCommodus raised his arm in salute to the crowd, but he could see that the crowd was small and the cheering was only polite.\n\n“Rome greets her new Emperor,” Falco said. “Your loyal people are here to welcome you, sir.”\n\n“Thank you, Falco,” replied Commodus, “for bringing out the loyal people. I hope they weren’t too expensive.” He turned to Gracchus. “Ah, Gracchus,” he said. “The friend of Rome.”\n\n“We are happy that you are home, Caesar,” Gracchus said. Then he became more serious. “There are many problems that need your attention.”",
        },
        picture(
          6,
          "commodus-and-senators-palace",
          "Commodus argues with Senator Gracchus in the royal palace while Lucilla watches.",
        ),
        {
          text: "In the royal palace Commodus was meeting with the senators. He was following his sister’s advice and listening to them patiently.\n\nSenator Gracchus had a list of problems in the city. He was anxious that Commodus look at them without delay. “. . . and here are some suggestions from the Senate—ideas for solving the problems,” he said.\n\nCommodus walked around the room, losing interest. Lucilla listened carefully—and watched her brother.\n\nFinally, Commodus could not listen any longer. “You see Gracchus, this is exactly the problem,” he interrupted. “My father spent too much time listening to the Senate, and the people were forgotten.”\n\n“The Senate is the people, Caesar,” said Gracchus. “Chosen from among the people, to speak for the people.”\n\n“I doubt many of the people eat as well as you do, Gracchus. Or have the beautiful home you have, Gaius. I think I understand my own people “ Commodus said.\n\n“Would Caesar kindly teach us, from his own great experience?” replied Gracchus.\n\n“I call it love, Gracchus. I am their father. The people are my children,” said Commodus. He was getting angry.\n\nLucilla stepped forward. “Senators, my brother is very tired,” she said. “Please leave your list with me. Caesar will do everything that Rome needs.” She called for a slave to show them out.\n\nThe senators left, but they were not pleased. It was not a good start for the new Emperor. When they had gone, Lucilla turned to Commodus. “The Senate can be useful,” she said.\n\n“How?” he replied. “They only talk “ He moved to a window and looked out over the great city. “It should be just you, and me, and Rome.”\n\n“There has always been a Senate . . .” said Lucilla.\n\n“Rome has changed,” he answered. “It takes an emperor to rule an empire.”\n\n“Of course, but leave the people their traditions.”",
        },
        {
          text: "It had been a “tradition” for the last two hundred years to believe that the Senate ruled Rome, through the Emperor. But everyone knew the real situation. The army held the political power in Rome, and the real ruler was whoever the army was loyal to.\n\nCommodus’s thoughts were moving ahead. “All the years of my father’s wars gave the people nothing—but still they loved him. Why? They didn’t see the battles. They knew nothing of the people we fought and killed, or their countries,” he said.\n\n“They care about the greatness of Rome,” said Lucilla.\n\n“And what is that? Can I touch it, see it?”\n\n“It’s an idea. It’s something they want to believe in,” said Lucilla.\n\nCommodus was suddenly excited. “I’ll give them something to believe in—I’ll give them great ideas. And they’ll love me for it,” he said, raising his arms to the sky. “I will give them the greatest ideas, the most wonderful Rome ever!”",
        },
        {
          text: "There were artists at work in the streets, painting enormous pictures on walls. Their pictures showed scenes of gladiators and wild animals fighting, and the sand on the floors of the arenas was red with blood. Crowds stood and stared, watching as the pictures were completed. This was the start of the advertising for Commodus’s new idea.\n\n“Games!” Gaius complained to Gracchus and a group of other senators as he joined them in a café. “One hundred and fifty days of games!”\n\nThe senators watched the wall painters working outside the café.\n\n“He’s smarter than I thought,” said Gracchus, quietly.\n\n“Smart?” said Gaius. “All of Rome would laugh at him if they weren’t so afraid of his guards. You can’t really think that the people will forget Rome’s problems and sit back to enjoy these games?” he asked. “It’s completely mad.”\n\n“I think he knows what Rome is,” Gracchus replied. “He will give them magic, and then they’ll have something else to think about. He will take their lives, and he will take their freedom. And still they will shout and cheer.” He shook his head, sadly. “The beating heart of Rome isn’t in the walls of the Senate. It’s on the sand of the Colosseum. He will give them death. And they will love him for it.”\n\nThe other senators knew he was right. It was a lesson from history. But they did not know that Commodus was planning better and longer games than any emperor before him. And it was all for one reason. Commodus knew he had no choice. He and the Senate did not agree about anything and he could not be certain of their support. So he had to look beyond the Senate and go straight to the people for his power. The games were the key. As Lucilla had said, the people must have their traditions. And he would not deny his citizens their traditional games.\n\nSitting behind the senators in the café, with his back to them, was a small man. None of the senators noticed him, but he was close enough to hear everything they said. The face of the listener was quite ordinary, except that his right eye was missing. He did not see well with only one eye, but he could hear perfectly and he had a good memory He was able to collect a lot of information and he was paid well to repeat it to other ears.",
        },
      ],
      // ANSWER
      questions: [
        {
          question:
            "How did the citizens of Rome greet Commodus when he entered the city?",
          options: [
            {
              option:
                "The crowd was small and unenthusiastic, and the cheering was only polite.",
              isCorrect: true,
            },
            {
              option:
                "Fifty thousand citizens threw flowers and carried him through the streets.",
            },
            {
              option:
                "The people locked their doors and refused to come into the street.",
            },
          ],
        },
        {
          question:
            "Why did Commodus plan one hundred and fifty days of gladiator games?",
          options: [
            {
              option:
                "He wanted to win the love and support of the people directly, over the Senate.",
              isCorrect: true,
            },
            {
              option:
                "Marcus Aurelius had left written orders demanding two years of contests.",
            },
            {
              option:
                "Senator Gracchus insisted that games were the best way to govern.",
            },
          ],
        },
        {
          question:
            "Who was sitting behind the senators in the café listening to their talk?",
          options: [
            {
              option:
                "A small one-eyed man who was paid to collect information for Falco.",
              isCorrect: true,
            },
            {
              option:
                "General Maximus in disguise after escaping from North Africa.",
            },
            {
              option: "Quintus looking for soldiers loyal to the old republic.",
            },
          ],
        },
      ],
    },
    {
      id: "chapter-7",
      title: "Chapter 7 · The Spaniard and the Crowd",
      // LISTEN
      prose: [
        {
          text: "Crowds of people came down the hillside from their small houses above the Moroccan town. They were all going toward the arena, hoping to put a little excitement into their difficult lives.\n\nMaximus’s arm, now without the letters SPQR, was covered with an arm guard. He had earned the extra protection of armor because of his brave fighting. He bent and picked up some dirt from the ground, watched it disappear through his fingers, and walked quickly toward the entrance to the arena. Proximo walked with him.\n\n“You just kill, kill, kill!” Proximo shouted at Maximus. “You make it look too easy. The crowd wants a hero, not just someone cutting up meat. We want them to keep coming back. Don’t kill so quickly—take more time!” The cheers of the crowd grew louder as they got closer to the arena. “Give them an adventure to remember!” Proximo shouted above the noise. “Fall to one knee—they’ll think you’re finished. Then force yourself to your feet—our hero!” He was rushing along to keep up with Maximus. “Remember, you’re an entertainer!”\n\nWithout a word to Proximo, Maximus walked out into the arena. There was a cheer immediately. He was a known fighter now, and the Moroccans knew they were going to see some real action.\n\nOut in the bright sunlight, six fighters waited. Maximus looked at them and decided immediately on his method of attack. He chose the strongest and most confident man first. When that man went down, the others would know they had no chance. He cut them down, one by one, his sword striking through their bodies with great speed. It was all finished in a few minutes.\n\nThe crowd stood and cheered. They shouted, “Spaniard! Spaniard!”\n\nProximo got up from his seat and walked out.",
        },
        picture(
          7,
          "maximus-are-you-not-entertained",
          "Maximus throws his sword toward the crowd after killing six gladiators in minutes.",
        ),
        {
          text: "Maximus dropped his arm to his side, stepped over a body, and walked back toward the exit. He picked up a sword from the sand and threw it into the crowd. As it fell to the floor, the screaming crowd grew silent, watching and waiting.\n\n“Are you not entertained?” Maximus shouted at them. “Is this not why you came?” He threw down his own sword and walked out of the arena gates and back to the prison area.\n\nIn the cool of the evening, Maximus and Juba stood inside the gates of Proximo’s school. They looked out over the desert to the mountains in the distance.\n\n“My country—it’s somewhere out there,” Juba said. “My home. My wife is preparing food and my daughters are carrying water from the river. Will I ever see them again? I think not.”\n\n“Do you believe you’ll meet them again—after you die?” Maximus asked.\n\n“I think so,” Juba said. “But I will die soon. They will not die for many years.”\n\n“But you would wait for them.”\n\n“Of course,” Juba said.\n\n“I almost died, coming here,” said Maximus. “You saved me. I never thanked you” Maximus looked at Juba, and there was pain in his eyes. “Because my wife, and my son, are waiting for me.”\n\nJuba understood. “You’ll meet them again,” he said. “But not yet, yes?” He laughed. This team was not ready for death.",
        },
        picture(
          7,
          "proximo-shows-wooden-sword",
          "Proximo shows Maximus the small wooden sword given to him by Marcus Aurelius.",
        ),
        {
          text: "Later that evening, two guards came to find Maximus. They took him to Proximo.\n\n“Ah, Spaniard,” he said, sending the guards away. “It worries me that although you’re good, you could be better. You could be the greatest.”\n\n“You want me to kill. I kill,” Maximus said. “That’s enough.” He turned to walk out.\n\n“Enough for a small Moroccan town like this,” Proximo called after him. “But not for Rome.”\n\nMaximus stopped. “Rome?” he said, suddenly interested.\n\n“My men have just brought the news,” Proximo said. “The young Emperor has arranged some games in honor of his dead father, Marcus Aurelius. It’s strange to think that I had to leave my school in Rome years ago because his father stopped all gladiator contests. But his day has ended now.”\n\n“Yes,” said Maximus, quietly, angrily.\n\nProximo laughed. “We’re going back! After five years in this terrible place we’re going back to the Colosseum,” he said. “Ah, Spaniard, wait until you fight in the Colosseum. Fifty thousand Romans following every move of your sword. The silence before you strike. The cry that comes after—like a storm!” He stopped and looked to the heavens, his eyes shining.\n\nMaximus saw the memories lighting up Proximo’s face and suddenly he understood. “You were once a gladiator,” he said.\n\nProximo looked back at him. “The best,” he said.\n\n“You won your freedom?” Maximus asked.\n\n“A long time ago.” Proximo went into the next room and came back carrying a small wooden sword. “The Emperor gave me this. A sign of freedom. He touched me on the shoulder and I was free.”\n\nOn the handle of the sword was Proximo’s name and the words, “Free man—By Order of the Emperor Marcus Aurelius.”\n\n“I, too, want to stand in front of the Emperor, as you did.”\n\n“Then listen to me,” said Proximo. “Learn from me. I was not the best because I killed quickly. I was the best because the crowd loved me. Win the crowd, and you’ll win your freedom.”\n\nMaximus knew that he was right. “I’ll win the crowd. I’ll give them something they’ve never seen before.”",
        },
        {
          text: "In the royal palace Commodus stood looking down at Lucius, asleep in his bed. Lucilla entered quietly behind him. She stood in the doorway, watching, worried.\n\n“He sleeps so well because he is loved,” said Commodus, gently brushing a hair from Lucius’s face.\n\nLucilla moved forward quickly. Lucius turned over and she thought he was waking. “Shh . . . go back to sleep now,” she said. She pulled his blanket closer and watched him breathe deeply, already dreaming again. “Come, brother, it’s late,” she said, turning away and knowing he would follow her.\n\nBack in his own room Commodus sat on the bed and picked up a document. He looked at it, then let it fall to the floor. The table next to his bed was covered in other papers—plans for the New Rome and documents from the Senate.\n\n“I can’t sleep,” he complained. “The Senate is always sending me papers. And my own dreams for Rome are making my head ache.”\n\nLucilla prepared a drink for him, secretly mixing in some medicine. “Quiet, brother, this will help.” She held out the drink to him and watched as he drank it.\n\n“Are the people ready for me to close the Senate yet? What do you think? Should I have the senators killed? Some or all of them?” he asked Lucilla.\n\n“We’ll talk about it tomorrow. Sleep now,” she said. She thought to herself, “Rome is in frightening hands. Thank the gods that I am here to control him.”\n\n“Will you stay with me?” Commodus asked Lucilla.\n\n“Still afraid of the dark, brother?” Lucilla smiled gently, kissed him, and then started to go. She stopped at the door and looked back.\n\nCommodus lay on the bed, a lonely figure, his eyes wide open. “Sleep, brother,” Lucilla said.\n\n“You know my dreams would bring terror to the world,” he said.\n\nLucilla left.",
        },
        {
          text: "When she was certain that Commodus was asleep, Lucilla quietly left the palace. She went to Senator Gracchus’s house, and there in the darkness Gaius was waiting for her. He took her arm and led her into the house, where Gracchus met them in the hall.\n\nHe turned to Lucilla. “Do you know, there was a time, not very long ago, when I held two children on my knee,” he said with a kind smile. “They were the most beautiful children I’d ever seen. And their father was very proud of them. I, too, loved them very much, like my own.”\n\n“And they loved you,” said Lucilla.\n\n“I saw one of them grow strong and good,” Gracchus continued. “The other grew . . . dark. I watched as his father turned away from him. We all turned away from him. And as he became more and more lonely, there was more hate than love in his heart.” Gracchus shook his head sadly.\n\nThey went into the main room and Gracchus gave his guests glasses of wine. Lucilla spoke first. “Anyone who says anything against the Emperor is in danger now,” she said. “Students, teachers, writers . . . we must be careful.”\n\n“All to feed the arena. I’m afraid to go out after dark,” said Gaius.\n\n“You should be more afraid in the day,” said Gracchus. “The Senate is full of Falco’s spies.” He took a glass of wine and sat next to Lucilla. “What is in Commodus’s mind? These games are all he seems to care about.”\n\n“And how is he paying for them?” asked Gaius. “They must cost a fortune each day, but we have no new taxes.”\n\n“The future is paying,” Lucilla answered. “He’s started selling the wheat we have saved. In two years time the people will die of hunger. I hope they’re enjoying the games now because soon these games will be the reason their children are dead.”\n\n“This can’t be true,” said Gaius. “Rome must know this.”\n\n“And who will tell them?” asked Lucilla. “You, Gaius? Or you, Gracchus? Will you make a speech in the Senate and then see your family killed in the Colosseum?” She looked from one man to the other. “He must die,” she said.\n\n“Quintus and the guards would take control themselves,” said Gaius.\n\n“And we haven’t got enough men. The army may not be loyal to us,” said Gracchus. “No, we must wait, prepare, and be ready. We can do nothing while he has the support of the people. But every day he makes more enemies. One day he will have more enemies than friends, and then we will strike. Until then, we must be patient.”",
        },
        {
          text: "Proximo and his gladiators were near Rome by late afternoon. Proximo could see that something had changed since he left five years before. Rome had become an army camp.\n\nWhen they were inside the city walls, he noticed other things. The city was poorer and dirtier than he remembered it.\n\nAt last they arrived at Proximo’s old school, where the gates were still locked as he had left them. The gladiators were glad to get out of the box they had traveled in. They looked around. Across the rooftops of Rome, only a short distance away, was an enormous building: the great Colosseum.\n\nMaximus, Juba, and the others stared at it, listening to the sound of 50,000 voices shouting for blood. Each man was thinking, “Is that where I die?”\n\nFrom the great arena came another sound: “Caesar! Caesar!”\n\nProximo knew this meant that the Emperor had just arrived. He looked across at Maximus. “Win the crowd” he said softly.\n\nMaximus had only one thought: “He is there. He is close. The time is coming when I will see him myself: the man I live to kill.”\n\nIt was late morning of the following day when Maximus and the other gladiators were taken to the Colosseum. They were put into cages under the seats of the arena.\n\nCrowds of people came past to look at the new fighters, to guess which ones were winners and which would die. Maximus sat at the back of the cage, taking no notice of them.\n\nHe could hear Proximo talking loudly to a man called Cassius, whose job was to organize the contests in the Colosseum. He also had to please the Emperor.\n\n“The Emperor wants battles?” Proximo shouted. “My men are highly trained single fighters. I refuse to let them die like that. They will be wasted in this stupid piece of theater.”\n\n“The crowd wants battles, so the Emperor gives them battles,” Cassius replied, “and your gladiators are going to act the Battle of Carthage. You have no choice.”\n\nTheir voices grew quieter as they walked away.\n\nAmong the passing crowds were some young boys from rich families, watched by their servants. Maximus took no notice of them until a voice suddenly made him turn his head.\n\n“Gladiator!” It was one of the boys, fair-haired and about the same age as Maximus’s son. “Gladiator, are you the one they call ‘the Spaniard?’ ” he asked.\n\nMaximus moved closer to the boy. “Yes,” he said.\n\n“They said you were enormous. They said you could squeeze a man’s head until it broke, with just one hand,” said the boy.\n\nMaximus looked down at his hand. “A man’s? No . . .” he said He held out his hand and smiled. “But maybe a boy’s . . .\n\nThe boy smiled back. “I like you, Spaniard,” he said. “I shall cheer for you.”\n\nMaximus was shocked. “They let you watch the games?” he asked.\n\n“My uncle says they will make me strong,” the boy replied.\n\n“But what does your father say?”\n\n“My father’s dead.”\n\nThe boy’s servant came to him and took his hand. “Come, Lucius. It’s time to go.”\n\n“Your name’s Lucius?” asked Maximus.\n\n“Lucius Verus, like my father,” Lucius said proudly. He turned and left, followed by the servant.\n\nWith a shock, Maximus suddenly realized that the boy must be Lucilla’s son. He searched the crowd—was Lucilla somewhere out there? But although he kept looking, he could not see her. He could only see the faces of people who were thirsty for blood.",
        },
      ],
      // ANSWER
      questions: [
        {
          question:
            "Why did Proximo get angry with Maximus after his fast victory?",
          options: [
            {
              option:
                "He wanted Maximus to be an entertainer and take more time so the crowd would love him.",
              isCorrect: true,
            },
            {
              option:
                "He thought Maximus had allowed the opponents to wound him.",
            },
            {
              option:
                "He wanted Maximus to lose the fight so he could win a bet.",
            },
          ],
        },
        {
          question: "How did Proximo win his freedom many years before?",
          options: [
            {
              option:
                "Emperor Marcus Aurelius touched him with a small wooden sword as a sign of freedom.",
              isCorrect: true,
            },
            {
              option: "He paid forty thousand gold coins to the Roman Senate.",
            },
            {
              option: "He escaped on a ship across the sea to Morocco.",
            },
          ],
        },
        {
          question:
            "How was Commodus paying for the one hundred and fifty days of games?",
          options: [
            {
              option:
                "He had started selling the wheat saved to protect the people from hunger.",
              isCorrect: true,
            },
            {
              option:
                "He had discovered new gold mines in the mountains of Spain.",
            },
            {
              option:
                "He had raised the taxes on all foreign merchants in Rome.",
            },
          ],
        },
      ],
      footnotes: [
        "Battle of Carthage: The last of a number of wars between Rome and the city of Carthage in North Africa in 146 B.C.",
      ],
    },
    {
      id: "chapter-8",
      title: "Chapter 8 · The Colosseum",
      // LISTEN
      prose: [
        {
          text: "The gladiators waited for their contest in an area that was at the same level as the sand of the arena. In there they were given helmets, body armor, and swords.\n\nProximo’s guards led his gladiators into the area and Maximus walked over to a window He looked out at the sand that seemed to continue for ever.\n\nMaximus spoke in a low voice to one of the guards. “Is the Emperor here?” he asked.\n\n“He’ll be here,” the guard replied. “He comes every day.”\n\nOne of the guards held out a helmet to Maximus. He shook his head and looked instead at the other helmets. He chose one with a better face guard and tried it on. He turned his head back toward the arena, knowing that now his face could not be recognized.\n\nProximo’s gladiators were armored and ready. They were dressed to look like soldiers from Carthage. They carried spears and long, curved, heavy shields.\n\nAs they waited to go out into the arena, an official spoke to them. “You have the honor of fighting in front of the Emperor himself,” he said. “When the Emperor enters, raise your spears in salute. When you salute him, speak together,” he said. “Face the Emperor. Don’t turn your backs.”\n\n“Go,” Proximo said. “Die with honor.” His five best gladiators walked past him and onto the sand of the arena.",
        },
        {
          text: "Maximus was the last to step onto the floor of the great Colosseum. He had never imagined such a sight. There were thousands and thousands of screaming, shouting people. All around him was an ocean of cheering faces. It took his breath away.\n\nThe gladiators moved into the center of the sand. At the same time, three other teams appeared in the arena from different entrances. There was now a total of twenty gladiators on the Colosseum stage. All wore the same armor and carried long double-pointed spears and heavy metal shields. They stood in a line and faced the Emperor’s seat. It was still empty. Fifty royal guards surrounded the area where Commodus and his friends would sit.\n\nThen Commodus and Lucilla entered—and the crowd went wild, cheering and shouting salutes. Lucilla and Lucius went to their seats. Commodus moved forward and waved to the crowd.\n\nGaius and other senators near the Emperor watched in silence. They had just heard the latest news: To help pay for the games, Commodus was taking the houses and money of senators he disliked.\n\nCommodus looked down at the gladiators, and Maximus froze as he felt his eyes rest on him. He stared up at the man he hated and wanted to kill. On one side of Commodus he saw Quintus. On the other side, Lucilla and Lucius. The distance between them was too great—this was not his chance. He knew there would be a better one.",
        },
        picture(
          8,
          "battle-of-carthage-arena",
          "The gladiators form a wall of shields against charging Roman war chariots.",
        ),
        {
          text: "When Cassius gave a sign, the gladiators all saluted with their spears and shouted, “Caesar—we salute you before we die!” Only Maximus was silent.\n\nCassius stepped forward to introduce the afternoon’s event. “On this day we reach back into history to bring you the Battle of Carthage!” The crowd cheered loudly. They laughed at the gladiators, dressed as the soldiers of Carthage, the battle’s losers. Then Cassius continued, “On that great day the gods sent them against Rome’s greatest soldiers—the Army of Africa!”\n\nThe crowd cheered again as the doors at the ends of the arena suddenly opened with a crash, and six chariots came in from each end. The chariots raced through the line of gladiators, who jumped out of the way. They turned and came back, running over one gladiator. Then the chariots raced around the outside of the arena, forcing the gladiators back into the center. It was difficult for the men on foot to see well through the cloud of dust and sand from the wheels of the chariots. As they thundered past, Maximus saw a spear flying through the air. It hit one of the gladiators in the neck and killed him immediately.\n\nMaximus could see that he must take control and he called to the other gladiators, “If we work together, we can win!” He made them move in closer. “Shields together! Shoulders against the shields!” he called. The gladiators followed his orders—except for one. Haken stood alone, ready to fight his own battle.\n\nThe crowd was very surprised. They had never seen anything like this before! The men in the chariots circled around the group firing arrows and spears, but they only hit the gladiators’ shields.\n\nA Roman spear from one chariot hit Haken in the leg. Juba threw his spear and killed the driver, and Maximus pulled Haken into the safety of the group.",
        },
        {
          text: "Two chariots drove straight at the gladiators. Fixed to their wheels were short, sharp spears. As the wheels turned, they could cut a man to pieces. But the shields were good protection, and the wheel spears broke when they hit them. The wheel of one chariot hit the corner of a shield, and the chariot turned over. Another driver, close behind, crashed into it and was thrown out. His chariot raced on, and its wheel spears killed him as he tried to get away. A third chariot was very close, and both vehicles crashed into the gate.\n\nMaximus ran for one of the broken chariots and cut the horse free. He jumped onto the horse and rode fast toward one chariot. The driver was watching Maximus carefully. He did not see that he was very close to another vehicle. Their wheels touched. Both drivers were thrown onto the sand. One was killed by Maximus’s spear, and the other died under the feet of his horse.\n\nThe gladiators pulled two crashed chariots into the path of the others, who were forced to slow down. Then they rushed at the drivers, striking them with their spears.\n\nMaximus looked around. All their enemies were dead. He climbed down from his horse, and the gladiators stood on either side of him. Haken was among them.\n\nIn the arena, Maximus, for the first time, raised his right arm and sword high. It was the gladiators’ traditional sign of beating death. The crowd cheered wildly.",
        },
        picture(
          8,
          "maximus-reveals-identity",
          "Maximus removes his helmet to confront Commodus in the Colosseum.",
        ),
        {
          text: "Commodus called for Cassius.\n\n“My history is not so good,” he said, “but I thought we won the Battle of Carthage.”\n\n“Yes, sir,” said Cassius, his voice shaking with fear. “Forgive me.”\n\n“Oh, I’m not unhappy,” said Commodus. “I enjoy surprises.” He pointed to Maximus. “Who is he?”\n\n“They call him the Spaniard, sir.”\n\n“I think I’ll meet him,” said Commodus.\n\nThe gladiators were almost at the gate. Maximus turned and saw the Emperor walking out onto the sand, smiling at him. He noticed a broken arrow in the sand and, as he fell to his knees he quickly closed his hand around it. This would be his chance.\n\nCommodus was nearly there . . . just a little further . . . almost close enough to kill. Maximus was ready . . .\n\nSuddenly, Lucius ran out and took Commodus by the hand. Commodus laughed and moved the boy in front of him, facing the gladiator hero. Maximus could not strike—Lucius was in the way.\n\n“Stand, stand,” said Commodus to Maximus. “Now, why doesn’t the hero tell us his real name?” Maximus stood and said nothing. “You do have a name?” asked Commodus.\n\n“My name is Gladiator,” Maximus said. Then he turned and walked away. It was a great insult to turn his back on the Emperor. The crowd were shocked. Commodus was very angry.\n\nHe made a sign to Quintus, who moved the royal guards into the arena. They stood at the gate, swords ready, and did not let Maximus pass.\n\nCommodus spoke calmly and clearly. “Slave,” he said, “you will remove your helmet and tell me your name.”\n\nSlowly, Maximus turned to face him. He knew he had no choice now. He took off his helmet.\n\nCommodus stared. Quintus could not believe his eyes. Lucilla recognized Maximus from her seat in the arena and put her hand over her mouth in total shock.\n\nMaximus spoke in a clear, proud voice. “My name is Maximus Decimus Meridas, Commander of the Army of the North, General of the Western Armies, loyal servant to the true Emperor, Marcus Aurelius” The Colosseum was completely silent. Then he turned to Commodus and spoke more quietly. “I am father to a murdered son, husband to a murdered wife, and I will punish their killer, in this life or the next.”\n\nCommodus gave a sign to his guards and they moved closer.",
        },
        {
          text: "The crowd shouted out. They had seen enough deaths for one afternoon and they did not want their hero to be the next one. They reached out a forest of thumbs, pointing up to the heavens. Their meaning was clear—Let him live!\n\nCommodus looked around at his people and with great difficulty he forced himself to smile. He slowly lifted his own thumb.\n\nThe crowd cheered. “Maximus! Maximus!” they shouted.\n\nLucilla and the senators could not believe the scene happening in front of them.\n\nAnother shocked face was watching from his seat in the Colosseum. It was Cicero, Maximus’s servant in the army As he watched the General, his mind saw many possibilities.\n\nMaximus led his men from the arena. He looked back just once, from the gate, and thought, “The battle hasn’t ended yet.”\n\nIn the darkness of the palace Lucilla stopped in front of the doors to Commodus’s room. She took a deep breath before she entered.\n\nCommodus sat calmly at his desk, signing papers. Lucilla was surprised that he was not still in a violent temper. When he returned from the Colosseum, he had screamed in anger and attacked a picture of Marcus Aurelius. Now he was quieter and behaving quite normally. She walked up to the desk.\n\n“Why is he still alive?” he asked her.\n\n“I don’t know,” she said.\n\n“He shouldn’t be alive,” her brother said. “That makes me angry. I am terribly angry.”\n\nLucilla watched him carefully, waiting for an explosion.\n\n“I only did the things I had to do,” said Commodus. “Father’s plan was crazy—the Empire . . . Rome . . . they must continue. You do understand that, don’t you?”\n\n“Yes,” replied Lucilla.\n\nHe moved to the tall window and looked out at Rome, quiet now in the late night. “They lied to me in Germany. They told me he was dead. If they lie to me, they don’t honor me. If they don’t honor me, how can they ever love me?”",
        },
        {
          text: "Maximus was lying awake in the dark of the prison when he heard a guard coming. He was on his feet immediately.\n\nThe guard entered and took Maximus along to another prison room. He chained him to the wall and left without a word.\n\nAnd into the light stepped a woman. Lucilla.\n\nMaximus stared at her. “I knew your brother would send one of his killers,” he said. “I didn’t think he would send his best.”\n\n“Maximus, he doesn’t know . . .” Lucilla began.\n\n“My family were burnt alive!” Maximus interrupted, throwing the words at her in anger.\n\n“I knew nothing of that, you must believe me. I cried for them.”\n\n“As you cried for your father?” said Maximus.\n\n“I have been living in a prison of fear since that day,” Lucilla said. “I live in terror for my son because he will be the next emperor . . .”\n\n“My son was innocent,” said Maximus.\n\n“So is mine,” she replied. “Must my son die, too, before you’ll trust me?”\n\nMaximus began then to relax. “Why does it matter if I trust you or not?” he asked.\n\n“The gods have allowed you to live. Today I saw a slave become more powerful than the Emperor of Rome,” she said. “Use that power, Maximus. My brother has many enemies, but until today no one was strong enough to face him. The people were with you, they would follow you.”\n\n“I am only one man. What possible difference can I make?”\n\n“Some politicians have worked all their lives for the good of Rome—one man above all. If I can arrange it, will you meet him?” she asked.\n\n“Don’t you understand? I could be killed tonight in this prison—or tomorrow in the arena. I’m just a slave now.”\n\n“This man wants the same things as you,” said Lucilla.\n\n“Then let him kill Commodus!” Maximus said in anger.\n\nLucilla searched for a way to make him understand. “I knew a man once,” she said. “He loved my father very much and my father loved him. This man served Rome well.”\n\n“That man is gone,” said Maximus. “Your brother did his work well.”\n\n“Let me help you,” said Lucilla.\n\n“Yes, you can help me. Forget you ever knew me,” Maximus replied. “And never come here again.” He shouted for the guard. “This lady has finished with me,” he said.\n\nThe guard unlocked the door and led Maximus away.",
        },
      ],
      // ANSWER
      questions: [
        {
          question:
            "How did Maximus lead the gladiators to victory in the Battle of Carthage?",
          options: [
            {
              option:
                "He organized them into a defensive circle of shields and coordinated their attack.",
              isCorrect: true,
            },
            {
              option:
                "He challenged the Roman chariot commander to a single sword fight.",
            },
            {
              option:
                "He told the gladiators to throw away their weapons and surrender.",
            },
          ],
        },
        {
          question:
            "Why was Commodus unable to order his guards to kill Maximus on the sand?",
          options: [
            {
              option:
                "Fifty thousand Romans raised their thumbs to the sky, demanding that their hero live.",
              isCorrect: true,
            },
            {
              option:
                "Senator Gracchus arrested Commodus in front of the crowd.",
            },
            {
              option: "Maximus escaped through the elevator beneath the arena.",
            },
          ],
        },
        {
          question:
            "What did Lucilla ask Maximus to do when she visited him in his dark cell?",
          options: [
            {
              option:
                "She asked him to use his power with the people and meet a politician who opposed her brother.",
              isCorrect: true,
            },
            {
              option:
                "She begged him to poison Commodus’s wine at the next banquet.",
            },
            {
              option:
                "She told him to leave Rome immediately without speaking to anyone.",
            },
          ],
        },
      ],
    },
    {
      id: "chapter-9",
      title: "Chapter 9 · A Man for the People",
      // LISTEN
      prose: [
        {
          text: "Senator Gracchus climbed the many stairs inside the Colosseum. He listened to the shouting crowd and he was not enthusiastic about being there.\n\nHe joined a group of other senators near the top of the arena.\n\n“Senator Gracchus,” Falco said with surprise. “We don’t often see you enjoying the pleasures of the crowd.”\n\n“I don’t pretend to be a man of the people,” said Gracchus. “But I do try to be a man for the people.”\n\nThe Colosseum was full. The crowd was already beginning to shout the name of their hero and favorite gladiator. “Maximus . . . Maximus . . . Maximus.”\n\nCassius started to introduce the next event of the day.\n\n“Now, as we celebrate the sixty-fourth day of the games, you will see how kind the Emperor is and how he loves his people!”\n\nServants came into the arena pulling great boxes. They removed the covers and took out loaves of bread. Then they started to throw them into the crowd. Other servants appeared at the top of the steps and threw the bread down. There were thousands of loaves. The crowd cheered and caught as many loaves as they could.\n\nCommodus chose this as the best time for him to enter.\n\nBelow, in the prison area, Proximo stood with Maximus. They heard a great cheer go up from the crowd.\n\n“He certainly knows how to please them,” said Proximo.\n\n“Marcus Aurelius had a dream for Rome, Proximo,” said Maximus. “This is not it.”\n\n“Marcus Aurelius is dead, Maximus,” Proximo reminded him.",
        },
        {
          text: "In the arena the servants had thrown all the bread to the crowd, and Cassius spoke again. “The Emperor has decided there will be a special contest today. Five years after his last fight in the Colosseum, we bring you the greatest gladiator in Roman history! Today Tigris of France returns!”\n\nThe crowd loved a surprise and they cheered in excitement as Tigris drove his chariot into the arena.\n\nHe was a large man of about forty-five and he looked dangerous. He wore silver armor and a silver tiger helmet with a face guard. The bright sun shone off his helmet as he rode around the arena with his arm held high. The crowd shouted and cheered even more loudly.\n\nTigris stopped his chariot, got down, and waited in the center of the arena. He was carrying a sword and a spear and he looked frightening.\n\nWhen the crowd became quieter, Cassius started to speak again. “And from the great school of Aelius Proximo . . . Caesar is pleased to give you . . . the Spaniard, Maximus!”\n\nThere were more cheers and shouts from the crowd.\n\nMaximus appeared from his gate. He was carrying only a short sword and a round silver shield. He had no armor or helmet.",
        },
        picture(
          9,
          "tigers-in-the-arena",
          "Four chained tigers leap out from trapdoors in the sand around Maximus and Tigris.",
        ),
        {
          text: "Among the crowd that day were a group of people who did not usually go to watch gladiator games. They were soldiers from the Army of the North, with Valerius and Cicero at their center. They had come to see if it was true that their general was really still alive. When he got close enough for them to recognize him, they were very happy. They shouted to Maximus, but he could not hear their voices among so many others.\n\nCommodus was also watching Maximus closely. “They love him like one of their own,” he said to Lucilla.\n\n“The crowd has its favorite for a time—then they find someone new. He’ll be forgotten in a month,” she replied.\n\n“No,” said Commodus, smiling. “Much sooner than that. It’s been arranged.”\n\nDown on the arena sand, Maximus looked at Tigris. “Only one man with a sword and spear?” he thought. “Something’s wrong. What don’t I know?”\n\nMaximus stopped a short distance from Tigris. They saluted each other, and then Tigris turned to the Emperor and raised his sword. “Before we die, we salute you,” he said.\n\nMaximus did not turn to the Emperor, or salute him. Instead, he bent down and picked up some sand, then let it run through his fingers.\n\nTigris pulled down the face guard on his helmet. Then he immediately attacked Maximus. Maximus struck back at him. The two men were equal contestants—both strong and fast. Maximus was the younger man and he was very confident. He believed that he would not be killed that day.\n\nAs they fought, Maximus suddenly heard a strange noise. He could not understand where it was coming from. Then he felt the ground move.\n\nSuddenly, a door opened in the sand behind him and an enormous tiger came out. It jumped at him. He felt the tiger’s breath on his back as he moved quickly to one side, and he expected the animal to land on top of him. But when he looked, he saw that it was on the end of a long chain. This was held tightly by three men near the wall.\n\nTigris attacked again with great strength, forcing Maximus back toward the tiger. Maximus also attacked, and drove Tigris in a new direction. Then a second door opened in the sand, and another tiger jumped into the arena.\n\nMaximus found a new position and continued to fight, as two more tigers suddenly appeared from the ground.\n\nThere were now four tigers, one in each corner of the battlefield. Maximus had five enemies to fight and he looked for a weak point.\n\nThen it seemed that all four tigers were suddenly closer! Maximus realized what was happening. When Tigris was near a tiger, the men holding the chain pulled it in a little. When Maximus was near, they let the chain out further.\n\nFinally, Maximus’s strength and speed began to beat Tigris. He knocked Tigris back and they fell onto the sand together. Maximus quickly jumped to his feet and stood over him, his sword at his throat.",
        },
        picture(
          9,
          "maximus-vs-tigris",
          "Maximus fights Tigris of France and chained tigers in the center of the Colosseum.",
        ),
        {
          text: "But then one of the teams of servants let go of the chain and a tiger ran at Maximus. He just had time to turn and push his sword upward into the tiger’s shoulders. The animal fell on top of him and died. This gave Tigris enough time to get to his feet, pick up his sword, and prepare to attack again.\n\nMaximus was under the heavy body of the dead tiger but he still had enough strength to throw his shield up at Tigris. It hit Tigris hard on the face guard of his helmet and bent it. It was impossible for him to see through it. Tigris was forced to drop his sword again so he could use both hands to try to pull the cover up.\n\nMaximus was able to squeeze out from under the tiger and pick up Tigris’s sword. The Frenchman was still blindly pulling at his helmet as Maximus knocked him to the ground.\n\nMaximus stood over Tigris with his sword point at his throat. He looked to Commodus.\n\nAll eyes in the Colosseum turned to the Emperor.\n\nCommodus was very angry but tried not to show it. He slowly stood and looked down at Maximus. He raised his arm and held out his hand—thumb down.\n\nMaximus raised his sword to kill Tigris . . . but suddenly threw it down on the sand, next to his head. “You fought with honor,” he said.\n\nThe crowd was silent, then suddenly there was an enormous cheer. The shouts of “Maximus . . . Maximus . . .” grew louder and louder.\n\nCommodus turned and disappeared from sight.\n\nSenator Gracchus suddenly sat forward and started to take a real interest in the behavior of the crowd.",
        },
        {
          text: "Maximus was almost at the gladiators’ exit from the arena when a group of royal guards appeared in front of him. They stepped back as Commodus walked through them and toward the great fighter.\n\nMaximus and Commodus stared at each other, just an arm’s length away. The crowd was quiet now but they could not hear what was said.\n\n“What am I going to do with you?” said Commodus.\n\nMaximus did not reply.\n\n“Once more I offer you my hand,” Commodus said. He held out his arm, but Maximus did not move.\n\n“Are we so different, you and I?” said Commodus. “You take life when you have to, just as I do.”\n\n“I have one more life to take,” said Maximus. “Then it is finished.”\n\n“Then take it now,” said Commodus.\n\nMaximus knew he only had to take one step toward Commodus and the guards would kill him. He turned his back on the Emperor and walked away.\n\nThe crowd went mad! They cheered Maximus, their hero. And then some started laughing at the Emperor and throwing bread at him.\n\nGracchus could not believe his eyes. Such insults to the Emperor usually resulted in death. But the people were not afraid now. All this, because of one brave man.",
        },
        {
          text: "Maximus and the gladiators were chained together again for the walk back to Proximo’s school. There were guards walking with them, trying to keep back hundreds of people. They all wanted to get a close look at their hero.\n\nSuddenly, Maximus heard a familiar voice and saw Cicero ahead in the crowd.\n\n“Where are you camped?” he shouted to Cicero.\n\n“A day’s ride from Rome—at Ostia,” replied Cicero. “We’ve been there all winter. The men are getting fat. They’re bored.”\n\n“How soon could they be ready to fight?” asked Maximus,\n\n“For you, sir? Tomorrow,” Cicero said proudly.\n\nThe guards pushed Cicero back into the crowd. He ran ahead and came out in front of Maximus again, further along the street. This time he pushed a small package into Maximus’s hand. The guards were close and Maximus knew he only had one chance.\n\n“Cicero! Listen carefully!” he said. “You must contact Lucilla, the Emperor’s sister. Tell her I will meet her politician.”\n\nThere was no more time. Cicero disappeared into the crowd, and Maximus was forced to move on.\n\nLater, alone in the prison at Proximo’s school, Maximus took the little package out of his pocket and looked at it. Inside were the two wooden figures of his wife and son.\n\n“Do they hear you?” a voice suddenly asked.\n\nMaximus looked up into Juba’s eyes.\n\n“Your people,” said Juba, “in the next world.”\n\n“Yes” said Maximus, looking down at the figures.\n\nJuba thought about it. “What do you say to them?”\n\nMaximus looked at his friend. “To my son, to keep his head up when he rides his horse,” he said. “And to my wife . . . that’s private.”\n\nJuba smiled.",
        },
      ],
      // ANSWER
      questions: [
        {
          question:
            "Who was brought out of retirement to fight Maximus on the sixty-fourth day?",
          options: [
            {
              option:
                "Tigris of France, dressed in silver armor and a tiger helmet.",
              isCorrect: true,
            },
            {
              option: "Haken, the gladiator teacher from Morocco.",
            },
            {
              option: "General Quintus with his royal bodyguards.",
            },
          ],
        },
        {
          question:
            "What did Maximus do after defeating Tigris with the sword at his throat?",
          options: [
            {
              option:
                "He refused Commodus’s thumb-down signal and threw his sword on the sand.",
              isCorrect: true,
            },
            {
              option: "He killed Tigris immediately to please the crowd.",
            },
            {
              option:
                "He threw his sword directly at Emperor Commodus’s royal box.",
            },
          ],
        },
        {
          question:
            "What did Cicero tell Maximus in the street about his soldiers?",
          options: [
            {
              option:
                "They were camped a day’s ride away at Ostia and ready to fight for him tomorrow.",
              isCorrect: true,
            },
            {
              option:
                "They had all returned to Spain and laid down their weapons.",
            },
            {
              option: "They were now loyal to Commodus and refused to fight.",
            },
          ],
        },
      ],
    },
    {
      id: "chapter-10",
      title: "Chapter 10 · Secrets and Lies",
      // LISTEN
      prose: [
        {
          text: "Commodus walked up and down in his room. He was a worried man. There was one other person with him: Senator Falco.\n\n“An emperor cannot rule if he is not loved!” Commodus said to Falco. “And now they love Maximus because he let Tigris live. I can’t kill him now or they will hate me. But I can’t just let him continue like this—every day he adds another insult. It’s like a bad dream.”\n\n“Every day his power is greater,” said Falco. “And the people are getting braver. The Senate sees it, too. This is not something that will go away in a few days or weeks. Rome is beginning to move against you. He must die.”\n\n“Then they will love him even more!” shouted Commodus. He began walking again and soon he was calmer. “When I went to the Senate today,” he said, “I purposely told them about selling the wheat to pay for the games. And what happened?”\n\n“Nothing,” said Falco.\n\n“Exactly! Nothing!” said Commodus. “Even Gracchus was as silent as a mouse. Why?” He stopped and looked out his window over Rome.\n\n“We must be quiet and patient, Caesar. We must let the enemy come to us,” said Falco.\n\nCommodus began to relax a little. “Have every senator followed,” he ordered. “I want daily reports.”",
        },
        {
          text: "It was easy to find Lucilla, but much harder to speak to her. For two days Cicero stayed in the streets around the palace. Finally, he was lucky. Lucilla’s carriage came toward him, surrounded by royal guards. There were two other men following her carriage—but they were not in uniform. One, a small man, was blind in one eye. He was one of Falco’s secret police. He had been very good at watching senators, but now he had been given a different job. He was watching Lucilla.\n\nAs the carriage passed, Cicero called out, “My lady! I served your father at Vindobona!” Lucilla heard but did not pay him much attention. The guards pushed him away, and he ran around to the other side of the carriage. “And I served General Maximus!” he said, when he got close enough.\n\nLucilla called for her carriage to stop. She asked her servant for a coin and held it out to Cicero. “And I serve him still,” he said, as he came closer to take it.\n\nLucilla understood at once that he was a messenger. She told her guards to step back. “This is for your loyalty, soldier,” she said.\n\nCicero took the coin and kissed her hand. He whispered, “A message from the General. He’ll meet your politician.”\n\nIt was enough. Cicero stepped back into the crowd, and Lucilla’s carriage moved on.",
        },
        picture(
          10,
          "maximus-gracchus-meeting",
          "Maximus meets Lucilla and Senator Gracchus in secret at Proximo’s school.",
        ),
        {
          text: "Proximo’s school was dark and quiet. The men were all asleep, except one. Proximo went quietly to wake Maximus and then took him to his own rooms.\n\nLucilla and Gracchus were there, waiting for Maximus.\n\nProximo turned and left immediately. Lucilla introduced Gracchus to Maximus.\n\n“The Senate is with you?” asked Maximus.\n\n“The Senate? Yes, I can speak for them,” Gracchus replied.\n\n“Can you buy my freedom and get me out of Rome?” asked Maximus, wasting no time.\n\n“Why would I do that?”\n\n“Get me out of the city. Have fresh horses ready to take me to Ostia. My army is camped there. By the second night, I’ll be back with 5,000 men,” said Maximus.\n\n“But there are new commanders,” said Lucilla. “Loyal to Commodus.”\n\n“Let my men see me alive. They are still loyal to me.”\n\n“This is crazy,” said Gracchus. “No Roman army has entered the city in 100 years. This may be no better than the rule of Commodus. And what next? After the battle to take control of Rome you’ll take your men and just . . . leave?”\n\n“I will leave,” said Maximus. “The soldiers will stay to protect you, under the command of the Senate.”\n\n“When all of Rome is yours, you’ll just give it back to the people?” asked Gracchus. “Tell me why.”\n\n“Because that was the last wish of a dying man,” said Maximus, quietly. “I will kill Commodus and leave Rome to you.”\n\nThere was silence, then Gracchus spoke again. “Marcus Aurelius trusted you, his daughter trusts you. So I will trust you, too. Give me two days.” He held out his hand to Maximus. “And stay alive.”",
        },
        picture(
          10,
          "proximo-and-wooden-sword",
          "Proximo holds his wooden sword in his hand after Maximus reminds him of Marcus Aurelius.",
        ),
        {
          text: "In his beautiful house Senator Gracchus listened to the cheers coming from the Colosseum. His servant helped him pack a large amount of money into a bag.\n\n“Wait outside the Colosseum. He’ll come to you,” he told the man.\n\nGracchus’s servant left the house and walked toward the Colosseum. All the way he was followed by one of Falco’s secret police.\n\nProximo sat in a café and waited. He seemed to be watching the crowd passing, but really he was looking for Gracchus’s servant. He knew immediately when he saw him, but just continued drinking his wine. He looked up and down the street.\n\nSuddenly, he saw a man standing by a door and he did not like the look of him. It was Falco’s one-eyed secret policeman.\n\nGracchus’s servant stood patiently for a long time with his bag of money, but no one came to him. In the café Proximo’s table was now empty. He knew when to disappear.\n\nMaximus was brought to Proximo’s room by two guards just after sunset. He was impatient, ready to start. Proximo looked at Maximus and shook his head. “I tried,” he said. “It won’t work. The Emperor knows too much. And this has become too dangerous for me.”\n\n“Let me go,” said Maximus, “and you’ll be paid when I return. I promise you.”\n\n“And what will happen if you don’t return?” asked Proximo.\n\n“Trust me—I will kill Commodus,” said Maximus.\n\nProximo looked hard at Maximus, studying him.\n\n“I know I can trust you, General,” he said. “I know you would die for honor, or for Rome, or the memory of your family. I, on the other hand, am just an entertainer.” He called for his guards. “Take him away.”\n\nMaximus looked straight into Proximo’s eyes. “He killed the man who freed you,” he said.\n\nAfter Maximus had gone, Proximo picked up the wooden sword that Marcus Aurelius had given him, the sign of his freedom. And he thought for a long time.",
        },
        {
          text: "Falco’s spies were good at their job. They had followed Gracchus and the other senators, then Lucilla, and now Proximo. Lucilla knew their lives were in great danger and she tried to keep her brother calm.\n\nMaximus also knew it. Commodus would come for him soon, he was certain. In the dark of night in his prison room, he suddenly heard footsteps coming toward him.\n\nIt was Proximo. He woke Juba and threw him out. Then he turned to Maximus. “Congratulations, General,” he said. “You have very good friends.” He stepped back and Lucilla came into the room. Proximo left them together.\n\n“My brother plans to put Gracchus in prison,” she said. “We can’t wait any longer. You must leave tonight. Proximo will come for you at midnight and take you to a gate. Cicero will be there with horses.”\n\n“You’ve done all this? You’re very brave, Lucilla.”\n\n“I am tired of being brave,” she said. “My brother hates everyone—and you most of all.”\n\n“Because your father chose me.”\n\n“No,” she said. “Because my father loved you . . . and I loved you.”\n\nMaximus took her hands in his.\n\n“I’ve felt alone all my life—except with you,” she said.\n\nShe turned to go, but Maximus held her and they kissed. It was their first kiss for many years, and, for a short time, they rested in each other’s arms.\n\nThey separated, with one last look, and Lucilla went quickly back into the dark night.",
        },
        {
          text: "Back in the palace, Lucilla hurried to her son’s bedroom. She looked around and called to the servant. “Where is Lucius?”\n\n“He’s with the Emperor, my lady,” she replied.\n\nLucilla rushed down the palace halls, looking in all the rooms she passed. Finally, in great fear, she opened her brother’s door.\n\nCommodus and Lucius were sitting together, looking at some papers. “Sister, come and join us,” said Commodus, smiling. A frightening smile. “I’ve been reading to dear Lucius about the great Julius Caesar.” He took Lucius on his knee. “And tomorrow, if you’re very good, I’ll tell you the story of the Emperor Claudius,” he said. Commodus looked right into Lucilla’s eyes. “He trusted the people closest to him, but they didn’t deserve his trust.”\n\nLucilla felt faint. She sat down opposite them.\n\n“The Emperor knew they had been very busy, planning against him,” Commodus went on, watching his sister’s terror all the time. “And one night he sat down with one of them and said to her, ‘Tell me what you have planned, or I shall kill the person you love the most. You will see me wash in their blood.”\n\nLucilla kept her eyes on her son, and a tear ran down her face.\n\n“And the Emperor’s heart was broken because she had wounded him more than anyone else could. And what do you think happened next, Lucius?”\n\n“I don’t know, Uncle,” said Lucius, nervously.\n\n“She told him everything,” Commodus said.",
        },
      ],
      // ANSWER
      questions: [
        {
          question: "What plan did Maximus propose to Senator Gracchus?",
          options: [
            {
              option:
                "To buy his freedom so he could ride to Ostia and bring five thousand loyal soldiers to Rome.",
              isCorrect: true,
            },
            {
              option:
                "To pay the praetorian guards to murder Falco and Commodus.",
            },
            {
              option: "To burn the Colosseum at night during the games.",
            },
          ],
        },
        {
          question: "Why did Proximo decide to help Maximus leave Rome?",
          options: [
            {
              option:
                "Maximus reminded him that Commodus had murdered Marcus Aurelius, the man who had freed him.",
              isCorrect: true,
            },
            {
              option: "Senator Gracchus gave Proximo ten bags of diamonds.",
            },
            {
              option:
                "The Emperor threatened to close down his gladiator school.",
            },
          ],
        },
        {
          question: "How did Commodus discover Lucilla’s secret plan?",
          options: [
            {
              option:
                "He threatened to kill her eight-year-old son Lucius if she did not tell him everything.",
              isCorrect: true,
            },
            {
              option: "His one-eyed spy found Cicero’s letter in her bedroom.",
            },
            {
              option:
                "Senator Gracchus confessed the plan to Falco in the Senate.",
            },
          ],
        },
      ],
    },
    {
      id: "chapter-11",
      title: "Chapter 11 · Broken Plans",
      // LISTEN
      prose: [
        {
          text: "The sound of marching feet broke the silence of night in the area around the Colosseum.\n\nIn his room Proximo was packing his bags, planning to leave Rome fast. He heard the marching feet coming toward the school and he knew then how he was going to die. He picked up his bunch of keys and hurried across to the prison rooms. He was almost there when the royal guards arrived and stopped in front of his gates.\n\n“Open up in the name of the Emperor!” the captain called out loudly. For a few seconds Proximo paused, without turning to look at them. Then he continued toward the prisons.\n\nMaximus had also heard the marching feet and knew their meaning exactly. He watched as Proximo appeared through the prison entrance, keys in hand.\n\n“Everything is ready,” said Proximo. He handed the keys to Maximus. “It seems you’ve won your freedom.”\n\n“Proximo,” said Maximus, as he took the keys, “are you in danger of becoming a good man?”\n\nProximo walked back to his rooms. The guards could see him through the gates, but he did not look across at them once.\n\n“The Emperor commands you to open these gates, Proximo!” shouted the captain. “Do you want to die, old man? Tonight all enemies of the Emperor must die!” Proximo walked on, and up the stairs to his room. “Break the locks!” shouted the captain.",
        },
        picture(
          11,
          "guards-attack-school",
          "Royal guards break through the gates of Proximo’s school with drawn swords and torches.",
        ),
        {
          text: "Maximus quickly unlocked his door. Then he and Juba let Haken and the others out.\n\nThe sound of metal hitting metal came from the gates. Maximus knew he had to go, now. He handed the bunch of keys to Juba.\n\nJuba took them, understanding. “Go!” he said.\n\nThe gates to Proximo’s school flew open and the guards rushed in. Maximus ran for the back entrance. Juba, Haken, and the other gladiators threw themselves between the guards and Maximus and slowed them down enough for him to get away. By the back entrance Maximus found his army sword and armor waiting for him.\n\nIn the fighting, Juba was knocked to the ground and left for dead. Haken was first wounded by a Roman sword and then shot through the chest with four arrows. His enormous body fell, dead, at the bottom of the stairs.\n\nThe guards climbed over Haken’s body and raced up to Proximo’s room. When they broke through the door, they found him at his desk with his back to them. In his hand was the wooden sword Marcus Aurelius had given him with his freedom. He did not turn to see death coming. The end came quickly, with three deep wounds to his neck and back. He died with the wooden sword hanging at his side, held tightly in his hand.",
        },
        picture(
          11,
          "cicero-death-trap",
          "Cicero is ambushed by praetorian guards near the city gate as Maximus arrives.",
        ),
        {
          text: "Maximus came out of the back entrance to the school and waited quietly in the shadows. Suddenly, he heard a horse move. He looked toward the sound and moved out into the street. There were two horses waiting, one with a rider. As he got closer, he could see that it was Cicero.\n\nBut something felt wrong. Maximus hid behind some rocks and whispered Cicero’s name.\n\nCicero turned. “Maximus!” he shouted. “No!”\n\nAs he shouted, his horse suddenly ran and Cicero was pulled from it by a rope around his neck. He was left hanging from the tree above.\n\nMaximus rushed forward and caught him by the legs. At the same time six arrows flew into Cicero’s chest, killing him immediately.\n\nMaximus had his sword ready. But there were too many guards and he had no chance.\n\nA voice called out, “Take him alive!” and the guards quickly caught him, making him a prisoner again.",
        },
        {
          text: "At sunrise, even before their servants were awake, Senator Gaius and his wife were murdered in their bed by royal guards. Seven other senators were killed the same morning, also many private citizens. All these people had upset Commodus in some way. His secret police had done a good job.\n\nSenator Gracchus was not killed, but the guards took him away from his home and threw him into prison.\n\nIn his room at the palace Falco came to tell Commodus the news. Commodus was pleased that so many of his enemies were finished. After Falco had gone, he spoke to Lucilla.\n\n“Lucius will stay with me now,” he said, walking across the room toward her. “And if his mother even looks at me in a way that upsets me, he will die. If she decides to take her own life, he will die.” He smiled and touched her hair. “Kiss me, sister,” he said.",
        },
        picture(
          11,
          "elevator-beneath-colosseum",
          "Commodus and his guards join the chained Maximus on the elevator platform beneath the arena.",
        ),
        {
          text: "It was hot and dusty in the Colosseum. Hundreds of servants at the top of the arena were throwing red flowers down onto the sand. Fifty-five thousand Romans were waiting. They had been told to expect something special.\n\nMaximus was also waiting. He knew there was only death ahead of him. But he still hoped for a soldier’s death, and he kept his back straight and his head up. On his way to the arena he passed a prison room where Juba and Proximo’s other gladiators were. When he saw Maximus, Juba stood in a silent salute to a brave man and a friend.\n\nUnder the floor of the Colosseum arena was a large elevator, operated by servants with ropes. It was the way the tigers had entered the arena when Maximus fought Tigris.\n\nMaximus was led there now by Quintus and the royal guards. They fastened his chains to the elevator and Quintus himself checked them. As he bent to do this he whispered softly, “I’m a soldier. I obey.”\n\nSomeone was walking toward them. Quintus stood up again and moved back. Emperor Commodus suddenly appeared with a group of servants carrying armor. The Emperor himself was wearing his own gold armor. He wore this armor when he wanted to feel like a god.\n\nCommodus and six of his guards joined Maximus on the elevator. Maximus expected to die immediately, but Commodus smiled at him.",
        },
        {
          text: "“Listen to the crowd,” he said. “They are calling for you. The general who became a slave. The slave who became a gladiator. The gladiator who insulted an emperor.” He called his servants forward with the armor. “It’s a good story” he said. “And now the people want to know how the story ends. Only a great death will be good enough,” Commodus continued. “And what could be better than to fight the Emperor himself in the greatest arena?”\n\nMaximus did not believe him. “You will fight me?”\n\n“Why not?” Commodus said. “Do you think I’m afraid?”\n\nThe servants began to fix armor to Maximus’s body, first his arms, legs, and shoulders. They left the body armor until last.\n\n“I think you’ve been afraid all your life,” Maximus answered. He knew Commodus would never have a fair fight with him. What would he do to make sure he won?\n\n“Unlike Maximus the Brave, who knows no fear?” said Commodus.\n\n“I’ve been afraid, But you took away from me everything I loved. Since then, you’re right, I have not known fear,” said Maximus.\n\n“There is one thing left—you still have your life to lose,” said Commodus.\n\n“I once knew a man who said, ‘Death smiles at us all. A man can only smile back,’” said Maximus.\n\n“I wonder,” said Commodus, “did your friend smile at his own death?”\n\n“You must know,” Maximus replied. “He was your father.”\n\nCommodus was silent, and they stared at each other.\n\n“You loved my father, I know,” Commodus said. “But I did, too. That makes us brothers, doesn’t it?” He reached out his arms to Maximus and put them around him.\n\nMaximus suddenly let out a cry of pain. The Emperor had a small, sharp knife in his hand. He had wounded Maximus in the side, cutting him deeply.\n\n“Smile for me now, brother,” Commodus said, as he pulled the knife out. Quintus stared, shocked. “Now put on his body armor. Hide the wound,” Commodus said to his servants.",
        },
        picture(
          11,
          "commodus-and-maximus-duel",
          "Maximus and Commodus fight hand to hand in the center of the Colosseum.",
        ),
        {
          text: "All eyes in the Colosseum watched the center of the arena as the elevator came up. Commodus stepped off and onto the sand. It was covered with red flowers.\n\nCommodus took his sword from Quintus and turned slowly to all sides of the arena. Maximus stood straight, but he was in great pain. He looked up to the royal seats and saw Lucilla there with Lucius and Senator Gracchus. They were surrounded by guards.\n\nCommodus raised his sword high and the sun shone off it.\n\nMaximus slowly bent down and picked up some sand from the arena. Quintus threw Maximus’s sword down on the ground near his feet. Maximus picked it up, slowly, and stood facing the Emperor. And the fight began.\n\nCommodus rushed at Maximus and knocked him to the ground. Maximus got to his feet with difficulty. The arena seemed to be turning around. The sun danced off the Emperor’s armor and blinded him. He heard the noise of the crowd—now it seemed to be far away, now close.\n\nStanding behind the entrance, Juba saw a thin line of blood running out from under Maximus’s armor.",
        },
        {
          text: "Lucilla watched him in fear. He seemed to be looking straight at her. Could he see her? She held out her hand and called his name.\n\nCommodus struck him again. Then he raised his arms to the crowd. One or two people shouted, “Commodus!” The crowd loved a winner.\n\nMaximus almost fell again. The sun was bright, very bright. And then suddenly, beyond all this, he saw the sun shining on a pink wall . . . He saw a gate in the wall . . . and a field of apple trees beyond it . . .\n\nHe pushed himself forward and, as he did so, he struck Commodus. The crowd cheered.\n\nCommodus came forward again and knocked Maximus back to the ground. The crowd were silent. Only the sound of the two men could be heard.\n\nMaximus saw something else now . . . A woman stood in the doorway of a pink stone house . . . There was a field of wheat behind the house . . .\n\nCommodus stood over Maximus with his sword ready for the kill.\n\n“Maximus!” One person in the crowd called out in the silence.\n\nCommodus looked around, angrily. The crowd repeated the cry. “Maximus!” Commodus turned back and brought his sword down.\n\nBut the sound of the crowd had brought Maximus back to the arena and given him new strength. He pushed his sword up and knocked Commodus’s sword away. Suddenly he got to his feet and attacked the Emperor, forcing him back. The crowd cheered loudly.\n\nThen Maximus saw an opportunity and pushed his sword forward. It caught Commodus under his arm and he dropped his sword.\n\nCommodus called to Quintus. “Give me your sword!”\n\nBut Quintus just stared through him.\n\nCommodus turned to the guards. “A sword! Give me a sword!”\n\nSome started to come forward, but Quintus stopped them. “Put your swords away!” he ordered.",
        },
        {
          text: "Commodus looked around, suddenly frightened. He saw the great crowd and heard the name of his enemy on all sides.\n\n“Maximus! Maximus! Maximus!” they shouted. Senators joined in the cry. Juba and the gladiators shouted the name, too.\n\nLucilla stood in silence, her hand to her mouth.\n\nBut Maximus was dying. He could not stand. He dropped his own sword. He seemed to be reaching out toward something . . . a pink stone wall with a gate . . . a wheat field . . . the sound of a child’s laugh . . .\n\nCommodus saw Maximus fall to his knees and he stood over him. He took the small knife in his hand again and lifted it, ready to strike Maximus one last time.\n\nMaximus saw the knife coming toward him. He held Commodus’s arm and pulled him onto the ground. Suddenly finding power from somewhere, Maximus turned the knife around and pushed it deep into Commodus’s neck.\n\nThere was a look of surprise on the Emperor’s face, then he took one last breath and died.",
        },
        picture(
          11,
          "maximus-dies-in-arena",
          "Lucilla cradles the dying Maximus on the red-flowered sand of the Colosseum.",
        ),
        {
          text: "Maximus slowly stood, took one step forward, and reached out a hand. Quintus went to him. “Maximus . . .”\n\n“Quintus, free my men,” said Maximus.\n\nThe crowd was completely quiet.\n\nMaximus saw his own hand on the gate, pushing it open . . . Walking away from him was a woman, and a child running . . . They looked back and smiled at him . . .\n\nMaximus fell to the sand.\n\nOut of the silence, Lucilla crossed the arena to the place where he lay. She took him in her arms. She could see that she could not save him, but she wanted him to hear her before the end.\n\n“Maximus,” Lucilla said softly.\n\nMaximus’s dying eyes opened again. “Lucius is safe?” he asked.\n\n“Yes.”\n\n“Our sons live.”\n\nLucilla smiled. “Our sons live. And they are proud.” She kissed him, crying, and whispered, “Go to them. You’re home.”\n\nMaximus walked through the wheat field . . . The beautiful woman stopped and turned. She called to the boy. He stopped running and looked back. The boy then started running back along the road, toward the man in the wheat field, toward his father, who was coming home at last.\n\nMaximus died in Lucilla’s arms, as she placed him gently on the sand. When she stood up, the whole arena was watching her. She turned and spoke to the senators. “Rome is free again,” she said.\n\nLucilla stood over Maximus’s body as Gracchus and the senators came down onto the sand.\n\n“He was a soldier of Rome,” Lucilla said. “Honor him.”\n\nQuintus’s voice rang out, “Free the prisoners!”\n\nA hand turned a key, and Juba led the last of Proximo’s gladiators into the silent arena.\n\nGracchus stood by the body. “Who will help me carry this man?”\n\nA few voices broke the silence, calling Maximus’s name. Then many more voices joined in. The sound grew and filled the arena.\n\nThe gladiators picked Maximus up on their shoulders. Silent and proud, following Gracchus and the other senators in a slow march, they carried him out of the arena.\n\nLucilla stood for a long time, watching them go, while her mad brother lay dead on the bloody sand behind her.",
        },
      ],
      // ANSWER
      questions: [
        {
          question:
            "How did Proximo die when the royal guards broke into his school?",
          options: [
            {
              option:
                "He was killed at his desk holding the wooden sword Marcus Aurelius had given him.",
              isCorrect: true,
            },
            {
              option:
                "He died fighting alongside Maximus and Juba in the street outside.",
            },
            {
              option: "He drank poison before the guards reached his room.",
            },
          ],
        },
        {
          question: "What happened to Cicero when Maximus reached the street?",
          options: [
            {
              option:
                "He was pulled from his horse by a rope around his neck and killed with six arrows.",
              isCorrect: true,
            },
            {
              option:
                "He rode safely away to Ostia to gather the Roman legions.",
            },
            {
              option: "He opened the city gates for the gladiators to escape.",
            },
          ],
        },
        {
          question:
            "What did Commodus do to Maximus on the elevator under the Colosseum?",
          options: [
            {
              option:
                "He wounded him deeply in the side with a sharp knife and hid the cut under his armor.",
              isCorrect: true,
            },
            {
              option: "He offered him command of the Army of the North again.",
            },
            {
              option: "He poisoned his water bowl before the battle began.",
            },
          ],
        },
      ],
    },
    {
      id: "chapter-12",
      title: "Chapter 12 · Home, At Last",
      // LISTEN
      prose: [
        picture(
          12,
          "juba-buries-the-figures",
          "Juba kneels in the center of the silent Colosseum to bury the wooden figures of Maximus’s family.",
        ),
        {
          text: "The games had ended.\n\nThe Colosseum was empty and silent as Juba walked across the sand. Juba, now dressed in his African clothes, was a free man again. And soon he was going home.\n\nHe still heard one voice in the arena, though. He heard Maximus, the great fighter, asking about his home in Africa and talking to him about his own home in Spain.\n\nJuba moved to the center of the arena and found the exact place he was looking for: a small area of blood on the sand. He dropped to his knees and made a little hole in the ground. He took something from his pocket—the small wooden figures of Maximus’s wife and son.\n\nHe carefully put them in the hole and covered them with the earth that carried their loved one’s blood. Now it would be easier for them to find each other in the next world.\n\n“Now we are free,” he said loudly, looking around at the empty, silent arena. “This place will become dust, but I will not forget you.”\n\nHe stood above the place where Maximus had died. “I will see you again,” he said to his friend. He smiled the wide smile that he had smiled for Maximus in life and would soon smile for his own wife and daughters. “But not yet.”\n\nHe walked slowly out of the arena, looking back just once at the place, as the wind blew red flowers across the killing ground.",
        },
      ],
      // ANSWER
      questions: [
        {
          question:
            "Where was Juba planning to go after the games in Rome had ended?",
          options: [
            {
              option:
                "He was a free man again and was planning to return home to Africa.",
              isCorrect: true,
            },
            {
              option:
                "He was planning to build a new gladiator school in Rome.",
            },
            {
              option: "He was planning to join the Roman army under Quintus.",
            },
          ],
        },
        {
          question: "What did Juba bury in the center of the empty Colosseum?",
          options: [
            {
              option:
                "He buried the small wooden figures of Maximus’s wife and son.",
              isCorrect: true,
            },
            {
              option: "He buried the gold armor of Emperor Commodus.",
            },
            {
              option: "He buried the wooden sword that Proximo had owned.",
            },
          ],
        },
        {
          question:
            "What words did Juba say to his fallen friend before leaving the arena?",
          options: [
            {
              option:
                "He said, “Now we are free. I will see you again . . . but not yet.”",
              isCorrect: true,
            },
            {
              option:
                "He said, “Rome will remember Commodus as the greatest emperor.”",
            },
            {
              option:
                "He said, “I will never return to my wife and daughters.”",
            },
          ],
        },
      ],
    },
    {
      id: "retell-the-story",
      title: "Retell the Story",
      retell: {
        cards: [
          {
            img: `${imageBase}/chapter-1/the-battle-of-germania.avif?v=1`,
            alt: "Roman soldiers clash with Germans in the winter forest.",
            summary:
              "Maximus leads the Roman army to victory against the Germans in the forest.",
          },
          {
            img: `${imageBase}/chapter-2/emperor-and-maximus-battlefield.avif?v=1`,
            alt: "Marcus Aurelius walking across the battlefield with Maximus.",
            summary:
              "The dying emperor asks Maximus to protect Rome and give it to the Senate.",
          },
          {
            img: `${imageBase}/chapter-3/commodus-murders-marcus.avif?v=1`,
            alt: "Commodus holding his father in the dark tent.",
            summary:
              "Commodus murders his father and orders his guards to kill Maximus.",
          },
          {
            img: `${imageBase}/chapter-4/ruins-of-the-farm.avif?v=1`,
            alt: "Maximus weeping at the ruins of his farm in Spain.",
            summary:
              "Maximus escapes to Spain, finds his family dead, and is captured by slavers.",
          },
          {
            img: `${imageBase}/chapter-5/chained-in-the-arena.avif?v=1`,
            alt: "Maximus and Juba chained together fighting in the Moroccan arena.",
            summary:
              "Proximo buys Maximus, and Maximus wins his first arena fight with Juba.",
          },
          {
            img: `${imageBase}/chapter-6/commodus-arrival-rome.avif?v=1`,
            alt: "Commodus arriving in Rome on his royal carriage.",
            summary:
              "Commodus enters Rome and plans one hundred and fifty days of gladiator games.",
          },
          {
            img: `${imageBase}/chapter-7/maximus-are-you-not-entertained.avif?v=1`,
            alt: "Maximus shouting to the crowd in the Moroccan arena.",
            summary:
              "Maximus wins the Moroccan crowd and learns Proximo’s gladiators are going to Rome.",
          },
          {
            img: `${imageBase}/chapter-8/maximus-reveals-identity.avif?v=1`,
            alt: "Maximus removing his helmet to confront Commodus in the Colosseum.",
            summary:
              "In the Colosseum, Maximus takes off his helmet and tells Commodus his real name.",
          },
          {
            img: `${imageBase}/chapter-9/maximus-vs-tigris.avif?v=1`,
            alt: "Maximus fighting Tigris and chained tigers in the Colosseum.",
            summary:
              "Maximus defeats Tigris of France and refuses the emperor’s order to kill him.",
          },
          {
            img: `${imageBase}/chapter-10/maximus-gracchus-meeting.avif?v=1`,
            alt: "Maximus meeting Lucilla and Gracchus in secret.",
            summary:
              "Lucilla and Gracchus plan to help Maximus escape and bring his loyal soldiers.",
          },
          {
            img: `${imageBase}/chapter-11/commodus-and-maximus-duel.avif?v=1`,
            alt: "Maximus and Commodus fighting their duel in the arena.",
            summary:
              "Commodus wounds Maximus secretly, but Maximus kills him in the arena before dying.",
          },
          {
            img: `${imageBase}/chapter-12/juba-buries-the-figures.avif?v=1`,
            alt: "Juba burying the small wooden figures in the center of the Colosseum.",
            summary:
              "Juba buries Maximus’s wooden family figures in the sand and returns home free.",
          },
        ],
      },
    },
  ] satisfies AudiobookSection[],
};
