---
id: rule.transfer-rupture-and-scars
slug: transfer-rupture-and-scars
name: Transfer, Rupture, and Scars
version: 1
status: draft
summary: >-
  Weight can change its Vessel deliberately (Transfer) or uncontrolled (Rupture and Spill); either way it keeps its
  Source Level, Class, Pressure and Restored Identity, and with no compatible recipient it becomes a Scar.
previousSlugs: [source-transfer, source-destruction]
provenance:
  - { doc: The Veiled, heading: Source Transfer }
  - { doc: The Veiled, heading: Source Transfer > Deliberate Transfer }
  - { doc: The Veiled, heading: Source Transfer > Transfer Changes the Encounter }
  - { doc: The Veiled, heading: Sources and Resonance > Sources Carry Weight }
  - { doc: The Veiled, heading: Source Destruction and Mnemonic Spill > Mnemonic Rupture > State Preserved Through Transfer }
  - { doc: The Veiled, heading: Class > Source Level and Source DC }
  - { doc: The Veiled, heading: Source Destruction and Mnemonic Spill }
  - { doc: The Veiled, heading: Source Destruction and Mnemonic Spill > Mnemonic Rupture }
  - { doc: The Veiled, heading: Source Destruction and Mnemonic Spill > Mnemonic Rupture > Rupture Pulse }
  - { doc: The Veiled, heading: Source Destruction and Mnemonic Spill > Mnemonic Rupture > Uncontrolled Spill }
  - { doc: The Veiled, heading: Source Destruction and Mnemonic Spill > Scars }
  - { doc: The Veiled, heading: Source Destruction and Mnemonic Spill > Scars > The Three Regions of a Scar }
  - { doc: The Veiled, heading: Source Destruction and Mnemonic Spill > Scars > How Other Incursions Interact with a Scar }
  - { doc: The Veiled, heading: Source Destruction and Mnemonic Spill > Scars > Keyed Recognition — Turning Repulsion into Attraction }
  - { doc: The Veiled, heading: Source Destruction and Mnemonic Spill > Scars > Uncontrolled Recognition and Incorporation }
  - { doc: The Veiled, heading: Numerical Tuning Still To Finalize }
  - { doc: The Veiled, heading: Source Destruction and Mnemonic Spill > Why Source Destruction Should Feel Bad }
  - { doc: The Veiled, heading: Minimal Worked Example — Bad Maps > If the Toy Is Destroyed }
design: >-
  Merged 2026-12-01 from Source Transfer and Source Destruction (the old ids were retired and every reference rewritten to this entry, with section="…" naming the heading; the old URLs redirect here). "Source Destruction" is retired as a title because the setting denies that a Source's
  Weight can be destroyed; the section is Rupture. Rules text unchanged.


  Source Transfer: The Veiled says when to call for a transfer check but names neither a DC nor a skill. The DC
  used is the Source DC, per Source Level and Source DC ("checks to force, redirect, or otherwise manipulate
  mnemonic weight when no more specific DC applies"); the skill follows the method, as the source warns against
  defaulting to Occultism.


  Rupture: The Veiled says the Spill seeks Recognition "within the Spill radius" but never defines a Spill
  radius; the Bad Maps example uses "inside the Rupture area", so the Spill radius is the Rupture radius. The
  Pulse save is written as "a Will save" with half damage on a success (basic-save degrees plus stupefied); the
  Bad Maps example abbreviates it as damage "on a failure". The full degrees from Rupture Pulse are used. A raw
  Scar has no Reconstruction Condition (The Mnemonic Cycle > Recognition), so a Scar formed during a Window
  cannot reconstruct the Incursion from that Pressure; this follows from the two passages together rather than
  being stated. Left open: what happens to an already-manifested Incursion when its Weight Spills into the
  environment and becomes a Scar (changing Source vessel does not Disperse an active Incursion, but a Scar has no
  Reconstruction Condition).
---

Weight can change its Vessel in two ways. **Transfer** moves it deliberately. **Rupture** happens when its Vessel is destroyed: the Weight Spills, uncontrolled, into whatever recognizes it most strongly, or into the place itself as a **Scar**.

Either way, nothing is destroyed and nothing is resolved. Moving unresolved Weight only changes the topology through which reality can reconstruct it.

## Source Transfer

**Source Transfer** is moving mnemonic Weight from its current Vessel into another destination. The destination becomes the new Source Vessel. Transfer is **not** Resolution.

### Deliberate Transfer

1. **Opening.** The Source must be safely exposed: during a :ref[Stabilization Window]{#rule.dispersal-and-stabilization section="The Stabilization Window"} or another period when the Source is exposed, or by a forced Transfer while the Source is Breached (see :ref[Active Sources]{#rule.sources section="Active Sources"}).
2. **Destination.** Name the receiving destination: a prepared containment vessel, another resonant object, a related place, a compatible engram, a person, or another Source able to accept the load.
3. **Check, only if needed.** If compatibility and Capacity are already established, the Transfer should usually work; do not hide basic physics behind an unnecessary check. Call for a check against the Source DC, with a skill that fits the method, only when the party is:
   - uncertain whether the destination is compatible;
   - forcing an unnatural transfer;
   - exceeding safe Capacity;
   - using damaged equipment;
   - transferring while the Source is only briefly Breached;
   - performing a technically complex routing operation.
4. **Pressure.** In a Window, each action spent on the Transfer adds Reconstruction Pressure normally.

### After Any Transfer

Deliberate or uncontrolled:

1. Unless Weight is deliberately split or transformed, the new Source keeps the Weight's **Source Level, Class, current Reconstruction Pressure, Restored Identity**, and stabilized or unstabilized state.
2. An active Incursion stays manifested; changing Vessel never Disperses it.
3. The Ward is not refreshed. A collapsed Ward stays collapsed; a Source transferred during a Window stays without a Ward. A fresh Ward forms only if the Incursion reconstructs.
4. **Re-evaluate Resonance immediately.** The new destination may break the existing Resonance, create a different Reconstruction Condition, change the Incursion's target priorities or Form, split one circuit into several, or combine separate fragments.

Changing the Source can change what reality thinks it is reconstructing; a Transfer is not like moving a phylactery. Transfer into a person is physically possible without Consent; that does not make it legitimate. A living Source keeps their agency. Capacity is rated against Class (see :ref[Containment]{#rule.containment section="Containment"}); EGRESS's classified technique is :ref[Controlled Routing]{#rule.containment section="Controlled Routing"}.

## Rupture

Destroying a Source does not destroy its mnemonic Weight. It destroys the Vessel currently carrying it.

When a Source Vessel is destroyed, killed, or made incapable of carrying unresolved Weight, the Source **Ruptures**. Rupture resolves in two stages: the **Pulse**, which hurts, and the **Spill**, which is the real danger. **Uncontrolled Spill follows Recognition, not safety or Consent.**

### Procedure

1. **Rupture.** The Vessel is destroyed, killed or made unable to carry the Weight (by damage while Breached or during a Window, by reflected Backlash, or otherwise).
2. **Pulse.** Every creature within **10 × C feet** (see :ref[Class]{#rule.sources section="Class"}), other than the associated Incursion, attempts a Will save against the Source DC. Damage is the Source's Mnemonic Backlash damage, C d(2C + 2) mental.
   - **Critical Success:** no damage or condition.
   - **Success:** half damage.
   - **Failure:** full damage and stupefied ⌈C ÷ 2⌉ until the end of the creature's next turn.
   - **Critical Failure:** double damage and stupefied C until the end of the creature's next turn.
3. **Spill.** Immediately after the Pulse, the full Weight seeks the **strongest compatible Recognition** within the same radius:
   - compatibility beats proximity; Recognition beats Capacity; Recognition beats Consent;
   - Weight is **not** divided by default; if several candidates seem comparable, choose the most specific or strongest actual Recognition in the fiction. Only an encounter that defines special topology partitions Weight.
4. **Recipient found:** the full Weight transfers to it, and it becomes the new Source Vessel (a living or dead creature can be the recipient). Apply the after-any-transfer rules of :ref[Source Transfer]{#rule.transfer-rupture-and-scars section="Source Transfer"}: Source Level, Class, Pressure, Restored Identity and any active Incursion carry over; the Ward is not refreshed.
5. **No recipient:** the local environment carries the Weight and becomes a **Scar** with the same Source Level and Class.
6. **During a Window:** resolve Pulse and Spill first. The action, reaction or free action that caused the Rupture then adds Reconstruction Pressure normally, and the Incursion can reconstruct from its new Vessel if Pressure exceeds the Stability Threshold and the new Reconstruction Condition is true.

### Why It Should Feel Bad

Rupture takes Weight from a known topology into a less controlled one: it can contaminate a living person, turn an object problem into a place problem, destroy provenance needed to recover Identity, create a Scar, move the Source without ending the active Incursion, or make the Reconstruction Condition harder to break. *Do not destroy the Vessel unless you know where the Weight is going.*

### Example

In :ref[Bad Maps]{#encounter.bad-maps}, destroying the Class II cloth toy causes a 20-foot Pulse: everyone in it but the baby attempts a Will save against the Source DC: no damage on a critical success, half of 2d6 mental on a success, full damage and stupefied 1 on a failure, double damage and stupefied 2 on a critical failure. If :ref[Gressa Peakwalker]{#npc.gressa-peakwalker}, alive or dead, is in the area, her relationship as the forgotten child's mother dominates the topology and the Weight Spills into her; she becomes the Class II Source. Because the Weight and its strongest Recognition now share one living Vessel, separating her from the broken toy can no longer break the circuit. If no compatible destination is in the area, the street becomes a Class II Scar.

## Scars

A **Scar** is an environmental Source formed when no compatible recipient accepts the Spill. The location carries the Weight but supplies no answer to what the Weight belongs to: *it knows where the Weight is, not what it is.* A Scar is not a Veiled Incursion or a Wound. It has no body, imperative, Identity path or standard Dispersal condition, and no Incursion Trigger or Reconstruction Condition until a specific topology develops. Do not give a Scar its own HP track or creature statistics.

### The Three Regions

A developed Scar has three nested regions. The model and the incorporation outcome are universal; region sizes, Boundary effects, keying costs and other numbers are site-specific, and each Scar's encounter defines them.

| Region | Effect |
|---|---|
| **Influence** | Unstable coherence; traversable, not automatically damaging. |
| **Boundary** | Repulsive interference against coherent reconstructions. |
| **Horizon** | Incorporation. |

### Other Incursions and the Boundary

- **Default interaction is repulsion.** An unkeyed Boundary interferes with an Incursion's coherent Form, so Incursions tend to resist approaching it. If Boundary interference Disperses an Incursion, normal Source rules still apply: its own Source stays where its Vessel is, its Reconstruction Condition and Window still govern whether it returns, and the Dispersal does **not** transfer its Source into the Scar.
- **Keyed Recognition.** Supplying a genuine compatible Recognition at the Boundary can locally reverse repulsion and draw a particular Incursion toward a controlled interface. It does not move that Incursion's Source or grant control of its Weight. There is no universal one-action "reverse Scar" ability.

### Incorporation at the Horizon

A living creature that fully crosses the Horizon is incorporated: its presence and experience become part of the unresolved Weight. Once crossing is complete there is no default save, Escape action or routine reach-in-and-pull-them-out procedure; any recovery needs a separately established method and is never guaranteed. **The Horizon must be legible, with rescue or prevention possible, before forced movement can carry anyone across.**

- An **Incursion's manifested body alone** reaching the Horizon is treated as Dispersed, unless the encounter establishes a real transfer of its Source; do not duplicate its Weight.
- A **Source Vessel** crossing the Horizon is a combination of Source topology, not a way to discard the Source: track the contributing Weight and Restored Identity, and reassess the resulting Class explicitly.

### Persistence

A Scar has no expiry. Over time it may recognize nearby people, places, routines and objects, accumulate false Context and mature into a Wound. A Scar ceases to be a Scar only if its Weight is genuinely transferred, truthfully Stabilized and Anchored, or transformed into another defined topology; silencing or dispersing a nearby manifestation does not do it.
