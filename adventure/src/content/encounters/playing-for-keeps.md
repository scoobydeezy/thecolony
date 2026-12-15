---
# yaml-language-server: $schema=../../../schemas/encounter.schema.json
id: encounter.playing-for-keeps
slug: playing-for-keeps
name: Playing for Keeps
summary: A corrupted Engram recorded from a Veiled becomes a Source. The recording is accurate; the subject was not.
function: "Identity: Memory"
synopsis: >-
  EGRESS loads one of five corrupted OCC Engrams, recorded from a Veiled Incursion rather than a verified person, into the Vault's comparison Core. At full strength, identity comparison supplies Recognition: the record that remembers being someone becomes a Source and reconstructs its Occlusion physically in the Core as the Vault locks down. Trapped and stalked, Darkwing tests authentic candidate Engrams one life at a time, reading each destructive response to deduce whose experience the corrupted record falsely claims. Restoring the correct authentic Memory makes the false experiential model untenable.
part: part.act-2
chapter: the-manor-routes
order: 6
event: event.the-institute
leadsTo:
  - to: encounter.the-breach
    thread: thread.egress
links:
  - npc.orlombuthalde-nix
  - asset.occlusion-containment
  - asset.engram-vault
variesBy:
  - branch.the-reading
variants:
  - key: succeeds
    when:
      - path.the-reading-succeeds
    summary: Vara's pre-Reading Engram is among the candidates, and the Party reacts to it without knowing why.
    synopsis: >-
      EGRESS still holds Vara's pre-Reading Engram under her recorded identity, though no one consciously remembers her, and it sits in the comparison set as an ordinary candidate. The Party's possessions, habits, and unexplained reactions respond to it and to her compass, but those reactions do not replace the deterministic comparison: Darkwing must still deduce the corrupted record's subject from evidence.
    links:
      - npc.vara-cairn
      - npc.orlombuthalde-nix
  - key: stopped
    when:
      - path.the-reading-is-stopped
    summary: Vara meets her own Engram and her father's among the candidates.
    synopsis: >-
      Living Vara can encounter both her own pre-Reading Engram and Marek's archived record as ordinary candidates inside the comparison set. Their presence makes the route intensely personal without either being the hidden subject; the danger is letting recognition and grief stand in for the comparison the Core demands.
    links:
      - npc.marek-cairn
      - npc.vara-cairn
      - npc.orlombuthalde-nix
status: draft
readiness:
  status: compiled
provenance:
  - doc: Campaign Outline
    heading: Manor Route 3 — EGRESS Institute
  - doc: Encounters
    heading: 8. Playing for Keeps — EGRESS Engram Vault
  - doc: Encounters
    heading: 8. Playing for Keeps — EGRESS Engram Vault
---
:::gm-note
**At the table:** *Playing for Keeps* begins **underground**, immediately after :ref[The Institute]{#event.the-institute}. The party expects to examine **all five** matching `-OCC` records, one at a time. **Playback alone is safe.** An Incursion begins only if someone asks an **active OCC Engram to identify itself**—“Who are you?”, “Whose memories are these?”, or an equivalent question. If no one asks, Darkwing can hear all five without triggering lockdown. Once an identity question is asked, run this as **Guess Who meets Mastermind while a monster stalks the corridors**: players derive an identity from exact comparison results while surviving their own containment choices.

**Faction spotlight:** EGRESS Institute. **Veyra and Orlo know that directly questioning an OCC Engram’s identity in the full-strength Core has never been attempted.** They believe ordinary playback is safe and do not volunteer the risk.

**Objective, if the Incursion occurs:** Identify one authentic subject (**3/3**), Disperse the Occlusion, and **Reintegrate Memory** at the Core during its Stabilization Window. Playing all five recordings without an identity question is a valid, noncombat outcome.

**Board:** six sectors surrounding one central Core; eighteen authentic candidates. **Keep the complete Vault map hidden until the Party recognizes the EGRESS emblem as its floor plan.**

**Track:** OCC records heard, which record (if any) received the identity question, and the Party's deductions. **After lockdown only:** corridor requests, Closure Capacity, active/Validated candidate, hidden stalker position, Smash results, and Source Pressure.

**Finish:** If triggered, stabilize the corrupted Engram and pursue the evidence preserved in EGRESS’s records. The eighteen authentic candidates—including their recorded Names—are themselves consequential discoveries. Nix’s portable Engram reader is a potential Keystone reward. If no Incursion occurs, preserve all five playback observations and any legitimately negotiated research access; no Restoration occurs automatically.
:::

## Before Play

- **Continuity:** The surface archive in :ref[The Institute]{#event.the-institute} found five matches to the supplied `#-9.#3/#-OCC/R#22-3` lead.
- **Secret answer:** Each of the five OCC records has one fixed authentic subject in the GM key below. The **record receiving the first direct identity question** determines the Incursion's fixed subject; selecting or playing a record does not. **The E-series OCC belongs to a PC’s forgotten sister, not Vara**; her authentic Engram remains available among the eighteen candidates.
- **Maps — conceal the layout:** Prepare two copies of :ref[the Engram Vault Board]{#map.engram-vault-board}. **Keep the player board concealed.** Use the complete GM board from the start for positioning, corridor states, and the hidden Occlusion; describe or sketch only places and passages the PCs actually see. **Give the players the full map only when they recognize that the EGRESS emblem is the Vault floor plan.**
- **Evidence:** The Party already knows the **five quarantined OCC choices** from *The Institute*. Each of the five playback entries below includes its own GM-only subject/profile and unreliable-memory context. Prepare all five read-aloud passages, but keep their secrets hidden. Keep :ref[the Vault comparison catalog]{#handout.vault-comparison-catalog} ready, but **introduce the eighteen authentic comparison candidates only after lockdown**, if it happens. Keep the hidden subject key behind the screen.
- **Staging:** Six outer sectors **A–F** around a Core. For a first grid, make each sector about **20 feet square**, each corridor section about **30 feet** long; mark actual lengths, and never connect corridors that merely cross. PCs use ordinary mapped movement; the Occlusion's **Stalk** counts corridor sections.

### Table Components

- A **concealed player Vault board** and a GM board; PC, staff, and (GM-only until sighted) Occlusion tokens. Have a way to show **local explored passages** before the full map reveal.
- Six **Closure Capacity** tracks (start at **5**), five endpoint-request markers per sector, an active-channel marker, and a **Validated** marker.
- Eighteen authentic candidate cards/rows, five OCC choices, comparison-result notes, and ordinary initiative/condition markers.
- **Optional:** a glowing Engram prop, printed Vault art, an Occlusion miniature.

## How to Run This Encounter

This scene begins as **a chance to hear five strange recordings**. It becomes an identity puzzle inside a containment emergency **only if Darkwing asks an active corrupted recording who it is**. The map, bulkheads, and authentic comparisons are emergency procedures, not routine playback.

1. **Choose a record and listen.** The Party selects any of the five OCC records, retrieves it, and plays it in the Core. Read the matching passage below. They can ask about its remembered experiences or switch to another record; **none of that starts combat**.
2. **Let their curiosity decide the trigger.** An OCC recording struggles with the boundary of its remembered self. If someone directly asks the *active record* to identify itself, its name, or whose memories it contains, the Core supplies Recognition. **That record—not necessarily the first heard—becomes the encounter's fixed hidden subject.**
3. **If no one asks, keep playing.** They may hear all five, make notes, and leave or negotiate further access. **No Incursion, Emergency Egress, lockdown, or eighteen-person comparison roster appears.** Don't make Orlo ask the question on their behalf.
4. **If the question is asked, something answers.** The active OCC becomes a Source and manifests a void-black Occlusion. Anyone sharing the Core resolves **Emergency Egress**, then Orlo triggers lockdown.
5. **Discover where they are.** The Party sees numbered passages and the familiar **EGRESS emblem above each terminal**, but not the complete Vault map. When someone recognizes the emblem as the floor plan, **reveal the player board**.
6. **Containment becomes the battlefield.** Only now do bulkheads and two-ended CLOSED requests matter. Opening paths lets the Party reach terminals and allies—and lets the stalker reach them.
7. **Compare authentic Engrams.** Orlo supplies eighteen candidates as an emergency measure. Each test temporarily opens a sector and draws the Occlusion toward it. **One Smash per wrong Age, Role, or Provenance** supplies exact evidence while damaging containment.
8. **Identify, Disperse, Reintegrate.** A zero-Smash result Validates the authentic Memory. Darkwing must then Disperse the Occlusion and return to the Core to Reintegrate the genuine Memory before Reconstruction.
9. **Follow the evidence.** The names and records in the eighteen-person catalog may confirm mysteries Darkwing is already investigating. A successful resolution gives the Party leverage to negotiate further archive access and possibly Nix’s portable Engram reader. A safe five-record visit also yields meaningful leads; it simply does not produce a Validation or Restoration.

**GM emphasis:** Before an identity question, everything remains a controlled archival visit; do not preview emergency procedures as a tutorial or manufacture a trigger. Orlo must **not ask the OCC who it is** on the Party's behalf. The approved Engram upstairs glitched when he asked it that question; the quarantined OCC in this full-strength Core can instead reconstruct. Do not require any particular magic wording—respond to an actual identity question directed at the active record, not incidental table talk. After lockdown, **make individual door states, terminal controls, and exact Smash results clear**, even while the overall layout remains undisclosed. Never invent or rearrange passages to preserve the surprise. Keep the Occlusion hidden until ordinary senses expose it; its candidate-imposed appearance must **never diagnose** the hidden answer. Orlo can explain equipment and observations but does not solve the deduction. Veyra protects staff and capability, and either researcher can be separated or incapacitated without softlocking the encounter.

## Opening — Down into the Vault

The above-ground building is a **surface archive and research facility**. The Engram Vault itself lies below.

:::read-aloud
Nix leads you through a secured door and into a lift whose walls are fitted with brass ribs and rows of numbered plates. The machinery engages, and the room begins a long descent.

When the doors finally open, you find yourselves in a narrow room filled with desks, instruments, and stacks of notes. Along the opposite wall, a thick, curved pane of glass overlooks a round chamber below. At its center, metal rings surround an empty cradle suspended above a broad instrument dais.

**ORLO:** “This is our lower observation station. The reader's in the chamber below. I'll operate it from up here.”

He indicates the stairwell. Above it hangs the familiar six-sided EGRESS emblem, picked out in brass.

**ORLO:** “Give me the first accession number. We'll retrieve that record, open it, see what it contains, and proceed from there.”
:::

**Before any identity question:** The Core can safely **play** a selected OCC Engram's corrupted first-person experience. The Party can listen, ask ordinary questions about what it remembers, stop, and switch records. The plan is to examine the five **sequentially**, not to compare them to authentic people's memories. Playback does not awaken the Source.

All passages are OPEN, and **no bulkhead operation, sector comparison, or eighteen-candidate deduction is part of routine procedure**. Orlo remains at the observation controls while PCs choose whether to watch from there, descend to the Core, or move through the accessible work areas. Let their positions matter when the incident occurs.

**Do not show the Vault map.** The observation window reveals the Core chamber, not the full underground geometry. The EGRESS emblem is visible above the stairwell and over the terminals they may encounter, but no one calls it a map. Describe nearby passages and signs as explored, rather than displaying an overhead diagram. Veyra and Orlo do **not** volunteer that a full-power OCC reading has never been attempted.

### The First of Five

Present the **five quarantined OCC records** already identified upstairs. Ask which the Party wants to **hear first**. Their order is theirs; selecting or loading a record establishes **no** hidden subject yet.

:::secret
EGRESS previously inspected corrupted records only at low strength. Veyra and Orlo believe the full-strength Core can play them safely—which is true **until it is asked to resolve identity**. Neither warns that directly questioning an OCC's identity in this apparatus has never been attempted. Orlo did ask an approved authentic Engram “Who are you?” upstairs, where it merely became incoherent. Here, the same question directed to an OCC can become the Recognition that reconstructs its false first-person self-model. **Neither researcher volunteers the identity question or asks it to move the scene along.**
:::

:::read-aloud
The stairs bring you into a wide, circular metallic chamber. At its center stands a heavy plinth, topped with an enormous version of the Engram reader you saw upstairs. Concentric brass rings rise almost to the height of a person, fixed to a sturdy metal frame around an empty cradle. Fine markings encircle the plinth, and thick cables run from its base into the floor. For now, the apparatus is perfectly still.

Far above, behind the curved glass of the observation room, Nix spots you and gives a brisk little wave. He turns back to a bank of instruments, then looks down again to make sure you're following.

Six passages lead away from the chamber, spaced around its walls. Each has a simple brass letter mounted over its entrance: **A**, **B**, **C**, **D**, **E**, and **F**. Beyond their thresholds, the passages disappear into the quiet of the archive.
:::

Nix confirms the accession number from the observation station and tells the party which sector it's in. He directs the party to retrieve it from its Sector terminal.

:::read-aloud
The terminal at the sector control panel is similar to the one you saw upstairs, but without the accompanying split-flap display. An input wheel allows a user to input a code, and two large buttons are available under it, one labeled "Retrieve", the other "Load."
:::

Allow the party to operate the machine, retrieving the desired engram. If they try to click "Load" on an -OCC Engram, the system errors.

When they retrieve it:

:::read-aloud
You hear a loud hiss and a click as machinery nearby whirs into motion. The floor underneath you faintly vibrates. After a moment, an aperture in the control panel opens, and a glowing-red Engram rises out of it, stopping with a small hiss.
:::

### Playback — One Record at a Time

Carry the retrieved Engram to the **central Core**; the sector terminal's **Load** button is not used for OCC playback. The Core holds only one OCC record at a time. Between recordings it can be safely shut down, the Engram removed and returned, and the next record retrieved. **Do not roll initiative merely because a recording starts.**

:::read-aloud
You place the red-glowing Engram into the Core's cradle and slide the shutter closed.

The brass rings begin to turn, slowly at first, then faster, until their hum settles into a steady tone. Light pulses through the geometry of the Engram, and sounds emerge from the machinery: a place, an action, a voice remembering something.
:::

**Read the passage for the record they loaded, using the secret immediately above it for GM context.** These are experiences recorded *from an earlier Veiled reconstruction*, not verified personal memories of the hidden authentic subject. Their details may be sincere to the recording and historically wrong. Don't identify a speaker by name or reveal its Age, Role, or Provenance from cadence, appearance, or playback effects.

#### A-9.13/b-OCC/R122-3 — Autobiographical

:::secret
**Pépé Sylvya.** The Occlusion is a false reconstruction remembering the former Lord-Mayor of the Colony. **Profile:** Adult / Keeper / Archive.

**What to play:** A remembered act of civic responsibility, entangled with the Manor's household spaces. This is not a verified recording of Pépé making this particular ruling. The changing signatures and impossible petition are false reconstruction.
:::

:::read-aloud
You hear the sound of papers being sorted, the crack of a wax seal, and a succession of distant voices waiting to be heard. Someone sighs.

**ENGRAM:** “The petition was about a house. Its roof had fallen in after the repairs were completed, and the owner argued she shouldn't have to pay for a roof that wasn't there. I told the clerk that a person ought not have to argue with an accountant while the rain falls on her bed.”

A sound that could be a stamp, followed by the scratch of a pen against paper.

**ENGRAM:** “My mother never forgave me. She demanded to move in MY HOUSE after that. Said I had the extra room. I told her to just pay the damn man for the roof.”

A pause.

**ENGRAM:** “No, that's not right. She was gone by then. The house, too.”
:::

#### B-9.43/d-OCC/R122-3 — Procedural

:::secret
**Marek Cairn.** The Occlusion is a false reconstruction remembering the Colony cartographer and Vara's father. **Profile:** Adult / Keeper / Short-Term.

**What to play:** A surveyor's practiced sequence, plausible enough to feel genuinely learned. The repeated measurements and impossible geography show a procedure trying to finish without a reliable world to describe.
:::

:::read-aloud
The playback begins with several sounds: the zip of a coil of cord, the tap of something light against something hard, a soft scratching.

**ENGRAM:** “Fix the first point. Sight along the bank. There's a marker around there somewhere.”

A pause, then another scratching sound.

**ENGRAM:** “Good. Over there. No. That puts the bridge on the wrong side of the river.”

The scratching intensifies.

**ENGRAM:** “I measured it. I was standing there. Why does every road lead back to the same point?”
:::

#### C-9.63/a-OCC/R022-3 — Spatial

:::secret
**Garrin Thale.** The Occlusion is a false reconstruction remembering an earlier member of the Order. **Profile:** Adult / Order / Archive.

**What to play:** Remembered patrol geometry and an obligation to reach a particular threshold. The route repeats accurately *to itself*, but its exits and instructions contradict one another.
:::

:::read-aloud
The sounds of boots on stone. A clinking sound, the click of an iron latch, and the sound of a hinge protesting movement.

**ENGRAM:** “Past the corner. Through the arch. Three doors on the left, then the stairs. I walked the route before the watch changed. I know which way leads out.”

There's a soft sound, as if something brushed against a wall.

**ENGRAM:** “There was a door here.”

A latch clicks again.

**ENGRAM:** “I was told to keep the passage clear. For the people coming through. Or was it to stop them coming through?”

The sound of footsteps retreat. After a breath, they return.

**ENGRAM:** “No. I remember the way. The way is right. It's the place that's wrong.”
:::

#### E-9.73/c-OCC/R122-3 — Interpersonal

:::secret
**The PC's forgotten sister.** The Occlusion is a false reconstruction remembering her. **Profile:** Adult / Keeper / Long-Term.

**What to play:** An intensely familiar relationship without a reliable second participant. The missing reply, doubled footsteps, and contradictory recognition are features of the *corrupted manifestation*.
:::

:::read-aloud
A sound of light footsteps echoes. Then another set of steps, these heavier. A chair scrapes across the floor. Then comes the creak of someone sitting, followed by another creak farther away.

**ENGRAM:** “I knew you'd come. I could always tell when it was you. Even before you said anything.”

Someone takes a breath to answer. You hear nothing of the words.

**ENGRAM:** “No, that's all right. You never had to explain. I understood what you meant.”

A small laugh comes out, unexpectedly warm. Then it repeats, identical in every detail, except this time it comes from the other side of the room.

**ENGRAM:** “Wait. Which one of us said that?”

The chair shifts again.

**ENGRAM:** “I know you were here. I remember you so clearly. Why can't I remember what you said?”
:::

#### F-9.93/e-OCC/R022-3 — Affective

:::secret
**Liora Senn.** The Occlusion is a false reconstruction remembering an ordinary Colony child. **Profile:** Child / Civilian / Long-Term.

**What to play:** An emotionally overwhelming moment with just enough sensory texture to feel lived. The object, promise, and recurring sounds may be **invented, borrowed, or conflated by the Veiled**.
:::

:::read-aloud
You hear rain tapping against glass, someone humming an almost-familiar tune, and the tiny click of something hard being turned over in a hand.

**ENGRAM:** “It's here. I kept it safe. I knew I'd find it if I didn't stop looking.”

The humming ceases. A door closes in the distance.

**ENGRAM:** “You said you'd come back before the light went out.”

The small clicking continues. Then it stops.

**ENGRAM:** “But I was holding it. I can still feel it. I can feel it right now.”

After a long silence, the same voice speaks, much more quietly.

**ENGRAM:** “Please don't make me lose it twice.”
:::

### While the Recording Is Playing

Let the party listen, take notes, replay a passage, or ask about **what the recording experienced**. The Core can accept spoken questions. The Core may answer in the narrow vocabulary of that experience, repeat itself, contradict itself, or return only sound.

Questions such as **“What happened next?”**, **“Where were you going?”**, or **“What do you remember about that?”** are safe.

**ENCOUNTER TRIGGER:** If anyone deliberately addresses the **currently active OCC recording** with **“Who are you?”**, **“What is your name?”**, **“Whose memories are these?”**, **“Are you [person]?”**, or an equivalent request that it identify the person it claims to be, proceed immediately to **The Question That Answers** below.

**If nobody asks:** Play the remaining records in whatever order the Party chooses. **All five can be heard safely.** The facility does not lock down; no Occlusion manifests and no comparison puzzle begins. They may pursue follow-up research or leave with the observations they actually obtained.

### The Question That Answers

:::secret
An OCC Engram is an **authentic recording of a Veiled Occlusion's first-person experience**, not a verified recording of the original person's Memory. It retains an earlier false reconstruction that sincerely insists *I was someone*. **Playback reproduces experience without demanding a complete identity.** A direct identity question addressed to the active OCC in the full-strength Core changes the operation from playback to Recognition: reality attempts to answer *Which someone?* and reconstructs the Incursion.

Only the **questioned record** becomes the Source. This is an **Echo / Pattern** Incursion, visually almost formless, not a Composite. The approved authentic Engram questioned upstairs merely became incoherent; that incident was the foreshadowing, not a universal rule that all Engrams manifest when questioned.
:::

:::gm-note
The **record that receives the identity question** becomes the Corrupted Engram Source for this encounter. Use the **hidden profile in that record's own playback secret** to set the comparison answer. Earlier records heard without that question remain harmless playback evidence; they do **not** determine the answer.
:::

:::read-aloud
You hear a quick breath.

For a moment there is only the low whine of the brass rings. Then the voice returns, stripped of the place and sounds that surrounded it.

**RECORDING:** “I...”

A pause.

**RECORDING:** “I... can't remember. Who... What is this? Who am I?”

A thin black tendril spills into the air above the Engram. Another follows it. The threads begin to twist and gather into a dark and formless mass.

Klaxons erupt. Red light floods the corridors. Nix's voice cuts through from the observation station above.

**ORLO:** “Get out of the Core! Now!”
:::

**Immediately:** Roll initiative. The stairwell to the observation station seals under the automatic alarm; this is separate from the sector bulkhead lockdown. Resolve **Emergency Egress** for every creature sharing the Core with the manifestation. After the scatter, Orlo triggers lockdown. Every outer sector begins at **Closure Capacity 5** and requests CLOSED on all five routes; the corrupted Source remains physically mounted in the central Core. Any staff in the Core are subject to the same danger as PCs.

:::read-aloud
A sequence of heavy impacts travels around the Vault. Through the passages, shutters slam across corridors one after another. The red emergency lights switch to amber, slowly pulsing. The hum of the Core deepens.

Then you hear an angry, deep-throated roar.

**ORLO:** “Ah. That's quite interesting. Not what I expected to happen at all.”

A different voice sounds over the intercoms:

**CORE SYSTEM:** “Occlusion detected. Core lockdown engaged.”

After an uncomfortable silence, you hear Nix's voice again.

**ORLO:** “Well. This is one of those good news, good science situations. Shall I give you the good news or the good science first?”

**ORLO:** “The good news is that, while it appears to be very angry, the Occlusion is trapped in the Core Chamber and cannot get to you. Thank the gods these things can't go through walls.”

**ORLO:** “The good science is that in order to lift the lockdown, we may have to open one or two of the bulkheads currently keeping you separated. Studying what happens next will provide months of fascinating research.”
:::

# Encounter

## GM Quick Reference

| Moment | Run this |
|---|---|
| **Routine playback** | Any or all five OCC records can be played safely in the Core. Loading, listening, and switching records do **not** create an Incursion. |
| **Identity question** | The **first OCC record directly asked who it is** becomes the fixed hidden subject. Trigger the manifestation immediately; do not make Orlo ask on the Party's behalf. |
| **Manifestation** | After the identity question: Emergency Egress first; then Lockdown. Every sector: **Capacity 5**, five CLOSED requests. **Only now** introduce emergency controls and eighteen authentic candidates. |
| **Map discovery** | Show **local** passages and the EGRESS emblem above each terminal. **Reveal the full player Vault board only when Darkwing recognizes the emblem as the floor plan.** |
| **Corridor** | Shared route CLOSED only if **both sectors request CLOSED**; Core spoke uses its sector's request alone. |
| **PC turn** | Move normally; reconfigure doors, load an authentic Engram, fight, heal, or organize deductions. |
| **Load** | **One channel**. Starting a load **Overloads** that sector: all five routes OPEN until Compare resolves. |
| **Occlusion turn** | Hidden **Stalk ◆◆** up to two OPEN corridor sections toward active terminal, then Validated Engram, otherwise nearest reachable creature; **Compare Engram ◆** when it arrives. |
| **Contact** | Emergency Egress **DC 32 Reflex** when it enters or manifests in an occupied sector. On critical failure, **frightened 2**, stays with it. |
| **Compare** | **Smashes = mismatched Age + Role + Provenance.** Every Smash permanently costs **1 Closure Capacity** and may fail a route OPEN on immediate reseal. |
| **3/3** | **0 Smashes**; candidate Validated; terminal remains a low-strength lure. Not yet resolved. |
| **Finish** | Disperse stalker, reopen path to Core, **Reintegrate Memory ◆◆** during Stabilization Window. |

**Track:** OCC records played and **which (if any) received the identity question**; triggered OCC/hidden subject; **whether the map has been discovered**; explored routes before that reveal; tested candidates and **exact** Smash counts; sector capacity/closure requests; Overloaded sector and active channel; Validated candidate; hidden stalker sector; sighted locations, conditions, Source Pressure and Dispersal time.

### Embedded References

**Creature:** :ref[Corrupted Engram Occlusion]{#creature.corrupted-engram-occlusion}

::embed{#creature.corrupted-engram-occlusion}

**Source:** :ref[Corrupted Engram]{#source.corrupted-engram}

::embed{#source.corrupted-engram}

The creature reference owns **Stalk, Compare Engram, its attacks/conditions, and Reconstruction**. The Source reference owns the **Ward, Rupture, Class II Stabilization Window, and Pressure threshold**. This page owns the board, deduction loop, Vault terminal actions, resolution, and investigative outcomes.

## The Board and the Hidden Answer

### Discovering the Vault Map

:::gm-note
**Do not give the players the full Vault board on arrival or automatically at lockdown.** The EGRESS emblem is a diagram of the facility, but EGRESS presents it everywhere as its corporate mark—not as visitor guidance. The complete GM board is always in use behind the screen. Until the Party makes the connection, reveal **only locally visible rooms, numbered corridors, and shutter states**.
:::

The same **six-sided EGRESS emblem appears above every outer-sector terminal**, as well as over the entrance stairs. Each terminal's five numbered route controls and the corridors visible from that room provide concrete evidence. The emblem has a central feature and repeated surrounding shapes. As the Party moves between sectors, its lines begin to resemble the passages they've traversed.

**Reveal condition:** As soon as a player says or clearly demonstrates that **the emblem depicts the Vault's layout**, unfold or place :ref[the Engram Vault Board]{#map.engram-vault-board} in front of the Party. No Perception check, lore roll, or second confirmation is required.

:::read-aloud
You look again at the familiar EGRESS mark above the terminal. The central shape, the six surrounding divisions, the connections running between them—those aren't merely decorative lines.

They are the corridors you've been walking.

You have been looking at a map of the Vault ever since you first saw the Institute's emblem.
:::

**If they don't notice immediately:** When PCs retrace a route or compare two stations, emphasize a matching bend, connection, or number on the repeated emblem. You can place a copy of the logo itself on the table as an in-world clue **without** handing over the annotated floor plan.

### Vault Geometry — GM Reference

**Use this topology from the start behind the screen; the players learn it through exploration and the emblem reveal above.**

The EGRESS emblem is a schematic of the underground Vault: **central Core**, outer sectors **A–F**, one comparison terminal in each sector. Each outer sector has **five routes**: one Core spoke, two corridors shared with adjacent sectors, and two shared with next-over sectors. **Crossings without a junction are not connections.** Number each sector's routes counter-clockwise as on :ref[the board brief]{#map.engram-vault-board}.

| Sector | Memory domain | What that archive tends to contain |
|---|---|---|
| **A** | Autobiographical | habits, domestic routines, self-narrative |
| **B** | Procedural | learned work, practice, repeated duties |
| **C** | Spatial | routes, layouts, navigation |
| **D** | Somatic | pain, illness, bodily sensation |
| **E** | Interpersonal | conversations, encounters, other people |
| **F** | Affective | grief, affection, fear, joy |

**Domains are not clues to the hidden subject's indexed traits.** A Spatial record need not have belonged to a cartographer; an Interpersonal record need not have belonged to someone important to the Party.

### The Eighteen Authentic Candidates

After the Incursion and lockdown, EGRESS provides an emergency comparison roster of **eighteen real lives**, three per sector. These were **not** part of the Party's intended five-file playback. The :ref[Vault comparison catalog]{#handout.vault-comparison-catalog} supplies their candidate IDs and indexed traits. It includes **Marek Cairn, Varenya Cairn, Pépé Sylvya, and the PC’s forgotten sister**, alongside fourteen other recorded Colony lives. Vara’s **recent authentic pre-Reading Engram** is a comparison candidate only; **no Vara `-OCC` record exists here**. All eighteen authentic records remain available regardless of which corrupted OCC file was selected.

The candidates comprise every combination of three indexed fields exactly once:

| Field | Values |
|---|---|
| **Age** | Child / Adult |
| **Role** | Civilian / Keeper / Order |
| **Provenance** | Short-Term / Long-Term / Archive |

`2 × 3 × 3 = 18`. The player-facing roster lives in :ref[Vault comparison catalog]{#handout.vault-comparison-catalog}.

## Run the Vault

**Everything below is part of the response to the Incursion.** Routine OCC playback does not require bulkhead management or authentic-subject comparison. Before the map reveal, adjudicate the same rules using the GM topology and the locally visible routes the PCs have discovered.

### 1. Corridors and Closure Capacity

- Each sector begins with **Closure Capacity 5** (range **0–5**), permitting up to that many of its **five endpoint routes** to request CLOSED. Every other request is OPEN.
- A **shared corridor** is CLOSED only if **both** connected sectors request CLOSED. An OPEN request on either end leaves it OPEN. A sector's **Core spoke** follows that sector's request alone.
- There is **no automatic continuous tracking** of the Occlusion. Use the GM board and reveal its position only when observable through ordinary Pathfinder senses or when it enters a PC's sector.
- **PCs move normally** using the mapped distances, Stride, Step, Speed, and ordinary mobility rules. Only the Occlusion's **Stalk** counts route sections.

**Reconfigure Containment ◆ — CONCENTRATE, MANIPULATE**  
**Requirements:** Adjacent to an operable terminal in your outer sector; sector not currently Overloaded. Choose up to **Closure Capacity** routes to request CLOSED; all others request OPEN. Update physical corridor states immediately. **No check.**

### 2. One Comparison Channel and Overload

Only **one** outer comparison terminal may be active at a time. **Beginning** a Load or Hot-Load immediately **Overloads that sector**:

- It requests OPEN on **all five routes**, including the Core spoke, regardless of a neighbor's request.
- **Reconfigure Containment** is disabled at that sector during Overload.
- The pre-Overload configuration is remembered and attempts to reseal once the comparison ends, subject to capacity loss and Smash failures.

| Activity | Requirement and result |
|---|---|
| **Load Engram ◆◆** — CONCENTRATE, MANIPULATE | Adjacent to sector terminal; no active comparison. Choose one of that sector's **three** authentic candidate Engrams. Automatic load at activity end; Overload lasts until **Compare Engram** resolves. No check. |
| **Hot-Load Engram ◆** — CONCENTRATE, MANIPULATE | Same requirements; attempt **Crafting, Occultism, or Thievery DC 32**. On success load normally. On critical success also reduce your **frightened condition by 1**. On failure no load; Overload ends at **start of your next turn**. On critical failure no load; Overload ends at **end of your next turn** and terminal cannot reload until then. |

A **failed** Hot-Load does **not** occupy the global comparison channel; another sector may attempt a load even while the failed sector remains Overloaded. A successful load cannot be voluntarily unloaded or replaced before its comparison resolves.

### 3. Hidden Stalk and Contact

Track the Occlusion on the **GM board** while no character can perceive it; put its token on the public board whenever it is actually observed. It is a **deterministic pursuer**, not a tactical saboteur.

**Recognition priority:** (1) active comparison terminal; (2) after validation, terminal holding the Validated Engram; (3) otherwise nearest reachable living creature by OPEN-corridor distance. **No reachable target = no substitute path.** Tie-break by the creature reference's fixed sector/route order; never aim it at a subject-specific PC to hint at the answer.

**Stalk ◆◆:** Up to **two OPEN corridor sections** along a shortest legal route toward its Recognition target. Resolve each section. If it enters an occupied sector, trigger **Emergency Egress** for its occupants; if anyone remains afterward, Stalk ends and the Occlusion can attack. It uses **Compare Engram ◆** when it reaches the active terminal. Other actions/conditions come from the embedded creature profile.

**Emergency Egress ↻ — FORCED, MOVE**  
**Trigger:** Occlusion **first manifests in** or **enters** a sector occupied by you. **Requirement:** You have a reaction; you must use it if available. **Not triggered** merely by deliberately entering a sector where it is already present.

1. Roll **1d4** starting bearing: **1 North, 2 West, 3 South, 4 East**. Scan **counter-clockwise** from there for the first OPEN corridor.
2. Attempt **DC 32 Reflex**.
3. Resolve:

| Save | Effect |
|---|---|
| Critical success / Success | Immediately Stride along that route, leaving the Occlusion's sector if possible. |
| Failure | Same movement; **frightened 1**. |
| Critical failure | **No movement**; **frightened 2**. |

If there is **no OPEN route**, no one escapes regardless of save, but failure conditions still apply. Egress movement **never triggers reactions** and deals **no damage**; it is not Source Backlash. Without an available reaction, the creature remains in the sector.

### 4. Compare Engram — The Only Hidden-Identity Clue

When the Occlusion reaches the active terminal, it uses **Compare Engram ◆** from its creature entry. The GM compares the tested authentic candidate's three indexed traits with the fixed OCC subject's profile.

| Fields matching | Smashes | Meaning |
|---|---|---|
| **3/3** | **0** | Exact subject: **Validated** |
| **2/3** | **1** | One trait incorrect |
| **1/3** | **2** | Two traits incorrect |
| **0/3** | **3** | All traits incorrect |

**Give the exact number. Never indicate which specific fields matched.** No Recall Knowledge roll, critical failure, creature condition, or GM pacing choice changes that count. The players solve the Mastermind puzzle through the printed candidate traits and their own deductions.

**Candidate-imposed Form is non-diagnostic:** When a candidate loads, the black silhouette may briefly acquire **that candidate's** recognizable posture, size impression, or documented habit **only if physically witnessed**. It never reveals the OCC's actual Age/Role/Provenance, the number of matches, or its unseen position. After a wrong comparison the borrowed impression falls away; after **3/3** it holds as a recognizable outline until Dispersal. The Occlusion is still the wrong reconstruction, not the restored person.

**Each Smash:**

1. Reduce the tested sector's **Closure Capacity by 1** (minimum 0).
2. At comparison end, choose **one distinct route per Smash at random** from that sector's routes requesting CLOSED **before Overload**; those requests fail OPEN during the immediate reseal. If there were fewer eligible CLOSED routes, the remaining Smashes still reduce Capacity but cause no extra immediate failures.
3. After reseal, a character can use **Reconfigure Containment** to close a failed route again—but limited remaining Capacity may require leaving another route OPEN.

The candidate's comparison cycle then ends, Overload ceases, and the global channel becomes free. A failed comparison does not itself Disperse or Stabilize the Occlusion. **A failed door seal is not permanent physical destruction; Capacity loss persists until repaired/rerouted.**

### 5. Validated Memory and the Final Return

A **zero-Smash comparison** marks the authentic candidate **Validated**. The comparison cycle and Overload end. That candidate remains mounted as a **low-strength Recognition lure** without keeping its sector Overloaded; the Core records it as the eligible reintegration Engram. The Occlusion remains hostile and will preferentially route toward that terminal.

**Validation answers who it is trying to be; it does not restore the person or the Source.** Darkwing must now:

1. Use positioning, the predictable lure, and ordinary combat to **Disperse** the Occlusion (at **0 HP**).
2. While it is Dispersed, open a legal route back to the **central Core**.
3. Complete **Reintegrate Memory ◆◆** before the normal **Class II Stabilization Window** closes. Track Source Pressure using the embedded Source rules.

**Reintegrate Memory ◆◆ — CONCENTRATE, MANIPULATE**  
**Requirements:** At the Core reintegration controls; one authentic Engram Validated; corrupted Engram remains mounted; Occlusion currently **Dispersed**. Route the authentic Memory at full strength into the corrupted recording, making its false first-person model untenable. **No check required.** Memory is Restored before Pressure from the activity is added; the Source becomes **Stabilized**, and the Incursion cannot reconstruct in that same false way.

The corrupted record is **not erased**. It accurately preserves the fact that an earlier Occlusion experienced itself as this person. Authentic Memory now provides contradictory evidence about what the actual subject lived.

### 6. GM Safety Valve — Emergency Power Reroute ◆◆

:::design
**Use only if containment degradation is overwhelming play**, especially if a sector reaches **Capacity 1/5**. Do not put this in the initial player handout.

**CONCENTRATE, MANIPULATE** — Adjacent to a terminal; sector has lost at least 1 Capacity and has **not benefited** from Reroute this encounter. Temporarily Overload the sector during the activity; attempt **Crafting or Thievery DC 32**.

| Result | Capacity restored (max 5) |
|---|---|
| Critical success | **2** |
| Success | **1** |
| Failure | **0** |
| Critical failure | **0**, and Overload remains until **end of your next turn** |

Otherwise Overload ends when the activity resolves; reconfigure normally. **Each sector may benefit only once.** This is a pacing valve, not a routine strategy or repair of the destroyed infrastructure.
:::

## Resolution — Memory Is Not Identity

When Reintegrate Memory succeeds, the corrupted Source Stabilizes. The Occlusion can no longer reconstruct from that false experiential model. **Damage to the Vault persists**; sealing the mnemonic breach does not magically repair its doors or equipment.

### The Discovery

The principal reward is **knowledge of the eighteen authentic candidate names**, available once the emergency comparison catalog is introduced. Marek, Vara, Pépé, and the PC's sister appear as independently recorded lives whether or not the party selects the OCC associated with any of them. Let players recognize the implications and decide what to investigate next; do not attach a mandatory, scripted authentic-memory reveal to the victory.

:::branch{when=path.the-reading-succeeds}
EGRESS retains **Vara’s authentic pre-Reading Engram** under her recorded identity, even though the PCs no longer consciously remember her. It remains one of the **eighteen comparison candidates**.

Ask the players to roll a will save on seeing her name. A success or critical success creates a moment of familiarity.
:::

:::branch{when=path.the-reading-is-stopped}
Vara may encounter **her own pre-Reading Engram** and **Marek’s authentic Engram** as separate comparison candidates. If Vara did not make it all the way through the reading, this may the first time she has ever seen his name. She should react to the name "Cairn."
:::

### Observer's Clue and the Larger Route

The Observer deliberately made these leads discoverable, but **he was identifying a question and a source of evidence**, not instructing the party to run an untested, full-power OCC comparison. His astonishment when he later learns what they did remains credible. The stronger achievement is that the Party has connected first-person Memory to a verifiable life—and can now use that method beyond this single encounter.

The Vault's **EGRESS-emblem topology**, isolated comparison channels, and dangers of corrupted Engram Sources may matter again during :ref[The Breach]{#encounter.the-breach}, which takes place in the **different Occlusion Containment building**, not here.

**Record for continuity:** OCC playbacks heard and in what order, whether a direct identity question was asked and which record received it, fixed hidden subject if triggered, all authentic candidate tests and Smashes, sector Capacities and final door requests, staff/PC consequences, Source state, names or archival leads noticed by the Party, records accessed or withheld, and any portable reader custody or permissions. Update the campaign app only for Asset or personnel changes that actually occurred.

## If the Party Withdraws

**No identity question:** The Party may play **all five OCC records** without an Incursion. The recordings remain legitimate investigative leads: the party may seek corroboration, request approved authentic records, or return for further research without causing a fight.


## Aftermath — Questions for Director Kess

:::gm-note
**Run as conversation, not an exposition speech.** Once the party has seen the eighteen authentic candidate Names, Veyra has little reason to deny the evidence in front of them. In private, and especially after the Party has demonstrated competence, she answers direct questions about Engrams, Keepers, the Reading, and EGRESS's arrangement with His Prominence. She is composed, precise, and willing to say uncomfortable things without apologizing for them.

**The limits of her candor:** Veyra understands much of the Colony's *observable* mnemonic behavior; she does not possess its complete metaphysical truth or the final answer to the Keeper problem. She will **not** reveal that EGRESS deploys recorded personal experiences inside working and security Proxies, identify the private person remembered by her office Proxy, or give away restricted operational details merely because the Party has earned an audience. She can be candid about one secret while fiercely protecting another.
:::

### The Names and the Reading

**“Who are all these people?” / “Are these Names real?”**

**VEYRA:** “They are the recorded Names of actual participants. Each entry is tied to an accession, a date, and an authenticated experience. Whether anyone in this room still recognizes the person is another matter entirely.”

**“Why are so many labeled Keeper?”**

**VEYRA:** “Because that was their status at the time of recording. We have taken a baseline from successive Keepers before their Readings. A record can retain a designation long after every person who once understood it has lost the connection.”

**“You knew the Colony forgets its Keepers?”**

**VEYRA:** “We learned it long ago. Each year, a Keeper came to us with a Name, a face, and a history. After the Reading, nobody recognized the Name. Not a colleague, not a friend, not even the researchers who had recorded it. The records remained. Eventually, even the most unimaginative scientist would notice the pattern.”

If pressed, she distinguishes an **unknown Name** from an erased document. The Institute can retain a written record while losing the living Relationship that made the Name recognizable.

**“Does His Prominence know?”**

**VEYRA:** “Of course. His Prominence understands the outcome of the Reading rather better than most of the people attending it. He and I have disagreed about what that knowledge obliges us to do.”

**“How did EGRESS get access to the Keepers?” / “What's your arrangement with Serevan?”**

**VEYRA:** “We provide the Order with equipment, technical expertise, and containment resources. In return, His Prominence permits us to record each Keeper before the Reading and conduct research the public would misunderstand. His condition is discretion. Our condition is continued access. It is not a particularly romantic arrangement.”

She can confirm the bargain, but not surrender unrelated security files or internal correspondence without further negotiation.

**“Did the Keepers agree to be recorded?”**

**VEYRA:** “Yes. The personal Engrams in this archive were recorded with the participants' consent, including those designated Keeper. Consent to a recording is not the same thing as an understanding of everything that might later happen to the person recorded. That distinction has become rather difficult to ignore.”

Do not have Veyra claim every Keeper was fully informed of the Reading's consequences, or imply that consent to recording equals consent to being forgotten. The Order governs what a Keeper is told about the rite.

**“What actually happens in the Reading?” / “Do the Keepers die?”**

**VEYRA:** “The Reading transfers an extraordinary burden of mnemonic Weight. The immediate pressure diminishes. The Keeper ceases to be recognizable to the Colony. That much we can measure. What ultimately becomes of the person beyond the boundary of our observations is a different question.”

### What EGRESS Believes

**“Then why perform the Reading at all?” / “Isn't it necessary?”**

**VEYRA:** “It works. So does amputating a limb to stop an infection. That does not make it the best treatment, nor justify repeating it forever. I consider the Reading an unnecessary solution to a real problem. The fact that we have not yet perfected its replacement is not evidence that none exists.”

**“If you think it's pointless, why haven't you stopped it?”**

**VEYRA:** “Because the pressure is real, and an untested alternative could kill a city. Because each Reading gives us observations we could never reproduce responsibly. And because every year the Colony survives is another year in which we may learn to make the next Reading unnecessary.”

Let the rationalization stand. She sincerely wants to end the sacrifice, and is also willing to benefit from its continuation while pursuing a breakthrough.

**“Why keep the truth from the Colony?”**

**VEYRA:** “The Order has made secrecy a condition of our work. I accepted that condition because losing access would not restore a single Keeper. It would merely leave us with fewer records and fewer ways to change what happens next. You may reasonably dislike that decision.”

If challenged, she does not mistake **a defensible calculation** for moral innocence: **“I said I could explain the choice. I did not say it was free of cost.”**

**“Can an Engram bring back someone who was forgotten?”**

**VEYRA:** “An Engram can preserve an authentic experience after a living mind has lost the person associated with it. That is extraordinary. It is not the same as restoring a person. A Name, a Memory, and a Relationship are not interchangeable components merely because we can record one of them.”

**“What were those five OCC recordings, then? Was the creature the person?”**

**VEYRA:** “No. An `-OCC` record captures the first-person experience of a manifestation. That experience was genuine *to the manifestation*. It is not therefore an accurate biography of the person it claimed to be. You have just seen what happens when our instruments demand that a false recollection supply a complete identity.”

**“Why didn't you warn us that asking its identity was untested?”**

**VEYRA:** “Because we believed the containment margin was sufficient, and because playback itself was stable. We had not tested that exact inquiry in this apparatus. We should have distinguished those propositions more carefully before inviting you downstairs.”

She acknowledges what was withheld without claiming that the accident was inevitable or that the Party volunteered knowingly for the risk.

### What Happens Next

**“Why does this particular Name mean something to us?” / “Can you tell us who this person was to me?”**

**VEYRA:** “I can show you what the record says. I can establish that an experience was recorded. I cannot manufacture the Relationship that would tell you what that person meant to you.”

For **Vara**, **Marek**, **Pépé**, or the PC's **forgotten sister**, provide the actual recorded metadata and any access the Party has earned. Do not diagnose the sister's relationship, restore a Forgotten person, or announce a historical truth from an `-OCC` playback. If Vara is still living, her authentic pre-Reading record remains simply her recorded past.

**“Can we examine the other eighteen records?”**

**VEYRA:** “Under supervision, yes. You have demonstrated that those records are not merely curiosities. We can discuss which files are relevant, what they can establish, and what permissions I am prepared to grant.”

**“Can we take an Engram reader?”**

**VEYRA:** “Mr. Nix has a portable reader suitable for approved records. It can show you a memory beyond these walls. It cannot retrieve sealed archives or perform the Core's comparison. If you intend to continue this investigation, I can see a case for lending you one.”

Treat the **portable brass-ring reader** as the possible Memory Keystone. Its actual custody, permitted Engrams, and conditions are negotiated in play, not awarded automatically.

**“Do you know who marked the Manor map?” / “Why did the Observer leave that code?”**

**VEYRA:** “I know what the reference means and what your investigation has uncovered. I do not know who left it there or which of these five files they had in mind. I would be interested to learn both.”

**“What makes your Frames behave so much like people?”**

**VEYRA:** “A great deal of engineering, much of it proprietary. A Frame is a machine; what constitutes a person is a much less settled question. I would advise you not to confuse their resemblance.”

:::secret
**Protected secret:** Veyra does **not** disclose that EGRESS loads recorded personal experiences into deployed Proxies—including working staff and security Frames—or that the two quarrelsome sentries carry `-OCC` recordings. Her answer here is controlled deflection, not a complete technical account. Direct proof obtained elsewhere may force a different confrontation, but this Q&A is not that reveal.
:::

**Closing tone:** Veyra should end the conversation interested in what Darkwing will *do* with the evidence, not congratulating herself for telling the truth. If pressed about whether she has any regrets, a fitting answer is: **“Every discovery leaves us with a new obligation. I do not always meet them as quickly as I should.”**

:::design
**Tuning:** First-pass Occlusion **Creature 14**: AC **35**, HP **315**, Strike **+29**, Ability DC **34**; Vault technical DC **32**. For six level-12 PCs, isolation and door objectives are already major pressure. Increase HP before AC if converged PCs Disperse it too cheaply; reduce Strike damage if isolated contact is too lethal. Get Away From Me! recharges after **1d4 of its turns**; adjust the cooldown before changing the comparison math. **Never alter Smash counts to adjust difficulty.**
:::
