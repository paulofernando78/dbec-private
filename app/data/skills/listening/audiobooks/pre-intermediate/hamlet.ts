import { bold, italic } from "@/helpers/content";

import type { AudiobookSection } from "../index";

const localBase =
  "local-media/images/skills/listening/audiobooks/pre-intermediate/hamlet";
const imageBase =
  "/media/images/skills/listening/audiobooks/pre-intermediate/hamlet";

const picture = (act: number | string, name: string, imageAlt: string) => ({
  localMedia: `${localBase}/act-${act}/${name}.avif`,
  r2: `${imageBase}/act-${act}/${name}.avif?v=1`,
  imageAlt,
});

export const hamlet: {
  slug: string;
  title: string;
  audio: string;
  sections: readonly AudiobookSection[];
} = {
  slug: "hamlet",
  title: "Hamlet",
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
            "Cover of Hamlet showing Prince Hamlet holding Yorick’s skull.",
        },
        {
          text: italic(
            "“Oh, how can a great man fall so low? A prince, a student, a soldier, the flower of his country, the mirror of everyone’s dreams — all gone! He was so brave, clever and beautiful. He was the most perfect of men. He filled my ears with the sweet music of his promises. But now he fills them with the crazy words of a broken mind.”",
          ),
        },
        {
          text: "Ophelia is in love with Hamlet, the Prince of Denmark, but Hamlet is acting very strangely. Why is he so rude to her? Why is his heart filled with so much sadness and angry pain? Is he really mad, or does he have a secret plan?",
        },
        {
          text: "Only two people know Hamlet’s real secret — his good friends Marcellus and Horatio — but they have promised not to tell anyone. Hamlet wants revenge! His wicked uncle, Claudius, has murdered his father and married his mother, and Hamlet wants to punish him. But how? Will the young prince be strong and brave enough to take his revenge? Will he succeed in destroying the wickedness that is destroying him?",
        },
        {
          text: "Hamlet is one of the most famous plays in the world, and it is as true and alive today as it was four hundred years ago. In a world of lies and murder, Hamlet is different. He is honest and thoughtful. He believes in goodness. But he is not perfect. He is an ordinary man who makes mistakes. Often, he cannot decide what to do. This is what makes him, and the play, so special. There are no simple answers to difficult questions. There is no easy promise of happiness for good people in a bad world.",
        },
        {
          text: "This is a story full of death — murder, accidents, illness and graves. But there is a message of hope. It is possible for even the weakest of people to be brave. And we can learn something good about ourselves when we are suffering the most terrible pain.",
        },
        {
          text: "Hamlet decides to fight the wickedness of the world and the shadows in his heart at the same time. Perhaps he will succeed — and perhaps not. But it is important that he has tried. He will become a better person.",
        },
        {
          text: "Hamlet was Shakespeare’s 25th play, and it was written between 1598 and 1602. It is the story of a young Danish prince who lived 1,700 years ago. The story of Hamlet is found in early European literature: the first example was in 1250. A play with the same story was produced a short time before 1589, and it was very popular in London theatres between 1594 and 1596. Shakespeare made the story into the beautifully-written play that we all know today. It is still acted in theatres all around the world. People are always discovering something new and interesting about it.",
        },
        {
          text: "There have also been many films of Hamlet. One of the most successful was made in 1996, with Kenneth Branagh as Hamlet, Julie Christie as Gertrude and Kate Winslet as Ophelia. Many world-famous actors are in it, even in the smallest parts. For example, Robin Williams is Osric and Gérard Depardieu is only a messenger! The film is four hours long, but it was a great success at the cinema.",
        },
        {
          text: "William Shakespeare (1564–1616) is the most famous writer of plays in the English language. He was born in Stratford-upon-Avon, in England. He went to a good school, but did not go to university. In 1582, he married Anne Hathaway and had three children. By 1592, he was famous in London as an actor and writer. Over the next twenty years he wrote thirty-seven plays and many famous poems. He sometimes wrote three plays a year! His plays were very popular, and many of them were acted in front of King James I.",
        },
        {
          text: bold("Reading and acting the play"),
        },
        {
          text: "You can read Hamlet silently, like every other story in a book. You will have to imagine the places, the people’s clothes and their voices from the words on the page.",
        },
        {
          text: "But Shakespeare did not write Hamlet as literature for reading. He wrote it for actors on a theatre stage. You can read the play in a group with other people. This is very different from silent reading. You can speak the words and bring the people in the play to life. They can sound happy or sad, worried or angry. You can add silences and important noises, like the sound of music or guns. You can also stop and discuss the play. What does this person mean? Why does he or she say that?",
        },
        {
          text: "But you can have more fun if you act the play. Hamlet has a lot of exciting scenes. There are also some beautiful speeches. The people in the play have to show a lot of different feelings. If you act the play, you can show these feelings by your words and actions.",
        },
        {
          text: "Most of the story happens inside a large castle. You should think about the furniture in the rooms — nice tables and chairs, beautiful curtains, pictures on the walls. You should also think about the clothes — a lot of gold and silver for the King and Queen, soldier’s clothes for the Ghost, simpler clothes for Hamlet and Ophelia. You will need some special equipment, too, like swords. In some scenes, there are only two or three people talking, but in others there are crowds. You will have to think about where people sit or stand in the large rooms at court. And you will also have to plan the big swordfight at the end.",
        },
        {
          text: "Hamlet is a wonderful play. You can read it or act it. But have fun and enjoy it!",
        },
        {
          text: bold("The People in the Play"),
        },
        {
          text: [
            bold("HAMLET"),
            ", Prince of Denmark",
          ],
        },
        {
          text: [
            bold("CLAUDIUS"),
            ", King of Denmark, Hamlet’s uncle",
          ],
        },
        {
          text: [
            bold("GERTRUDE"),
            ", Queen of Denmark, Hamlet’s mother",
          ],
        },
        {
          text: [
            bold("POLONIUS"),
            ", the most important man at the King’s court",
          ],
        },
        {
          text: [
            bold("OPHELIA"),
            ", Polonius’s daughter",
          ],
        },
        {
          text: [
            bold("LAERTES"),
            ", Polonius’s son",
          ],
        },
        {
          text: [
            bold("THE GHOST"),
            " of Hamlet’s father",
          ],
        },
        {
          text: [
            bold("HORATIO"),
            ", Hamlet’s friend",
          ],
        },
        {
          text: [
            bold("ROSENCRANTZ"),
            ", Hamlet’s old schoolfriend",
          ],
        },
        {
          text: [
            bold("GUILDENSTERN"),
            ", Hamlet’s old schoolfriend",
          ],
        },
        {
          text: [
            bold("MARCELLUS"),
            ", a soldier, Hamlet’s friend",
          ],
        },
        {
          text: [
            bold("OSRIC"),
            ", a lord at the King’s court",
          ],
        },
        {
          text: [
            bold("VOLTEMAND"),
            ", the King’s messenger to Norway",
          ],
        },
        {
          text: [
            bold("CORNELIUS"),
            ", the King’s messenger to Norway",
          ],
        },
        {
          text: [
            bold("FORTINBRAS"),
            ", Prince of Norway",
          ],
        },
        {
          text: [
            bold("FIRST ACTOR, SECOND ACTOR, THIRD ACTOR"),
          ],
        },
        {
          text: [
            bold("BARNARDO"),
            ", a soldier",
          ],
        },
        {
          text: [
            bold("A WORKMAN, A SAILOR"),
          ],
        },
        {
          text: [
            bold("A MESSENGER"),
            " at the King’s court",
          ],
        },
        {
          text: [
            bold("A MESSENGER"),
            " from England",
          ],
        },
        {
          text: [
            bold("A CHURCHMAN"),
          ],
        },
        {
          text: [
            bold("OTHER LORDS and LADIES"),
            " at the King’s court",
          ],
        },
        {
          text: [
            bold("SERVANTS"),
            " at the King’s court",
          ],
        },
        {
          text: [
            bold("SOLDIERS and OFFICERS"),
            " at the King’s court",
          ],
        },
        {
          text: [
            bold("SOLDIERS"),
            " with Fortinbras",
          ],
        },
      ],
    },
    {
      id: "act-1",
      title: "Act 1 · The Ghost on the Castle Wall",
      // LISTEN
      prose: [
        picture(
          1,
          "opening",
          "King Claudius and Queen Gertrude address the court in the castle hall.",
        ),
        {
          text: bold("Scene 1 · The largest room in the King’s castle"),
        },
        {
          text: italic(
            "[There is a platform at one end of the room, with beautiful chairs for the King and Queen. Polonius, Laertes, Hamlet, Ophelia, Voltemand, Cornelius and other lords and ladies are waiting around the platform. Music plays. Claudius and Gertrude come in and stand on the platform in front of their chairs.]",
          ),
        },
        {
          text: [
            bold("CLAUDIUS"),
            " ",
            italic("[to everybody]:"),
            " The memory of our king, my dear brother, is still fresh in all our hearts. The sadness of his death will be with us for ever, but we must begin to think of other things. So, with one eye wet and the other eye dry, I have taken my brother’s sister, the Queen, as my wife. We married with your permission, and for this we thank you. But some people think that our grief has made us weak. Young Fortinbras of Norway is planning to attack our country. He wants to take back from us his father’s lost land. This is land that my brother won honestly and bravely many years ago. ",
            italic("[holding up a letter]"),
            " I have written to young Fortinbras’s uncle, the King of Norway. The old King is weak, and cannot leave his bed. He knows nothing about his nephew’s unlawful plans for war against us. ",
            italic("[to Cornelius and Voltemand]"),
            " Take this letter to the King as quickly as you can. We do not have much time.",
          ],
        },
        {
          text: [
            italic(
              "[Voltemand and Cornelius take the letter and leave. Claudius turns to Laertes with a warm smile.]",
            ),
            " And now, Laertes, you have something to ask me? No man at this court is more important to me than your father, so do not be shy. Tell me what you want.",
          ],
        },
        {
          text: [
            bold("LAERTES:"),
            " My Lord, I came back to Denmark to see you become king. Now I would like to return to France.",
          ],
        },
        {
          text: [
            bold("CLAUDIUS"),
            " ",
            italic("[to Polonius]:"),
            " Does he have your permission?",
          ],
        },
        {
          text: [bold("POLONIUS:"), " With a heavy heart, I agree."],
        },
        {
          text: [
            bold("CLAUDIUS"),
            " ",
            italic("[to Laertes]:"),
            " You have my permission, too. ",
            italic("[turning to Hamlet]"),
            " But now, my nephew Hamlet, and my son...",
          ],
        },
        {
          text: [
            bold("HAMLET"),
            " ",
            italic("[angrily to himself]:"),
            " I am more than a nephew, but less than a son!",
          ],
        },
        {
          text: [bold("CLAUDIUS:"), " Why are you still so unhappy?"],
        },
        {
          text: [
            bold("HAMLET"),
            " ",
            italic("[with a cold smile]:"),
            " How can I be unhappy, my Lord, when you are so kind to me?",
          ],
        },
        {
          text: [
            bold("GERTRUDE"),
            " ",
            italic("[softly]:"),
            " Dear Hamlet, stop wearing those black clothes and be friendly to our new king. You must stop feeling sad about your father. We all have to die one day.",
          ],
        },
        {
          text: [
            bold("HAMLET"),
            " ",
            italic("[coldly]:"),
            " Yes, Madam, we do. But my grief is more than just black clothes, sad speeches and eyes full of tears. My grief is real. It is inside me. You cannot see the true sadness in my heart.",
          ],
        },
        {
          text: [
            bold("CLAUDIUS:"),
            " All men lose their fathers, and a son must feel sadness. But too much sadness is not the grief of a real man. It is a crime against God, against the dead, even a crime against reason. So throw away this useless grief and think of me as your father. After me, you will be the next king. And my love for you is as great as the love of a father for his son. I know that you want to return to your studies in Wittenberg. But I want you to stay here with me. Then I can see you every day. You are the most important person at my court.",
          ],
        },
        {
          text: [
            bold("GERTRUDE:"),
            " Stay here with us, Hamlet. Don’t go to Wittenberg.",
          ],
        },
        {
          text: [
            bold("HAMLET"),
            " ",
            italic("[to Gertrude]:"),
            " I will do what you ask, Madam.",
          ],
        },
        {
          text: [
            bold("CLAUDIUS"),
            " ",
            italic("[smiling at Gertrude]:"),
            " Come, Madam. Hamlet’s sensible words have pleased my heart. Let’s open the wine and drink to our happiness and to the health of Denmark!",
          ],
        },
        {
          text: italic("[Music plays. Everybody leaves except Hamlet.]"),
        },
        {
          text: [
            bold("HAMLET"),
            " ",
            italic("[angrily and unhappily]:"),
            " Why is it against God’s law for a man to kill himself? Oh God, the world seems a tired, empty, useless place to me! How can things go so wrong so quickly? My father’s only been dead for two months. He was a wonderful king, and so loving to my mother. He was everything to her. But less than a month after his death — oh, I can’t even think of it! Weakness, your name is Woman! Less than a month after his death, this grief-filled woman married my uncle! Less than a month — before the salt of her dishonest tears turned her eyes red! Oh, what a wicked woman, to hurry so quickly to the bed of her dead husband’s brother! My heart is breaking, ",
            italic("[noticing the arrival of Horatio, Marcellus and Barnardo]"),
            " but it must break quietly. I must say nothing more.",
          ],
        },
        {
          text: [bold("HORATIO:"), " Greetings, my Lord."],
        },
        {
          text: [
            bold("HAMLET"),
            " ",
            italic("[smiling]:"),
            " Horatio! What are you doing in Elsinore? I thought you were in Wittenberg.",
          ],
        },
        {
          text: [
            bold("HORATIO:"),
            " My Lord, I came when I heard about your father’s death.",
          ],
        },
        {
          text: [
            bold("HAMLET"),
            " ",
            italic("[quietly]:"),
            " Yes, that was the worst day of my life.",
          ],
        },
        {
          text: [
            bold("HORATIO:"),
            " I saw your father once. He was a good king.",
          ],
        },
        {
          text: [
            bold("HAMLET:"),
            " He was a man. There won’t be a man like him again.",
          ],
        },
        {
          text: [
            bold("HORATIO"),
            " ",
            italic("[nervously]:"),
            " My Lord, I think I saw him last night.",
          ],
        },
        {
          text: [
            bold("HAMLET"),
            " ",
            italic("[surprised]:"),
            " Saw? Who?",
          ],
        },
        {
          text: [
            bold("HORATIO:"),
            " The King, your father. Three nights ago, these two good men, Marcellus and Barnardo, saw your father’s ghost while they were on guard on the castle wall. They saw him again the next night. Dressed like a soldier, he walked past them slowly. He then disappeared into the shadows as they watched. Last night, I joined them on guard and I saw him too. It was exactly as they described it. It was your father.",
          ],
        },
        {
          text: [bold("HAMLET:"), " Did you speak to him?"],
        },
        {
          text: [
            bold("HORATIO:"),
            " We did, my Lord, but he didn’t reply.",
          ],
        },
        {
          text: [bold("HAMLET:"), " Did he look angry?"],
        },
        {
          text: [bold("HORATIO:"), " More sad than angry."],
        },
        {
          text: [bold("HAMLET:"), " What colour was his beard?"],
        },
        {
          text: [
            bold("HORATIO:"),
            " The same as when he was alive — black mixed with silver.",
          ],
        },
        {
          text: [
            bold("HAMLET"),
            " ",
            italic("[excitedly]:"),
            " I’ll join you on guard tonight. Perhaps he’ll come again. If it is my father, I’ll speak to him. But please, don’t tell anyone about this. It must be our secret. I’ll meet you on the castle wall just before midnight. Until then, goodbye. ",
            italic("[Horatio, Marcellus and Barnardo leave.]"),
            " My father’s ghost! Dressed like a soldier! All is not well. No good will come of this. Something bad’s going to happen — and nothing in the world will stop it. ",
            italic("[He leaves.]"),
          ],
        },
        {
          text: bold("Scene 2 · Ophelia’s room in the castle"),
        },
        {
          text: italic(
            "[In the room are a bed, a chair and a table with a mirror on it. Ophelia is sitting at the mirror, tidying her hair. Polonius comes in.]",
          ),
        },
        {
          text: [
            bold("POLONIUS"),
            " ",
            italic("[angrily]:"),
            " I’ve heard that you and Hamlet are spending a lot of time together. If it’s true, I’m not happy. Be honest with me. What’s happening between you and Hamlet?",
          ],
        },
        {
          text: [
            bold("OPHELIA"),
            " ",
            italic("[softly]:"),
            " He’s shown many signs of love for me.",
          ],
        },
        {
          text: [
            bold("POLONIUS"),
            " ",
            italic(
              "[pulling Ophelia to her feet and shaking her roughly by the arms]:",
            ),
            " Signs of love? You speak like a child. You’re too young to understand the real meaning of these things. Do you believe these “signs”, as you call them?",
          ],
        },
        {
          text: [
            bold("OPHELIA"),
            " ",
            italic("[shaking her head and crying]:"),
            " I don’t know, my Lord.",
          ],
        },
        {
          text: [
            bold("POLONIUS:"),
            " These “signs” of love are not the real thing. You must be more careful, or you’ll get into trouble.",
          ],
        },
        {
          text: [
            bold("OPHELIA:"),
            " My Lord, he’s always acted well towards me. When he speaks of love, he seems to mean it.",
          ],
        },
        {
          text: [
            bold("POLONIUS:"),
            " I’m sure he does. When a young man’s blood burns with love, his tongue easily finds fine words. But believe me, these words have no meaning. I order you to stay away from him. ",
            italic("[turning away and pulling her by the arm]"),
            " Now, come with me.",
          ],
        },
        {
          text: [
            bold("OPHELIA"),
            " ",
            italic("[unhappily]:"),
            " All right, my Lord.",
          ],
        },
        {
          text: italic("[They leave.]"),
        },
        {
          text: bold("Scene 3 · The castle wall at night"),
        },
        {
          text: italic(
            "[There is a full moon and the ground is covered with snow. Hamlet, Horatio and Marcellus arrive.]",
          ),
        },
        {
          text: [bold("HAMLET:"), " It’s cold out here. What time is it?"],
        },
        {
          text: [bold("MARCELLUS:"), " Twelve o’clock."],
        },
        {
          text: italic("[The Ghost arrives.]"),
        },
        {
          text: [
            bold("HORATIO"),
            " ",
            italic("[excitedly]:"),
            " Look, my Lord, it’s here.",
          ],
        },
        {
          text: [
            bold("HAMLET"),
            " ",
            italic("[seeing the Ghost]:"),
            " God help us! Are you from Heaven or from Hell? King, Father, speak to me! Why has your dead body left your grave? Why do you walk around in the moonlight in soldiers’ clothes?",
          ],
        },
        {
          text: italic(
            "[The Ghost makes a sign with his finger for Hamlet to follow.]",
          ),
        },
        {
          text: [
            bold("HORATIO:"),
            " It’s calling you. It has a secret to tell you.",
          ],
        },
        {
          text: [
            bold("MARCELLUS:"),
            " It wants you to follow it. But don’t go.",
          ],
        },
        {
          text: [
            bold("HAMLET:"),
            " If it refuses to speak to me here, I must follow it.",
          ],
        },
        {
          text: [
            bold("HORATIO"),
            " ",
            italic("[nervously]:"),
            " No, my Lord!",
          ],
        },
        {
          text: [
            bold("HAMLET"),
            " ",
            italic("[calmly]:"),
            " Why not? I’m not afraid of it.",
          ],
        },
        {
          text: [
            bold("MARCELLUS"),
            " ",
            italic("[holding Hamlet’s arm]:"),
            " You mustn’t go!",
          ],
        },
        {
          text: [
            bold("HAMLET"),
            " ",
            italic("[angrily]:"),
            " Take your hands off me! I’ll make a ghost of anyone who tries to stop me!",
          ],
        },
        {
          text: italic(
            "[Marcellus takes his hands away. The Ghost leaves and Hamlet follows.]",
          ),
        },
        {
          text: [
            bold("HORATIO:"),
            " He’s listening too much to his imagination.",
          ],
        },
        {
          text: [
            bold("MARCELLUS:"),
            " We must follow him. We have to protect him.",
          ],
        },
        {
          text: italic("[They leave.]"),
        },
        {
          text: bold("Scene 4 · A dark, snowy forest"),
        },
        {
          text: italic("[Hamlet arrives, following the Ghost.]"),
        },
        {
          text: [
            bold("HAMLET"),
            " ",
            italic("[stopping]:"),
            " Where are you taking me? Speak, or I refuse to walk another step.",
          ],
        },
        {
          text: [
            bold("GHOST"),
            " ",
            italic("[stopping and turning round]:"),
            " I am the ghost of your father. I have to spend my nights in darkness and my days in the fires of Hell until someone has paid for the crime against me. Listen to me, and listen to me well. If you love your father, you must punish his murderer.",
          ],
        },
        {
          text: [
            bold("HAMLET"),
            " ",
            italic("[crying]:"),
            " Oh, God! Murder?",
          ],
        },
        picture(
          1,
          "the-ghost-speaks",
          "Hamlet kneels in the snowy forest as the Ghost of his father tells him about the murder.",
        ),
        {
          text: [
            bold("GHOST:"),
            " Yes, the worst kind of murder. It was reported that I was killed by a wild animal in the garden. But that is a lie. My murderer was the animal who is now the king.",
          ],
        },
        {
          text: [bold("HAMLET:"), " I knew it! My uncle?"],
        },
        {
          text: [
            bold("GHOST:"),
            " Yes. With his clever words and wicked mind, he won the heart of my queen. I loved her with an honest heart, but now she has accepted the love of a dog! She is a weak woman. But morning is near — I must hurry with my story. One afternoon, I was sleeping in my garden as usual. While I was asleep, your uncle poured poison into my ears. In this way, I was robbed of my life, my country and my queen. If you love your father, you must punish his wicked brother for his crime. But do not lift an angry hand against your mother. Leave her for God to judge. Now it is almost morning and I must hurry away. Goodbye, my son, goodbye. Remember me.",
          ],
        },
        {
          text: italic("[He leaves.]"),
        },
        {
          text: [
            bold("HAMLET"),
            " ",
            italic("[holding his head and crying]:"),
            " Oh, Heaven, Earth — yes, even Hell — what new suffering can you throw at me? But I must be strong. Remember you? Oh yes, dear Father. None of my other memories are important to me now. I will not rest until I have revenge!",
          ],
        },
        {
          text: italic("[Horatio and Marcellus arrive.]"),
        },
        {
          text: [
            bold("HORATIO"),
            " ",
            italic("[worried]:"),
            " Heaven protect him! What news, my Lord?",
          ],
        },
        {
          text: [
            bold("HAMLET"),
            " ",
            italic("[smiling strangely]:"),
            " Oh, wonderful!",
          ],
        },
        {
          text: [bold("HORATIO:"), " That’s good, my Lord. Tell us."],
        },
        {
          text: [
            bold("HAMLET:"),
            " No, because you’ll tell others about it.",
          ],
        },
        {
          text: [
            bold("HORATIO"),
            " ",
            italic("[surprised and hurt]:"),
            " We won’t, my Lord!",
          ],
        },
        {
          text: [
            bold("HAMLET"),
            " ",
            italic("[wildly]:"),
            " No one will ever believe what the ghost has just told me. There’s no one more wicked in all Denmark. But let’s go our different ways — you to your business, I to mine.",
          ],
        },
        {
          text: [bold("HORATIO:"), " These are wild words, my Lord."],
        },
        {
          text: [bold("HAMLET:"), " I’m sorry if you feel bad."],
        },
        {
          text: [
            bold("HORATIO:"),
            " There’s no reason for us to feel bad, my Lord.",
          ],
        },
        {
          text: [
            bold("HAMLET:"),
            " Oh, there is, Horatio! But, good friends, will you do one last thing for me? Tell no one what you’ve seen tonight.",
          ],
        },
        {
          text: [
            bold("HORATIO and MARCELLUS:"),
            " We promise.",
          ],
        },
        {
          text: [
            bold("HAMLET"),
            " ",
            italic("[taking out his sword]:"),
            " Promise on my sword.",
          ],
        },
        {
          text: [
            bold("HORATIO"),
            " ",
            italic("[coldly]:"),
            " We’ve already promised, my Lord.",
          ],
        },
        {
          text: [
            bold("GHOST’S VOICE"),
            " ",
            italic("[from below the stage]:"),
            " Promise on his sword!",
          ],
        },
        {
          text: [
            bold("HAMLET"),
            " ",
            italic("[laughing]:"),
            " Ha, ha. Did you hear that voice from under the ground?",
          ],
        },
        {
          text: [
            bold("HORATIO"),
            " ",
            italic("[frightened]:"),
            " Oh, this is very strange.",
          ],
        },
        {
          text: [
            bold("HAMLET:"),
            " There are more things in Heaven and Earth than you’ve ever dreamt of, Horatio. After this, you’ll think I’m strange too, even crazy. But it will be an act — it won’t be real. You’ll know my secret, but you mustn’t tell. Now promise.",
          ],
        },
        {
          text: [
            bold("MARCELLUS and HORATIO"),
            " ",
            italic("[putting their hands on Hamlet’s sword]:"),
            " We promise.",
          ],
        },
        {
          text: [
            bold("HAMLET:"),
            " So, dear friends, let’s go back to the castle together. Remember, not a word to anyone. These are strange times. But the unhappiest time of all was the day that I was born.",
          ],
        },
        {
          text: italic("[They leave.]"),
        },
      ],
      // ANSWER
      questions: [
        {
          question:
            "What does the King of Norway think about young Fortinbras’s plans?",
          options: [
            {
              option:
                "The King of Norway disagrees with his nephew’s unlawful plans for war against Denmark.",
              isCorrect: true,
            },
            {
              option:
                "The King of Norway wants his army to attack Denmark immediately.",
            },
            {
              option:
                "The King of Norway wants to lead his soldiers personally in the war.",
            },
          ],
        },
        {
          question:
            "What does Hamlet think about his mother’s hasty marriage to Claudius?",
          options: [
            {
              option:
                "Hamlet thinks his mother married his uncle because she did not truly love his father.",
              isCorrect: true,
            },
            {
              option:
                "Hamlet thinks his mother married his uncle because the laws of Denmark demanded it.",
            },
            {
              option:
                "Hamlet thinks his mother was forced into the marriage against her will.",
            },
          ],
        },
        {
          question:
            "What does Polonius order his daughter Ophelia to do regarding Hamlet?",
          options: [
            {
              option:
                "Polonius orders Ophelia to stay away from Hamlet and receive no more letters or gifts.",
              isCorrect: true,
            },
            {
              option:
                "Polonius orders Ophelia to accept Hamlet’s marriage proposal without delay.",
            },
            {
              option:
                "Polonius orders Ophelia to follow Hamlet when he returns to Wittenberg.",
            },
          ],
        },
        {
          question:
            "What does the Ghost reveal to Hamlet in the snowy forest?",
          options: [
            {
              option:
                "The Ghost reveals that Claudius murdered him by pouring poison into his ear while he slept.",
              isCorrect: true,
            },
            {
              option:
                "The Ghost reveals that a wild animal killed him while he walked in the garden.",
            },
            {
              option:
                "The Ghost reveals that young Fortinbras secretly entered the castle and attacked him.",
            },
          ],
        },
      ],
    },
    {
      id: "act-2",
      title: "Act 2 · The Mad Prince",
      // LISTEN
      prose: [
        picture(
          2,
          "opening",
          "King Claudius and Queen Gertrude welcome Rosencrantz and Guildenstern to Elsinore castle.",
        ),
        {
          text: bold("Scene 1 · Polonius’s room in the castle"),
        },
        {
          text: italic(
            "[In the room are a bed, a desk with books, pens and paper on it, and a simple wooden chair. Polonius is sitting at the desk. Ophelia comes in, looking frightened.]",
          ),
        },
        {
          text: [
            bold("POLONIUS"),
            " ",
            italic("[standing up, worried]:"),
            " Ophelia, what’s the matter?",
          ],
        },
        {
          text: [
            bold("OPHELIA:"),
            " Oh, my Lord, I’m so frightened. While I was sitting in my room, Lord Hamlet came in with a crazy look in his eyes.",
          ],
        },
        {
          text: [bold("POLONIUS:"), " What did he say to you?"],
        },
        {
          text: [
            bold("OPHELIA:"),
            " He took me by the wrist and looked at me strangely for a long time. Then, without a word, he walked out of the room, looking at me over his shoulder.",
          ],
        },
        {
          text: [
            bold("POLONIUS:"),
            " This seems to be the madness of love. Have you been unkind to him since I last saw you?",
          ],
        },
        {
          text: [
            bold("OPHELIA:"),
            " I only did what you told me. I sent back all his letters and refused to see him.",
          ],
        },
        {
          text: [
            bold("POLONIUS:"),
            " I’m sorry, Ophelia. Perhaps I was wrong about him. I was afraid that he was just playing with you. I didn’t want him to hurt you. We must tell the King about this immediately.",
          ],
        },
        {
          text: italic("[They leave.]"),
        },
        {
          text: bold("Scene 2 · A large room in the castle"),
        },
        {
          text: italic(
            "[In the room are a large fireplace, a long table and many comfortable chairs. Pictures, swords and mirrors are hanging on the walls. There are two doors: the main double doors, and a small door at the back of the room. Claudius and Gertrude are standing in the middle of the room. Their servants are waiting behind them. Rosencrantz and Guildenstern come in through the main doors.]",
          ),
        },
        {
          text: [
            bold("CLAUDIUS:"),
            " Welcome, dear Rosencrantz and Guildenstern. It is always good to see you. But I called you here for an urgent reason. You have heard about the change in Prince Hamlet? He is acting very strangely. I cannot understand the reason for it, but perhaps it is still sadness at his father’s death. You are two of his oldest friends. Spend some time with him. He will feel comfortable in your company. If you can discover the reasons for his strangeness, it will help us all.",
          ],
        },
        {
          text: [
            bold("GERTRUDE:"),
            " There is nobody that my son likes more than you. If you can help us, we shall both be very grateful.",
          ],
        },
        {
          text: [bold("GUILDENSTERN:"), " We are proud to help."],
        },
        {
          text: [
            bold("GERTRUDE:"),
            " Could you visit my poor son immediately? ",
            italic("[to two of the servants]"),
            " Take these two men to Hamlet.",
          ],
        },
        {
          text: italic(
            "[Rosencrantz and Guildenstern leave with the servants. Voltemand and Cornelius come in with Polonius.]",
          ),
        },
        {
          text: [
            bold("CLAUDIUS:"),
            " Welcome, my dear friends. What news from Norway?",
          ],
        },
        {
          text: [
            bold("VOLTEMAND:"),
            " The old King was very sad and angry when he read your letter. He told his nephew to stop his plans for war against us immediately. Fortinbras agreed, and this pleased the King. So he gave his nephew permission to take his soldiers into Poland. ",
            italic("[giving Claudius a letter]"),
            " He requests permission for Fortinbras and his soldiers to pass quietly through our country.",
          ],
        },
        {
          text: [
            bold("CLAUDIUS"),
            " ",
            italic("[looking quickly at the letter]:"),
            " This is good news, but I will think about it later. Thank you for your excellent work. Go and rest. Tonight we shall eat together and have a party!",
          ],
        },
        {
          text: italic(
            "[Voltemand and Cornelius go out, leaving the main doors open.]",
          ),
        },
        {
          text: [
            bold("POLONIUS:"),
            " I have more good news for you, my Lord and Lady. I have discovered why Prince Hamlet is acting strangely. He is mad with love for my daughter. ",
            italic("[holding up a letter]"),
            " She has given me this. Listen, and you will understand. ",
            italic("[reading]"),
            " To beautiful Ophelia, I have little skill with words. I do not have the language to describe my pain. But I love you. I am yours for ever, my dear Lady, for long as this body is mine. Hamlet. ",
            italic("[looking up from the letter]"),
            " My daughter showed me this letter immediately, and all the others that he has sent.",
          ],
        },
        {
          text: [
            bold("CLAUDIUS:"),
            " How has she received these words of love?",
          ],
        },
        {
          text: [
            bold("POLONIUS:"),
            " I told her to lock herself in her room and to receive no messengers or gifts. She wisely followed my orders. As a result, the Prince fell into sadness. He stopped eating and sleeping. In the end, he became the madman that we all pity today.",
          ],
        },
        {
          text: [
            bold("CLAUDIUS"),
            " ",
            italic("[to Gertrude]:"),
            " Do you think this is true?",
          ],
        },
        {
          text: [
            bold("GERTRUDE"),
            " ",
            italic("[sadly]:"),
            " It seems possible.",
          ],
        },
        {
          text: [bold("POLONIUS:"), " I will prove that I am right."],
        },
        {
          text: [bold("CLAUDIUS:"), " How?"],
        },
        {
          text: [
            bold("POLONIUS:"),
            " You know that he likes to walk alone around this castle — sometimes for many hours?",
          ],
        },
        {
          text: [bold("GERTRUDE:"), " Yes, I have noticed."],
        },
        {
          text: [
            bold("POLONIUS:"),
            " I will send my daughter to him during one of these walks. We can hide in the shadows and watch them. If I am wrong about his love for my daughter, I will become a farmer.",
          ],
        },
        {
          text: [bold("CLAUDIUS:"), " All right. Let’s see what happens."],
        },
        {
          text: italic(
            "[Hamlet comes in through the open main doors, reading a book.]",
          ),
        },
        {
          text: [
            bold("GERTRUDE"),
            " ",
            italic("[quietly]:"),
            " Look. There’s the poor boy.",
          ],
        },
        {
          text: [
            bold("POLONIUS:"),
            " Forgive me, my Lord and Lady, but you must go quickly. Leave me to speak to him alone. ",
            italic(
              "[Claudius and Gertrude leave through the small door at the back of the room.]",
            ),
            " How are you, my Lord Hamlet?",
          ],
        },
        {
          text: [bold("HAMLET:"), " Well, thank God."],
        },
        {
          text: [bold("POLONIUS:"), " Do you know who I am?"],
        },
        {
          text: [
            bold("HAMLET:"),
            " I know you very well. You’re a fish-seller.",
          ],
        },
        {
          text: [bold("POLONIUS:"), " No, I’m not."],
        },
        {
          text: [
            bold("HAMLET:"),
            " That’s a pity, because fish-sellers are very honest men. Have you got a daughter?",
          ],
        },
        {
          text: [bold("POLONIUS:"), " I have, my Lord."],
        },
        {
          text: [
            bold("HAMLET:"),
            " She must stay out of the sun. It’s dangerous for her health.",
          ],
        },
        {
          text: [
            bold("POLONIUS"),
            " ",
            italic("[quietly to himself]:"),
            " He’s completely mad. But when I was young, I also suffered for love. I was almost as mad as he is now. I’ll speak to him again. ",
            italic("[to Hamlet]"),
            " What are you reading, my Lord?",
          ],
        },
        picture(
          2,
          "words-words-words",
          "Hamlet holds a book and mocks Polonius in the castle.",
        ),
        {
          text: [bold("HAMLET:"), " Words, words, words."],
        },
        {
          text: [bold("POLONIUS:"), " What are they about?"],
        },
        {
          text: [
            bold("HAMLET:"),
            " Lies. The writer says here that old men have grey beards, small minds and weak legs. It is, of course, all true. But it’s wrong to write about it.",
          ],
        },
        {
          text: [
            bold("POLONIUS"),
            " ",
            italic("[quietly to himself]:"),
            " He’s mad, but he’s not stupid. I’ll leave him now, and send my daughter to him. ",
            italic("[to Hamlet]"),
            " My Lord, I must go now. Goodbye. ",
            italic("[He leaves through the main doors.]"),
          ],
        },
        {
          text: [
            bold("HAMLET"),
            " ",
            italic("[quietly to himself]:"),
            " Stupid old man!",
          ],
        },
        {
          text: italic("[Guildenstern and Rosencrantz come in.]"),
        },
        {
          text: [
            bold("GUILDENSTERN and ROSENCRANTZ:"),
            " My dearest Lord!",
          ],
        },
        {
          text: [
            bold("HAMLET"),
            " ",
            italic("[smiling]:"),
            " My dear friends, how are you both? What brings you to Elsinore?",
          ],
        },
        {
          text: [
            bold("ROSENCRANTZ:"),
            " We came to visit you, my Lord.",
          ],
        },
        {
          text: [
            bold("HAMLET:"),
            " Was this your idea, or did someone ask you to come?",
          ],
        },
        {
          text: [
            bold("GUILDENSTERN"),
            " ",
            italic("[laughing nervously]:"),
            " What do you mean, my Lord?",
          ],
        },
        {
          text: [
            bold("HAMLET"),
            " ",
            italic("[suddenly serious]:"),
            " The King and Queen wrote to you, didn’t they?",
          ],
        },
        {
          text: [
            bold("GUILDENSTERN"),
            " ",
            italic("[looking at the ground]:"),
            " Yes, my Lord.",
          ],
        },
        {
          text: [
            bold("HAMLET:"),
            " And I can tell you why. During the last few days, I’ve felt very strange. The world has lost all meaning. Nothing seems beautiful. Men can’t please me ",
            italic("[Rosencrantz laughs.]"),
            " and women can’t either.",
          ],
        },
        {
          text: [
            bold("ROSENCRANTZ:"),
            " My Lord, we didn’t know.",
          ],
        },
        {
          text: [
            bold("HAMLET:"),
            " So why did you laugh when I said, “Men can’t please me”?",
          ],
        },
        {
          text: [
            bold("ROSENCRANTZ:"),
            " Because we passed a group of actors on our way to the castle. They’re coming here to act for you. If men can’t please you, you won’t enjoy their play very much.",
          ],
        },
        {
          text: [
            bold("HAMLET"),
            " ",
            italic("[suddenly interested]:"),
            " But I like plays. Who are the actors?",
          ],
        },
        {
          text: italic("[There is the sound of music outside.]"),
        },
        {
          text: [
            bold("GUILDENSTERN:"),
            " They’re arriving now.",
          ],
        },
        {
          text: [
            bold("HAMLET"),
            " ",
            italic(
              "[shouting loudly into the air towards the window]:",
            ),
            " My good men, welcome to Elsinore! I must politely shake your hands, because you’ll see me acting strangely later. My actions will seem funnier than your play. ",
            italic("[quietly to Rosencrantz and Guildenstern]"),
            " You see, I’ve played a joke on my uncle-father and aunt-mother.",
          ],
        },
        {
          text: [bold("GUILDENSTERN:"), " A joke, my Lord?"],
        },
        {
          text: [
            bold("HAMLET:"),
            " They think that I’m crazy. But I’m only crazy some of the time. Now, my good friends, I’ll see you later tonight. Welcome to Elsinore.",
          ],
        },
        {
          text: [
            bold("ROSENCRANTZ and GUILDENSTERN:"),
            " Thank you, my Lord. Goodbye. ",
            italic("[They leave.]"),
          ],
        },
        {
          text: [
            bold("HAMLET:"),
            " Now I’m alone, a prisoner of my thoughts. Oh, what a useless man I am! I’m the least brave of men. If I’m so brave, why haven’t I taken my revenge? Why haven’t I killed my father’s murderer and fed his body to the birds? ",
            italic("[wildly]"),
            " Oh, my uncle is a wicked man, with my father’s blood on his hands! Wicked, heartless man! I must have revenge! ",
            italic("[suddenly calm]"),
            " But it’s possible that I’m wrong. How can I be sure that it was an honest ghost? In my grief, perhaps I made a mistake. Perhaps it wasn’t really the ghost of my father. No, I must be completely sure. I must think of a plan... ",
            italic("[thinking]"),
            " I’ve heard that a good play can sometimes show the wicked secrets in a bad man’s heart. I’ll ask the actors for a story which is similar to the murder of my father. If the Ghost’s words are true, the play will make my uncle nervous. Yes, the play’s the key to the secrets of his heart. ",
            italic("[He leaves.]"),
          ],
        },
      ],
      // ANSWER
      questions: [
        {
          question:
            "Why do Claudius and Gertrude invite Rosencrantz and Guildenstern to Elsinore?",
          options: [
            {
              option:
                "They invite them to discover the true reason for Hamlet’s strange and mad behavior.",
              isCorrect: true,
            },
            {
              option:
                "They invite them to guard the castle gates against Fortinbras’s soldiers.",
            },
            {
              option:
                "They invite them to prepare the royal wedding banquet for Ophelia.",
            },
          ],
        },
        {
          question:
            "What reason does Polonius give the King and Queen for Hamlet’s madness?",
          options: [
            {
              option:
                "Polonius claims Hamlet is mad with love because Ophelia rejected him.",
              isCorrect: true,
            },
            {
              option:
                "Polonius claims Hamlet is angry because he wants to return to Wittenberg.",
            },
            {
              option:
                "Polonius claims Hamlet discovered the truth about his father’s murder.",
            },
          ],
        },
        {
          question:
            "What plan does Hamlet think of when the traveling actors arrive?",
          options: [
            {
              option:
                "Hamlet plans to have the actors perform a play showing a murder like his father’s to test Claudius’s guilt.",
              isCorrect: true,
            },
            {
              option:
                "Hamlet plans to escape Denmark disguised as one of the traveling actors.",
            },
            {
              option:
                "Hamlet plans to poisoning the wine served to the King during the performance.",
            },
          ],
        },
      ],
    },
    {
      id: "act-3",
      title: "Act 3 · Dark Secrets",
      // LISTEN
      prose: [
        picture(
          3,
          "opening",
          "The actors perform the murder of the King before King Claudius and the court.",
        ),
        {
          text: bold("Scene 1 · The same large room in the castle"),
        },
        {
          text: italic(
            "[Claudius, Gertrude, Polonius, Ophelia, Rosencrantz and Guildenstern come in.]",
          ),
        },
        {
          text: [
            bold("CLAUDIUS"),
            " ",
            italic("[to Rosencrantz and Guildenstern]:"),
            " So you have no idea why he is so crazy?",
          ],
        },
        {
          text: [
            bold("ROSENCRANTZ:"),
            " He says that he feels worried. But he didn’t tell us why.",
          ],
        },
        {
          text: [
            bold("GUILDENSTERN:"),
            " When we ask him questions, he acts strangely.",
          ],
        },
        {
          text: [
            bold("GERTRUDE:"),
            " Did he welcome you warmly?",
          ],
        },
        {
          text: [bold("ROSENCRANTZ:"), " Very politely."],
        },
        {
          text: [
            bold("GUILDENSTERN:"),
            " But it was difficult for him.",
          ],
        },
        {
          text: [
            bold("GERTRUDE:"),
            " Did you try to make him happy?",
          ],
        },
        {
          text: [
            bold("ROSENCRANTZ:"),
            " Madam, we passed a group of actors on our way here. When we told him about them, he seemed very pleased. They are going to act a play for him tonight.",
          ],
        },
        {
          text: [
            bold("POLONIUS"),
            " ",
            italic("[to Claudius and Gertrude]:"),
            " That’s true. And he asked me to invite you both to see the play.",
          ],
        },
        {
          text: [
            bold("CLAUDIUS:"),
            " This is good news. ",
            italic("[to Rosencrantz and Guildenstern]"),
            " Go to him and interest him in the play as much as you can.",
          ],
        },
        {
          text: [
            bold("ROSENCRANTZ:"),
            " We will, my Lord.",
          ],
        },
        {
          text: italic("[Rosencrantz and Guildenstern leave.]"),
        },
        {
          text: [
            bold("CLAUDIUS:"),
            " Sweet Gertrude, leave us too. Polonius and I have sent for Hamlet to come here. He will have an “accidental” meeting with Ophelia, and we will listen to their conversation from the next room. Then we can judge the real reason for his madness.",
          ],
        },
        {
          text: [
            bold("GERTRUDE:"),
            " I shall do what you ask. ",
            italic("[to Ophelia]"),
            " I hope that my son’s wildness is a result of his love for you. Then, with sweetness and kindness, you can make him well again. ",
            italic("[She leaves through the main doors.]"),
          ],
        },
        {
          text: [
            bold("POLONIUS"),
            " ",
            italic("[taking Ophelia to a chair]:"),
            " Ophelia, sit here. ",
            italic("[giving her a Bible]"),
            " Read this. Hamlet will understand why you’re alone. Now I can hear him coming. ",
            italic("[to Claudius]"),
            " Let’s hide, my Lord.",
          ],
        },
        {
          text: italic(
            "[Polonius and Claudius hide behind the small door at the back of the room. Hamlet comes in through the main doors.]",
          ),
        },
        {
          text: [
            bold("HAMLET"),
            " ",
            italic("[to himself]:"),
            " To be, or not to be? That’s the question. Is it better to suffer bad luck in silence? Or is it better to fight it? Neither of them matter. When we die, we sleep — nothing more. Sleep will end the heartache and the pain of life. It’s the best way to end our suffering. To die, to sleep, perhaps to dream — ah, that’s the problem. Who knows what terrible dreams wait for us after death? Some of us are unhappy with the pain of life. But we’re afraid that the pain of death will be even worse. Death is an undiscovered country. It frightens us. No traveller ever returns. We prefer to suffer the known problems of life than to escape to the unknown problems of death. But it’s bad to think too much about this. We become weak, and all our thoughts of action disappear. ",
            italic("[He notices Ophelia.]"),
            " But here’s my fair Ophelia! Beautiful child, remember me when you speak to God.",
          ],
        },
        {
          text: [
            bold("OPHELIA:"),
            " My good Lord, how are you today?",
          ],
        },
        {
          text: [
            bold("HAMLET"),
            " ",
            italic("[with great politeness]:"),
            " Very well, thank you.",
          ],
        },
        {
          text: [
            bold("OPHELIA:"),
            " I have more letters from you. I’ve wanted to return them to you for a long time. ",
            italic("[holding out the letters]"),
            " Please take them.",
          ],
        },
        {
          text: [
            bold("HAMLET"),
            " ",
            italic("[shaking his head]:"),
            " I never sent you any letters.",
          ],
        },
        {
          text: [
            bold("OPHELIA"),
            " ",
            italic("[unable to understand]:"),
            " My Lord, you know very well that they’re yours. Please take them.",
          ],
        },
        {
          text: [
            bold("HAMLET:"),
            " Are you an honest woman?",
          ],
        },
        {
          text: [bold("OPHELIA:"), " I don’t understand."],
        },
        {
          text: [
            bold("HAMLET:"),
            " An honest woman must forget that she’s pretty. Prettiness can make an honest woman bad, but honesty cannot make a pretty woman good. In the past, I found that hard to believe. Now I know that it’s true. I was in love with you.",
          ],
        },
        {
          text: [bold("OPHELIA:"), " I believed you."],
        },
        {
          text: [
            bold("HAMLET:"),
            " You were wrong to believe me. I didn’t love you.",
          ],
        },
        {
          text: [
            bold("OPHELIA"),
            " ",
            italic("[sadly]:"),
            " Then I was wrong.",
          ],
        },
        {
          text: [
            bold("HAMLET"),
            " ",
            italic("[softly]:"),
            " Give your life to God. You mustn’t mix with men or be the mother of their children. Men lie. Believe none of us. Give your life to God and work for the Church. ",
            italic(
              "[He hears a noise behind the small door and looks at Ophelia angrily.]",
            ),
            " Where’s your father?",
          ],
        },
        {
          text: [bold("OPHELIA:"), " At home, my Lord."],
        },
        {
          text: [
            bold("HAMLET"),
            " ",
            italic("[angrily]:"),
            " Lock him in. Then no one will see how stupid he is. Goodbye.",
          ],
        },
        {
          text: [
            bold("OPHELIA"),
            " ",
            italic("[lifting her hands to the sky and crying]:"),
            " Oh, help him, dear, sweet Heaven!",
          ],
        },
        {
          text: [
            bold("HAMLET"),
            " ",
            italic("[angrily]:"),
            " Go to a church! Go now! Or if you have to marry, marry a stupid man. Wise men understand too well how women can lie to them. To the church — go now!",
          ],
        },
        {
          text: [
            bold("OPHELIA:"),
            " Please, God, make him well!",
          ],
        },
        {
          text: [
            bold("HAMLET:"),
            " I’ve heard about the way that you women paint your faces. God has given you one face, but you paint another face on yourselves. You dance when you walk. You sing when you speak. You want men to believe that you know nothing. I’ve had enough of it. It’s made me crazy. No more talk about marriage. Join a church! ",
            italic("[He leaves through the main doors.]"),
          ],
        },
        {
          text: [
            bold("OPHELIA:"),
            " Oh, how can a great man fall so low? A prince, a student, a soldier, the flower of his country, the mirror of everyone’s dreams — all gone! He was so brave, clever and beautiful. He was the most perfect of men. He filled my ears with the sweet music of his promises. But now he fills them with the crazy words of a broken mind. Oh, why did this terrible thing have to happen?",
          ],
        },
        {
          text: italic(
            "[Claudius and Polonius come in through the small door.]",
          ),
        },
        {
          text: [
            bold("CLAUDIUS:"),
            " Love? I do not think so. His words were a bit wild, but not completely crazy. His sadness sits on something secret in his heart, in the same way that a bird sits on its eggs. I am worried, because there is something dangerous inside those eggs. I must do something quickly before they open. I shall send him immediately to England. The journey and the change of scene will help him. He will soon forget about his problems and return a happy man. What do you think?",
          ],
        },
        {
          text: [
            bold("POLONIUS:"),
            " A good idea. But I still believe that love is the reason for his madness. ",
            italic("[to Ophelia]"),
            " Are you all right, Ophelia? You don’t have to tell us what Lord Hamlet said. We heard it all. ",
            italic("[to Claudius]"),
            " My Lord, with your permission, could the Queen talk to her son in private after the play? She can speak to him honestly, and perhaps discover the true reason for his grief. I will hide behind a curtain and listen to their conversation. If she fails to discover the secret of his unhappiness, you can send him to England.",
          ],
        },
        {
          text: [
            bold("CLAUDIUS:"),
            " I agree. It is dangerous when important people lose their minds. We must watch them carefully.",
          ],
        },
        {
          text: italic("[They leave.]"),
        },
        {
          text: bold("Scene 2 · Another large room in the castle"),
        },
        {
          text: italic(
            "[There is a stage at one end of the room facing empty chairs. Hamlet and Horatio come in from different sides of the stage.]",
          ),
        },
        {
          text: [
            bold("HAMLET"),
            " ",
            italic("[happily]:"),
            " Horatio! I’m glad to see you.",
          ],
        },
        {
          text: [bold("HORATIO:"), " My Lord."],
        },
        {
          text: [
            bold("HAMLET:"),
            " I have something to tell you. There’s a play tonight in front of the King. I’ve chosen one with a scene that shows something very similar to my father’s death. When the actors are doing that scene, watch my uncle carefully. If the Ghost was honest, the wicked secret in my uncle’s heart will show on his face. I’ll watch him carefully, too. After the play, we’ll compare judgements. But quick! They’re coming. I must seem calm. Go to your place.",
          ],
        },
        {
          text: italic(
            "[To the sound of music, Claudius, Gertrude, Polonius, Ophelia, Rosencrantz, Guildenstern, and many lords and ladies come in and sit down around the stage.]",
          ),
        },
        {
          text: [
            bold("CLAUDIUS:"),
            " How is everything, dear Hamlet?",
          ],
        },
        {
          text: [
            bold("HAMLET:"),
            " The food is good. I am eating the promise-filled air. You cannot feed chickens with that.",
          ],
        },
        {
          text: [
            bold("CLAUDIUS:"),
            " I understand nothing of your answer.",
          ],
        },
        {
          text: [
            bold("HAMLET"),
            " ",
            italic("[to Rosencrantz]:"),
            " Are the actors ready?",
          ],
        },
        {
          text: [
            bold("ROSENCRANTZ:"),
            " Yes, my Lord. They are waiting for permission to begin.",
          ],
        },
        {
          text: [
            bold("GERTRUDE:"),
            " Come, Hamlet, sit next to me.",
          ],
        },
        {
          text: [
            bold("HAMLET:"),
            " No thank you, Mother. I’d prefer to sit here. ",
            italic("[He sits next to Ophelia.]"),
            " ",
            italic("[playfully to Ophelia]"),
            " Lady, can I lie across your knees?",
          ],
        },
        {
          text: [
            bold("OPHELIA"),
            " ",
            italic("[her face going red]:"),
            " You are joking, my Lord.",
          ],
        },
        {
          text: [
            bold("HAMLET:"),
            " What can a man do in this company if he can’t joke? Look at my mother. She’s happy, and my father’s only been dead for two hours.",
          ],
        },
        {
          text: [bold("OPHELIA:"), " He died four months ago."],
        },
        {
          text: [
            bold("HAMLET:"),
            " As long ago as that? So I can put away my black clothes and wear colourful suits again?",
          ],
        },
        {
          text: italic(
            "[Music plays. Two actors come onto the stage dressed as a king and queen.]",
          ),
        },
        {
          text: [
            bold("FIRST ACTOR"),
            " ",
            italic("[as the King]:"),
          ],
        },
        {
          text: italic(
            "“My love, I have to say goodbye\nAnd sail to foreign lands.\nDon’t be sad if I die.\nMarry another man.”",
          ),
        },
        {
          text: [
            bold("SECOND ACTOR"),
            " ",
            italic("[as the Queen]:"),
          ],
        },
        {
          text: italic(
            "“A second marriage? Oh, my dear,\nDon’t speak to me like this.\nI will never want to feel\nA second husband’s kiss!”",
          ),
        },
        {
          text: [
            bold("FIRST ACTOR"),
            " ",
            italic("[as the King]:"),
          ],
        },
        {
          text: italic(
            "“But stranger things have happened.\nWhen a much-loved husband dies,\nA second love soon fills\nA woman’s heart and eyes.\nNow I’ll sleep here by the flowers.”",
          ),
        },
        {
          text: [
            bold("SECOND ACTOR"),
            " ",
            italic("[as the Queen]:"),
          ],
        },
        {
          text: italic("“Death will never kill a love like ours.”"),
        },
        {
          text: italic(
            "[The “King” sleeps. The “Queen” leaves the stage.]",
          ),
        },
        {
          text: [
            bold("HAMLET"),
            " ",
            italic("[to Gertrude]:"),
            " How do you like the play?",
          ],
        },
        {
          text: [
            bold("GERTRUDE:"),
            " I think that the lady makes too many promises.",
          ],
        },
        {
          text: [bold("HAMLET:"), " Oh, but she’ll keep them all."],
        },
        {
          text: [bold("CLAUDIUS:"), " What is this play about?"],
        },
        {
          text: [
            bold("HAMLET:"),
            " It’s about the murder of a king in Vienna. It’s a frightening story. But honest men like us have nothing to worry about. Only people with wicked secrets in their hearts will feel afraid. ",
            italic(
              "[A third actor comes onto the stage with a small bottle in his hand.]",
            ),
            " This is Lucianus, the King’s nephew.",
          ],
        },
        {
          text: [
            bold("THIRD ACTOR"),
            " ",
            italic("[as Lucianus]:"),
          ],
        },
        {
          text: italic(
            "“The garden is empty, the bottle is full.\nNo one can see, no one can hear.”",
          ),
        },
        {
          text: italic(
            "[He goes down on his knees next to the “King”.]",
          ),
        },
        {
          text: italic(
            "“The palace, the country and Queen will be mine\nWith one drop of poison in his sleeping ear.”",
          ),
        },
        {
          text: italic(
            "[He pours the poison into the ear of the “King”.]",
          ),
        },
        {
          text: [
            bold("HAMLET"),
            " ",
            italic("[to Claudius]:"),
            " You’ll see now how he wins the love of the dead King’s wife.",
          ],
        },
        {
          text: italic(
            "[Claudius stands up angrily. His body is shaking and his face is pale.]",
          ),
        },
        {
          text: [
            bold("HAMLET"),
            " ",
            italic("[smiling]:"),
            " What? Frightened by a play?",
          ],
        },
        {
          text: [
            bold("GERTRUDE"),
            " ",
            italic("[nervously to Claudius]:"),
            " What’s the matter, my Lord?",
          ],
        },
        {
          text: [
            bold("POLONIUS"),
            " ",
            italic("[to the actors]:"),
            " Stop the play!",
          ],
        },
        {
          text: [
            bold("CLAUDIUS:"),
            " Give me some light. Away from here!",
          ],
        },
        {
          text: [
            bold("POLONIUS"),
            " ",
            italic("[shouting]:"),
            " Lights! Lights! Lights!",
          ],
        },
        {
          text: italic("[Everyone leaves except Hamlet and Horatio.]"),
        },
        {
          text: [
            bold("HAMLET"),
            " ",
            italic("[excitedly]:"),
            " Oh, good Horatio, did you see?",
          ],
        },
        {
          text: [bold("HORATIO:"), " I saw everything, my Lord."],
        },
        {
          text: [
            bold("HAMLET:"),
            " So the King doesn’t enjoy plays. What a pity! ",
            italic("[loudly]"),
            " Come, let’s have some music!",
          ],
        },
        {
          text: italic("[Rosencrantz and Guildenstern come in.]"),
        },
        {
          text: [
            bold("GUILDENSTERN:"),
            " My Lord, the King...",
          ],
        },
        {
          text: [
            bold("HAMLET"),
            " ",
            italic("[coldly polite]:"),
            " Yes, sir, what’s the matter?",
          ],
        },
        {
          text: [
            bold("GUILDENSTERN:"),
            " He’s in his room and he’s sick. The Queen’s very worried and has sent me to you.",
          ],
        },
        {
          text: [bold("HAMLET:"), " You’re very welcome."],
        },
        {
          text: [
            bold("GUILDENSTERN:"),
            " No, sir. You don’t understand. I need a sensible answer.",
          ],
        },
        {
          text: [
            bold("HAMLET:"),
            " Sir, I cannot give you a sensible answer because I’m ill in the head. But I’ll give you the best answer that I can. What does my mother want?",
          ],
        },
        {
          text: [
            bold("ROSENCRANTZ:"),
            " She wants to speak to you in her room before you go to bed.",
          ],
        },
        {
          text: [
            bold("HAMLET:"),
            " I will go. ",
            italic("[very coldly]"),
            " Do you have any more business with me?",
          ],
        },
        {
          text: [
            bold("ROSENCRANTZ:"),
            " Why are you so unfriendly to us? You lock the door on your own happiness if you can’t talk freely to your friend.",
          ],
        },
        {
          text: [bold("HAMLET:"), " Sir, I see no future."],
        },
        {
          text: [
            bold("ROSENCRANTZ:"),
            " But you will be the next king of Denmark!",
          ],
        },
        {
          text: [
            bold("HAMLET:"),
            " Yes, but while the grass grows, the hungry horse dies.",
          ],
        },
        {
          text: [
            italic(
              "[An actor comes in carrying some musical pipes.]",
            ),
            " Ah, pipes! ",
            italic("[to the actor]"),
            " Give one to me. ",
            italic(
              "[He takes a pipe and offers it to Guildenstern.]",
            ),
            " Will you play on this for me?",
          ],
        },
        {
          text: [
            bold("GUILDENSTERN:"),
            " My Lord, I cannot. I don’t know how to play.",
          ],
        },
        {
          text: [
            bold("HAMLET:"),
            " It’s as easy as lying. Cover these holes with your fingers and thumb, and send air through it from your mouth. You’ll hear the most beautiful music.",
          ],
        },
        {
          text: [
            bold("GUILDENSTERN:"),
            " But I don’t have the skill.",
          ],
        },
        {
          text: [
            bold("HAMLET"),
            " ",
            italic("[suddenly angry]:"),
            " But you have the skill to play me! Make the right moves and you’ll discover the secret music of my heart? Am I really easier to play than this pipe? You can try, but you’ll never get music from me!",
          ],
        },
        {
          text: italic("[Polonius comes in.]"),
        },
        {
          text: [
            bold("HAMLET"),
            " ",
            italic("[suddenly friendly]:"),
            " Greetings, sir!",
          ],
        },
        {
          text: [
            bold("POLONIUS:"),
            " My Lord, the Queen would like to see you immediately.",
          ],
        },
        {
          text: [
            bold("HAMLET"),
            " ",
            italic("[looking through a window at the sky]:"),
            " Do you see that cloud? It’s shaped like a fish.",
          ],
        },
        {
          text: [
            bold("POLONIUS"),
            " ",
            italic("[looking through the window]:"),
            " Yes, it is like a fish.",
          ],
        },
        {
          text: [bold("HAMLET:"), " I think it’s a sheep."],
        },
        {
          text: [
            bold("POLONIUS:"),
            " It has a back like a sheep.",
          ],
        },
        {
          text: [bold("HAMLET:"), " Or like a horse."],
        },
        {
          text: [
            bold("POLONIUS:"),
            " Yes, very like a horse.",
          ],
        },
        {
          text: [
            bold("HAMLET"),
            " ",
            italic("[turning away from the window sadly]:"),
            " I’ll go to my mother soon.",
          ],
        },
        {
          text: [
            bold("POLONIUS:"),
            " I will tell her. ",
            italic("[He leaves.]"),
          ],
        },
        {
          text: [
            bold("HAMLET"),
            " ",
            italic("[to Rosencrantz and Guildenstern]:"),
            " Leave me, friends. ",
            italic("[They leave.]"),
            " Now is the darkest time of the night. The ground opens wide and Hell sends its sickness out into the world. I’m thirsty for blood. I’m ready for the business that I have to do. Away, now, to my mother. But I must stay calm. The sharpness of knives will be in my words, not in my hands. ",
            italic("[He leaves.]"),
          ],
        },
        {
          text: bold("Scene 3 · Claudius’s room"),
        },
        {
          text: italic(
            "[In the room are a large bed, a table and a lot of other expensive furniture. Claudius, Rosencrantz and Guildenstern come in.]",
          ),
        },
        {
          text: [
            bold("CLAUDIUS:"),
            " You will go to England with a secret letter for the King. You will sail tomorrow morning, and take Hamlet with you. He is becoming more and more dangerous. My position as king is not safe while he is here.",
          ],
        },
        {
          text: [
            bold("GUILDENSTERN:"),
            " We will do it. A man must protect his king.",
          ],
        },
        {
          text: [
            bold("CLAUDIUS:"),
            " Prepare for your journey immediately. We have to end this danger quickly.",
          ],
        },
        {
          text: [
            bold("ROSENCRANTZ:"),
            " We will hurry. ",
            italic("[They leave.]"),
          ],
        },
        {
          text: italic("[Polonius comes in.]"),
        },
        {
          text: [
            bold("POLONIUS:"),
            " My Lord, he is going to his mother’s room. I will listen to them from behind a curtain. Then I will report their conversation to you before you go to bed.",
          ],
        },
        {
          text: [
            bold("CLAUDIUS:"),
            " Thank you, my dear Lord. ",
            italic("[Polonius leaves.]"),
            " Oh, my crime is wicked. It is the oldest and worst of crimes — a brother’s murder. My hand is covered with my brother’s blood. Isn’t there rain enough in the sweet sky to wash it clean? I want to speak to God, but what can I say? “Forgive me for my brother’s murder”? I can’t say that. The murder has given me my dreams, my country and my Queen. With these things, I can buy everything except God’s forgiveness. So what can I do? How can I ask for forgiveness if I’m not really sorry? Oh, my position is impossible! Help me, God! My heart’s as hard as stone and my knees refuse to touch the ground, but I must try to speak to you. If I succeed, perhaps everything will be all right. ",
            italic(
              "[He goes slowly down on his knees by his bed and puts his hands together.]",
            ),
          ],
        },
        {
          text: italic(
            "[The door opens quietly and Hamlet comes in.]",
          ),
        },
        picture(
          3,
          "claudius-praying",
          "Claudius kneels by his bed praying while Hamlet stands behind him with a sword.",
        ),
        {
          text: [
            bold("HAMLET"),
            " ",
            italic(
              "[quietly to himself, with his hand on his sword]:",
            ),
            " I can easily do it now, while he’s talking to God. ",
            italic(
              "[He moves quietly towards Claudius, then stops.]",
            ),
            " But if I kill him now, he’ll go straight to Heaven. I need to think about this. A wicked man murders my father and I, his only son, send this same man to Heaven? No, that’s not revenge. It will be better to wait. I’ll kill him when he’s drunk too much. Or when he’s angry, or in bed with my mother. I want this man to go to Hell, not Heaven. I must be patient. ",
            italic("[quietly, looking at Claudius]"),
            " Your words to God have saved you now, but you won’t live much longer. ",
            italic("[He leaves.]"),
          ],
        },
        {
          text: [
            bold("CLAUDIUS"),
            " ",
            italic("[standing up sadly]:"),
            " I speak the words, but there is no feeling in them. Empty words will never reach God’s ears.",
          ],
        },
        {
          text: bold("Scene 4 · Gertrude’s bedroom"),
        },
        {
          text: italic(
            "[In the room are a large, beautiful bed, chairs, and a table with a mirror above it. Large, thick curtains are hanging across the window. Gertrude and Polonius come in.]",
          ),
        },
        {
          text: [
            bold("POLONIUS:"),
            " Do not try to be kind to him. You have protected him for too long. Tell him that his jokes must stop. I will say no more — but please, do not be too soft with him.",
          ],
        },
        {
          text: [
            bold("HAMLET"),
            " ",
            italic("[from outside the door]:"),
            " Mother! Mother!",
          ],
        },
        {
          text: [
            bold("GERTRUDE:"),
            " There he is. I will do what you say. Now you must hide.",
          ],
        },
        {
          text: italic(
            "[Polonius hides behind one of the curtains. Gertrude sits down and Hamlet comes in.]",
          ),
        },
        {
          text: [
            bold("HAMLET:"),
            " Now, Mother, what’s the matter?",
          ],
        },
        {
          text: [
            bold("GERTRUDE:"),
            " Hamlet, your father’s very angry with you.",
          ],
        },
        {
          text: [
            bold("HAMLET:"),
            " Mother, my father’s very angry with you.",
          ],
        },
        {
          text: [bold("GERTRUDE:"), " Why are you so rude?"],
        },
        {
          text: [bold("HAMLET:"), " Why are you so wicked?"],
        },
        {
          text: [
            bold("GERTRUDE:"),
            " What’s the matter? Have you forgotten who I am?",
          ],
        },
        {
          text: [
            bold("HAMLET:"),
            " Of course not! You’re the Queen, your husband’s brother’s wife. And — poor me! — you’re my mother.",
          ],
        },
        {
          text: [
            bold("GERTRUDE"),
            " ",
            italic("[standing up angrily]:"),
            " I can’t speak to you when you’re like this.",
          ],
        },
        {
          text: [
            bold("HAMLET:"),
            " No, sit down. ",
            italic(
              "[He angrily pushes her down into her chair.]",
            ),
            " You’re not leaving until I’ve shown you the wickedness of your heart.",
          ],
        },
        {
          text: [
            bold("GERTRUDE"),
            " ",
            italic("[frightened]:"),
            " What are you going to do? Are you going to murder me? ",
            italic("[shouting]"),
            " Help!",
          ],
        },
        {
          text: [
            bold("POLONIUS"),
            " ",
            italic("[from behind the curtain]:"),
            " Murder? Help!",
          ],
        },
        {
          text: [
            bold("HAMLET"),
            " ",
            italic(
              "[taking out his sword and looking at the curtain]:",
            ),
            " Ah! The real criminal! Revenge at last!",
          ],
        },
        {
          text: italic(
            "[He pushes the sword through the curtain and kills Polonius. Polonius falls to the floor with the curtain over his face.]",
          ),
        },
        {
          text: [
            bold("GERTRUDE"),
            " ",
            italic(
              "[pulling her hands to her face and crying]:",
            ),
            " Oh, no! What have you done?",
          ],
        },
        {
          text: [bold("HAMLET:"), " I don’t know. Is it the King?"],
        },
        {
          text: [
            bold("GERTRUDE"),
            " ",
            italic("[angrily]:"),
            " Oh, what a wicked, stupid act!",
          ],
        },
        {
          text: [
            bold("HAMLET:"),
            " Yes, a wicked act. Almost as bad, dear Mother, as marrying your husband’s murderer.",
          ],
        },
        {
          text: [
            bold("GERTRUDE:"),
            " My husband’s murderer?",
          ],
        },
        {
          text: [
            bold("HAMLET:"),
            " Yes, that’s what I said. ",
            italic(
              "[He goes down on one knee and uncovers Polonius’s face.]",
            ),
            " ",
            italic("[sadly]"),
            " You silly man, what were you doing here? I thought you were the King. ",
            italic(
              "[standing up slowly, looking down at the body]",
            ),
            " But your death is your mistake. You were listening to other people’s conversations. That’s a dangerous game. ",
            italic("[turning to Gertrude]"),
            " Stop crying and sit down. Save your grief for your real crime. Listen to your heart, if it’s not already as hard as stone.",
          ],
        },
        {
          text: [
            bold("GERTRUDE:"),
            " What have I done wrong? Why are you so unkind to me?",
          ],
        },
        {
          text: [
            bold("HAMLET:"),
            " Your wicked act has made a lie of everything good. It’s made the beautiful words of a wedding promise as ugly as the bad language of a drinker. It’s taken the heart out of a marriage. It’s turned sweet religion into a meaningless list of words. Heaven’s face turns away with grief, and the Earth’s is red with sickness at your act.",
          ],
        },
        {
          text: [
            bold("GERTRUDE:"),
            " What act are you talking about?",
          ],
        },
        {
          text: [
            bold("HAMLET"),
            " ",
            italic(
              "[showing her the small picture of his father around his neck]:",
            ),
            " Look at this man, standing bravely like a god. This was your husband — a real man! ",
            italic(
              "[showing her the small picture of Claudius around her neck]",
            ),
            " Compare that man with this one. Your new husband is like a dying plant, poisoning the memory of his perfect brother with his smell. Can’t you see? What judgement has taken you from this ",
            italic("[pointing to the picture of his father]"),
            " to this ",
            italic("[pointing to the picture of Claudius]"),
            "? What has robbed you of your senses? Oh, crime, where is your punishment? If judgement is as weak as this in a sensible woman’s heart, what hope is there of goodness in the world?",
          ],
        },
        {
          text: [
            bold("GERTRUDE"),
            " ",
            italic("[crying]:"),
            " Oh, Hamlet, that’s enough. You’ve turned my eyes into my own heart. Nothing can wash away the darkness that I see.",
          ],
        },
        {
          text: [
            bold("HAMLET:"),
            " But still you sleep in a dirty bed. You make love in sheets that smell of pigs.",
          ],
        },
        {
          text: [
            bold("GERTRUDE"),
            " ",
            italic("[holding his arm]:"),
            " Stop it, sweet Hamlet! These words are like knives in my ears.",
          ],
        },
        {
          text: [
            bold("HAMLET"),
            " ",
            italic("[pushing her away]:"),
            " A murderer and a thief. A man who stole the circle of gold from my father’s head.",
          ],
        },
        {
          text: [
            bold("GERTRUDE"),
            " ",
            italic("[crying]:"),
            " Stop!",
          ],
        },
        {
          text: [
            bold("HAMLET:"),
            " A king with blood-covered clothes... ",
            italic(
              "[The ghost of Hamlet’s father comes in and sits down in an empty chair.]",
            ),
            " ",
            italic("[looking at the Ghost]"),
            " Save me and protect me, you heavenly guards!",
          ],
        },
        {
          text: [
            bold("GERTRUDE"),
            " ",
            italic(
              "[to herself, unable to see the Ghost]:",
            ),
            " Oh, no. He’s really mad.",
          ],
        },
        {
          text: [
            bold("HAMLET"),
            " ",
            italic("[to the Ghost]:"),
            " Do not be angry with your son. He still remembers his promise to you.",
          ],
        },
        {
          text: [
            bold("GHOST:"),
            " Do not forget: be kind to your mother. She does not understand what is happening. Speak softly to her.",
          ],
        },
        {
          text: [
            bold("HAMLET"),
            " ",
            italic("[softly to Gertrude]:"),
            " How are you feeling, my Lady?",
          ],
        },
        {
          text: [
            bold("GERTRUDE"),
            " ",
            italic("[worried]:"),
            " How are you feeling? Your eyes are wild and your hair’s standing up on end. Oh, sweet son, be less angry and more patient. Tell me, what can you see?",
          ],
        },
        {
          text: [
            bold("HAMLET"),
            " ",
            italic("[pointing at the Ghost]:"),
            " Do you see nothing there?",
          ],
        },
        {
          text: [bold("GERTRUDE:"), " Nothing at all."],
        },
        {
          text: [
            bold("HAMLET:"),
            " Do you hear nothing either?",
          ],
        },
        {
          text: [bold("GERTRUDE:"), " No, nothing."],
        },
        {
          text: italic(
            "[The Ghost stands up and starts to leave.]",
          ),
        },
        {
          text: [
            bold("HAMLET:"),
            " Look, it’s leaving. My father, in his everyday clothes.",
          ],
        },
        {
          text: italic("[The Ghost leaves.]"),
        },
        {
          text: [
            bold("GERTRUDE:"),
            " You’re imagining it. Dreams seem real when your mind is sick.",
          ],
        },
        {
          text: [
            bold("HAMLET:"),
            " Sick? My mind and body are as healthy as yours. ",
            italic("[holding his mother’s hand]"),
            " I’m not mad. If you believe that, you’re lying to yourself. Don’t turn your eyes away from the darkness inside you, or it will eat your heart. If you say sorry for your past mistakes, goodness will return to all our lives.",
          ],
        },
        {
          text: [
            bold("GERTRUDE:"),
            " Oh, Hamlet, you’ve cut my heart in two.",
          ],
        },
        {
          text: [
            bold("HAMLET:"),
            " Throw away the bad half, and live with the good, clean half. Don’t go to my uncle’s bed. He’ll soon accept that he must spend his nights without you. I’ll kiss you as your son when you’ve asked God for forgiveness. ",
            italic("[looking at Polonius’s body]"),
            " And I’ll ask God’s forgiveness for this. This accident is Heaven’s way of punishing me. I’ll take him away and think of an excuse for his death. ",
            italic("[looking at Gertrude]"),
            " You know I have to go to England?",
          ],
        },
        {
          text: [bold("GERTRUDE:"), " It’s decided?"],
        },
        {
          text: [
            bold("HAMLET:"),
            " Rosencrantz and Guildenstern are going with me, and they have an unopened letter with the King’s secret orders. They’re working with the King against me, but I’ll discover their secret. Then I’ll destroy them all together. ",
            italic("[looking down at Polonius’s body]"),
            " Now, I’ll take this body into the next room. In life, this silly man spoke so many empty words. In death, he looks so quiet and serious. ",
            italic("[taking Polonius by the legs]"),
            " Come, sir, our conversations are finished. Goodnight, Mother.",
          ],
        },
        {
          text: italic(
            "[Hamlet pulls Polonius away. Gertrude follows him out of the room.]",
          ),
        },
      ],
      // ANSWER
      questions: [
        {
          question:
            "How does Claudius react when the actor pours poison into the sleeping king’s ear?",
          options: [
            {
              option:
                "Claudius stands up in anger, shaking and pale, and orders everyone to give him light as he leaves.",
              isCorrect: true,
            },
            {
              option:
                "Claudius laughs at the play and applauds the actors’ performance.",
            },
            {
              option:
                "Claudius falls asleep and does not notice the murder scene.",
            },
          ],
        },
        {
          question:
            "Why does Hamlet stop himself from killing Claudius while the King is praying?",
          options: [
            {
              option:
                "Hamlet does not want Claudius’s soul to go straight to Heaven after praying.",
              isCorrect: true,
            },
            {
              option:
                "Hamlet realizes that he left his sword behind in the great hall.",
            },
            {
              option:
                "Hamlet decides that he wants to forgive his uncle completely.",
            },
          ],
        },
        {
          question:
            "Who does Hamlet accidentally kill behind the curtain in Gertrude’s bedroom?",
          options: [
            {
              option:
                "Hamlet kills Polonius, believing the man hiding behind the curtain was the King.",
              isCorrect: true,
            },
            {
              option:
                "Hamlet kills a soldier who was sent to guard Queen Gertrude.",
            },
            {
              option:
                "Hamlet kills Guildenstern, who was carrying secret orders.",
            },
          ],
        },
      ],
    },
    {
      id: "act-4",
      title: "Act 4 · Wicked Plans",
      // LISTEN
      prose: [
        picture(
          4,
          "opening",
          "King Claudius and Queen Gertrude discuss Hamlet’s sudden madness and Polonius’s death.",
        ),
        {
          text: bold("Scene 1 · Claudius’s room"),
        },
        {
          text: italic("[Claudius and Gertrude come in.]"),
        },
        {
          text: [
            bold("CLAUDIUS:"),
            " You look unhappy. How’s your son?",
          ],
        },
        {
          text: [
            bold("GERTRUDE:"),
            " As mad as a storm at sea. While he was shouting at me, he heard a noise from behind the curtain. Without thinking, he took out his sword. Then he killed good Polonius.",
          ],
        },
        {
          text: [
            bold("CLAUDIUS"),
            " ",
            italic("[angrily]:"),
            " A terrible crime! But of course, he thought that he was killing me. I have been too kind to him. Because I tried to hide his madness, a good man has lost his life. Where is Hamlet now?",
          ],
        },
        {
          text: [
            bold("GERTRUDE:"),
            " He is taking away the body. But even in his madness, there is still some good in him. He is very sorry about Polonius’s death.",
          ],
        },
        {
          text: [
            bold("CLAUDIUS:"),
            " I shall send him away before the sun comes up. ",
            italic("[calling]"),
            " Guildenstern! ",
            italic(
              "[Rosencrantz and Guildenstern come in.]",
            ),
            " Good friends, Hamlet has killed Polonius and is trying to hide the body. Find him immediately, and take the body into the church. ",
            italic(
              "[Rosencrantz and Guildenstern hurry away.]",
            ),
            " Come, Gertrude, we shall call our wisest friends and tell them the terrible news. But we must be careful how we tell them. We don’t want any punishment to fall on us. Come quickly!",
          ],
        },
        {
          text: italic("[Claudius and Gertrude leave.]"),
        },
        {
          text: bold("Scene 2 · The castle stairs"),
        },
        {
          text: italic(
            "[Hamlet comes down the stairs. Rosencrantz and Guildenstern meet him at the bottom.]",
          ),
        },
        {
          text: [
            bold("ROSENCRANTZ:"),
            " What have you done with the body, my Lord?",
          ],
        },
        {
          text: [
            bold("HAMLET"),
            " ",
            italic("[coldly]:"),
            " How does a king’s son reply when he’s questioned by a dog?",
          ],
        },
        {
          text: [
            bold("ROSENCRANTZ:"),
            " Are you calling me a dog, my Lord?",
          ],
        },
        {
          text: [
            bold("HAMLET:"),
            " Yes, because you accept the King’s smiles and gifts, and follow all his orders.",
          ],
        },
        {
          text: [
            bold("ROSENCRANTZ:"),
            " I don’t understand you, my Lord.",
          ],
        },
        {
          text: [
            bold("HAMLET:"),
            " Good. Clever words mean nothing to a stupid ear.",
          ],
        },
        {
          text: [
            bold("ROSENCRANTZ:"),
            " My Lord, you must tell us where the body is.",
          ],
        },
        {
          text: [
            bold("HAMLET:"),
            " You’ll have to catch me first!",
          ],
        },
        {
          text: italic(
            "[Hamlet runs away. Rosencrantz and Guildenstern hurry after him.]",
          ),
        },
        {
          text: bold("Scene 3 · Claudius’s room"),
        },
        {
          text: italic(
            "[Claudius is in the room with two or three servants. Rosencrantz and Guildenstern come in.]",
          ),
        },
        {
          text: [bold("CLAUDIUS:"), " What news?"],
        },
        {
          text: [
            bold("ROSENCRANTZ:"),
            " He will not tell us where the body is.",
          ],
        },
        {
          text: [bold("CLAUDIUS:"), " But where is he?"],
        },
        {
          text: [
            bold("ROSENCRANTZ:"),
            " He is waiting outside, my Lord, under guard.",
          ],
        },
        {
          text: [
            bold("CLAUDIUS"),
            " ",
            italic("[shouting]:"),
            " Bring him in! ",
            italic("[Soldiers bring Hamlet in.]"),
            " Now, Hamlet, where’s Polonius?",
          ],
        },
        {
          text: [bold("HAMLET:"), " At supper."],
        },
        {
          text: [
            bold("CLAUDIUS"),
            " ",
            italic("[angrily]:"),
            " At supper? Where?",
          ],
        },
        {
          text: [
            bold("HAMLET:"),
            " He isn’t eating. Worms are eating him. Worms have the best food in the world. The fat king with his country and the thin man with no job are just different dishes in the same meal. We all feed worms in the end.",
          ],
        },
        {
          text: [
            bold("CLAUDIUS"),
            " ",
            italic("[angrily]:"),
            " Where is Polonius?",
          ],
        },
        {
          text: [
            bold("HAMLET"),
            " ",
            italic("[smiling coldly]:"),
            " In Heaven. Send a messenger to find him. If he isn’t there, you can look for him in Hell. Or, if you wait for a month, you’ll smell him somewhere near the stairs.",
          ],
        },
        {
          text: [
            bold("CLAUDIUS"),
            " ",
            italic("[to the soldiers]:"),
            " Look for him there. ",
            italic("[The soldiers leave.]"),
            " Hamlet, I must send you away immediately. The ship is ready. Your friends are waiting to take you to England.",
          ],
        },
        {
          text: [
            bold("HAMLET:"),
            " To England? Good. ",
            italic("[turning away and laughing wildly]"),
            " Away to England! ",
            italic("[to Claudius]"),
            " Goodbye, dear Mother.",
          ],
        },
        {
          text: [
            bold("CLAUDIUS"),
            " ",
            italic("[coldly]:"),
            " Your loving father, Hamlet.",
          ],
        },
        {
          text: [
            bold("HAMLET:"),
            " Father and mother are man and wife. They are one — they are the same. And so, Mother, goodbye! ",
            italic("[He leaves.]"),
          ],
        },
        {
          text: [
            bold("CLAUDIUS"),
            " ",
            italic(
              "[nervously to Rosencrantz and Guildenstern]:",
            ),
            " Follow him on foot. I want him away tonight. Hurry! ",
            italic(
              "[Rosencrantz and Guildenstern leave.]",
            ),
            " ",
            italic("[to himself]"),
            " Soon I want to hear news of Hamlet’s death. Until then I cannot be happy. ",
            italic("[He leaves.]"),
          ],
        },
        {
          text: bold(
            "Scene 4 · The same large room as in act 2 scene 2",
          ),
        },
        {
          text: italic(
            "[Gertrude is with Horatio. Ophelia comes in. Her eyes are wild and she is smiling like a madwoman.]",
          ),
        },
        {
          text: [
            bold("GERTRUDE:"),
            " What’s the matter, Ophelia?",
          ],
        },
        {
          text: [
            bold("OPHELIA"),
            " ",
            italic("[singing]:"),
          ],
        },
        {
          text: italic(
            "“He is dead and gone, Lady,\nHe is dead and gone.\nAt his head a piece of grass,\nAt his feet, a stone.”",
          ),
        },
        {
          text: [
            bold("GERTRUDE"),
            " ",
            italic("[softly]:"),
            " Oh, Ophelia...",
          ],
        },
        {
          text: [
            bold("OPHELIA"),
            " ",
            italic("[singing]:"),
            " His face as white as mountain snow —",
          ],
        },
        {
          text: italic(
            "[Claudius comes in through the small door.]",
          ),
        },
        {
          text: [
            bold("GERTRUDE"),
            " ",
            italic("[quietly to Claudius]:"),
            " Listen to this, my Lord.",
          ],
        },
        {
          text: [
            bold("OPHELIA"),
            " ",
            italic("[singing]:"),
          ],
        },
        {
          text: italic(
            "“His body cold as ice.\nThere are no flowers on his grave\nOr tears in people’s eyes.”",
          ),
        },
        {
          text: [
            bold("CLAUDIUS"),
            " ",
            italic("[smiling sweetly]:"),
            " How are you, my pretty Lady?",
          ],
        },
        {
          text: [
            bold("OPHELIA:"),
            " We know what we are. Not what we can become.",
          ],
        },
        {
          text: [
            bold("CLAUDIUS"),
            " ",
            italic("[to Gertrude]:"),
            " She’s talking about her father.",
          ],
        },
        {
          text: [
            bold("OPHELIA"),
            " ",
            italic("[singing]:"),
          ],
        },
        {
          text: italic(
            "“Tomorrow is the day of love.\nThe sky is shining blue.\nI’m standing at my window,\nDreaming, Love, of you.”",
          ),
        },
        {
          text: [
            bold("CLAUDIUS"),
            " ",
            italic("[very surprised and worried]:"),
            " Pretty Ophelia!",
          ],
        },
        {
          text: [
            bold("OPHELIA"),
            " ",
            italic("[laughing, dancing and singing wildly]:"),
          ],
        },
        {
          text: italic(
            "“‘Why will you not marry me?’\nthe pretty young girl said.\n‘There’s no need,’ the boy replied.\n‘You’re already in my bed!’”",
          ),
        },
        {
          text: [
            bold("CLAUDIUS"),
            " ",
            italic("[to Gertrude]:"),
            " How long has she been like this?",
          ],
        },
        {
          text: [
            bold("OPHELIA"),
            " ",
            italic("[laughing and dancing wildly]:"),
            " I can’t stop crying when I think of him in the cold ground. My brother will hear of this. So thank you for your kind words. Bring me my horse! Good night, Ladies, goodnight. ",
            italic("[She dances out of the room.]"),
          ],
        },
        {
          text: [
            bold("CLAUDIUS"),
            " ",
            italic("[to Horatio]:"),
            " Follow her and watch her carefully. ",
            italic("[Horatio leaves.]"),
            " This is the poison of deep grief. It all comes from her father’s death. Oh, Gertrude, one sadness quickly follows another. First her father is killed, then your son is gone. People are talking because we put Polonius into his grave so quickly and secretly. Now poor Ophelia has lost her mind and her brother has returned from France. This is worse than a thousand deaths.",
          ],
        },
        {
          text: italic(
            "[There is a loud noise of shouting and fighting outside.]",
          ),
        },
        {
          text: [
            bold("CLAUDIUS"),
            " ",
            italic("[nervously]:"),
            " Where are my guards? They must stand by the door! ",
            italic("[A messenger arrives.]"),
            " What’s the matter?",
          ],
        },
        {
          text: [
            bold("MESSENGER:"),
            " Save yourself, my Lord. An angry crowd has broken through the castle gates and is coming this way. Laertes is with them, and they want him to be king!",
          ],
        },
        {
          text: italic(
            "[There is a louder noise of fighting and shouting. The main doors open suddenly and Laertes runs in with his followers.]",
          ),
        },
        {
          text: [
            bold("LAERTES"),
            " ",
            italic("[angrily, sword in hand]:"),
            " Where’s the King? ",
            italic(
              "[Noticing the King and Queen alone, he turns to his followers.]",
            ),
            " Wait outside, all of you. And guard the door. ",
            italic(
              "[His followers leave. Laertes walks towards the King and points his sword at his neck.]",
            ),
            " Give me my father!",
          ],
        },
        {
          text: [
            bold("CLAUDIUS"),
            " ",
            italic("[proud but nervous]:"),
            " Stay calm, good Laertes. Tell me, what is the reason for all this? Why are you so angry?",
          ],
        },
        {
          text: [bold("LAERTES:"), " Where is my father?"],
        },
        {
          text: [bold("CLAUDIUS:"), " Dead."],
        },
        {
          text: [
            bold("LAERTES:"),
            " How did it happen? Don’t play games with me. You’re the King, but I’m not afraid of you. It doesn’t matter what happens to me in this world or the next. But I will have revenge for my father!",
          ],
        },
        {
          text: [
            bold("CLAUDIUS:"),
            " Good Laertes, in your revenge for your father’s death, will you attack both his friends and enemies?",
          ],
        },
        {
          text: [bold("LAERTES:"), " Only his enemies."],
        },
        {
          text: [
            bold("CLAUDIUS"),
            " ",
            italic(
              "[smiling and pushing the sword away from his neck]:",
            ),
            " Now you speak like a good son and an honest man. My heart is filled with grief at your father’s death. I did not kill him.",
          ],
        },
        {
          text: italic(
            "[The small door opens and Ophelia comes in. Her clothes are dirty, her hair is untidy. She walks slowly around the room, not looking at anyone. She is talking quietly to herself.]",
          ),
        },
        picture(
          4,
          "ophelias-madness",
          "Ophelia sings wildly holding flowers while Laertes watches in grief and anger.",
        ),
        {
          text: [
            bold("LAERTES"),
            " ",
            italic("[realising that his sister is mad]:"),
            " Someone’s going to pay for this! ",
            italic("[going to Ophelia and speaking softly]"),
            " Kind sister, sweet Ophelia! Is it possible for a young girl’s mind to die as easily as an old man’s body?",
          ],
        },
        {
          text: [
            bold("OPHELIA"),
            " ",
            italic("[singing]:"),
          ],
        },
        {
          text: italic(
            "“There were no flowers on his grave,\nBut tears fell down like rain.”",
          ),
        },
        {
          text: [
            italic(
              "[smiling like a child, holding out her hand to Laertes]",
            ),
            " Here’s a flower for memory, and here’s a flower for thought. A flower of sadness for you, and another one for me. I wanted to give you a flower of love. But it died when my father died.",
          ],
        },
        {
          text: [
            bold("LAERTES:"),
            " Her meaningless words shine like stars in the darkness of Hell.",
          ],
        },
        {
          text: [
            bold("OPHELIA"),
            " ",
            italic("[dancing away and singing]:"),
          ],
        },
        {
          text: italic(
            "“Will he not come back again?\nNo, no, he will never come again.”",
          ),
        },
        {
          text: italic("[She leaves.]"),
        },
        {
          text: [
            bold("LAERTES"),
            " ",
            italic("[shouting to Claudius]:"),
            " Did you see that? Oh, God!",
          ],
        },
        {
          text: [
            bold("CLAUDIUS"),
            " ",
            italic("[calmly]:"),
            " Laertes, I understand your grief, but I am not your father’s murderer. If you can prove me wrong, I will give you everything, even my life.",
          ],
        },
        {
          text: [
            bold("LAERTES:"),
            " If you are not his murderer, who is? Why was his death so secret? Why are there no flowers on his grave? I will not rest until I have found the answer to these questions.",
          ],
        },
        {
          text: [
            bold("CLAUDIUS:"),
            " And I will help you to find them. Then you will have my permission to bring your sword down on his murderer’s head. Please, come with me.",
          ],
        },
        {
          text: italic("[They leave.]"),
        },
        {
          text: bold("Scene 5 · Inside the castle gates"),
        },
        {
          text: italic(
            "[It is a cold, grey afternoon. Horatio is dressed warmly, walking in the snow. A sailor comes in.]",
          ),
        },
        {
          text: [
            bold("SAILOR:"),
            " I have a letter for you, sir. It is from a man who was sailing to England. If your name is Horatio, it is for you.",
          ],
        },
        {
          text: [
            bold("HORATIO"),
            " ",
            italic("[taking the letter and reading]:"),
            " Horatio, robbers attacked us at sea two days out of Denmark. During the fight, I climbed onto the robbers’ ship and became their prisoner. They freed me in return for my promise of help. This man has letters for the King. After he has given them to him, he will bring you to me. Hurry! I have news for you that you will not believe. Hamlet. ",
            italic("[to the sailor]"),
            " Take your letters to the King. Then take me immediately to the man who gave them to you.",
          ],
        },
        {
          text: italic("[They leave.]"),
        },
        {
          text: bold("Scene 6 · Claudius’s room"),
        },
        {
          text: italic(
            "[Claudius and Laertes are sitting at the table.]",
          ),
        },
        {
          text: [
            bold("CLAUDIUS:"),
            " You have listened intelligently to the facts. Now you must think of me as your friend. Your father’s murderer really wanted to kill me.",
          ],
        },
        {
          text: [
            bold("LAERTES:"),
            " But why haven’t you punished him?",
          ],
        },
        {
          text: [
            bold("CLAUDIUS:"),
            " For two reasons. First, the Queen, his mother, loves him very much. She is important to me, and I do not want to hurt her. Second, he is very popular with the ordinary people in this country. He can do nothing wrong in their eyes, so I cannot openly punish him.",
          ],
        },
        {
          text: [
            bold("LAERTES:"),
            " Death has taken my dear, good father, and madness has taken my perfect sister. But my revenge will come.",
          ],
        },
        {
          text: [
            bold("CLAUDIUS:"),
            " Do not worry about that. I have made plans, and you will soon hear more. I loved your father as I love myself. ",
            italic("[A messenger arrives with letters.]"),
            " But what news is this?",
          ],
        },
        {
          text: [
            bold("MESSENGER:"),
            " Letters, my Lord, from Hamlet. These are for you, and this one is for the Queen.",
          ],
        },
        {
          text: [
            bold("CLAUDIUS"),
            " ",
            italic("[angry and surprised]:"),
            " From Hamlet? Who brought them?",
          ],
        },
        {
          text: [
            bold("MESSENGER:"),
            " A sailor, my Lord, but I did not see him.",
          ],
        },
        {
          text: [
            bold("CLAUDIUS"),
            " ",
            italic("[taking the letters]:"),
            " Laertes, you can hear them. ",
            italic("[to the messenger]"),
            " Leave us. ",
            italic(
              "[The messenger leaves. Claudius reads the first letter.]",
            ),
            " I am coming back to Denmark. Very soon, I shall request permission to speak to you. Then I shall explain the reasons for my sudden and even stranger return. Hamlet. ",
            italic("[looking nervously at Laertes]"),
            " What does this mean?",
          ],
        },
        {
          text: [
            bold("LAERTES:"),
            " I do not know. But I am glad he has returned. I want to call him “murderer” to his face.",
          ],
        },
        {
          text: [
            bold("CLAUDIUS:"),
            " I have an idea that will give you your revenge. We can punish him in a way that will look like an accident. Even his mother will not know what we have planned.",
          ],
        },
        {
          text: [
            bold("LAERTES"),
            " ",
            italic("[interested]:"),
            " I want to be the one who punishes him.",
          ],
        },
        {
          text: [
            bold("CLAUDIUS:"),
            " Perfect! While you were away in France, reports reached this country of your wonderful sword-fighting skills. When Hamlet heard these reports, he felt angry. He hoped for your sudden return. He wanted to test his skill with a sword against yours. Now Hamlet is going to return. What would you most like to do to him?",
          ],
        },
        {
          text: [
            bold("LAERTES"),
            " ",
            italic("[angrily]:"),
            " Cut his neck open in the church!",
          ],
        },
        {
          text: [
            bold("CLAUDIUS:"),
            " No place, not even a church, can protect a murderer from his punishment. But, good Laertes, listen to me. Stay away from Hamlet when he first arrives. I will send people to talk to him about your skill with the sword. He will become excited and want to fight you. Before the fight, you can secretly take the protector off your sword. Then you can take revenge on him for the death of your father.",
          ],
        },
        {
          text: [
            bold("LAERTES:"),
            " I will do it. And I have some poison that I can put on the end of my sword. I only have to touch him with it and he will die.",
          ],
        },
        {
          text: [
            bold("CLAUDIUS:"),
            " If our plan fails, I have another idea. He will become hot and thirsty during a long, hard fight. I will put some poison in a drink and offer it to him. ",
            italic("[The door opens.]"),
            " Quiet! What is that noise. ",
            italic(
              "[Gertrude comes in, looking pale. Claudius stands up.]",
            ),
            " What is it, my sweet Queen?",
          ],
        },
        {
          text: [
            bold("GERTRUDE:"),
            " Oh, there’s too much sadness. Your sister is dead, Laertes.",
          ],
        },
        {
          text: [
            bold("LAERTES"),
            " ",
            italic("[standing up and shaking]:"),
            " Dead? Where?",
          ],
        },
        {
          text: [
            bold("GERTRUDE:"),
            " She was sitting in a tree by a stream, making circles of dead flowers for her hair. Suddenly, she fell. She lay on her back in the icy water, singing to herself. Then, slowly, the weight of the water in her clothes pulled her down — and she died.",
          ],
        },
        {
          text: [
            bold("LAERTES"),
            " ",
            italic("[quietly to Claudius]:"),
            " Goodbye, my Lord. I have words of fire to speak. But first I have a thousand tears to cry. ",
            italic("[He leaves.]"),
          ],
        },
        {
          text: [
            bold("CLAUDIUS:"),
            " Let’s follow him, Gertrude. I calmed him, but this will make him angry again. I don’t want him to do anything silly.",
          ],
        },
        {
          text: italic("[They leave.]"),
        },
      ],
      // ANSWER
      questions: [
        {
          question:
            "Why doesn’t Claudius punish Hamlet openly for Polonius’s murder?",
          options: [
            {
              option:
                "Because Queen Gertrude loves Hamlet dearly, and the ordinary people of Denmark adore him.",
              isCorrect: true,
            },
            {
              option:
                "Because Claudius is afraid of starting an immediate war with France.",
            },
            {
              option:
                "Because Polonius left a written letter asking the King to forgive Hamlet.",
            },
          ],
        },
        {
          question:
            "What tragic fate befalls Ophelia after her father’s secret burial?",
          options: [
            {
              option:
                "She loses her mind with grief and drowns in an icy stream while gathering flowers.",
              isCorrect: true,
            },
            {
              option:
                "She escapes to England on the ship with Rosencrantz and Guildenstern.",
            },
            {
              option:
                "She takes poison inside the castle church before Laertes returns.",
            },
          ],
        },
        {
          question:
            "What secret scheme do Claudius and Laertes devise against Hamlet?",
          options: [
            {
              option:
                "They arrange a friendly swordfight where Laertes uses an unprotected, poisoned blade, backed by a poisoned cup of wine.",
              isCorrect: true,
            },
            {
              option:
                "They arrange for English soldiers to ambush Hamlet on his return voyage.",
            },
            {
              option:
                "They hire pirate robbers to capture Hamlet and lock him in the castle dungeon.",
            },
          ],
        },
      ],
    },
    {
      id: "act-5",
      title: "Act 5 · Final Acts of Revenge",
      // LISTEN
      prose: [
        picture(
          5,
          "opening",
          "Hamlet and Horatio in the graveyard with the gravedigger holding Yorick’s skull.",
        ),
        {
          text: bold(
            "Scene 1 · A snowy field of graves at night, with trees all around",
          ),
        },
        {
          text: italic(
            "[A man is singing and working in a grave. Hamlet and Horatio watch the man quietly from the trees for a minute. Then Hamlet walks towards the man.]",
          ),
        },
        {
          text: [
            bold("HAMLET:"),
            " How long have you worked here?",
          ],
        },
        {
          text: [
            bold("WORKMAN:"),
            " For thirty years. I started on the same day that young Hamlet was born. The mad prince — the one they sent to England.",
          ],
        },
        {
          text: [
            bold("HAMLET"),
            " ",
            italic("[interested]:"),
            " And why was he sent to England?",
          ],
        },
        {
          text: [
            bold("WORKMAN:"),
            " Because they’re all as mad as he is over there.",
          ],
        },
        {
          text: [
            bold("HAMLET"),
            " ",
            italic(
              "[going down on one knee next to the grave]:",
            ),
            " How long will a man lie in the earth before the worms eat him?",
          ],
        },
        {
          text: [
            bold("WORKMAN:"),
            " Some people last longer than others. ",
            italic("[He gives Hamlet a skull.]"),
            " This one, for example, has been here for twenty-three years.",
          ],
        },
        {
          text: [bold("HAMLET:"), " Whose was it?"],
        },
        {
          text: [
            bold("WORKMAN:"),
            " It belonged to Yorick, the King’s joker.",
          ],
        },
        {
          text: [
            bold("HAMLET"),
            " ",
            italic("[quietly]:"),
            " Can I see it? ",
            italic(
              "[He takes the skull and looks into its empty eyes.]",
            ),
            " Poor Yorick. I knew him — a very funny man. He carried me on his back a thousand times. Now where is the face that I kissed so often? Where are the jokes that everybody laughed at? Show yourself to my Lady, the Queen, now. It doesn’t matter how brightly she colours her face. In the end, she will look the same as you. ",
            italic("[There are noises, coming closer. Hamlet looks up.]"),
            " But quiet. Someone’s coming. ",
            italic(
              "[Claudius, Gertrude, Laertes, a churchman and some lords arrive with the body of Ophelia. Hamlet returns the skull to the ground, stands up and moves quickly back to the trees.]",
            ),
            " ",
            italic("[quietly to Horatio]"),
            " Here come the King and Queen. Who are they carrying so quietly to the grave? Let’s hide in the shadows and watch.",
          ],
        },
        {
          text: [
            bold("LAERTES:"),
            " Put her in the earth, so flowers can grow from her beautiful young body.",
          ],
        },
        {
          text: [
            bold("HAMLET"),
            " ",
            italic("[quietly to Horatio]:"),
            " What! The fair Ophelia?",
          ],
        },
        {
          text: italic(
            "[Ophelia’s body is lowered carefully into her grave.]",
          ),
        },
        {
          text: [
            bold("GERTRUDE:"),
            " Sweet Lady, goodbye. ",
            italic("[She drops flowers into the grave.]"),
            " I wanted to put flowers on your wedding bed, not your grave.",
          ],
        },
        {
          text: [
            bold("LAERTES"),
            " ",
            italic("[wild with grief]:"),
            " Death to the man whose wicked act took away your mind! Hold back the earth until I have kissed her one last time. ",
            italic(
              "[He jumps into the grave and kisses Ophelia.]",
            ),
            " Now build a mountain of earth above her that will touch the sky.",
          ],
        },
        {
          text: [
            bold("HAMLET"),
            " ",
            italic("[walking out of the trees]:"),
            " Who is this whose grief brings pity even to the eyes of Heaven?",
          ],
        },
        {
          text: [
            bold("LAERTES"),
            " ",
            italic(
              "[climbing out of the grave and running at Hamlet]:",
            ),
            " I’ll send you to Hell! ",
            italic(
              "[He puts his hands around Hamlet’s neck.]",
            ),
          ],
        },
        {
          text: [
            bold("HAMLET"),
            " ",
            italic("[angrily defending himself]:"),
            " Take your hands off me!",
          ],
        },
        {
          text: [
            bold("CLAUDIUS"),
            " ",
            italic("[pulling Laertes away]:"),
            " Stop!",
          ],
        },
        {
          text: [
            bold("GERTRUDE"),
            " ",
            italic("[pulling Hamlet away]:"),
            " Hamlet! Hamlet!",
          ],
        },
        {
          text: [
            bold("HORATIO"),
            " ",
            italic("[holding Hamlet’s arm]:"),
            " My Lord, calm down.",
          ],
        },
        {
          text: [
            bold("HAMLET"),
            " ",
            italic("[shouting angrily]:"),
            " I loved Ophelia too! Forty thousand brothers could not love her as much as I did!",
          ],
        },
        {
          text: [
            bold("CLAUDIUS"),
            " ",
            italic("[holding Laertes by the arm]:"),
            " He is crazy, Laertes.",
          ],
        },
        {
          text: [
            bold("GERTRUDE"),
            " ",
            italic("[to Laertes]:"),
            " For the love of God, do not fight him. This is madness, but it will soon pass.",
          ],
        },
        {
          text: [
            bold("HAMLET"),
            " ",
            italic("[to Laertes]:"),
            " You are unfair to me, sir. If you act like a dog, I can act like one, too!",
          ],
        },
        {
          text: [
            bold("CLAUDIUS"),
            " ",
            italic("[to Horatio]:"),
            " Please, Horatio, take him away. ",
            italic(
              "[Hamlet and Horatio leave. Claudius turns and speaks quietly to Laertes.]",
            ),
            " Remember our conversation last night. Be patient. ",
            italic("[to everyone]"),
            " Do not worry. We shall all soon be safe from danger.",
          ],
        },
        {
          text: italic("[They leave.]"),
        },
        {
          text: bold(
            "Scene 2 · The same large room as in act 1 scene 1",
          ),
        },
        {
          text: italic("[Hamlet and Horatio come in.]"),
        },
        {
          text: [
            bold("HAMLET:"),
            " One night on the ship, I went to Rosencrantz and Guildenstern’s room. ",
            italic("[holding up a letter]"),
            " I found this letter from the King and brought it back to my room. In it, he gave orders for my death!",
          ],
        },
        {
          text: [
            bold("HORATIO"),
            " ",
            italic("[unable to believe it]:"),
            " Is it possible?",
          ],
        },
        {
          text: [
            bold("HAMLET"),
            " ",
            italic("[giving him the letter]:"),
            " You can read it. But before you do, hear the rest of my story. With enemies all around me, I had to act fast. I wrote another letter in the King’s handwriting and returned it to Rosencrantz and Guildenstern’s room. In it, I asked the King of England to put the messengers to sudden death. The next day, we were attacked by robbers. You know how the story ends.",
          ],
        },
        {
          text: [
            bold("HORATIO:"),
            " So Rosencrantz and Guildenstern went to their death?",
          ],
        },
        {
          text: [
            bold("HAMLET:"),
            " I don’t feel bad about it. They were destroyed by their own dishonesty.",
          ],
        },
        {
          text: [
            bold("HORATIO"),
            " ",
            italic("[angrily]:"),
            " What kind of king is your uncle?",
          ],
        },
        {
          text: [
            bold("HAMLET:"),
            " He killed my father and sleeps with my mother. He’s destroyed my happiness and has tried to take my life. Now he has to pay for his crimes.",
          ],
        },
        {
          text: [
            bold("HORATIO:"),
            " There isn’t much time. He’ll soon hear the news from England.",
          ],
        },
        {
          text: [
            bold("HAMLET:"),
            " I don’t need much time. A man’s life is no more than one touch with a sword. But I’m very sorry about Laertes. His grief is similar to mine. I’ll try to be friends with him again.",
          ],
        },
        {
          text: italic(
            "[Osric comes in and takes off his hat.]",
          ),
        },
        {
          text: [
            bold("OSRIC"),
            " ",
            italic("[to Hamlet]:"),
            " My Lord, I have a message for you from the King. Laertes has just arrived at court. He is a perfect man. Everybody likes him, and he is excellent with the sword.",
          ],
        },
        {
          text: [
            bold("HAMLET:"),
            " You describe him very well. But what’s the reason for your wonderful description of him?",
          ],
        },
        {
          text: [
            bold("OSRIC:"),
            " The King invites you to a friendly swordfight with Laertes. Will you accept the invitation?",
          ],
        },
        {
          text: [bold("HAMLET:"), " And if I say no?"],
        },
        {
          text: [
            bold("OSRIC"),
            " ",
            italic("[surprised]:"),
            " My Lord, what will people think if you refuse?",
          ],
        },
        {
          text: [
            bold("HAMLET"),
            " ",
            italic("[smiling]:"),
            " This is a good time of day for exercise. Tell the King that I’m ready.",
          ],
        },
        {
          text: [
            bold("OSRIC:"),
            " I am your servant, my Lord. ",
            italic("[He leaves.]"),
          ],
        },
        {
          text: [
            bold("HORATIO"),
            " ",
            italic("[worried]:"),
            " You’ll lose this fight, my Lord.",
          ],
        },
        {
          text: [
            bold("HAMLET:"),
            " I don’t think so. While Laertes was in France, I did a lot of practice. ",
            italic("[quietly]"),
            " But I have a bad feeling in my heart about all this.",
          ],
        },
        {
          text: [
            bold("HORATIO:"),
            " If your heart isn’t happy, listen to it. I’ll tell the King that you’re not well.",
          ],
        },
        {
          text: [
            bold("HAMLET"),
            " ",
            italic("[proudly]:"),
            " Impossible! I refuse to listen to the voice of fear.",
          ],
        },
        {
          text: italic(
            "[Music plays. Servants come in and prepare a table with cups of wine. Officers come in carrying swords and knives. Claudius, Gertrude, Laertes, Osric and other lords, officers and servants come in.]",
          ),
        },
        {
          text: [
            bold("HAMLET"),
            " ",
            italic(
              "[walking towards Laertes and shaking his hand]:",
            ),
            " I’m sorry, sir, for the bad things that I’ve done. But believe me, they were not planned. It was the illness in my mind that did these things. It was not me. I’m not your enemy, but this madness is mine. So please, sir, forgive Hamlet for his crimes.",
          ],
        },
        {
          text: [
            bold("LAERTES"),
            " ",
            italic("[seriously]:"),
            " As a man, I forgive you. But as a son and a brother, I can’t. I must defend the good name of my family.",
          ],
        },
        {
          text: [
            bold("HAMLET:"),
            " I understand. Now I’ll gladly test your skill with the sword. ",
            italic("[to Osric]"),
            " Give us the swords. Hurry!",
          ],
        },
        {
          text: italic(
            "[Osric takes a number of swords from the officers. Hamlet and Laertes choose their swords and prepare to fight.]",
          ),
        },
        {
          text: [
            bold("CLAUDIUS"),
            " ",
            italic("[loudly]:"),
            " Begin.",
          ],
        },
        {
          text: italic(
            "[Hamlet and Laertes fight. Hamlet touches Laertes with his sword.]",
          ),
        },
        {
          text: [bold("HAMLET:"), " One hit!"],
        },
        {
          text: [bold("LAERTES:"), " No!"],
        },
        {
          text: [
            bold("HAMLET"),
            " ",
            italic("[to Osric]:"),
            " Your judgement?",
          ],
        },
        {
          text: [
            bold("OSRIC:"),
            " A hit — a very clear hit.",
          ],
        },
        {
          text: [
            bold("LAERTES"),
            " ",
            italic("[pointing his sword at Hamlet]:"),
            " Again.",
          ],
        },
        {
          text: [
            bold("CLAUDIUS:"),
            " One minute! Give me a cup of wine. ",
            italic(
              "[A servant gives him a cup. Claudius secretly puts poison in the cup, then holds it up.]",
            ),
            " Hamlet, here’s to your health. ",
            italic("[to a servant]"),
            " Give him the cup.",
          ],
        },
        {
          text: [
            bold("HAMLET:"),
            " I’ll drink it later. ",
            italic("[to Laertes]"),
            " Come. ",
            italic(
              "[They fight again. Hamlet touches Laertes with his sword.]",
            ),
            " Another hit! What do you say?",
          ],
        },
        {
          text: [
            bold("LAERTES:"),
            " He touched me, I agree.",
          ],
        },
        {
          text: [
            bold("CLAUDIUS"),
            " ",
            italic("[to Gertrude]:"),
            " Our son will win.",
          ],
        },
        {
          text: [
            bold("GERTRUDE"),
            " ",
            italic(
              "[taking the cup from Claudius and smiling at Hamlet]:",
            ),
            " The Queen drinks to your good luck, Hamlet. ",
            italic("[She lifts the cup to her mouth.]"),
          ],
        },
        {
          text: [
            bold("CLAUDIUS"),
            " ",
            italic("[nervously]:"),
            " Gertrude, don’t drink.",
          ],
        },
        {
          text: [
            bold("GERTRUDE:"),
            " I will, my Lord. Forgive me. ",
            italic(
              "[She drinks, and walks towards Hamlet with the cup.]",
            ),
          ],
        },
        {
          text: [
            bold("CLAUDIUS"),
            " ",
            italic("[quietly to himself]:"),
            " It is the poisoned cup. It is too late.",
          ],
        },
        {
          text: [
            bold("HAMLET"),
            " ",
            italic("[to Gertrude]:"),
            " Not yet. I’ll drink it later.",
          ],
        },
        {
          text: [
            bold("GERTRUDE"),
            " ",
            italic(
              "[taking a white cloth from her belt]:",
            ),
            " Then I shall dry your face.",
          ],
        },
        {
          text: [
            bold("LAERTES"),
            " ",
            italic(
              "[secretly putting poison on his sword and turning quietly to Claudius]:",
            ),
            " My Lord, I’ll hit him now. But my heart tells me that this is wrong.",
          ],
        },
        {
          text: [
            bold("HAMLET"),
            " ",
            italic("[pointing his sword at Laertes]:"),
            " Let’s fight for the third time, Laertes. This time, do your best. ",
            italic("[rudely]"),
            " You’re fighting like a child.",
          ],
        },
        {
          text: [
            bold("LAERTES"),
            " ",
            italic(
              "[pointing his sword angrily at Hamlet]:",
            ),
            " Is that what you think? Let’s see!",
          ],
        },
        {
          text: italic(
            "[They fight angrily for a long time. Finally, Laertes cuts Hamlet with his sword. They continue fighting. Laertes drops his sword. Hamlet throws his sword to Laertes and picks up Laertes’s sword. The fight continues and Hamlet cuts Laertes. Suddenly, Gertrude falls to the floor.]",
          ),
        },
        picture(
          5,
          "the-final-duel",
          "Gertrude lies dying on the floor while Hamlet and Laertes fight in the castle hall.",
        ),
        {
          text: [
            bold("HAMLET"),
            " ",
            italic("[running to Gertrude]:"),
            " How’s the Queen?",
          ],
        },
        {
          text: [
            bold("CLAUDIUS"),
            " ",
            italic("[nervously]:"),
            " The excitement has made her ill.",
          ],
        },
        {
          text: [
            bold("GERTRUDE"),
            " ",
            italic("[to Hamlet]:"),
            " No, no, the drink, the drink! Oh, my dear Hamlet, I am poisoned! ",
            italic("[She dies.]"),
          ],
        },
        {
          text: [
            bold("HAMLET"),
            " ",
            italic("[shouting angrily]:"),
            " Oh, wicked crime! Lock the doors. Find the murderer!",
          ],
        },
        {
          text: [
            bold("LAERTES"),
            " ",
            italic(
              "[pointing weakly to the sword in Hamlet’s hand]:",
            ),
            " It’s here, Hamlet. Hamlet, you’re dead. No medicine in the world can save you. ",
            italic("[He falls to the floor.]"),
            " You have less than half an hour to live. There’s poison on the sword in your hand, and with it you’ve also killed me. Look, here I lie, and will never get up again. Your mother’s poisoned, too. The King’s the murderer.",
          ],
        },
        {
          text: [
            bold("HAMLET"),
            " ",
            italic(
              "[looking at the sword in his hand]:",
            ),
            " The sword is poisoned? Then, poison, do your work. ",
            italic(
              "[He runs at Claudius and pushes the sword into him.]",
            ),
          ],
        },
        {
          text: [bold("EVERYBODY:"), " Murder! Murder!"],
        },
        {
          text: [
            bold("CLAUDIUS"),
            " ",
            italic("[in pain]:"),
            " You can still defend me, friends. I am only hurt.",
          ],
        },
        {
          text: [
            bold("HAMLET"),
            " ",
            italic(
              "[pushing the cup of poisoned wine to Claudius’s mouth]:",
            ),
            " Here, you wicked, murdering Dane. Drink this wine! ",
            italic("[Claudius drinks.]"),
            " Follow my mother! ",
            italic("[Claudius dies.]"),
          ],
        },
        {
          text: [
            bold("LAERTES:"),
            " The punishment is good. He’s killed by his own poison. ",
            italic(
              "[weakly holding out his hand to Hamlet]",
            ),
            " Hamlet, forgive me. You’re not my father’s murderer or mine. And I’m not yours.",
          ],
        },
        {
          text: italic(
            "[Hamlet takes Laertes’s hand. Laertes dies.]",
          ),
        },
        {
          text: [
            bold("HAMLET"),
            " ",
            italic("[to Laertes]:"),
            " I’ll follow you to Heaven soon. ",
            italic(
              "[He falls to the floor and turns to Horatio.]",
            ),
            " I’m dead, Horatio. But you still live.",
          ],
        },
        {
          text: [
            bold("HORATIO"),
            " ",
            italic(
              "[lifting the cup of poisoned wine to his mouth]:",
            ),
            " I’m not afraid of death. There’s still some wine in this cup.",
          ],
        },
        {
          text: [
            bold("HAMLET"),
            " ",
            italic("[angrily but weakly]:"),
            " Give me the cup. Drop it. If you love me, Horatio, don’t go to Heaven yet. Stay in this heartless world long enough to tell my story. ",
            italic("[Shouts come from outside.]"),
            " What warlike noise is that?",
          ],
        },
        {
          text: [
            bold("OSRIC:"),
            " Young Fortinbras won his war in Poland and has returned. ",
            italic("[looking out of the window]"),
            " He is welcoming the messenger from the King of England.",
          ],
        },
        {
          text: [
            bold("HAMLET"),
            " ",
            italic("[weakly]:"),
            " Oh, I’m dying, Horatio! The poison is too strong. I can’t live to hear the news from England. But I believe that Fortinbras will make an excellent king of Denmark. Tell him the reasons for all this. The rest is silence. ",
            italic("[He dies.]"),
          ],
        },
        {
          text: [
            bold("HORATIO:"),
            " A brave heart has broken. Goodnight, sweet Prince.",
          ],
        },
        {
          text: italic(
            "[The doors open. Fortinbras, his soldiers and the King of England’s messenger come in.]",
          ),
        },
        {
          text: [
            bold("FORTINBRAS"),
            " ",
            italic("[looking at the four dead bodies]:"),
            " What has happened? Oh, proud Death, why have you taken so many princes at the same time to their graves?",
          ],
        },
        {
          text: [
            bold("MESSENGER:"),
            " I have come from England too late with our news. The King’s request was answered — Rosencrantz and Guildenstern are dead. But who will thank us now?",
          ],
        },
        {
          text: [
            bold("HORATIO"),
            " ",
            italic("[looking at Claudius’s body]:"),
            " Not him. He never gave the orders for their death. ",
            italic("[to Fortinbras]"),
            " But now you are here from your Polish wars, I will tell you a sad story of broken dreams, wicked murder and accidental death. This is how it ends. ",
            italic(
              "[pointing to Hamlet, Laertes, Claudius and Gertrude]",
            ),
          ],
        },
        {
          text: [
            bold("FORTINBRAS:"),
            " Four officers will carry Hamlet’s body away. This country has lost a great man and a wonderful future king. Soldiers’ music will play for him as he travels to the next world. ",
            italic("[to his officers]"),
            " Take away the bodies. This room looks like a field of war. Go, tell the soldiers to shoot their guns.",
          ],
        },
        {
          text: italic(
            "[Everybody leaves. Officers carry the bodies away. There is a short silence, and then the sound of big guns comes from the castle walls.]",
          ),
        },
      ],
      // ANSWER
      questions: [
        {
          question:
            "Whose skull does Hamlet hold and remember with fondness in the graveyard?",
          options: [
            {
              option:
                "Hamlet holds the skull of Yorick, the King’s former joker who carried him as a boy.",
              isCorrect: true,
            },
            {
              option:
                "Hamlet holds the skull of his dead father, the former King of Denmark.",
            },
            {
              option:
                "Hamlet holds the skull of an ancient Danish warrior from the castle walls.",
            },
          ],
        },
        {
          question:
            "How does Queen Gertrude meet her death during the swordfight?",
          options: [
            {
              option:
                "Gertrude drinks from the poisoned cup of wine that Claudius prepared for Hamlet.",
              isCorrect: true,
            },
            {
              option:
                "Gertrude is struck by the poisoned tip of Laertes’s sword.",
            },
            {
              option:
                "Gertrude collapses from terror when soldiers enter the castle.",
            },
          ],
        },
        {
          question:
            "What happens after Hamlet kills Claudius and collapses from the poison?",
          options: [
            {
              option:
                "Hamlet asks Horatio to stay alive and tell his story, and names Prince Fortinbras of Norway as the next king.",
              isCorrect: true,
            },
            {
              option:
                "Hamlet orders Horatio to drink the remaining poison so they die together.",
            },
            {
              option:
                "Hamlet chooses Osric to lead the government of Denmark.",
            },
          ],
        },
      ],
    },
  ],
};
