import { walkthrough } from "../walkthrough-factory";

export const spaceQuestVI = {
  ...walkthrough(
    "Help Roger Wilco escape Polysorbate LX, expose the illegal immortality project, and travel inside Commander Sharpei to repair the damage before it is too late.",
    "1995",
    [
      ["Polysorbate LX", [
        "Grab the passing humanoid robot to climb out of the pavement, then look at the bike and take the ID card; use a buckazoid on the mobile photo machine and put the picture on the card.",
        "In the arcade, talk to the player leaning on the machine until he challenges you, lose twice, then visit Orion's Belt and show the ID to the group to obtain the hoses.",
        "Steal the money tray while the waitress cleans the table, then help the man in the trench coat by freezing the endodroid with nitrogen and delivering it in the ice cube tray.",
        "Find the drunk Elmo, buy him brandy, read his cheat sheet for the code ABBACACA, then enter the code in the arcade and keep pressing the new weapon button to win.",
      ]],
      ["DeepShip and the Dew Beam Inn", [
        "Pay the clerk at the Dew Beam Inn, take the key card and nail from the pole, and use the nail when the elevator traps Roger.",
        "Dance on the Pelvis poster to distract the pink alien, take his key, and study the CDs on the desk before using the computer.",
        "Rebuild the DataCorder with the correct array, plate, chip, and IRK combinations, then use the key card and swap the moddie labels for Nigel.",
        "Remove the dampening field remote from Nigel's belt, use the personal groomer on the scanner, and imprint a new data card to reach the transporter.",
      ]],
      ["Delta-Burksilon V", [
        "Use the ComPost to read messages, then explore the ship for the mop, the piston, and the med cabinet supplies while repairing the toilet.",
        "Look up the Vulgars in the entity database for the number 5551212, then use the holodeck and travel to 8-Rear to collect Sydney's arm and eye.",
        "In the shuttle bay, use the Vulgar neck pinch on the guard, disguise the food, and use the arm on the door button to escape.",
        "In the shuttle, set the fuel, catalyst, and confirmation correctly, use the eye on the lens, and repair the main crystal before landing at Polysorbate LX.",
      ]],
      ["Cyberspace and the Files", [
        "In Lab A, plug the cyberjack into the slot and follow the path outside the office, taking the screwdriver and the plank along the way.",
        "Take a number, talk to Sis Inny, and open the file drawers to build a stairway to Nigel Rancid's file and the Project Immortality records.",
        "Print the files for Dr. Beleauxs, Sharpei, Stellar Santiago, and Project Immortality, then show them to the doctor.",
      ]],
      ["Inside Sharpei", [
        "Wear the EVA suit and exit the shuttle, collect the capillaries and alveoli, and leave through the hole in the stomach while avoiding the Nanites.",
        "Use the duct tape and capillaries on the pump, the staple and celery to climb, and the feather on the throat before returning to the stomach.",
        "Ride the tapeworm after feeding it pills, collect the fingernail, paper clip, and tooth filling, then repair the silver contact and launch the ship.",
        "Use the fingernail on the tissue, defeat the Nanites with gallstones, and use the paper clip on the sparking nerves before giving the fish to Sharpei.",
      ]],
    ],
  ),
  // The bundle's AUTOEXEC must start SIERRA.EXE with -o (old resource naming),
  // as in the game's SQ6DOS.BAT, or it fails with "Error 99: ... 999.pal".
  bundleUrl: "/media/games/sierra/space-quest-vi/sq6.jsdos?v=6",
};
