---
# yaml-language-server: $schema=../../../schemas/encounter.schema.json
id: encounter.revolutionaries
slug: revolutionaries
name: Revolutionaries
summary: The tunnel reenacts a rescue that ended when the Keeper chose not to leave.
function: "Identity: Choice"
synopsis: >-
  The tunnel preserves the rescue operation's signals, roles, urgency, and command to extract a Keeper, but not the remembered choice that ended the operation. Its Wound assigns living entrants historical roles and repeatedly tries to complete the evacuation. Darkwing must reconstruct the fact that Dawn reached the Keeper, the route worked, and the Keeper knowingly refused to leave.
part: part.act-2
chapter: the-manor-routes
order: 8
event: event.the-way-out
leadsTo:
  - to: encounter.the-burden
    thread: thread.the-dusk-of-the-dawn
links:
  - npc.miriel-stoutfoot
  - asset.dawn-charter
variesBy:
  - branch.the-reading
variants:
  - key: succeeds
    when:
      - path.the-reading-succeeds
    summary: The Party reenacts the rescue it chose not to perform.
    synopsis: >-
      Miriel discovers her grandparents' letters and an operational copy of the Dawn Charter; the evidence proves that the historical rescue succeeded at everything except bringing the Keeper out. When the Party reopens the sealed breach into the empty Ritual Chamber, the tunnel's Wound recognizes Miriel, descendant of both the Keeper and the rescue captain, as the person to be extracted. Six remembered rescuers manifest in the historical team's roles, each unmistakably resembling a member of Darkwing but with subtly wrong anatomy, and begin hauling her toward the river. Pulling her back is the same mistake with a different answer: neither end of the tug is victory. When Miriel demands that the contest stop, Darkwing wins only by voluntarily abandoning it; the remembered Captain orders the stand-down and Choice is Restored. The truth surfaces in full: after encountering enough lives in the Book, the Keeper chose to finish the Reading, and Miriel's grandfather ordered his people to respect that choice. The Party learns that honoring a Keeper's choice does not require accepting the system that made the choice necessary.
  - key: stopped
    when:
      - path.the-reading-is-stopped
    summary: The tunnel recognizes Vara and tries to complete the rescue the Party just performed.
    synopsis: >-
      Miriel discovers her grandparents' letters and an operational copy of the Dawn Charter; the evidence proves that the historical rescue succeeded at everything except bringing the Keeper out. When the Party reopens the sealed breach into the Ritual Chamber, the tunnel's Wound recognizes living Vara as the Keeper to be extracted. Six remembered rescuers manifest in the historical team's roles, each unmistakably resembling a member of Darkwing but with subtly wrong anatomy, and begin hauling Vara toward the river. Pulling her back toward the Chamber is the same mistake with a different answer: neither end of the tug is victory. When Vara demands that the contest stop, Darkwing wins only by voluntarily abandoning it; the remembered Captain orders the stand-down and Choice is Restored. The truth surfaces in full: the Keeper chose to stay, and Miriel's grandfather respected her choice. The encounter forces the Party to confront whether stopping Vara's Reading preserved her agency or substituted the Party's choice for hers.
status: draft
readiness:
  status: compiled
provenance:
  - doc: Campaign Outline
    heading: Manor Route 4 — Dawn Assembly
  - doc: Encounters
    heading: 9. Revolutionaries — Dawn Route
  - doc: Encounters
    heading: 9. Revolutionaries — Dawn Route
---
:::gm-note
**At the table:** *Revolutionaries* begins at the **sealed far end of the extraction tunnel** in :ref[The Way Out]{#event.the-way-out}. The party has found the original Dawn Charter and evidence of a prepared rescue. **Only reopening the bricked-up exit into the Ritual Chamber**, with a compatible target present, wakes the Wound. The resulting two-wide formation battle is a tug-of-war over that person's fate—not a fight that can be won by reaching an endpoint.

**Faction spotlight:** Dawn Assembly. Its founders were covert revolutionaries who successfully reached a Keeper; what changed Dawn was their eventual willingness to respect her decision.

**Objective:** Restore **Choice** by voluntarily stopping the tug after its target has demanded it stop. 

**Board:** opposing two-column, four-rank formations; nine-space Progress Track (**−4 Ritual Chamber** to **+4 Tunnel Exit**). 

**Track:** Front readiness, track row, the target's HP and Strain, six mirror rescuers and shared Formation Reactions. 

**Finish:** The party gives up control; the remembered Captain orders the rescue to stand down. Neither endpoint wins.
:::

## Before Play

- **Handoff:** Start with :ref[The Way Out]{#event.the-way-out}: Miriel and the Party are beside the **sealed rear-central breach** to the Ritual Chamber, where the old Dawn Charter, work records and a damaged formation diagram were recovered from a recess. Do not replay Crescent Island, the Manor lead, or meeting Miriel.
- **Consent to enter:** The seal can be inspected and left intact. **Do not manifest the Wound just because the Party found the tunnel or read the Charter.**
- **Target:** **Vara** if living and present; otherwise **Miriel**, if present. Do not trigger without a compatible target.
- **Mirror Squad:** Prepare six fixed-role silhouettes resembling current PCs, each with two recognizable details and one *wrong* anatomical feature. They do **not** gain PC abilities.
- **Evidence:** The recovered documents show planning, shared commitment and a successful breach. The fourth maneuver on the diagram is damaged: a Front opening and withdrawing, without a legible name or purpose. **Do not reveal the Keeper's refusal or the Captain's final order yet.**
- **Formation Sheet:** Have the recovered **Line Formation Sheet** ready to hand to the actual players **before they open the breach**. The three intact maneuvers and their action costs must be readable; the fourth remains damaged. Give everyone a chance to study and discuss the sheet without a skill check.

### Table Components

- **Player handout:** the recovered **Line Formation Sheet** with Relief, Cross, and Line explained, plus the illegible fourth maneuver. Distribute **before** the breach.
- :ref[Dawn Extraction Faceoff]{#map.dawn-extraction-faceoff}: **two 2-column × 4-rank** formation boards; the dividing Line and target marker.
- **Six mirror tokens:** Breaker, Shield, Binder, Skirmisher, Captain and Rear Guard; PC tokens.
- **Progress Track:** nine spaces **−4 to +4**, starting at **−4**, plus target HP/Strain, Line-Ready markers and a shared Formation Reaction token for each eligible side.
- Initiative and ordinary PF2e condition markers. Optional: black-painted mirrored minis, tunnel art and the damaged maneuver diagram.

## How to Run This Encounter

This is **a formation game that becomes a Choice test**. Give the GM and players enough time to understand the tunnel's original purpose; then let the board demonstrate why controlling someone's destination is not the same as respecting their freedom.

1. **Hand out the Formation Sheet, then breach the wall.** Let the Party read and discuss Relief, Cross, and Line **before** deciding whether to open the exit. A deliberate breach into the Ritual Chamber is the trigger.
2. **The old rescue returns.** On opening the breach, show the empty Ritual Chamber and six void-black rescuers appearing along the tunnel behind the Party. Their silhouettes unmistakably borrow the PCs' appearances, but each is wrong in some way. The target is caught between the remembered rescuers and the party.
3. **Reveal the game board and choose a formation.** At the start of the faceoff, place the **Faceoff Board and Progress Track** where everyone can see them. Explain Front and Line-Ready, end-of-round Line Checks, the direction of each side's pull, and how Strain works. Let the Party choose positions or decline the Front entirely. The rescuers have fixed roles: two Fronts, two Supports, two Rear. Do not explain the damaged fourth maneuver's purpose.
4. **Play the tug.** Both sides try to make the other's Front unable to contest the **end-of-round Athletics Line Check**. The winning side moves the Progress marker just **one space** toward its preferred end.
5. **Let the target speak.** Vara or Miriel objects **from the first pull**. Every gain inflicts nonlethal Strain on the person in the middle. Reaching either end changes nothing; repeated wins there inflict *more* pain.
6. **Let the Party reject the contest.** After the target demands a stop, the Party may **voluntarily clear both Front spaces—or choose never to occupy them**—and refrain from coercing her or attacking to continue the tug. At the round's Line step, the mirrors perform the forgotten stand-down maneuver, and Choice is Restored.
7. **If they fight instead:** All six mirrors may be Dispersed for a Stabilization Window. That buys time to relinquish the tug; it does not restore Choice by itself. If they resume coercion, the Wound can reconstruct.
8. **Reveal what the documents could not.** Only on Restoration does the history become clear: Miriel's grandmother changed her mind after encountering the Book; her grandfather and the rescuers respected her decision. The Dawn Charter's later emphasis on agency finally has a cause.

**GM emphasis:** The handout teaches the three *usable* maneuvers; the damaged fourth is a clue, not a rule to explain in advance. **Winning a Line Check is deliberately tempting.** Run formation tactics seriously, show the target's objections early, and make Strain impossible to overlook. Do not require the players to speak a particular moral slogan; their *voluntary action* is the answer. If they understand and stand aside immediately, honor it rather than manufacturing extra rounds of combat.

## Opening — The Sealed Exit

### The Choice to Reopen It

At the end of :ref[The Way Out]{#event.the-way-out}, the Party stands before a bricked-over opening in the **rear central wall of the Ritual Chamber**. Beside it, the recovered **tunnel-era Charter** insists on making a better tomorrow rather than waiting for one. Miriel has seen that the old wording is far more absolute than the Charter she inherited, but she does **not** know why it changed.

Among the other documents with the Charter is a **Line Formation Sheet**, showing several coordinated movements for fighting in tight spaces.

:::gm-note
**Hand the Formation Sheet to the players now, before the breach is opened.** Give **everyone** an opportunity to study it and discuss tactics; do not rush them into the Wound. Point out the three complete maneuvers—**Relief ◆, Cross ◆, and Line ◆◆◆**—and explain their positioning, movement, and reaction requirements using **Run the Formation** below. No check is needed to learn these practical instructions.

The **fourth maneuver** is visibly damaged: two Front figures open their line and step backward, but its name and explanation cannot be read. Do **not** tell the Party what it accomplishes.
:::

**The Party can study these materials without touching the exit.** If they leave the seal untouched, *Revolutionaries* does not begin.

When they break through the wall:

:::read-aloud
As you break through the brick wall, a blast of cool air rushes past you.

It takes a moment for your eyes to adjust to the light in the large open room beyond. Sharp, bright shafts of sunlight descend from a dome high above you, illuminating a dais where a book rests on a podium.

You realize you've been here before. It's the Ritual Chamber. You have come through the wall behind it, through a hidden passage.

For a moment there is only the faint movement of air through the newly opened route. The chamber is empty.
:::

Allow the Party to investigate the Ritual Chamber. If anyone approaches the Book, use its **existing protections**; this encounter does not introduce new Book-handling rules. After a few minutes:

:::read-aloud
Somewhere far back along the tunnel, you hear footsteps. Not hurried. Not uncertain. Several people moving together, their boots falling in a practiced rhythm.

Miriel turns toward the sound.

**MIRIEL:** “Someone's coming.”
:::

### Six People Who Almost Look Like You

:::gm-note
The incursions in this fight are bad mirrors of the Party. They should look almost identical, but with one feature exaggerated, misplaced, or patently wrong.

Tailor these visual descriptions to individual party members, some serious and twisted, others for laughs. Make sure each figure has one clearly *wrong* detail; recognition of the Party's silhouettes should not require a check.

Replace the bracketed sections below with descriptions tailored to your party.
:::

:::read-aloud
Six shapes separate from the darkness of the tunnel, all of them pure black.

As you stare at the void-black silhouettes, a feeling of uncanny familiarity washes over you.

One figure is [draconic], [its snout and horns clearly visible].

Another is [hunched, with broad black, bat-like wings folded behind it].

One appears to be a [broad-shouldered orc].

Standing next to it is an [incredibly short] figure that you almost didn't even see.

Yet another figure appears to be [duck-billed and wearing a feathered tricorn].

The last is a [humanoid with pointed ears] that [can't seem to stand still].

While some of the details you can make out are definitely wrong, it is undeniable that you are staring at mirror versions of yourselves.

The silhouettes all turn their gazes toward [Vara / Miriel].
:::

The Wound identifies its extraction target: **Vara if she is living and present; otherwise Miriel.** Read the matching name in the final line above. Place her at the Line.

**Now reveal the Faceoff Board and Progress Track.** Show the **two-wide Front**, where the target stands, the **−4 Ritual Chamber / +4 Tunnel Exit** directions, and the current row's effects. Explain that each round ends with an Athletics **Line Check** by the Line-Ready Fronts; a winner moves the marker **one space** and inflicts **Tug Strain** on the target. Give the Party time to review its Formation Sheet, ask rules questions, and select starting positions before initiative. The map and track are **game interfaces**, not hidden clues. Do not reveal the fourth maneuver's missing instruction.

**No PC is compelled to grab, oppose, or pull her.** If the Party declines to claim the Front from the outset, let the target tell the approaching rescuers to stop. Adjudicate **Drop the Rope** at the first eligible end-of-round Line step if the PCs continue to respect her refusal; do not require a damaging tug first.

:::secret
**Historical truth:** Roughly **70–80 years ago**, the early Dawn cell dug this passage to rescue Miriel's grandmother, the Called Keeper. Miriel's grandfather commanded the extraction. The Keeper had planned to leave; the team successfully reached her. After learning what the Book held, she **changed her mind** and chose to finish the Reading. Her husband ordered the rescuers to stop. The Wound preserves *the attempt to extract her* but has lost *the decision to honor her refusal*.
:::

# Encounter

## GM Quick Reference

| Moment | Run this |
|---|---|
| **Before breach** | **Give the players the Formation Sheet** and time to study Relief, Cross, and Line. Fourth maneuver unreadable. |
| **Start** | Reveal Faceoff Board + Progress Track. Target at Line, Progress **−4**. Explain the public rules and let the Party choose a formation **or abstain**; six fixed-role mirrors arrive from Tunnel side. |
| **Each turn** | Use ordinary PF2e actions and available **Formation** maneuvers to control the two-square Front. Mirrors coordinate; they don't imitate PC abilities. |
| **Line-Ready** | Front, conscious, standing, neither immobilized nor restrained. **Grabbed** normally prevents readiness. |
| **End of round** | First test **Drop the Rope**; otherwise each side with a Line-Ready Front chooses an Athletics Lead. Higher Line Check wins and shifts marker **one** space. |
| **Track** | **−4 Ritual Chamber → +4 Tunnel Exit**. PC side prefers −4; mirrors prefer +4. Apply the current row's modifiers and restrictions. |
| **Target Strain** | A marker movement: **2d6 nonlethal**. Another win at one's own endpoint: **4d6 nonlethal**. Neither endpoint resolves anything. |
| **Voluntary stand-down** | After target says stop, PC Front voluntarily empty and no coercive tug or hostile continuation that round → **Choice Restored**. |
| **Full Dispersal** | All six mirrors at 0 HP begin normal Stabilization Window. Party can still stand down; otherwise the Wound can reconstruct. |

**Track:** target and HP; Party/Mirror Front occupants and Line readiness; Progress row; shared Formation Reactions; six mirror HP/conditions; any Dispersal/Stabilization Window.

### Embedded References

Six fixed roles from :ref[the extraction tunnel]{#source.extraction-tunnel}; use the **creature's own** statistics, not those of the PC whose silhouette it wears.

::embed{#creature.rescue-captain}

::embed{#creature.rescue-breaker}

::embed{#creature.rescue-binder}

::embed{#creature.rescue-shield}

::embed{#creature.rescue-skirmisher}

::embed{#creature.rescue-rear-guard}

**Source and Reconstruction:**

::embed{#source.extraction-tunnel}

## Set Up the Faceoff

### Formation Board

The 10-foot-wide tunnel is represented by **two columns and four ranks per side**. The boards represent only the local formation around the target; the Progress Track represents the tug's changing position along the tunnel.

| Rank | Distance from target | Starting mirror occupants |
|---|---|---|
| **Front** | Adjacent | Breaker (left), Shield (right) |
| **Support** | 10 feet | Binder (left), Skirmisher (right) |
| **Rear** | 15 feet | Captain (left), Rear Guard (right) |
| **Reserve** | 20 feet | Empty |

The **target** stands on the dividing Line, adjacent to **all four Front spaces**, and occupies no formation square. The Party chooses its own initial positions **or may leave its Front empty from the outset**; for six PCs who elect to engage, Front/Support/Rear can all be occupied with Reserve empty. No tactical flanking advantage is implied by the schematic: resolve ordinary PF2e positioning and ranges using the given distances.

### The Mirror Squad

These are the Wound's six **fixed tactical roles**, not versions of the PCs. Before play give each role **two identifying features from a PC** and **one visibly incorrect piece of anatomy**. Show the resemblance openly; pure-black silhouettes and borrowed equipment outlines grant no extra abilities. For a smaller party, repeat silhouettes; for a larger party, choose six.

| Role | Athletics | Initial place | Priority |
|---|---:|---|---|
| **Breaker** | +23 | Front left | Trip enemy Front, then Shove packed file |
| **Shield** | +21 | Front right | Remain Line-Ready; Raise Shield / Shield Block |
| **Binder** | +22 | Support left | Grapple or Reposition opposing Front Lead |
| **Skirmisher** | +19 | Support right | Escape, Cross, repair disrupted formation |
| **Captain** | +23 | Rear left | Aid/coordinate, replace displaced Lead |
| **Rear Guard** | +20 | Rear right | Reach, Trip, Reactive Strike, Aid, Line support |

**Squad priorities:** (1) disable the Party's Line-Ready Front; (2) keep both mirror Fronts ready; (3) put a strong Lead forward; (4) rotate and repair with Relief/Cross/Line; (5) Strike/Aid when position play does not help.

### Who the Wound Wants

**Vara** is the target if living and present. Otherwise **Miriel** is the target. Miriel remains the historical interpreter if Vara is targeted; if targeted herself, the Wound recognizes her as the descendant of both the original Keeper and Captain. **Neither target's preference is automatically the same as the historic Keeper's**, and the Party does not need to choose a destination on her behalf.

## Run the Formation

### 1. Formation Maneuvers

All **FORMATION, MOVE** activities require willing participants and legal destination spaces; a creature that cannot move cannot participate. This movement **does not trigger reactions**. Formation Lock (**✕**) forbids Relief/Cross/Line. Where the Progress Track grants a shared **Formation Reaction (↻)**, the side receives **one** token for that round, usable in place of an ally's reaction for Relief or Cross and for nothing else.

| Maneuver | Cost | Requirements and effect |
|---|---|---|
| **Relief** | **◆** | You are directly behind a willing ally in your column. **That ally spends its reaction** (or your side's shared Formation Reaction). **Swap spaces**; neither changes column. |
| **Cross** | **◆** | You are diagonally behind a willing ally in the other column. **That ally spends its reaction** (or the shared token). **Swap spaces**, changing columns. This is the only Formation maneuver that does so. |
| **Line** | **◆◆◆** | You are the rearmost occupant in a continuous file of willing allies, with at least one ally ahead. Shift the entire continuous file **one rank** toward the Line (**Advance**) or away (**Yield**), retaining order. No ally reaction. If anyone cannot move or a destination is blocked, the action fails; none move. |

**Common principle:** Movement initiated by someone behind the ally being shifted. Ordinary combat movement and control options remain available.

### 2. Packed File — Shove

For a **Shove directly backward along its column**, a creature can push a continuous chain of allies behind the original target. Increase the original target's **Fortitude DC by +1 circumstance per additional creature that must move, maximum +2**.

On success the affected file moves backward together **only as far as legal spaces permit**; an immovable member stops propagation, and if the original target cannot enter any legal square, nothing is displaced. This exception applies to **Shove only**; Reposition and other forced movement use their ordinary rules.

### 3. Progress Track

The nine-space track begins at **−4**, on the Ritual Chamber side. Mirrors pull toward **+4 Tunnel Exit**; PCs contest toward **−4 Ritual Chamber**. Both endpoints are *tactical directions*, **not solutions**. The current track row applies for the round; a marker movement changes row effects **beginning next round**.

| Party effect | Position | Mirror effect |
|---|:---:|---|
| **−2 Line** | **−4 START** | **+2 Line** |
| **✕ Formation Lock** | **−3** | **↻ Formation Reaction** |
| **−1 Line** | **−2** | **+1 Line** |
| **Loses tied Line Checks** | **−1** | **Wins tied Line Checks** |
| — | **0** | — |
| **Wins tied Line Checks** | **+1** | **Loses tied Line Checks** |
| **+1 Line** | **+2** | **−1 Line** |
| **↻ Formation Reaction** | **+3** | **✕ Formation Lock** |
| **+2 Line** | **+4 EXIT** | **−2 Line** |

### 4. Line Check — End of Every Round

**Before** rolling, test **Drop the Rope** (below). If not Restored, each side calculates its Line Check:

1. Count creatures **Line-Ready**: occupying Front, conscious, standing, **not immobilized or restrained**. A grabbed creature is normally immobilized and not ready.
2. A side with at least one Line-Ready Front creature chooses one as its **Lead**, then rolls **Athletics**. Add **+2 Line Support** if its other Front square also holds a Line-Ready ally, plus the **current Progress modifier** and normal PF2e modifiers. Line Support and Progress modifiers are encounter-specific and **stack** with normal modifiers.
3. Compare totals: higher wins; the only contesting side wins automatically; neither ready means no winner. Ties use the current track row, or cause no movement if there is no tie effect.
4. Winner moves Progress **exactly one space** toward its preferred endpoint. **Never move more than one.** Apply Tug Strain immediately.

### 5. Tug Strain — The Price of Winning

| Line outcome | Target takes |
|---|---|
| Marker moves **one** space | **2d6 nonlethal bludgeoning** |
| Win while already at **winner's endpoint** | **4d6 nonlethal bludgeoning**; marker stays put |
| Tie / no winner | **No Strain** |

At 0 HP the target falls unconscious normally. **Neither endpoint ends the Wound; an unconscious target continues to be pulled.** As the target speaks, describe the real cost of *both* sides claiming to know where she should be. Avoid turning harm into extended spectacle.

## Restoration — Drop the Rope

### The Target's Choice

**From the first tug**, Vara or Miriel objects; do not wait for a dramatic threshold. Use the character's own voice. Miriel, for example: **“I've told you to stop. Let go. Let me move.”** The Wound hears the objection but does not initially treat it as controlling.

> **Choice is not restored because the target's preference has been heard. It is restored when the people acting upon her accept that the decision belongs to her.**

The damaged fourth maneuver—the Front opening and stepping backward—is available on the physical sheet the players received **before** the breach. Its meaning can become clear through play without a check or a prescribed speech.

**Immediate refusal counts:** If the Party never enters its Front or attempts to direct the target, have her object as the mirrors move to take hold of her. If the Party honors that refusal through the first end-of-round Line step, Restore Choice **immediately**. No damaging tug or preliminary combat is required. The empty Front must still represent a real choice, not an inability to fight.

### Restore Choice — End-of-Round Test

**At the end-of-round Line step, before any Line Check**, Restore Choice if **all** are true:

1. The target has **clearly demanded that the contest stop** (or otherwise expressed her refusal to be moved).
2. **Both Party Front spaces are voluntarily empty.** Emptiness caused solely by being beaten, incapacitated or forcibly displaced is insufficient.
3. During that round, **no PC has forced, carried, teleported, restrained, immobilized or otherwise determined the target's position**.
4. During that round, **no PC has used a hostile action against the rescuers for the purpose of continuing the tug**.

**No check and no particular words required.** If the conditions hold, **skip the Line Check**. The mirror Front hesitates, repeats the lost fourth maneuver and backs away. The remembered Captain orders **“Stand down.”** **Choice is Restored; the Wound Stabilizes.** The Party need not decide whether the target leaves the chamber or stays.

:::read-aloud
The space on your side of the Line stands empty.

For an instant the dark figures across from you hold their positions, hands still extended toward the person between you. Then one takes a step back. The other follows. Their companions move aside with them, opening a clear path.

The figure in the rear, the one commanding their movements, raises a hand.

**CAPTAIN:** “Stand down.”

The six black silhouettes lose their borrowed outlines. Where their limbs were wrong, nothing remains. The tunnel grows still.
:::

The result does not establish that the historical Keeper *ought* to have stayed. It establishes that **it was her decision**.

### If the Party Disperses the Squad

The Party can reduce all six mirrors to **0 HP** normally. When the last active rescuer Disperses, the whole Incursion enters the Source's **normal Stabilization Window** while its Reconstruction Condition remains true. During that window, **relinquishing control of the target and refusing to reform the tug can still Restore Choice**; apply the same voluntary acceptance principle without requiring an impossible Faceoff against absent enemies.

If the Party instead reforms for another coercive tug without restoring Choice, the six-rescuer Incursion can reconstruct at full HP when the Window ends. **Dispersal buys time, not the answer.**

## Resolution — What Dawn Learned

After Restoration, the Wound's previously missing historical ending becomes coherent. Miriel can now understand why the tunnel-era Charter's absolute promise changed into modern Dawn's language of agency.

:::read-aloud
Miriel looks down at the damaged formation drawing recovered from the recess. Her finger follows the two Front figures that have been scratched almost completely away.

**MIRIEL:** “They didn't lose.”

She looks toward the open passage and the quiet Ritual Chamber beyond it.

**MIRIEL:** “They reached her. And when she changed her mind... they let her.”
:::

Her grandmother's final words, recovered through the stabilized memory of the rescue, can surface as a quiet echo rather than a new speech:

> **“You gave me a choice. I'm sorry it isn't the one you fought for.”**

The important maneuver was not the one that reached the Keeper, but the one in which the rescuers stepped aside. Miriel inherited both participants in that moment: **the Keeper who chose, and the Captain who respected her choice**.

**Charter consequence (GM):** The early Dawn cell acted as covert revolutionaries certain they could make a better tomorrow *whatever stood in their way*. After this operation, its later Charter came to protect an agency the original wording overlooked: **No Keeper compelled to enter. Nor compelled to leave. The work begins before the chamber.** Miriel can recognize the change without delivering an institutional lecture.

**Reward:** The :ref[Dawn Charter]{#asset.dawn-charter} becomes the **Choice** :ref[Identity Keystone]{#rule.recovering-identity section="Keystones and Other Evidence Tools"} when the historical truth is established and access to the Charter is actually secured. It does **not** let any institution override another person's present choice. The original document remains Miriel's family inheritance unless play changes custody.

**Record:** compatible target and stated wishes; Front occupancy and target HP/Strain; progress and squad outcomes; whether voluntary Restoration or Dispersal occurred; which evidence the Party understood; Charter custody and Miriel's interpretation. Physical injury and damaged trust persist after Stability.

## If the Party Does Not Intervene

If the Party leaves the far breach sealed—or no compatible target is there—do not manifest the Wound. The documents remain available. If they withdraw after the breach opens, preserve the actual Source state and any consequences; do not force an offscreen rescue, death or Restoration. The later encounter can continue from the surviving situation.

:::design
**Systems established:** Choice/Agency; Choice Resonance; Wound reconstruction; two-wide formation combat; opposed Line Checks; packed-file Shove; mirrored track pressure; and Restoration through **voluntarily relinquishing control** rather than winning a contest.
:::
