import { a2B1 } from ".";
import type { LessonContent } from "../a1/skeleton-lessons";
import type { ConceptCheckData, LessonStepData } from "../lesson-step-types";

type LessonSeed = {
  unit: number;
  lesson: 1 | 2;
  phrases: readonly [string, string, string, string];
};

// Each lesson's four phrases form one A/B exchange that recycles the exponents
// presented in that lesson's language focus. They drive both the controlled
// practice (Try it) and the model for the freer task (Use it).
const seeds: readonly LessonSeed[] = [
  { unit: 1, lesson: 1, phrases: ["Where were you born?", "I was born in Córdoba, Argentina.", "When did you move to Los Angeles?", "I moved here ten years ago."] },
  { unit: 1, lesson: 2, phrases: ["I used to ride my bike to school every day.", "Did you use to play outside after school?", "Yes, I used to spend every afternoon at the park.", "I didn’t use to stay indoors much either."] },
  { unit: 2, lesson: 1, phrases: ["There are too many cars downtown.", "Yes, and there is too much pollution.", "The city needs more public transportation.", "There aren’t enough buses at night."] },
  { unit: 2, lesson: 2, phrases: ["Excuse me, could you tell me where the city hall is?", "It’s on King Street.", "Do you know what time it opens?", "It opens at nine o’clock."] },
  { unit: 3, lesson: 1, phrases: ["This apartment is too small for us.", "The kitchen isn’t big enough either.", "The other one isn’t as bright as this one.", "True, but it’s just as convenient."] },
  { unit: 3, lesson: 2, phrases: ["I wish I lived closer to work.", "Do you wish you had more space?", "Yes, and I wish my neighborhood were quieter.", "I wish my landlord would fix the elevator."] },
  { unit: 4, lesson: 1, phrases: ["Have you ever taken a cooking class?", "Yes, I took one last summer.", "Did you enjoy it?", "I enjoyed it and made green curry for the first time."] },
  { unit: 4, lesson: 2, phrases: ["First, chop the onions and garlic.", "Then, heat some oil in a large pan.", "Next, add the vegetables and stir well.", "Finally, serve the dish with rice."] },
  { unit: 5, lesson: 1, phrases: ["What are you going to do during spring break?", "I’m going to visit my cousin in Florianópolis.", "What will you do there?", "I think we’ll hike on Saturday, but we probably won’t rent a car."] },
  { unit: 5, lesson: 2, phrases: ["What must I check before the trip?", "You have to check the visa requirements first.", "Do I need to exchange all my money?", "No, you don’t have to, but you ought to download an offline map."] },
  { unit: 6, lesson: 1, phrases: ["Could you turn the music down?", "Sure, I’ll turn it down.", "Please pick your shoes up.", "No problem, I’ll put them away."] },
  { unit: 6, lesson: 2, phrases: ["Would you mind closing the window?", "No, not at all.", "Could you please wait here for a moment?", "Of course, take your time."] },
  { unit: 7, lesson: 1, phrases: ["What do you use this app for?", "I use it to track my expenses.", "Is it good for planning trips too?", "Yes, it’s useful for organizing travel plans."] },
  { unit: 7, lesson: 2, phrases: ["I can’t log in to my account.", "Be sure to check your password first.", "What should I do next?", "Remember to update the software after that."] },
  { unit: 8, lesson: 1, phrases: ["What is your favorite celebration?", "June is the month when our town holds its festival.", "Is that the day when the parade takes place?", "Yes, and it’s a time when families celebrate together."] },
  { unit: 8, lesson: 2, phrases: ["When guests arrive, they take off their shoes.", "After everyone sits down, the host serves tea.", "Before the meal begins, the family expresses gratitude.", "Guests usually stay until the host serves dessert."] },
  { unit: 9, lesson: 1, phrases: ["Ten years ago, this neighborhood had only one small market.", "Now residents order groceries through an app instead.", "These days, farmers are also selling produce at a street market.", "And next year, the city will open a larger public market."] },
  { unit: 9, lesson: 2, phrases: ["What will you do if you get the internship?", "If I get it, I’ll work with an international team.", "And what if you become more fluent?", "If my English improves, I might apply for a position abroad."] },
  { unit: 10, lesson: 1, phrases: ["I’m good at solving practical problems.", "So am I, but I prefer working with people.", "I enjoy organizing projects and meeting deadlines.", "So do I, especially when the team communicates well."] },
  { unit: 10, lesson: 2, phrases: ["Would you enjoy working outdoors?", "Yes, I could be a park ranger because I love nature.", "Would you like to be a surgeon?", "No, I wouldn’t, because I dislike working under pressure."] },
  { unit: 11, lesson: 1, phrases: ["Who painted the Mona Lisa?", "It was painted by Leonardo da Vinci.", "And who designed the Louvre Pyramid?", "It was designed by a famous architect."] },
  { unit: 11, lesson: 2, phrases: ["What language is spoken in Brazil?", "Portuguese is spoken in Brazil.", "Is coffee grown there too?", "Yes, coffee is grown in several regions."] },
  { unit: 12, lesson: 1, phrases: ["What were you doing at seven o’clock?", "I was driving home when the storm started.", "Did anything else happen?", "While I was waiting for the bus, the lights went out."] },
  { unit: 12, lesson: 2, phrases: ["What have you been doing lately?", "I’ve been training for a charity race.", "How long have you been training?", "I’ve been training for the last two months."] },
  { unit: 13, lesson: 1, phrases: ["Have you seen the new documentary?", "Yes, it was fascinating.", "Was it about wildlife rescuers?", "Yes, and I was inspired by their stories."] },
  { unit: 13, lesson: 2, phrases: ["Who is Maya Chen?", "She’s a filmmaker who writes her own scripts.", "And what about the documentary?", "It’s a film which follows young musicians."] },
  { unit: 14, lesson: 1, phrases: ["What does this gesture mean?", "It might mean that she wants us to wait.", "Could it mean something else?", "It probably means she is busy, but I’m not sure."] },
  { unit: 14, lesson: 2, phrases: ["Are drinks allowed in the galleries?", "No, they aren’t allowed in the galleries.", "Do I have to leave my backpack at the desk?", "Yes, you have to, but you don’t have to leave your camera."] },
  { unit: 15, lesson: 1, phrases: ["What would you do if you found a wallet?", "I’d try to contact the owner.", "What would you do if you had more free time?", "I’d volunteer regularly at an animal shelter."] },
  { unit: 15, lesson: 2, phrases: ["I lost my presentation last night.", "You should have backed up your files.", "What would you have done?", "I would have contacted technical support."] },
  { unit: 16, lesson: 1, phrases: ["What did Sofia ask us to do?", "She asked me to submit the report before noon.", "Did she tell us anything else?", "She told me not to share the access code."] },
  { unit: 16, lesson: 2, phrases: ["What did Nina say?", "She said she was working from home that day.", "Did Leo say anything about the invitations?", "He said he would send them the following day."] },
];

const getReadyDiscuss: Record<string, readonly [string, string, string, string]> = {
  "1/1": ["Which details in the picture could help someone ask about the people’s past?", "What past question would you ask first, and what answer might you expect?", "They might be looking at an old photo or a souvenir.", "I would ask, “Where were you born?” They might say, “I was born in Argentina.”"],
  "1/2": ["What childhood memory might the person be describing?", "Which object or expression in the picture gives you an idea?", "They might be describing how they used to play outside.", "The old bicycle suggests they used to ride to school."],
  "2/1": ["What city problem can you spot, and who might it affect most?", "Which public service could help improve this situation?", "There is heavy traffic, and it affects commuters most.", "More public transportation could help."],
  "2/2": ["What information does the person seem to need?", "How could you ask for that information politely and clearly?", "They seem to need directions and a timetable.", "I could say, “Could you tell me where the bus stop is?”"],
  "3/1": ["Which home would better fit the people in the picture? Use two visible clues.", "What might be too small, too far, or convenient enough for them?", "The larger apartment fits them better because it has two bedrooms and a garden.", "The kitchen might be too small, but the location is convenient enough."],
  "3/2": ["What change does the person seem to wish for?", "Which part of the scene might explain why they want things to be different?", "They wish their home were bigger and quieter.", "The crowded room and the noisy street might explain it."],
  "4/1": ["What experience might the people be sharing from the photos?", "What detail could tell you when it happened?", "They might be sharing travel experiences.", "The dates on the photos could tell us when it happened."],
  "4/2": ["What dish are the people preparing, and what step might come next?", "Which ingredients or tools can you identify in the picture?", "They are preparing a vegetable dish, and next they might roast it.", "The picture shows onions, oil, and a baking tray."],
  "5/1": ["What future plan might the people be discussing?", "Which clue suggests whether it is already decided or still a possibility?", "They might be discussing a trip.", "The open laptop and the calendar suggest they are still planning."],
  "5/2": ["What travel problem might the person be preparing for?", "Which two pieces of advice would be most useful before this trip?", "They might be preparing for a lost passport or a missed flight.", "They should copy their documents and keep emergency money."],
  "6/1": ["What request could someone make in this situation?", "What action would the other person take to respond?", "They could ask someone to turn the music down.", "The other person would lower the volume."],
  "6/2": ["What polite request would make sense in this setting?", "How could the listener agree while sounding considerate?", "Someone could ask, “Would you mind closing the window?”", "The listener could say, “No, not at all.”"],
  "7/1": ["What might the tool or app be used for? Point to a clue.", "What other everyday task could it help someone do?", "The app might be used to track spending.", "It could also help someone plan a trip."],
  "7/2": ["What problem might the person be trying to solve?", "Which suggestion would you try first, and what should happen after that?", "They might have a problem logging in.", "I would check the password first, then update the software."],
  "8/1": ["What celebration might be taking place, and when does it happen?", "Which details make this event feel special to the people there?", "It might be a summer festival in June.", "The decorated streets and the music make it feel special."],
  "8/2": ["What custom might the people be following?", "At what point in a visit or ceremony might this happen?", "They might be taking off their shoes before entering.", "This usually happens when guests arrive."],
  "9/1": ["What can you infer about this person’s past, present, and next step?", "Which detail suggests a change over time?", "They studied before, they work now, and they plan to study again.", "The old photo and the new office suggest a change."],
  "9/2": ["What unexpected situation might the person be thinking about?", "What could happen next if their concern becomes real?", "They might be thinking about missing a train.", "If they miss it, they will take the next one."],
  "10/1": ["What skill might be important for the work shown?", "Which visible action or tool suggests that skill?", "Good organization might be important.", "The list and the calendar on the desk suggest it."],
  "10/2": ["What kind of job might suit this person?", "Which detail in the scene would influence their choice?", "A job outdoors might suit them.", "The hiking boots and the camera suggest they enjoy nature."],
  "11/1": ["What landmark or artwork can you identify?", "Who might have created it, and what clue suggests its purpose?", "I can identify a tower and a statue.", "The information sign mentions the architect who designed it."],
  "11/2": ["What feature of this country stands out in the picture?", "What would you tell a visitor about this place?", "The coffee farms and the mountains stand out.", "I would tell them that coffee is grown on the hillsides."],
  "12/1": ["What event might have happened just before this moment?", "Which detail separates the main event from the background activity?", "A storm might have started just before.", "The wet street is the main event, and the people walking are the background."],
  "12/2": ["What have the people been doing recently?", "What clues show how long they have been doing it?", "They have been training for a race.", "The calendar and the running shoes show it has continued for weeks."],
  "13/1": ["What kind of story or program is the person watching?", "Would you describe it as exciting, relaxing, or surprising? Why?", "They are watching a documentary.", "It looks fascinating because the scenes are surprising."],
  "13/2": ["What movie or entertainment story might these people be discussing?", "Which person or detail would you ask them to explain?", "They might be discussing a film festival.", "I would ask them to explain the director’s new film."],
  "14/1": ["What message might this gesture communicate?", "How certain are you, and what clue helps you interpret it?", "It might mean “wait a moment.”", "I am fairly sure because the person is holding up one hand."],
  "14/2": ["What rule does the sign communicate?", "What are people allowed, required, or not allowed to do here?", "The sign means you can’t take photos.", "Visitors are allowed to enter, but they aren’t allowed to touch anything."],
  "15/1": ["What choice might someone face in this situation?", "What would you do, and what detail in the picture affects your decision?", "They might have found a lost wallet.", "I would contact the owner because the wallet has an address inside."],
  "15/2": ["What might the person wish they had done differently?", "What could have prevented the problem shown?", "They might wish they had backed up their work.", "Saving a copy online could have prevented it."],
  "16/1": ["What excuse or request might the person be making on the phone?", "What would you need to know before responding?", "They might be asking for more time to finish a report.", "I would need to know the new deadline."],
  "16/2": ["What message might one person be reporting to someone else?", "Which details should they repeat exactly to avoid changing the meaning?", "They might be reporting what a colleague said.", "They should repeat the times, names, and decisions exactly."],
};

const words = (sentence: string) => sentence.split(" ");

const outcomes: Record<string, string> = {
  "1/1": "Record three accurate facts about your partner's past.",
  "1/2": "Record two past habits and one clear difference from life now.",
  "2/1": "Agree on the two most urgent city problems and one service improvement.",
  "2/2": "Complete an information card with the requested place, time, route, and frequency.",
  "3/1": "Choose the more suitable home and record two reasons for the decision.",
  "3/2": "Create a three-change wish list and identify the highest priority.",
  "4/1": "Record one life experience and one specific past detail about it.",
  "4/2": "Produce a complete six-step recipe that another pair can follow.",
  "5/1": "Complete a plan card with one prior intention, one prediction, and one spontaneous decision.",
  "5/2": "Produce a five-item travel advice checklist ranked by importance.",
  "6/1": "Resolve three household requests and record which requests were accepted.",
  "6/2": "Complete a polite request-response role-play and record the agreed actions.",
  "7/1": "Match three objects to their purposes and add one alternative use.",
  "7/2": "Choose the best solution to a practical problem and record the action sequence.",
  "8/1": "Create a four-fact celebration profile identifying when each event happens.",
  "8/2": "Produce an ordered customs guide with four time relationships.",
  "9/1": "Create a four-point past-present-future timeline.",
  "9/2": "Agree on a response plan for three possible future conditions.",
  "10/1": "Produce a skills profile with two strengths and supporting examples.",
  "10/2": "Select the most suitable job and record two reasons and one reservation.",
  "11/1": "Create a three-fact landmark card including creator and completion details where known.",
  "11/2": "Create a four-fact country profile with accurate passive statements.",
  "12/1": "Tell and record a four-event account distinguishing background and main events.",
  "12/2": "Record two ongoing activities with duration or starting-point details.",
  "13/1": "Agree on one recommendation and record two reactions using -ed and -ing adjectives.",
  "13/2": "Produce a four-sentence entertainment profile using distinct relative clauses.",
  "14/1": "Interpret three gestures and rank each interpretation by certainty.",
  "14/2": "Produce a sign guide with one permission, obligation, prohibition, and non-obligation.",
  "15/1": "Agree on a response to two hypothetical dilemmas and record the reasons.",
  "15/2": "Produce a two-part retrospective: one regret and one alternative past result.",
  "16/1": "Relay one polite request and one firm instruction, then check both against the original message.",
  "16/2": "Produce an accurate four-point report of another person's earlier statements.",
};

const canDos: Record<string, readonly [string, string, string]> = {
  "1/1": [
    "Can you ask questions about someone’s past with did and was/were?",
    "Can you answer with the correct past form?",
    "Can you record three accurate facts about your partner’s past?",
  ],
  "1/2": [
    "Can you describe past habits with used to?",
    "Can you ask questions with Did you use to ...?",
    "Can you explain one clear difference between then and now?",
  ],
  "2/1": [
    "Can you describe city problems with too many, too much, fewer, and less?",
    "Can you say what a city needs with more and enough?",
    "Can you agree on two problems and one service improvement?",
  ],
  "2/2": [
    "Can you ask indirect questions politely?",
    "Can you understand an answer about a place, time, or frequency?",
    "Can you complete an information card with four correct details?",
  ],
  "3/1": [
    "Can you evaluate a home with too and enough?",
    "Can you compare two homes with as ... as?",
    "Can you choose a home and give two reasons?",
  ],
  "3/2": [
    "Can you express present wishes with I wish and the past?",
    "Can you talk about abilities you want with wish and could?",
    "Can you choose the most important change and explain why?",
  ],
  "4/1": [
    "Can you ask about experiences with Have you ever ...?",
    "Can you answer with the present perfect and add a past detail?",
    "Can you record one experience and one specific detail?",
  ],
  "4/2": [
    "Can you order the steps of a recipe with sequence adverbs?",
    "Can you explain each step clearly with imperatives?",
    "Can you produce a recipe that another pair can follow?",
  ],
  "5/1": [
    "Can you talk about decided plans with be going to?",
    "Can you talk about possible plans with will?",
    "Can you complete a plan card with three different future forms?",
  ],
  "5/2": [
    "Can you describe necessity with must, have to, and need to?",
    "Can you say what is not necessary with don’t have to?",
    "Can you give and rank five pieces of travel advice?",
  ],
  "6/1": [
    "Can you make a request with a two-part verb?",
    "Can you place the object correctly with nouns and pronouns?",
    "Can you respond to three requests and record the answers?",
  ],
  "6/2": [
    "Can you make polite requests with modals?",
    "Can you make requests with Would you mind + gerund?",
    "Can you accept or refuse politely and record what was agreed?",
  ],
  "7/1": [
    "Can you ask what something is used for?",
    "Can you explain a purpose with to and for + gerund?",
    "Can you match three objects to their uses?",
  ],
  "7/2": [
    "Can you give suggestions with be sure to, make sure to, and remember to?",
    "Can you warn someone with try not to?",
    "Can you choose the best solution and list the steps?",
  ],
  "8/1": [
    "Can you describe a celebration with a relative clause with when?",
    "Can you identify the day, month, or time of an event?",
    "Can you create a four-fact celebration profile?",
  ],
  "8/2": [
    "Can you order customs with when, after, before, and until?",
    "Can you describe what people do at each point?",
    "Can you produce an ordered customs guide?",
  ],
  "9/1": [
    "Can you describe the past with time expressions and used to?",
    "Can you describe the present with the simple present and the present continuous?",
    "Can you describe the future with will and might?",
  ],
  "9/2": [
    "Can you form a first conditional with if + present and will?",
    "Can you use may, might, and won’t in the result clause?",
    "Can you agree on a plan for three possible conditions?",
  ],
  "10/1": [
    "Can you describe skills with gerunds after enjoy, good at, and can’t stand?",
    "Can you agree and disagree with So do I and Neither do I?",
    "Can you produce a skills profile with two supporting examples?",
  ],
  "10/2": [
    "Can you explain a job choice with because?",
    "Can you give one reason for and one reason against a job?",
    "Can you select a job and record two reasons and one reservation?",
  ],
  "11/1": [
    "Can you describe a work with the past passive and by?",
    "Can you ask who created or built something?",
    "Can you create a three-fact landmark card?",
  ],
  "11/2": [
    "Can you describe a country with the present passive?",
    "Can you decide when by is not necessary?",
    "Can you create a four-fact country profile?",
  ],
  "12/1": [
    "Can you describe a background action with the past continuous?",
    "Can you interrupt it with the simple past and when or while?",
    "Can you tell and record a four-event account?",
  ],
  "12/2": [
    "Can you ask about recent activities with the present perfect continuous?",
    "Can you answer with for and since?",
    "Can you record two ongoing activities with duration?",
  ],
  "13/1": [
    "Can you describe a program with -ing adjectives?",
    "Can you describe your reaction with -ed adjectives?",
    "Can you recommend something and give two reactions?",
  ],
  "13/2": [
    "Can you identify people with who or that?",
    "Can you identify things with which or that?",
    "Can you produce a four-sentence entertainment profile?",
  ],
  "14/1": [
    "Can you offer interpretations with might, may, and could?",
    "Can you show certainty with must, probably, and definitely?",
    "Can you interpret three gestures and rank your certainty?",
  ],
  "14/2": [
    "Can you explain what is permitted with can and be allowed to?",
    "Can you explain obligations and prohibitions?",
    "Can you produce a sign guide with four kinds of rule?",
  ],
  "15/1": [
    "Can you describe an imaginary situation with if + past?",
    "Can you give the consequence with would, could, and might?",
    "Can you agree on a response to two dilemmas and explain why?",
  ],
  "15/2": [
    "Can you give past advice with should have and shouldn’t have?",
    "Can you describe an imagined past result with would have?",
    "Can you produce one regret and one alternative result?",
  ],
  "16/1": [
    "Can you report a request with asked me to?",
    "Can you report an instruction with told me to or not to?",
    "Can you relay two messages accurately?",
  ],
  "16/2": [
    "Can you report statements with said and told?",
    "Can you change tenses, pronouns, and time expressions?",
    "Can you produce an accurate four-point report?",
  ],
};

const ccqs: Record<string, ConceptCheckData["questions"]> = {
  "1/1": [
    { context: "Where were you born?", question: "Does this ask about the past or the present?", options: ["Past", "Present"], answer: "Past" },
    { context: "Did you move here ten years ago?", question: "One finished event or a regular habit?", options: ["One finished event", "A regular habit"], answer: "One finished event" },
    { context: "I didn't speak English then.", question: "When did this happen?", options: ["Before now", "Now"], answer: "Before now" },
  ],
  "1/2": [
    { context: "I used to ride my bike to school.", question: "Do I still ride it to school?", options: ["Yes, I still do", "No, not now"], answer: "No, not now" },
    { context: "Did you use to play outside after school?", question: "Was playing outside a past habit or a single event?", options: ["A past habit", "A single event"], answer: "A past habit" },
    { context: "I didn't use to stay indoors much.", question: "Was staying indoors common for me?", options: ["Yes, it was", "No, it wasn't"], answer: "No, it wasn't" },
  ],
  "2/1": [
    { context: "There are too many cars.", question: "Is the number acceptable or excessive?", options: ["Acceptable", "Excessive"], answer: "Excessive" },
    { context: "There isn't enough parking.", question: "Do people need more parking or less parking?", options: ["More parking", "Less parking"], answer: "More parking" },
    { context: "There should be fewer cars and less pollution.", question: "Which word goes with pollution?", options: ["fewer", "less"], answer: "less" },
  ],
  "2/2": [
    { context: "Could you tell me where the ATM is?", question: "Is this a direct question or a polite indirect question?", options: ["Direct", "Indirect"], answer: "Indirect" },
    { context: "Do you know what time it opens?", question: "Who knows the opening time: the speaker or the listener?", options: ["The speaker", "The listener"], answer: "The listener" },
    { context: "Can you tell me how often the buses run?", question: "Does the listener want the exact time or the frequency?", options: ["The exact time", "The frequency"], answer: "The frequency" },
  ],
  "3/1": [
    { context: "This apartment is too small for us.", question: "Is the size a problem?", options: ["Yes, it's a problem", "No, it's fine"], answer: "Yes, it's a problem" },
    { context: "The kitchen isn't big enough.", question: "Does the kitchen meet the need?", options: ["It meets the need", "It doesn't meet the need"], answer: "It doesn't meet the need" },
    { context: "The other one isn't as bright as this one.", question: "Which one is brighter?", options: ["This one", "The other one"], answer: "This one" },
  ],
  "3/2": [
    { context: "I wish I lived closer to work.", question: "Where do I live now?", options: ["Close to work", "Far from work"], answer: "Far from work" },
    { context: "I wish I could afford a small studio.", question: "Can I afford it now?", options: ["Yes, I can", "No, I can't"], answer: "No, I can't" },
    { context: "I wish my boss weren't so demanding.", question: "Is the boss demanding now?", options: ["Yes, now", "No, not now"], answer: "Yes, now" },
  ],
  "4/1": [
    { context: "Have you ever visited a volcano?", question: "Does the question ask about a specific time or about experience?", options: ["A specific time", "Experience in general"], answer: "Experience in general" },
    { context: "I climbed one three years ago.", question: "Which form is this?", options: ["Present perfect", "Simple past"], answer: "Simple past" },
    { context: "No, I haven't taken a pottery class.", question: "Has speaker A done it at any time up to now?", options: ["Yes, she has", "No, she hasn't"], answer: "No, she hasn't" },
  ],
  "4/2": [
    { context: "First, wash and chop the vegetables.", question: "Which step is this?", options: ["The first step", "The last step"], answer: "The first step" },
    { context: "After that, roast the vegetables.", question: "Does this happen before or after the previous step?", options: ["Before", "After"], answer: "After" },
    { context: "Finally, serve the dish with rice.", question: "Does finally introduce the last step?", options: ["Yes, the last step", "No, the first step"], answer: "Yes, the last step" },
  ],
  "5/1": [
    { context: "I'm going to visit my cousin.", question: "Was this plan decided before now?", options: ["Decided before now", "Decided while speaking"], answer: "Decided before now" },
    { context: "I think we'll hike on Saturday.", question: "Is the speaker certain?", options: ["Certain", "Not certain"], answer: "Not certain" },
    { context: "I probably won't stay home all week.", question: "Will the speaker stay home?", options: ["Probably yes", "Probably not"], answer: "Probably not" },
  ],
  "5/2": [
    { context: "You have to check the visa requirements.", question: "Advice or obligation?", options: ["Advice", "Obligation"], answer: "Obligation" },
    { context: "You don't have to exchange all your money.", question: "Is exchanging money necessary?", options: ["Necessary", "Not necessary"], answer: "Not necessary" },
    { context: "You shouldn't keep valuables in your back pocket.", question: "Is this advice for or against an action?", options: ["For an action", "Against an action"], answer: "Against an action" },
  ],
  "6/1": [
    { context: "Turn off the light. / Turn the light off.", question: "Do the two sentences have the same meaning?", options: ["Same meaning", "Different meaning"], answer: "Same meaning" },
    { context: "Turn it off.", question: "Where does the pronoun go?", options: ["Between the verb and particle", "After the particle"], answer: "Between the verb and particle" },
    { context: "I'll pick them up.", question: "What does them refer to?", options: ["The packages", "The groceries"], answer: "The packages" },
  ],
  "6/2": [
    { context: "Would you mind closing the window?", question: "Is this a request or an offer?", options: ["A request", "An offer"], answer: "A request" },
    { context: "No, not at all.", question: "Does the listener agree to help?", options: ["Yes, they agree", "No, they refuse"], answer: "Yes, they agree" },
    { context: "Would you mind not leaving your shoes here?", question: "Does the speaker want the shoes here?", options: ["Yes, they want them here", "No, they want them moved"], answer: "No, they want them moved" },
  ],
  "7/1": [
    { context: "What do you use this app for?", question: "Does the question ask about purpose or price?", options: ["Purpose", "Price"], answer: "Purpose" },
    { context: "I use it to track my expenses.", question: "Does this explain what the app is for?", options: ["Yes, its purpose", "No, its price"], answer: "Yes, its purpose" },
    { context: "It's useful for organizing trips.", question: "Is organizing trips one use of the app?", options: ["Yes, one use", "No, a problem"], answer: "Yes, one use" },
  ],
  "7/2": [
    { context: "Be sure to check your password first.", question: "Is this a suggestion or a past action?", options: ["A suggestion", "A past action"], answer: "A suggestion" },
    { context: "Remember to update the software after that.", question: "Should the update happen before or after the password check?", options: ["Before", "After"], answer: "After" },
    { context: "Try not to share your location publicly.", question: "Does this recommend doing it or avoiding it?", options: ["Doing it", "Avoiding it"], answer: "Avoiding it" },
  ],
  "8/1": [
    { context: "June is the month when our town holds its festival.", question: "Does when introduce the time or the reason?", options: ["The time", "The reason"], answer: "The time" },
    { context: "That's the day when the parade takes place.", question: "Is the speaker identifying a day or a place?", options: ["A day", "A place"], answer: "A day" },
    { context: "June 21 is the day when our town holds its festival.", question: "Does when refer back to June 21 or to our town?", options: ["June 21", "our town"], answer: "June 21" },
  ],
  "8/2": [
    { context: "When guests arrive, they take off their shoes.", question: "Do they remove their shoes at the moment of arrival or later?", options: ["At arrival", "Later"], answer: "At arrival" },
    { context: "After everyone sits down, the host serves tea.", question: "Which happens first?", options: ["Everyone sits down", "The host serves tea"], answer: "Everyone sits down" },
    { context: "Guests stay until the host serves dessert.", question: "Do they leave before dessert?", options: ["Yes, before", "No, at dessert time"], answer: "No, at dessert time" },
  ],
  "9/1": [
    { context: "Ten years ago, the neighborhood had only one market.", question: "Past, present, or future?", options: ["Past", "Present", "Future"], answer: "Past" },
    { context: "Now residents order groceries through an app.", question: "A habit or a single event?", options: ["A habit", "A single event"], answer: "A habit" },
    { context: "Next year, the city will open a larger market.", question: "Has this happened yet?", options: ["Yes, it has", "No, not yet"], answer: "No, not yet" },
  ],
  "9/2": [
    { context: "If I complete the course, I'll qualify for an internship.", question: "Is completing the course certain?", options: ["Certain", "Possible"], answer: "Possible" },
    { context: "If I get it, I may work with an international team.", question: "Does may show a certain or a possible result?", options: ["Certain", "Possible"], answer: "Possible" },
    { context: "If I move abroad, I won't see my family as often.", question: "Will the speaker see the family more or less?", options: ["More", "Less"], answer: "Less" },
  ],
  "10/1": [
    { context: "I enjoy organizing events.", question: "Does the speaker like organizing events?", options: ["Yes, they like it", "No, they dislike it"], answer: "Yes, they like it" },
    { context: "So do I.", question: "Agreement or disagreement?", options: ["Agreement", "Disagreement"], answer: "Agreement" },
    { context: "Neither do I.", question: "Does the second speaker have the same negative feeling?", options: ["Yes, the same feeling", "No, the opposite feeling"], answer: "Yes, the same feeling" },
  ],
  "10/2": [
    { context: "I could be a park ranger because I love nature.", question: "Which part is the reason?", options: ["I could be a park ranger", "I love nature"], answer: "I love nature" },
    { context: "I wouldn't want to be a surgeon because I dislike pressure.", question: "Does the speaker want the job?", options: ["Yes, they want it", "No, they don't"], answer: "No, they don't" },
    { context: "I could never be a tour guide because I forget names.", question: "Does because introduce a cause or a contrast?", options: ["A cause", "A contrast"], answer: "A cause" },
  ],
  "11/1": [
    { context: "The Mona Lisa was painted by Leonardo da Vinci.", question: "Is the focus the painting or the painter?", options: ["The painting", "The painter"], answer: "The painting" },
    { context: "The bridge was completed in 1998.", question: "Is the person who completed it important here?", options: ["Important", "Not important"], answer: "Not important" },
    { context: "The pyramid was designed by I. M. Pei.", question: "Who did the designing?", options: ["I. M. Pei", "The pyramid"], answer: "I. M. Pei" },
  ],
  "11/2": [
    { context: "Portuguese is spoken in Brazil.", question: "Is this a general fact or a single event?", options: ["A general fact", "A single event"], answer: "A general fact" },
    { context: "Coffee is grown in Colombia.", question: "Who grows it: a named person or people in general?", options: ["A named person", "People in general"], answer: "People in general" },
    { context: "Geothermal energy is used in many homes.", question: "Is the focus the energy or the people using it?", options: ["The energy", "The people"], answer: "The energy" },
  ],
  "12/1": [
    { context: "I was driving when the storm started.", question: "Which action was already in progress?", options: ["Driving", "The storm starting"], answer: "Driving" },
    { context: "While I was waiting, the lights went out.", question: "Did the lights go out during the wait or after it?", options: ["During the wait", "After the wait"], answer: "During the wait" },
    { context: "My phone slipped while I was taking photos.", question: "Which action is longer?", options: ["Taking photos", "The phone slipping"], answer: "Taking photos" },
  ],
  "12/2": [
    { context: "I've been training for a charity race.", question: "Is the training finished?", options: ["Finished", "Still continuing"], answer: "Still continuing" },
    { context: "How long have you been learning photography?", question: "Does this ask about duration or a finished time?", options: ["Duration", "A finished time"], answer: "Duration" },
    { context: "I've been taking classes since March.", question: "Does since give a starting point or an ending point?", options: ["A starting point", "An ending point"], answer: "A starting point" },
  ],
  "13/1": [
    { context: "The documentary was fascinating.", question: "Does this describe the documentary or the viewer?", options: ["The documentary", "The viewer"], answer: "The documentary" },
    { context: "I was surprised by the ending.", question: "Does this describe a feeling or the film's quality?", options: ["A feeling", "The film's quality"], answer: "A feeling" },
    { context: "The show is relaxing and I feel relaxed.", question: "Which word describes how I feel?", options: ["relaxing", "relaxed"], answer: "relaxed" },
  ],
  "13/2": [
    { context: "a filmmaker who writes her own scripts", question: "How many filmmakers are we talking about?", options: ["One specific filmmaker", "Filmmakers in general"], answer: "One specific filmmaker" },
    { context: "a film which follows young musicians", question: "Does which refer to the film or the musicians?", options: ["The film", "The musicians"], answer: "The film" },
    { context: "the thriller that won the audience award", question: "Is the clause essential to identify the thriller?", options: ["Essential", "Extra information"], answer: "Essential" },
  ],
  "14/1": [
    { context: "It might mean she wants us to wait.", question: "How certain is the speaker?", options: ["Certain", "Not certain"], answer: "Not certain" },
    { context: "That must mean everything is fine.", question: "Weak or strong conclusion?", options: ["Weak", "Strong"], answer: "Strong" },
    { context: "It probably means she is busy.", question: "Is the speaker completely sure?", options: ["Completely sure", "Fairly sure"], answer: "Fairly sure" },
  ],
  "14/2": [
    { context: "You can take photos in the lobby.", question: "Permitted or prohibited?", options: ["Permitted", "Prohibited"], answer: "Permitted" },
    { context: "You have to leave large bags at the desk.", question: "Is it necessary or optional?", options: ["Necessary", "Optional"], answer: "Necessary" },
    { context: "You don't have to leave a small bag at the desk.", question: "Is leaving a small bag necessary?", options: ["Necessary", "Not necessary"], answer: "Not necessary" },
  ],
  "15/1": [
    { context: "What would you do if you found a wallet?", question: "Is this a real or an imagined situation?", options: ["Real", "Imagined"], answer: "Imagined" },
    { context: "If I had more free time, I'd volunteer.", question: "Do I have more free time now?", options: ["Yes, I do", "No, I don't"], answer: "No, I don't" },
    { context: "If I won, I'd invite my brother.", question: "Has the speaker won?", options: ["Yes, I have", "No, I haven't"], answer: "No, I haven't" },
  ],
  "15/2": [
    { context: "You should have backed up your files.", question: "Did the person back them up?", options: ["Yes, they did", "No, they didn't"], answer: "No, they didn't" },
    { context: "I would have contacted technical support.", question: "Did the person contact support?", options: ["Yes, they did", "No, they didn't"], answer: "No, they didn't" },
    { context: "You shouldn't have ignored the warning.", question: "Was ignoring the warning a good idea?", options: ["A good idea", "A mistake"], answer: "A mistake" },
  ],
  "16/1": [
    { context: "She asked me to submit the report.", question: "Are these the speaker's words or a report of someone else's?", options: ["Direct words", "A report"], answer: "A report" },
    { context: "He told me not to share the access code.", question: "Did he want the code shared?", options: ["Yes, he did", "No, he didn't"], answer: "No, he didn't" },
    { context: "'Could you reserve the room?' becomes 'She asked me to reserve the room.'", question: "Does the reported version keep question word order?", options: ["Question word order", "Statement word order"], answer: "Statement word order" },
  ],
  "16/2": [
    { context: "'I'm working from home today.' becomes 'She said she was working from home that day.'", question: "Why does the tense change?", options: ["The words are reported later", "The work is finished"], answer: "The words are reported later" },
    { context: "'I've finished the budget.' becomes 'He said he had finished the budget.'", question: "Which tense is used in the report?", options: ["Present perfect", "Past perfect"], answer: "Past perfect" },
    { context: "He said he would send them the following day.", question: "Does following day mean the day after the original conversation?", options: ["Yes, the next day", "No, the same day"], answer: "Yes, the next day" },
  ],
};

const createLesson = ({ unit, lesson, phrases }: LessonSeed): LessonContent => {
  const unitData = a2B1.units[unit - 1];
  const lessonData = unitData.lessons[lesson - 1];
  const leadInSlug = lessonData.title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  const lessonObjective = lessonData.description.replace(
    /^By the end of this lesson, students will be (?:better )?able to /,
    "",
  );
  const finalTask = outcomes[`${unit}/${lesson}`];
  const canDo = canDos[`${unit}/${lesson}`];
  const discuss = getReadyDiscuss[`${unit}/${lesson}`];

  const steps: readonly LessonStepData[] = [
    {
      type: "get-ready",
      slug: "get-ready",
      label: "Get ready",
      slides: [
        {
          image: `/media/images/learn/course/a2-b1/unit-${unit}/lesson-${lesson}-${leadInSlug}/get-ready/lead-in.avif?v=1`,
          audio: false,
          quote: "",
          discuss: {
            interaction: ["pairs", "teacher-class"],
            questions: [
              { prompt: discuss[0], support: [discuss[2]] },
              { prompt: discuss[1], support: [discuss[3]] },
            ],
          },
        },
      ],
    },
    {
      type: "listen",
      slug: "listen",
      label: "Listen",
      instruction: `Listen to a conversation about ${lessonData.title.toLowerCase()}.`,
      audio: "",
      dialogue: phrases.map((line, index) => [index % 2 === 0 ? "A" : "B", [line]] as const),
      questionInstruction: "Listen for gist. Choose the correct answer.",
      question: "Which topic best summarizes the conversation?",
      options: [
        lessonData.title,
        unitData.lessons[lesson === 1 ? 1 : 0].title,
        a2B1.units[unit % a2B1.units.length].lessons[0].title,
      ],
      answer: lessonData.title,
      followUpInstruction: "Listen again and answer the open questions.",
      followUp: [
        { question: `Which idea or expression introduces the ${lessonData.title.toLowerCase()} situation?`, answer: phrases[0] },
        { question: `Which response develops the information needed for ${lessonData.title.toLowerCase()}?`, answer: phrases[1] },
        { question: `Which further detail would help you complete the ${lessonData.title.toLowerCase()} task?`, answer: phrases[2] },
        { question: `What final point or result should you carry into the ${lessonData.title.toLowerCase()} task?`, answer: phrases[3] },
      ],
    },
    {
      type: "language-focus",
      slug: "language-focus",
      label: "Language focus",
      instruction: lessonObjective,
      items: phrases.map((phrase) => [
        phrase,
        `Use this language to ${lessonData.description.charAt(0).toLowerCase()}${lessonData.description.slice(1)}`,
        "Stress the key information and connect familiar words smoothly in the phrase.",
        "Notice the target structure and identify which words can change.",
        undefined,
        undefined,
      ] as const),
    },
    {
      type: "concept-check",
      slug: "check-meaning",
      label: "Check meaning",
      instruction:
        "Check the meaning in context. Choose the answer and explain which detail supports it.",
      questions: ccqs[`${unit}/${lesson}`],
    },
    {
      type: "try-it",
      slug: "try-it",
      label: "Try it",
      instruction:
        "Rebuild each sentence, say it aloud, and change one detail to prepare for the final task.",
      items: phrases.map((phrase) => {
        const answer = words(phrase);
        return { words: [...answer].reverse(), answer };
      }),
    },
    {
      type: "use-it",
      slug: "use-it",
      label: "Use it",
      instruction: finalTask,
      prompts: [
        "Round 1: follow the model. Change the people, places, times, and key details.",
        `Complete this task: ${finalTask}`,
        "Round 2: close the model, repeat the task with new information, and ask one follow-up question.",
        "After the exchange, check one target expression and one detail for accuracy.",
      ],
      model: phrases.map((line, index) => [index % 2 === 0 ? "A" : "B", line] as const),
    },
    {
      type: "can-you",
      slug: "can-you",
      label: "Your progress",
      instruction:
        "Do the final task again without the model. Check what you can do now.",
      checks: [...canDo],
    },
  ];

  return {
    level: "a2-b1",
    unit: { number: unitData.number, title: unitData.title },
    lesson: { number: lesson, title: lessonData.title },
    finalTask,
    successCriteria: [...canDo],
    celtaPlan: {
      objective: finalTask,
      evidence: `The learner completes the task and shows: ${canDo[0]}`,
      stages: [
        { name: "Lead-in", interaction: "pairs, then class", purpose: "Establish context and activate prior knowledge." },
        { name: "Listening", interaction: "individual, then pairs", purpose: "Identify the main idea and task-relevant details." },
        { name: "Clarification", interaction: "teacher-class", purpose: "Clarify meaning, form, and pronunciation selectively." },
        { name: "Accuracy practice", interaction: "individual, then pairs", purpose: "Practise the target language with decreasing support." },
        { name: "Task", interaction: "pairs", purpose: "Exchange information and reach the stated outcome." },
        { name: "Feedback and retry", interaction: "pairs", purpose: "Apply one correction in a comparable second attempt." },
      ],
      feedbackFocus:
        "Prioritize successful communication, then one recurring accuracy issue.",
    },
    steps,
  };
};

export const a2B1SkeletonLessons = Object.fromEntries(
  seeds.map((seed) => [`${seed.unit}/${seed.lesson}`, createLesson(seed)]),
) as Record<string, LessonContent>;
