---
# yaml-language-server: $schema=../../../schemas/encounter.schema.json
id: encounter.old-town
slug: old-town
name: Old Town
summary: Old Tom teaches the Party about names.
function: "Identity: Name"
synopsis: >-
  The Party enters abandoned Old Town. At the old cemetery they meet Tom, who calls everyone “Sunny” despite remembering people, places, objects, and relationships with remarkable precision. The cemetery's unresolved graves manifest six misassembled lives as an unstable Chorus whose fragments migrate between bodies whenever they are dispersed. Old Town's buried truth becomes clear: its catastrophe began within the Colony, and the Shattered's habit of exposing evidence without preserving provenance risks repeating it. Tom is briefly relieved, but whoever he calls “Sunny” remains unfound.
part: part.act-2
chapter: the-manor-routes
order: 2
event: event.the-broken-bell
leadsTo:
  - to: encounter.sunny
    thread: thread.old-town
links:
  - npc.sundara-cobb
  - npc.tomlin-cobb
status: draft
readiness:
  status: compiled
provenance:
  - doc: Campaign Outline
    heading: Manor Route 1 — The Shattered
  - doc: Encounters
    heading: 6. Old Town — Shattered Route
  - doc: Encounters
    heading: 6. Old Town — Shattered Route
---

:::gm-note
**At the table:** This scene introduces :ref[Old Tom]{#npc.tomlin-cobb} and the Old Town cemetery, and teaches the Name component of identity. Give Tom's precise but nameless memory time to register before the field wakes.

**Faction spotlight:** The Shattered. They sent Darkwing to look rather than believe; what the cemetery shows undermines the official Duskwood story and also shows what exposing evidence without care can cost.

**Encounter objective:** recognize and Name all six distinct lives.

**Trigger:** during Tom's ordinary circuit, his attempt to identify whom he means by “Sunny” wakes the field.

**Board:** one permanent Shell per PC (normally six), each with Head, Arms and Back fragments; Recognition Locks belong to configurations. 

**Track:** which lives are Named, current fragments, and Dispersal returns. 

**Finish:** the sixth Named Boundary ends the acute Chorus. 
:::

## Before Play

- **Board:** Use the cemetery drawing and grave key in Sunny as the shared physical board, keeping its later solution hidden. The player board shows many ordinary markers, with no six highlighted answers.
- **Graves:** Before play assign the six life kernels to six ordinary graves; use the later calibration positions if no positions have already been established. They must not include Sundara's grave.
- **Guide:** Check whether Kivren is free and available after the Broken Bell. If not, use directions from Damaris; Tom and the encounter remain accessible.

### Table Components

**Required play materials:**

- The :ref[Old Town Cemetery]{#map.old-town-cemetery} board on a 5-foot grid (150 × 120 feet), shared with Sunny: a player layer with many ordinary grave markers, and the GM grave key.
- PC tokens and a token for Tom.
- Six fixed Shell mats (one per PC), eighteen movable fragments (six each of Head, Arms and Back), six Recognition Locks, six blank Name slips, and return counters. Put working owner codes only on the GM backs.
- Initiative and ordinary condition markers.

**Optional presentation:** Shell miniatures with swappable parts, printed cemetery art.

## Arrival — Through the Ruins

**The Shattered send Darkwing to see the district for itself.** If Kivren is free and available, Tavia insists that he guide the Party to the cemetery. He knows the safe path well enough to find it, but would much rather stay at the Broken Bell. If he was captured, killed, or otherwise cannot accompany them, Damaris can give usable directions.

### An Unwilling Guide

:::read-aloud
At the tavern door, Tavia catches Kivren by the back of his coat as he tries to slip past.

**TAVIA:** “You know the way. Show them.”

Kivren's head jerks toward the broken wall, then toward the warm tavern behind him. His beak clicks twice.

**KIVREN:** “There it is. Through the window. Very clear view.”

A feathered arm points in the general direction of Old Town. Tavia doesn't let go.

**TAVIA:** “Take them.”

He gives a little strangled squawk, adjusts the patch over his eye, and starts walking.

**KIVREN:** “They are taking them. But they wish it noted that this was not their idea.”
:::

If Kivren is absent, begin with the walk below. His presence supplies nervous commentary, not indispensable information.

### The Streets That Remain

:::read-aloud
The warmth and noise of The Broken Bell fade behind you as you begin walking along a ruined street.

The path is almost completely obscured. Cobbles disappear beneath earth and grass. Trees rise through gaps in the paving, their roots prying apart stones that have held together for generations.

On one corner stands the shell of a smithy, its forge choked with fallen brick. Across from it, a row of workshops has burned down to waist-high walls. The iron rings that once held their signs still hang above empty doorways. A wheel lies half buried beneath a young tree.

Farther on, you pass what must have been a market square. Broken counters stand among thistles. A little fountain is dry, its basin filled with leaves. Beyond the market, the pillars of a small temple lean at uneven angles, its carved entrance blackened by fire and threaded with vines.

There were homes here, too—rows of them, sometimes with nothing left but a hearth or a stairway climbing toward a floor that no longer exists.

At several intersections, low barricades of stacked stone cut across the old streets. The buildings on one side are blackened nearly to their foundations. On the other, sections of wall still stand, their stonework much less scarred by fire.

There are no doors to open. No shutters moving in the breeze. It's oddly quiet. Only the sounds of your own steps remain as you walk through a place that once had all the noise of a city.
:::

Let the party inspect, but don't turn the walk into a scavenger hunt or seed treasure rewards along the route. The district's surviving layout demonstrates that this was an entire community, not merely a row of houses lost in an attack. Burned masonry, missing roofs, decades of growth, and the lack of rebuilding are visible facts. The barricades and uneven fire damage invite questions about whether the district was defended against something arriving from outside—or something the Colony was trying to contain within. Do not supply the answer here.

If Kivren accompanies the Party, he grows quieter the farther they go. His head keeps turning toward gaps between buildings, and he is especially reluctant when the cemetery comes into view.

**KIVREN:** “Not much farther now. They know where the old fellow works. Usually.”

### The Old Cemetery

:::read-aloud
At the far end of the ruined streets, a narrow path bends between two rows of crumbling stones. Unlike the streets behind you, someone has been keeping this one clear. Cut weeds lie in small piles beside the path. A broken marker has been set upright and propped with fresh stones. Here and there, flowers have been left at graves whose inscriptions have almost worn away.

In front of you stretches a cemetery, much larger than the little tended path suggests. Headstones lean among the grass. Some have cracked; others have sunk nearly to ground level.

An elderly man is kneeling beside a marker, easing it back into place with a small iron bar. Without looking up, he calls over his shoulder:

**TOM:** “Mind that corner, Sunny. It's loose.”

He tests the stone with his palm, then turns to regard you.

**TOM:** “Hello there, Sunny. Haven't seen you around here before.”
:::

### Tom, the Groundskeeper

Tomlin Cobb is gentle, practical, and extraordinarily specific about the people and places he remembers. The peculiarity is that he calls nearly everyone **Sunny**. He doesn't mistake one visitor for another; he simply cannot keep their personal Names straight.

If Kivren is with them, Tom recognizes him, and his welcome cools.

**TOM:** “How's that eye treating you, Sunny? Now who'd you bring to see me?”

Kivren's beak snaps shut. He does not answer.

:::secret
Tom's wife, Sundara Cobb, is the origin of the nickname "Sunny." She is buried here, but Tom does not remember her. Sundara's grave, her whistle and full Name, and Tom's part in the enduring district Wound are reserved for the later *Sunny* encounter. This Act II investigation may reveal that the outbreak began within the Colony and that the district was deliberately burned, without establishing that later personal truth.
:::

Give the Party room to speak with Tom, look at the cemetery, and notice how carefully he distinguishes lives while failing to retrieve their Names.

### When the Field Wakes

During Tom's ordinary circuit, his effort to clarify *which* “Sunny” he means becomes increasingly strained. He remembers what someone did, where they stood, how they moved—but cannot find the Name to separate that life from the others.

:::read-aloud
**TOM:** “It's been ages since anyone has come round to the cemetery. I keep it up, you know, tending to the grass and the bushes, that sort of thing, in case anyone wanted to pay their respects.”

He looks at you.

**TOM:** “I was beginning to think everyone had forgotten about Old Tom. But here you are, Sunny.”

**TOM:** “Tell me, Sunny, who are you here to remember?”

Tom stops when the wrong person responds.

**TOM:** “No, not you, Sunny. The other Sunny.”

He looks across the headstones. His brow furrows.
:::

If someone says that isn't their name, Tom responds.

:::read-aloud
**TOM:** “No, of course it isn't, Sunny. That would be quite silly, wouldn't it?”
:::

Let this play for a little bit, with the party asking him questions and him calling everyone Sunny despite clearly knowing that isn't their names.

:::read-aloud
Suddenly Tom's demeanor appears to change. He stares off towards nothing in particular, his keen eyes unfocused.

**TOM:** “Of course, Sunny always used to love walking through the cemetery. She said it helped her remember.”

It's then that you realize that without your notice, a thick fog has begun to roll across the old cemetery.

And mixed in the fog, void-black tendrils snake and swirl among the gravestones.

Dark shapes begin to gather between the markers: shoulders joined with heads, long arms hanging disproportionately from bodies they don't seem to belong to, the black silhouettes appearing before you familiar yet wrong.

Far behind you, Kivren shouts:

**KIVREN:** “They have done their part!”

You turn just in time to see him rounding the corner of a distant alleyway, the sound of his talons skittering on the stone.
:::

#### Old Town's Buried Truth

:::secret
Old Town was never truly resolved. During the original catastrophe, **many grave-related Sources** generated an outbreak of zombie-shaped Veiled; the Colony deliberately burned the district and destroyed Source vessels to stop it, causing Rupture, Scars, and the enduring environmental Wound. This history should be learned gradually rather than recited to players. Act II can establish the internal outbreak and the deliberate burning as evidence against the official Duskwood story; the exact chain of Ruptures, Tom's personal connection to Sundara, and the enduring Wound belong to the later *Sunny* investigation. Tomlin Cobb remains there tending the dead. Over decades he became the **dominant living Recognition focus** of its quieted manifestation, though not the original or only Source of its distributed Weight.
:::

# Encounter

## How to Run This Encounter

This is **an investigation happening inside a fight**. Six fragmented lives are trying to take shape, but the bodies on the board have borrowed one another's pieces. The Party does not need to defeat the creatures, collect their correct parts, or guess lost names. It needs to recognize **who each life was**, then give that life a Name.

1. **Let the cemetery wake.** Tom's inability to distinguish one “Sunny” from another draws the Chorus into view. Six void-black bodies appear with mismatched heads, arms, and equipment. Kivren flees if present. Show the mismatch immediately: something about each figure is wrong.

2. **Give each life a recognizable thread.** Every Shell repeats the *same small physical gesture* before acting, regardless of the fragments it wears. Describe the movement without explaining it. The borrowed Arms and Back determine what the body can do in combat; the fixed gesture is the clue to the person underneath. Once the players have seen a gesture, make the **Recognize a Life** activity available—don't require them to invent a special action or solve a pantomime puzzle.

3. **Let combat rearrange the evidence.** The Corpora are dangerous and can be fought normally, but reducing one to 0 HP only **Disperses** it. Its parts trade places with other bodies, changing their abilities and sometimes making a life easier to recognize. The dispersed Corpus returns. Damage buys time and new configurations; it does not finish the work.

4. **Turn Recognition into a human connection.** A PC studies an observed Shell using an appropriate skill. On success, connect its repeated gesture to a real life and one ordinary grave. Tom can help give that connection meaning, but he cannot provide a personal Name. The check establishes *which person this is*; the players aren't hunting for a legible inscription or guessing a secret answer.

5. **Ask, “Who were they?”** Let the player or Party **author the Name**. The rightful fragments briefly reunite, the life becomes coherent, and its Corpus leaves the fight permanently. Put the Name on its grave. Every restored life makes the remaining puzzle smaller; an unsuccessful Recognition can be tried again after that Shell's pieces change.

6. **Finish all six, but leave Old Town unfinished.** The last Named Boundary ends the acute Chorus. Play Tom's quiet closing moment. The six graves are now truthful Anchors, but Tom still calls everyone Sunny, and the larger Wound that ruined Old Town remains for the later *Sunny* encounter.

**GM emphasis:** The players should see **the same life beneath changing appearances**. Describe the fixed tells and visible fragment swaps clearly; let skill checks supply truthful interpretation, and let the players supply the Names. The detailed procedures below are for adjudicating each step.

## GM Quick Reference

**Goal:** Name **all six** forgotten lives. Damaging a Corpus buys time and changes its pieces; only a **Named Boundary** removes a life from the Chorus permanently.

| When | At the table |
|---|---|
| **Start** | Place six fixed Shells with scrambled Head, Arms and Back fragments. None begins correctly assembled. Kivren flees if present. |
| **Each Corpus turn** | Describe its **fixed Shell tell**, then take its three actions using its **current** fragments. |
| **A PC investigates** | **Recognize a Life ◆◆:** secret skill check against the Shell's skill tier + **3 per wrong fragment**. |
| **Recognition fails** | Lock that Shell's current configuration. On critical failure, also give false evidence and empower it. |
| **A Corpus Disperses** | Roll **1d6 each** for Head, Arms and Back; swap same-type fragments with the rolled unnamed Corpora. It reconstructs under its creature rules. |
| **Recognition succeeds** | Reveal the connected grave and true life. Ask **“Who were they?”** Record the player's Name, reunite its fragments, and remove that Corpus permanently. |
| **Six Names restored** | The Chorus ends. Play Tom's closing scene; Old Town itself remains unresolved. |

### Set Up the Chorus

The cemetery is a **distributed Source field** spanning many graves. Its six relevant graves are ordinary markers among many others; **do not highlight them on the player board**. A successful Recognition identifies the correct grave without requiring players to search every headstone. Tom can supply relationships and circumstances, **never the missing Name**.

Each numbered **Shell** is one permanent life, with an unchanging bodily tell. Its attached **Head, Arms, and Back** are interchangeable: the Head shows an apparent identity, Arms determine active capabilities, and Back supplies secondary abilities. A fragment can be attached to the wrong Shell; the Shell's underlying life never changes.

**True configurations — GM-only owner labels, never player answers:**

| # | Shell / Head | Arms | Back |
|---:|---|---|---|
| 1 | Mara | Rescue Hook | Lifeline Coil |
| 2 | Dorrik | Mason's Maul | Mason's Frame |
| 3 | Seraith | Apothecary Hands | Apothecary Rack |
| 4 | Koru | Signal Lantern | Courier Rig |
| 5 | Ketha | Defender's Spear | Broad Shield |
| 6 | Szik | Star-Staff | Mnemonic Lattice |

**Curate the opening scramble only:** give every Shell at least one wrong fragment, with no fully correct configuration. Put the Star-Staff visibly in play; include at least one dangerous Arms/Back pairing and one strikingly mismatched pairing. Later swaps are **always rolled**, even if they produce powerful or absurd combinations. A correct set need not be weak.

Track each Shell's **number, current Head/Arms/Back, HP, Recognition Lock, Dispersed/returned state, and Named status**. Keep the fixed tell scripts, grave evidence and fragment abilities in the linked creature reference; put owner identifiers on the GM-facing sides of props. Record the six authored Names on slips as they are earned.

### Creature Reference

::embed{#creature.old-town-corpus}

Use :ref[Old Town Corpus and fragment packages]{#creature.old-town-corpus} for fixed tells, abilities, statistics, and reconstruction timing. The reference's personal-name labels are **working identifiers**, not names to be guessed.

## Run the Encounter

### On Each Corpus Turn

**Show the Shell tell immediately before its three actions.** The gesture stays the same no matter which fragments it wears. Describe the motion, not what it means. Its **current** Arms and Back determine its combat abilities; a fragment swap changes those capabilities visibly.

The Party can use ordinary PF2e combat and positioning, Disperse Corpora for relief and reshuffling, consult Tom, or attempt **Recognize a Life**. No player must pantomime an occupation, match a prepared list of names, or physically assemble all three correct parts before succeeding.

### Recognize a Life ◆◆

**CONCENTRATE, SECRET** — two-action, encounter-specific Recall Knowledge activity.

**Target:** one **manifested, unnamed, unlocked Shell** whose fixed tell the PC has observed. It can wear any fragments. The character chooses a plausible skill and describes what they're trying to understand; the GM rolls secretly. **No grave-search action or position near a marker is required.** If the proposed skill is not eligible for that Shell, say so *before* the player spends the activity.

**DC = skill-tier base + 3 for each of the Shell's three attached fragments that belongs to someone else.** The Shell itself never counts as a mismatch.

| Skill tier | Base | 0 wrong | 1 wrong | 2 wrong | 3 wrong |
|---|---:|---:|---:|---:|---:|
| **Excellent** | 24 | 24 | 27 | 30 | 33 |
| **Reasonable** | 30 | 30 | 33 | 36 | 39 |
| **Stretch** | 36 | 36 | 39 | 42 | 45 |
| **Unlisted** | — | — | — | — | — |

| Shell | Excellent | Reasonable | Stretch |
|---|---|---|---|
| **1 — Rescuer** | Nature, River Lore | Survival, Medicine | Society, Crafting |
| **2 — Mason** | Crafting, Engineering Lore | Society, Athletics¹ | Arcana, Nature |
| **3 — Apothecary** | Medicine, Herbalism Lore | Nature, Crafting | Religion, Occultism |
| **4 — Courier** | Survival, Courier Lore | Society, Nature | Crafting, Arcana |
| **5 — Defender** | Society, Warfare Lore | Athletics¹, Medicine | Religion, Survival |
| **6 — Cartographer** | Occultism, Cartography Lore | Arcana, Crafting | Nature, Religion |

¹ For this knowledge use only, **Athletics = Intelligence + Athletics proficiency**, not Strength. A Lore skill requires the PC to possess it. These tiers measure relevance, not proficiency, and are tuned for roughly six level-12 PCs.

| Result | Resolve immediately |
|---|---|
| **Critical success** | Identify the life, its grave, tell, occupation/responsibility and surviving motif or epitaph; add one illuminating detail from Tom or the surroundings. **Name it now.** |
| **Success** | Reveal enough truthful grave, tell and life evidence to identify the person. **Name it now.** |
| **Failure** | No reliable identity. Place a **Recognition Lock** on that Shell. |
| **Critical failure** | Give a convincing **false interpretation**, never a canonical Name. Corpus regains **20 HP** (max its normal HP), becomes **quickened 1 until the end of its next turn** (extra action only **Stride or Strike**), and receives a **Recognition Lock**. |

**Recognition Lock:** nobody may attempt Recognition on that Shell again until **its actual Head, Arms or Back changes**. Clear the Lock after a real fragment swap or a Named Boundary that changes its attached pieces; swapping a piece with itself does not count. An absent Dispersed Shell may lose its Lock from a real swap, but cannot be targeted until it manifests again. When only one unnamed Shell remains, clear its Lock regardless.

### When a Corpus Disperses — Fragment Swap

For the **Dispersed, unnamed Corpus**, roll three independent d6s, **in this order**:

1. **Head:** swap its Head with the Head on the rolled numbered Corpus.
2. **Arms:** swap Arms with the Arms on the rolled Corpus.
3. **Back:** swap Back with the Back on the rolled Corpus.

**Reroll a number belonging to a Named Corpus.** A roll of the Dispersed Corpus's own number leaves that slot unchanged. **Dispersed but still unnamed Corpora are valid swap destinations**; their pieces can change off the battlefield and return with them. Every swap exchanges pieces of the same type—**nothing enters an off-board pool**.

After all three rolls, clear Recognition Locks on **any unnamed Shell whose actual attached piece changed**. The Corpus returns according to its creature rules; Dispersal alone does not restore its Name. Do not curate the rolls after the opening scramble.

### When a Life Is Recognized — Named Boundary

Recognition links a **fixed Shell**, a truthful life, and its actual grave. Its original inscription remains illegible.

1. Ask the player or Party: **“Who were they?”** They choose the personal **Name** and may add one compatible biographical detail. **No second roll or action.** A fully evidenced connection already established through play likewise needs no redundant check.
2. Locate that Shell's **true Head, Arms, and Back**, wherever they are attached.
3. Return them to their proper Shell, **swapping** each displaced same-type fragment into the slot from which its rightful piece came.
4. Briefly show the now-coherent person. Hostility ends; remove that Corpus and all four of its pieces **permanently**, recording its player-authored Name on its grave.
5. Clear Locks on remaining unnamed Shells whose attached fragments changed. Named Corpus numbers are thereafter excluded from Dispersal rolls.

**All six lives must be Named.** After five Named Boundaries, the last Shell's remaining fragments are all its own (**+0 mismatch**). Clear any Lock; use Recognition if its connection is not yet established, or proceed directly to Naming if it already is. The encounter cannot deadlock on the final Shell.

## Resolution

When the **sixth Named Boundary** is formed, the acute Chorus ends and the six graves become truthful Anchors.

:::read-aloud
The last figure stands motionless among the graves.

Its head turns toward one particular stone, then the darkness folds inward, and the figure is gone.

The cemetery grows quiet.

Tom looks around at the graves, then kneels beside the stone nearest him. He brushes a little dirt from its base and straightens the flowers resting there.

**TOM:** “There. That's better.”

He looks up at you.

**TOM:** “Thank you, Sunny.”
:::

**This resolves the Chorus, not Old Town.** The district's distributed Weight and older Wound remain; Tom still calls everyone Sunny. The six Anchored graves persist and can help in the later *Sunny* encounter. **Do not identify Sundara's grave, whistle or full Name here.**

Record the **six authored Names and graves**, unresolved lives and partial results, any Party deductions about the **internal outbreak and deliberate burning**, and the state of Tom and the district. If Darkwing withdraws before completing all six, keep every Named Boundary and the actual surviving encounter state; don't reset earned progress. The field may quiet again without being healed.

:::design
The source defines **six fixed lives** even when the active-body count is expressed as one Corpus per PC. For a different party size, retain all six lives and adjust simultaneous active bodies rather than adding or removing historical identities.
:::
