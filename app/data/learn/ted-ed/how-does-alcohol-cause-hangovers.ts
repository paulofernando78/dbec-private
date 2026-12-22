import { answerMark, content, mark, underline } from "@/helpers/content";
import { shuffle } from "@/utils/shuffle";
import { noLabelImageBase } from "../image-bases";

const words = [
  { word: "ethanol", phonetic: "/ˈiː.θə.nɑːl/", img: 1 },
  {
    word: "hangover",
    phonetic: "/ˈhæŋ.oʊ.vɚ/",
    img: 0,
    src: `${noLabelImageBase}/hangover.avif?v=1`,
    alt: "A tired man holding his head at a table beside a glass of water, with labels for dizziness, fatigue, and hydration recovery.",
  },
  {
    word: "cortisol",
    phonetic: "/ˈkɔːr.t̬ə.sɑːl/",
    img: 0,
    src: `${noLabelImageBase}/cortisol.avif?v=1`,
    alt: "A diagram of the daily rhythm of cortisol, with a brain, a 24-hour clock, a morning peak around 8 AM, and an evening low around midnight.",
  },
  {
    word: "vasopressin",
    phonetic: "/ˌvæz.oʊˈpres.ɪn/",
    img: 0,
    src: `${noLabelImageBase}/vasopressin.avif?v=1`,
    alt: "A diagram showing vasopressin narrowing a blood vessel and raising blood pressure.",
  },
  {
    word: "neurotransmitter",
    phonetic: "/ˌnʊr.oʊˈtrænz.mɪt̬.ɚ/",
    img: 0,
    src: `${noLabelImageBase}/neurotransmitter.avif?v=1`,
    alt: "A diagram of a synapse with question marks labelling the vesicles, neurotransmitters, synaptic cleft, and receptors.",
  },
  { word: "methanol", phonetic: "/ˈmeθ.ə.nɑːl/", img: 1 },
  {
    word: "metabolize",
    phonetic: "/məˈtæb.əl.aɪz/",
    img: 0,
    src: `${noLabelImageBase}/metabolizam.avif?v=1`,
    alt: "A diagram of cellular metabolism showing catabolism, anabolism, and the citric acid cycle around a mitochondrion.",
  },
  { word: "fermentation", phonetic: "/ˌfɝː.mənˈteɪ.ʃən/", img: 0 },
];

export const howDoesAlcoholCauseHangovers = {
  metadata: {
    title: "C1-C2 Videos",
    subtitle: "TED-Ed",
    description: "How Does Alcohol Cause Hangovers?",
  },
  whiteboard: {
    title: "C1-C2 Videos",
    descriptions: ["How Does Alcohol Cause Hangovers?"],
  },
  sections: {
    beforeWatching: {
      type: "ol" as const,
      image:
        "/media/images/learn/ted-ed/how-does-alcohol-cause-hangovers/before-watching/lead-in-ted-trio.avif?v=1",
      imageAlt:
        "Augusto points to a diagram of the body while Maya and Ravi discuss how alcohol causes hangovers.",
      instruction: "Discuss the questions below before watching the video.",
      items: [
        {
          suggestedAnswer:
            "I feel slow and irritable, and a strong coffee usually helps me feel more awake.",
          content: [
            "What do you usually do when you feel tired or unwell after a poor night’s sleep?",
          ],
        },
        {
          suggestedAnswer:
            "Body weight, age and genetics may all play a role, but the amount of alcohol consumed seems to matter most.",
          content: [
            "Why do you think some people get worse hangovers than others after drinking?",
          ],
        },
        {
          suggestedAnswer:
            "Common symptoms include headache, nausea, thirst and tiredness. People often try drinking water, eating something sweet or resting.",
          content: [
            "What are some common hangover symptoms, and what remedies do people use for them?",
          ],
        },
      ],
    },
    vocabulary: {
      words,
    },
    gist: {
      videoPlayer: {
        videoId: "FZc-Y9gqjHI",
        title: "How does alcohol cause hangovers? - Judy Grisel",
        instruction: "Watch the video and answer the question.",
      },
      radio: {
        exercise: {
          questions: [
            {
              question: "What is the video mainly about?",
              options: shuffle([
                {
                  option:
                    "How alcohol causes hangover symptoms throughout the body and why moderation is the only reliable prevention.",
                  isCorrect: true,
                },
                {
                  option:
                    "Why clear alcoholic drinks such as gin and vodka never cause hangovers.",
                  isCorrect: false,
                },
                {
                  option:
                    "How the 1973 study proved that a single hangover remedy works for everyone.",
                  isCorrect: false,
                },
                {
                  option:
                    "Why people should drink more coffee and eat more carbohydrates after a night out.",
                  isCorrect: false,
                },
              ]),
            },
          ],
        },
      },
    },
    details: {
      video: {
        videoId: "FZc-Y9gqjHI",
        title: "How does alcohol cause hangovers? - Judy Grisel",
      },
      questions: [
        // 1
        {
          time: 28.5,
          replayStart: 22.4,
          question: "What was the goal of the 1973 study with 20 volunteers?",
          options: shuffle([
            {
              option:
                "To find out which alcoholic drinks cause worse hangovers.",
              isCorrect: true,
            },
            {
              option:
                "To prove that gin and vodka never cause hangovers.",
              isCorrect: false,
            },
            {
              option:
                "To measure how much alcohol each volunteer could drink safely.",
              isCorrect: false,
            },
            {
              option:
                "To compare the effects of alcohol with the effects of coffee.",
              isCorrect: false,
            },
          ]),
        },
        // 2
        {
          time: 52.9,
          replayStart: 39.2,
          question:
            "According to the video, what is the biggest factor in the incidence and severity of hangovers?",
          options: shuffle([
            {
              option: "The amount of ethanol consumed.",
              isCorrect: true,
            },
            {
              option: "The type of alcohol consumed.",
              isCorrect: false,
            },
            {
              option: "The time of day that alcohol is consumed.",
              isCorrect: false,
            },
            {
              option: "The mixers added to an alcoholic beverage.",
              isCorrect: false,
            },
          ]),
        },
        // 3
        {
          time: 88.5,
          replayStart: 73.4,
          question:
            "What happens in the brain as the concentration of alcohol in the blood drops back to zero?",
          options: shuffle([
            {
              option:
                "It rebounds from sedation into a hyperactive state.",
              isCorrect: true,
            },
            {
              option:
                "It slows neural communication even further.",
              isCorrect: false,
            },
            {
              option:
                "It stays sedated for several hours.",
              isCorrect: false,
            },
            {
              option:
                "It stops producing neurotransmitters completely.",
              isCorrect: false,
            },
          ]),
        },
        // 4
        {
          time: 127.5,
          replayStart: 110.1,
          question:
            "What may a disruption in cortisol during a hangover cause?",
          options: shuffle([
            {
              option: "Feeling groggy or disoriented.",
              isCorrect: true,
            },
            {
              option: "Increased urine production.",
              isCorrect: false,
            },
            {
              option: "Faster stomach emptying.",
              isCorrect: false,
            },
            {
              option: "Permanent memory loss.",
              isCorrect: false,
            },
          ]),
        },
        // 5
        {
          time: 142.2,
          replayStart: 127.7,
          question:
            "How does alcohol affect vasopressin and the kidneys?",
          options: shuffle([
            {
              option:
                "It lowers vasopressin, so the kidneys make more urine and the body becomes dehydrated.",
              isCorrect: true,
            },
            {
              option:
                "It raises vasopressin, so the kidneys make less urine.",
              isCorrect: false,
            },
            {
              option:
                "It destroys the kidneys’ ability to filter blood.",
              isCorrect: false,
            },
            {
              option:
                "It has no measurable effect on urine volume.",
              isCorrect: false,
            },
          ]),
        },
        // 6
        {
          time: 173,
          replayStart: 160.9,
          question:
            "Why can alcohol’s effect on mitochondria contribute to a hangover?",
          options: shuffle([
            {
              option:
                "Mitochondria make less ATP, which may lead to fatigue, weakness and mood changes.",
              isCorrect: true,
            },
            {
              option:
                "Mitochondria stop digesting food in the stomach.",
              isCorrect: false,
            },
            {
              option:
                "Mitochondria release extra vasopressin into the blood.",
              isCorrect: false,
            },
            {
              option:
                "Mitochondria increase glucose levels in the brain.",
              isCorrect: false,
            },
          ]),
        },
        // 7
        {
          time: 182.1,
          replayStart: 173.1,
          question:
            "What can inflammation triggered by the immune system do inside the brain?",
          options: shuffle([
            {
              option:
                "Damage brain cells, affect mood and impair memory.",
              isCorrect: true,
            },
            {
              option:
                "Repair brain cells and improve memory.",
              isCorrect: false,
            },
            {
              option:
                "Reduce stomach acid production.",
              isCorrect: false,
            },
            {
              option:
                "Slow the breakdown of methanol in the liver.",
              isCorrect: false,
            },
          ]),
        },
        // 8
        {
          time: 241,
          replayStart: 231.3,
          question:
            "Which drinks may cause more hangover symptoms because of their flavoring ingredients?",
          options: shuffle([
            {
              option: "Whiskey, brandy and red wine.",
              isCorrect: true,
            },
            {
              option: "Gin and vodka.",
              isCorrect: false,
            },
            {
              option: "Water and electrolyte drinks.",
              isCorrect: false,
            },
            {
              option: "Coffee and tea.",
              isCorrect: false,
            },
          ]),
        },
        // 9
        {
          time: 272.8,
          replayStart: 265.2,
          question: "What is the only sure way to prevent a hangover?",
          options: shuffle([
            {
              option:
                "Drink alcohol in moderation or not at all.",
              isCorrect: true,
            },
            {
              option:
                "Drink only clear alcoholic beverages.",
              isCorrect: false,
            },
            {
              option:
                "Drink water before going to bed.",
              isCorrect: false,
            },
            {
              option:
                "Eat a large meal before drinking.",
              isCorrect: false,
            },
          ]),
        },
      ],
    },
    script: {
      content: [
        {
          en: [
            ...content({
              parts: [
                "In a 1973 study, 20 volunteers got drunk once a week for 8 consecutive weeks, each time on a different alcoholic beverage, and each time with precisely the same dosage—this was science, after all. ",
                answerMark(
                  "The goal of the experiment was to find out which alcoholic drinks cause worse hangovers.",
                  1,
                ),
                " Of course, it takes much more than one small study to answer such a question.",
              ],
            }),
          ],
          pt: "Em um estudo de 1973, 20 voluntários ficaram bêbados uma vez por semana durante 8 semanas consecutivas, cada vez com uma bebida alcoólica diferente e sempre com exatamente a mesma dose — afinal, isso era ciência. O objetivo do experimento era descobrir quais bebidas alcoólicas causam ressacas piores. Claro que é preciso muito mais do que um pequeno estudo para responder a essa pergunta.",
        },
        {
          en: [
            ...content({
              parts: [
                "Since then, science has learned a lot about hangovers—though some mysteries remain. The molecule responsible for hangovers is ",
                mark("ethanol"),
                ", which we colloquially refer to as alcohol. Ethanol is present in all alcoholic beverages, and generally speaking, ",
                answerMark(
                  "the more ethanol, the greater the potential for a hangover.",
                  2,
                ),
                " The symptoms and severity can vary depending on weight, age, genetics, and other factors. But still, hangovers generally share some common—and unpleasant—features. So how exactly does alcohol cause a hangover? And is there any way to reliably prevent one?",
              ],
            }),
          ],
          pt: "Desde então, a ciência aprendeu muito sobre ressacas — embora alguns mistérios permaneçam. A molécula responsável pelas ressacas é o etanol, que chamamos coloquialmente de álcool. O etanol está presente em todas as bebidas alcoólicas e, de modo geral, quanto mais etanol, maior o potencial de uma ressaca. Os sintomas e a gravidade podem variar conforme o peso, a idade, a genética e outros fatores. Ainda assim, as ressacas geralmente compartilham características comuns — e desagradáveis. Então, como exatamente o álcool causa uma ressaca? E existe alguma forma confiável de evitá-la?",
        },
        {
          en: [
            ...content({
              parts: [
                "Alcohol slows down the communication between neural cells. After someone has had their last drink, as the concentration of alcohol in the blood drops back to zero, ",
                answerMark(
                  "the brain rebounds from sedation and swings in the other direction, entering a hyperactive state.",
                  3,
                ),
                " This may lead to the tremors or rapid heartbeat associated with hangovers. It also makes ",
                underline("sleep shorter and less restful than normal"),
                ".",
              ],
            }),
          ],
          pt: "O álcool desacelera a comunicação entre as células nervosas. Depois que alguém toma a última bebida, à medida que a concentração de álcool no sangue volta a zero, o cérebro se recupera da sedação e oscila na direção oposta, entrando em um estado hiperativo. Isso pode causar tremores ou batimentos cardíacos acelerados associados à ressaca. Também torna o sono mais curto e menos reparador do que o normal.",
        },
        {
          en: [
            ...content({
              parts: [
                "But these effects are just the beginning—alcohol impacts so many of the body’s processes, throwing delicate balances off-kilter. And even the most familiar hangover symptoms have surprising contributors. For example, alcohol disrupts levels of many hormones. One of those hormones is ",
                mark("cortisol"),
                ". Normally, fluctuating cortisol levels help regulate wakefulness throughout the day and night. So the disruption in cortisol during a hangover ",
                answerMark(
                  "may cause people to feel groggy or disoriented.",
                  4,
                ),
              ],
            }),
          ],
          pt: "Mas esses efeitos são apenas o começo — o álcool afeta tantos processos do corpo que desequilibra balanças delicadas. E até os sintomas de ressaca mais familiares têm causas surpreendentes. Por exemplo, o álcool altera os níveis de muitos hormônios. Um deles é o cortisol. Normalmente, os níveis flutuantes de cortisol ajudam a regular o estado de alerta ao longo do dia e da noite. Por isso, a alteração no cortisol durante uma ressaca pode fazer as pessoas se sentirem lentas ou desorientadas.",
        },
        {
          en: [
            ...content({
              parts: [
                "Another hormone alcohol interferes with is ",
                mark("vasopressin"),
                ", which normally decreases the volume of urine made by the kidneys. ",
                answerMark(
                  "By decreasing levels of vasopressin, alcohol causes people to pee more and become dehydrated.",
                  5,
                ),
                " Dehydration can lead to thirst, dry mouth, weakness, lightheadedness, and headache, one of the most common hangover symptoms. In addition to dehydration, hangover headaches can result from alcohol’s influence on chemical signaling in the brain, especially on ",
                mark("neurotransmitters"),
                " involved in pain signaling.",
              ],
            }),
          ],
          pt: "Outro hormônio com o qual o álcool interfere é a vasopressina, que normalmente diminui o volume de urina produzido pelos rins. Ao reduzir os níveis de vasopressina, o álcool faz as pessoas urinarem mais e ficarem desidratadas. A desidratação pode causar sede, boca seca, fraqueza, tontura e dor de cabeça, um dos sintomas de ressaca mais comuns. Além da desidratação, as dores de cabeça da ressaca podem resultar da influência do álcool na sinalização química do cérebro, especialmente nos neurotransmissores envolvidos na sinalização da dor.",
        },
        {
          en: [
            ...content({
              parts: [
                "Alcohol can also damage ",
                underline("mitochondria"),
                ", which are responsible for producing the ATP that gives us energy. ",
                answerMark(
                  "This may contribute to the fatigue, weakness, and mood disturbances experienced during a hangover.",
                  6,
                ),
              ],
            }),
          ],
          pt: "O álcool também pode danificar as mitocôndrias, responsáveis por produzir o ATP que nos dá energia. Isso pode contribuir para a fadiga, a fraqueza e as alterações de humor sentidas durante uma ressaca.",
        },
        {
          en: [
            ...content({
              parts: [
                "Meanwhile, alcohol stimulates the immune system, ",
                answerMark(
                  "leading to inflammation that can damage cells within the brain, affect mood, and impair memory.",
                  7,
                ),
                " And it can irritate the gastrointestinal tract and inflame the lining of the stomach and intestines. Alcohol may also slow down stomach emptying, which could lead to increased production of gastric acid. This is why alcohol can cause stomach pain, nausea, and vomiting.",
              ],
            }),
          ],
          pt: "Enquanto isso, o álcool estimula o sistema imunológico, provocando inflamação que pode danificar células do cérebro, afetar o humor e prejudicar a memória. Ele também pode irritar o trato gastrointestinal e inflamar o revestimento do estômago e dos intestinos. O álcool ainda pode retardar o esvaziamento do estômago, o que pode aumentar a produção de ácido gástrico. É por isso que o álcool pode causar dor de estômago, náusea e vômito.",
        },
        {
          en: [
            ...content({
              parts: [
                "Alcoholic drinks also contain other substances that are produced during the ",
                mark("fermentation"),
                " process that give the drink its specific flavor. Some evidence suggests that one of these, ",
                mark("methanol"),
                ", is particularly bad for hangovers. The body doesn’t start ",
                mark("metabolizing"),
                " methanol until it’s done processing ethanol. And when it does, the toxic metabolites of methanol may potentially worsen the hangover symptoms.",
              ],
            }),
          ],
          pt: "As bebidas alcoólicas também contêm outras substâncias produzidas durante o processo de fermentação que dão à bebida seu sabor específico. Algumas evidências sugerem que uma delas, o metanol, é especialmente ruim para as ressacas. O corpo não começa a metabolizar o metanol até terminar de processar o etanol. E, quando faz isso, os metabólitos tóxicos do metanol podem piorar os sintomas da ressaca.",
        },
        {
          en: [
            ...content({
              parts: [
                "Beverages that are closer to pure ethanol, such as gin and vodka, may cause fewer hangover effects. Meanwhile, ",
                answerMark(
                  "the presence of flavoring ingredients in beverages like whiskey, brandy, and red wine may make these kinds of alcohol cause more hangover symptoms.",
                  8,
                ),
                " So, the choice of alcoholic beverage matters, but any of them can cause hangovers, simply because they all contain alcohol.",
              ],
            }),
          ],
          pt: "Bebidas mais próximas do etanol puro, como gim e vodca, podem causar menos efeitos de ressaca. Já a presença de ingredientes flavorizantes em bebidas como uísque, conhaque e vinho tinto pode fazer esses tipos de álcool causarem mais sintomas de ressaca. Portanto, a escolha da bebida alcoólica importa, mas qualquer uma delas pode causar ressaca, simplesmente porque todas contêm álcool.",
        },
        {
          en: [
            ...content({
              parts: [
                "So, do common hangover remedies actually work? ",
                underline("Drinking water and electrolyte beverages"),
                " can help reduce symptoms related to dehydration. And eating—especially carbs—can help replenish the glucose levels alcohol reduces. But ultimately, ",
                answerMark(
                  "the only sure way to prevent a hangover is to drink alcohol in moderation or not at all.",
                  9,
                ),
              ],
            }),
          ],
          pt: "Então, os remédios comuns para ressaca realmente funcionam? Beber água e bebidas com eletrólitos pode ajudar a reduzir sintomas relacionados à desidratação. E comer — especialmente carboidratos — pode ajudar a repor os níveis de glicose que o álcool reduz. Mas, no fim, a única forma garantida de evitar uma ressaca é beber álcool com moderação ou não beber.",
        },
      ],
    },
    practice: {
      guess: { words: shuffle(words) },
      dragAndOrder: {
        instruction:
          "Put the events in the order they happen according to the video.",
        steps: [
          {
            id: "drink-ethanol",
            sentence: "A person drinks an alcoholic beverage that contains ethanol.",
          },
          {
            id: "slow-communication",
            sentence: "Ethanol slows down communication between nerve cells in the brain.",
          },
          {
            id: "brain-rebounds",
            sentence: "As blood alcohol drops back to zero, the brain rebounds from sedation into a hyperactive state.",
          },
          {
            id: "vasopressin-dehydration",
            sentence: "Alcohol also lowers vasopressin, so the kidneys produce more urine and the body becomes dehydrated.",
          },
          {
            id: "methanol-processed",
            sentence: "After ethanol has been processed, the liver metabolizes methanol, and its toxic metabolites may worsen the hangover.",
          },
          {
            id: "hangover-symptoms",
            sentence: "Dehydration, inflammation, and other disrupted processes together produce the symptoms of a hangover.",
          },
          {
            id: "prevention",
            sentence: "The only sure way to prevent a hangover is to drink alcohol in moderation or not at all.",
          },
        ],
      },
      guessFillInTheBlanks: {
        instruction:
          "Complete the sentences with the words from the Guess activity.",
        exercise: {
          blocks: shuffle([
            {
              block: [
                { text: "The molecule responsible for hangovers is " },
                { blank: "ethanol" },
                { text: "." },
              ],
              lineBreak: true,
            },
            {
              block: [
                { text: "A " },
                { blank: "hangover" },
                { text: " can cause headache, nausea, fatigue, and thirst." },
              ],
              lineBreak: true,
            },
            {
              block: [
                { text: "The hormone " },
                { blank: "cortisol" },
                { text: " helps regulate wakefulness throughout the day." },
              ],
              lineBreak: true,
            },
            {
              block: [
                { blank: "Vasopressin" },
                {
                  text: " normally decreases the volume of urine made by the kidneys.",
                },
              ],
              lineBreak: true,
            },
            {
              block: [
                { text: "A " },
                { blank: "neurotransmitter" },
                { text: " carries chemical signals between nerve cells." },
              ],
              lineBreak: true,
            },
            {
              block: [
                { text: "The body cannot " },
                { blank: "metabolize" },
                {
                  text: " methanol until it has finished processing ethanol.",
                },
              ],
              lineBreak: true,
            },
            {
              block: [
                { blank: "Methanol" },
                {
                  text: " is produced during fermentation and may worsen hangover symptoms.",
                },
              ],
              lineBreak: true,
            },
            {
              block: [
                { text: "During " },
                { blank: "fermentation" },
                {
                  text: ", drinks develop flavoring substances that can affect how strong a hangover feels.",
                },
              ],
              lineBreak: true,
            },
          ]),
        },
      },
      fillInTheBlanks: {
        instruction: "Fill in the blanks with information from the video.",
        exercise: {
          blocks: shuffle([
            {
              block: [
                {
                  text: "In the 1973 study, 20 volunteers got drunk once a week for ",
                },
                { blank: "8" },
                { text: " consecutive weeks." },
              ],
              lineBreak: true,
            },
            {
              block: [
                {
                  text: "As alcohol leaves the blood, the brain rebounds from sedation into a ",
                },
                { blank: "hyperactive" },
                { text: " state." },
              ],
              lineBreak: true,
            },
            {
              block: [
                {
                  text: "Dehydration from alcohol can cause thirst, dry mouth, weakness, and ",
                },
                { blank: "headache" },
                { text: "." },
              ],
              lineBreak: true,
            },
            {
              block: [
                { text: "Alcohol can damage " },
                { blank: "mitochondria" },
                {
                  text: ", reducing the ATP available for energy.",
                },
              ],
              lineBreak: true,
            },
            {
              block: [
                {
                  text: "Inflammation caused by alcohol can damage cells in the ",
                },
                { blank: "brain" },
                { text: " and impair memory." },
              ],
              lineBreak: true,
            },
            {
              block: [
                {
                  text: "Drinking water and electrolytes helps reduce symptoms related to ",
                },
                { blank: "dehydration" },
                { text: "." },
              ],
              lineBreak: true,
            },
          ]),
        },
      },
      unscramble: {
        instruction: "Unscramble the ideas from the lesson.",
        sentences: shuffle([
          {
            prompt:
              "rebounds into a hyperactive state / the brain / after blood alcohol drops to zero",
            answer:
              "The brain rebounds into a hyperactive state after blood alcohol drops to zero.",
          },
          {
            prompt:
              "lower vasopressin / causes the kidneys / to make more urine",
            answer:
              "Lower vasopressin causes the kidneys to make more urine.",
          },
          {
            prompt: "can damage cells / inflammation / inside the brain",
            answer: "Inflammation can damage cells inside the brain.",
          },
          {
            prompt: "is produced / during fermentation / methanol",
            answer: "Methanol is produced during fermentation.",
          },
          {
            prompt:
              "the only sure way / to prevent a hangover / is to drink in moderation",
            answer:
              "The only sure way to prevent a hangover is to drink in moderation.",
          },
        ]),
      },
    },
    followUp: {
      list: {
        type: "ol" as const,
        instruction:
          "Discuss the questions below, using ideas and evidence from the video.",
        items: [
          {
            suggestedAnswer:
              "The immune response surprised me most, because I thought a hangover was only dehydration. The video explains that alcohol stimulates the immune system, and inflammation can damage brain cells, affect mood, and impair memory.",
            content: [
              "Which hangover symptom discussed in the video surprises you most, and why?",
            ],
          },
          {
            suggestedAnswer:
              "The video links this to substances produced during fermentation. Drinks with more flavoring ingredients, such as whiskey, brandy and red wine, contain more of these molecules, including methanol, which the body processes only after ethanol.",
            content: [
              "Why may clear drinks such as gin and vodka cause fewer symptoms than whiskey or red wine?",
            ],
          },
          {
            suggestedAnswer:
              "Water and electrolytes can ease dehydration symptoms, and eating carbs can raise glucose levels, but they do not prevent a hangover. The only sure way is to drink in moderation or not at all.",
            content: [
              "Some people claim that drinking water or eating a big meal prevents a hangover. How does the video evaluate these ideas?",
            ],
          },
        ],
      },
    },
  },
};
