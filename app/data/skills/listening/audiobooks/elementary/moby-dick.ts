import type { AudiobookSection } from "../index";

const imageBase = "/media/images/skills/listening/audiobooks/elementary/moby-dick";
const localBase = "local-media/images/skills/listening/audiobooks/elementary/moby-dick";

const picture = (chapter: number, name: string, imageAlt: string) => ({
  localMedia: `${localBase}/chapter-${chapter}/${name}.avif`,
  r2: `${imageBase}/chapter-${chapter}/${name}.avif?v=1`,
  imageAlt,
});

export const mobyDick = {
  slug: "moby-dick",
  title: "Moby Dick",
  audio: "",
  sections: [
    {
      id: "summary",
      title: "Introduction",
      // LISTEN
      prose: [
        {
          localMedia: `${localBase}/introduction/whaleboat.avif`,
          r2: `${imageBase}/introduction/whaleboat.avif?v=1`,
          imageAlt: "A whaling boat rides a high wave as the white whale lifts its tail.",
        },
        { text: "“I’m going to finish this! I’ll stop when the white devil is dead—with my harpoon in his white devil’s body.”" },
        { text: "Captain Ahab hates Moby Dick—the “white devil”—because he lost a leg to the white whale in a fight. Now Ahab, the captain of a whaling ship, can only think of one thing. He has to find Moby Dick and kill him." },
        { text: "Many of the other sailors on the ship don’t know about their captain’s plan. Ishmael is a young sailor and this is his first whaling job. He and his new friend, Queequeg, sail with Captain Ahab on this exciting—and dangerous—trip. Also on the ship are Starbuck, Stubb, and other whalers from different countries. Will they find Moby Dick? What will happen next?" },
        { text: "Herman Melville was born in 1819 in New York City. His father died when Herman was twelve. There was no money after that, so from the age of fifteen Herman had to work. He had many jobs. He worked in a bank and he was a schoolteacher. Then he began working on ships. He left New York in 1841 on his first whaling ship, the Acushnet. Herman loved the ocean, but whaling was a very hard life. He left the ship after eighteen months, but his life on the Acushnet gave him ideas for Moby Dick and other stories. He sailed back to the United States in 1844 and wrote books about his exciting life on the ocean. People loved them and they sold well. In 1847 he married and bought a farm. He began to write Moby Dick in 1850, but people didn’t like it as much as his earlier books. Herman Melville moved back to New York in 1863 and died there in 1891." },
        { text: "Now people around the world know the story of Captain Ahab and the white whale, Moby Dick. Some people say that it is the best book in the English language." },
      ],
    },
    {
      id: "chapter-1",
      title: "Chapter 1 · My Story Begins",
      // LISTEN
      prose: [
        { text: "He is out there—in the ocean. But he is here too—in my dreams, always in my dreams. He will never leave me. He is whiter than the first beautiful snow in winter—whiter than the stars in the sky on a warm summer’s night. But he brings only death. He is Moby Dick—the white whale." },
        { text: "My name is Ishmael and this is my story. I’m a sailor and I work on different ships. I love my life on the ocean. It’s sometimes dangerous but never, never boring. I feel sad when I’m not on a ship." },
        { text: "One November day I thought, “I want to work on a whaling ship.” Why did I want to be a whaler? I can’t tell you. The life of a whaler is very dangerous. The men are away from their homes and families for years. Many never come back. Their wives wait at home. They stand and look at the ocean with sad eyes. But I wanted to visit exciting new places and I wanted to see the whales." },
        { text: "The first American whalers sailed from the town of Nantucket, so I went there too. I arrived on a cold, dark night and looked for a room. I was tired, so I went into the first place. The men inside drank and talked loudly. A large man with a red face stood behind the bar." },
        { text: "“Do you have a room for tonight?” I asked him." },
        { text: "“Our rooms are full,” he said. “The men are here for the whaling ships. I’ll have to put you in a room with Queequeg.” Then he smiled and looked around at the other men." },
        { text: "“Who’s Queequeg? Where is he?” I asked." },
        { text: "“Oh, he’s a whaler. He’s out now, but he’ll be back later,” said the man. Then he smiled again and the other men laughed loudly." },
        { text: "I didn’t understand, but I was very tired. So I went to the room and got into bed. I fell asleep very quickly." },
        { text: "A noise outside the door woke me up. I opened my eyes but I didn’t speak. The door opened and a man came in. It was dark, so I couldn’t see him well. Then he lit a fire in the fireplace." },
        { text: "When I saw him in the light of the fire, I sat up. He was a huge man and very, very ugly! He had black lines over his face and body, and almost no hair on his head. He wore a strange skirt and no other clothes." },
        { text: "The huge man suddenly jumped onto my bed." },
        { text: "“Help!” I shouted. “Help!”" },
        { text: "The barman ran in. “Stop, Queequeg! This man wants a bed for tonight. He’s sleeping here.” Then he turned to me. “This is Queequeg—the finest whaler on the ocean. Don’t be afraid. He won’t hurt you!” He laughed and left us." },
        { text: "After he left, we were very quiet. “I’m sorry,” I said." },
        { text: "“I too,” Queequeg said. His English was slow and careful." },
        { text: "We began to talk and then we couldn’t stop! Queequeg listened to my life story and I listened to his. He came from Kokovoko, a long way away in the Pacific Ocean. He had a good life because his father was an important man. But Queequeg wanted to see the world. So he left his home and sailed away in his small boat. A whaling ship found him and gave him work. Queequeg was strong and quick so he was a fine whaler now. He never went home." },
        { text: "When the morning came, we were great friends. Queequeg stood up and shouted, “You will find us a whaling ship today! You and I will sail around the world!”" },
        { text: "And do you know something? He was right! Queequeg knew because he could see the future. I learned this later. He was a strange and wonderful new friend." },
        picture(1, "ishmael-and-queequeg", "Ishmael and Queequeg become friends beside the fire at the Nantucket inn."),
      ],
      // ANSWER
      questions: [
        {
          question: "Who tells the story?",
          options: [
            { option: "Ishmael tells the story.", isCorrect: true },
            { option: "Queequeg tells the story." },
            { option: "Captain Ahab tells the story." },
          ],
        },
        {
          question: "Where does Ishmael meet Queequeg?",
          options: [
            { option: "He meets him on the street in Nantucket." },
            {
              option: "He meets him at an inn in Nantucket.",
              isCorrect: true,
            },
            { option: "He meets him in Kokovoko." },
          ],
        },
        {
          question: "Where did Queequeg come from?",
          options: [
            { option: "He came from Nantucket in America." },
            { option: "He came from a small island in the Atlantic." },
            {
              option: "He came from Kokovoko in the Pacific Ocean.",
              isCorrect: true,
            },
          ],
        },
      ],
    },
    {
      id: "chapter-2",
      title: "Chapter 2 · We Find Our Ship",
      // LISTEN
      prose: [
        { text: "That morning I looked around Nantucket for a good whaling ship. I stopped looking when I saw the Pequod. It was tall and strong. Its wood was dark from many years on the wild oceans." },
        { text: "I went onto the ship. A man sat at a table with a big book in front of him. He wore a long black coat and a big black hat. He didn’t smile." },
        { text: "“This is a fine ship and I want to go whaling with you! Where do I write my name, Captain?” I asked happily." },
        { text: "“I’m not the captain. Captain Ahab is sick. He’s down below. I’m Starbuck. Are you a whaler?” he asked." },
        { text: "“No, but I’m a good sailor,” I answered. “You can ask the captains of my other ships.”" },
        { text: "“I’m not interested in your captains and your ships,” he said. “Sailing is not whaling. Whaling is a hard life. You’ll be away from home for many years. The work is difficult. You have to be strong and fast. And it’s very dangerous.”" },
        { text: "“I want to learn. And I want to see the world,” I said." },
        { text: "“Oh, you’ll see the world. And you’ll see more—good and bad. Some very bad things.”" },
        { text: "He looked at me for a minute. Then he spoke again. “I’ll tell you about whaling. Captain Ahab has only one leg. And do you know why? Because a whale took his other leg. A huge whale took it off!”" },
        { text: "I said nothing. What could I say?" },
        { text: "“So, you want to be a whaler on Captain Ahab’s ship. Can you look into the eye of a whale? Can you stand in front of its huge mouth and throw your harpoon?”" },
        { text: "“I can and I will!” I shouted. “I’m not afraid. I’m a good sailor. You’ll see! This is my life and I...”" },
        { text: "He stopped me and turned the big book around. “Write your name here,” he said. His eyes were tired." },
        { text: "“Thank you. You won’t be sorry,” I said." },
        { text: "“Don’t forget my words,” he answered." },
        { text: "“I have a friend. He’s a good whaler,” I said." },
        { text: "“We’ll see. Bring him tomorrow,” said Starbuck." },
        { text: "Queequeg and I went to the Pequod the next day. The men on the ship laughed at this huge, ugly man. Queequeg didn’t say anything. He looked down at the water from the ship. Then he turned and spoke to the men." },
        { text: "“Do you see that bird?” he asked." },
        { text: "The men looked, but they couldn’t see anything." },
        { text: "“There,” said Queequeg." },
        { text: "The men looked carefully this time and saw a small dead bird a long way away on the water." },
        { text: "“That bird is a whale’s eye,” said Queequeg. He threw his harpoon and hit the bird. “Now that whale is dead,” he said." },
        { text: "The men were quiet. Queequeg was better than every other man on that ship. And so the Pequod had two new whalers." },
        { text: "We went to our room and got our things. An old man stopped us on the street before we got back to the Pequod." },
        { text: "“Are you sailing with Captain Ahab? Do you know him?” he asked." },
        { text: "“Yes, we’re sailing with him. He’s sick now. But we’ll meet him later,” I answered." },
        { text: "“Sick!” he shouted. “Yes! He’s a sick man. He’s the DEVIL!”" },
        { text: "“And who are you?” I asked." },
        { text: "“I’m Elijah,” he answered." },
        { text: "“Why do you say this about Captain Ahab? Men say that he’s a good whaler. He knows the ocean.”" },
        { text: "“They’re right,” answered the man quietly. Then his eyes turned big and wild. “But he’s the DEVIL! I sailed with him. I know! And his men are the Devil’s helpers!” He looked at me strangely. “He only has one leg. Do you know Captain Ahab’s story?”" },
        { text: "I suddenly felt afraid. “Of course we do,” I said. I turned to Queequeg. “Come my friend,” I said. “Let’s leave this crazy old man.” And we went quickly to the ship." },
        { text: "We sailed on Christmas morning. Captain Ahab didn’t come up and meet the whalers. But every night we heard him. He walked up and down ... up and down..." },
        { text: "One night we heard Starbuck speak. “Please Captain. Stop. You’re waking your men up.”" },
        { text: "“No! I can’t sleep, so my men won’t sleep. They can think of whales in their beds—dead whales. That’s their job!” shouted Captain Ahab." },
        { text: "I thought of Elijah’s words: “the Devil’s helpers.” Were the men on the Pequod devils? There was unhappy Starbuck. Then there was Stubb. He was very different. He always laughed and told funny stories. From my bed I looked around at my neighbors —Bildad, Tashtego, Daggoo, Flask, Manxman, and the other whalers. They were from many different countries and had interesting stories. They weren’t all good men, but they weren’t devils. Who were Captain Ahab’s devils?" },
      ],
      // ANSWER
      questions: [
        {
          question: "What is the name of the ship Ishmael and Queequeg join?",
          options: [
            { option: "They join the Albatross." },
            { option: "They join the Pequod.", isCorrect: true },
            { option: "They join the Rachel." },
          ],
        },
        {
          question: "Who is the ship's captain?",
          options: [
            { option: "Starbuck is the captain." },
            { option: "Fedallah is the captain." },
            { option: "Captain Ahab is the captain.", isCorrect: true },
          ],
        },
        {
          question: "What warning does Elijah give Ishmael?",
          options: [
            { option: "He warns him that the Pequod is too old to sail." },
            { option: "He warns him that the whalers will not pay him." },
            {
              option:
                "He warns him that Ahab is like the Devil and that his men are the Devil’s helpers.",
              isCorrect: true,
            },
          ],
        },
      ],
    },
    {
      id: "chapter-3",
      title: "Chapter 3 · Captain Ahab's Story",
      // LISTEN
      prose: [
        { text: "For three weeks Captain Ahab stayed below. Then one day, suddenly, he was there in front of us. He was a thin man, but he was strong. He had a hard face with lines on it from years of sun and wind. His hair was gray and wild. His clothes were black." },
        { text: "Then I saw it—his white whalebone leg. And an ugly white line ran down from the top of his head. Did it go down to his feet? Who—or what—did that to him? What fight did he lose so badly?" },
        picture(3, "ahab-addresses-crew", "Captain Ahab addresses the crew from the raised deck of the Pequod."),
        { text: "He stood and looked at us with angry eyes. “What do you do when you see a whale?” he suddenly shouted." },
        { text: "“Shout, sir,” answered the men." },
        { text: "“Good! Look at this!” He showed us some gold. “I want one whale—a white whale. One of you will see this whale first! That man will get this gold!”" },
        { text: "We stood quietly. Whalers don’t make much money. We thought about the gold. We could buy a lot of nice things with it." },
        { text: "“You’ll know him when you see him,” said Captain Ahab. “He’s the biggest whale in the oceans.”" },
        { text: "“I saw this whale.” said Queequeg to me. “He is a mountain! Very big. Very strong. I put my harpoon in him. He got away!”" },
        { text: "“I have to find this whale! I WILL find him!” shouted Captain Ahab." },
        { text: "“Are you talking about Moby Dick?” asked Tashtego." },
        { text: "“Yes!” answered Captain Ahab." },
        { text: "“Moby Dick took your leg?” said Starbuck quietly." },
        { text: "Captain Ahab shouted angrily at Starbuck. “Yes! He took my leg. He took half of me. Now I’m half a man. And Moby Dick will pay for this! I’ll follow him to South America, to Africa. I’ll follow him to the end of this world. I’ll see him dead!” He turned to the other whalers. “Are you with me, men?”" },
        { text: "“Yes!” they shouted. They were excited. They saw the gold! They shouted and laughed." },
        { text: "Only Starbuck stood quietly. His face was as dark as the sky before it rains." },
        { text: "“What’s your problem?” Captain Ahab asked him angrily. Then he smiled. “It’s too dangerous. Is that the problem?”" },
        { text: "“I’m not afraid of dangerous work,” answered Starbuck. “But I work for whale oil. I fight whales for their oil—for money. You hate this whale. How much oil will that bring you? How much money?”" },
        { text: "“When I kill Moby Dick, I’ll be rich in here!” shouted Captain Ahab and he hit his body with his hand. He turned and started to walk away." },
        { text: "“Are you going to follow this animal because it won a fight with you? It’s wrong. It’s crazy!” shouted Starbuck." },
        { text: "When he heard this, Captain Ahab turned on his whalebone leg. He was very angry now and he shouted in Starbuck’s face." },
        { text: "“This whale is evil. Do you understand? White is the color of ice and ice takes strong ships down under the water. White is the color of a man’s eyes when he can’t see. White is the color of dead men. White is evil and this whale is evil. He’s laughing at me. I’ll only be free when this evil is dead! Dead!”" },
        { text: "The color left Starbuck’s face. He was the loser of this fight and Captain Ahab knew it. He turned to the men again." },
        { text: "“Drink! Death to Moby Dick!” he shouted." },
        { text: "The men put their harpoons up high and shouted too, Then they drank and danced." },
        { text: "Later that same night the men were asleep and the ship was quiet. I was outside with Pip, the little cook boy. We had to put water out for the next day’s whaling." },
        { text: "“Listen,” said Pip. “Can you hear that? I hear men.”" },
        { text: "The whalers were at the other end of the ship. There was nobody there." },
        { text: "“I don’t hear anything,” I said." },
        { text: "“No, listen!” said Pip. “There are men below us—five or six of them. Can’t you hear them?”" },
        { text: "“It’s the ocean, Pip. It’s playing games with you,” I answered." },
        { text: "“I have good ears,” said Pip. He was angry with me and walked away." },
        { text: "I watched him go. Then I sat and looked up at the stars. I dreamed of the white whale. I dreamed of gold." },
      ],
      // ANSWER
      questions: [
        {
          question: "What happened to Captain Ahab's leg?",
          options: [
            { option: "He lost it in a storm at sea." },
            {
              option: "Moby Dick took it in an earlier fight.",
              isCorrect: true,
            },
            { option: "A shark took it while he was swimming." },
          ],
        },
        {
          question:
            "What does he offer to the first sailor who sees Moby Dick?",
          options: [
            { option: "He offers him a new boat." },
            { option: "He offers him a barrel of oil." },
            { option: "He offers him some gold.", isCorrect: true },
          ],
        },
      ],
    },
    {
      id: "chapter-4",
      title: "Chapter 4 · Our First Whale",
      // LISTEN
      prose: [
        { text: "“Whale!” shouted Tashtego from the top of the ship. “Whale!” Captain Ahab came quickly. “Get the boats!” he shouted. The whale sent a shower of water up into the sky." },
        { text: "Suddenly five men came up from below and stood by Captain Ahab. Their faces were dark and they had long black hair. They wore strange wide pants and no shirts or shoes. One of the men was older. He was darker and only had one tooth. He wore a strange white hat, so we couldn’t see his hair. His black eyes looked only at Captain Ahab. These were Captain Ahab’s devils!" },
        { text: "“Fedallah! Go!” Captain Ahab shouted to this man." },
        { text: "Three small boats went down into the water. Captain Ahab’s men came too, in their boat. His men were strong and their boat quickly sailed in front of ours." },
        { text: "I turned to Pip. “I understand now! These are the men! You heard them speaking before!”" },
        { text: "“I told you!” Pip shouted back." },
        { text: "“Stop talking and row!” shouted Stubb from the back. “Do you think this is a tea party?” Stubb always shouted at us—but we were never afraid of him. He always had a smile on his face." },
        { text: "Starbuck was the captain of our small boat. He didn’t talk to us, but we heard him say quietly, “Who are those men? What’s Captain Ahab doing?”" },
        { text: "Captain Ahab shouted to his boat from the Pequod, but his men only had ears for Fedallah. Their eyes never left Fedallah’s face and their boat went faster and faster." },
        { text: "This was my first whale! “Maybe we’ll kill it!” I thought. I was excited. Every whaler was excited. But why weren’t we afraid?" },
        { text: "Because our heads were full of money—oil—gold! The sky suddenly turned dark with rain, but we didn’t go back. “We have time. We can kill a whale before the heavy rain comes,” said Starbuck." },
        picture(4, "ahab-and-harpooners", "Captain Ahab speaks to Fedallah and the other harpooners on deck."),
        { text: "Queequeg stood ready with his harpoon in the front of our boat. Suddenly the whale was there again. It came up out of the water—under our boat! Men and harpoons went everywhere. Then the heavy rain came. In minutes our boat was full of water. Strong winds took our sails down. The whale left us and swam down into the dark water." },
        { text: "After some time the wind stopped. We waited, and day turned to night. We couldn’t see anything. Where were we? Where were the other boats? The men weren’t angry with Starbuck. The weather can play games with the best sailors." },
        { text: "More hours came and went. We were wet, tired, and afraid. Then we saw a large black thing in the water. Was it the whale again? No! It was the Pequod. But the men couldn’t see us!" },
        { text: "“It’s going to hit us!” shouted Stubb. We jumped into the ocean and began to shout for help. When the men on the Pequod heard us, they put ropes down. Then they helped us onto the ship. The other men were there—Captain Ahab’s men too. They turned back when they didn’t see the white whale." },
      ],
      // ANSWER
      questions: [
        {
          question: "Who are the men Captain Ahab keeps hidden?",
          options: [
            {
              option: "They are Fedallah and four other men.",
              isCorrect: true,
            },
            { option: "They are Starbuck and Stubb." },
            { option: "They are Queequeg and Tashtego." },
          ],
        },
        {
          question: "What happens to the whaling boats after the first chase?",
          options: [
            { option: "They go back to Nantucket with the whale." },
            { option: "They stay together and kill the whale." },
            {
              option:
                "They become separated in bad weather, but the Pequod rescues the crews.",
              isCorrect: true,
            },
          ],
        },
      ],
    },
    {
      id: "chapter-5",
      title: "Chapter 5 · The Albatross and the Samuel Enderby",
      // LISTEN
      prose: [
        { text: "We fought and killed many whales after that first night. But our work didn’t finish when we killed them. We then had to climb down onto the dead whale and cut off the fat. We had to work quickly because sharks came for the whale meat. Sharks could eat a whale in one night, and some of these whales were almost as big as our ship." },
        { text: "We cut off large squares of fat and pulled these squares onto the ship. This was a long, hard job. It was also dangerous because sharks swam around us. We then cooked the fat and made oil. When the oil was ready, we put it into barrels." },
        { text: "Oil gave us light and made us warm. We could sell it to people around the world. Oil was our money. But did this make Captain Ahab happy? No. The money wasn’t important to him. He only thought about Moby Dick. He could only hate. He stood for hours on the ship—in the rain, in the snow—and looked at the ocean. When other ships went past, he didn’t ask them, “How are you? Do you want help?” He only asked, “Did you see the white whale?”" },
        { text: "One day we met the Albatross. It was on its trip home after four long years on the ocean. The ship and its whalers looked ready for home. The men were tired and thin, with large, hungry eyes." },
        { text: "The wind was strong that day, so the Albatross couldn’t come near us. But the captain put his hand up and smiled. Captain Ahab shouted from the Pequod,“Did you see the white whale?”" },
        { text: "The captain shouted his answer, but the wind carried his words away. Captain Ahab put his hand behind his ear, but he couldn’t hear the captain." },
        { text: "“Aghhhh! This wind!” he shouted. “Listen! Tell people at home we’re sailing around the world. We’ll bring back the teeth of the devil whale!”" },
        { text: "Starbuck stood and watched Captain Ahab. “Is he forgetting his wife and child at home?” he said to me." },
        { text: "“Wife and child?” I asked. Did Captain Ahab really have a family?" },
        { text: "“Oh, yes. His family is waiting for him,” said Starbuck. “And my family is waiting for me. Every day my wife, Mary, takes our son to the beach. They look at the ocean. They hope that they’ll see our sails one day.”" },
        { text: "I thought about the other men on our ship. How many of these men had families? What did they leave behind them when they went on the whaling ships? Who waited for them?" },
        { text: "“Nobody’s waiting for me,” I thought. “I want a wife and child. I’d like to go home to them.”" },
        { text: "Day after day nothing changed. Captain Ahab always asked other ships about the white whale. Some captains knew about Moby Dick. Some laughed at Captain Ahab. “Moby Dick is only a whalers’ story—nothing more!” they said." },
        { text: "Then one day we met the Samuel Enderby. The ocean was quiet and the captain, Captain Boomer, came onto our ship. He was a friendly man and smiled at us. He only had one arm." },
        { text: "“Did Moby Dick take your arm?” Captain Ahab asked excitedly." },
        { text: "“Yes, I lost my arm to the white whale,” the captain answered." },
        { text: "Captain Ahab’s face lit up. He was happy! “Come with me! The white devil will pay for your arm and my leg!” he shouted happily." },
        { text: "“Oh, no. I can’t do that,” the captain answered. “One arm is better than no arms or legs! I want my life! I think I’ll leave Moby Dick in the ocean.”" },
        { text: "“Leave him!” shouted Captain Ahab. He turned his back to Captain Boomer for a minute. Then he turned around and shouted at him. “Get off my ship! You’re afraid! I’m not afraid. I’ll find Moby Dick. I’ll look him in the eye! I’ll kill him!”" },
        { text: "The smile left Captain Boomer’s face. “I hope—for you and for your men—that you never find Moby Dick.”" },
        { text: "And without another word he left our ship." },
      ],
      // ANSWER
      questions: [
        {
          question: "What do the whalers make from whale fat?",
          options: [
            { option: "They make soap from the whale fat." },
            { option: "They make oil from the whale fat.", isCorrect: true },
            { option: "They make food from the whale fat." },
          ],
        },
        {
          question: "What happened to Captain Boomer when he met Moby Dick?",
          options: [
            {
              option: "He lost an arm to the white whale.",
              isCorrect: true,
            },
            { option: "He lost a leg to the white whale." },
            { option: "He lost his ship to the white whale." },
          ],
        },
      ],
    },
    {
      id: "chapter-6",
      title: "Chapter 6 · Moby Dick",
      // LISTEN
      prose: [
        { text: "Captain Ahab didn’t sleep very often now. We saw the light from his room on many nights. He sat at his table. He looked at his maps and planned. Where was Moby Dick? How could we find him? He only talked to Fedallah. We could hear the two men in Captain Ahab’s room. Captain Ahab often shouted angrily, but Fedallah always spoke quietly. Fedallah was different from other" },
        picture(6, "ahabs-map", "Captain Ahab studies maps and charts in his cabin."),
        { text: "men. He stayed away from the other whalers. He sat high up in the sails at night and watched for whales. He slept in the day." },
        { text: "“Why does he watch for whales at night?” we asked.“Does he have the eyes of a cat? Can he see in the dark?”" },
        { text: "And why did Captain Ahab only listen to this man? Fedallah wasn’t God." },
        { text: "“He can see the future,” said some whalers." },
        { text: "Could Fedallah really see the future? What did he see? What did he tell Captain Ahab?" },
        { text: "One night Starbuck found Captain Ahab asleep at his table, with the light on and his maps around him." },
        { text: "“Crazy old man,” he said quietly. “You sleep tonight, but your dreams are full of your white whale. You hate Moby Dick and you’re taking me and our men with you. To what? Our deaths?”" },
        { text: "That same night we heard Fedallah. “The white whale!” he shouted." },
        { text: "I ran and woke the other men. We looked up and saw Fedallah at the top of the sails. He looked out at the ocean and showed us the whale. “There!” he shouted." },
        { text: "Suddenly a huge shower of water went up. Then a second shower. We could see something white on the water. It was a white whale! Was it Captain Ahab’s white whale? Now we understood. Fedallah watched at night because you could see a white whale at night." },
        { text: "Captain Ahab was there. His face was as happy as a child’s face on Christmas morning. “Put the sails up! Faster!” he shouted." },
        { text: "The white whale sent three more showers of water high up into the sky. The water looked beautiful in the light of the stars." },
        { text: "“Follow him!” shouted Captain Ahab." },
        { text: "We started to go after the whale, but it quickly swam under the water. We lost it." },
        { text: "“Was that really Moby Dick?” I asked Queequeg. “Will we see him again?”" },
        { text: "Queequeg cleaned his harpoon and looked at the ocean. “He will come again,” he said." },
        { text: "And he did. He came the next night. And the night after that —always at the same time." },
        { text: "“He wants me to follow him,” said Captain Ahab on the third night. “He’s showing us the way.”" },
        { text: "I was suddenly very afraid. We had to stay with Captain Ahab to the end. We couldn’t leave. I couldn’t change my future now." },
      ],
      // ANSWER
      questions: [
        {
          question: "What does Captain Ahab study while searching for Moby Dick?",
          options: [
            { option: "He studies the stars every night." },
            { option: "He studies the other captains’ books." },
            {
              option: "He studies his maps and plans the route.",
              isCorrect: true,
            },
          ],
        },
        {
          question: "Who does Ahab talk to about his plans?",
          options: [
            { option: "He talks to Starbuck about his plans." },
            { option: "He talks to Fedallah about his plans.", isCorrect: true },
            { option: "He talks to Pip about his plans." },
          ],
        },
      ],
    },
    {
      id: "chapter-7",
      title: "Chapter 7 · Pip's Story",
      // LISTEN
      prose: [
        { text: "You met our cook’s boy, Pip, earlier in my story. Pip was a young black American boy. He was only fourteen. A whaling ship wasn’t a nice place for a boy, but Pip liked his work. He sang in the kitchen when he helped the cook. But things changed for him." },
        { text: "After many weeks we lost Moby Dick and we started to look for other whales again. One of Stubb’s men broke his arm, so he couldn’t row. Stubb put Pip in our boat on the next whaling trip because there was no other man. Pip didn’t want to go. We could see that in his face. But he always wanted to help, so he went quietly. Our first trip was fine and Pip felt happier at the end of it." },
        { text: "On our second trip Tashtego’s harpoon hit a whale behind its eye. The angry whale turned around and hit the boat. Pip jumped up—and then out of the boat!" },
        { text: "When he jumped, the harpoon rope caught him. The whale started to swim away fast. It pulled Pip behind it. We could see Pip’s head go in and out of the water." },
        { text: "“Stupid boy!” shouted Tashtego. He stood up with his knife. He could cut the rope and free the boy." },
        { text: "He looked at Stubb. Stubb liked the boy, but he didn’t want to lose the whale." },
        { text: "“Cut the rope!” shouted Starbuck angrily." },
        { text: "Tashtego cut the rope and the whale swam away. They pulled Pip back into the boat. The men were very angry with him." },
        { text: "“Never jump out of the boat again!” said Stubb. “We’ll have to leave you. Who will bring us more money—you or a whale?” On the third trip Pip jumped again when a whale hit the boat. He was a young boy—a cook—not a whaler. He was afraid. This time Stubb left him in the ocean." },
        { text: "“Please come back!” Pip shouted. “Please don’t leave me! The sharks will eat me!”" },
        { text: "But the boat went after the whale. Pip was in the ocean for a long time. The water was as cold as ice and Pip was afraid. The ocean was very dangerous." },
        { text: "Stubb sent the Pequod for him after we got our whale. When Pip climbed the rope, Captain Ahab put out his hand to him. Pip was a little crazy now. When he saw Captain Ahab’s hand, he saw the hand of God." },
        { text: "“Thank you, God!” he cried." },
        { text: "After that day Pip was a different person. He followed Captain Ahab everywhere. He was always with him. And Captain Ahab was a different man when he was with Pip. He never shouted at him. He smiled and was kind to him." },
        { text: "After many days of this Starbuck got angry and shouted at Pip. “Captain Ahab is not God! Stop following him, you crazy boy!”" },
        { text: "“Why are you angry? The boy doesn’t understand,” I said to Starbuck." },
        { text: "“I’m not angry. I’m afraid. I know the boy is crazy. But Captain Ahab? Does he think he’s God? Is he ... ?” He stopped before he said the word “crazy.” “This is not good. It’s wrong!” said Starbuck. Then he walked away." },
        picture(7, "pip-at-sea", "Pip reaches toward a distant whaling boat after falling into the sea."),
      ],
      // ANSWER
      questions: [
        {
          question: "Who falls into the sea during a whale hunt?",
          options: [
            {
              option: "Pip, the young cook’s boy, falls into the sea.",
              isCorrect: true,
            },
            { option: "Stubb falls into the sea." },
            { option: "Tashtego falls into the sea." },
          ],
        },
        {
          question: "How does the experience affect him?",
          options: [
            { option: "He becomes angry and leaves the ship." },
            { option: "He becomes a strong whaler after it." },
            {
              option:
                "He becomes frightened and confused after being left alone in the water.",
              isCorrect: true,
            },
          ],
        },
      ],
    },
    {
      id: "chapter-8",
      title: "Chapter 8 · Queequeg's Coffin",
      // LISTEN
      prose: [
        { text: "Some days later we heard shouts from below: “Captain! Captain Ahab!”" },
        { text: "It was Starbuck. He ran to Captain Ahab—very fast. Starbuck was a young man. When you saw his black clothes and sad face, you could forget that." },
        { text: "“What is it?” Captain Ahab asked him." },
        { text: "“The barrels, Captain. There’s a problem with some of the barrels. We’re losing oil! We have to stop the ship. The men have to change the bad barrels.”" },
        { text: "“I’m not going to lose a day’s sailing because of some barrels. No. We’re not going to stop,” answered Captain Ahab." },
        { text: "“But—Captain! We’re losing a lot of oil!” Starbuck shouted. The men stopped working and watched. “You have to stop! We’ll lose everything!”" },
        { text: "“No! We’re very near Moby Dick. I can feel it. We have to find him,” answered Captain Ahab." },
        { text: "Starbuck was afraid. We could see this in his face. But he was very angry too. He didn’t leave." },
        { text: "“But the men! Our wives and children! We’re here because we want food for our families. The money from the oil is important to us. We have to live. We want to live! Where are you taking us? What are you doing to us?”" },
        { text: "Captain Ahab took out his gun. “Oil is not my God! We will not stop!” he shouted. “Do you understand?!”" },
        { text: "Not one man spoke. Nobody moved. We stood and watched. Starbuck slowly turned from the gun and started to walk away. “I can’t win this fight,” he said. “You have the gun.” Then he turned around and looked at Captain Ahab. He spoke quietly." },
        { text: "“But be careful, Captain Ahab. Not of me—I’m not the problem. You are.” He turned and walked away. Captain Ahab didn’t speak. He watched Starbuck go. Then he put his gun down and went to his room. Later that day Captain Ahab shouted for the men to come to him. “Starbuck says we have a problem with some of the barrels,” he said. “We’re going to stop and change them. Take down the sails.”" },
        { text: "Starbuck’s face was happy. He didn’t speak, but his eyes said “thank you.”" },
        { text: "We worked day and night on the barrels. It was very hot below and oil was everywhere. The barrels were very heavy and only the strongest men could move them. Queequeg had to do a lot of this hard, heavy work. After three days we finished. The men were tired and some were sick from the work. Queequeg slept outside that night. He wanted to get away from the hot rooms below. But it was very cold outside." },
        { text: "The next morning Queequeg was very sick. His body was as cold as ice one minute and then as hot as fire. He couldn’t see. He couldn’t speak." },
        { text: "I stayed with him. “I’m here,” I said. “My dear friend, I won’t leave you. You’ll get better.”" },
        { text: "After two days Queequeg called the other men to his bed. “Make me a coffin,” he said.“I am going to die.”" },
        { text: "“No! You aren’t going to die! You can’t leave me!” I cried." },
        { text: "“Yes, my friend. I am going to die. Men, please make my coffin. Do not throw my body into the cold ocean.”" },
        { text: "The men made Queequeg his coffin. When they finished it, they brought it to him." },
        { text: "“Bring my harpoon,” he said. “And some food and water.” We put his harpoon next to him and brought him food and water." },
        { text: "“Put them in my coffin,” he said. So we put them in." },
        { text: "“Now put me in the coffin,” he said." },
        { text: "“No!” we shouted." },
        { text: "“I want to try it,” he said. So we put him inside and closed it." },
        { text: "After some minutes he spoke. “It is good. Now I will go to my bed again.”" },
        { text: "He looked at the coffin from his bed. Then he closed his eyes and slept." },
        { text: "I sat and cried. I waited. The other men were very sad too. Queequeg was a good man—and the best whaler on the ocean." },
        { text: "Then one morning Queequeg sat up. “I cannot die now,” he said. “I have to do some things first. I will die later. Now I will go to work.”" },
        { text: "Nobody could understand! But we put his coffin away— down with the barrels of oil—and went back to our work." },
      ],
      // ANSWER
      questions: [
        {
          question: "Why does Queequeg ask for a coffin?",
          options: [
            { option: "He asks for a coffin because he wants to sleep outside." },
            {
              option:
                "He asks for a coffin because he thinks he is going to die.",
              isCorrect: true,
            },
            { option: "He asks for a coffin because the captain orders one." },
          ],
        },
        {
          question: "What happens after the coffin is made?",
          options: [
            {
              option: "He recovers and goes back to work.",
              isCorrect: true,
            },
            { option: "He dies and the men put him in the ocean." },
            { option: "He leaves the ship and sails home." },
          ],
        },
      ],
    },
    {
      id: "chapter-9",
      title: "Chapter 9 · Captain Ahab's Dream",
      // LISTEN
      prose: [
        { text: "We sailed into the Pacific Ocean and the whaling was good. One day we killed four whales. We couldn’t cut the fat off four whales in one day, so we had to watch them that night." },
        { text: "We put the small boats into the water near the dead whales. I was in Captain Ahab’s boat. We put harpoons into the whales’ bodies. Then we put lights on the end of the harpoons so we could see sharks in the water." },
        { text: "“Shark! Shark!” men shouted from the different boats." },
        { text: "Sometimes only three or four came. Sometimes a lot of sharks came at the same time. They were fast and quiet. Suddenly they were there—by our boats! Their ugly mouths opened and they showed their teeth. We fought them and they went away. But they always came back again. Sometimes they stayed away for hours. In those quiet times Captain Ahab and his men slept. But Fedallah didn’t sleep—he watched for sharks." },
        { text: "Suddenly Captain Ahab woke up and sat up in the boat. His eyes were big and wild. He was afraid!" },
        { text: "“I had the dream again!” he said to Fedallah. “I died! I felt it! And I saw my coffin!”" },
        { text: "“You will not have a coffin,” said Fedallah. “I told you this. You know this.”" },
        { text: "“So am I going to die on the ocean?” Captain Ahab asked. “Will I die on this trip? Will I die before I kill the white whale?”" },
        { text: "Fedallah’s black eyes looked at Captain Ahab. He spoke quietly to him. “Only a rope can kill you.”" },
        { text: "“A rope? But how? What do you mean? Ah! Then I’ll die when I go home! They’ll put a rope around me and kill me there! Am I right?”" },
        { text: "Fedallah spoke again. “A rope will kill you. But I will go first. I will show you the way. You will follow me to the next world.”" },
        { text: "“But when? When will this happen, Fedallah? And where?” asked Captain Ahab." },
        { text: "“I cannot say. I will die first. And you will follow me.”" },
        { text: "I listened carefully to the two men. Now I understood! Fedallah was important to Captain Ahab because he could see the future! The whalers were right! This strange man knew about Captain Ahab’s death—and Captain Ahab could only die after Fedallah died." },
        { text: "Fedallah suddenly looked at me. Could he understand my thoughts? I quickly closed my eyes." },
        { text: "The next day, on the Pequod, Captain Ahab threw his maps into the ocean. “You don’t help me!” he shouted. “Can you find the white whale? Do I see him in front of me now? I’ll find him without you!”" },
        { text: "Some of the men saw this. Their mouths were open and their eyes were large." },
        { text: "I looked at Starbuck. His face was white." },
        { text: "“How can a ship sail without maps?” he said. “Only a crazy man throws his maps away.”" },
        { text: "The men were afraid and that night in their beds they talked about Captain Ahab, “What’s he doing? This is very dangerous. Bad things will happen now.”" },
        { text: "Then it came—the wind. One minute the o n was quiet. Suddenly the ship was on top of a mountain of water—then down again. Up and down. Up and down. We couldn’t stand. This wind took our sails down. Some of the sails hit our little whaling boats. We couldn’t think. We couldn’t move. Our ship danced on the wild ocean." },
        { text: "Captain Ahab shouted at the sky. “Are you trying to kill me? You can’t! I’ll fight you!”" },
        { text: "Starbuck shouted at Captain Ahab, “God wants us to turn back! Look around you! Look at the boats! Look at our ship!”" },
        { text: "Captain Ahab ran and got his harpoon.“No man will turn this ship around. I’ll put this harpoon through that man! We’ll follow Moby Dick! He lives here—in this ocean. He took my leg from me here. Now Ill find him and I’ll finish our fight. He took my life and now I’ll take his!”" },
        { text: "After many hours the wind stopped. Starbuck went to Captain Ahab’s room. He looked very angry. I wanted Starbuck to be our captain. I followed him and watched." },
        { text: "He opened Captain Ahab’s door quietly. The Captain was asleep at his table. There were no maps there now, but there was a gun on the table. Starbuck slowly and carefully took the gun. He stood with it in his hand and looked at Captain Ahab." },
        { text: "“What can I do?” he asked quietly. “I can kill him. Then we can go home to our families.” He stood for a minute before he spoke again. “Or I can leave him. Then he’ll kill everyone on this ship. We’ll die a long, long way from home.”" },
        { text: "I wanted Starbuck to kill Captain Ahab." },
        picture(9, "ahab-and-fedallah", "Fedallah stands beside an exhausted Captain Ahab in his cabin."),
        { text: "After some time Starbuck’s hand fell. He couldn’t do it. He put the gun on the table and quietly left Captain Ahab’s room." },
        { text: "The next morning we heard strange noises. What were they? Were they the sounds of animals or fish? Was it the wind? Were they the calls of dead sailors?" },
        { text: "It was Pip. He jumped up and down. “It’s me!” he cried. “I’m in the ocean! You forgot me! Help me!”" },
        { text: "Captain Ahab went to the boy. “Don’t be afraid,” he said. “You’re with me. Nothing will hurt you.”" },
        { text: "“Look at that,” said Stubb. “Two crazy people on a crazy ship. What will happen next?”" },
      ],
      // ANSWER
      questions: [
        {
          question: "What does Captain Ahab dream about?",
          options: [
            { option: "He dreams about the gold and the whale." },
            { option: "He dreams about his wife and son at home." },
            {
              option: "He dreams about his own death and his coffin.",
              isCorrect: true,
            },
          ],
        },
        {
          question: "What does Starbuck consider doing while Ahab sleeps?",
          options: [
            { option: "He considers taking the maps away." },
            {
              option: "He considers killing Ahab, but he cannot do it.",
              isCorrect: true,
            },
            { option: "He considers waking the other men." },
          ],
        },
      ],
    },
    {
      id: "chapter-10",
      title: "Chapter 10 · The Rachel",
      // LISTEN
      prose: [
        { text: "Later that day our ship met the Rachel. The Rachel looked as bad as the Pequod after the strong winds. But Captain Ahab didn’t talk to the Rachel’s captain about the weather. He asked the same question: “Did you see the white whale?”" },
        { text: "When Captain Gardiner answered, Captain Ahab jumped." },
        { text: "“Yes,” our visitor said. “I saw him yesterday.”" },
        { text: "Captain Gardiner came onto the Pequod with some of his men. Captain Ahab was full of questions." },
        { text: "“You saw Moby Dick yesterday? Where? Did you kill him? Where is he now?”" },
        { text: "Captain Gardiner’s face went white and he began his story." },
        { text: "“I had three boats on the water. Suddenly the white whale came out of the ocean. I sent one of the boats after it. The men harpooned the whale. It swam away and pulled the boat after it. It was too fast! We couldn’t follow the boat and we lost it. We looked last night and this morning. But we couldn’t find it.”" },
        { text: "“Something on that boat is important to him,” Queequeg said quietly to me." },
        { text: "“Maybe it’s his best boat,” said Daggoo." },
        { text: "“Or his best harpooner,” said Stubb." },
        { text: "Captain Gardiner’s face was very sad. He asked Captain Ahab, “Will you help us look for the boat, Captain?”" },
        { text: "When Captain Ahab didn’t answer, Captain Gardiner spoke again. “I’ll pay you for your time.”" },
        { text: "There was no answer." },
        { text: "“My son was on that boat,” Captain Gardiner said. “He’s my only son—twelve years old. You and I can find him, Captain Ahab. I hope you’ll help me.”" },
        { text: "We stood and waited for Captain Ahab’s answer." },
        { text: "“We have to help him,” said one whaler loudly. “We’re all whalers and many of us have sons.”" },
        { text: "“Can’t we help him?” asked another man." },
        { text: "“No, I can’t do it,” answered Captain Ahab. “We don’t have time.” He turned and spoke to Starbuck. “Get these men off my ship now! We are going to sail in five minutes!” Then he walked away." },
        { text: "Captain Gardiner looked at each whaler’s face with his sad, red eyes. But we could do nothing. We had to go with our crazy captain." },
        { text: "In the days after we met the Rachel, Captain Ahab started to get ready for the fight with Moby Dick. He wanted to look after Pip, so he brought Pip to his room. He spoke to him." },
        { text: "“These next days are going to be very dangerous,” he said. “We’re going to kill the white whale. This is going to be a long, hard fight. I want you to stay here—in my room, Pip. Never leave. You’ll hear many things, but you have to stay here. Do you understand?”" },
        { text: "Pip listened carefully to Captain Ahab. He didn’t really understand everything but he always wanted to please his captain. He never left Captain Ahab’s room again." },
        { text: "Captain Ahab always stayed outside after that. He didn’t go to his room. He sat and watched the ocean for Moby Dick— morning and night. He ate outside and slept outside in his dirty clothes." },
        { text: "Fedallah was there too, but the two men never spoke now. They only did one thing. They watched." },
        { text: "One morning a large black bird flew down from the sky. It flew to Captain Ahab’s head! Captain Ahab put his hands up, but the bird flew around and around his head. Fedallah did nothing. Then suddenly, the bird took Captain Ahab’s hat and flew away. Some of the whalers laughed. But some of them were afraid and talked about it later. “What does this mean? Will more bad things happen now?” they asked." },
      ],
      // ANSWER
      questions: [
        {
          question: "Why does the Rachel's captain ask Ahab for help?",
          options: [
            {
              option:
                "He asks for help because one of his boats is missing with his son aboard.",
              isCorrect: true,
            },
            { option: "He asks for help because his ship is full of water." },
            { option: "He asks for help because he has no food or water." },
          ],
        },
        {
          question: "Does Ahab agree to search?",
          options: [
            { option: "Yes, he agrees and they search all night." },
            { option: "Yes, but he asks for money first." },
            {
              option:
                "No, he refuses because he wants to keep searching for Moby Dick.",
              isCorrect: true,
            },
          ],
        },
      ],
    },
    {
      id: "chapter-11",
      title: "Chapter 11 · The Fight Begins",
      // LISTEN
      prose: [
        { text: "Some days later Captain Ahab and Starbuck stood and watched for whales." },
        { text: "Captain Ahab spoke sadly to Starbuck. “What kind of life do I have?” he said. “Forty years of hard work, little sleep, little money. I married my dear wife and the next day I left on a whaling ship for three years! I feel old, Starbuck, old and tired. I think of my family. My young son is sleeping now.”" },
        { text: "“My son is sleeping too,” answered Starbuck. “Why don’t we go home and see our boys, Captain?”" },
        { text: "Then, suddenly, Captain Ahab’s face changed. “Wait! Moby Dick is near—very, very near. I can feel him!”" },
        { text: "The hope left Starbuck’s face, and it turned sad again. He walked slowly away from Captain Ahab and went back to work." },
        { text: "Captain Ahab was right. Moby Dick was very near." },
        { text: "“White whale! White whale!” the Captain shouted the next morning." },
        { text: "And there he was—the largest and most dangerous animal in the ocean. But at this minute he was beautiful. When he came up out of the water, his great white body shone in the morning sun. Birds followed him and flew above him." },
        { text: "Captain Ahab’s face shone too. He was a child again—happy and excited. “Get the boats, men! Move!” he shouted." },
        { text: "We didn’t have many boats after the strong winds. Captain Ahab and his men climbed into the first boat." },
        { text: "Captain Ahab spoke to Starbuck before he left. “Stay here,” he said. “Then you can see your wife and child again.”" },
        { text: "Now we were in the boats. Moby Dick came up out of the water again. He was a huge, white mountain! There were harpoons in his body from his many fights with whalers. When he hit the ocean again, water showered down on us." },
        { text: "Then he swam down into the dark water and the ocean was quiet. Where was he?" },
        { text: "We sat for hours in our boats and waited." },
        { text: "Suddenly Tashtego shouted, “The birds! Look!”" },
        { text: "The birds were above us, so Moby Dick was near. We looked into the water." },
        { text: "Something was down there. It came nearer. It got bigger ... and bigger ..." },
        { text: "Then he was there—the huge white whale. He came up under Captain Ahab’s boat! His mouth opened. I could see his teeth!" },
        { text: "He closed his mouth on Captain Ahab’s boat and took it out of the water!" },
        { text: "Fedallah and his men jumped into the ocean. Captain Ahab didn’t jump. He stayed in the boat and shouted at Moby Dick. He tried to fight him, but he couldn’t. His harpoon was in the ocean now and he couldn’t move easily with his whalebone leg." },
        { text: "Then the boat broke and fell into the ocean. But Moby Dick didn’t swim away. He started to swim around Captain Ahab and his boat. He began slowly. Then he swam faster and faster. We couldn’t get near him in the other boats. We couldn’t help Captain Ahab." },
        { text: "“That whale is playing with him!” said Stubb." },
        { text: "The birds flew around and around in the sky above Moby Dick." },
        { text: "“Get the whale! Bring the Pequod!” shouted Captain Ahab." },
        { text: "The noise from the ocean and the birds was very loud. Could anybody on the Pequod hear him? But the Pequod’s sails went up. It turned and started to sail to the white whale." },
        { text: "We watched from our boats. “It’s going to hit Moby Dick!” we shouted." },
        { text: "But suddenly Moby Dick went down into the water again. The water stopped moving. The ocean was quiet." },
        { text: "Moby Dick didn’t come back. The whalers on the Pequod pulled Captain Ahab and his men out of the water. Captain Ahab’s men were really afraid now! They shouted and cried. But Fedallah didn’t speak. He walked away and looked out at the ocean. How did he feel? His cold black eyes showed nothing." },
        { text: "Captain Ahab went to his room and got the gold." },
        { text: "“This gold is mine now!” he shouted to the whalers. “I saw Moby Dick first! But I’ll give it away! We will kill Moby Dick. The only question is: when? Who will see the white devil first on that day? That man will get this gold!”" },
        { text: "Starbuck shouted at Captain Ahab: “Didn’t you learn anything today? Are you really crazy? You have to stop! Don’t go after that whale again!”" },
        { text: "“Ha!” Captain Ahab answered. “Today was nothing! You are" },
        picture(11, "moby-dick-breaches", "The enormous white whale rises beside a small whaling boat."),
        { text: "nothing. I’m going to finish this! I’ll stop when the white devil is dead—with my harpoon in his white devil’s body!”" },
      ],
      // ANSWER
      questions: [
        {
          question:
            "What does Starbuck ask Ahab to do instead of pursuing Moby Dick?",
          options: [
            { option: "He asks him to rest and see a doctor." },
            {
              option: "He asks him to go home to their families.",
              isCorrect: true,
            },
            { option: "He asks him to sail back to Nantucket for oil." },
          ],
        },
        {
          question: "Who first spots the white whale?",
          options: [
            {
              option: "Captain Ahab first spots the white whale.",
              isCorrect: true,
            },
            { option: "Tashtego first spots the white whale." },
            { option: "Fedallah first spots the white whale." },
          ],
        },
      ],
    },
    {
      id: "chapter-12",
      title: "Chapter 12 · The Second Day",
      // LISTEN
      prose: [
        { text: "“White whale! White whale!”" },
        { text: "Moby Dick came again. He was hundreds of meters away, but we could see the shower of water from his back, high in the sky. He came out of the ocean. Then his huge body fell again and hit the water." },
        { text: "Three boats went after him. Captain Ahab and his men took Daggoo’s boat. In an hour the boats were all in different places around Moby Dick. Our harpoons rained down on him, Some fell into the ocean. Some hit him and stayed in his body. The harpoon ropes pulled our boats nearer to him." },
        { text: "Suddenly Moby Dick started swimming round and round! He opened and closed his huge mouth. He pulled hard on the ropes and the three boats moved nearer." },
        { text: "Flask’s boat hit ours! Wood and harpoons went everywhere. We swam quickly and tried to get away from the whale." },
        { text: "Moby Dick went down under the water. Where was he? How many meters could he swim with our harpoons and ropes in him? We waited." },
        { text: "He came up again—under Captain Ahab’s boat! The boat broke and the men fell into the ocean. You could hear them shout and cry." },
        { text: "Then Moby Dick stopped moving. He stayed there and watched us. It was the strangest thing! He looked at us with his small black eye. We waited. Then he swam away quietly. Our harpoon ropes followed him in the water." },
        { text: "We waited for the Pequod.We had to be very careful. We didn’t shout because we didn’t want sharks to see us." },
        { text: "When they pulled me out of the water, I was happy and excited. I didn’t die! But the other men? Queequeg! Where was Queequeg? Then I saw him. And Stubb? Yes, he was there too —and Tashtego, Flask, and Daggoo. But where was Captain Ahab?" },
        { text: "After some time we heard a shout. It was Captain Ahab. His arm was around Starbuck because he couldn’t walk. He had no whalebone leg now. He was tired and wet, and looked very old." },
        { text: "“Give me a harpoon!” he shouted angrily. “That will be my second leg for now!”" },
        { text: "He walked with the harpoon to the men and sat down on a barrel. Then he spoke to us." },
        { text: "“Watch carefully,” he said. “Moby Dick will come to us on the third day. He’ll die on the third day. Who will see him first? Who will get the gold?”" },
        { text: "We didn’t shout and dance this time. We were tired. We were afraid. We stood quietly." },
        { text: "Captain Ahab looked around at us and his face suddenly changed. “Where’s Fedallah?” he asked." },
        { text: "We looked around. He wasn’t there. Nobody spoke." },
        { text: "Captain Ahab’s face went white. His eyes were large and black. He opened his mouth, but nothing came out. Then he spoke again, but the sound was different. It was high and strange." },
        { text: "“Find Fedallah! Do you hear me? FIND HIM!”" },
        { text: "We looked everywhere, but we couldn’t find Fedallah." },
        { text: "“Maybe he went down with the ropes,” said Stubb." },
        { text: "Stubb wasn’t sad. The whalers weren’t sad. Captain Ahab’s men weren’t sad. Only one man on that ship wanted to see Fedallah again—the Captain. He could lose his maps—and his whalebone leg—but not Fedallah." },
        { text: "He shouted at the ocean.“ You’ll die for this! My harpoon will end your evil life!”" },
        { text: "I remembered Fedallah’s words to Captain Ahab: “I will go first. I will show you the way. You will follow me from this world.”" },
      ],
      // ANSWER
      questions: [
        {
          question: "Who disappears during the second day's fight?",
          options: [
            { option: "Starbuck disappears during the fight." },
            { option: "Queequeg disappears during the fight." },
            {
              option: "Fedallah disappears during the fight.",
              isCorrect: true,
            },
          ],
        },
        {
          question: "What does Ahab expect on the third day?",
          options: [
            {
              option: "He expects Moby Dick to return for another fight.",
              isCorrect: true,
            },
            { option: "He expects the Rachel to bring help." },
            { option: "He expects the wind to stop." },
          ],
        },
      ],
    },
    {
      id: "chapter-13",
      title: "Chapter 13 · The End",
      // LISTEN
      prose: [
        { text: "On the morning of the third day the sun shone in the blue sky and the ocean shone in the sunlight. The Pequod sailed well. It was the most beautiful day, but the saddest day." },
        { text: "“On the third day he’ll come,” Captain Ahab said again and again." },
        { text: "He sat high up in the sails and watched. He looked better now. He looked strong again." },
        { text: "After forty years on the ocean Captain Ahab understood whales well. “Why don’t we see him? Ah! We’re going too fast,” he said. “Moby Dick has our harpoons and ropes in him. He can’t swim fast. Turn around, We’ll go back for him.”" },
        { text: "“Look at Captain Ahab. He’s running to his death,” said Starbuck sadly." },
        { text: "“There he is!” shouted Captain Ahab after two hours." },
        { text: "And there was Moby Dick." },
        { text: "Starbuck spoke quietly. “How are you, Mary? How’s our boy?”" },
        { text: "Why did he speak to his wife? Did he know something? Was this the end?" },
        { text: "Captain Ahab thought only of Moby Dick. He shouted happily at the whale: “You and I had to meet. We had to fight. Now is our time!”" },
        { text: "Captain Ahab climbed down from the sails. He couldn’t walk without his whalebone leg, so Starbuck helped him." },
        { text: "“Will you watch our ship when I fight Moby Dick?” Captain Ahab asked Starbuck." },
        { text: "“Captain, don’t go,” said Starbuck." },
        { text: "“Take my hand,” said Captain Ahab. “Can we be friends now —at the end?”" },
        { text: "“Oh, Captain!” Starbuck cried." },
        { text: "We only had one whaling boat now, so many men had to stay on the ship. Queequeg stayed, but I had to go on the boat with Captain Ahab and the other men." },
        { text: "“Be careful, my friend,” Queequeg said to me." },
        { text: "When our boat went down to the water, we saw young Pip’s face in the window of Captain Ahab’s room. His eyes were large and sad. He shouted to Captain Ahab, “Please don’t go! Please don’t leave me!”" },
        { text: "We sat in our boat all day. The men didn’t speak. Captain Ahab didn’t speak. We watched and waited." },
        { text: "Then the water began to move." },
        { text: "“It’s time,” said Captain Ahab. “Get ready for the greatest fight of your lives.”" },
        { text: "Moby Dick came to the top of the water. Then he slowly swam to our boat. He swam near us for some minutes. Then, suddenly, he turned his body around and hit the boat hard. It broke and water started to come in. We got down on the floor of the boat and tried to stop the water." },
        { text: "Then Captain Ahab suddenly cried, “Aghhhh!”" },
        { text: "In front of us was Fedallah! We could see our ropes around Moby Dick’s body and Fedallah’s dead body was in the ropes. One of Fedallah’s arms was free. It went up and down when the whale swam past us. His eyes were open and water came out of his mouth." },
        { text: "We stood up. We wanted to run away, but we were in the boat." },
        { text: "“Sit DOWN!” Captain Ahab shouted at us. “Don’t leave this boat or I’ll throw a harpoon at you! ROW!”" },
        { text: "Captain Ahab tried to stand up in the boat, but he couldn’t with only one leg. “Give me a harpoon!” he said angrily." },
        { text: "Moby Dick slowed down again and waited. Did this animal think? Did it plan?" },
        { text: "Captain Ahab spoke again. “Row near him. Don’t speak. Don’t make a sound.”" },
        { text: "When we went near, the whale sent up showers of water. The water rained down on us. We couldn’t see, but we were very near. I put out my hand and felt his cold body!" },
        { text: "Captain Ahab threw his harpoon. The whale moved when it hit his body. It hurt him. He was angry. He turned and hit the boat again. I fell into the water. Our sails were up and the wind carried the boat away. I shouted, but the boat couldn’t stop. They had to leave me there in the water." },
        { text: "The boat sailed fast. The water came in and the men tried to stop it. Captain Ahab’s eyes were on the ocean. He didn’t see Moby Dick come again." },
        { text: "Flask suddenly shouted, “The ship! Moby Dick’s going to hit the Pequod!”" },
        { text: "“Row! Help the ship!” shouted Captain Ahab." },
        { text: "The men rowed as quickly as they could. I saw Queequeg on the Pequod. He was at the top of the sails. I saw the other men too. When they saw Moby Dick, they ran away. Some of them jumped from the ship, but Queequeg didn’t move. He stayed there and watched the whale." },
        { text: "Moby Dick hit the Pequod. The noise was very loud. Then everything went quiet. Water ran through the ship." },
        { text: "I could hear Starbuck. He shouted at Captain Ahab, “You did this to us, Captain Ahab! God help us!”" },
        { text: "Then I saw Daggoo and Stubb. Stubb took off his coat and shoes so he could swim." },
        { text: "Moby Dick didn’t swim away. He waited. Then he swam between the Pequod and the whaling boat. The men in the boat looked at Captain Ahab. He looked old and tired, but his head was high. He spoke to the men." },
        { text: "“The Pequod’s going down,” he said. “It’s the best ship in this ocean and I’m not with my ship. That’s very sad. A good captain has to be with his ship at the end.”Then Captain Ahab’s face was suddenly angry. He slowly brought his harpoon up. When he talked to the white whale, his face was the face of the Devil." },
        { text: "“You can kill me, but you CANNOT WIN!”" },
        { text: "He threw the harpoon hard and fast. It hit Moby Dick below his small black eye. The whale turned and swam fast. He pulled the small boat behind him at the end of the harpoon rope. The men fell down in the boat." },
        { text: "Captain Ahab took out his knife and tried to cut the rope. But before he could cut it, the rope went around his body. It pulled him up and out of the boat! One minute he was there— the next minute he wasn’t. There was no shout—no cry—not one word." },
        { text: "Suddenly the rope broke. Moby Dick was free and the boat stopped moving. The men sat for a minute with open mouths. Then some of them jumped into the ocean. They swam around the boat and tried to find Captain Ahab. But they couldn’t see him and after some time they climbed back into the boat." },
        { text: "Then I heard a shout: “The ship!”" },
        { text: "I looked around and saw the Pequod. There was only one sail above the water now. Queequeg was at the top of the sail and his harpoon was in his hand. He put his hand up high." },
        { text: "The Pequod went down. I saw my friend Queequeg one last time before the ship went under the water." },
        { text: "When a ship goes down, it takes the water with it. The water pulled the whaling boat with all the men under the water. And it pulled me nearer." },
        { text: "“Queequeg, am I going to meet you? Am I going to die with you?” I asked." },
        { text: "But then the ocean was quiet." },
        { text: "Suddenly something came up under me and hit me. Was it Moby Dick again? Was it a shark? No. It was Queequeg’s coffin! My dear friend helped me one last time! The coffin came to the top of the water and I climbed onto it." },
        { text: "I stayed on Queequeg’s coffin for two days and two nights. I was in the middle of the ocean with only the sky above me and water around me. My mouth was very dry and my face and arms were red from the sun. The nights were as cold as winter. Why didn’t the sharks eat me? Why didn’t the strong winds come and throw me into the ocean? Why didn’t Moby Dick kill me?" },
        { text: "Then I saw it—one small sail at the end of the world. It slowly came nearer and after some hours I could see the ship. The men on the ship saw me in the water and shouted at their captain. They were excited. They were happy!" },
        { text: "When the ship came nearer, I understood. It was the Rachel. The men started to pull me out of the water and saw their mistake. I wasn’t their captain’s son. But they were very kind to me. They gave me food and water, and a bed." },
        { text: "I often think about my time on the Pequod. We fought with Moby Dick, and Captain Ahab’s men died. They died because one man hated a whale. At the same time the men on the Rachel looked for a boy. They looked for a boy because one man loved his son. And after their hard work and their hopes they found only me." },
        { text: "So I lived. I can tell you my story. And Moby Dick lives. He is out there now." },
      ],
      // ANSWER
      questions: [
        {
          question: "What happens to the Pequod?",
          options: [
            { option: "The wind breaks it and it sinks." },
            {
              option: "Moby Dick strikes it and it sinks.",
              isCorrect: true,
            },
            { option: "The Rachel takes it back to Nantucket." },
          ],
        },
        {
          question: "How does Ishmael survive in the water?",
          options: [
            {
              option: "He climbs onto Queequeg’s floating coffin.",
              isCorrect: true,
            },
            { option: "He swims to a small island." },
            { option: "He holds on to a whaling boat." },
          ],
        },
        {
          question: "Which ship rescues Ishmael?",
          options: [
            { option: "The Albatross rescues him." },
            { option: "The Samuel Enderby rescues him." },
            { option: "The Rachel rescues him.", isCorrect: true },
          ],
        },
      ],
    },
  ] satisfies AudiobookSection[],
};
