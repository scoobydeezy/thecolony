---
id: rule.sources
slug: sources
name: Sources
version: 1
status: draft
summary: >-
  What carries Weight and when it activates (Resonance), how much pressure it carries (Class), and what happens
  when the Party touches, attacks or moves it while its Incursion is manifested.
previousSlugs: [sources-and-active-sources, sources-and-resonance, class, active-sources]
provenance:
  - { doc: The Veiled, heading: Sources and Resonance }
  - { doc: The Veiled, heading: The Mnemonic Cycle > Weight }
  - { doc: The Veiled, heading: The Mnemonic Cycle > Recognition }
  - { doc: The Veiled, heading: Minimal Worked Example — Bad Maps > Mnemonic Physics }
  - { doc: Encounters, heading: 1. Bad Maps — Evin Peakwalker Baby Reconstruction > General Flow }
  - { doc: The Veiled, heading: Class > EGRESS Classification }
  - { doc: The Veiled, heading: Class > Class I–V }
  - { doc: The Veiled, heading: Class > Source Level and Source DC }
  - { doc: The Veiled, heading: Class > Class Is Conserved Through Topology Changes }
  - { doc: The Veiled, heading: Class > Class and Pathfinder Level Are Separate }
  - { doc: The Veiled, heading: "Anchoring and Resolution > A Valid Anchor Requires Connection, Capacity, and Consent > Capacity" }
  - { doc: The Veiled, heading: Active Sources }
  - { doc: The Veiled, heading: Active Sources > Mnemonic Weight }
  - { doc: The Veiled, heading: Active Sources > Mnemonic Ward }
  - { doc: The Veiled, heading: Active Sources > Mnemonic Ward > Location-Source Boundaries and Ward Foci }
  - { doc: The Veiled, heading: Active Sources > Mnemonic Backlash }
  - { doc: The Veiled, heading: Active Sources > Mnemonic Backlash > Mnemonic Backlash Reflection }
  - { doc: The Veiled, heading: Active Sources > Breaching a Source }
  - { doc: The Veiled, heading: Minimal Worked Example — Bad Maps > During Combat }
design: >-
  Merged 2026-12-01 from Sources and Resonance, Class and Active Sources (the old ids were retired and every reference rewritten to this entry, with section="…" naming the heading; the old URLs redirect here).
  Rules text is unchanged except the retained/supplied Weight paragraph, which now says directed attention and
  ritual shape, concentrate or add Resonance to existing Weight and cannot invent it (Cult manifestations require
  genuine underlying Weight).


  Sources and Resonance: "Vessel" is used throughout The Veiled but never defined in one sentence; the definition
  is assembled from "Sources Carry Weight" (the Source is "the current vessel or locus carrying unresolved
  mnemonic Weight"). The Mnemonic Cycle > Recognition makes a raw Scar the one Source with no Trigger or
  Reconstruction Condition; that exception is stated here and detailed under Transfer, Rupture and Scars.


  Class: The Veiled's Class table names the threshold "Stability Threshold" while its Stabilization Window section
  and the Bad Maps worked example call it "Reconstruction Threshold"; ruled Stability Threshold (user,
  2026-11-17). The Class table writes Ward HP as "10 + (Level * 10)" etc.; that is the same value as the formula
  10 × (Source Level + C) used here and in veiled.mjs.


  Active Sources: The Veiled says Backlash applies "the first time each turn" a creature touches the Source; the
  Bad Maps worked example says "at most once per creature per turn". Read as the same rule: once per creature per
  turn (each creature's first contact in any turn). The source does not say whether a Reposition by hand counts
  as direct contact; it lists ropes and poles as ways to Reposition "without direct contact", so a hands-on
  Reposition is treated as direct contact.


  Ruling (user, 2026-12-01): Mnemonic Backlash affects living things. A living Source, or a living creature a Ward
  surrounds (the webbed captives in The Tangled Web), takes Backlash when contact triggers it, on its own basic Will
  save. Read as: the same rolled damage and Source DC as the creature that made contact; Reflection stays with the
  contacting creature, and on its critical success the living creature is the endpoint (one save, not two).
---

A **Source** carries unresolved mnemonic Weight. **Resonance** decides whether, and under what condition, it produces an Incursion. **Class** sets how much pressure it carries. While its Incursion is manifested, the Source is **active**: Warded, dangerous to touch and literally heavy.

[Veiled Encounters](/docs/veiled/primer/) teaches how these pieces unfold in play; this entry is the procedure.

## Sources and Resonance

**Weight.** Memory has weight. Mnemonic Weight can reside in people, objects, places, records, institutions, engrams or relationships. Most Weight is dormant: it exists without producing an Incursion because nothing is recognizing it strongly enough.

**Source.** A Source is the current vessel or locus carrying unresolved mnemonic Weight relevant to an encounter. A Source may be an object; a creature or living person; a room, building, grave or district; a record, ledger or engram; a civic or institutional system; or several linked vessels acting as one distributed Source. The Source does not contain a ghost. It carries Weight.

**Vessel.** The Vessel is the physical thing (object, body, place or system) that is currently the Source. *Source* is a mechanical role, not a category of thing: the same Vessel can be an ordinary possession, then a Source, then a contained Source, and later an Anchor. The Weight's Source Level, Class, current Reconstruction Pressure and Restored Identity belong to the Weight, not to the Vessel (see :ref[Source Transfer]{#rule.transfer-rupture-and-scars section="Source Transfer"}).

**Where Weight comes from.** Most Sources *retain* Weight from lives, events or relationships that came before the Vessel's current role (a toy retains the Weight of a relationship). Generations of directed attention, ritual, hope, fear or representation can also shape, concentrate or add Resonance to the Weight a Vessel carries, and the experience of the people who attended to it is itself real memory. Neither ritual nor attention invents Weight from nothing: every Incursion, including those the Cult cultivates, requires genuine underlying mnemonic Weight. Both kinds obey the same rules.

**Recognition and Resonance.** Weight destabilizes when something recognizes it. Mechanically this state is **Resonance**. Recognition does not require conscious recollection: a person can resonate with an object without knowing why it matters.

**Resonance fields.** Every Source that currently supports an Incursion defines three fields:

- **Resonance Type:** Relationship, Pattern, Choice or Form (see :ref[Reconstruction and Resonance]{#rule.reconstruction-and-resonance}).
- **Incursion Trigger:** the condition that causes the first manifestation.
- **Reconstruction Condition:** what must remain true, or become true again, for a Dispersed Incursion to reconstruct.

The Trigger and the Reconstruction Condition may be identical, but need not be: a first manifestation can require stronger Recognition than later reconstructions, which follow a pathway reality has already established. Write both as concrete, observable, manipulable game-state rules.

A raw **Scar** is the exception: it is a Source with no Incursion Trigger or Reconstruction Condition until a specific topology develops (see :ref[Scars]{#rule.transfer-rupture-and-scars section="Scars"}).

**Resonance Break.** An encounter may define a **Resonance Break** response: what the current, still-manifested Incursion does when the Recognition that formed it is removed (it may become more dangerous, fragment, panic, collapse inward or lose abilities).

### Procedure

1. **Before the first Incursion.** While the Incursion Trigger has not been satisfied, no reconstruction begins. Preventing the Trigger prevents the Incursion.
2. **When the Trigger is satisfied,** the Incursion manifests and the Source becomes active (see :ref[Active Sources]{#rule.sources section="Active Sources"}).
3. **Breaking the Reconstruction Condition while the Incursion is manifested:**
   - the current Incursion normally stays manifested: an active reconstruction persists until it is Dispersed, Stabilized or ended by encounter-specific rules (such as a Resonance Break response);
   - the Source stays active, Warded and mnemonically heavy while that Incursion persists;
   - any encounter-specific Resonance Break response occurs now;
   - after Dispersal, no Reconstruction Pressure begins unless the condition becomes true again (see :ref[The Stabilization Window]{#rule.dispersal-and-stabilization section="The Stabilization Window"}).
4. **Death does not break Resonance by itself.** Resonance does not depend on Hit Points. Check what the Reconstruction Condition actually says: a condition based on active fear may end when a creature is unconscious, but a condition based on *this person is the mother* stays true if the mother dies.
5. **Topology follows position and relationship.** Whenever a Source moves, changes Vessel or gains new neighbours, re-check its Trigger and Reconstruction Condition.

Breaking Resonance is containment logic, not remembering correctly. It prevents the next reconstruction; it does not Stabilize anything. A Source can support more than one Resonance profile over time: changing its Vessel, environment, relationships or institutional treatment can expose a different true connection and a different Incursion.

### Example

In :ref[Bad Maps]{#encounter.bad-maps}, the Source is a worn cloth toy carrying the retained Weight of :ref[Gressa Peakwalker]{#npc.gressa-peakwalker}'s relationship with her forgotten child. Its Resonance Type is Relationship. The Incursion Trigger is *Gressa physically holds the cloth toy*; the Reconstruction Condition is *Gressa remains within 30 feet of the current Source*.

Carrying the toy more than 30 feet from Gressa while the baby is manifested does not Disperse the baby. It triggers the baby's Resonance Break response (Tantrum) and means that, once the baby is Dispersed, no Reconstruction Pressure begins. If Gressa dies, the relationship *this is the mother* remains true, so killing her does not break Resonance.

## Class

**Class** is EGRESS's five-band operational measure of mnemonic pressure, later adopted by the Order of Theia as field terminology ("Class Two Echo. One unsecured Source."). Class measures **how much** mnemonic pressure is present. It does not describe the Veiled's Form, its Resonance, the moral importance of the forgotten life, or the manifestation's creature level.

Let **C** be the Source's Class, from 1 (Class I) to 5 (Class V).

**Source Level.** Every Source has a Source Level, normally equal to the level of the Incursion it creates unless the encounter explicitly assigns a different level.

**Source DC.** The Source DC is the PF2e level-based DC for the Source Level, plus Class:

> **Source DC = level-based DC for the Source Level + C**

Use the Source DC for generic mnemonic interactions that need a difficulty, including the basic Will save against Mnemonic Backlash, Athletics checks to Reposition an active object Source, and checks to force, redirect or otherwise manipulate mnemonic Weight when no more specific DC applies. The Ward's AC is the Source DC unless the encounter says otherwise.

### Derived Values

Record the Source's Class (C) and Source Level, find the Source DC, then derive the rest:

| Value | Formula | I | II | III | IV | V |
|---|---|---:|---:|---:|---:|---:|
| **Stability Threshold** | 16 − 2C | 14 | 12 | 10 | 8 | 6 |
| **Ward HP** | 10 × (Source Level + C) | 10 × (SL + 1) | 10 × (SL + 2) | 10 × (SL + 3) | 10 × (SL + 4) | 10 × (SL + 5) |
| **Ward AC** | Source DC | | | | | |
| **Mnemonic Backlash** | C d(2C + 2) mental, basic Will vs. Source DC | 1d4 | 2d6 | 3d8 | 4d10 | 5d12 |
| **Active Bulk minimum** | 10 × C Bulk | 10 | 20 | 30 | 40 | 50 |
| **Rupture radius** | 10 × C feet | 10 ft. | 20 ft. | 30 ft. | 40 ft. | 50 ft. |

Build the Incursion itself with ordinary PF2e encounter-building and creature statistics for its level. Class does not set its AC, attack bonus, Hit Points or other combat statistics. Where a Source has its own entry, the book computes these values from its Class and Source Level; never type them by hand.

- **Class and Pathfinder level are separate.** Level decides whether the fight is fair for this party. Class decides the magnitude and behaviour of the mnemonic pressure, and adds only a flat modifier to the Source DC.
- **Class is conserved through topology changes.** Moving Weight does not change its Class: a Class II burden stays Class II through Source → containment vessel → Spill → Scar → new Source. Class changes only when the amount of Weight changes, for example when two concentrations combine, a larger inheritance enters the Source, EGRESS partitions the Weight, or part of it is successfully Anchored.
- **Capacity** (of a containment vessel, receiver or Anchor) is rated on the same I–V scale (see :ref[Containment]{#rule.containment section="Containment"}). Capacity may be combined when an encounter explicitly permits distributed Anchoring; distributed Capacity is additive by default unless the encounter establishes a reason the Weight cannot be partitioned safely.

### Example

The cloth toy in :ref[Bad Maps]{#encounter.bad-maps} is a Class II Source. Its Stability Threshold is 16 − 2 × 2; its Ward has 10 × (Source Level + 2) HP and uses the Source DC as AC; its Backlash is 2d6 mental; while active it weighs at least 20 Bulk; and if it is destroyed it Ruptures in a 20-foot radius. Its Source DC is the level-based DC for its Source Level, plus 2.

## Active Sources

A Source is **active** while its Incursion is manifested, even if its Reconstruction Condition has since been broken. An active object Source has two universal properties:

- **Mnemonic Weight** makes it physically difficult to move.
- A **Mnemonic Ward** protects its Vessel and deals **Mnemonic Backlash** when touched.

**Mnemonic Weight.** While an object Source is active, its effective Bulk is the greater of its normal Bulk or **10 × C Bulk**. This weight is literal. It belongs to the active pressure, not the Ward, so it remains while the Source is Breached. For creature- and location-Sources, use the encounter's movement rules instead of literal Bulk.

**Mnemonic Ward.** Every active Source is protected by a Ward generated by the current reconstruction. The Ward has AC equal to the Source DC (unless the encounter says otherwise), **10 × (Source Level + C)** HP, no Hardness and no Broken Threshold. For a location-Source, the encounter defines which boundary or **Ward focus** bears the Ward; all foci of one location share one HP pool, one Breached state, one Source DC and one Backlash. Touching an ordinary interior surface that is not Ward-bearing does not cause Backlash.

**Creature, institutional and distributed Sources.** These rules apply directly to object Sources, and Ward foci to locations. Any other Vessel (a living person who became the Source through a Spill, an institutional system, several linked Vessels acting as one) must have its **Ward-bearing interfaces** stated in its Source entry or encounter before play: what bears the Ward, what counts as direct contact, and how the Source moves. Attacks on any Warded Source strike the Ward first, as below, and Backlash always reaches the living creatures inside it (see Living Creatures Share the Backlash). Do not improvise a defensive mechanic mid-combat.

**Mnemonic Backlash.** Class-derived mental damage, **C d(2C + 2)**, with a basic Will save against the Source DC. Backlash makes no attack roll.

**Breached.** A Source whose Ward has been reduced to 0 HP is Breached for the rest of that manifestation.

### Touching an Active Source

1. The first time in each turn that a creature directly touches a Source whose Ward has at least 1 HP, that creature attempts a basic Will save against the Source DC and takes the Source's Backlash damage (critical success none, success half, failure full, critical failure double).
2. Attacking the Ward without direct physical contact does not cause Backlash. A Breached or Dispersed Source causes none, because no Ward is present.
3. **Reflection.** On a critical success, the creature takes no damage and the Backlash reflects toward the opposite endpoint of the connection. Roll the Backlash damage once, when the chain begins, and reuse it.
   - If the opposite endpoint is a creature, it attempts the same basic Will save against the same DC. On a critical success it takes nothing and reflects the Backlash again; otherwise it takes the basic-save damage and the chain ends.
   - Unless the encounter defines another endpoint, direct Source-contact Backlash reflects toward the Source Vessel. A living (creature) Source uses the creature-endpoint rule above. If the Vessel is a **non-creature** Source, the reflection travels inward: the full rolled damage is dealt directly to the Vessel, bypassing the Ward. If that destroys the Vessel or leaves it unable to carry the Weight, resolve :ref[Rupture]{#rule.transfer-rupture-and-scars section="Rupture"}.
   - Reflection applies only to actual Mnemonic Backlash, or an effect the encounter explicitly defines as using the Backlash circuit.
   - The Book of Names is an exception: a reflection chain that reaches it ends without damage or Rupture (see :ref[Keeper-Bound Handling]{#source.book-of-names section="Keeper-Bound Handling"}).
4. **Living creatures share the Backlash.** Mnemonic Backlash affects living things. When contact triggers Backlash from a Ward that surrounds a living creature (a living Source, or a creature the Ward encloses or binds), that creature also attempts the basic Will save against the Source DC and takes the same rolled damage on its own degree of success: none on a critical success, half on a success, full on a failure, double on a critical failure. Reflection applies only to the creature that made contact; if that creature critically succeeds, the living creature is the reflection's endpoint instead and saves once, not twice.

### Attacking and Breaching the Source

1. Damage aimed at a Warded Source is applied to the Ward, not the Vessel. Damage beyond the Ward's remaining HP does not carry through to the Vessel.
2. When Ward HP reaches 0, the Ward collapses and the Source is **Breached**. While Breached:
   - the Vessel can be damaged or manipulated normally, subject to Mnemonic Weight;
   - direct contact no longer causes Backlash;
   - Mnemonic Weight remains;
   - Resonance and the current Incursion are otherwise unchanged.
3. A Breach allows damaging the Vessel, attempting a forced :ref[Transfer]{#rule.transfer-rupture-and-scars section="Source Transfer"}, attaching containment or routing equipment, and handling the Vessel without Backlash, all while the Incursion is still active. A Breach does **not** open a Stabilization Window and does not remove Mnemonic Weight.

### Moving an Active Object Source

1. To move it directly, use the PF2e **Reposition** action: an Athletics check against the Source DC, with Reposition's normal degrees of success and displacement. Doing it by hand is direct contact.
2. Indirect movement is valid if the method can actually move the Source's effective Bulk: a strong cart or platform; ropes, hooks or poles (Reposition without direct contact); machinery already supporting it; or a spell or effect able to move that Bulk.
3. However it is moved, the Source's position genuinely changes. Topology follows position: re-check its Resonance.

### When the Incursion Disperses

The Ward is absent, Backlash stops, and Mnemonic Weight is suppressed: the Vessel uses its ordinary Bulk while it remains safely exposed. If the Incursion reconstructs, a fresh Ward forms at full HP around the current Vessel and Mnemonic Weight returns at once. Transfer never refreshes a collapsed Ward. Dispersal is the safer way to expose the Source (see :ref[Dispersal]{#rule.dispersal-and-stabilization section="Dispersal"}).

### Example

In :ref[Bad Maps]{#encounter.bad-maps}, the Class II cloth toy is active while the baby is manifested. Grabbing it means a basic Will save against the Source DC for 2d6 mental Backlash, once per creature per turn while the Ward stands. Attacks on the toy strike the Ward (10 × (Source Level + 2) HP, AC equal to the Source DC). If the Ward collapses the toy is Breached: it can be handled without Backlash and the toy itself can be damaged, but it still weighs 20 Bulk and the baby is still fully manifested. A character who critically succeeds against the toy's Backlash throws it back into the toy, which can destroy it and cause a Rupture.

## Distinctions at the Table

These are easy to blur in play, and players may test several of them in the same turn:

- A Source can carry dormant Weight without manifesting anything.
- Breaking Resonance does not Disperse an active Incursion; it prevents the next reconstruction.
- Breaching a Ward removes Backlash but not Mnemonic Weight, and does not open a Stabilization Window.
- Dispersal removes the Ward, Backlash and abnormal Bulk while the Source stays safely exposed.
- A Source's Class and Source Level are not interchangeable with creature level.
