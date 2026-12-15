---
# yaml-language-server: $schema=../../../schemas/encounter.schema.json
id: encounter.witness-me
slug: witness-me
name: Witness Me
summary: The house proves that objects lose meaning when stripped from their place.
function: "Identity: Context"
synopsis: >-
  Darkwing applies the Hall of Remembrance lesson by identifying which possessions belong together, but the Veiled House demonstrates that those relationships remain incomplete without context. Removing the one object still where it belongs ruptures the house into an impossible but fixed maze of repeated Hearths. Resolution requires restoring not only which things were connected, but where and how those relationships existed.
part: part.act-2
chapter: the-manor-routes
order: 10
event: event.the-veiled-house
leadsTo:
  - to: encounter.the-burden
    thread: thread.the-first-witnesses
links:
  - npc.celia-harthwright
  - asset.ledger
status: draft
readiness:
  status: compiled
provenance:
  - doc: Campaign Outline
    heading: Manor Route 5 — Witnesses
  - doc: Encounters
    heading: 10. Witness Me — Veiled House
---
:::gm-note
**At the table:** *Witness Me* begins when the Greater Insistent Door Knocker comes free in :ref[The Veiled House]{#event.the-veiled-house}. The house becomes a fixed-on-discovery maze. **No House Keeper appears until the Party submits an incorrect Context arrangement.** Every such Incursion is **Class IV**.

**Faction spotlight:** Witnesses. This house forced the Order to acknowledge that preserving objects without preserving their Context could destroy evidence. Its former Catfolk Keeper opposed that conclusion.

**Objective:** Find five displaced household objects, deduce which **historical Hearth thresholds** belonged to their rooms, and submit the arrangement through the chalk slate.

**Board:** Sixteen Hearth variants, six waypoint rooms, and six Context positions. **Only one South door exists:** wherever the Party mounts the Knocker.

**Track:** Permanent reciprocal maze connections, the Knocker's current location, other object placements, exact **STOP** feedback and any active House Keeper.

**Finish:** Zero wrong placements Restores Context and makes the Knocker safe to keep.
:::

## Before Play

- **Handoff:** Begin where :ref[The Veiled House]{#event.the-veiled-house} ends: the Party is inside the **Hearth Room**, the Knocker has just disengaged from the door, and the room's last correct relationship has broken.
- **Evidence:** Prepare the room-specific :ref[waypoint observations]{#handout.house-waypoint-observations}. **Waypoint architecture, household notes, and environmental clues** are trustworthy; the new maze connections, decorative oddities and generated entrance directions are **not** historical evidence. Check that the separate waypoint slips match this version’s subtler clues.
- **Topology:** Assign each of the sixteen Hearth cards one permanent variant. Designate the original Hearth as one of those cards and include it among the available destinations once the rupture occurs. Keep a separate GM ledger of reciprocal connections and a separate **historical answer key**.

### Table Components

- :ref[Veiled House Hearth]{#map.veiled-house-hearth} — a master six-threshold Hearth diagram (**North, East, South, West, Up, Down**) that applies in every copy.
- **22 topology cards:** sixteen named Hearth variants; six unique waypoints (**Parlor, Kitchen, Study, Garden Room, Bedroom, Storage**).
- Six object tokens/cards: **Knocker, service bell, framed picture, hat stand, slippers, key board**. One six-slot Context workspace and a GM answer sheet. **Track which Hearth currently holds the Knocker.**
- A chalk-slate card with changeable messages; a **two-way connection ledger**; PC tokens; a House Keeper marker, **Class IV Ward/HP** tracker for failed submissions, and encounter conditions.
- Room-by-room :ref[waypoint observation slips]{#handout.house-waypoint-observations}. Optional: dressed Hearth tiles, object props, room-discovery cards.

## How to Run This Encounter

This is **a fixed mapping expedition and five-relationship deduction puzzle**. The maze can mislead; the GM must never change a discovered route or falsify a historical clue.

1. **Break the last Context.** The Knocker disengages, the Parlor–Hearth door vanishes, and the Parlor's exterior exit disappears. **No Keeper manifests.** Darkwing holds the only object capable of opening any Hearth's otherwise blank **South wall**.
2. **Map the maze.** Read each card’s short room introduction on first entry. Reveal each unexplored connection once, recording both endpoints. The sixteen Hearths look distinctly wrong; the five non-Parlor waypoints hold objects and historical clues. The Parlor no longer leads outside.
3. **Use the portable door.** Mounting the Knocker creates the **only active South door**, in that Hearth. Removing it closes that door, but **does not erase its mapped destination**. A South-to-South link can become an impasse when the Knocker is taken away.
4. **Distinguish present from past.** Current maze connections are not evidence of which rooms historically adjoined which Hearth thresholds. Give the appropriate observation slip when a waypoint is examined.
5. **Submit a Context arrangement.** In **any** Hearth, mount the Knocker at South, place the other recovered objects at the five remaining slots, and answer the quiescent slate's question. Each missing or wrong placement yields one **STOP**—an exact count, never an identification of the error.
6. **Resolve the result.** An incorrect submission summons the **silent Class IV House Keeper**, which must be Dispersed before resubmission. A correct one Restores the house and the coherent Keeper, and the Knocker becomes the Party's reward.

**GM emphasis:** Keep the maze graph, current physical door states, and historical Context answer **separate**. Let players discover and revisit rooms reliably. Don't require skill checks to submit theories or use the House Keeper to explain their errors.

## Opening — The Last Correct Door

The Knocker was on the **Hearth-facing side of the Parlor door**. Using or removing it breaks the last intact Context relationship; ordinary entry and door closure did not.

:::read-aloud
The iron fitting slips free, and the entire door knocker rips free from the door. For an instant the sound of the large iron knocker seems to come from all around you.

Then the door is simply gone.
:::

The slate has changed. Its words are now:

:::read-aloud
**THAT'S NOT WHERE THAT GOES.**
:::

:::gm-note
The slate changes only while unwatched; do not describe chalk moving before the Party's eyes. For the **first new connection traversed after Rupture**, draw a **different Hearth**, redrawing any waypoint or the starting Hearth. Subsequent connections use the normal topology procedure. **All South walls are blank** until the Knocker is mounted at one of them.
:::

# Encounter

## GM Quick Reference

| Moment | Run this |
|---|---|
| **Initial Rupture** | Knocker disengages → maze and lost exterior exit; **no Incursion or Ward**. All Hearth South walls are blank. |
| **Portable South door** | Only the Hearth **holding the mounted Knocker** has a South door. Mount/retrieve it freely; mapped destinations remain fixed. |
| **New passage** | Draw a card, assign destination orientation, and record **both** endpoints permanently. A blank South can be an arrival endpoint but not a departure. |
| **Waypoints** | Five objects and historical clues; Parlor's exterior exit is missing until Restoration. |
| **Submit** | In any Hearth, Knocker at South; slate asks **IS EVERYTHING WHERE IT BELONGS?**; write an affirmative answer, no check. |
| **Wrong answer** | **1–5 STOPs** equal wrong/missing placements. Silent **Class IV Keeper** manifests; further submissions blocked. |
| **Dispersal** | Keeper reaches 0 HP → slate clears; no automatic Reconstruction. |
| **Right answer** | Zero errors → Context Restored; coherent Keeper and removable Knocker. |

**Track:** Room cards and variants; permanent paired entrances; current open/missing/barred thresholds; **mounted Knocker location**; other object locations; attempted arrangements and exact STOP counts; active Keeper/Ward and PC positions.

### Creatures and Sources

**Creature:** :ref[House Keeper]{#creature.house-keeper}

::embed{#creature.house-keeper}

**Source:** :ref[Veiled House]{#source.veiled-house}

::embed{#source.veiled-house}

Use the embedded creature and Source for combat, Ward and Dispersal rules. This page governs maze topology, physical South-door availability, clue placement and GM narration.

## The House and Its Answer

### The Hearth — One Room Remembered Sixteen Ways

Every Hearth variant retains the familiar fireplace, central table, chalk slate, **five permanent doors** (North, East, West, Up, Down) and **six Context placement sites**. **South is a blank wall in every Hearth except the one where the Knocker is currently mounted.** All sixteen copies differ only in decorative distortions; they never alter the usable table, placement interfaces, or other five exits.

**At the table:** Read the matching blurb **the first time a Hearth card is encountered** (including the original Hearth when it takes on its assigned distortion). On return visits, use its name and distinguishing feature; its layout and decoration do not change. All rooms retain the five permanent exits, the blank South placement site unless the Knocker is mounted, and the central table and slate.

#### Every Hearth

On entering a new hearth, begin the narration with something like:

> You feel a sense of deja vu. The room you're standing in now is identical to the room you just left. The chalk slate sits on the table in the center of the room. Except...

or

> You find yourself in yet another central Hearth. Same fireplace. Same table. Same chalk slate. But...

#### H1 — The Tall Hearth

:::read-aloud
The walls in this room seems to stretch impossibly high. The ceiling towers in the distance above you. The armchairs rise on impossibly long legs, and the mantel looms high over the fireplace. Even the family portraits have stretched into tall, narrow faces.
:::

#### H2 — The Windowed Hearth

:::read-aloud
Paneled windows crowd the empty space on every wall. Through the windows, you find yourself looking back into this same room from impossible angles. The fireplace and small slate are still exactly where you expect them.
:::

#### H3 — The Inverted Hearth

:::read-aloud
Every piece of furniture -- the armchairs, rugs, the table -- all cling upside down to the ceiling, arranged as carefully as if gravity had simply changed its mind. Above you, the slate reads: "GNORW SI GNIHTEMOS KNIHT I".
:::

#### H4 — The Crowded Hearth

:::read-aloud
Dozens of upholstered chairs fill the room. Some are gathered in tight circles. Some are stacked on top of one another. Chairs seem to crowd the fireplace as if trying to get warm.
:::

#### H5 — The Tiny Hearth

:::read-aloud
At first you think this room is completely empty. The furniture seems to have vanished. But then, you notice a very tiny ottoman and thumb-sized armchairs around a doll's tea service beside the fireplace. The tiny chalk slate on the tiny table is almost impossible to read.
:::

#### H6 — The Gilded Hearth

:::read-aloud
Gold leaf covers the mantel, chair arms, and frames; little jewels sparkle in the upholstery and cabinet doors. Fine linens, seemingly made of silken gold, line the table and drape over the arms of the chairs. Even the chalk on the table appears to be golden.
:::

#### H7 — The Cushioned Hearth

:::read-aloud
The walls are quilted, the shelves are padded, and even the mantel is upholstered in tufted velvet. The ordinary armchairs are almost the least cushioned objects in the room. The fire in the fireplace roars contentedly.
:::

#### H8 — The Framed Hearth

:::read-aloud
Empty picture frames crowd the walls. Ornate frames, simple frames, rectangular, oval, frames cover every inch of available space, but not one of them contains a painting or a picture. A large frame even surrounds the table and chairs on the floor. 
:::

#### H9 — The Stacked Hearth

:::read-aloud
All the furniture in the room -- the chairs, ottoman, and the table -- seems to have been piled into precarious towers that almost touch the ceiling. All the furniture in the piles appears to be identical to other pieces you've seen in the house.
:::

#### H10 — The Curtained Hearth

:::read-aloud
Heavy curtains hang from beams and hooks, partitioning the room into folds of velvet and linen. You draw one aside and find only another part of the same familiar Hearth.
:::

#### H11 — The Worn Hearth

:::read-aloud
The rug has worn almost smooth, the upholstery is threadbare, and every painted face has faded toward a pale blur. Even the table appears worn and smoothed from centuries of use.
:::

#### H12 — The Mirrored Hearth

:::read-aloud
Take a mirror, place it in front of an object, and lean the mirror at a random angle. That's what has appeared to happen to every piece of furniture in the room. The table, chairs, and even the fireplace look to have been bisected and mirrored along a completely random plane.
:::

#### H13 — The Candlelit Hearth

:::read-aloud
Hundreds of candles and little oil lamps crowd the mantel, shelves, windowsills, and every available ledge. Their steady flames fill the room with light but scarcely disturb the air.
:::

#### H14 — The Feline Hearth

:::read-aloud
The chairs in the room have become oversized cat beds, the rug a vast scratching mat, and bright balls of thread lie scattered around the fireplace. A few entirely ordinary cats regard you with mild disinterest.
:::

#### H15 — The Festive Hearth

:::read-aloud
Bright ribbons loop across the mantel, garlands stretch between every doorway, and flowers spill from vases. The room is dressed for a celebration, though nobody appears to be coming.
:::

#### H16 — The Bare Hearth

:::read-aloud
The armchairs, rug, table, and paintings are gone, leaving a stark room of empty walls and bare boards. Only the fireplace, doors, and little chalk slate on the center of the floor remain.
:::

**Presentation:** These distortions are landmarks, **not extra clues or objectives**. No variant hides an item or changes a threshold, Context site, or the slate's function. The Feline Hearth's cats are ordinary background inhabitants, not guides.

### Six Context Slots — Player Interaction Grammar

Around **all six placement sites**, including each blank South wall, the Wound reproduces traces of **all six** household objects. The marks show where something *can* be set, not where it historically belonged.

**Read once when the Party examines the marks at any threshold, then describe them briefly at subsequent doors:**

:::read-aloud
The wood and plaster around the threshold are marked by things that aren't there.

On the floor to the left of the door are small scuffs in the floorboards. To the right of the door, two places where the floor has been worn smooth over time. On the wall beside the door, two pale rectangles interrupt the faded wall, one nearly square, the other long and skinny. Nearby, a piece of metal hardware on the wall is empty.

Looking around, you see the same marks, the same pale rectangles, the same empty hardware, beside every other doorway—even those on the ceiling and floor by the hatches above and below the stairs, at angles that make no sense.
:::

Each threshold reproduces the same five traces:

- **Slippers:** paired toe-and-heel floor wear.
- **Hat stand:** circular scuffs and foot marks.
- **Framed picture:** a faded rectangle and hanging marks.
- **Service bell:** small holes and brass staining.
- **Key board:** rectangular shadow and a repeating hook pattern.

These are placement interfaces -- slots -- not historical clues. A picture outline on the ceiling is no more significant than the same outline on a wall.

The sixth item, the Door Knocker, goes on the empty wall. That wall is devoid of traces.

### Historical Context — GM Answer Key

:::secret
**South / Parlor is known:** the Party entered the Hearth from the actual Parlor before the trap sprang. The **Greater Insistent Door Knocker** was correctly mounted on the Hearth-facing side of that connection.

| Historical Hearth threshold | Original adjoining room | Correct object |
|---|---|---|
| **South** | **Parlor** | **Greater Insistent Door Knocker** — given, not scored |
| **North** | **Kitchen** | **Service bell** |
| **East** | **Study** | **Framed picture** |
| **West** | **Garden Room** | **Hat stand** |
| **Up** | **Bedroom** | **Pair of slippers** |
| **Down** | **Storage** | **Household key board** |
:::

### Waypoints — The Clues That Matter

The six unique waypoints are comparatively ordinary rooms. **Read each blurb when the Party first enters that card.** Unlike the decorative errors in the Hearth copies, their surviving furnishings and architectural evidence are reliable traces of the house's original arrangement. The five non-Parlor waypoints contain the puzzle objects.

**Historical openings versus maze entrances:** Where a blurb refers to a blocked doorway, stair, or passage, it describes **old, nontraversable architecture**, not another usable exit. Each waypoint still has only its **single generated maze entrance**, whose orientation proves nothing about where that room used to adjoin the Hearth. The Party can inspect the old architecture freely; don't tell them which Hearth position it implies. Give the corresponding :ref[waypoint observation slip]{#handout.house-waypoint-observations} when examined; keep those slips consistent with the observations below, without explicit threshold labels.

#### Parlor — The Missing Way Out

:::read-aloud
A narrow receiving room holds a small side table and a portrait of two Catfolk. There is no sign of a door leading outside.
:::

**Investigation reveals:**

1. The far wall is smooth plaster, but a faint rectangular discoloration marks where the front door once stood.
2. The portrait shows a Catfolk couple posed together in an ordinary domestic sitting room.

:::gm-note
The Parlor was the original outside entrance, but its exterior door **does not exist** until Context is Restored. No amount of ordinary door-opening reveals an exit here.
:::

#### Kitchen — Service Bell

:::read-aloud
You enter a modest kitchen. A window over the sink looks out across the River Foam. Pots hang beneath cabinets. Cracked plates rest on the countertops.
:::

**Investigation reveals:**

1. A small brass service bell resting on the counter.
2. A long arced scratch on the floor where a door scraped as it opened.

:::gm-note
The **Bell** is this room's Context object. The floor-level door swing and exterior window establish an ordinary main-floor room, **not** an upper or lower level. They do not directly label its Hearth threshold.
:::

#### Study — Framed Picture

:::read-aloud
Tall bookcases surround a writing desk crowded with ledgers. Sunlight falls through broad windows onto a worn desk blotter. Paintings and shelves cover the remaining walls.
:::

**Investigation reveals:**

1. A framed picture of the household, set aside among the ledgers rather than hung on the wall.
2. The pale outline of a former interior doorway on the wall **opposite** the windows; the opening has since been sealed.
3. A handwritten complaint tucked beneath the blotter: *“The morning glare makes it impossible to get anything written.”*
4. If the Party examines the papers, the Keeper's writings and successive Order and Witness records described below.

:::gm-note
The **Framed Picture** is the Context object. Morning sunlight through the exterior windows and the **opposite** old interior opening give evidence of the room's position on the original home's eastern side. The new maze entrance does not establish that direction.

**Institutional evidence, if the papers are read:** The forgotten Catfolk Keeper criticized the early Witnesses: **“The Witnesses mistake attachment for evidence.”** Order inventories document worsening manifestations as belongings were removed and categorized. Later Witness records describe improvement when objects were returned to their correct **rooms**, though not their original **Hearth thresholds**. This precedent helped establish the Witnesses' sanctioned custodial authority, the Hall of Remembrance, and the House of Abiding. None of the records prints the solution.
:::

#### Garden Room — Hat Stand

:::read-aloud
Broad panes of glass overlook an overgrown terrace. Old planters stand among wicker chairs and narrow tables, their soil long since dry.
:::

**Investigation reveals:**

1. A freestanding hat stand beside the pale outline of a former interior doorway.
2. The old doorway lies **opposite** the glass panes overlooking the terrace.
3. A penciled note on a planter: *“Move these before supper. The late sun scorches them.”*

:::gm-note
The **Hat Stand** is the Context object. The afternoon sun once came through the exterior windows opposite the old interior opening, giving evidence for the original western side of the house. Do not use the waypoint's randomized entrance direction as a historical clue.
:::

#### Bedroom — Pair of Slippers

:::read-aloud
A neatly made bed rests beneath sloping wooden beams. A wardrobe and a low chest stand along the walls, and tall curtained doors admit a little daylight.
:::

**Investigation reveals:**

1. A pair of slippers placed neatly beside the bed.
2. The curtained doors open onto a small balcony overlooking the ground far below.
3. Near the wall, a disused stair opening has worn treads leading **down**.

:::gm-note
The **Slippers** are the Context object. The rafters, balcony height, and original descending stairs establish that the Bedroom was **above** the Hearth, regardless of which maze entrance brought Darkwing here.
:::

#### Storage — Household Key Board

:::read-aloud
A cool, windowless room is crowded with trunks, rolled rugs, and household supplies. Rough stone walls and low beams make it feel more like a cellar than a finished living space.
:::

**Investigation reveals:**

1. A wooden household key board hanging beside an old shelving unit.
2. Unfinished foundation stone and exposed joists directly overhead.
3. The blocked outline of a narrow staircase, its worn steps rising toward the level above.
4. On closer inspection of the masonry, one wall has a separate bricked-up section unlike the original foundation.

:::gm-note
The **Key Board** is the Context object. Foundation stone, joists overhead, and stairs going **up** show that the room was **below** the Hearth. Trunks and stored blankets are not evidence for an attic.

**Storage cache:** The separately bricked-up section conceals an ordinary treasure room containing coin, valuables, and consumables. It is **not** another waypoint, Context object, or necessary puzzle clue. The Knocker may provide access within its actual item capabilities; nothing supernatural guards the cache.
:::

:::gm-note
**Clue logic — do not reveal the labels:** Parlor/South was witnessed before the Rupture. Bedroom/Up and Storage/Down follow from vertical architecture. The Study's morning-lit exterior windows and opposite former interior entrance support East; the Garden Room's late-afternoon sun and opposite old doorway support West. The Kitchen's level door swing establishes a main-floor room, leaving North by elimination. These are clues to the **historical household**, never to the waypoint's randomly generated maze entrance.
:::

## Run the Maze

### Fixed Procedural Topology

Use **16 Hearth cards** and **6 unique, single-entrance waypoint cards**. The starting Hearth is one of the sixteen and may be drawn as a destination later. A discovered connection is permanent and **reciprocal in identity**, even when a door later disappears.

**Local directions** (North, East, South, West, Up, Down) label thresholds, **not global compass bearings or historical adjacencies**.

**When a creature first traverses an exit with no assigned destination:**

1. **Draw** from the topology deck. The **first** new connection after Rupture must lead to a **different Hearth**; redraw any waypoint or the starting Hearth. Otherwise, any eligible card may be drawn.
2. **Roll 1d6** for its destination threshold: **1 N, 2 E, 3 S, 4 W, 5 Up, 6 Down**. Reroll an assigned Hearth threshold. For a waypoint, the roll gives its current maze entrance orientation only.
3. If the destination is the **same Hearth** as the source, choose a different free threshold; if none exists, redraw.
4. Record **source exit ↔ destination entrance** in both directions. Never reroll this connection, even if a door disappears.
5. Return a Hearth card while it has unresolved thresholds; remove it once exhausted. Remove a waypoint card when discovered.

Multiple corridors may connect the same Hearths, and a Hearth may connect to itself via **two different** thresholds. Never connect a threshold directly to itself. The original Hearth's first South connection cannot lead straight back to the Parlor; redraw the Parlor card if necessary.

### The One South Door — Portable Knocker

**Only the Knocker creates a South door.** Every Hearth has a **South placement site**, but its wall is blank unless the Knocker is physically mounted there. Only **one Hearth** can have that door at a time. Moving the Knocker from one Hearth to another removes the old door and creates the new one; it does **not** move, replace, or reroll any already established corridor.

- **Mount:** A South door appears on the selected Hearth. If that threshold is unmapped, its first traversal generates a destination using the normal procedure. Otherwise it leads to its *previously recorded* destination.
- **Remove:** The mounted South doorway disappears immediately. The Knocker can be carried to another Hearth. No other South wall gains a door automatically.
- **Connecting Doors:** When a room is generated, the walls are shared. This means that if a South Wall without a door is shared with any other face, that wall gains a door permanently. If the Door Knocker was used as the starting point for such a connection, then the Door Knocker will "pop" off the wall when the permanent real door is generated. This also means that if a South Wall connects to another South Wall, that wall has *no* door and can only be traversed with the Door Knocker.

**Example:** Hearth A South (Knocker mounted) first connects to Hearth B East. B East's door becomes A South's door, and the knocker drops off the wall.

### The House Keeper — Custodial Incursion

The forgotten Order Keeper manifests **only after a wrong submission**, always at **Class IV**. It is silent, initially focused on shutting doors and confiscating evidence rather than killing intruders. Use its embedded creature entry for action priorities and defenses; **Shut the Doors** bars only actual thresholds and never materializes a missing South door.

While it is active, the slate preserves the rejected submission's exact STOP count and refuses further answers. The slate and exterior shell express **one Source Ward**; ordinary manipulation of interior rooms, objects, and doors is **not** Ward contact. Breaching the Ward cannot force another submission.

At 0 HP the Keeper Disperses, the slate clears, and the Incursion does **not** reconstruct with elapsed time alone. Only another incorrect submission manifests it again.

:::read-aloud
When you next look at the slate, the frantic writing is gone. Only a little chalk dust remains along its wooden frame.
:::

## Set the Hearth — Submit Context

Darkwing can submit from **any Hearth copy**. Its decorations, current exits, and newly created South doorway do not alter the historical answer.

### Requirements

- **No active House Keeper Incursion.** If it is still present, the slate refuses interaction.
- The **Knocker** is mounted at **South in the Hearth being used for submission**. The slate otherwise says **PUT IT BACK** without scoring an attempt.
- Any other recovered puzzle objects have been arranged among the remaining five placement interfaces of **that same Hearth copy**. Missing ones are permitted, but count as wrong.
- The quiescent slate asks: **IS EVERYTHING WHERE IT BELONGS?**

**Read the applicable slate cue.** Words change only while unwatched; no visible animated scrawl.

**If they attempt a submission without replacing the Knocker:**

:::read-aloud
When you look back at the slate, a short instruction has replaced whatever was there before:

**PUT IT BACK**
:::

**Once the Knocker is in its South position, the Keeper is absent, and the slate is ready for an answer:**

:::read-aloud
The writing has changed again. In large, careful letters, the slate asks:

**IS EVERYTHING WHERE IT BELONGS?**
:::

### Commit and Score

A character writes **yes** or an equivalent affirmative answer. **No check.** Score only the five unknown relationships: **one incorrect or absent object = one STOP**. Never say *which* relationship failed. Every wrong answer manifests the silent **Class IV** Keeper.

| Wrong relationships | Slate shows |
|---:|---|
| **0** | Affirmative answer remains — **Context Restored** |
| **1** | **STOP** |
| **2** | **STOP STOP** |
| **3** | **STOP STOP STOP** |
| **4** | **STOP STOP STOP STOP** |
| **5** | **STOP STOP STOP STOP STOP** |

**Wrong answer:** Erase the affirmation, show the exact STOP count, form the **Class IV Ward**, and manifest the silent House Keeper adjacent to the slate (or nearest legal space). Another submission requires its Dispersal.

**On the first incorrect submission, read:**

:::read-aloud
When you look back at the chalk slate, your answer is gone. In its place, the same word has been written in a row.
:::

**Show or read the appropriate STOP line above. Then:**

:::read-aloud
A floorboard creaks beside the table.

A figure stands there now. Its tall pointed ears and long tail suggest a Catfolk, but its face, clothing, and hands are all unbroken black. The rigid outline of an old-fashioned coat gives it an air of severe, practiced tidiness.

It looks at the objects you arranged, then extends one hand toward them. It says nothing.
:::

**On later incorrect submissions:** Repeat the STOP count and Keeper arrival; omit the full descriptive introduction. **On zero errors**, proceed directly to Restoration.

## Resolution — A House That Remembers

:::read-aloud
For the first time, the writing on the slate stays where it was placed.

A door clicks somewhere beyond the Hearth. Then another. The uneven hush of the house settles into the ordinary quiet of rooms adjoining rooms.

The walls, the furniture, and the thresholds belong to the same home again. Beside the table, a Catfolk figure takes shape, its outline settling into something still and coherent.
:::

The sixteen Hearth copies resolve into one coherent house. Separated PCs return **safely to corresponding real rooms**; the **Parlor exterior door returns**. The coherent Keeper can read the surviving Study papers. **If Darkwing made no incorrect submission, this is the Keeper's first appearance—never narrate a prior fight.**

**The Keeper's reckoning:** They endorsed the Order's removal of possessions, fearing Witness methods would make the Colony less safe. On reading the surviving inventories: **“These were my instructions. They followed them.”** They can reconsider without suddenly adopting every Witness belief.

**Reward — Greater Insistent Door Knocker:** The Knocker is now **safe to remove**; restoring the house has replaced its fragile single-point Context anchor. The Keeper may give it to Darkwing:

:::read-aloud
The Keeper looks toward the door and then to the iron ring.

**HOUSE KEEPER:** “You know where it belongs now.”
:::

**Other discoveries:** The Study documents explain the Witnesses' sanctioned authority; the Storage cache holds ordinary treasure. **No separate Context Keystone** is awarded.

**Record:** fixed graph and door availability; locations of the Knocker and other objects; discovered clues; submitted arrangements and STOP counts; Keeper manifestations and Ward damage; resolution and rewards. Preserve the graph if play pauses.

## If the Party Withdraws

Before the Knocker is used or removed, no Wound occurs; :ref[The Veiled House]{#event.the-veiled-house} remains an optional discovery. **After rupture, ordinary passage through the Parlor no longer reaches outside**. If Darkwing finds an independent way to leave or pauses play, keep every established corridor, object location and active Incursion as it actually stands. There is **no offscreen reset** and no automatic Keeper Reconstruction from elapsed time alone. Future submissions use the same fixed history and the same discovered maze.

:::design
**Systems established:** Context Restoration; one portable South door across sixteen otherwise doorless South walls; reciprocal mapping with conditional door access; reliable historical evidence versus misleading present topology; five unknown placements scored by exact **STOP** count; fixed **Class IV** silent custodial Incursions; the Knocker earned when Context is restored.
:::
