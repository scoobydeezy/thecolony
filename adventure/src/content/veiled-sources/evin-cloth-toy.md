---
id: source.evin-cloth-toy
slug: evin-cloth-toy
name: Evin's Cloth Toy
summary: >-
  The unresolved Weight first encountered in a worn cloth toy; its vessel can change without resetting its statistics or
  progress.
status: draft
class: 2
sourceLevel: 15
provenance:
  - doc: Creatures
    heading: Cloth Toy — Source 15
  - doc: Creatures
    heading: Gressa Peakwalker — Living Source 15
  - doc: The Veiled
    heading: Minimal Worked Example — Bad Maps
design: >-
  One Source record follows this Weight through the Bad Maps transfer, rather than keeping a second copy of its
  statistics on Gressa. The id is permanent even when the vessel changes. Source Level 15 is explicit in Creatures, not
  a new balance choice. A Life's alternate trigger is retained as a dependency; the fragment Sources and Caretaker
  mechanics now have their own reference entries. Open: ordinary cloth-vessel durability, dead-Gressa transfer behavior,
  and the interaction of a Scar transfer with an already active Baby. Do not infer new concrete mechanics from the
  existing prose.
---

## Resonance

**Resonance:** Relationship. 

**Incursion Trigger:** Gressa physically holds the toy.

**Reconstruction Condition:** after the first manifestation, Gressa is within 30 feet of the current Source vessel. Her unconsciousness or death does not, by itself, break that relationship.

## Rupture

Use :ref[Rupture]{#rule.transfer-rupture-and-scars section="Rupture"} when the toy Ruptures. If Gressa is within the Spill radius, her relationship is the strongest compatible Recognition. The full Weight transfers to her and the toy ceases to be a Source. If there is no compatible recipient, the Weight becomes a :ref[Scar]{#rule.transfer-rupture-and-scars section="Scars"}.

With living Gressa as vessel, the Baby profile's Reconstruction Condition becomes internal and self-sustaining: moving her away from the destroyed toy cannot break it. Her death as a living Source causes another Rupture.

**Gressa's Ward.** Her body bears the Source's Ward, once one exists (see below). Attacks aimed at her strike the Ward first, as for any Warded Source. Touching her is direct contact: the creature touching her takes Backlash, and Gressa shares it, attempting the same basic Will save against the same rolled damage (see :ref[Active Sources]{#rule.sources section="Active Sources"}). Grabbing or carrying her can therefore hurt her, and Backlash that kills her causes another Rupture. She moves as a creature; Mnemonic Weight's literal Bulk does not apply to her.

Transfer preserves Class, Source Level, current Pressure, restored Identity and the active Incursion. It does not refresh a collapsed Ward or create one during a Window. The Order's object-rated field vessel cannot contain living Gressa; EGRESS can suppress the known Baby signature using a powered, tuned field lattice.

## Later Profiles

At :ref[A Life]{#encounter.a-life}, placing the intact toy within **30 feet** of the :ref[Carved Hobby Horse]{#source.evin-hobby-horse} following inspection triggers **Infant Evin**, a different reconstruction; it manifests first. Its Reconstruction Condition is at least one other unresolved Evin fragment Source within 30 feet. Use that encounter's Infant profile, not the Giant Baby block.

For the Infant manifestation only, a Dispersal's Stabilization Window uses a Reconstruction Threshold of **4** (see :ref[Infant Evin]{#creature.evin-infant}). That exception does not change the toy's Class II statistics: its normal Threshold 12 still applies everywhere else, including when it leads the network supporting :ref[Keeper Evin]{#creature.evin-keeper}.

At :ref[Containment]{#encounter.containment}, scheduled medication given to Gressa before her assigned orderly administers it first triggers a **Caretaker / Pattern** reconstruction. Its condition is continued care substantially reproducing Evin's recurring caretaker Patterns. The existing Relationship suppression does not suppress this new Pattern profile. These routes develop the missing truth; recognizing mother and child alone cannot Restore the whole life during Bad Maps.

### Routed into EGRESS Containment

At :ref[Containment]{#encounter.containment}, EGRESS can route this Weight out of Gressa into a compatible Class II **receiving object**. That object becomes the new vessel for the same Weight, not another Source. EGRESS then holds it in a small windowed compartment in Cell 11 of Occlusion Containment, like the other registered Sources, inside an engineered care-loop scaffold. After routing, the Caretaker's Reconstruction Condition is that the scaffold remains powered and active. Transfer preserves the Source’s statistics and current state.

While the facility functions, the cell's boundary prevents the Incursion from crossing, being forced across, or targeting beyond the cell. Failure of that boundary leaves ordinary Veiled rules in force; it neither destroys nor resolves Weight. Pattern Restoration before routing permits a Stabilized, Unanchored state. Classification alone leaves an unresolved Nurse and Bed continuing their routine.

Use :ref[Tuned Suppression]{#rule.containment section="Tuned Suppression"} and :ref[Controlled Routing]{#rule.containment section="Controlled Routing"}; the reconstruction profiles are :ref[Infant]{#creature.evin-infant} and :ref[Caretaker]{#creature.evin-caretaker} with :ref[the Bed]{#creature.caretaker-bed}.
