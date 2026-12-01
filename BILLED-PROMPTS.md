# Billed-prompts – Nordlyspiloten

Prompts til forsiden og til hvert afsnit med billede (kapitel 1: nr. 1–10, kapitel 2: nr. 11–19, kapitel 3: nr. 20–29). Promptene beskriver kun **indholdet**; stilen (retro sci-fi-maleri fra 1950'erne) lægges på af `lav_billeder.py` (se `STYLE_EXTRA` øverst i scriptet).

## Sådan laver du billederne

Start ComfyUI, og kør fra projektmappen:

```bash
python lav_billeder.py workflow_api.json
```

De store originaler gemmes i `tools/art/originaler/` med filnavnene nedenfor, og en komprimeret JPG (1200 px) lægges i `assets/art/egne/`, som spillet bruger. Det kræver Pillow (`pip install pillow`). Lægger du selv et billede ind, så kør `python tools/art/komprimer.py` bagefter. Findes et billede allerede, springes det over. Vil du lave et om, så brug `--only` og `--overwrite`, evt. med et andet `--seed`:

```bash
python lav_billeder.py workflow_api.json --only 4 --overwrite --seed 99
```

**Faste figurer** (beskrevet ens hver gang, så de ligner sig selv):

- **Piloten (dig):** ses bagfra eller på afstand: en testpilot i en slidt brun læderjakke fra 1950'erne over en kakifarvet flyverdragt.
- **OTTO:** en svævende robot af poleret messing, rund som en bowlingkugle, med ét stort blåt lysende øje og to små tangarme.
- **Kaptajn Ilya Strand:** kvinde omkring 40, kort sølvgråt hår, ar over det ene øjenbryn, hvid uniform med rød stribe ned ad ærmet.
- **Admiral Vex:** mand med sølvhvidt hår, smalt ansigt, sort kappe med høj krave og et rødt kometmærke.
- **Professor Bloch:** gammel mand med strittende hvidt hår, briller med fire linser, hvid kittel.
- **Mira Kask:** kvinde omkring 30, kort sort hår, guldring i øret, mørk lædervest, elektrisk stav.
- **Løjtnant Rask:** ung mand med kort lyst hår i Korpsets hvide uniform.
- **Tolo:** høj, slank marsboer med kobberfarvet hud, skaldet hoved og lang sandfarvet kappe.
- **Kaptajn Grisk:** grov pirat med stubbet skæg, lang rød frakke og et metalben.
- **Den gamle Vex:** som Vex, men meget gammel: snehvidt hår og skæg, rynket ansigt, bøjet.
- **Karen Lund (gammel):** dame omkring 75 med kort hvidt hår, strikket trøje og en slidt brun flyverjakke over skuldrene.
- **Kommandør Ulla:** høj kvinde med kort, platinblondt hår i sort krom-rustning.

---

## Kapitel 1 – Fem hundrede år for sent

### 1. `forside.png` – forsiden
```
A sleek silver 1950s rocket plane seen from above at a three-quarter angle, with two identical swept-back wings, one on each side of the fuselage, a tall tail fin and a glowing green rocket engine at the rear, flies through a swirling vortex of emerald green northern lights high above an endless white ice sheet. The aurora twists like a whirlpool of glassy green light around the plane, and stars shine through the dark blue night sky above.
```

### 2. `vraget.png` – afsnit 1
```
A crashed silver 1950s rocket plane with swept-back wings and a tall tail fin lies on its belly in a crater of red earth, seen from the side; its bubble cockpit canopy is cracked and one wing is bent. Around the crater stand overgrown ruins of old European brick buildings with copper spires, covered in vines and creepers with faintly glowing blue-green leaves. The sky is a deep orange dusk. Next to the cockpit floats a small robot shaped like a polished brass ball, the size of a bowling ball, with no legs and no body, just one large glowing blue eye and two tiny pincer arms, hovering in mid-air and tapping politely on the glass.
```

### 3. `otto.png` – afsnit 2
```
Close view of a small hovering robot made of polished brass, round like a bowling ball, with riveted seams, one large glowing blue eye and two small pincer arms, bowing politely in mid-air. Behind it, overgrown ruins of an old European city at dusk, and high in the orange sky far above, a gleaming city of glass and gold domes and spires floats among the clouds. A test pilot in a worn brown 1950s leather flight jacket is seen from behind in the foreground, looking up.
```

### 4. `rundetaarn.png` – afsnit 4
```
An ancient round brick tower, blackened with age and overgrown with vines, stands in a ruined old European city where trees grow out of rusted trams. From the top of the tower a straight column of brilliant blue light shoots up into the evening sky toward a floating city of glass and gold among the clouds. At the foot of the tower a female guard in streamlined silver armor holds a ray gun. A pilot in a brown leather flight jacket and a small round brass robot approach along the street.
```

### 5. `skrotgrib.png` – afsnit 5
```
A huge mechanical vulture made of rusty scrap metal, with sharp knife blades instead of feathers and glowing red eyes, lands screeching on the tail of a crashed silver rocket plane in a crater. Below it a pilot in a brown leather flight jacket crouches by the wreck holding a glowing green crystal. Ruined overgrown buildings and an orange dusk sky in the background, dust and sparks flying.
```

### 6. `kometpirat.png` – afsnit 6
```
A space pirate lands on rocket boots in a ruined city street, wearing a black streamlined armored suit and a rounded black helmet with a red comet emblem, holding a ray gun that glows red. Behind him a sleek black spaceship with a long tail of red flame streaks low across the sky above the overgrown ruins. Smoke, sparks and an old round brick tower with a column of blue light in the background.
```

### 7. `nova-hafnia.png` – afsnit 7
```
A breathtaking floating city high among the clouds at golden hour: elegant art deco spires, domes and towers of glass and gold, linked by glowing bridges of light. Small streamlined rocket ships with tail fins fly between the towers. Far below, through gaps in the clouds, the green overgrown ruins of an old city are visible. A column of blue light rises from below up to a landing platform at the edge of the city.
```

### 8. `kaptajn-strand.png` – afsnit 8
```
A confident woman of about forty with short silver-grey hair and a small scar over one eyebrow, wearing a crisp white military uniform with a red stripe down the sleeve and a silver belt, stands on a landing platform of a floating city of glass and gold. Behind her a small sleek silver fighter spaceship with tail fins waits, and in the distant sky three black spaceships with red flame trails approach over the edge of the city. Medium shot, she looks straight at the viewer with a determined expression.
```

### 9. `luftkamp.png` – afsnit 9
```
A dynamic dogfight among the golden spires of a floating city in the clouds: a small sleek silver fighter spaceship with tail fins chases a black pirate spaceship with a red comet emblem and a red flame trail. Red ray-gun bolts streak through the air, glass towers and glowing bridges rush past, clouds below. Strong sense of speed and motion.
```

### 10. `admiral-vex.png` – afsnit 10
```
A giant curved screen on the side of a gold and glass tower in a floating city shows the face of a cold, elegant man with silver-white hair, a narrow face and a thin smile without warmth, wearing a black high-collared cloak with a red comet emblem. Below the screen a crowd of people in retro-futuristic clothes stands on a landing platform looking up, with a small silver fighter spaceship parked nearby. Dusk sky with the first stars.
```

---

## Kapitel 2 – Tycho-stationen

### 11. `bloch-laboratoriet.png` – afsnit 101
```
A retro-futuristic science laboratory full of brass machines, glass tubes and blinking dials. In the middle of the room a glowing green crystal floats inside a cone of white light. An old scientist with wild, sticking-out white hair, spectacles with four lenses and a white lab coat examines it, gesturing excitedly. Beside him stands a woman of about forty with short silver-grey hair and a white uniform with a red stripe down the sleeve, and a small round brass robot ball with one blue eye and no legs hovers in the air nearby.
```

### 12. `graaspurven.png` – afsnit 102
```
An old, dented retro freighter spaceship with rounded hull plates, patched rivets and small tail fins flies through space towards a large grey Moon. Ahead of it a shower of glowing meteors and tumbling rocks streaks across the black starry sky, some small as pebbles, some big as houses. The ship's engines glow orange.
```

### 13. `tycho-stationen.png` – afsnit 104
```
A lawless frontier town on the Moon: a huge glass dome inside a lunar crater, and beneath it a crowded market street full of colorful neon signs, market stalls, robots of all shapes selling food, and people in retro space suits carrying round helmets under their arms. Grey lunar mountains outside the dome and the black starry sky above, with the blue Earth hanging in the sky.
```

### 14. `robotbutikken.png` – afsnit 109
```
Interior of a cluttered robot repair shop on a Moon station: heaps of robot arms, legs, heads and wheels piled on shelves and the floor, dangling cables and warm lamplight. Behind the counter sits an old rusty robot built like an old bicycle. Floating face to face with it is a small round robot made of polished brass, the size of a bowling ball, with no legs and one large glowing blue eye; their eyes glow at each other.
```

### 15. `den-roede-planet.png` – afsnit 106
```
Interior of a dark, smoky space cantina with red lighting and a round window showing the lunar landscape. A robot plays jazz on a piano, and behind the bar stands a bartender with green skin and four arms. In a corner a woman of about thirty with short black hair, a gold ring in one ear and a dark leather vest plays cards with three rough miners; an electric staff leans against her chair.
```

### 16. `kantineslagsmaal.png` – afsnit 112
```
A brawl in a smoky red-lit space cantina: chairs and glasses flying, two space pirates in black jackets with red comet emblems lunge forward, one with a knife. A woman with short black hair swings a crackling electric staff, and a woman with short silver-grey hair in a leather jacket and red scarf fires a ray gun. A four-armed green bartender ducks behind the bar.
```

### 17. `isminerne.png` – afsnit 115
```
Dark, narrow tunnels of an old ice mine beneath the surface of the Moon: walls of glittering blue ice like glass, old mining rails and rusty lamps. A single beam of light cuts through the darkness and reveals a deep chasm in the floor ahead. Two figures in retro space jackets carefully make their way along the edge.
```

### 18. `forraederen.png` – afsnit 117
```
At the lowered boarding ramp of an old dented rocket-shaped spaceship with tail fins, standing on a launch pad inside a glass-domed Moon base, a young man with short blond hair in a white military uniform points a ray gun at a woman with short silver-grey hair who stands with her hands raised. He holds out his other hand demandingly toward the viewer. Harsh floodlights, long shadows and grey lunar mountains visible through the glass dome in the background.
```

### 19. `jorden-stiger-op.png` – afsnit 123
```
A dented old rocket-shaped spaceship with tail fins and glowing rocket engines flies up into space above a glowing dome station in a crater on the Moon. Over the curved horizon of the grey Moon the planet Earth rises, blue and white and beautiful, against the black starry sky. Peaceful, hopeful mood.
```

---

## Kapitel 3 – Kometen Hel

### 20. `flaaden.png` – afsnit 201
```
A fleet of streamlined silver spaceships with tail fins – twelve small fighters and two large art deco cruisers – flies in formation through space towards the giant striped planet Jupiter. In front of Jupiter a huge comet of ice and rock trails a long glowing white tail. A small dented freighter follows at the back of the formation.
```

### 21. `rumslag.png` – afsnit 202
```
A huge space battle around a giant comet of blue ice and rock: the comet's ice has opened like a mouth, and hundreds of black pirate spaceships with red comet emblems pour out. Silver fighter spaceships with tail fins swoop between them, and red and blue ray bolts crisscross space. Jupiter looms in the background.
```

### 22. `komet-overfladen.png` – afsnit 205
```
The icy surface of a comet: a jagged landscape of blue-white ice and black rock under a black sky full of stars, with the giant striped planet Jupiter filling part of the sky. A crashed silver fighter spaceship lies at the end of a long skid mark in the ice. In front of a huge steel gate set into the ice, a guard in black armor with a red comet emblem raises a ray gun.
```

### 23. `hangaren.png` – afsnit 206
```
An enormous hangar carved out of blue ice inside a hollow comet, braced with black steel girders. Rows of sleek black pirate spaceships with red comet emblems stand along the glowing ice walls, mechanics in overalls running between them, sparks from welding. Warm light, humming machinery, a small silver spaceship just landing among them.
```

### 24. `fangerne.png` – afsnit 208
```
A long prison corridor carved from blue ice inside a comet, with a row of cells whose doors are glowing walls of blue light. Behind the light doors stand prisoners: bearded miners, pilots in white uniforms and traders, rising to their feet with hope in their faces. At a control panel a guard in black armor jumps up in surprise.
```

### 25. `reaktoren.png` – afsnit 209
```
A vast ice cavern holding a giant glass sphere as tall as a house, with a bolt of crackling lightning coiling inside it. Thick black cables run from the sphere into the darkness. In front of a brass control panel patrols a menacing four-legged robot with a head shaped like a cannon.
```

### 26. `tidsporten.png` – afsnit 211
```
A cathedral-sized hall carved out of ice inside a comet. In the middle stands a giant ring of black metal, thirty meters wide, and inside the ring swirls brilliant green light like northern lights. Through the swirling light a different place is visible: white endless ice under a blue sky. In front of the ring stands a tall man with silver-white hair in a black high-collared cloak with a red comet emblem, his arms spread.
```

### 27. `vex-duel.png` – afsnit 214
```
A dramatic duel in a huge ice hall in front of a giant ring of swirling green light: a tall man with silver-white hair in black chrome armor swings a long glowing red staff, while a pilot in a brown 1950s leather flight jacket fires a ray gun at him. Sparks, flying ice and green light everywhere.
```

### 28. `porten-lukkes.png` – afsnit 218
```
Seen from space: a giant comet breaks apart into a thousand glowing fragments that streak like shooting stars in front of the striped planet Jupiter, with a last flash of green light at its center. In the foreground a small dented freighter spaceship flies away to safety.
```

### 29. `groenland-1958.png` – afsnit 219
```
An endless white ice sheet in Greenland under a clear blue sky in 1958. A lone figure in a brown leather flight jacket sits in the snow holding a dull grey stone, looking up. Far away on the horizon a small propeller rescue plane approaches. Faint green northern lights linger in the pale sky. Quiet, bittersweet mood.
```

---

## Kapitel 4 – Den røde planet

### 30. `skaarsporeren.png` – afsnit 301
```
Night in a retro-futuristic apartment high above the clouds, a big round window showing glowing golden spires of a floating city. An old scientist with wild, sticking-out white hair, spectacles with four lenses and a striped dressing gown holds up a small brass device with a dial and a trembling needle. On the table lies an old black-and-white photograph. A pilot in a brown 1950s leather flight jacket leans over it.
```

### 31. `kanalbyen.png` – afsnit 302
```
A city on Mars where four wide canals of green water meet: houses of red stone, slender towers like tall candlesticks, arched bridges, and boats with colourful silk sails gliding on the water. Tall, thin Martians with copper-coloured skin and long robes walk along the quays. A small dented silver rocket ship with tail fins has just landed on a platform. Red desert and a pink sky beyond the city wall.
```

### 32. `basaren.png` – afsnit 304
```
A crowded Martian bazaar with spice stalls and colourful awnings under a pink sky. At a water stall made of clay jars, three rough space pirates in black jackets with red comet emblems bully the owner; one kicks over a water jug. Behind the counter stands a very tall, slender Martian with copper-coloured skin, a bald head and a long sand-coloured cloak, his fists clenched.
```

### 33. `sandstormen.png` – afsnit 308
```
A long, narrow sand skimmer vehicle with a tall sail and two skis races across endless red dunes on Mars. Behind it a gigantic wall of red sand, taller than any mountain, rolls across the desert under a darkening sky. Three figures ride the skimmer, one of them a tall copper-skinned Martian in a long cloak pointing the way.
```

### 34. `kongernes-kloeft.png` – afsnit 310
```
A deep canyon in the red Martian desert. Giant ancient faces with closed eyes are carved into the cliff walls, weathered by time. Between two of the faces is a doorway glowing with faint green light. In front of it stands a black pirate spaceship with a red comet emblem, and men with shovels and ray guns stand guard, led by a rough pirate in a long red coat with a metal leg.
```

### 35. `marstemplet.png` – afsnit 313
```
Inside an ancient Martian temple: a long hall with columns carved as tall, slender figures, lit by a green glow. At the far end a tiny glowing green crystal shard lies on an altar of black stone, and behind it towers a giant stone statue with crossed arms. On the wall, an old painting in red and gold shows Martians bowing to a woman in a brown flight jacket standing before a silver propeller plane with the number 2 on its tail.
```

### 36. `stenvogteren.png` – afsnit 314
```
A giant ancient stone statue comes to life in a Martian temple: it unfolds its arms, dust and pebbles falling from its shoulders, its eyes glowing red. It steps down from its plinth towards a pilot in a brown 1950s leather flight jacket who clutches a small glowing green crystal shard. Columns carved like tall slender figures, green light.
```

### 37. `grisk.png` – afsnit 316
```
A rough retro science fiction space pirate captain, bareheaded with short cropped hair and stubble, wearing a long red space-age coat with chrome buttons and a shiny chrome robotic leg, stands in the blazing sun of a red Martian canyon, pointing a ray gun with a crooked grin. Behind him stand a few pirates in black zip-up space jackets with red comet emblems and round space helmets under their arms, and a black pirate spaceship. No tricorn hats, no sailing-ship pirates. Giant carved stone faces in the cliffs behind them.
```

### 38. `saturn-signalet.png` – afsnit 321
```
A terrace by a canal of green water on Mars at sunset, the sun setting in a blue glow as it does on Mars. A pilot in a brown leather flight jacket, a woman with short silver-grey hair and a tall copper-skinned Martian sit at a table with an old radio set. In the darkening sky above, the ringed planet Saturn is visible as a bright star with a faint halo.
```

---

## Kapitel 5 – Titans hemmelighed

### 39. `saturns-ringe.png` – afsnit 401
```
A small dented retro rocket-shaped spaceship with tail fins flies close to the vast rings of Saturn: the rings are full of chunks of ice and rock, some as big as cities, glittering in the sunlight. Saturn fills half of the sky, yellow and white and striped. In the distance hangs Titan, a hazy orange moon.
```

### 40. `ringstationen.png` – afsnit 403
```
Inside the command room of an old, rusty space station, seen from above through a ventilation grille. A very old man with a snow-white beard and wrinkled face, wearing a black high-collared cloak with a red comet emblem, sits hunched in a chair holding a cup with trembling hands. Beside him stands a tall woman with short platinum-blond hair in black chrome armor. Through a window, the icy rings of Saturn.
```

### 41. `titan-kuplen.png` – afsnit 402
```
The hazy orange surface of Titan, Saturn's moon: a small glass dome with warm lights in its windows and a green greenhouse garden inside stands on the frozen shore of a dark, slowly rippling lake of liquid methane. Next to the dome an old silver 1950s propeller fighter plane with the number 2 on its tail stands half buried in orange ice. Saturn looms faintly through the orange haze.
```

### 42. `karen.png` – afsnit 405
```
A cozy room inside a small glass dome on an alien moon, full of plants, old photographs and a teapot. Exactly two people sit at a small table facing each other: on the right an old woman of about seventy-five with short white hair, a knitted jumper and a worn brown 1950s leather flight jacket over her shoulders, laughing and crying at the same time; on the left, seen from behind over the shoulder, a single young pilot in a brown leather flight jacket. On the table lies a softly glowing blue crystal. Orange haze outside the glass.
```

### 43. `konfrontationen.png` – afsnit 409
```
A tense standoff in a cozy glass-domed room full of plants: a very old man with a snow-white beard in a black cloak with a red comet emblem holds out his trembling hand. Behind him a tall woman with platinum-blond hair in black chrome armor rests her hand on her pistol. Between them and an old white-haired woman in a worn flight jacket stands a pilot in a brown 1950s leather flight jacket holding a glowing green shard and a blue crystal.
```

### 44. `vex-og-karen.png` – afsnit 411
```
An emotional scene in a cozy glass-domed room full of plants on an alien moon: an old white-haired woman in a knitted jumper and a worn flight jacket holds the trembling hands of a very old man with a snow-white beard and a black cloak, who sits slumped in a chair with tears in his eyes. Soft orange light through the glass.
```

### 45. `kommandoer-ulla.png` – afsnit 414
```
A fierce, cold woman with short platinum-blond hair in sleek black chrome armor fires a ray gun inside a glass-domed greenhouse room, plants and flower pots shattering around her. A pilot in a brown 1950s leather flight jacket dives for cover behind a table. Red ray bolts and orange light from outside.
```

### 46. `ringenes-loefte.png` – afsnit 417
```
Two small silver fighter spaceships fly side by side among the glittering ice chunks of Saturn's rings. Between them a brilliant flash of green and blue light bursts as two crystals shatter into sparkling dust. Saturn fills the background, yellow and white. Triumphant, peaceful mood.
```

### 47. `brevet.png` – afsnit 418
```
A small Danish farmhouse in 1958 with a thatched roof and white walls on a sunny spring day. At the open front door, an old woman with short white hair in a worn brown leather flight jacket hands an envelope to an astonished middle-aged couple in 1950s clothes. Behind her, a faint fading shimmer of green light hangs in the air above the field.
```
