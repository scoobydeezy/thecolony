---
# yaml-language-server: $schema=../../../schemas/event.schema.json
id: event.the-manor
slug: the-manor
name: The Manor
summary: An ownerless Manor contains an annotated map of the Colony.
function: Open Act II
synopsis: >-
  Darkwing reaches an apparently ownerless Manor through a branch-specific lead and discovers subtle signs that someone still maintains and uses it. Inside is a detailed annotated map of the Colony, its factions, institutional questions, and several actionable leads. The map opens Act II without dictating which investigations Darkwing must pursue.
part: part.act-2
chapter: opening
order: 2
leadsTo:
  - to: event.the-broken-bell
    thread: thread.the-reckoning-is-coming
  - to: event.the-institute
    thread: thread.egress
  - to: event.the-way-out
    thread: thread.crescent-island
  - to: event.the-veiled-house
    thread: thread.crescent-island
  - to: event.the-thin-place
    thread: thread.the-face-of-the-unknown
  - to: event.the-confluence
    thread: thread.faction-conflict
links:
  - npc.pepe-sylvya
  - npc.silas-venn
variesBy:
  - branch.the-reading
onPaths:
  - path.the-reading-succeeds
  - path.the-reading-is-stopped
variants:
  - key: succeeds
    when:
      - path.the-reading-succeeds
    summary: Pépé Sylvya finally makes sense, and the records point to an ownerless Manor.
    synopsis: >-
      The Aspis Administrator resumes the impossible-records investigation that was interrupted. Having now witnessed his first Reading and watched new discontinuities appear in records he personally understands, he can reinterpret the older anomalies. One property stands out: a large Manor that remains maintained and supplied despite having no coherent remembered owner. The Party investigates and finds unmistakable signs of current occupation alongside a detailed annotated map of the Colony, its factions, and several actionable leads.
  - key: stopped
    when:
      - path.the-reading-is-stopped
    summary: An apparently empty Manor becomes Vara's refuge—and turns out not to be empty.
    synopsis: >-
      Uldren needs somewhere outside the Order's immediate control where Vara will not become Dawn's political centerpiece. Witness records identify a large Manor from which possessions were once recovered after its owner could no longer be established; the house is believed to be empty. The Party brings Vara there as an improvised safe house and finds subtle evidence that someone still maintains and uses the property. Inside is a detailed annotated map of the Colony, its factions, and several actionable leads.
    leadsTo:
      - to: event.the-observer
        thread: thread.the-observer
      - to: event.the-broken-bell
        thread: thread.the-reckoning-is-coming
      - to: event.the-thin-place
        thread: thread.the-face-of-the-unknown
      - to: event.the-institute
        thread: thread.the-missing-father
      - to: event.the-way-out
        thread: thread.the-dusk-of-the-dawn
      - to: event.the-veiled-house
        thread: thread.the-first-witnesses
      - to: event.the-way-out
        thread: thread.crescent-island
      - to: event.the-veiled-house
        thread: thread.crescent-island
      - to: event.the-institute
        thread: thread.egress
    links:
      - npc.vara-cairn
      - npc.silas-venn
      - npc.pepe-sylvya
      - npc.uldren-harthwright
status: draft
readiness:
  status: compiled
provenance:
  - doc: Campaign Outline
    heading: Session 5 — Dawn / The Morning After
  - doc: Campaign Outline
    heading: The Manor Investigation Model
  - doc: Character Briefs
    heading: The Observer - Silas Venn > The Manor
---
:::gm-note
**At the table:** *The Manor* is the hinge between the mostly guided Act I and the open investigations of Act II. Darkwing reaches the former Lord-Mayor's neglected estate and discovers three rooms whose condition is sharply at odds with the rest of the building. Its dining room holds the **full physical map of the Colony**. Until now, people have largely directed the Party through the city. Here, Darkwing can finally see it as a whole and choose where to go.

**Entering question:** *Which of the map's questions does the Party most need answered—and what will the Colony do while it looks?*

**Narrative destination:** The Party chooses its next investigation. The Manor's resident is **not home**. Do not reveal his identity or explain his movement between rooms.
:::

## Before Play

- **The map is the centerpiece.** Have the full-size illustrated Colony map (`map_illustrated_annotated_V5.png`) ready but out of sight until the dining-room reveal. Give players time to gather around and examine it, and keep it accessible throughout Act II.
- **The estate:** Prepare an overgrown hilltop property with a deteriorating exterior, locked outer entrances, and no obvious activity. It is the former residence of Lord-Mayor Pépé Sylvya, familiarly called *the Manor*.
- **The contrast:** Most rooms and halls are dusty and deteriorating. Only **the living room, one small bedroom, and the dining room** are clean and furnished for use. Their **doors and thresholds show no corresponding wear from being opened**. Do not supply an explanation for this contradiction.
- **The Reading branch:** If the Reading was stopped, Uldren guides Vara and Darkwing here to escape the square. **Check whether Vara reached the final page of the Book and learned about her father**; her response to the map depends on that fact. If the Reading succeeded, Perrik leads Darkwing to the former Lord-Mayor's residence after uncovering the Pépé records. Neither guide knows the present resident.

**GM truth:** Silas uses his threshold-travel ability to arrive directly inside the rooms he uses. He does not traverse the corridors, operate their doors, or leave normal tracks through the house. The Party may discover those discrepancies, but do not tell it the mechanism, have an NPC deduce teleportation for it, or stage an early appearance by Silas.

The Party does not need another investigation to reach the property. **The locked doors are an obstacle to entering a house, not a gate on Act II.** Let plausible ordinary methods work.

## Arrival — The House on the Hill

:::branch{when=path.the-reading-is-stopped}
Uldren knows the address and the property's reputation. He has not personally secured or inspected it. He is bringing Vara away from the square, not delivering her to an established safe house.
:::

:::branch{when=path.the-reading-succeeds}
Perrik's documents identify the address as **Lord-Mayor Pépé Sylvya's residence**. The historic ownership is established, but the later property record is confused: deliveries, repairs, and expenses continue without a coherent current owner. Perrik brings the Party to a real door, not another diagram.
:::

:::read-aloud
The streets grow quiet as you leave the center of the Colony behind. Above the roofs, a solitary manor sits on a low hill, well back from the surrounding streets.

The approach must once have been impressive. A broad drive curves through grounds that have long since stopped resembling a garden. Weeds fill the gravel. Bushes have grown across the path, and the stone edges of old flowerbeds are disappearing beneath roots and ivy.

The house itself is enormous, though age has been less kind to it than its proportions suggest. Shutters hang crookedly. Rain has stained the pale walls. One corner of the roof has begun to sag, and the windows stare down through grimy panes.

At the end of the drive, broad steps lead to a pair of heavy doors.
:::

### Getting Inside

The outer doors are locked. No one answers a knock. Let Darkwing pick a lock, force an entrance, find a workable window, use magic, or try another credible approach. No occupant appears to challenge them.

## Inside the Manor

Present the rooms in the order below when the Party's exploration permits it. If the characters deliberately take another route, honor that; the intended pacing is **ordinary abandonment → an inexplicably kept room → a second kept room → personal reactions → the map**.

### The Entrance Hall

:::read-aloud
The air inside is still and cool, with the faint smell of old wood and dust.

A grand entrance hall opens beneath a high ceiling. Its furniture is draped in linen gone gray with age. Dust softens the edges of the staircase and lies thick across a side table. Beyond the hall, an open doorway reveals a room full of sheet-covered chairs; another leads into a corridor where the wallpaper has begun peeling from the walls.

Your footsteps leave clear marks on the floor.
:::

Other guest rooms, galleries, storage spaces, and service corridors are similarly neglected. These rooms need not conceal separate puzzles or rewards. Keep the attention on what the Party can actually see and touch.

### The Living Room

:::read-aloud
The door resists when you try the handle. It takes a firm push to break it free of the frame, and the hinges complain loudly as it swings inward.

Beyond it, the floorboards are swept clean. Daylight passes through clear windows onto two chairs facing a hearth. Pale ashes rest beneath the grate. One chair has a folded blanket over its arm and several books stacked beside it. On a small table, an empty cup has been washed and set upside down to dry.

At your feet, on the hallway side of the doorway, a narrow ridge of dust still lies across the threshold.
:::

Let players inspect the hearth, furniture, books, cups, windows, door hardware, or floors. Nothing needs a concealed clue roll to reveal the basic contradiction. If they compare the doorway with the swept floor, the difference is plain: there are no connecting tracks through the dusty hallway, and the door hardware shows no recent use.

### The Bedroom

The next clearly kept room is a modest guest bedroom, not the Manor's grand master suite. Other bedrooms are dusty and unused.

:::read-aloud
The bedroom door is closed. The handle is tarnished, and dust has gathered in the grooves of the frame. It opens stiffly.

Inside, a narrow bed stands beneath a clean window. The covers are pushed back, and the pillow bears a shallow crease. A few garments hang over the back of a chair. A lamp sits beside a small stack of books, and a washbasin has been emptied and wiped clean.

The boards beneath the bed and around the chair are free of dust. In the corridor outside, your tracks are still the only ones visible.
:::

If inspected, the door's latch, hinges, and the dust at the threshold show the same lack of ordinary passage as the living room's. The clean condition of the room is not evidence that anyone has been opening and closing its door. Do not place a portrait, signed diary, named correspondence, or personal effects that identify Silas. He is not here.

### Responses to the Rooms

Allow a moment for the contrast between the maintained rooms and the untouched corridors to land before introducing the dining room.

:::branch{when=path.the-reading-is-stopped}
Uldren's first concern remains **safety**. He checks the window latches, the available water and bedding, and whether anyone outside could see Vara from the room. The furnishings are personal, but modest: they suggest someone making use of an overlooked corner of the estate, not an owner reclaiming a grand home.

:::read-aloud
Uldren tests the bedroom window, then glances at the clothes draped over the chair and the clean basin beside the bed.

**ULDREN:** “Well. It would appear we are not the first to find this house useful.”

**VARA:** “You said it was abandoned.”

**ULDREN:** “So it appeared. And most of it certainly is.”

He looks through the doorway at the dust-covered corridor, then back at the small collection of belongings.

**ULDREN:** “Whoever uses these rooms seems to have made no effort to reclaim the rest of the estate. No servants, no visitors, no attempt to make the house presentable. They've been quite content to let everyone believe it's empty.”

**VARA:** “You think they're hiding?”

**ULDREN:** “I think they'd rather not be found.”

He checks the window latch once more, then gives her a small, reassuring look.

**ULDREN:** “Under the circumstances, Misstress Cairn, I find that rather encouraging.”

**VARA:** “Except we've just broken into their house.”

**ULDREN:** “Yes. I suspect discretion may be a quality we have in common.”
:::

Uldren does not claim to know the occupant's motives or whether the Manor is safe. His judgment is practical: **this does not look like someone exercising the old Lord-Mayor's authority over an estate; it looks like someone using a place the city has stopped noticing.** He will still check entrances and arrange a watch if Vara stays.
:::

:::branch{when=path.the-reading-succeeds}
Perrik notices that there are clean rooms, but does **not** notice the significance of the fact that most of the house is in disrepair. To him, the occupied bedroom is proof that his search worked.

:::read-aloud
Perrik takes one look at the bed, the clothes over the chair, and the clean washbasin.

His face lights up.

**PERRIK:** “HA! I KNEW IT!”

He strides into the room, cups his hands around his mouth, and bellows down the empty corridor.

**PERRIK:** “PÉPÉ! PÉPÉ SYLVYA! COME ON OUT!”

He pauses, listening. Nothing answers.

**PERRIK:** “IT'S PERRIK TALLOW! FROM THE CLEARING HOUSE! WE HAVEN'T MET, BUT I HAVE AN EXTRAORDINARY AMOUNT OF YOUR MAIL!”

He ducks his head to peer behind a chair, then looks under the bed.

**PERRIK:** “You can stop hiding! I've found the house! I've found your office! I know about the municipal authorizations!”

He straightens and turns to you, delighted.

**PERRIK:** “He's here somewhere. Look at the place! Of course he's here.”
:::

Perrik's documents really do establish Pépé as the historical Lord-Mayor and this as his residence. They do **not** establish that the current occupant is Pépé. Let the players notice the undisturbed doorways themselves; Perrik is much too excited to examine them.
:::

### The Dining Room — A City on the Table

The dining room is the third maintained space and the scene's central reveal. Let the characters open its door by ordinary means, with the same lack of recent use visible on the hall side. What is inside is not a clean ceremonial room: it is a heavily worked-in study.

:::read-aloud
The next closed door bears the same tarnish at its handle and a thin line of dust where it meets the frame. As it begrudgingly opens, the scent of old paper and ink replaces the stale air of the corridor.

This room was once a dining room. A long table dominates the center of the room, light falling across it from tall windows.

The sideboards that line the walls are crowded with books, rolled plans, measuring instruments, rulers, inkpots, and stacks of paper held down by whatever was close to hand. Notes have been pinned to boards propped against the walls. Small bundles of correspondence are tied with string; other sheets lie open beside half-finished calculations. A chair stands angled away from the table.

Across the table, spread beneath the instruments and loose papers, lies a map.

As you examine it, you see that it's a map of **the entire Colony.**

The River Foam. The bridges. The walls. Streets you have walked and buildings you recognize. Districts you've only heard named. All of it drawn in extraordinary detail.

And across its surface: corrections, symbols, circles, lines, and notes in several colors of ink.
:::

**Place the actual, large Colony map on the players' table now.** Stop narrating. Let the players recognize locations, examine annotations, and make connections for themselves before NPC dialogue draws attention to anything specific.

#### If the Reading Was Stopped

::::branch{when=path.the-reading-is-stopped}
Let the players examine the physical map first. Vara's reaction depends on **how far she progressed through the Book before the Reading stopped**. These are alternatives; use the one established by Act I, not a new roll.

**If Vara reached the final page and learned about Marek:**

:::read-aloud
Vara has been following the roads and corrections across the parchment, but her eyes stop on a small mark in the lower-left corner.

Her hand goes still.

**VARA:** “Wait.”

She bends closer, then touches the mark with one fingertip.

**VARA:** “I know that mark.”

For a moment she seems unable to decide whether to laugh or cry.

**VARA:** “It's his. My father's.”

She looks up at you, the excitement of the map giving way to something much more personal.

**VARA:** “MC. Marek Cairn. I... I didn't remember him until I read his name in the book. But this map... he made it. This is his mark.”

She closes her eyes as tears begin to stream down her face.
:::

This is a recognition she **earned in the Reading**, not a memory spontaneously restored by the map. Give her and the Party room to respond. The mark establishes Marek's hand in the map without identifying its other contributor or explaining why the work remains in the Manor.

**If Vara did not reach the final page:**

:::read-aloud
Vara leans over the map, her eyes moving quickly between the older lines and the corrections laid over them.

**VARA:** “Oh. That's clever.”

She points from one annotation to another, reading the compact surveying marks as easily as the streets themselves.

**VARA:** “That isn't a second road. It's the old boundary. This mark says the first survey was wrong, and this one shows where they corrected it. They kept both.”

She moves to another part of the map and begins explaining the notations there, without needing to work them out.

Uldren watches for a moment.

**ULDREN:** “Where did you learn to read these?”

Vara opens her mouth, then stops.

**VARA:** “I don't know.”

She looks back at the marks.

**VARA:** “I just know what they mean.”
:::

Vara can read **cartographic and surveying notation** with an ease she cannot explain. Adapt any example of notation to the actual physical markings the players can see. Do not give her Marek's Name or identify the lower-left mark in this version.
::::

#### If the Reading Succeeded

:::branch{when=path.the-reading-succeeds}
Let the players study the map before Perrik gets a proper look. His first reaction is not delight at an administrative discovery. It's the belated realization that he has brought six armed adventurers into the workspace of a stranger—and spent the last several minutes shouting that stranger's presumed name down the halls.

:::read-aloud
Perrik comes up beside the table, still clutching the Lord-Mayor's property records.

He climbs up onto the table and looks down at the map.

**PERRIK:** “Oh.”

His eyes follow the markings around the Colony: the districts, the institutional sites, the annotations made in different colors. One purple line catches his attention. He traces it from the slums to the location marked **The Broken Bell**.

He looks back at the papers in his hand.

**PERRIK:** “Oh, shit.”

He bends over the table again, squinting at a more recent note.

**PERRIK:** “This isn't just a map. Somebody's been keeping track of what's happening here. Recently. Very recently.”

Another look at the papers.

**PERRIK:** “I'm beginning to think the person living here might not actually be Pépé.”
:::

Perrik has not identified the resident or the map's purpose. He has only separated **historical ownership** from **present occupation**—a distinction his excitement initially caused him to overlook. If the players connect the purple line or other marks to recent events, let those conclusions come from their examination. Invite a player-authored trace of Vara to surface if its owner wishes; no one regains conscious memory of her here.
:::

## Reading the Map

The map should invite examination, not function as a quest menu. The GM knows what the annotations refer to; the Party discovers their meaning through observation and further evidence.

### What the Marks Mean

- **Red annotations** predate Darkwing's arrival in the Colony.
- **Purple annotations** were made after Darkwing arrived. Their connection to recent events provides a timeline of continuing work.
- **Red circles around buildings** indicate **Keystone locations**—important capabilities, not mandatory route stops or automatic rewards.
- **Purple Xs** mark locations in the **Shattered Dead Drop Network**. The repeated symbol is visible before its full significance is established.
- **The purple line from the Slums to the Broken Bell** connects the Gressa Incident to the Shattered's base of operations.
- **Marek Cairn's mark** is in the **bottom-left corner**. If Vara reached the final page of the Reading, she can recognize it as her father's. Otherwise, its identity remains unexplained.

Do not read this legend to the players. Let them compare ink colors, marks, and geography and draw conclusions. When they ask questions or follow evidence, confirm observations the map genuinely supports without providing the interpretation of every mark.

### Leads the Party Can Follow

| Mark | Immediate lead |
|---|---|
| **The Broken Bell** | **THE RECKONING IS COMING**, the purple connection from the Slums, and a place to question the Shattered after the public strike on the Bell of the Sun. The tavern and the civic bell are distinct locations. |
| **Purple Xs** | A distributed network of possible Shattered caches, not a series of required encounters. |
| **Pilgrim's Rest / Face of the Unknown** | The Cult's sanctuary and its ways of representing and receiving the Unknown. |
| **EGRESS / Engram Vault** | A partly readable reference, **`#-9.#3/#-OCC/R#22-3`**. Missing characters are physically illegible, not wildcard notation. |
| **Crescent Island — Dawn** | An older family or Dawn mark that Miriel Stoutfoot may recognize from her inherited Charter. |
| **Crescent Island — Veiled House** | A **separate** mark identifying an earlier Keeper residence and a different investigation. |
| **The Clearing House** | Perrik and the Claims Registry can cross-reference objects, property, debts, and obligations found along other routes. A support resource, not a sixth major route. |

:::secret
The map contains more than one cartographic hand. Some older corrections preserve the habits of **Marek Cairn**, the forgotten cartographer who helped the Observer map the city's roads, homes, and boundaries. **If Vara reached the Book's final page, she may identify her father's mark**.
:::

## Settling In and Setting Out

:::branch{when=path.the-reading-is-stopped}
Uldren prioritizes shelter, drinking water, defensible entrances, and keeping Vara out of public view. The maintained rooms suggest another discreet occupant rather than a restored mayoral household; he treats that as a reason for caution, not an invitation to leave the relative safety of the Manor for the square.

Uldren will insist that he and Vara remain at the Manor.
:::

:::branch{when=path.the-reading-succeeds}
Perrik can confirm from his documents that Pépé was Lord-Mayor and the Manor was his residence. The current inhabitant is another question, and the map has finally made Perrik realize it.

Perrik will make the Manor his new base of operations.
:::

Retain a copy of the map for the players to reference at any time.

Ask which marks or locations interest the players and where they want to go. Do not prescribe a route order. The five substantial Manor investigations are self-contained lessons in Identity. Roughly **two substantial routes** is an expectation for pacing, not a quota or completion gate. A third remains possible while other people continue acting.

### The Confluence Is Not a Route Counter

:ref[The Confluence]{#event.the-confluence} begins when investigation becomes implementation: the party has seen incompatible partial answers, factions are acting on conclusions they regard as sufficient, and the Reading's consequences bring those efforts into a substantial collision.

Between sessions, the **Colony Turn** advances eligible champion-led operations under :ref[the faction rules]{#rule.faction-goals}. Show that movement in people and places: the Order recalls patrols, Dawn convenes supporters, EGRESS seals a wing, Witnesses move an Asset, etc.

The eventual realization should be:

> **We can still investigate. But the Colony is not waiting for us.**

## What to Carry Forward

Record which rooms Darkwing entered and by what means, what it noticed about the undisturbed doorways, whether Vara remains here, and what Perrik established about Pépé's former residence versus its current occupant. On the stopped path, record **whether Vara recognized Marek's mark or only understood the surveying notation**; this depends on her actual progress in the Reading. Record who has access to the map or copies of it.

Record the annotations actually noticed, the first lead chosen, personal promises, and independent plans. Do not assign the Party knowledge of a hidden mark it did not investigate.

**The first Manor visit reveals the board. The second will reveal the person who made it.**
