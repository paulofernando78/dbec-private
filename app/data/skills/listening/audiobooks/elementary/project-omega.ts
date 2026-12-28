import type { AudiobookSection } from "../index";

const imageBase =
  "/media/images/skills/listening/audiobooks/elementary/project-omega";

export const projectOmega = {
  slug: "project-omega",
  title: "Project Omega",
  audio: "",
  sections: [
    {
      id: "summary",
      title: "Introduction",
      // LISTEN
      prose: [
        {
          localMedia: "local-media/images/skills/listening/audiobooks/elementary/project-omega/introduction/1.avif",
          r2: `${imageBase}/introduction/1.avif?v=2`,
          imageAlt: "Police examine a portrait photograph while a newspaper seller announces the millionaire's disappearance on a New York street.",
        },
      ],
    },
    {
      id: "chapter-1",
      title: "Chapter 1 · A Rich Man Disappears",
      // LISTEN
      localMedia: `local-media/images/skills/listening/audiobooks/elementary/project-omega/chapter-1.avif`,
      r2: `${imageBase}/chapter-1.avif`,
      imageAlt: "",
      mediaPosition: "left",
      prose: [
        { text: "Charles Hatfield Baker III was a very rich man. There wasn't a richer man in all of New York City. He was the head of a large number of important companies. He had land and buildings and houses in the country. He had boats and horses and an aeroplane. But he was a simple man. He liked the simple things of life: a good cup of coffee, a kiss from a pretty girl, a walk through the park on a fine autumn day." },
        { text: "He had all these things on this Wednesday morning. He drank two cups of very good Italian coffee for breakfast. His daughter, Julia, kissed him goodbye. 'Have a nice day, daddy,' she said. And he left his apartment to walk to his office. He always walked through Central Park to his office on Columbus Avenue. He took the elevator down forty floors to the street door." },
        { text: "'Good morning, Mr Baker,' said Angelo the doorman. 'Have a good day.'" },
        { text: "'Thank you, Angelo. You too,' he answered. 'See you this evening.'" },
        { text: "But Angelo didn't see him that evening. In fact, he never saw him again. Because Mr Baker never arrived at his office. Between the south-east entrance to Central Park and the offices of Hatfield International Investments, Charles Hatfield Baker III simply disappeared." },
        { text: "But inside the entrance, they stopped. They ran up and down, up and down, this way and that way. Again, nothing." },
        { text: "Detectives went to the airports, to the train stations, to the bus stations. They showed photographs. 'Have you seen this man? A tall man with white hair. He was probably wearing an expensive grey suit. Did he come through here last Wednesday or Thursday?'" },
        { text: "'No,' they all said. 'I don't remember a man like that.'" },
        { text: "The detectives asked Julia, the grey men at the office, the secretaries and the doormen the same questions again and again: 'Where do you think Mr Baker is? Why did he disappear? Perhaps he wanted to disappear! Why?'" },
        { text: "The answer was always the same: 'I don't know. I don't understand. I can't explain it.'" },
        { text: "There were telephone calls between the United States FBI and Scotland Yard. In the end, they all said the same thing: 'Kidnappers! That must be it! He's a very rich man, you know. They've kidnapped him to get money.'" },
        { text: "They waited and waited. They expected a message or a letter or a telephone call." },
        { text: "'The kidnappers will probably ask for millions of dollars,' they said." },
        { text: "Nothing came. Not a word." },
        { text: "The newspapers were ready to pay $10,000 for information." },
        { text: "Nothing happened." },
        { text: "Julia sat near the telephone all day and all night. She never went out. She didn't cry: she wasn't that kind of person. But she grew thinner, and her eyes were red because she needed sleep. She loved her father very dearly. In her heart, she knew that he was alive." },
        { text: "'Is his disappearance a message to me?' she thought, 'But what does it mean? What is he trying to tell me?'" },
      ],
      // ANSWER
      questions: [
        {
          question:
            "Where was Charles Hatfield Baker III going when he disappeared?",
          options: [
            { option: "He was driving to the airport." },
            {
              option:
                "He was walking through Central Park to his office on Columbus Avenue.",
              isCorrect: true,
            },
            { option: "He was taking a taxi to the train station." },
          ],
        },
        {
          question: "What did the police think had happened to him?",
          options: [
            { option: "They thought he had gone away on a long holiday." },
            { option: "They thought he had left the country by plane." },
            {
              option: "They thought kidnappers had taken him for money.",
              isCorrect: true,
            },
          ],
        },
        {
          question: "Did anyone ask for money after he disappeared?",
          options: [
            {
              option: "No. No message, letter or telephone call came.",
              isCorrect: true,
            },
            { option: "Yes, the kidnappers asked for millions of dollars." },
            { option: "Yes, a stranger telephoned and asked for $10,000." },
          ],
        },
      ],
    },
    {
      id: "chapter-2",
      title: "Chapter 2 · The New Boss",
      // LISTEN
      prose: [
        { text: "For days, and then weeks, Julia hoped for news. But there was no news of Charles Hatfield Baker III. After a time the newspapers were tired of the disappearance story. Their reporters wrote about other things. The police stopped asking questions." },
        { text: "The weeks passed. The months came and went. Julia saw the first snow of winter through the windows of the twelve-room apartment that she called home. In one hour Manhattan was white with snow - white and quiet like a mountain village." },
        { text: "'But it's New York,' she thought. 'It's not usually quiet like this. I know New York. It's my home. I'm eighteen, and I've lived here all my life.'" },
        { text: "Julia's life was like the lives of other rich men's daughters. She could read and write, and dance, and play a little Chopin on the piano. She spent money in the best stores, and she ate chocolate cake in expensive cafés. She travelled through the city streets in shiny bullet-proof cars." },
        { text: "She knew nothing about the real New York, and she knew less than nothing about the people who lived in it." },
        { text: "She moved from the window to the big mirror beside it. The mirror showed her a tall girl with dark hair and green eyes. The face was good-looking but not pretty: it was too strong to be pretty." },
        { text: "'Look,' she said to the Julia in the mirror. 'You know your father isn't coming back. Why are you sitting here and waiting? Who's going to help you? Grow up! Take charge of things! I think that's his message. You are Julia Ann Hatfield Baker - the first!'" },
        { text: "She put on her coat, her hat, her boots, and went out - in clothes that cost thousands of dollars." },
        { text: "For the next three hours, Julia travelled through those streets of New York that she didn't know. She didn't go in any of the shiny bullet-proof cars that belonged to her father. She took taxis, and she walked. She looked at buildings, and she looked at people. She looked into windows, and she saw people in their cold rooms - people who didn't have enough food on the table for their evening meal. She looked at women in the streets. Their faces told her about hungry children in their homes. She looked at men - men without a job and without hope." },
        { text: "She saw all this, and she slowly understood." },
        { text: "'I know now,' she thought. 'I know some of the things that I must do with my father's money.'" },
        { text: "Next morning, she arrived at the offices of Hatfield International Investments at exactly nine o'clock." },
        { text: "'I want to see the directors of the company in the boardroom at ten o'clock,' she said to Miss Bentley, her father's secretary." },
        { text: "At ten, she looked at the five grey men around the shiny boardroom table." },
        {
          localMedia: "local-media/images/skills/listening/audiobooks/elementary/project-omega/chapter-2/boardroom.avif",
          r2: `${imageBase}/chapter-2/boardroom.avif?v=1`,
          imageAlt: "Julia faces the company directors around a boardroom table as snow falls outside.",
        },
        { text: "'I know these men,' she thought. 'I probably pulled their noses when I was a baby. I danced with them at Christmas when I was a little girl. Yes, I know them. Or do I? Perhaps they think they know me. They're going to be surprised.'" },
        { text: "She looked around at them again. Their faces told her nothing." },
        { text: "'Good morning, gentlemen,' she said. 'Gentlemen, you're probably surprised because I've asked you to come here.'" },
        { text: "Yes, they agreed, they were surprised - very surprised." },
        { text: "'I think you know that 55 per cent of all Hatfield International shares are mine.'" },
        { text: "Yes, they knew. But they weren't very happy to say so." },
        { text: "'Well, I want to make some changes. But first I would like to see all the company accounts. I want to look at all the books, the accounts of money coming in and money going out. I want to see the files about all our investments, and, very important, about our plans for the future.'" },
        { text: "The eyes of the grey men met." },
        { text: "Then, slowly, they pushed buttons and spoke to secretaries and accountants." },
        { text: "'Miss Baker would like to see all our accounts.'" },
        { text: "'But why?' they all wanted to know. 'What changes does she want? Why does she want to know our plans for the future? What does she know about business?'" },
      ],
      // ANSWER
      questions: [
        {
          question: "What did Julia learn while walking through New York?",
          options: [
            { option: "She learnt how to drive her father’s cars." },
            { option: "She learnt where her father was hiding." },
            {
              option:
                "She saw how poor people lived and began to understand what she could do with her father’s money.",
              isCorrect: true,
            },
          ],
        },
        {
          question: "What time did Julia ask the directors to meet her?",
          options: [
            { option: "She asked the directors to meet her at nine o’clock." },
            {
              option: "She asked the directors to meet her at ten o’clock.",
              isCorrect: true,
            },
            { option: "She asked the directors to meet her at eleven o’clock." },
          ],
        },
        {
          question: "What did she ask the directors to show her?",
          options: [
            {
              option:
                "The company accounts, investment files and plans for the future.",
              isCorrect: true,
            },
            { option: "The keys to her father’s office and his aeroplane." },
            { option: "The names of the men who had kidnapped her father." },
          ],
        },
      ],
    },
    {
      id: "chapter-3",
      title: "Chapter 3 · Power",
      // LISTEN
      prose: [
        { text: "For two days, Julia looked at long lists of figures and read long reports. The figures were in thousands and millions, and the reports were heavy and full of facts." },
        { text: "Julia learnt a lot. She learnt that Hatfield International owned great parts of the world: cattle ranches in Texas, sheep farms in Australia, diamond mines in Africa, oil wells in the Arctic, pine forests in Canada... She learnt that Hatfield International had very great power - almost unbelievable power." },
        { text: "'This power,' she thought, 'is enough to turn great deserts into rich farmlands. It's enough to make wonderful changes in people's lives, enough to give them machines to work the land, enough to give them hospitals, schools, teachers.'" },
        { text: "But she saw, too, that Hatfield International had the power to do other things - wrong things. And sometimes they used this power to get more power." },
        { text: "This was the great company that her great-grandfather, her father's grandfather, started." },
        { text: "'And now I have to take charge of all this,' Julia thought." },
        { text: "Julia's mother died when Julia was only a baby. She didn't remember her, but she knew from old photographs that she had her mother's dark hair and green eyes." },
        { text: "She had her father's wonderful head for business. Julia understood money. Some people understand art, or music, or plants. These things are simple for them. For Julia, money was simple. She spent two days with the accounts and reports of Hatfield International, and they taught her a lot. They were two very interesting days for her." },
        { text: "Outside, winter held New York, and the air grew colder and colder. Inside the Hatfield building, Julia sat and read - words and figures, words and figures. People came and went, but she saw only the papers in front of her." },
        { text: "Late in the afternoon of the second day, she came to the last file on the table. It was a red file. The covers of the files were of different colours. Red files were all about future plans - projects for the future." },
        { text: "On the cover of this red file Julia read: PROJECT OMEGA." },
        { text: "Julia opened it. It was empty. But on the inside of the cover, in the left-hand corner, there was one word: 'Never!'" },
        { text: "It was her father's writing. She pushed a button and put the telephone to her ear. After a moment, a voice answered. Julia said, 'Miss Bentley?'" },
        { text: "'Miss Bentley has gone home. They've all gone. Can I help you?' It was a girl's voice." },
        { text: "'I'm looking for the papers about Project Omega.'" },
        { text: "For a few seconds the girl's voice said nothing. Then:" },
        { text: "'I - I'm sorry - I don't know anything about it.'" },
        { text: "It wasn't true. It was clear to Julia that the girl was lying. She was afraid of something." },
        { text: "Julia put down the telephone. She walked along to Miss Bentley's office." },
        { text: "A girl was still standing near the telephone there. She was about Julia's age, small and pretty. Julia could see that she was frightened." },
        {
          localMedia: "local-media/images/skills/listening/audiobooks/elementary/project-omega/chapter-3/miss-harper.avif",
          r2: `${imageBase}/chapter-3/miss-harper.avif?v=1`,
          imageAlt: "Julia holds the Project Omega file while a frightened Miss Harper stands beside the office telephone.",
        },
        { text: "'I want to see the papers about Project Omega,' Julia said." },
        { text: "'I'm sorry, Miss Baker. I don't know anything about it - really I don't.'" },
        { text: "Julia read something in the girl's frightened eyes. And she heard more than the words when the girl spoke. There was something in the eyes and in the voice - in the breaks between the words. Was it the beginning of her father's message to her? She still didn't understand it, but she began to see that there was a connection between his disappearance and Project Omega." },
        { text: "'But what is the connection?' she thought. 'Am I building too much on the word \'Never!\' and the eyes and voice of a frightened girl? - No! There is a connection.'" },
      ],
      // ANSWER
      questions: [
        {
          question: "What was written on the red file Julia found?",
          options: [
            { option: "The cover of the red file said “HATFIELD INTERNATIONAL”." },
            {
              option: "The cover of the red file said “PROJECT OMEGA”.",
              isCorrect: true,
            },
            { option: "The cover of the red file said “FUTURE PLANS”." },
          ],
        },
        {
          question: "What did Julia find inside the file?",
          options: [
            {
              option:
                "The file was empty, but her father had written “Never!” inside its cover.",
              isCorrect: true,
            },
            { option: "The file was full of plans for new investments." },
            {
              option:
                "The file held a letter from her father to Miss Bentley.",
            },
          ],
        },
        {
          question:
            "Why did Julia think the girl in Miss Bentley's office was hiding something?",
          options: [
            { option: "The girl refused to answer the telephone at all." },
            {
              option:
                "The girl told Julia everything she knew about the project.",
            },
            {
              option:
                "The girl sounded frightened and said she knew nothing about Project Omega, but Julia could tell she was lying.",
              isCorrect: true,
            },
          ],
        },
      ],
    },
    {
      id: "chapter-4",
      title: "Chapter 4 · Danger",
      // LISTEN
      prose: [
        { text: "Julia stood and looked at the girl." },
        { text: "Suddenly she felt very tired." },
        { text: "'It doesn't matter,' she said. She was sorry for the unhappy - and clearly frightened - girl. 'Those papers probably belong to an old file. I'm sorry if I -'" },
        { text: "'Is something wrong, Julia?' It was Mr Berger. He was one of the grey men, a director of her father's company - one of his partners. 'Did I hear you say \'Project Omega\'?'" },
        { text: "Julia turned. 'How long has he been here - in this room?' she thought." },
        { text: "'Yes, Mr Berger. I said I wanted to see the papers from the Project Omega file.'" },
        { text: "'Did you really, Julia?' He laughed - a false laugh, Julia thought. He had a smile like a kind uncle - like Father Christmas - but his eyes were cold. He said, 'Why are you worrying about Hatfield's problems, my dear? You shouldn't let them enter your pretty head. Do you need money? Just ask, and you can have all the money you want. Why not? You're Charlie Baker's daughter.'" },
        { text: "Julia was so angry that she could only be polite with difficulty." },
        { text: "'I'm not only Charles Baker's daughter, Mr Berger. I own 55 per cent of all Hatfield International shares. And now I must tell you: I want to see those papers!'" },
        { text: "'But of course, my dear.' He turned to the girl and said, 'Miss Harper, please get the papers that Miss Baker wants to see. They're in the safe.'" },
        { text: "Miss Harper said nothing, but she went to one wall of the office. There was a large picture there of Julia's great-grandfather. Miss Harper moved the picture. Behind it, there was a small, very strong metal door. Her lips moved to shape the numbers, and her fingers turned a small wheel on the door. The safe opened." },
        { text: "'Here you are, Miss Baker,' she said. She didn't look at Julia, but turned back to close the safe and move the picture back." },
        { text: "Julia took the papers, put them in her briefcase, and left the office. The door of the elevator was closing when she heard Mr Berger's voice. He was beginning to shout at Miss Harper." },
        { text: "She went home in a taxi." },
        { text: "The apartment was warm and quiet. She sat down in her father's favourite chair, and opened her briefcase." },
        { text: "'No,' she thought. 'I must have some food first.'" },
        { text: "She put the file on the floor and went into the kitchen. She expected to find a meal ready there, and she saw it on a tray on the kitchen table. Usually she didn't eat very much, but tonight she was hungry. There was a nice-looking soup, some chicken, a fruit salad. She tasted the soup. It was cold, of course, but very good. And it was her first real food for almost two days." },
        { text: "She didn't carry the tray into the living room, but sat down at the kitchen table. She finished the soup, and she was starting on the chicken, when the telephone rang. There was a telephone in the kitchen, and she went to it." },
        { text: "'Yes?' she said." },
        { text: "'Julia - I mean Miss Baker?' It was a girl's voice. Miss Harper. 'Please don't be angry with me. I had to call you. Please listen to me. You're in terrible danger.'" },
        { text: "'Miss Harper? Is that you? What do you mean?'" },
        { text: "'They don't want you to know about Project Omega. I think they - they're going to - I think they're going to kill you! Oh, please, you must believe me!'" },
        { text: "'But who? Who wants to kill me? - Miss Harper? Are you still there?'" },
        { text: "No sound came from the telephone." },
        { text: "The line was silent." },
        {
          localMedia: "local-media/images/skills/listening/audiobooks/elementary/project-omega/chapter-4/silent-call.avif",
          r2: `${imageBase}/chapter-4/silent-call.avif?v=1`,
          imageAlt: "Julia holds the silent telephone in her kitchen after Miss Harper's warning.",
        },
        { text: "Julia sat with the telephone in a cold hand. At the other end of the line, there was silence. A terrible silence that meant danger." },
        { text: "'What has happened?' she thought. 'What has happened to that poor little Miss Harper? Has Project Omega brought danger to her?'" },
      ],
      // ANSWER
      questions: [
        {
          question: "Where did Miss Harper get the Project Omega papers?",
          options: [
            { option: "She got them from a drawer in her desk." },
            {
              option:
                "She got them from a safe hidden behind a portrait in the office.",
              isCorrect: true,
            },
            { option: "She got them from the police." },
          ],
        },
        {
          question: "What did Miss Harper warn Julia about on the telephone?",
          options: [
            {
              option:
                "She warned that Mr Berger was going to send her away to Atlanta.",
            },
            { option: "She warned that her father had been kidnapped." },
            {
              option:
                "She warned that people who did not want Julia to know about Project Omega were going to kill her.",
              isCorrect: true,
            },
          ],
        },
        {
          question:
            "What happened to the call before Julia could ask who was threatening her?",
          options: [
            {
              option:
                "The line went silent and Miss Harper stopped answering.",
              isCorrect: true,
            },
            { option: "Mr Berger took the telephone and laughed at her." },
            { option: "Miss Harper told her the names of the men." },
          ],
        },
      ],
    },
    {
      id: "chapter-5",
      title: "Chapter 5 · An Evil Plan",
      // LISTEN
      prose: [
        { text: "Julia put the telephone down. For the first time, she felt very lonely. She wasn't frightened, just lonely." },
        { text: "'I haven't been lonely before,' she thought. 'Alone sometimes, yes. But not lonely. Not without a friend to be there in a time of difficulty or danger. I haven't really known danger. What does \'danger\' mean? My life has been so safe that the word doesn't mean anything.'" },
        { text: "She thought about Miss Harper." },
        { text: "'Miss Harper said that they're going to kill me. Who are \'they\'? Did \'they\' kill my father? What is Project Omega, and why don't \'they\' want me to know about it?'" },
        { text: "She went back to the living room. The file of papers was still on the floor. She sat down and began to read." },
        { text: "She read to the end, and then she closed the file. She was trembling." },
        { text: "'It's terrible!' she thought. 'Terrible!'" },
        { text: "Project Omega was a plan to get millions of dollars. To make it possible, millions of people had to lose their freedom. It was a plan to buy great power in other countries - in countries with free people. Project Omega would rob them of their freedom. The plan was to give Hatfield International more power than any other great company - more power than the governments of a lot of countries had. But it was a cruel plan, the plan of men without a heart. There was only one word for it: evil. It was a truly evil plan." },
        { text: "'They' were the other directors of her father's company. She had to stop them." },
        { text: "In the beginning - was it really only two days ago? - Julia had a plan for her father's money. She wanted to help the poor people of New York. She wanted to give them better homes, more jobs, a happier life." },
        { text: "'I went to Hatfield's offices to do that,' she thought. 'I never expected to find something like this. What must I do? How can I stop it? - I must tell the police - and the newspapers. I have to tell the world about Project Omega. Yes, tell the world. That - and only that - will stop it. I must do that - in the morning.'" },
        { text: "Julia was soon asleep. For the first time, she dreamed about her father. They were in a small boat in terrible weather. They were in great danger. But he put his arms round her." },
        { text: "'It's all right,' he said in her dream. 'I'm here. You mustn't be afraid. We must be brave. We need courage, that's all.'" },
        { text: "When Julia woke up, she felt strong after her sleep. She remembered her dream very clearly." },
        { text: "'Perhaps daddy is dead,' she thought, 'but he's still with me. I believe the power of good is stronger than the power of evil. In my dream daddy said that we needed courage. So that's all right.'" },
        { text: "Julia had courage - a lot of courage." },
        { text: "She heard Clara in the kitchen. Clara was the woman who looked after the apartment. She looked after Julia, too, and Julia loved her. Clara was like a mother to her." },
        { text: "Julia walked into the kitchen, and into a rich smell of fresh coffee." },
        { text: "'Good morning, Clara.'" },
        { text: "'Morning, Miss Julia. Your coffee is ready. It's cold outside - very cold. You'll be surprised. Only a week to Christmas! I hope you're not going to spend the holiday here, alone! A young girl like you should have friends of the same age.'" },
        { text: "'Dear Clara. She's worried about me,' Julia thought. She said, 'I'll think about Christmas later, Clara. This morning, there's something I must do - something that can't wait.'" },
        { text: "She got dressed very quickly. Then she put the Omega file in her briefcase, and hurried out." },
        {
          localMedia: "local-media/images/skills/listening/audiobooks/elementary/project-omega/chapter-5/elevator-shaft.avif",
          r2: `${imageBase}/chapter-5/elevator-shaft.avif?v=1`,
          imageAlt: "Julia loses her balance at the open door of an empty elevator shaft as her briefcase drops.",
        },
        { text: "She opened the elevator door - and screamed. There was no elevator there. Only cold, black nothing. Only death - death was waiting for her forty floors down. She was falling." },
      ],
      // ANSWER
      questions: [
        {
          question: "What was Project Omega designed to give Hatfield International?",
          options: [
            { option: "New offices and factories in New York." },
            { option: "Free homes and jobs for poor people." },
            {
              option:
                "Money and power in other countries, at the cost of millions of people’s freedom.",
              isCorrect: true,
            },
          ],
        },
        {
          question: "What did Julia decide to do after reading the file?",
          options: [
            {
              option:
                "She decided to tell the police, the newspapers and the world about Project Omega.",
              isCorrect: true,
            },
            {
              option:
                "She decided to sell her shares and leave New York for ever.",
            },
            {
              option:
                "She decided to ask Mr Berger to explain the plan to her.",
            },
          ],
        },
        {
          question: "What did Julia discover when she opened the elevator door?",
          options: [
            {
              option:
                "The elevator was full of men dressed as Father Christmas.",
            },
            {
              option:
                "The elevator car was missing, leaving an open shaft forty floors above the ground.",
              isCorrect: true,
            },
            { option: "The elevator stopped between two floors." },
          ],
        },
      ],
    },
    {
      id: "chapter-6",
      title: "Chapter 6 · A Friend",
      // LISTEN
      prose: [
        { text: "Julia didn't fall. Two strong arms took hold of her, and pulled her back from dark death - back to life." },
        {
          localMedia: "local-media/images/skills/listening/audiobooks/elementary/project-omega/chapter-6/rescue.avif",
          r2: `${imageBase}/chapter-6/rescue.avif?v=1`,
          imageAlt: "Edward supports Julia beside the empty elevator shaft, with her dropped briefcase on the floor.",
        },
        { text: "For a few seconds, she lay there, on the floor, outside her apartment. She could still smell Clara's coffee. She could hear her heart; it was racing. She knew she was trembling. She could see only a blue jacket." },
        { text: "'Thank you,' she said to the blue jacket." },
        { text: "The man in the blue jacket helped her to get up." },
        { text: "'You're very welcome. I'm glad I play a lot of football and so I can move fast. I'd like to move like that on the football field. Then I'd be a top player.'" },
        { text: "He was young, maybe about twenty-five. His face was open and friendly." },
        { text: "'My name's Julia Baker. You saved my life.'" },
        { text: "'Oh, I do that kind of thing when I get the chance,' laughed the young man. 'I'm Edward West.'" },
        { text: "'Well, how can I thank you, Edward? Why don't you come in and have some coffee? I think I need a cup too, after that.'" },
        { text: "They went into the apartment. Clara brought them two cups of coffee - very good Italian coffee." },
        { text: "'The elevator,' Julia said. 'It wasn't there.'" },
        { text: "'I know.'" },
        { text: "'But you were there. Was that by chance?'" },
        { text: "Edward looked at her. She saw that he was thinking." },
        { text: "'Yes,' he said slowly. 'I think it was.'" },
        { text: "'I think they broke the elevator door.'" },
        { text: "'Yes. That's clear.'" },
        { text: "'You don't think it was an accident?'" },
        { text: "'No, I don't think so.'" },
        { text: "Julia drank the hot, sweet, black coffee. When she put the cup down, she began to cry. For the first time in her eighteen years of life, she knew she needed a friend. She knew it because she was with this young man - this young man with the clear, friendly eyes." },
        { text: "'It's all right,' he said. 'You're safe now.'" },
        { text: "'No, I'm not,' Julia answered. 'I'm in terrible danger.' And she told him the story - every part of it, from her father's disappearance to Miss Harper's telephone call. She told him about Project Omega. 'So you see,' she ended, 'I really am in danger, and there's a connection between Omega and the elevator.'" },
        { text: "He said again, 'It's all right.' And, 'I'm here now.' Just like her father in her dream." },
        { text: "'I can help you. There are two of us now. We'll let the world see the Omega file. We'll take it straight to the New York Times.'" },
        { text: "Julia now knew she had a friend who was ready to help her. It was like a return to a warm room after hours in the cold air outside, alone." },
        { text: "'Yes,' she said. 'We'll take the file to the newspaper. I'll get my briefcase. It has all the Omega papers in it.'" },
        { text: "But where was the briefcase? It wasn't in the apartment. It wasn't between the apartment and the elevator. She looked for it. Clara looked for it." },
        { text: "'It has disappeared,' Julia told Edward at last. 'And now I don't have anything to show to the newspapers. There's nothing to prove that there is a Project Omega. Who will believe that it's so evil? They won't believe it if I can't show them the papers.'" },
      ],
      // ANSWER
      questions: [
        {
          question: "Who saved Julia from the empty elevator shaft?",
          options: [
            { option: "Clara saved her." },
            { option: "Edward West saved her.", isCorrect: true },
            { option: "Mr Berger saved her." },
          ],
        },
        {
          question: "Where did Edward suggest taking the Omega file?",
          options: [
            {
              option: "He suggested taking it to the New York Times.",
              isCorrect: true,
            },
            { option: "He suggested taking it to the police." },
            {
              option:
                "He suggested taking it to Miss Harper’s family in Atlanta.",
            },
          ],
        },
        {
          question: "Why could Julia not show the papers to the newspapers?",
          options: [
            {
              option:
                "The papers were written in a language she could not read.",
            },
            { option: "Edward had already given the papers to Mr Berger." },
            {
              option:
                "Her briefcase, which held the papers, had disappeared.",
              isCorrect: true,
            },
          ],
        },
      ],
    },
    {
      id: "chapter-7",
      title: "Chapter 7 · Happy Christmas!",
      // LISTEN
      prose: [
        { text: "'What are we going to do?' Julia asked. She was glad - so glad - that she could say 'we'." },
        { text: "'We have to get another copy of the file,' replied Edward." },
        { text: "'Of course. But how? I don't want to go back to Hatfield and ask for one. Wait... Miss Harper!'" },
        { text: "'Could she get us a copy?'" },
        { text: "'It's our only hope.' Julia went to the telephone." },
        { text: "'Good morning. This is Julia Baker. I'd like to speak to Miss Harper.'" },
        { text: "She listened for a minute. 'I see. Thank you.' She put down the telephone and walked over to the window. In a very small voice she said:" },
        { text: "'She didn't come into work this morning. Edward... she has disappeared. Just like my father. Oh, Edward! You don't think they have...?'" },
        { text: "Edward went to Julia and put his arm around her." },
        { text: "'No. No, I don't think they've done anything to Miss Harper. She's a clever girl. She has probably gone away. She's safe, I'm sure of it. Now come and sit down.'" },
        { text: "Edward and Julia sat down on one of the long white sofas. He took her hand." },
        { text: "'Julia, I want you to believe in me.'" },
        { text: "'What else can I do?' thought Julia. 'I believe in you,' she said." },
        { text: "'We have to work together. I think you should go to Hatfield's offices. Ask to see other files. They must think you've forgotten about Project Omega. Or that you didn't understand. Or that you have nothing against it ... anything. But you must go back there and try to get another copy of the Omega file.'" },
        { text: "'Yes,' said Julia. 'I'll go now.'" },
        { text: "'I'll call you every hour, just to see that you're OK. And don't worry. Nothing can happen to you. I'm here.'" },
        { text: "Julia arrived at Hatfield International half an hour later. All morning she looked through personnel reports. She looked at Miss Harper's file and saw that her family lived in Atlanta. 'I'm sure she has gone home to her parents,' she thought. 'She'll be all right. They can't do anything to her there.'" },
        { text: "All morning Julia waited for a chance to be alone in the office. She knew where she had to look. She knew that they kept all the future project files on a shelf near the door." },
        { text: "At one o'clock, Edward rang for the third time." },
        { text: "'Meet me in ten minutes at the entrance to the building,' he said. 'And please don't be late. It's very important.'" },
        { text: "Ten minutes later, Julia was waiting outside the front entrance on Columbus Avenue. The streets were full of people. It was nearly Christmas, and the people looked happy and busy. Julia remembered Christmas the year before. She was with her father then, and..." },
        { text: "Two very tall men were coming through the crowd. They had the long red coats of Father Christmas, and they were calling:" },
        { text: "'Happy Christmas to you all! Happy Christmas!'" },
        { text: "Suddenly they were beside her. They took her arms and hurried her across the sidewalk." },
        {
          localMedia: "local-media/images/skills/listening/audiobooks/elementary/project-omega/chapter-7/christmas-abduction.avif",
          r2: `${imageBase}/chapter-7/christmas-abduction.avif?v=1`,
          imageAlt: "Two men dressed as Father Christmas seize Julia beside an open car door on Columbus Avenue.",
        },
        { text: "'What are you doing?' she shouted. 'Take your hands off me! No, no!'" },
        { text: "A car door opened, and they tried to push her inside. Strong arms took hold of her arms. She tried to scream, and as she fought she hit her head on the car door. Her world began to go dark..." },
        { text: "She remembered one last thing. There was an arm round her. It was an arm in a blue jacket." },
        { text: "'Edward West - Edward West has betrayed me!'" },
      ],
      // ANSWER
      questions: [
        {
          question: "What did Julia learn when she called Miss Harper's office?",
          options: [
            {
              option:
                "Miss Harper had gone to the police with another copy of the file.",
            },
            { option: "Miss Harper had been arrested by the FBI." },
            {
              option: "Miss Harper had not come to work that morning.",
              isCorrect: true,
            },
          ],
        },
        {
          question: "Why did Julia return to Hatfield International?",
          options: [
            { option: "She wanted to sell her shares to the directors." },
            {
              option:
                "She hoped to find another copy of the Project Omega file.",
              isCorrect: true,
            },
            { option: "She wanted to say goodbye to Miss Bentley." },
          ],
        },
        {
          question: "Who seized her outside the building?",
          options: [
            {
              option:
                "Two tall men dressed as Father Christmas seized her.",
              isCorrect: true,
            },
            { option: "Two policemen seized her." },
            { option: "Mr Berger and Edward seized her." },
          ],
        },
      ],
    },
    {
      id: "chapter-8",
      title: "Chapter 8 · Father and Daughter",
      // LISTEN
      prose: [
        { text: "Julia opened her eyes. The world was going round and round. And there were noises in her head." },
        { text: "No. Not in her head. The noises were engine noises. She was on a plane. Edward was beside her." },
        { text: "'Edward, I trusted you!'" },
        { text: "'And you were right to trust me. I've saved your life again, I'm glad to say.'" },
        { text: "'You've done what?'" },
        { text: "'Mr Berger and his friends planned another little \'accident\' for you. I had to get you away from New York.'" },
        { text: "'Where am I?'" },
        { text: "'Now? Well, we're probably flying over Florida. We're on our way to a small island off the coast.'" },
        { text: "Julia looked round. 'But this - this is my father's plane. What are you doing with my father's plane?'" },
        { text: "'It's a long story. Give me time and I'll explain it all.'" },
        { text: "'Start now.'" },
        { text: "'First, I think you need a drink.'" },
        { text: "'I don't want a drink. I want an explanation.'" },
        { text: "Edward smiled. 'That's the sad thing about rich girls. They always want everything on a silver plate - at once. Oh, OK.'" },
        { text: "He started to explain. Julia listened and watched his face." },
        { text: "'I wasn't wrong,' she thought. 'He's a good person. He's good-looking, too.'" },
        { text: "'First,' he said, 'I must tell you that I work for your father. I've watched you all the time since his disappearance. He was very worried about you, so he told me that I must look after you. He told me to guard you, but that you mustn't see me.'" },
        { text: "'Where is my father?'" },
        { text: "'I'll tell you that in a minute. First you must know that your father had to leave New York in a hurry. He learnt about Project Omega, and he wanted to stop his partners. They tried to kill him. Twice. He had to disappear.'" },
        { text: "'My father knew about Project Omega? So why didn't he do the thing that we planned to do? Why didn't he let the world know about it?'" },
        { text: "'He knew that it would be the end of Hatfield International. It would finish the company - your company. \'It isn't fair to do that to her,\' he told me. \'If she wants to finish it, then that's different.\' So you make your future; he doesn't make it.'" },
        { text: "'What do you mean?'" },
        { text: "'He knew you would learn about Project Omega, sooner or later. He told me to wait and help you, when that time came.'" },
        { text: "'OK. Maybe I believe you. But where are you taking me?'" },
        { text: "'To your father. He's waiting on the island. Oh, and I found Miss Harper. She's safe. She's staying with her aunt outside Atlanta.'" },
        { text: "'Oh, I'm glad about that. I was worried about her. She was very brave.'" },
        { text: "'Brave and clever! She has another copy of the Omega file!'" },
        { text: "The small plane landed on a narrow runway in the middle of a thick forest. Edward opened the door, and jumped down. Julia followed him. It was hot, and she could smell the flowers and trees. Such a long way from winter in New York!" },
        { text: "Then she saw him. A tall man with a lot of white hair, his face brown from the sun." },
        { text: "'Daddy!'" },
        { text: "Later that evening, they sat out in a garden, under a big silver moon. They talked about the future." },
        {
          localMedia: "local-media/images/skills/listening/audiobooks/elementary/project-omega/chapter-8/garden-reunion.avif",
          r2: `${imageBase}/chapter-8/garden-reunion.avif?v=1`,
          imageAlt: "Julia, Edward and Charles Baker sit together in a tropical garden beneath a full moon.",
        },
        { text: "'You know, Julia my darling, I don't want to go back to New York. I think I'd like to be poor here in the sun,' said Charles Hatfield Baker III. 'I enjoy this life.'" },
        { text: "Julia smiled at him, her eyes full of understanding and love. 'Perhaps when I'm seventy, I'll come and enjoy it with you. But at the moment I've got too much to do. Hatfield International is going to disappear, but there's still an awful lot of money. I want to make that money work for good projects. Projects to help people.'" },
        { text: "She looked at Edward. Edward looked at her." },
        { text: "'I'd like to help you with that,' he said." },
      ],
      // ANSWER
      questions: [
        {
          question: "Why did Edward take Julia away from New York?",
          options: [
            { option: "He wanted to show her his new plane." },
            {
              option:
                "Mr Berger and his friends were planning another attempt on her life.",
              isCorrect: true,
            },
            {
              option:
                "He was taking her to see Miss Harper in Atlanta.",
            },
          ],
        },
        {
          question: "Where was Julia's father waiting for her?",
          options: [
            {
              option:
                "He was waiting on a small island off the coast of Florida.",
              isCorrect: true,
            },
            { option: "He was waiting in a hotel in New York." },
            { option: "He was waiting on a farm in Texas." },
          ],
        },
        {
          question: "What did Julia want to do with the company's money?",
          options: [
            {
              option:
                "She wanted to buy more companies and more power.",
            },
            {
              option:
                "She wanted to keep it in the bank for her children.",
            },
            {
              option:
                "She wanted to use it for good projects that would help people.",
              isCorrect: true,
            },
          ],
        },
      ],
    },
  ] satisfies AudiobookSection[],
};
