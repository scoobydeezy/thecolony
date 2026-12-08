---
# yaml-language-server: $schema=../../../schemas/encounter.schema.json
id: encounter.duskwood
slug: duskwood
name: Duskwood
summary: The Party follows the official story into Duskwood to see if The Order is telling the truth.
function: Disprove the Duskwood Story
synopsis: >-
  The Party follows the Colony's explanation outward with the Cult's roadwarden, tracking the supposed route by which the Veiled enter from the Duskwood and Candlestone approaches. The expedition encounters genuine but entirely traceable Golarion dangers. Nothing mnemonic originates in the forest; whatever strange resonance exists travels outward with people and objects from the Colony rather than inward from the wilderness.
part: part.act-1
chapter: incursion-investigations
order: 3
route: Cult
leadsTo:
  - to: event.an-opportunity
    thread: thread.the-official-duskwood-story
links:
  - npc.tarn
  - asset.duskwood-shrine
status: draft
readiness:
  status: compiled
provenance:
  - doc: Campaign Outline
    heading: Session 3 — Dusk > Cult Route — Duskwood
  - doc: Encounters
    heading: 4. Duskwood — Golarion / Darklands Threat
---

:::gm-note
**At the table:** This page serves two purposes. The opening introduces the :ref[Pilgrim Quarter]{#location.pilgrim-quarter}, the :ref[Cult of the Unknown]{#faction.cult-of-the-unknown}, :ref[Pilgrim's Rest]{#location.pilgrim-s-rest}, and Maelyn. **Run that introduction whenever the Party first arrives, even if it only wants lodging and never visits the Duskwood.** The expedition is a separate, optional investigation.

**Faction spotlight:** Cult of the Unknown. Its hospitality is genuine, useful, and offered without a test of belief. Give the Party time to experience it before anyone explains what the Cult hopes to welcome.

**Before the next investigation:** If the Party is coming from *Prisoners*, Vara's request to accompany them interrupts their departure for whichever route they choose—Duskwood, *A Life*, or *Containment*. The request is not contingent on undertaking the forest expedition.

**If the Party takes the Duskwood route:** Survive or bypass an engineered predator ambush and establish what the forest actually explains. Tarn knows the Veiled are not from these woods; he does **not** know Serevan covertly commissioned this attack. **Opposition:** one Vemerak initially, four ridge harriers, two gatewrights; a second Vemerak behind a visible gate. **Trigger:** the first Vemerak reaches 150 HP; engineers attempt the release on their normal turns. **Counterplay:** intercept the engineers, interfere with the release, secure the gate, negotiate, bypass or retreat. Serevan’s involvement is a difficult, wholly optional discovery, not a clue to announce or telegraph.
:::

## Before Play

- **Characters:** Review :ref[Maelyn]{#npc.maelyn} and :ref[Tarn]{#npc.tarn}; if this follows :ref[Prisoners]{#event.prisoners}, know whether Vara is arriving to ask for **Trust 3 — Continued Participation**, accompanied shortly afterward by Uldren.
- **Approach and geography:** Coming from Abiding Way, the Party passes through the Colony's largely surviving **old southern wall** into the Pilgrim Quarter. The Quarter was once outside the city and now lies within the newer **South Wall**. The normal approach to Pilgrim's Rest—and the southwest road into the Duskwood—does **not** pass the South Wall artisan grounds or the Face of the Unknown. Save that introduction for the Cult encounter unless the Party deliberately goes exploring.
- **Hospitality:** Serevan may have sent Maelyn word to expect the Party. A meal, a room, and an introduction to the Cult must not depend on taking Tarn's expedition. After the Party has had a chance to rest, Tarn checks in and makes himself available as a guide; if it is evening, he advises a morning departure.
- **Vara's interruption:** If the third Trust opportunity is still pending, stage **Vara Wants to Go Again** just before the Party sets off for its chosen investigation—:ref[Duskwood]{#encounter.duskwood}, :ref[A Life]{#encounter.a-life}, or :ref[Containment]{#encounter.containment}. If it is not departing from Pilgrim's Rest, use the alternative meeting guidance in :ref[Prisoners]{#event.prisoners}.
- **Expedition, if chosen:** Prepare the :ref[Duskwood Ravine]{#map.duskwood-ravine} map, the :ref[counterweight gate]{#hazard.black-claw-gate}, the published Vemerak abilities, and the full staged enemy roster. Stopping the second release is a meaningful tactical advantage; use the detailed component list below. **Before initiative**, secretly designate one of the two Black Claw Gatewrights as the **foreman carrying the anonymous commissioning note**. Keep that identity fixed regardless of who escapes, dies, or is captured.

### Table Components — If Taking the Duskwood Route

**Required play materials:**

- The :ref[Duskwood Ravine]{#map.duskwood-ravine} map on a 5-foot grid (140 × 100 feet), drawn or printed, with ridges, climbing routes, both cave mouths and the gatewrights' route to the lever marked.
- PC tokens; a token for Tarn; two Huge Vemerak markers (the second placed only when the gate opens); four ridge harrier and two gatewright markers.
- Mechanism markers for the gate (closed or open), lever, latch, holding cable and counterweight. Under the latest design the cable holds the gate closed: severing it releases the gate, rather than preventing an opening.
- Initiative and ordinary condition markers.

**Optional presentation:** terrain with real elevation, sculpted Vemerak miniatures, a printed or model gate mechanism.

## First Arrival: The Pilgrim Quarter

The :ref[Pilgrim Quarter]{#location.pilgrim-quarter} is a substantial district occupying the southern reach of the Colony. Until a later expansion enclosed it, this land stood **outside the original city walls**. Most of that older wall remains, separating Abiding Way to the north from the Pilgrim Quarter to the south. The old defenses now mark a boundary between two lived-in parts of the same city.

The Quarter grew around stables, paddocks, fields, farms, cottages, workshops, and places for travelers to stay. Agriculture still occupies meaningful space within its newer walls: crops growing alongside houses, animals being tended close to busy streets, and wagons coming and going with feed, produce, and supplies. Its residents include ordinary families and tradespeople as well as pilgrims and members of the Cult. Not everyone here practices the same faith.

:::read-aloud
The road south brings you to something unexpected: another wall.

It is older than the great defenses you've seen around the Colony, its heavy stone weathered and softened by age. To the east, the wall stands tall, stretching away between the buildings. To the west, the stone gives way to little more than a crumbled foundation. Beyond the remains of the old wall lie the charred shells of houses, broken towers, and ruined streets, now overgrown with vines and wild grass. Whatever happened to this part of the city appears to have happened long ago, and you wonder why it has not been reclaimed.

As you pass through the gate, you see a tavern on the edge of the ruined district. A broken bell hangs from its roof. Warm light, the smell of ale, and laughter come from within.
:::

### Tarn at the Broken Bell

This is the Party's **first look toward Old Town**, not the start of the Shattered investigation. The Broken Bell is an ordinary, functioning tavern from the street. Do not deliver its later revelations, introduce its covert business, or explain the destruction of Old Town now. If the Party chooses to investigate, honor that decision; otherwise let the contrast between the ruins and the lively tavern speak for itself.

**Default meeting:** If Serevan recommended the Rest, word has reached Maelyn and Tarn is waiting near the tavern to guide the visitors. Tarn is not an Order officer; meeting the Party is an act of practical hospitality, not a summons. If the Party arrived without a referral, Tarn can recognize travelers looking for the Rest or simply offer directions when asked.

:::read-aloud
A broad-shouldered orc stands near the tavern door, a deep purple travel-worn cloak thrown over one shoulder and a plain, carefully maintained sword at his hip. He looks up as you approach, taking a moment to look over the group and its packs. His face is hard-set, but the creases around his eyes belie a soft edge to his manner. Curiously, his face is painted with two long white lines crossing vertically through each eye, from forehead to cheek. You don't recognize the marking.

TARN: “You the outfit Maelyn's expecting? Name's Tarn. Roadwarden.”

He tips his head toward the streets to the east.

TARN: “Rest's this way. Streets wind frough a bit. I'll show you.”
:::

If Tarn has not been told to expect them, replace the first line with **TARN: “Looking for Pilgrim's Rest? I'm Tarn. Roadwarden.”** Let the Party ask questions or enter the tavern if it wishes; Tarn does not hurry the characters away from a lead they choose to follow. If asked about the ruins, Tarn can identify **Old Town** and its long-ago destruction without giving a definitive account of its cause. His immediate purpose is to get travelers safely to Maelyn.

When the Party is ready to follow, continue the introduction:

:::read-aloud
Tarn leads you east, leaving the ruined streets behind. There is more sky between the rooftops in this part of the city. A stablehand leads a pair of horses past a wagon of hay. Beyond a row of houses, neat furrows of growing vegetables run up against a low fence. A few goats watch from a paddock. Someone is repairing a harness outside a workshop while neighbors exchange news over the fence.

Homes and barns stand beside little shops and open courtyards. You catch the smell of turned earth and fresh bread, of wood smoke and animals, carried together on the air. A child hurries past with a basket of rolls, pursued by a cheerful warning not to eat them all before reaching the next house.

For a district within the walls of a city, there is an extraordinary amount of room here—for crops, for animals, and, apparently, for pilgrims.

You also notice that the further you walk, the more people seem to wear the same face paint belonging to the Roadwarden - two white lines up and down over the eyes.
:::

**Give the Quarter ordinary life before philosophy.** Someone is gathering eggs; a pilgrim helps repair a cart wheel; a household shares a bucket from its well with a passing traveler. The Cult's influence can be felt in the openness of the welcome, but the people here are also simply growing food, doing work, raising children, and keeping animals.

:::gm-note
**The southern artisan precinct is elsewhere.** The broad working square near the newer South Wall contains the Cult's art collection and the Face of the Unknown. It is not visible on this approach and is not on the Dusk Road. Reserve its descriptive reveal for the later Cult investigation, unless the Party independently sets out to explore it now; in that case, stage a separate visit rather than inserting its imagery into the walk to the inn.
:::

## Pilgrim's Rest

:ref[Pilgrim's Rest]{#location.pilgrim-s-rest} occupies an enormous **footprint**—one of the largest continuous structures in the Colony by floor area, though it is not particularly tall. From the street it is clear that it began as several separate structures—perhaps three or four—that have gradually been joined by passages, enclosed courts, new rooms, and opened-up walls. The seams were never fully disguised. Different rooflines, windows and old exterior doorways tell the story of an inn that kept finding somewhere else to make room.

This is a functioning inn **and** the Cult's sanctuary. It provides meals, beds, conversation, privacy, practical help, and a place for those who have nowhere else they feel welcome. Some visitors have come on pilgrimage; others simply need a roof. Hospitality is not contingent on accepting the Cult's interpretation of the Veiled.

:::read-aloud
Pilgrim's Rest looks, at first, like several inns that have decided to become one.

It spreads along the street behind a succession of mismatched façades: pale stone beside dark timber, a broad old arch connecting two buildings, rooflines meeting at slightly different angles. Where there might once have been an alley, someone has put a roof over it. What was clearly once an exterior doorway now opens into a warmly lit passage, and beyond it you can see another room, and another. The building seems to extend sideways in every direction.

Warmth reaches you before you step inside: the smell of fresh bread, simmering vegetables, and a wood fire. Through the open entrance comes the low murmur of many conversations. The common room is large without being grand, assembled from spaces that were plainly built at different times. A long table runs through the opening where a wall once stood. Guests share food beneath rafters darkened by years of cooking smoke. Travelers sit alongside craftspeople and residents who appear entirely at home.

The furniture doesn't match. The blankets do not match. There is a place for everyone all the same.
:::

### Maelyn, the Host

:ref[Maelyn]{#npc.maelyn} is an elder elf and longtime steward of the Rest, as well as the Cult's most accessible leader. Play her as **humble, attentive, and quietly authoritative**, not as a mysterious oracle or a recruiter. She owns little herself, but knows the needs of the people in her care. She can discuss profound questions while serving dinner or mending a cuff. Her age comes through in the ease with which she remembers older versions of the buildings and the city.

If Serevan offered lodging and the Party accepted, his message has arrived; Maelyn knows visitors may be coming. **His introduction does not make them the Order's guests or oblige them to go into the Duskwood.** If they arrive without notice, her welcome is no less genuine.

:::read-aloud
A mature elf stands at the far end of the common room, sleeves rolled, helping someone carry a heavy pot from the kitchen. She sets it down, notices you, and makes her way over without appearing to hurry. Her clothes are simple and well kept, with nothing about them suggesting that she is in charge of this sprawling place—except that, as she crosses the room, three different people ask her questions and she answers each without breaking stride.

She brightens when she sees you, bringing her hands together and sighing with relief as if greeting a long-lost family member.

MAELYN: “The Light Remains! Welcome to Pilgrim's Rest. My name is Maelyn. I am so pleased that you have come, please come in and make yourself at home.”

She looks over the Party, taking in your packs and any injuries with the practiced attention of someone who has welcomed tired travelers for a very long time.

MAELYN: “We've rooms made for you. Would you like something warm to eat first, or somewhere quiet to sit? There's no wrong answer.”
:::

**If Serevan sent word**, she adds:

:::read-aloud
MAELYN: “Serevan sent a message. He said you might be coming, and that you'd had a most troubling day. He left the question of supper to me. I think that was wise.”

She winks as she says that, a smile again brightening her face as if sharing an inside joke that everyone is in on.
:::

**If the Party lingers**, a few responses convey her voice without a formal sermon:

- **“Is this a temple or an inn?”** MAELYN: “Yes, I suppose it is. Though most days the kitchen is considerably busier than the shrine.”
- **“What does the Cult believe?”** MAELYN: “That every pilgrim deserves somewhere to be welcomed. Some come to visit the Shrine, some are passing through, and some don't know where else to go. We make room for them all. That's why we call it Pilgrim's Rest.”
- **“Do you and the Order agree?”** MAELYN: “We both want people to be safe. We don't always agree about what makes a person safe.”

Maelyn's openness is sincere, **not proof that her conclusions are right**. She can be drawn to intense, unsettling experiences and sometimes mistakes a willing participant for someone ready to endure them. Neither her generosity nor that blind spot needs to become a crisis during the Party's first meal.

#### The Rooms Kept Ready

The staff never seems to scramble to find spare beds. **Every guest room they pass appears ready to receive someone**, whether or not a person is staying there: clean floors, made beds, folded linens, fresh water, and the small necessities a traveler might want. In a building this sprawling, the impression is striking. There seem to be rooms enough for dozens of additional arrivals, and all of them have been looked after. Readiness is a habit here. The rooms assigned to the Party are immediately available and especially well supplied, with hearth fires already lit, generous blankets, towels, writing materials, and food and water set out.

:::read-aloud
Maelyn leads you deeper into the Rest, along passages that bend around old walls and through archways that must once have opened to the outside. Doors stand ajar as you pass, revealing one neat room after another: beds made, linens folded, water set out, the furniture clean and waiting. Whatever the building's size, someone seems to have found time to attend to every corner of it.

At last she opens the doors to your rooms. Warmth rolls out from the hearths. The fireplaces have been lit, fresh towels lie beside neatly folded blankets, and there are pitchers of water, bread, and a few thoughtful necessities on hand.

MAELYN: “Here we are. I hope these will suit you. Supper will be ready when you are, and if you need anything, just ask.”
:::

If the Party asks why so many rooms are kept ready, Maelyn offers an ordinary answer first: travelers are not always able to give warning, and she dislikes turning away someone tired. If the Party pursues the Cult's beliefs, she may discuss the deeper tradition of preparing a welcome for any pilgrim who arrives. Let the Party's curiosity open that conversation rather than using an empty room as a prewritten revelation.

## Tarn and the Road Beyond

:ref[Tarn]{#npc.tarn} is an orc roadwarden who tends the route toward the Duskwood Shrine, escorts pilgrims, and retrieves people who need help coming home. His manner is practical, direct, and much less interested in mystical speculation than a visitor might expect from someone serving the Cult. Tarn does not dismiss its beliefs, but knows the difference between a strange story and dangerous tracks. **He is also familiar with the Cult’s intentional Veiled manifestations.** He knows their nature is different from the forest’s predators, even if he cannot explain every law governing them.

If Serevan asked the Party to investigate the forest, he requested Tarn’s availability. Tarn has guided other visitors out at Serevan’s suggestion before. He recognizes the familiar exercise: let outsiders see a genuinely dangerous forest, then decide for themselves how much longer they want to involve themselves in the Colony. He suspects there are things Serevan would rather the visitors did not learn, and sees little benefit in volunteering the Cult’s knowledge to people who may soon leave. **He will not fabricate an explanation if asked directly.** He has no idea this particular outing has been turned into a lethal ambush. Tarn can discuss the road during their walk from the Broken Bell, but **the expedition is not arranged until after the Party has settled at the Rest**. The Party is welcome to take its rooms, eat, explore, or rest without agreeing to go anywhere. If Tarn has already met them at the Broken Bell, continue that acquaintance rather than introducing the Roadwarden again.

### After the Party Has Rested

Give the Party a genuine opportunity to enjoy Maelyn's hospitality. Once the characters have had time to put down their packs and recover from the day, Tarn comes looking for them. He doesn't interrupt a meal or barge into their rooms; he finds them wherever they have made themselves comfortable.

:::read-aloud
Tarn finds you after you've had some time to settle in. He waits until he has your attention, his travel-worn cloak folded over one arm.

TARN: “All settled? Good. Maelyn'll see you're looked after.”

He glances toward the windows, then back to you.

TARN: “Heard you might be wantin' a look at the Duskwood. I keep the road to the Shrine, and I know where it gets nasty. If you decide to go, I'll take you.”
:::

If the Party **did not meet Tarn at the Broken Bell**, add **TARN: “Name's Tarn. Roadwarden.”** before he explains the road. If Serevan never suggested the forest and the Party hasn't expressed interest, Tarn can simply offer his help should they ever want to travel that way. His visit is practical hospitality, not an effort to recruit them for an expedition.

**If it is evening or too late for a sensible daylight departure**, Tarn adds:

:::read-aloud
TARN: “Wouldn't go tonight, mind. Duskwood's bad enough when you can see what you're stepping in. After dark, you don't even get that much. Best get a proper night's sleep and set out in the morning.”
:::

Tarn is giving experienced advice, not creating an invisible barrier across the road. If the Party insists on leaving at night, let them discuss the urgency and the risks. He will not casually lead pilgrims into the Duskwood after dark, but an actual emergency may change his judgment. Characters determined to travel without him remain free to make that choice.

Whether they intend to leave later today, in the morning, or not at all, Tarn ends with a simple arrangement:

:::read-aloud
TARN: “My room's next to Maelyn's, down the passage behind the kitchens. Find me when you're ready to head out. No need to rush on my account.”
:::

If the Party chooses the Hall of Remembrance or EGRESS instead, Tarn wishes them well and returns to his own duties. **Finding him is only necessary if they want his company on the Duskwood road.**

#### Availability and Purpose

The Cult offers the Duskwood route through Tarn. It is available alongside the Source-dependent Hall and Institute investigations. The Party may enter the forest expecting to find where the Veiled come from; **Tarn does not share that expectation**. He has seen enough of the Cult’s rites and manifestations to know the resemblance is false. What the Party finds has physical causes: tracks, caves, predators, engineering and people with motives. The monsters’ occult powers do not make them Veiled. Tarn accompanies the Party to protect it and to give an honest account of whatever it finds, not to perform a scripted revelation.

### Before the Party Departs: Vara Wants to Go Again

If this follows :ref[Prisoners]{#event.prisoners}, **interrupt the Party as it prepares to leave on whichever investigation it has actually chosen**: :ref[Duskwood]{#encounter.duskwood}, :ref[A Life]{#encounter.a-life}, or :ref[Containment]{#encounter.containment}. Do not trigger this merely because the Party has finished checking into the inn, and do not wait until it has already entered the ravine, archive, or Institute.

At Pilgrim's Rest, Vara can appear as the Party gathers its belongings or meets Tarn to depart. She has slipped away **after her EGRESS appointment**, tracked the Party to the Rest, and seeks out the PC with the forgotten-sibling connection. Uldren, unsurprisingly, is close behind. Run **“Vara Wants to Go Again”** from *Prisoners*: that page owns her dialogue, the selected PC's connection, the invitation, and **Trust 3 — Continued Participation**. An accepted invitation does not require the Party to choose Duskwood; Vara and Uldren may accompany its chosen investigation under the arrangements established in play.

If the Party leaves before Vara could plausibly finish her appointment, or departs from somewhere other than Pilgrim's Rest, stage the interruption at the first plausible meeting **before the chosen investigation begins**, using the alternative guidance in *Prisoners*. Don't teleport Vara or make her appear to have skipped an appointment that has not yet ended. Play and score this opportunity only once.

## Setting Out for the Duskwood

When the Party decides to take the Duskwood route, it can find Tarn in the room next to Maelyn’s, as he instructed, and arrange a departure. If he advised waiting until morning and the Party agreed, begin these preparations after that night’s rest. Give Tarn a practical moment to check the expedition’s equipment. If the Party meets him elsewhere, adapt the same behavior without sending anyone back to the inn simply to retrieve this scene. **If Vara’s participation request has not yet occurred, resolve that interruption before the Party sets out.**

:::read-aloud
Tarn finishes tightening a loose fitting before checking the expedition's supplies. They work down the line of packs, then glance at the Party's boots.

TARN: “Right. Anyone got a bad foot, tell me now. I ain't interested in you bein' brave about a blister.”
:::

If someone has a problem, Tarn quietly adjusts the pace and load. Ask who is coming and whether anyone needs to turn back early. Tarn makes practical arrangements for the return and checks that each person has heard the risks. If Vara has joined, Tarn puts the question to **her as well as Uldren**. His blind spot can appear after a clear yes: he may accept a volunteer’s answer without noticing why that person felt obliged to give it.

If Maelyn is present, Tarn leaves a piece of bread beside her cup. Their affection needs no announcement:

:::read-aloud
TARN: “You ain't had nuffin'.”

MAELYN: “Nor have you.”

She breaks the bread in two and holds out half. Tarn accepts it without argument. When he turns to leave, Maelyn notices a loose strap, pulls it snug, and steps aside. Tarn stands patiently for the adjustment before going on to check everybody else’s gear.
:::

A pilgrim returning from the Shrine might describe an unsettling experience in ordinary, searching language. Tarn listens without correcting the experience into either a miracle or a monster. If that pilgrim mentions claw marks, Tarn asks where they were seen and checks the route. This is how the Cult can welcome experiences others dismiss while its roadwarden still names a physical danger plainly.

Tarn’s current sword is plain and meticulously maintained. If asked why it has no story or name, he says his old sword is at the Rest, in a room kept ready for a guest. The former sword was a precious heirloom he voluntarily placed in passage. Tarn does not need to explain the Offering Chest or Maelyn’s whole history at this moment.

If the Party directly asks whether the Duskwood could have produced the goblin baby, Tarn does not pretend to believe it did. A simple **TARN: “No.”** may be all he says. If pressed, he can explain that he has witnessed the Cult’s own manifestations and that they are nothing like the physical creatures on this road. He does not volunteer a theory of mnemonic Weight or the Reading, and he does not lie to sustain Serevan’s theory. The Party remains free to reconsider the expedition on the strength of that answer.

At departure, use the familiar **“The light remains”** if the Party has heard it in town. Here it accompanies a checked strap and an open route home. If the Party teases Tarn, a dry **TARN: “You finished? Good. Wiv me.”** is enough; his competence and care matter more than bluster.

### The Ravine Approach

On the approach, give the Party a chance to read the terrain: tracks diverted toward a narrow route, cut timber where a natural fall might have been expected, and a high path with a view of the floor. These are opportunities to scout, bypass, or negotiate before entering the kill zone. Use the actual enemies' Stealth and ordinary exploration procedures when concealment matters; do not invalidate successful reconnaissance to force the opening volley.

When the apparatus becomes visible:

:::read-aloud
The path descends between rock walls. Thirty feet above the floor, a line of worked timber crosses one of the cave mouths. A cable runs from it to a suspended weight. Another gate stands farther along the ravine.

Tarn stops.

TARN: “That ain't a rockfall. Fink somebody wants us down there.”
:::

Point out climbable approaches, cover, the retreat route and the visible release mechanism before initiative. If the Party has identified concealed shooters, place them accordingly. An ambush is an enemy plan the players can disrupt, not a guaranteed surprise scene.

# Encounter

## Running the Ambush

| Keep in view | What matters |
|---|---|
| **The ground** | A roughly **30-foot-wide ravine** with ridges **30 feet above** the floor, two cave mouths, usable cover, climbable approaches and a genuine retreat route. A ridge is advantageous, not safe from a Vemerak's climb and burrow Speeds. |
| **Initial attack** | Four Black Claw ridge harriers occupy elevated positions. Two gatewrights maintain the second gate. The first Vemerak is released as the kobolds begin attacking; give exploration and scouting their real effects before initiative. |
| **Second Vemerak** | It begins **behind the visible second gate**. When the first Vemerak reaches **150 HP**, the gatewrights move toward the lever on their **own turns**; they cannot operate it on the threshold turn from an unreachable position. |
| **Fail-open gate** | The current design has a **counterweight and cable holding the gate shut**. Operating the release or severing that holding mechanism **opens** it. The Party can intercept the gatewrights, secure or jam the gate, block their route, negotiate or retreat. See the linked hazard; its statistics and failure behavior must agree with this design. |
| **Kobold withdrawal** | If the second Vemerak emerges, the Black Claws attempt to withdraw along actual escape routes. Capture, surrender or escape depends on what happens on the map. They do not automatically vanish. |
| **Tarn and companions** | Tarn protects the people he guides and has **no knowledge of this ambush**. If Vara and Uldren came, their presence and exposure are real; Uldren prioritizes Vara's safety. |
| **Hidden commission** | Serevan paid for the ambush anonymously. One **preselected gatewright foreman** holds the unsigned note; no kobold can name the sender. Finding the paper requires ordinary, player-initiated searching, not a scripted revelation. |

### Encounter Setup

Once danger begins, establish where the Party, Tarn, any companions, kobolds, Vemerak, caves, gate controls, cover and escape routes actually are. Use ordinary exploration, detection and initiative procedures. The Party can scout the position, avoid the kill zone, interrupt the release or simply withdraw; none of those outcomes invalidates the encounter.

**The actors have distinct purposes:**

- **Tarn** gets travelers home alive. He can identify a trap, direct a retreat and help the endangered, but cannot solve the encounter for the Party. He doesn't pretend the beasts are Veiled.
- **Black Claw harriers** use the ridges and cover to threaten travelers and keep them in the ravine.
- **Black Claw gatewrights** maintain the machinery and prepare the second release. Their paths, action economy and vulnerability to interruption matter.
- **Vemeraks** are real, dangerous predators, not trained allies or Veiled reconstructions. Their attacks and movement follow the actual creatures' abilities, not a scripted result.
- **Vara and Uldren**, if present, act according to where they really are. Uldren protects Vara; no one gains immunity because Serevan didn't anticipate their arrival.

#### Terrain Stakes

Use the actual ravine: elevation, obstructed sight lines, climbable paths, timberwork, machinery and the visible opening to retreat. The primary stakes are whether the Party can escape the initial predator, interrupt the second release and keep its companions alive. Do not add an unrelated rockfall, close the exit by fiat, or turn finding the lever into an invisible skill gate. Let the terrain and machinery respond plainly to player actions.

#### The Ambush’s Secret Patron

:::secret
**Serevan arranged the attack.** Before the expedition, he anonymously commissioned the Black Claw kobolds to prepare a violent encounter along the road Tarn would use. The instructions identified six visitors, the Dusk Road and an intended departure date. The kobolds could observe Tarn accompanying the Party, but Serevan did not explicitly name Tarn in the note. The kobolds supplied their own terrain, machinery and captured Vemeraks; those threats are entirely real.

Serevan wants the Party to **experience the danger of the Duskwood**, accept that the Order is justified in maintaining extraordinary protections, and eventually lose interest in the Colony’s deeper mysteries. He knows the encounter could kill someone and permits it anyway. **Whether he actively hopes for the Party’s death is deliberately unresolved**; the actionable truth is that he chose to put them and Tarn in genuine peril. The monsters are not illusions or trained actors, and no outcome has been scripted in his favor.

**Tarn is not involved.** He has led similar excursions for Serevan before, but those were honest visits to a dangerous place, not staged attacks. He neither negotiated with the kobolds nor agreed to use the Party as bait. He reacts to the trap as a real threat to his charges, because that is exactly what it is.

**The ambush was commissioned anonymously.** Serevan arranged the attack outside the Order's chain of command, using a brief, unsigned message delivered to the Black Claw kobolds. Before combat, designate one of the two Black Claw Gatewrights as the foreman who received and kept the instructions. Among the foreman's belongings is a folded slip of paper bearing a terse instruction:

> Six. Dusk Road. Tomorrow. 200 gold.

The note identifies the **six visiting PCs** (not Tarn, Vara or Uldren), the location, the expected date, and the promised payment. It describes the planned departure as it was known when the note was written; do not update the text if the Party changes its plans. It contains no signature, official seal, or other identifying mark. **Do not draw attention to the note.** If the Party searches the foreman's body or belongings, it discovers the paper through ordinary looting. If the foreman escapes with it, the evidence escapes too. Do not retroactively move the note to another kobold to ensure its discovery.

A captured kobold can confirm that the ambush was a paid job, but cannot identify the employer. The foreman can describe how the note reached the kobolds and what its instructions meant, but **cannot identify its anonymous sender**. The note is not proof of Serevan's involvement. However, the specificity of the instructions may raise an uncomfortable question: **who knew exactly how many outsiders would be traveling the Dusk Road, and when?** Let the Party make that connection for itself.

Serevan believes Vara will remain under Uldren’s care during the expedition and **does not know she has attached herself to the Party**. If he learns of her presence early enough, he will try to recall the arrangement; resolve whether a messenger can actually reach the kobolds before the ambush. Otherwise the trap proceeds and Vara is endangered by a plan he set in motion without anticipating her choice. Do not quietly remove her, cancel the attack without an in-world cause, or grant her immunity once combat begins.

If the Party never takes this road, the kobolds do not automatically attack it elsewhere. The commission does not compel the players to visit the Duskwood or make Tarn force the route.
:::

### Creatures

::embed{#creature.vemerak}

::embed{#creature.black-claw-ridge-harrier}

::embed{#creature.black-claw-gatewright}

Two Vemeraks are staged, **not** released together: the second appears only if its gate is actually opened. The full roster is deliberately dangerous. Preventing that release is a major, real reduction in pressure, and the kobolds' withdrawal is part of the encounter's actual action economy.

### Hazard

::embed{#hazard.black-claw-gate}

#### Gate Behavior

In this revision, the gate is **fail-open**. Its holding cable and counterweight keep the second Vemerak enclosed; the gatewrights' lever releases that hold. **Severing the cable or destroying the supporting mechanism opens the gate rather than sealing it.** A PC might instead brace, block or secure the gate; stop the gatewrights; interfere with the lever; or devise another plausible restraint. Use the hazard's actual checks and durability, but make sure its printed failure behavior matches this latest design before play.

Show what characters can observe about the cable, counterweight and latch without giving them a narrated correct answer. If they examine the apparatus or test part of it, their conclusions can improve from that evidence. Do not reverse the mechanism's behavior after they've acted.

### Rules

#### Tactics

**Harriers:** Fire from the upper approaches, moving between cover and exposed shooting positions using their actual turns. When the second Vemerak is released, surviving harriers withdraw where they have an available exit. A harrier can take over gate operation only if it physically reaches the lever and can spend the required action.

**Gatewrights:** Before the 150-HP trigger, protect the release route and preserve the mechanism. On the threshold, they recognize the change in plan; **on their next actual turns** they start moving toward the lever. At the default **90-foot walking route** and **Speed 25**, they cannot reach it and Interact on that first turn. If delayed, grabbed, frightened, blocked, persuaded or defeated, resolve those events normally. The gatewright carrying the unsigned note follows the same behavior as the other kobolds; do not shield that NPC from harm or force capture.

**First Vemerak:** Threatens the ravine floor with its printed capabilities, including climbing and burrowing. Fight it as a physical predator. It is not a Veiled and has no Reconstruction Condition or stabilization puzzle.

**Second Vemerak:** Remains contained until an actual release or mechanical failure. If freed, it enters the situation as another dangerous predator, not the kobolds' loyal pet. It may threaten them when position and actions warrant it, but do not rely on a scripted monster-on-monster fight to save the Party.

**Tarn:** Acts decisively to protect his charges. He may call out a visible danger or help someone out of the ravine, but does not know about Serevan's commission and cannot narrate away the Party's decisions.

#### What the Party Can Do

- **Scout or bypass.** Detect disturbed tracks, worked timber, exposed firing points and the gate before committing to the ravine; use an alternate route or retreat if the terrain permits.
- **Control elevation and cover.** Climb, take cover, break line of sight and reposition to limit attacks from either the ridge or the Vemeraks.
- **Prevent the second release.** Stop or redirect the gatewrights, obstruct their real path, secure the gate or otherwise interrupt the mechanism **without accidentally releasing a fail-open gate**.
- **Disrupt the attackers.** Force a surrender, negotiate with kobolds who can still respond, capture a survivor or cut off a genuine retreat route.
- **Protect companions.** Get Tarn, Vara, Uldren or endangered Party members clear of the ravine; no ally's survival is predetermined.
- **Examine the scene afterward.** Search belongings, examine the trap, question prisoners or take the evidence back to the Colony. The unsigned note is available only if the preselected foreman's belongings are actually searched.

There are **no mnemonic Sources or Veiled** in this encounter. Defeating the creatures or wrecking the apparatus creates ordinary physical consequences, not Dispersal Windows, Resonance Pressure or Identity Restoration.

### Staging the Ambush

#### First Gate and Opening Attack

The first gate opens as kobolds begin firing from elevated positions, **if the Party has not already disrupted their plan**. Establish the openings, shooters, escape routes and terrain they actually discovered. The kobolds are conducting an ambush, but success at scouting or taking a different path can defeat that plan. Tarn recognizes the man-made diversion and reacts to a real threat.

#### Second Gate: The 150-HP Turn

When the first Vemerak falls to **150 HP**, the kobolds signal the change:

:::read-aloud
One of the figures above you shouts toward the second cave. Two kobolds abandon their positions and run along the ridge toward the lever. Behind the closed gate, something heavy strikes the timber.
:::

Mark the intended second release openly. Move the gatewrights only on their actual turns; reaching and operating the lever are separate parts of the plan. At the keyed distance, they need more than their first movement turn to complete it. Explain what can be seen of the counterweight and cable, then let the Party decide what to interfere with.

If the Party disables the mechanism, track whether it is still **holding** the gate or has **released** it. Severing the holding cable is not the same as blocking the lever. If the gate opens, place the second Vemerak and run its actual actions. The Black Claws attempt to withdraw on their turns. A blocked escape may produce surrender, bargaining or further violence; the predators may endanger the kobolds as well as the Party.

If the Party leaves or bypasses the site, the surviving kobolds, creatures and damaged or functioning machinery remain where the fiction leaves them. Do not reset the ambush merely because the Party avoided it.

## Resolution


Dead creatures remain dead. Disabled machinery stays disabled until someone repairs it. Tracks lead to actual caves and bodies; nothing reconstructs from missing Identity. The kobolds’ attack has a material cause and an **anonymous paid commission**. If the Party searches the designated foreman or takes prisoners, it may learn about the payment and the precise target information; identifying the patron requires independent corroboration. Neither truth turns the Vemeraks into Veiled or provides a mnemonic Restoration technique.

The Duskwood really is dangerous. That reality is the basis for Serevan’s manipulation, not evidence that the Veiled originate there. The Party can learn this distinction with or without learning his involvement. Dawn can then make its approach through :ref[An Opportunity]{#event.an-opportunity}, subject to what the Party actually did.

### Evidence After the Fight

Let the Party examine ordinary evidence at its own initiative: tracks, tools, worked timber, the gate, the animals’ territory, the kobolds’ routes and whatever remains of the ambush. These support conclusions about the **physical** attack. There is **no planted crest, signed contract, convenient confession, or conspicuously important kobold** advertising Serevan’s role. The one unsigned note remains ordinary loot in the foreman’s belongings; it is not highlighted unless the Party actually finds it. Do not point the Party toward interrogating prisoners; if it thinks to take them, run the results honestly.

#### What the Captives Know

- **Any harrier or ordinary gatewright** can describe the construction, Vemerak containment, the planned release, and the instruction to target this group of travelers. These kobolds were told there was payment for the job. They know their foreman arranged it but **do not know Serevan’s name or the employer’s identity**. Do not let them magically know a conspiracy they were excluded from; equally, do not deny them what they genuinely saw.
- **The designated gatewright foreman** received the anonymous commissioning note and can explain its delivery, the expectation of **six** targets, and the promised **200 gold**. He can describe his own planning, but he **did not meet Serevan** and does not know who commissioned the attack. The note is not a confession or a signature.
- If the foreman escapes with the note, **do not move it to the next surviving kobold**. If the foreman dies, the note remains among the possessions on that body, discoverable by ordinary searching. The Party can investigate other kobolds’ testimony or pursue an escaped foreman; this chapter guarantees none of those discoveries.

**Getting an account should be earned.** A captured kobold may resist disclosing the paid job or the foreman’s role. Bargaining, credible protection, persuasive questioning, appropriate spells and other actual play can change that. Do not impose a mandatory secret interrogation contest or suppress things a prisoner truly knows. Even an entirely cooperative foreman **cannot identify the anonymous patron**; that separate discovery belongs to the Party’s subsequent investigation, if any.

If the interrogation reaches the commission, the foreman might answer in fragments:

FOREMAN: “We knew which way you were coming. Six of you. The Dusk Road. The note said tomorrow. That’s what we got.”

FOREMAN: “Two hundred gold to make sure you had a very bad day. Never saw the one who wrote it. You want a name, you’ll have to find it yourself.”

The foreman’s testimony and the note establish a **paid, deliberately targeted ambush**, not Serevan’s identity. The date, route and exact number of visitors may create a suspicion worth testing. Officials can challenge a captured attacker’s claims. Do not force a cover-up, reveal the sender by GM narration, or engineer a public reckoning unless the Party pursues and substantiates it.

#### Tarn’s Answer

Tarn is not surprised that the forest failed to produce a Veiled. He has seen the Cult invite manifestations without needing the Duskwood and has no reason to pretend this expedition overturned his beliefs. He gives a plain account of the predators and machinery, and acknowledges the Party’s observations. **Do not have him deliver the negative conclusion like a revelation he has just discovered.**

If the Party says that none of this explains the enormous black infant, he may simply grunt and nod:

TARN: “Aye. Don't.”

If asked whether he already knew, he answers truthfully rather than evading:

TARN: “I know these woods. I know what we've seen at the Rest. Not the same thing.”

He need not volunteer every Cult rite, reveal Maelyn’s beliefs, or speculate about how the Reading works. But if the Party asks a clear question, he does not invent a comforting forest theory to satisfy Serevan. One expedition does not logically prove the absence of every strange thing in the forest; the evidence here is enough to distinguish this **engineered, physical attack** from the Incursion in the Colony.

#### If Serevan Is Implicated

:::gm-note
**Tarn and Kelda did not authorize this.** If the Party uncovers the paid commission and tells Tarn, he is furious that a trusted guide and his charges were deliberately targeted. He does not reinterpret the ambush as harmless simply because it was politically useful. He can help the Party preserve a living witness and give an accurate account of the attack, but does not instantly become their political agent.

Kelda, if presented with credible evidence, should investigate the accusation in character rather than automatically dismissing it or betraying Serevan on the spot. It challenges her certainty about a leader she reveres. Serevan may deny an unproven accusation or be confronted if the Party independently establishes his role; he **does not** disclose the Reading’s secret merely because this separate wrongdoing has surfaced. Follow the actual evidence and the Party’s response.

If Vara was present, the risk to her was an unanticipated consequence of Serevan’s decision, not a reason to retroactively render the attack harmless. Carry the consequences forward.
:::

Record who survived, whether the second gate opened, the apparatus’s condition, any captives or agreements, the road’s safety, whether the foreman was identified and questioned, and what the Party actually learned about Serevan. Neither a slain Vemerak nor a repaired gate grants Identity Restoration. Return to the Colony with Tarn’s testimony and the Party’s evidence, then proceed to :ref[An Opportunity]{#event.an-opportunity} as appropriate.

## If the Party Does Not Intervene

The Duskwood is an **optional investigation**, not a mandatory combat. If the Party chooses the Hall of Remembrance, EGRESS, another lead, or simply declines Serevan's request, the Black Claws do **not** automatically pursue them into the city or relocate the ambush to force the scene. Tarn may continue tending his real road and reporting its hazards without creating evidence the Party did not personally uncover. The Reading's preparations continue according to events in the Colony, not a forest-encounter deadline.

If the Party scouts the ravine and bypasses or retreats from the trap, preserve the actual survivors, animals, machinery and what it learned. Tarn can give an honest report of what was witnessed; the Party does not receive a scripted revelation about Serevan or the Veiled for declining the fight.

:::design
**Pilgrim Quarter and Rest introduction:** This page owns first arrival, whether or not the Party investigates the Duskwood; :ref[Prisoners]{#event.prisoners} directs the Party here for Maelyn's welcome and owns Vara's Trust 3 request. After the rooms and a real chance to rest, Tarn checks in, advises against entering the forest after dark, and tells the Party to seek him beside Maelyn's room if it wants a guide. Vara's request interrupts departure toward whichever investigation the Party selects, not merely a decision to explore the Duskwood. The Quarter occupies former extramural farmland enclosed by a later South Wall, with most of the old wall still separating it from Abiding Way. Agriculture, paddocks and stables remain among its residences and workshops. Neither the northern approach to the Rest nor Tarn's southwest road passes the South Wall artisan square or the Face of the Unknown; that public collection and mask are reserved for the Cult investigation unless the Party chooses to explore them independently. The Rest's unusual scale is architectural and lateral, not magical; its prepared rooms are experienced as ordinary, generous hospitality before any deeper meaning is discussed.

**Ravine design record:** Chat recovery: Encounter Design Part II, 6ae0b7b4-8d08-83ea-98c3-3ed836bee8e3. User accepted two Vemeraks, four–six kobolds, mechanical release and half-health response. The latest assistant’s roster and component values were recoverable; its downloadable full stat blocks were not. Replacement kobold mechanics and component durability details are additions to the source. **Newly established truth:** Serevan covertly commissioned this real attack to impress Duskwood danger upon the Party, without telling Tarn. Tarn already knows the Veiled do not come from the forest because he has witnessed intentional Cult manifestations. One predesignated gatewright foreman carries an **unsigned, anonymous note** and knows the paid ambush arrangement but **cannot identify Serevan**. A search of the foreman’s belongings can reveal the note; actual attribution requires additional investigation. The latest encounter notes also define the second gate as **fail-open** if its holding cable is severed, a change that must be reflected in the linked hazard profile. The opposition, 150-HP trigger and keyed map dimensions remain unchanged; gate counterplay now follows the latest fail-open choice.
:::

## Production Layout

Map specification: :ref[Duskwood Ravine]{#map.duskwood-ravine}. These are the encounter's default keyed positions; actual play takes precedence.

Use a **140 × 100 foot** footprint with a winding 30-foot-wide floor and ridges 30 feet above it. Keep the southern approach open for retreat. The first cave opens near the northern end; the gated second cave is visible on the opposite wall. Mark two climbable routes, broken sight lines, and cover on the floor. Agree surface difficulty using the usual climbing rules before it matters.

Put two harriers on each ridge. Put the gatewrights at the far end of a **90-foot walking route** to the second gate's lever, with their route drawn openly. At their printed Speed 25, three Strides cannot reach it; they need a later turn to finish approaching and Interact. Recheck the distance if movement changes. Gatewrights who spend an action doing something else make correspondingly less progress. Do not operate the release remotely.

Draw the latest **fail-open** mechanism: a taut holding cable and counterweight keep the gate closed; releasing their hold or severing the cable allows the Vemerak to force the gate open. Label lever, latch, holding cable and counterweight so players can inspect the mechanism and make an informed intervention. Reconcile the linked :ref[Black Claw Gate]{#hazard.black-claw-gate} profile with this behavior before play. Place the second Vemerak only when the gate actually opens. No additional rockfall hazard is required.
