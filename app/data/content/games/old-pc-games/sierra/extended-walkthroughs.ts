import { walkthrough } from "../walkthrough-factory";
import kq4ManualSearch from "./kq4-manual-search.json";
import kqManualSearch from "./kq-manual-search.json";
import sq5ManualSearch from "./sq5-manual-search.json";

export const kingsQuestIV = {
  ...walkthrough(
  "Guide Princess Rosella through Tamir, complete Lolotte's three dangerous assignments, recover Genesta's talisman, and find the magic fruit that can save King Graham.",
  "1988",
  [
    ["Arrival in Tamir", [
      "After Genesta explains the mission, explore east of the beach; catch the worm when the robin appears, take Cupid's abandoned bow at the pool, and retrieve the golden ball from beneath the bridge.",
      "Give the golden ball to the frog, kiss him, and take the crown he leaves behind; keep the crown for a later transformation puzzle.",
      "At the fisherman's house, offer the pouch of diamonds for the fishing rod, then use the rod at the pier to catch a fish.",
      "Throw the fish to the pelican, collect the whistle it drops, and use the boat to reach Genesta's island so you understand her condition and the time limit.",
    ]],
    ["Lolotte's First Quest", [
      "Visit the minstrel, give him the book, and take his lute; give the lute to Pan in exchange for his flute.",
      "At the unicorn meadow, use Cupid's bow to shoot the unicorn, then lead the gentle animal back to Lolotte's castle.",
      "Allow the guards to take Rosella to Lolotte and complete the first assignment without losing the remaining quest items.",
    ]],
    ["The Hen and Pandora's Box", [
      "Use the crown to become a frog and cross the swamp safely; enter the witches' cave, take the eye when possible, and trade it back for the scarab and hen clues.",
      "Enter the ogre's house while the family is away, hide when they return, and recover the magic hen after the ogre falls asleep.",
      "At the haunted mansion, help each ghost: recover the baby's rattle, the miser's coins, the lady's locket, and little Willy's toy horse from their graves or rooms.",
      "Take the sheet music from the chest, play it on the organ to reveal the crypt key, unlock the crypt, climb down, and recover Pandora's Box.",
    ]],
    ["Defeating Lolotte", [
      "Return the hen and Pandora's Box to Lolotte; after Edgar releases Rosella, take the hen and talisman from the castle treasury.",
      "Climb to Lolotte's bedroom and shoot her with Cupid's arrow, then escape the castle with Genesta's talisman.",
      "Return Pandora's Box to the crypt rather than leaving its evil loose in Tamir.",
      "Give the talisman to Genesta; she rewards Rosella with the magic fruit needed to save Graham.",
    ]],
    ["The Magic Fruit", [
      "Use the whistle at the shore to summon the dolphin and return to the mainland safely.",
      "Reach the cave containing the magic fruit, use the scarab against the undead guardian, and take the fruit.",
      "Return to Daventry before the twenty-four-hour limit and give the fruit to King Graham.",
    ]],
    ],
  ),
  bundleUrl: "/media/games/sierra/kings-quest-iv/kq4.jsdos?v=6",
  manualUrl: "/media/games/sierra/kings-quest-iv/kq-manual.pdf?v=2",
  manualPageCount: 20,
  manualPageOffset: 2,
  manualSearchPages: kq4ManualSearch,
};

export const kingsQuestV = {
  ...walkthrough(
  "Help King Graham pursue Mordack across Serenia, rescue helpful creatures, survive the mountains and sea, and infiltrate the wizard's castle without creating an unwinnable state.",
  "1990",
  [
    ["Serenia", [
      "After Cedric brings Graham to Crispin, take the fish from outside the town and save it for the starving eagle; never give away an item unless the recipient clearly needs it.",
      "Enter the bakery, obtain the custard pie, rescue the mouse from the cat outside the inn with the boot, and accept the grateful mouse's promise of help.",
      "Trade the silver coin for a sled, give the spinning wheel to the tailor for a cloak, and obtain the rope from the haystack after helping the ants.",
      "Give food to the hungry eagle, help the ants with the dog, and later let King Antony's ants recover the missing golden needle from the haystack.",
    ]],
    ["The Desert and Dark Forest", [
      "Cross the desert by travelling between oases, saving at each water source; enter the bandit temple and take the staff without being trapped.",
      "Use the staff at the temple door to reveal the treasure room, take only the brass bottle and coin, and leave before the door closes.",
      "In the dark forest, squeeze honey onto the ground and trap the witch with the emeralds; enter her house and collect the key, spinning wheel, and pouch.",
      "Use the key on the small door, give the elf his heart back, and accept the fine shoes that allow Graham to leave the forest.",
    ]],
    ["Mountains and Harpies", [
      "Wear the cloak before entering the freezing mountains, use the rope to cross dangerous gaps, and use the sled on the steep descent.",
      "Throw the custard pie at the attacking yeti; using the pie elsewhere creates an unwinnable game.",
      "Allow the giant eagle to carry Graham away after helping it earlier, then explore the beach and repair the boat with beeswax.",
      "On the harpy island, play the harp to calm the harpies, rescue Cedric, and take the conch shell before leaving.",
    ]],
    ["The Sea and Mordack's Island", [
      "Sail using the stars and landmarks, give the conch shell to the sea creature, and reach Mordack's island without entering the deadly whirlpool.",
      "Feed the fish to the hungry cat on the beach, then use the dead fish as needed to distract the castle creature.",
      "Enter the castle, avoid Mordack and Manannan, and locate Princess Cassima in her cell.",
      "Use the peas from the pantry to jam the machine, and cooperate with Cassima to move safely through the castle.",
    ]],
    ["The Wizard Duel", [
      "Find Mordack's laboratory and learn the transformation spell sequence before confronting him.",
      "During the duel, counter each of Mordack's forms with the correct opposing form rather than attacking randomly.",
      "Defeat Mordack, restore Castle Daventry, and reunite Graham with his family.",
    ]],
  ],
  ),
  bundleUrl: "/media/games/sierra/kings-quest-v/kq5.jsdos?v=6",
  manualUrl: "/media/games/sierra/kings-quest-v/kq-manual.pdf?v=1",
  manualPageCount: 52,
  manualPageOffset: 0,
  manualSearchPages: kqManualSearch,
};

export const policeQuestI = {
  ...walkthrough(
  "Play the original 1987 AGI version with typed commands. Follow police procedure as Sonny Bonds moves from patrol work to the undercover operation against Jessie Bains, the Death Angel.",
  "1987",
  [
    ["Briefing and Patrol", [
      "At the station, open Sonny’s locker and take the gun, ammunition, handcuffs, and briefcase. In the briefing room, inspect the pigeonholes, read the newspaper, and stand at your assigned desk for roll call.",
      "Take the patrol car keys and radio extender, then walk around the patrol car to complete its safety inspection before driving. Use the original game’s text parser and the driving controls shown in its reference card.",
      "At the accident, examine the driver, question the bystanders for the partial plate number, and radio dispatch with the information. Stay until Sergeant Dooley and Detective Hamilton arrive.",
      "When Steve calls, visit Carol’s Caffeine Castle, sit with him, and answer the telephone when Hamilton calls.",
    ]],
    ["Traffic Stops", [
      "Stop the red car after the traffic violation. Ask the driver for her license, write the ticket, have her sign it, and give her the ticket.",
      "At Carol’s, speak with Carol about the bikers, then clear them from Wino Willy’s. Speak with Marie to learn more about the Death Angel.",
      "Stop the erratic driver with the siren, request his license, administer a sobriety test, handcuff him, read his rights, and place him in the patrol car.",
      "At the jail, lock away Sonny’s gun before entering, book the prisoner, and retrieve the gun on the way out.",
    ]],
    ["Narcotics Investigation", [
      "Return to the station after the patrol shift, file the required memo, and attend Jack’s gathering at the Blue Room before reporting back for duty.",
      "After the felony arrest, search the suspect’s car and book him correctly. Read Dooley’s memo to receive the narcotics assignment.",
      "Meet Laura in the narcotics office, inspect the Hoffman file and FBI information, then obtain the warrant that keeps the suspect in custody.",
      "At the city park, coordinate the drug arrest with Laura, search and question the suspects, and book them at the jail.",
    ]],
    ["The Hotel Delphoria", [
      "Read the evidence room’s black book, speak with Marie at the jail, and investigate the body at Cotton Cove before the undercover assignment.",
      "Prepare Sonny’s disguise at the station, obtain the marked money and contact instructions, and drive the unmarked car to the Hotel Delphoria.",
      "Register at the hotel, meet Marie and the bartender, and reach the private poker game without revealing Sonny’s identity.",
      "Save between poker rounds. When the Death Angel reveals himself, keep Sonny’s cover until the planned police intervention ends the operation.",
    ]],
  ],
  ),
  bundleUrl: "/media/games/sierra/police-quest-i/pq1-ega.jsdos?v=3",
};

export const policeQuestII = {
  ...walkthrough(
    "Track escaped murderer Jessie Bains through Lytton while following homicide procedure, processing evidence, diving for a weapon, and surviving the final confrontation.",
    "1988",
    [
      ["Homicide Assignment", [
        "Report to the station, collect the homicide kit and equipment, inspect the unmarked car, and meet Keith before responding to the jail emergency.",
        "At the jail, assess the hostage scene, search the escape route, and collect the makeshift knife and other evidence without skipping documentation.",
        "Process the getaway vehicle and crime scene carefully; photograph, fingerprint, bag, and submit every relevant item.",
      ]],
      ["The River and Evidence", [
        "Follow the trail to the river, obtain the diving equipment, inspect it, and perform the required safety checks before entering the water.",
        "Use the underwater search pattern to find Bains's weapon and recover it before the air supply becomes dangerous.",
        "Return the weapon to the evidence room and use ballistics and fingerprint results to strengthen the case.",
      ]],
      ["Following Bains", [
        "Interview witnesses and Bains's associates, verify statements through the computer, and follow each new address rather than guessing.",
        "Respond to the airport lead, board the aircraft, and react correctly when Bains's plan puts passengers in danger.",
        "Render first aid when required and preserve all new evidence from the confrontation.",
      ]],
      ["Final Confrontation", [
        "Trace Bains to his final hiding place, coordinate with Keith, and approach using cover.",
        "Identify Bains before firing, survive the attack, arrest or neutralize him under correct procedure, and complete the reports.",
      ]],
    ],
  ),
  bundleUrl: "/media/games/sierra/police-quest-ii/pq2.jsdos?v=3",
};

export const policeQuestIII = {
  ...walkthrough(
  "Lead Sonny Bonds through internal discipline, traffic duty, a brutal murder investigation, gang evidence, and the pursuit of Steve Rocklin.",
  "1991",
  [
    ["First Day", [
      "Read the disciplinary form, interview Officer Morales, complete the briefing, sustain the complaint when the evidence supports it, and obtain the computer access card upstairs.",
      "Open locker 776, take the duty equipment, install batteries in the flashlight, inspect the patrol car, and respond to Aspen Falls.",
      "At the traffic collision, secure the scene, examine victims, radio for assistance, measure skid marks, photograph evidence, and complete the accident report.",
    ]],
    ["The Murder Case", [
      "At the Oak Tree Mall crime scene, photograph the body and surroundings before touching anything, then collect and label physical evidence.",
      "Interview witnesses separately, run names and vehicle details through the computer, and compare statements for inconsistencies.",
      "Use the incomplete composite features to build the suspect's face and identify Steve Rocklin, number 493027.",
    ]],
    ["Gang Investigation", [
      "Investigate the gang symbols and connect the repeated pentagram pattern to the locations on the city map.",
      "Call the reporter at 555-0707 when publicity is needed, then use incoming information to locate the next crime scene.",
      "Search the warehouse and other suspect locations systematically, using the flashlight and preserving weapons, drugs, and documents.",
    ]],
    ["Morales and Rocklin", [
      "Monitor Morales after evidence suggests corruption; document misconduct instead of confronting her without support.",
      "Follow Rocklin to the final location, request backup, use cover, and respond to armed resistance according to procedure.",
      "Secure the suspects, recover the case evidence, and finish the investigation at Lytton Police Department.",
    ]],
  ],
  ),
  bundleUrl: "/media/games/sierra/police-quest-iii/pq3.jsdos?v=5",
};

export const spaceQuestI = {
  ...walkthrough(
    "Help janitor Roger Wilco escape the Arcada, survive Kerona, recover transportation and money at Ulence Flats, and destroy the Sariens’ Star Generator. This guide follows the original 1986 game.",
    "1986",
    [
      ["Escape from the Arcada", [
        "Hide whenever Sarien footsteps are announced, talk to the dying crewman, retrieve the named data cartridge from the automated archive, and search Jerry's body for the keycard.",
        "Take the magnetic widget from the generator room, open the bay controls, use the keycard at the restricted elevator, and collect the spacesuit and survival gear.",
        "Enter the escape pod, fasten the seat belt, power the pod, engage the throttle and autonav, and escape before the Arcada explodes.",
      ]],
      ["Kerona", [
        "After crashing, unfasten the belt, take and open the survival kit, and pick up the reflective glass near the pod.",
        "Cross the desert by following the beacon while avoiding the sand creature; use the dehydrated water and supplies before Roger collapses.",
        "In the caves, use the glass to redirect the laser beam, cross the acid-drip chamber with careful timing, and accept the Keronian's task.",
        "Defeat the Orat with the explosive or by exploiting the cave environment, then return with proof to receive the skimmer.",
      ]],
      ["Ulence Flats", [
        "Sell the skimmer but keep enough value by negotiating, enter the bar, and buy a drink to learn about the Sariens and the Deltaur.",
        "Use the slot machine carefully to build enough buckazoids without triggering its fatal result; buy the navigation robot from the used-ship dealer.",
        "Purchase the ship, install the robot, and use the correct sector coordinates to reach the Deltaur.",
      ]],
      ["The Deltaur", [
        "Dock secretly, avoid guards, acquire a Sarien uniform, and use it to pass restricted areas without drawing attention.",
        "Reach the Star Generator, insert the Arcada cartridge to understand the device, and set the self-destruct sequence.",
        "Escape through the launch bay before detonation and return as the hero who stopped the Sarien weapon.",
      ]],
    ],
  ),
  bundleUrl: "/media/games/sierra/space-quest-i/sq1.jsdos?v=3",
};

export const spaceQuestII = {
  ...walkthrough(
    "Escape Vohaul's asteroid, survive Labion's swamp and hunters, infiltrate the orbital fortress, sabotage the cloning plan, and flee in an escape pod.",
    "1987",
    [
      ["Captured on Labion", [
        "Answer the wristwatch call, retrieve Roger's uniform and locker items, report to the shuttle, then search the crashed transport for the keycard after Vohaul's forces abandon you.",
        "Avoid the hovercraft patrol by hiding behind the large tree, free the trapped alien, and collect the mail-order whistle.",
        "Take a spore without letting it burst, enter the vine maze, collect the berries, and retrace the path before the maze closes around Roger.",
      ]],
      ["Swamp and Hunter", [
        "Rub the berries over Roger to repel the swamp creature, enter the deepest water, hold your breath, dive, and collect the glowing gem from the underwater cave.",
        "Cross the chasm using the dead tree, evade the beast, and use a rock and sling to disable the guard while staying behind cover.",
        "Use the keycard at the landing craft and launch by following the console sequence: power, attitude, thrusters, lever, then adjust attitude again.",
      ]],
      ["Vohaul's Asteroid", [
        "Search the utility closets for the plunger, glass cutter, toilet paper, wastebasket, lighter, overalls, and other tools while avoiding the floor waxer.",
        "Survive the retracting floor by attaching the plunger to the wall; create a wastebasket fire to bypass the obstacle near Vohaul's chamber.",
        "Cut the glass, crawl through the console vent, stop the life-support pump, use the enlarge command, and enter the jar before the effect activates.",
      ]],
      ["Escape", [
        "Search Vohaul, use the monitor and SHSR code, take and wear the oxygen mask before entering the contaminated tube.",
        "Lure the security robot away from the escape-pod bay, circle back, launch the left pod, and enter suspended animation.",
      ]],
    ],
  ),
  bundleUrl: "/media/games/sierra/space-quest-ii/sq2.jsdos?v=3",
};

export const spaceQuestIII = {
  ...walkthrough(
    "Repair the Aluminum Mallard inside a garbage freighter, evade Arnoid, decode the Two Guys' distress message, and rescue them from ScumSoft on Pestulon.",
    "1989",
    [
      ["Garbage Freighter", [
        "Use the conveyor and grabber to reach the lower chutes; retrieve the reactor, wire, ladder, and warp motivator from separate areas of the freighter.",
        "Reach the Aluminum Mallard through the giant robot head, install the reactor and wire, then use the grabber controls to drop the motivator into the ship.",
        "Run diagnostics, launch with the navigation sequence, and set course for Phleebhut.",
      ]],
      ["Phleebhut and Monolith Burger", [
        "Sell the orium gem after haggling, buy the Orat-on-a-Stick and useful clothing, then defeat Arnoid by luring him beneath the pods or into the machinery.",
        "Recover Arnoid's invisibility belt and return to the Mallard.",
        "At Monolith Burger, order food, play Astro Chicken until the hidden message appears, and decode it with the ring to learn the Two Guys are prisoners.",
      ]],
      ["Ortega", [
        "Land on Ortega, wear the thermal underwear, observe the ScumSoft team through the telescope, and take the pole and detonator after they leave.",
        "Reach the unstable generator, place the detonator, retreat by the safe path, and use the pole to cross the final hazard before the planet explodes.",
      ]],
      ["Pestulon", [
        "Wear Arnoid's belt to enter ScumSoft, take the janitor uniform, and vaporize overflowing trash as cover while moving through the building.",
        "Copy the wall portrait, obtain the keycard from Elmo's office, use both at the secure door, and free the Two Guys.",
        "Defeat Elmo in the robot fight, then operate shields and weapons to destroy the pursuing ScumSoft ships.",
      ]],
    ],
  ),
  bundleUrl: "/media/games/sierra/space-quest-iii/sq3.jsdos?v=3",
};

export const spaceQuestIV = {
  ...walkthrough(
    "Follow Roger Wilco through corrupted futures and bargain-bin pasts, rescue his younger self, defeat the sequel police, and stop Vohaul's virus inside the Super Computer.",
    "1991",
    [
      ["Xenon in Space Quest XII", [
        "Escape the sequel police in ruined Xenon, search the streets for useful items, and use the time pod before the patrol corners Roger.",
        "In Space Quest X, avoid the hostile cyborg women, obtain clothing and transportation, and retrieve the first required time code.",
      ]],
      ["Galaxy Galleria", [
        "Travel to Space Quest X: Latex Babes, enter the Galaxy Galleria, and earn or obtain enough money for the software and disguise puzzles.",
        "Use the ATM after obtaining the correct identity, visit Hz. So Good, Monolith Burger, and Software Excess, and collect the unstable PocketPal laptop battery.",
        "Buy the SQ IV hint book only as part of the in-game puzzle, note its deliberately unhelpful clues, and keep the required sales receipt and items.",
      ]],
      ["Back to Space Quest I", [
        "Travel to the Space Quest I era, blend into the monochrome setting, and locate the younger Roger before the sequel police do.",
        "Use the disguise and environmental objects to rescue Roger's younger self and recover the final time coordinates.",
      ]],
      ["The Super Computer", [
        "Return to Space Quest XII, enter the Super Computer, and navigate the security programs without touching lethal data paths.",
        "Use the PocketPal battery as the key component in defeating Vohaul's virus, rescue Roger Jr., and restore Xenon's future.",
      ]],
    ],
  ),
  bundleUrl: "/media/games/sierra/space-quest-iv/sq4.jsdos?v=1",
  saveId: "/games/sierra/space-quest-iv-v2",
};

export const spaceQuestV = {
  ...walkthrough(
  "Graduate from StarCon Academy, command the garbage scow Eureka, investigate a mutagenic waste conspiracy, rescue Beatrice, and defeat Captain Quirk.",
  "1993",
  [
    ["StarCon Academy", [
      "Complete the bridge simulator as far as possible, leave after the inevitable failure, and explore the academy for the answers and access needed for the aptitude test.",
      "Use the academy resources to improve Roger's score, pass the examination, and accept command of the SCS Eureka rather than a glamorous combat ship.",
    ]],
    ["The Eureka's Mission", [
      "Meet Flo, Droole, Cliffy, and WD-40; inspect the ship, set course for the assigned collection sites, and complete each garbage pickup correctly.",
      "At Kiz Urazgubi, investigate the strange waste, protect the crew, and bring samples aboard without spreading contamination.",
      "Visit Spacebar, gather information from the patrons, and return before the mission deteriorates further.",
    ]],
    ["Mutation Outbreak", [
      "Use the science lab to identify the mutagen, quarantine infected areas, and cooperate with Cliffy to produce a countermeasure.",
      "Rescue Ambassador Beatrice Wankmeister, give her Roger's coat when she asks, and keep her isolated from contaminated crew members.",
      "Track the Goliath and discover Captain Quirk's role in the illegal dumping operation.",
    ]],
    ["The Goliath", [
      "Board or infiltrate the Goliath, move through service routes, and avoid direct confrontation with its superior crew.",
      "Plant the device at the correct bulkhead identified in the laboratory, return to the Eureka, and coordinate the final attack.",
      "Use the garbage scow's unconventional systems to defeat Quirk, distribute the cure, and prevent the mutagen from spreading.",
    ]],
  ],
  ),
  bundleUrl: "/media/games/sierra/space-quest-v/sq5.jsdos?v=6",
  manualUrl: "/media/games/sierra/space-quest-v/sq5-manual.pdf?v=1",
  manualPageCount: 23,
  manualPageOffset: 0,
  manualSearchPages: sq5ManualSearch,
};
