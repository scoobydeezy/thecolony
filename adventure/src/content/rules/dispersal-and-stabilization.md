---
id: rule.dispersal-and-stabilization
slug: dispersal-and-stabilization
name: Dispersal and Stabilization
version: 1
status: draft
summary: >-
  Reducing an Incursion to 0 HP Disperses it without destroying its Weight; if its Reconstruction Condition holds,
  every non-movement action adds 1d2 Reconstruction Pressure until the Party intervenes or the Incursion reconstructs.
previousSlugs: [dispersal-and-the-stabilization-window, dispersal, stabilization-window]
provenance:
  - { doc: The Veiled, heading: Dispersal }
  - { doc: The Veiled, heading: Player-Facing Rules Vocabulary }
  - { doc: The Veiled, heading: The Stabilization Window }
  - { doc: The Veiled, heading: The Stabilization Window > Reconstruction Pressure }
  - { doc: The Veiled, heading: The Stabilization Window > Movement Exception }
  - { doc: The Veiled, heading: The Stabilization Window > What the Window Is For }
  - { doc: The Veiled, heading: The Stabilization Window > When the Window Closes }
  - { doc: The Veiled, heading: The Stabilization Window > Alternative Openings }
  - { doc: The Veiled, heading: Minimal Worked Example — Bad Maps > During Combat }
  - { doc: Encounters, heading: 1. Bad Maps — Evin Peakwalker Baby Reconstruction > General Flow }
design: >-
  Merged 2026-12-01 from Dispersal and The Stabilization Window (the old ids were retired and every reference rewritten to this entry, with section="…" naming the heading; the old URLs redirect here); rules
  text unchanged.


  The Veiled's Window section and the Bad Maps worked example call the threshold "Reconstruction Threshold";
  ruled Stability Threshold (user, 2026-11-17). "When the Window Closes" lists only three cases (condition false,
  Stabilized, condition true and unstabilized), but the Pressure procedure says an action that "successfully
  Contains the Source" takes effect before the threshold check, and the worked example says the baby reforms
  only if it "has not been Stabilized or Contained"; Contained is therefore listed as a fourth no-reconstruction
  case.


  Ruling (user, 2026-12-01, from the planning review): the source did not say whether Pressure keeps rolling
  when the condition breaks mid-Window, or what happens when it becomes true again. Pressure now stops the moment
  the condition is false, and a restored condition opens a fresh Window at Pressure 0, as at Dispersal. Identity
  work is also allowed while the Source is dormant and safely exposed, so breaking Resonance to buy time does not
  prevent the reconstruction work it was meant to make possible. Untested: at 1d2 per action the expected Window
  is about 10 non-exempt actions at Class I and about 5 at Class V, counting every participant; playtest Bad Maps
  and The Burden before changing the numbers.
---

Defeating a Veiled ends its current body, not its Weight. What happens next depends on one question: **is the Reconstruction Condition still true?**

| When the Incursion Disperses… | What follows |
|---|---|
| **The manifestation ends.** | The Ward, Backlash and active Mnemonic Weight disappear; the Source is safely exposed. |
| **The Reconstruction Condition is true.** | Reconstruction Pressure begins at 0. The Party has a timed opportunity to intervene. |
| **The Reconstruction Condition is false.** | The unresolved Source goes quiet, with no reconstruction countdown. |
| **Intervention or reconstruction.** | The Party may Restore Identity, contain or move the Source, or change Resonance. If Pressure exceeds the Stability Threshold while reconstruction remains possible, the Incursion returns. |

## Dispersal

**Disperse** means destroying an Incursion's current corporeal or environmental reconstruction. Usually this happens when a Veiled creature reaches 0 Hit Points. A complex hazard, ritual loop, Wound or unusual boss may define an equivalent Dispersal condition.

Dispersal is not death and not destruction of the Weight. It is not regeneration either: if the Source remains unresolved and Resonance remains active, **reality tries again**.

### Procedure

When an Incursion reaches 0 HP (or meets its encounter's Dispersal condition):

1. The manifestation is Dispersed. Its immediate physical threat ends.
2. The Source's Ward is absent, Backlash stops, and Mnemonic Weight is suppressed; the Vessel is physically ordinary while it remains safely exposed (see :ref[Active Sources]{#rule.sources section="Active Sources"}).
3. Check the Source's Reconstruction Condition (see :ref[Sources and Resonance]{#rule.sources section="Sources and Resonance"}):
   - **True:** a Stabilization Window opens at Reconstruction Pressure 0 (see :ref[The Stabilization Window]{#rule.dispersal-and-stabilization section="The Stabilization Window"}).
   - **False:** no Reconstruction Pressure begins. The unresolved Source becomes dormant. If the condition becomes true again before the Source is Stabilized, Anchored or Contained, a new Window begins at Pressure 0.

Dispersal stops the immediate threat, protects civilians, interrupts the false pattern, exposes the Source more safely than a Breach, may expose new evidence, and creates the opening for Identity work, :ref[Containment]{#rule.containment section="Containment"}, :ref[Source Transfer]{#rule.transfer-rupture-and-scars section="Source Transfer"} or deliberate Source manipulation. It does not Stabilize the Weight or restore any truth.

### Example

In :ref[Bad Maps]{#encounter.bad-maps}, reducing the baby to 0 HP Disperses it. If the toy is still within 30 feet of Gressa, a Window opens at Pressure 0. If they are more than 30 feet apart, no Pressure begins and the toy is a dormant, unresolved Source.

## The Stabilization Window

The **Stabilization Window** is the period after Dispersal during which the false reconstruction has lost its grip, and the Source can be investigated, moved, altered, contained, transferred or supplied with contradictory truth. The Window happens **inside normal encounter time**: initiative does not pause.

**Reconstruction Pressure** is the running total that measures reality pushing back toward reconstruction. It starts at 0 when a Window opens.

**Stability Threshold.** Each Source has a Stability Threshold of **16 − 2C** (see :ref[Class]{#rule.sources section="Class"}). The Window closes when Reconstruction Pressure **exceeds** (not equals) the threshold.

**Reconstruction** is the Incursion returning: a new corporeal reconstruction at full HP, not healing. Restored Identity persists; the creature's previous Hit Points do not carry over.

### Opening

When the Incursion Disperses and its Reconstruction Condition is true:

1. Set Reconstruction Pressure to 0.
2. The Ward, Backlash and Mnemonic Weight are absent while the Incursion is Dispersed.
3. Continue normal encounter sequencing.

### Adding Pressure

4. After **every action, reaction or free action** taken by **any participant** (party, allies, enemies, NPCs), add **1d2** Reconstruction Pressure.
5. **Movement exception:** an action whose *sole* effect is ordinary movement (Stride, Step, Fly, Swim, Climb, Crawl and similar, when nothing else is accomplished) adds no Pressure. An ability that combines movement with an attack, manipulation, spell or other effect is not exempt.
6. A multi-action activity adds one 1d2 per action spent, rolled after the whole activity resolves.
7. Resolve the triggering action **before** adding its Pressure. An action that breaks the Reconstruction Condition, completes Stabilization, successfully Contains the Source, or otherwise makes reconstruction impossible takes effect before the threshold check.
8. Player discussion outside character actions adds no Pressure.

### When the Condition Breaks

Pressure accumulates only while the Reconstruction Condition is true.

- **The moment it becomes false,** the Window ends and Pressure stops; the action that broke it adds none. The Source is dormant: still unresolved, still safely exposed, with no Ward, Backlash or Mnemonic Weight.
- **While the Source is dormant,** the Party can continue the Window's work, including Recovering and Restoring Identity, without adding Pressure.
- **If the condition becomes true again** before the Source is Stabilized, Anchored or Contained, a fresh Window opens at Pressure 0.

### Closing

When Pressure exceeds the Stability Threshold, check the current state:

- **The Incursion is Stabilized:** it does not reconstruct; reality now has enough truthful Meaning to prevent that false conclusion.
- **The Source is Contained** (see :ref[Containment]{#rule.containment section="Containment"}): it does not reconstruct.
- **Reconstruction Condition is true and Stabilization is incomplete:** the Incursion reconstructs at full HP unless the encounter says otherwise. The Ward returns at full HP around the current Vessel, Mnemonic Weight resumes, Pressure resets to 0, and all Restored Identity remains permanently true.

### What the Window Is For

Inspecting or manipulating the exposed Source; moving it while Mnemonic Weight is suppressed; testing Resonance hypotheses; Recovering or Restoring Identity; attaching containment or routing equipment; preparing a receiving vessel or Anchor; deliberately :ref[Transferring]{#rule.transfer-rupture-and-scars section="Source Transfer"} Weight; damaging the Vessel, at the risk of :ref[Rupture]{#rule.transfer-rupture-and-scars section="Rupture"}. Every action costs Pressure except one whose sole effect is ordinary movement, so carrying the exposed Source away by Striding is free while picking it up is not. Once the condition is broken, the same work continues without Pressure.

If a Rupture happens during the Window, resolve Pulse and Spill first; the action that caused it then adds Pressure normally, and the Incursion can reconstruct from its new Vessel if the threshold is exceeded and the new Reconstruction Condition is true.

### Alternative Openings

Major encounters may create other moments when contradictory truth can take hold while the Incursion is still manifested (full Coherence, a partitioned Chorus, a Composite shedding a Form, an interrupted Wound cycle, a protected NPC confronting the reconstruction, a ritual or technical circuit breached). Each such encounter defines its own opening. The shared rule: **the party must create a moment when the false reconstruction cannot prevent contradictory truth from taking hold.**

### Example

In :ref[Bad Maps]{#encounter.bad-maps}, the baby is Dispersed with the toy still within 30 feet of Gressa. The Window opens at Pressure 0 against the toy's Class II Stability Threshold (16 − 2 × 2). A two-action *heal* cast by an ally adds 2d2 after it resolves, and any reaction taken by anyone in the scene adds 1d2. A fighter Strides to the toy: no Pressure. She picks it up (an Interact): 1d2. She then Strides away with it: no Pressure. The moment she is more than 30 feet from Gressa, the Reconstruction Condition is false: Pressure stops, the toy is dormant, and the Party can work on Evin's Identity without adding Pressure. If anyone brings the toy back within 30 feet of Gressa, a fresh Window opens at Pressure 0.
