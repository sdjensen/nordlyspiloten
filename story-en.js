// ============================================================
//  THE AURORA PILOT – English text
//  Lægges oven på den danske historie i story.js. Valg, kampe, ekstra og
//  varianter står i samme rækkefølge som på dansk. tjekHistorie() i
//  konsollen finder manglende tekster.
// ============================================================

window.STORY_EN = {
  titel: "The Aurora Pilot",
  undertitel: "A space adventure where YOU decide",
  intro:
    "Greenland, 3 March 1958. You are a test pilot in the Air Force, strapped into the cockpit of the Aurora, a secret rocket plane built to fly higher than any aircraft before it.\n\n" +
    "High above the ice you see northern lights unlike anything you have ever seen. They are green as glass and spin like a whirlwind. The instruments go haywire, and then everything turns white.\n\n" +
    "Roll your abilities with the dice, and find out where (and when) you have landed.",
  kapitler: [
    "Chapter 1 · Five Hundred Years Late",
    "Chapter 2 · Tycho Station",
    "Chapter 3 · The Comet Hel",
    "Chapter 4 · The Red Planet",
    "Chapter 5 · The Secret of Titan",
  ],

  genstande: {
    "Signalpistol": { navn: "Flare pistol", tekst: "An orange emergency pistol from 1958 with three shots. Not worth much against ray guns, but it makes a fine racket." },
    "Flyverjakke": { navn: "Flight jacket", tekst: "Your old leather jacket with the Air Force badge. Five hundred years old and still warm." },
    "Lommelygte": { navn: "Flashlight", tekst: "A heavy metal flashlight with fresh batteries – fresh in 1958, anyway." },
    "Nordlyskrystallen": { navn: "The Aurora Crystal", tekst: "A greenish crystal from the Aurora’s engine. It hums faintly and grows warm when you hold it." },
    "Strålepistol": { navn: "Ray gun", tekst: "A gleaming pistol with a little glass coil in the barrel. It fires a red bolt instead of bullets." },
    "Piratsignalet": { navn: "The pirate signal", tekst: "You have heard the Black Comet’s call sign: “Comet to all ships”. Now you know which frequency they use." },
    "Flyvejournalen": { navn: "Flight log", tekst: "Your own logbook from the test flight. The last page ends in the middle of a sentence." },
    "Korpsets mærke": { navn: "Corps badge", tekst: "A small silver badge with a rocket and a star. You are officially a member of the Defence Corps." },
    "Blochs advarsel": { navn: "Bloch’s warning", tekst: "Professor Bloch: “The crystal can open a gate through time. If it gets into Vex’s machine, he can travel wherever he wants.”" },
    "Navigationschippen": { navn: "Navigation chip", tekst: "A small chip from a pirate robot. It knows a secret way in through the ice of the comet Hel." },
    "Kometens kurs": { navn: "The comet’s course", tekst: "Rask confessed it: the Black Comet’s base lies inside the comet Hel, which is right now streaking past Jupiter." },
    "Miras gæld": { navn: "Mira’s debt", tekst: "The smuggler Mira Kask owes you a favour. Or so she says." },
    "Fangernes hjælp": { navn: "The prisoners’ help", tekst: "The freed prisoners are waiting for your signal. When you give it, they will storm in." },
    "Saboteret reaktor": { navn: "Sabotaged reactor", tekst: "You have swapped three cables in Vex’s reactor. His machine is running at half power." },
    "Skjoldbælte": { navn: "Shield belt", tekst: "A belt that can make a shield of blue light. The battery is good for one shot." },
    "Månekaffe": { navn: "Moon coffee", tekst: "A flask of strong black coffee from Tycho Station. It tastes of iron." },
    "Skårsporeren": { navn: "Shard tracker", tekst: "Professor Bloch’s little device with a needle that points towards crystal shards. It beeps faster the closer you get." },
    "Brevet hjem": { navn: "Letter home", tekst: "A letter to your parents in 1958. You don’t know if it will ever arrive. But writing it helped." },
    "Fotografiet af Karen": { navn: "Photograph of Karen", tekst: "An old photograph from 1958: Lieutenant Karen Lund, your best friend and wingman, in front of her plane Raven 2." },
    "Billedet på muren": { navn: "The picture on the wall", tekst: "An ancient Martian painting of a woman in a flight jacket in front of a plane with the number 2 on its tail." },
    "Sandkortet": { navn: "Sand map", tekst: "Tolo’s map of the Sand Sea, drawn on a piece of hide. It shows where the storms come from." },
    "Marsskåret": { navn: "The Mars shard", tekst: "A shard of the Aurora Crystal, as big as a thumb. It glows and always wants to go the same way: towards Saturn." },
    "Karens krystal": { navn: "Karen’s crystal", tekst: "The crystal from Karen’s plane, Raven 2. It has slept for 48 years, but now it is humming again." },
    "Kanalfrugt": { navn: "Canal fruit", tekst: "A purple fruit from the canals of Mars. It tastes of pear and pepper." },
    "Nødration": { navn: "Emergency ration", tekst: "A tin from the Aurora’s survival kit. Corned beef from 1958 – against all odds still edible." },
    "Medipen": { navn: "Medipen", tekst: "A small silver pen from the future. Press it to your skin, and your wounds close." },
  },

  foelgesvende: {
    "OTTO": { navn: "OTTO", tekst: "A hovering robot of brass, round as a bowling ball, with a single blue eye. Built to collect scrap. Talks far too much.", handling: "OTTO fires a little blue spark at the enemy" },
    "Strand": { navn: "Strand", tekst: "Captain Ilya Strand of the Defence Corps. She shoots faster than she talks.", handling: "Strand fires a red bolt" },
    "Tolo": { navn: "Tolo", tekst: "A tall Martian with copper-coloured skin and a long cloak. He knows the Sand Sea better than anyone.", handling: "Tolo swings his long desert staff" },
    "Mira": { navn: "Mira", tekst: "The smuggler Mira Kask. She cheats at cards and fights with an electric staff.", handling: "Mira strikes with her electric staff" },
  },

  praestationer: {
    otto: { titel: "A friend made of brass", tekst: "Let OTTO come with you." },
    krystal: { titel: "Heart of the engine", tekst: "Found the Aurora Crystal in the wreck." },
    luftkamp: { titel: "Still a pilot", tekst: "Won your first dogfight in the year 2458." },
    antik: { titel: "Genuine antique", tekst: "Sold your 1958 flashlight as a museum piece." },
    forraeder: { titel: "The traitor", tekst: "Unmasked the traitor in the Defence Corps." },
    befrier: { titel: "The prisoners’ hero", tekst: "Freed the prisoners inside the comet." },
    sabotoer: { titel: "Saboteur", tekst: "Sabotaged Vex’s reactor." },
    vex: { titel: "The Admiral’s fall", tekst: "Defeated Admiral Vex." },
    hjem: { titel: "Home to 1958", tekst: "Flew through the time gate and came home." },
    bliv: { titel: "Pilot of the future", tekst: "Closed the time gate forever and stayed in the year 2458." },
    tolo: { titel: "Friend of the desert", tekst: "Got the Martian Tolo as your guide through the Sand Sea." },
    muren: { titel: "The picture on the wall", tekst: "Found traces of Raven 2 in the ruins of Mars." },
    skaar: { titel: "The first shard", tekst: "Found the crystal shard on Mars." },
    karen: { titel: "Old friends", tekst: "Found your wingman Karen Lund after 500 years – or 48." },
    barnebarn: { titel: "Grandmother’s boy", tekst: "Let Karen talk sense into her grandson." },
    ringene: { titel: "The promise of the rings", tekst: "Destroyed both crystals in the rings of Saturn." },
    brevet: { titel: "A letter to 1958", tekst: "Sent a letter home with Karen." },
  },

  afsnit: {
    1: {
      kapitel: "Chapter 1 · Five Hundred Years Late",
      billedtekst: "The Aurora lies wrecked among the ruins",
      tekst:
        "You wake with the taste of blood in your mouth. The cockpit glass is cracked, and outside the sky is orange. The Aurora lies on her belly in a crater, and all around you rise the ruins of buildings, covered in creepers that glow faintly in the dusk.\n\n" +
        "The clock on the instrument panel has stopped. The radio crackles. And on the other side of the glass something round and shiny is hovering, with a single blue eye looking straight at you. It knocks on the glass. Politely.",
      valg: ["Open the cockpit and see what it is", "Stay put and listen to the radio"],
    },

    2: {
      billedtekst: "OTTO the scrap robot",
      tekst:
        "The cockpit opens with a hiss. The round thing floats back and bows in mid-air. “Good evening! I am OTTO, scrap collector third class. Forgive me for knocking, but you are sitting in my scrap.”\n\n" +
        "It looks at your jacket and blinks. “Air Force? I have only read about that in the museum. I believe you are running a little late. It is the year 2458, and you are in the ruins of old Copenhagen.”\n\n" +
        "It points a little pincer at the sky. High above the ruins, a whole city of glass and gold floats among the clouds. “Nova Hafnia. That is where people like you belong. Down here there are scrap vultures, and they are not polite.”",
      ekstra: [
        "When you tell it about the voice on the radio, OTTO’s eye shrinks to a tiny dot. “The Black Comet? Here? Then we had better hurry.”",
      ],
      valg: ["Ask OTTO to show you the way to the city in the clouds", "Search the wreck of the Aurora first"],
    },

    3: {
      tekst:
        "You turn the radio’s dial. Between the howling and the crackle a voice appears, cold and smooth as ice.\n\n" +
        "“Comet to all ships. A craft of unknown type has come down in ruin zone seven. Its engine is emitting aurora radiation. Find it before the Defence Corps does. Admiral Vex wants it intact.”\n\n" +
        "The voice fades. On the other side of the glass, the round thing knocks again, a little more impatiently.",
      valg: ["Open the cockpit"],
    },

    4: {
      billedtekst: "The Round Tower and the light lift",
      tekst:
        "You make your way through streets where trees grow out of old trams. Then suddenly you are standing in front of a tower you recognise: the Round Tower. It is black with age, but it still stands, and from its top a column of blue light shoots up towards the city in the clouds.\n\n" +
        "At the foot of the tower stands a guard in silver armour with a ray gun in her hand. “Halt,” she says. “The light lift is for citizens of Nova Hafnia only. Where is your pass?”",
      ekstra: [
        "OTTO hides behind your shoulder. “She doesn’t like scrap collectors,” it whispers.",
      ],
      valg: ["Explain who you are and where you come from", "Show her the Aurora Crystal", "Ask OTTO to trick the lift’s lock"],
    },

    5: {
      billedtekst: "A scrap vulture attacks",
      tekst:
        "You climb down into the wreck. The survival kit is still there, and behind the engine’s shattered cowling sits a green crystal that was never on the blueprints. It hums when you touch it, and it is warm as a cup of coffee.\n\n" +
        "You have only just slipped it into your pocket when a shadow falls across the crater. A huge bird of rusty metal lands on the Aurora’s tail. It has knives instead of feathers, and it screams like a chainsaw.",
      kamp: ["Scrap vulture"],
      flygt: "Run away from the wreck",
      valg: ["Hurry away from the crater before more of them come"],
    },

    6: {
      billedtekst: "Pirates of the Black Comet",
      tekst:
        "The guard raises her pistol. But before she can say more, the sky is torn open by a howling sound. A black spaceship with a tail of red flame screams over the ruins, and two figures leap down from it on rocket boots.\n\n" +
        "“Pirates!” shouts the guard, diving for cover. One of the pirates lands right in front of you, a black comet emblem on his helmet and a ray gun that is already glowing.",
      kamp: ["Comet pirate"],
      valg: ["Grab the pirate’s ray gun and run into the light"],
    },

    7: {
      billedtekst: "Nova Hafnia among the clouds",
      tekst:
        "You step into the blue column, and the ground vanishes beneath you. You float upwards like a feather, past the black top of the Round Tower, past the clouds, and then the city spreads out before you.\n\n" +
        "Nova Hafnia is built of glass and gold. Spires and domes hang in the air, linked by bridges that seem to be made of light. Little rocket ships buzz between the towers like bees, and somewhere an orchestra is playing music you have never heard before.",
      varianter: [
        "You snatch the pirate’s pistol from the ground and leap into the blue column while the guard fires at the other pirate. The ground vanishes beneath you, and you float up past the black top of the Round Tower and through the clouds.\n\n" +
        "Nova Hafnia is built of glass and gold. Spires and domes hang in the air, linked by bridges that seem to be made of light. Little rocket ships buzz between the towers like bees. But far below you, smoke is rising from the ruins.",
      ],
      valg: ["Step out onto the landing platform"],
    },

    8: {
      billedtekst: "Captain Ilya Strand",
      tekst:
        "On the landing platform a woman in a white uniform with a red stripe down the sleeve is waiting. She has short silver-grey hair and a scar over one eyebrow. “Captain Ilya Strand, Defence Corps,” she says. “We saw your craft come down. And I have seen it before – in the history books.”\n\n" +
        "She looks at you as if you were a ghost. “The Aurora. Vanished over Greenland in 1958. You should have been dead for five hundred years.”\n\n" +
        "Then the sirens begin to wail. Over the edge of the city three black ships appear with red tails of flame. “The Black Comet,” Strand says through her teeth. “They’ve come for you.” She points to a small silver fighter. “Can you still fly, pilot?”",
      ekstra: [
        "The crystal in your pocket suddenly turns burning hot. Strand sees it glowing through the fabric, and her eyes widen. “So that’s why they want you.”",
        "“I know their frequency,” you say. Strand nods slowly. “Then we can hear what they say to each other. Good.”",
      ],
      valg: ["“Can I fly?” Jump into the fighter"],
    },

    9: {
      billedtekst: "Dogfight over Nova Hafnia",
      tekst:
        "The fighter is lighter than anything you have ever flown. It obeys before you have almost finished the thought. You streak out between the towers with Strand in your headset and a pirate right on your tail.\n\n" +
        "He fires red bolts after you. You pull up, roll over and end up behind him. Old habits live in your fingers. Now you are the hunter.",
      ekstra: [
        "In your headset you hear the pirates shouting to each other on their own frequency. You know exactly which way he will turn.",
      ],
      kamp: ["Comet fighter"],
      valg: ["Head back to the landing platform"],
    },

    10: {
      billedtekst: "Admiral Vex on the screen",
      tekst:
        "The pirate fighter spins down towards the ruins in a cloud of smoke, and the two other ships turn and flee. When you land, half of Nova Hafnia is standing on the platform, applauding.\n\n" +
        "Strand shakes your hand. “Not bad for a pilot of five hundred.” But then every screen in the city flickers at once, and a face appears: a man in a black cloak, with silver-white hair and a smile without warmth. “Admiral Vex of the Black Comet,” he says. “Welcome to the future, pilot. You have something that belongs to me. I am coming to collect it.”\n\n" +
        "The screens go black. Strand looks at you. “Welcome to the Defence Corps,” she says quietly. “It looks like you’re going to need us. And we’re going to need you.”",
      ekstra: [
        "OTTO floats down onto your shoulder. “I have decided that I am no longer a scrap collector,” it says. “I am now a pilot’s assistant. It sounds better.”",
      ],
      slutnavn: "Welcome to the future",
      fortsaet: "Continue to chapter 2: Tycho Station",
    },

    // ================= CHAPTER 2 · TYCHO STATION =================

    101: {
      kapitel: "Chapter 2 · Tycho Station",
      billedtekst: "Professor Bloch and the crystal",
      tekst:
        "Three weeks have passed. You have learned to fly the Corps’ fighters, to eat food that comes out of a wall, and not to fall off the bridges of light. Strand has pinned a small silver badge to your jacket. “That makes it official,” she said. “You’re one of us.”\n\n" +
        "Today you are standing in Professor Halvard Bloch’s laboratory. The old scientist has white hair that sticks out in every direction and spectacles with four lenses. In the middle of the room the Aurora Crystal floats in a cone of light.\n\n" +
        "“It isn’t from your engine,” says Bloch. “It was created the moment you flew into the northern lights. It is a piece of time itself. And Admiral Vex’s ships have been seen around the Moon, buying parts for a machine. A very large machine.”\n\n" +
        "Strand opens a folder. “At Tycho Station on the Moon there’s a smuggler, Mira Kask. She has sold parts to Vex. We fly up there in disguise and find out where his base is.”",
      ekstra: [
        "“We recovered the wreck of your plane,” Bloch adds. “The crystal was behind the engine cowling. You had better look after it. It wants to be with you.”",
        "OTTO circles the crystal, admiring its reflection. “I have polished myself for the occasion,” it says.",
      ],
      valg: ["Ask the professor what the crystal can do", "Board the freighter Sparrow"],
    },

    103: {
      tekst:
        "Bloch takes off his spectacles and rubs his eyes. “The crystal can open a gate through time. It opened one when you flew into the northern lights, and it closed behind you.”\n\n" +
        "He looks at you gravely. “If it gets into the right machine, it can open the gate again, any time and anywhere. Perhaps back to 1958.” He hesitates. “Perhaps you could go home. But if Vex gets it, he can travel back to a time when nobody has ray guns. He could conquer the whole past.”\n\n" +
        "He hands you a small flask. “Coffee. You’ll need it.”",
      valg: ["Board the freighter Sparrow"],
    },

    102: {
      billedtekst: "The Sparrow on its way to the Moon",
      tekst:
        "The Sparrow is an old freighter with dents in the hull and a coffee machine that sounds like a cow. Strand has put on a leather jacket and tied a red scarf over her hair, so she looks like a smuggler. You are at the controls.\n\n" +
        "Halfway to the Moon the alarm howls. A rain of rocks is coming at you, some as small as peas, others as big as houses. “Meteors!” shouts Strand. “You’re the pilot!”",
      valg: ["Steer through the meteor shower"],
    },

    105: {
      tekst:
        "You turn, roll and turn again, but a rock the size of a refrigerator hits the hull. The Sparrow shudders, and you bang your head on the instrument panel. Strand puts out a small fire with her jacket.\n\n" +
        "“Not bad,” she says, coughing. “We’re still alive.”",
      valg: ["Land on the Moon"],
    },

    104: {
      billedtekst: "Tycho Station in the lunar crater",
      tekst:
        "Tycho Station lies down in a great crater under a dome of glass. Inside there is noise and light everywhere: neon signs, stalls, robots selling fried space snails, and people from all over the solar system with helmets under their arms.\n\n" +
        "“Mira Kask always sits in the Red Planet cantina,” Strand says quietly. “But we have time before she finishes her card game. Keep your eyes open. Vex has ears everywhere here.”",
      ekstra: [
        "OTTO is already halfway into a shop with a sign that says ROBOT PARTS – USED AND NEARLY USED.",
      ],
      valg: ["Go straight to the Red Planet cantina", "Look around the market", "Follow OTTO into the robot shop"],
    },

    107: {
      tekst:
        "The market is a jumble of stalls. A man with three eye patches is selling medipens. A robot with six arms is selling shield belts that “almost never explode”. And behind a counter of glass cases sits a small, round antiques dealer, staring at your flashlight.\n\n" +
        "“Is that …” He reaches out with trembling fingers. “Is that a genuine twentieth-century flashlight? With batteries? I’ll give you eight credits for it!”",
      valg: ["Sell the flashlight to the antiques dealer", "Buy a medipen (3 credits)", "Buy a shield belt (5 credits)", "Move on to the Red Planet cantina"],
    },

    108: {
      tekst:
        "The antiques dealer takes the flashlight in both hands, as if it were made of gold. He switches it on and off three times and claps his hands. “This belongs in a museum!”\n\n" +
        "He counts eight credits onto the counter. You have never sold anything so easily.",
      valg: ["Look around the market again"],
    },

    110: {
      tekst: "The man with three eye patches puts a silver pen in your hand. “Press it to your skin when it hurts,” he says. “And it will hurt, out here.”",
      valg: ["Look around the market again"],
    },

    111: {
      tekst: "The six-armed robot buckles the belt around your waist. “Press the buckle and the shield comes on,” it says. “Good for one shot. Maybe two. No guarantee.”",
      valg: ["Look around the market again"],
    },

    109: {
      billedtekst: "The old robot in the shop",
      tekst:
        "The shop is full of arms, legs, heads and wheels in great heaps. Behind the counter sits an old robot, as rusty as an old bicycle. It and OTTO blink at each other with their eyes for a long time. Apparently that is how robots gossip.\n\n" +
        "At last OTTO floats back to you with a small chip in its pincer. “My new friend says a pirate robot sold this last week to buy oil. It has a map of a secret way in through the ice of a comet. Which comet, it didn’t know.”",
      valg: ["Go to the Red Planet cantina", "Look around the market"],
    },

    106: {
      billedtekst: "The Red Planet cantina",
      tekst:
        "The Red Planet is dark and smoky. A robot plays jazz on a piano without keys, and behind the bar stands a bartender with green skin and four arms. In a corner sits a woman with short black hair, a gold ring in her ear and an electric staff leaning against her chair. She is playing cards with three miners, and winning.\n\n" +
        "“Mira Kask,” whispers Strand. “Let me do the talking – no, wait. She knows my face. You’ll have to do it.”\n\n" +
        "Mira looks up as you sit down. “New face,” she says. “And a jacket from a museum. What do you want?”",
      valg: ["Pay her for information about Vex (5 credits)", "Talk to her and win her trust", "Challenge her to a game of cards for the information"],
    },

    114: {
      tekst:
        "The cards slide across the table. Mira cheats – you see an ace disappear up her sleeve – but you cheat better. You learned that in the barracks in 1958, where nobody had anything else to do in winter.\n\n" +
        "Mira looks at your cards and laughs out loud. “Nobody has beaten me in two years. Fine. You get what you want. And I owe you one.”",
      valg: ["Hear what she knows about Vex"],
    },

    112: {
      billedtekst: "Brawl in the cantina",
      tekst:
        "Mira shrugs. “I don’t sell to people I don’t know.” But two men at the bar have turned around. They have black comet emblems on their jackets. “That’s him,” says one. “The one from 1958. The Admiral pays well for him.”\n\n" +
        "Chairs fly. Strand is already up with her pistol. Mira grabs her electric staff. “Not in MY cantina!” she shouts.",
      kamp: ["Comet pirate", "Comet pirate with a knife"],
      valg: ["Look at Mira as the smoke clears"],
    },

    113: {
      tekst:
        "Mira puts down her cards. “Vex has been buying parts from me for half a year. Magnets. Cooling pipes. A ring of metal thirty metres wide. He said it was for a gate.” She looks at you. “And then he wanted to know everything about some northern lights over Greenland five hundred years ago. I thought he was mad.”\n\n" +
        "“Where is his base?” asks Strand. Mira shakes her head. “He doesn’t say. But his people always come back with ice on their boots. And somebody in your Corps tells him everything you do. How else do you think he knew you were coming?”\n\n" +
        "At that moment every light in the cantina goes out. Through the window you see black figures on rocket boots landing on the roof of the market.",
      ekstra: [
        "“I know a way out,” Mira whispers. “Follow me.” She grabs her staff and comes with you.",
      ],
      valg: ["Escape through the old ice mines under the station", "Run straight for the docks and the Sparrow"],
    },

    115: {
      billedtekst: "The ice mines beneath the Moon",
      tekst:
        "Beneath the station lie the old mines, where people once cut ice out of the Moon for drinking water. The tunnels are cold, silent and completely dark, and the ice on the walls glitters like glass.\n\n" +
        "Strand switches on her helmet lamp, but it flickers and dies. “The cold,” she mutters. Somewhere ahead of you, you hear water dripping into a chasm you cannot see.",
      valg: ["Switch on your old flashlight", "Let OTTO light the way with its blue eye", "Carry on in the dark and hope for the best"],
    },

    118: {
      tekst:
        "The floor disappears beneath you. You slide down a wall of ice and land hard on a ledge far below. Everything hurts.\n\n" +
        "Strand throws down a rope. It takes a long time to climb back up, and when you finally stand beside her, you are shaking with cold.",
      valg: ["Carry on towards the docks"],
    },

    116: {
      tekst:
        "You run through the market with Strand right behind you. Stalls topple, and a robot shouts after you because you trod on its foot. At the docks stands the Sparrow, but in front of it stands a three-metre guard robot with cannons instead of arms. It is painted black with a red comet emblem.\n\n" +
        "“Access denied,” it says, in a voice like an empty barrel.",
      kamp: ["Pirate guard robot"],
      flygt: "Run back and take the route through the ice mines",
      valg: ["Run to the Sparrow"],
    },

    117: {
      billedtekst: "Lieutenant Rask and the betrayal",
      tekst:
        "At the Sparrow’s ramp stands a young man in the Corps’ white uniform: Lieutenant Rask, Strand’s own second-in-command. You have eaten breakfast with him every day for three weeks.\n\n" +
        "He has a pistol in his hand, and it is pointing at Strand. “Sorry, captain,” he says. “But Admiral Vex pays better than the Corps. And he promised me a whole country in the past.” He holds out his other hand to you. “The crystal. Now. Or she dies.”",
      valg: ["Give him the crystal", "Leap at him before he can shoot", "Give OTTO a small nod", "Call for Mira"],
    },

    119: {
      tekst:
        "You place the crystal in Rask’s hand. He smiles, backs into a small pirate fighter and is gone before Strand is back on her feet.\n\n" +
        "Four days later a green gate opens out in space, and the Black Comet flies through it. On Earth whole cities vanish and are replaced by others. The history books rewrite themselves. And in the new history, nobody has ever heard of a test pilot from 1958.",
      slutnavn: "Time belongs to Vex",
    },

    120: {
      tekst: "You hurl yourself forward. Rask’s shot whizzes past your ear and burns a black hole in the Sparrow’s hull. Then you are rolling across the ramp together.",
      kamp: ["Lieutenant Rask"],
      valg: ["Make him talk"],
    },

    121: {
      tekst: "A blue spark or an electric staff – Rask never sees it coming. He staggers, the pistol flies from his hand, and you are on him before he can grab it again.",
      ekstra: [
        "OTTO switches its eye to full power, straight into Rask’s face.",
        "Mira appears behind him with her staff. “Hello, darling,” she says.",
      ],
      kamp: ["Lieutenant Rask (dazzled)"],
      valg: ["Make him talk"],
    },

    122: {
      tekst:
        "Rask sits tied to a chair in the Sparrow’s cargo hold. He no longer looks so cocky. “Vex’s base is inside the comet Hel,” he mutters. “It’s hollow inside, like an apple without a core. Right now it’s passing Jupiter. He has built a gate in there – a huge ring. It only needs one thing.”\n\n" +
        "He looks at your pocket, where the crystal is glowing. “He’ll come for you whatever you do. He has waited his whole life for that stone.”",
      ekstra: [
        "OTTO plugs the navigation chip into the ship’s computer. A map of a comet lights up, with a thin red line in through the ice. “The comet Hel,” says OTTO. “That was the one the chip knew.”",
      ],
      valg: ["Fly home to Nova Hafnia"],
    },

    123: {
      billedtekst: "Earth rising over the Moon",
      tekst:
        "The Sparrow lifts off from Tycho Station with a hole in the hull and a traitor in the hold. Over the edge of the Moon the Earth rises, blue and white, and you think that somewhere down there, five hundred years away, your parents are still waiting for a letter.\n\n" +
        "Strand sits down beside you in the cockpit. “Now we know where he is,” she says. “So now we go and get him.”",
      ekstra: [
        "Mira sits at the back, shuffling cards. “I’m coming,” she says. “Vex owes me money for a thirty-metre ring.”",
      ],
      slutnavn: "The traitor on the Moon",
      fortsaet: "Continue to chapter 3: The Comet Hel",
    },

    // ================= CHAPTER 3 · THE COMET HEL =================

    201: {
      kapitel: "Chapter 3 · The Comet Hel",
      billedtekst: "The Corps fleet on its way to Jupiter",
      tekst:
        "The whole Defence Corps fleet is on its way to Jupiter: twelve silver fighters, two great cruisers and the Sparrow, limping along behind with a new piece of metal welded over the hole in its hull.\n\n" +
        "Ahead of you Jupiter grows, huge and striped like a giant marble. And in front of Jupiter streaks the comet Hel, a mountain-sized lump of ice and rock with a tail of white light thousands of kilometres long.\n\n" +
        "Strand stands at the chart table. “We can attack head-on with the fighters,” she says. “Or we can try to sneak in. It’s your crystal Vex wants. So it’s your call, pilot.”",
      ekstra: [
        "OTTO has painted a small Corps badge on its brass. It is a little crooked.",
        "Mira sits on the chart table, swinging her legs. “I know the pirates’ hangar. If you can just get in there without being shot to pieces.”",
      ],
      valg: ["Lead the fighters in a head-on attack", "Sneak in aboard a captured pirate shuttle", "Follow the navigation chip’s secret way through the ice"],
    },

    202: {
      billedtekst: "The battle at the comet Hel",
      tekst:
        "The comet’s ice opens like a mouth, and black pirate fighters pour out of it by the hundred. Space fills with red and blue bolts. Two pirate fighters latch onto your tail, and you hear Strand shouting in your headset: “Behind you! Behind you!”",
      kamp: ["Comet fighter", "Comet fighter"],
      valg: ["Dive towards the comet’s surface"],
    },

    203: {
      tekst:
        "The shuttle is small and smells of burnt oil. You steer it calmly towards the comet, as if you belonged there. Then the radio crackles.\n\n" +
        "“Shuttle seven, this is Hel control. You’re home early. Give the password.”",
      valg: ["Answer with the pirates’ own call sign", "Bluff your way through"],
    },

    204: {
      tekst:
        "The chip shows a crack in the ice so narrow that you have to tip the fighter on its side to get through. Walls of ice rush past a few metres from the wings, and somewhere far inside you glimpse a faint green light.",
      valg: ["Hold your course perfectly steady"],
    },

    205: {
      billedtekst: "Crash-landing on the comet",
      tekst:
        "Something hits your wing, and the fighter spins down towards the comet. You land in a cloud of ice, slide a hundred metres on your belly and stop right in front of a great steel gate. You’ve done this before, you think. It doesn’t get any more fun.\n\n" +
        "You climb out in your spacesuit. The gate slides open, and a guard in black armour steps out with his pistol drawn.",
      kamp: ["Comet guard"],
      valg: ["Go in through the gate"],
    },

    206: {
      billedtekst: "The hangar inside the comet",
      tekst:
        "You land in an enormous hangar carved out of the comet itself. The ice walls are lined with black pirate ships, and mechanics are running between them. Nobody looks at you twice. Inside the comet it is warm, and the air hums.",
      ekstra: [
        "“The corridor on the left goes to the prison,” whispers Mira. “The one on the right goes to the reactor. And the one straight ahead goes to Vex.”",
      ],
      valg: ["Slip into the corridors"],
    },

    207: {
      tekst:
        "The corridors inside the comet are carved out of blue ice and braced with black steel girders. Signs on the walls show the way: PRISON to the left, REACTOR to the right, and straight ahead a wide passage towards a green light that pulses like a heart.",
      valg: ["Head for the prison", "Head for the reactor", "Go straight ahead towards the green light"],
    },

    208: {
      billedtekst: "The prisoners in the comet’s jail",
      tekst:
        "The prison is a long row of cells with doors of blue light. Behind them sit miners, Corps pilots and traders who wouldn’t sell to Vex. They stand up when they see you.\n\n" +
        "But at the control panel sits a guard with his feet up. Suddenly he is very busy.",
      kamp: ["Prison guard"],
      valg: ["Switch off the cell doors"],
    },

    210: {
      tekst:
        "The doors of light blink and vanish. The prisoners stream out, and a big miner with a beard down to his belt shakes your hand. “We’ve waited a long time for this,” he says. “Give us a sign when you’re facing Vex. Then we’ll come.”\n\n" +
        "A Corps pilot slips you a medipen. “From the guard’s drawer,” she says. “He won’t be needing it.”",
      valg: ["Go back to the corridors"],
    },

    209: {
      billedtekst: "Vex’s reactor",
      tekst:
        "The reactor fills an entire cavern. It is a sphere of glass as tall as a house, with a bolt of lightning coiling around inside it. Thick cables run from it towards the green light.\n\n" +
        "In front of the control panel patrols a robot with four legs and a head like a cannon.",
      valg: ["Sneak past the robot", "Attack the robot"],
    },

    213: {
      tekst: "The robot swings its cannon head towards you and wails an alarm. There’s no way around it now.",
      kamp: ["Reactor robot"],
      valg: ["Go over to the control panel"],
    },

    212: {
      tekst:
        "The control panel is full of buttons and levers, but the thick cables behind it are easy to understand. You have been putting engines together since you were twelve. You swap three cables so they send the power round in a circle.\n\n" +
        "The lightning in the glass sphere grows weaker, and far away the green light flickers.",
      valg: ["Go back to the corridors"],
    },

    211: {
      billedtekst: "The time gate",
      tekst:
        "The passage ends in a hall as big as a cathedral. In the middle stands a ring of black metal, thirty metres wide, and inside the ring a green light swirls, exactly like the northern lights over Greenland. Through the light you can see ice. White, endless ice under a blue sky. And a small plane just disappearing over the horizon.\n\n" +
        "In front of the gate stands Admiral Vex in his black cloak. “Pilot,” he says calmly. “I have been waiting for you. You know what you are looking at? That is 1958. Give me the crystal, and I will open the gate fully. You can go home. And I … I will simply take a little piece of the past for myself.”",
      ekstra: [
        "The green light flickers and stutters. Vex casts an irritated glance up at the ceiling.",
        "You remember Professor Bloch’s words: if Vex gets the crystal, he can conquer the whole past.",
      ],
      valg: ["Give Vex the crystal", "Give the prisoners the signal", "Attack while the gate is flickering", "Draw your pistol and attack Vex"],
    },

    214: {
      billedtekst: "The duel with Admiral Vex",
      tekst:
        "Vex throws off his cloak. Beneath it he wears armour of black chrome, and in his hand is a long, glowing staff. He is faster than you thought a man his age could be.",
      kamp: ["Admiral Vex"],
      valg: ["See what is happening to the gate"],
    },

    215: {
      billedtekst: "The duel with Admiral Vex",
      tekst:
        "Vex throws off his cloak and draws a long, glowing staff. But he is no longer the only one in charge.",
      ekstra: [
        "You raise your hand, and from every corridor the prisoners pour in with spanners, chairs and stolen pistols. Vex’s guards suddenly have their hands full.",
        "The gate stutters and sparks, and every time it blinks, Vex loses his balance for a moment.",
      ],
      kamp: ["Admiral Vex (hard-pressed)"],
      valg: ["See what is happening to the gate"],
    },

    216: {
      tekst:
        "Vex’s staff flies through the air and disappears into the green light. The Admiral is on his knees. “You don’t understand,” he hisses. “That gate is your only way home.”\n\n" +
        "He is right. The gate hums louder and louder, and the whole comet begins to shake. Blocks of ice fall from the ceiling. Strand grabs your arm. “It’s going unstable! We have to get out – NOW!”\n\n" +
        "In your pocket the crystal is burning. You know what it can do. Throw it into the gate, and the gate will close forever. Hold it tight and run into the light, and perhaps you will get home.",
      valg: ["Throw the crystal into the gate and close it forever", "Run into the green light with the crystal"],
    },

    217: {
      tekst:
        "Vex takes the crystal and sets it in a holder in the middle of the ring. The gate flares with a green light so bright that you have to cover your eyes. “Thank you, pilot,” he says. “Give my regards to 1958.”\n\n" +
        "He walks into the light with his whole fleet behind him. And somewhere far back in time, over the white ice of Greenland, history begins to rewrite itself.",
      slutnavn: "The Admiral’s past",
    },

    218: {
      billedtekst: "The time gate closes",
      tekst:
        "You throw the crystal. It vanishes into the light, and for a moment you see the ice of Greenland one last time. Then the gate snaps shut with a bang that can be heard throughout the comet.\n\n" +
        "You run. Behind you the ice ceiling collapses, and you reach the Sparrow in the very last second. From space you watch the comet Hel break into a thousand pieces that shine like shooting stars in front of Jupiter. Vex and his fleet are gone with it.\n\n" +
        "Strand puts a hand on your shoulder. “You could have gone home.” You look out at the stars. “I’m a pilot,” you say. “And there’s a lot more to fly in out here.”",
      ekstra: [
        "OTTO floats up in front of you. “Good,” it says. “I had no wish to live in a time without robots.”",
        "Mira is already working out how much the pirates’ ships will sell for.",
      ],
      slutnavn: "Pilot of the future",
      fortsaet: "Continue to chapter 4: The Red Planet",
    },

    219: {
      billedtekst: "Home to 1958",
      tekst:
        "You run into the light. Behind you Strand shouts your name, and then everything is green and silent.\n\n" +
        "You wake up in the snow. The sky is blue, the air so cold it hurts your nose, and far away you hear the engine of a rescue plane. In your hand lies the crystal, grey and dead now, like an ordinary stone.\n\n" +
        "Nobody believes you. Not in the Air Force, not at home. But in the evenings, when the northern lights dance over Greenland, you look up and think of a city of glass and gold in the clouds, and of a captain with silver-grey hair who never found out how it ended.",
      ekstra: [
        "But you did bring one thing home that nobody can explain: a round brass robot with a single blue eye, complaining that the power sockets of 1958 taste dreadful.",
      ],
      slutnavn: "Home to 1958",
    },

    // ================= CHAPTER 4 · THE RED PLANET =================

    301: {
      kapitel: "Chapter 4 · The Red Planet",
      billedtekst: "Professor Bloch and the shard tracker",
      tekst:
        "Three months have passed since the comet Hel. You have been given a medal, a flat with a view over the clouds and a pile of letters from schoolchildren who want to know how to fly without a computer.\n\n" +
        "Then one night Professor Bloch knocks on your door in his dressing gown. He is holding a small device with a trembling needle. “The crystal didn’t vanish,” he says. “When the gate snapped shut, it broke. One shard was flung all the way to Mars. And there is another signal, fainter, somewhere out by Saturn. It has been there a long time. A very long time.”\n\n" +
        "He lays an old photograph on the table. “I dug through the archives from 1958. You didn’t fly alone that day, did you?”",
      ekstra: [
        "OTTO circles the device, blinking curiously. “It beeps,” it says. “I like things that beep.”",
        "Mira is sitting on your balcony eating your biscuits. “Mars?” she says. “I know a guy.”",
      ],
      valg: ["Look at the photograph", "Pack your bag and fly to Mars"],
    },

    303: {
      tekst:
        "The photograph is yellowed and creased. It shows a young woman with short dark hair and a crooked smile, in a flight jacket, in front of a silver fighter plane with the number 2 on its tail.\n\n" +
        "Karen Lund. Your best friend since flying school. She flew beside you in Raven 2 that day, to keep an eye on the Aurora. You haven’t thought about her since you woke up, because it hurt too much.\n\n" +
        "“Raven 2 vanished in the same northern lights,” Bloch says quietly. “Nobody ever found the wreck.”\n\n" +
        "That night you sit up late writing a letter to your parents. You don’t know how it could ever reach them. But it helps to write it.",
      valg: ["Fly to Mars"],
    },

    302: {
      billedtekst: "The canal city of Ares on Mars",
      tekst:
        "Mars is red, dusty and full of canals. The canal city of Ares lies where four of them meet, with houses of red stone and towers like thin candlesticks. Boats with silk sails glide on the green water, and tall Martians with copper-coloured skin watch you as you land.\n\n" +
        "The shard tracker beeps and points out towards the Sand Sea, a desert that begins just beyond the city wall and doesn’t end until it reaches the other side of the planet. “We’ll need a sand skimmer,” says Strand. “Preferably with someone who knows the way.”",
      valg: ["Find a guide in the bazaar", "Rent a sand skimmer and drive yourself (4 credits)"],
    },

    304: {
      billedtekst: "Tolo and the water stall",
      tekst:
        "The bazaar smells of spices and hot sand. Everyone says there is only one guide who knows the Sand Sea: Tolo, who sells water from a stall by the old canal.\n\n" +
        "But when you find the stall, three men in black jackets are standing around it. One of them kicks over a water jug. “The Admiral’s gone,” he says, “but the Black Comet is still here. And it wants paying.” Behind the counter stands a tall Martian with clenched fists, looking as if he is counting to ten.",
      valg: ["Chase the pirates off", "Talk them out of it"],
    },

    307: {
      tekst: "The pirates turn towards you. “Hey,” says one. “It’s the one from the comet.” Then the water jugs start flying.",
      kamp: ["Comet pirate", "Comet pirate with a chain"],
      valg: ["Help Tolo pick up his stall"],
    },

    306: {
      tekst:
        "The pirates disappear down a side street. Tolo bows so low that his long cloak touches the ground. “You have helped my family,” he says in a voice like a deep bell. “Now I will help you.”\n\n" +
        "When you show him the shard tracker, he goes quiet. “It points to the Canyon of Kings. Nobody goes in there. But for you, I will go.” He unrolls a map of hide and hands you a bag of purple fruit. “For the road.”",
      valg: ["Drive out into the Sand Sea"],
    },

    305: {
      tekst:
        "The sand skimmer is a long, narrow thing with a sail and two skis that glide over the sand as if it were ice. The owner counts your credits and gives you a sideways look. “Heading into the Sand Sea without a guide? Well, it was nice knowing you.”",
      valg: ["Drive out into the Sand Sea"],
    },

    308: {
      billedtekst: "The sandstorm approaches",
      tekst:
        "The skimmer races over the red dunes with its sail taut in the wind. The shard tracker beeps faster and faster.\n\n" +
        "Then the sky turns dark in the west. A wall of red sand, higher than any mountain, is rolling towards you. “Sandstorm!” shouts Strand.",
      valg: ["Ask Tolo where to take shelter", "Race the storm"],
    },

    309: {
      tekst:
        "The storm catches you. The sand howls like a thousand wolves, and the skimmer tumbles over. You end up buried to the waist in a dune with your mouth full of Mars.\n\n" +
        "It takes two hours to dig the skimmer out.",
      valg: ["Carry on towards the signal"],
    },

    310: {
      billedtekst: "The Canyon of Kings",
      tekst:
        "The Canyon of Kings is a deep crack in the desert. Giant faces with closed eyes have been carved into the cliffs, older than anyone remembers. From a doorway between two of them shines a faint green light.\n\n" +
        "But you are not the first. In front of the doorway stands a black pirate ship, and men with shovels and ray guns are keeping watch. One of them wears a long red coat and has a metal leg that clicks when he walks. “Captain Grisk,” Strand mutters. “Vex’s old right-hand man.”",
      valg: ["Sneak in through a side passage", "Send a fake order on the pirates’ own frequency", "Attack the guards"],
    },

    312: {
      tekst: "A guard spots you and shouts. Now there is only one way in, and it goes straight through him.",
      kamp: ["Pirate guard"],
      valg: ["Run into the temple"],
    },

    311: {
      tekst: "You slip along the cliff while the guards look the other way, and squeeze in through a crack behind the largest stone face. Inside it is cold and silent.",
      valg: ["Head towards the green light"],
    },

    313: {
      billedtekst: "The temple and the picture on the wall",
      tekst:
        "The temple is a long hall with columns shaped like tall, slender Martians. At the far end, on an altar of black stone, lies the shard. It is no bigger than a thumb, but it shines like a little green sun. Behind the altar stands a giant stone figure with its arms crossed.\n\n" +
        "On the wall along the hall, pictures have been painted in red and gold. One of them stops you in your tracks.",
      valg: ["Take a closer look at the picture on the wall", "Take the shard from the altar"],
    },

    315: {
      tekst:
        "The picture is old, but the colours are bright. It shows a row of Martians bowing to a woman in a brown flight jacket. Behind her stands a silver plane, and on its tail a number has been painted: 2.\n\n" +
        "Beside it something is written in the Martians’ curly script.",
      ekstra: [
        "Tolo reads it aloud in a low voice. “The Flying Woman came from the sky fifty years ago. She saved the king’s son from the storm. Then she flew on towards the ringed planet.”",
        "You take out the photograph and hold it up beside the painting. It’s her. It’s Karen.",
      ],
      valg: ["Go over to the altar"],
    },

    314: {
      billedtekst: "The stone guardian awakes",
      tekst:
        "The moment you lift the shard, the whole temple creaks. The stone figure behind the altar unfolds its arms. Its eyes light up red, and dust trickles from its shoulders as it steps down from its plinth.",
      kamp: ["The stone guardian"],
      flygt: "Run out of the temple with the shard",
      valg: ["Run out of the temple"],
    },

    316: {
      billedtekst: "Captain Grisk",
      tekst:
        "Out in the sun Captain Grisk is waiting with his pistol drawn and his men behind him. His metal leg clicks as he steps forward. “Thanks for doing the dirty work,” he says. “The shard. The Admiral is waiting for it.”\n\n" +
        "“Vex is dead,” says Strand. Grisk laughs. “Is he? The gate spat him out by Saturn. Forty years older in a second, but alive. And he has found something out there that will make him very happy. The other signal, you know.”",
      valg: ["Give him the shard", "Convince his men that Vex is finished", "Shoot first"],
    },

    317: {
      tekst: "Grisk fires, and you throw yourself into the sand. Then you’re at it.",
      kamp: ["Captain Grisk"],
      valg: ["Make Grisk talk"],
    },

    318: {
      tekst:
        "Grisk’s men look at each other and lower their pistols one by one. Grisk himself sits in the sand, rubbing his metal leg. “Fine,” he grumbles. “The Admiral lives on an old pirate station in Saturn’s rings. He’s looking for an old woman on Titan. Says she has something that belongs to him.” He spits. “Says she’s his grandmother.”",
      valg: ["Drive back to Ares"],
    },

    320: {
      tekst:
        "Grisk takes the shard and slips it into his pocket. “Wise,” he says, and waves to his men. The black ship lifts off in a cloud of red dust.\n\n" +
        "Two weeks later every light in Nova Hafnia goes out at once. On every single screen you see an old face with a silver-white beard. “Hello, pilot,” says Vex. “I have found the way home.”",
      slutnavn: "The shard gone astray",
    },

    321: {
      billedtekst: "The signal from Saturn",
      tekst:
        "Back in Ares you sit on a terrace by the canal while the sun sets in blue, as it does on Mars. The shard lies in a small lead box. The shard tracker is still beeping, but now only towards Saturn.\n\n" +
        "Then the radio crackles, and Professor Bloch comes through. “I have found the other signal,” he says. “It comes from Titan, Saturn’s largest moon. And it isn’t just a crystal. It’s an emergency beacon. An old model. From 1958.” He hesitates. “The call sign is Raven 2.”",
      ekstra: [
        "Tolo lays a hand on your shoulder. “The Flying Woman,” he says. “Give her greetings from Mars.”",
      ],
      slutnavn: "The first shard",
      fortsaet: "Continue to chapter 5: The Secret of Titan",
    },

    // ================= CHAPTER 5 · THE SECRET OF TITAN =================

    401: {
      kapitel: "Chapter 5 · The Secret of Titan",
      billedtekst: "The Sparrow at the rings of Saturn",
      tekst:
        "Saturn fills the whole window: yellow and white, with rings so wide they disappear into the darkness on both sides. The rings aren’t flat and smooth, as in the books from 1958. They are full of ice and rock, some as big as cities.\n\n" +
        "The shard tracker beeps in two places now. One signal comes from an old station inside the rings. The other comes from Titan, an orange moon with a thick, hazy sky. “Vex on the station,” says Strand. “And Raven 2 on Titan. Where are we flying, pilot?”",
      ekstra: [
        "Mira pokes her head into the cockpit. “I vote for whichever side nobody’s shooting at us from,” she says.",
      ],
      valg: ["Fly straight for the beacon on Titan", "Sneak onto Vex’s station in the rings first"],
    },

    403: {
      billedtekst: "The old Admiral Vex",
      tekst:
        "The station is old and rusty and clings to a block of ice the size of the Round Tower. You creep through an airlock and find a ventilation shaft above the command room.\n\n" +
        "Down in the room sits Admiral Vex. But he is not the same. His hair is snow-white, his face is wrinkled, and his hands tremble when he lifts a cup. The gate has made him an old man.\n\n" +
        "“Get the ship ready,” he says to a tall woman in black armour. “We are flying to Titan. To grandmother.” He smiles, and for a moment he looks almost kind. “She has waited long enough to go home.”",
      valg: ["Crawl back out before anyone sees you"],
    },

    404: {
      tekst: "The shaft gives way with a crash, and you land in the middle of the command room. Vex is already on his way out. Two guards stand between you and the door.",
      kamp: ["Station guard", "Station guard"],
      valg: ["Run back to the Sparrow and go after him"],
    },

    406: {
      tekst:
        "The Sparrow hurtles down through Titan’s hazy orange sky. Down by the shore of a lake of liquid gas lies a small dome with lights in its windows. Beside it, Vex’s black ship has already landed.\n\n" +
        "You land hard, run across the frozen beach and throw the door open.",
      valg: ["Go into the dome"],
    },

    402: {
      billedtekst: "The dome by the lake on Titan",
      tekst:
        "Titan is orange and silent. The Sparrow sinks down through a thick haze and lands on the shore of a lake whose waves move as slowly as syrup. On the beach stands a small dome of glass with lights in its windows and a greenhouse garden inside.\n\n" +
        "And beside the dome, half buried in orange ice, stands an old silver fighter plane. On the tail you can just make out the number 2.",
      valg: ["Knock on the door"],
    },

    405: {
      billedtekst: "Karen Lund",
      tekst:
        "The door opens. In front of you stands an old lady with short white hair, a knitted jumper and a flight jacket around her shoulders, worn quite thin. She looks at you for a long time. Then she starts to cry and laugh at the same time.\n\n" +
        "“You haven’t aged a day,” says Karen Lund. “I’ve been here forty-eight years.”\n\n" +
        "Over a cup of tea she tells you everything. The northern lights threw her out by Mars, and in the end she crash-landed here. She built the dome, planted her garden, had a son. “And my son had a son,” she says quietly. “I told him about 1958 every evening when he was little. About the country we came from. He always wanted to go there.” She looks down into her cup. “He calls himself Vex now.”\n\n" +
        "She puts a bluish crystal on the table. “It was in Raven 2’s engine. It has slept all these years. But a few months ago it started humming. Take it. He mustn’t have it.”",
      ekstra: [
        "You show her the photograph. She strokes the young woman with the crooked smile with one finger. “I haven’t seen her in a long time,” she says.",
        "“The Martians painted you on a temple wall,” you say. Karen giggles. “It was just a boy in a sandstorm. I could hardly leave him lying there.”",
      ],
      valg: ["Listen to the engine noise outside"],
    },

    407: {
      tekst:
        "Inside the dome stands an old lady with short white hair and a worn flight jacket around her shoulders. She is holding a bluish crystal behind her back. In front of her stands Admiral Vex with trembling hands, and a tall woman in black armour behind him.\n\n" +
        "The old lady looks past them, straight at you. Her eyes widen. “You,” she whispers. “You haven’t aged a day.” It is Karen Lund. Your wingman. Your best friend. Forty-eight years older than yesterday.\n\n" +
        "“Grandmother,” says Vex gently. “Give me the crystal. Then I’ll take you home.”",
      valg: ["Step in between them"],
    },

    408: {
      tekst:
        "A black ship lands by the lake. The dome’s door slides open, and in comes Admiral Vex, old and stooped, with a tall woman in black armour behind him. He looks at you, at the crystal in your hand, and then at Karen.\n\n" +
        "“Grandmother,” he says gently. “I have come to take you home.”",
      valg: ["Stand in front of Karen"],
    },

    409: {
      billedtekst: "Vex, Karen and the pilot",
      tekst:
        "“She has dreamed of 1958 all her life,” Vex tells you. “I heard her. Every evening. With two crystals I can open the gate one more time. I will take her home. And then I will simply take a little piece of the past for myself. I have earned it.”\n\n" +
        "The woman in black armour rests her hand on her pistol. “Admiral,” she says coldly. “We are wasting time.”",
      valg: ["Give Vex the crystals", "Show Vex the photograph of his grandmother as a young woman", "Tell him what Karen really wants", "Attack"],
    },

    410: {
      tekst: "Vex draws his glowing staff. He is old, but he hasn’t forgotten how to fight.",
      kamp: ["The old Admiral Vex"],
      valg: ["Look at Vex lying on the floor"],
    },

    411: {
      billedtekst: "Grandmother and grandson",
      tekst:
        "Karen steps forward and takes Vex’s trembling hands. “My boy,” she says. “I told you about 1958 because it was lovely to remember. Not because I wanted to go back. My life is here. Your father is buried in the garden. You were born in this room.”\n\n" +
        "Vex looks at her for a long time. Then he sinks onto a chair and puts his head in his hands. “I only wanted to give you something,” he whispers.\n\n" +
        "But the woman in black armour has drawn her pistol. “Then I’ll take over the Black Comet,” she says. “And the crystals.”",
      valg: ["Get in her way"],
    },

    412: {
      tekst:
        "You put the crystals in Vex’s hands. He smiles and takes his grandmother by the arm. “Come, grandmother. Now you’re going home.”\n\n" +
        "The gate opens in the middle of the room, green and swirling. But two crystals are not enough to control it. The light grows and grows, tears the dome apart and sucks the lake, the ice and the sky in with it.\n\n" +
        "The last thing you see is Karen’s face turning towards you. She doesn’t look happy. She just looks tired.",
      slutnavn: "The gate that could not be controlled",
    },

    413: {
      tekst:
        "Vex lies on the floor, gasping for breath. Karen kneels beside him. But the woman in black armour simply steps over her admiral. “Old and weak,” she says. “Then I’ll take over the Black Comet. And the crystals.”",
      valg: ["Get in her way"],
    },

    414: {
      billedtekst: "Commander Ulla",
      tekst: "Commander Ulla is fast and as cold as Titan’s ice. She shoots before she talks, and she doesn’t talk much.",
      kamp: ["Commander Ulla"],
      valg: ["Look around the silent dome"],
    },

    415: {
      tekst:
        "Strand puts handcuffs on Ulla and on Vex. The old admiral doesn’t resist. He only looks at his grandmother.\n\n" +
        "On the table the Mars shard and Karen’s crystal lie side by side. They hum on the same note and shine brighter and brighter. The radio crackles. “I can see it from here,” says Professor Bloch. “Together they can open a gate. Only once, and only a small one. One person. Afterwards they will be dead forever.”\n\n" +
        "Everyone looks at you.",
      valg: ["Think it over"],
    },

    416: {
      tekst:
        "One gate. One person. You could fly home. Back to your parents, to flying school, to a world without ray guns and cities in the clouds.\n\n" +
        "Karen puts a hand on your arm. “I’ve had my life,” she says. “A good life. But my mother never found out what happened to me. I have always thought about that.”\n\n" +
        "Or you could destroy them both, so that nobody can ever open a gate again.",
      valg: ["Destroy both crystals", "Let Karen go home with your letter", "Go home to 1958 yourself"],
    },

    417: {
      billedtekst: "The crystals are destroyed in Saturn’s rings",
      tekst:
        "You fly out to the rings together, you and Karen, each in your own fighter. She still flies as if the plane were part of her.\n\n" +
        "You release the crystals through a hatch, and Karen fires. A green and blue flash, and then there is only ice and stars left. Nobody will ever open a gate through time again.\n\n" +
        "“Raven 1, this is Raven 2,” says Karen on the radio in her old, crooked voice. “It was good to fly with you again.”",
      ekstra: [
        "OTTO flies a little victory lap around your fighter. Strictly speaking, that isn’t allowed in space.",
      ],
      slutnavn: "The promise of the rings",
    },

    418: {
      billedtekst: "A letter to 1958",
      tekst:
        "Karen puts on her old flight jacket and slips your letter into the breast pocket. “I’ll deliver it,” she says. “In person.” Then she kisses Vex on the forehead, gives you a hug that lasts a long time, and walks into the green light.\n\n" +
        "The gate closes, and the crystals turn grey.\n\n" +
        "Half a year later Professor Bloch finds something in the archives. A local newspaper from Jutland, 1958. An elderly lady who claimed to be a pilot turned up at a couple’s house and delivered a letter from their missing son. The newspaper called it a strange story. But below the article there is a picture of the couple. They are smiling.",
      ekstra: [
        "OTTO is unusually quiet that day. Then it says: “I believe that is the nicest thing I have ever seen.”",
      ],
      slutnavn: "A letter to 1958",
    },

    419: {
      billedtekst: "Home to 1958",
      tekst:
        "You say goodbye to Strand, to Karen and to the future. Strand says nothing. She just shakes your hand and holds on a little too long.\n\n" +
        "Then you walk into the green light and wake up in the snow in Greenland, on a clear day in March 1958. Far away you hear a rescue plane.\n\n" +
        "You fly for many more years. And every time you see a young woman in a flight jacket with a crooked smile in the canteen, you think of Karen, who right now is sitting in a small plane on her way towards the northern lights, and who one day, far in the future, will plant a garden on Titan and become a grandmother. You say nothing to her. She’ll be fine.",
      slutnavn: "Raven 1 comes home",
    },
  },
};
