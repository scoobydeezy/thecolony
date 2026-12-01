---
id: rule.containment
slug: containment
name: Containment
version: 1
status: draft
summary: >-
  The Order isolates unresolved Weight; EGRESS also routes it into prepared destinations and suppresses known
  signatures. Each saves lives without the whole truth, and none is Stabilization, Anchoring or Resolution.
previousSlugs: [containment-routing-and-suppression, controlled-routing, tuned-suppression]
appliesTo:
  - encounter.containment
provenance:
  - { doc: The Veiled, heading: Containment }
  - { doc: The Veiled, heading: Containment > Suppression }
  - { doc: The Veiled, heading: Containment > Capacity }
  - { doc: The Veiled, heading: Containment > Routed Containment }
  - { doc: The Veiled, heading: Containment > Containment Does Not Require Complete Truth }
  - { doc: The Veiled, heading: Containment > People as Sources or Containers }
  - { doc: The Veiled, heading: Player-Facing Rules Vocabulary }
  - { doc: The Veiled, heading: Minimal Worked Example — Bad Maps > The Order's Arrival }
  - { doc: The Veiled, heading: "Anchoring and Resolution > A Valid Anchor Requires Connection, Capacity, and Consent > Capacity" }
  - { doc: The Veiled, heading: Numerical Tuning Still To Finalize }
  - { doc: Creatures, heading: EGRESS Controlled Routing }
  - { doc: Creatures, heading: EGRESS Tuned Suppression Lattice }
design: >-
  Merged 2026-12-01 from Containment, Controlled Routing and Tuned Suppression (the old ids were retired and every reference rewritten to this entry, with section="…" naming the heading; the old URLs redirect here); rules text unchanged, with a comparison table added.


  The Veiled says a system "must possess enough Capacity to survive or carry the Weight" and rates Capacity on the
  I–V scale, but never states the comparison; read as Capacity at least equal to the Source's Class (supported by
  Anchoring and Resolution's Capacity question), presented as a default because device rules and overload
  thresholds remain open (Numerical Tuning Still To Finalize). The source gives no universal action, check or DC
  for containing a Source; the procedure below is the Order's sequence from the Bad Maps worked example, and any
  check uses the Source Transfer rule. The Order's object-rated equipment cannot hold a living Source (worked
  example), stated as an Order limit rather than a universal rule.
---

Containment controls unresolved mnemonic Weight so that it cannot form dangerous Resonance or freely propagate. It is a genuine emergency and logistical success, and it works before the forgotten person is understood. It is **not** Stabilization and **not** Anchoring: no method makes unresolved Weight disappear, and a Contained Source is still unresolved.

| Method | What it accomplishes | What it cannot accomplish |
|---|---|---|
| **Isolation** (:ref[Order of Theia]{#faction.order-of-theia}) | Severs Resonance across a suitable containment boundary. | Does not Restore Identity or eliminate Weight. |
| **Controlled Routing** (:ref[EGRESS]{#faction.egress-institute}) | Deliberately transfers classified Weight into a prepared destination, without a Rupture. | Does not make the destination a truthful Anchor. |
| **Tuned Suppression** (EGRESS) | Prevents a known Incursion signature from reconstructing while the lattice is powered. | Does not suppress every possible reconstruction from the Source. |

**Contained, Stabilized and Anchored are different outcomes.** A Contained Source can be safe and unresolved; a Stabilized reconstruction can leave unanchored Weight (see :ref[Anchoring and Resolution]{#rule.anchoring-and-resolution}). Neither is automatically a failed encounter. The blind spot is mistaking stable confinement for Resolution.

## Containment

**Capacity.** Containment devices, cells, receivers and routing systems have a Capacity rated on the I–V Class scale. A system must have enough Capacity to survive or carry the Weight placed in or routed through it; by default, that means Capacity at least equal to the Source's Class. Exact device rules and overload thresholds are still open. Capacity provides no Connection, Consent or truth.

**Suppression.** A suppression system prevents a **known** reconstruction signature from reforming while it remains powered and correctly tuned. It removes no Weight and restores no Identity, may need measured Class, Reconstruction or Resonance information, and can fail if the Source develops a new Resonance profile or the topology changes. It is not a universal off switch. EGRESS's calibrated device is :ref[Tuned Suppression]{#rule.containment section="Tuned Suppression"}.

**Methods differ by institution.** The Order of Theia primarily **isolates or suppresses Resonance** around known Sources. The EGRESS Institute can also **measure, classify and route** Weight into engineered containment topologies.

### Isolating an Object Source (the Order's Field Method)

1. Expose the Source: Disperse the Incursion and use the :ref[Stabilization Window]{#rule.dispersal-and-stabilization section="The Stabilization Window"}, or Breach the Ward (see :ref[Active Sources]{#rule.sources section="Active Sources"}).
2. Place the Source inside a containment vessel with sufficient Capacity (by default, Capacity at least the Source's Class).
3. The Order's containment severs Resonance across the vessel's boundary, so the Reconstruction Condition cannot be satisfied across it. Each action spent adds Reconstruction Pressure normally; successful Containment takes effect before the threshold check, so the Incursion does not reconstruct.
4. The Source is now **Contained, unresolved**. Its Class, Source Level and Restored Identity are unchanged.

**Containing during a manifestation.** Containment can be attached while the Source is Breached. Severing Resonance does not Disperse the current Incursion (see :ref[Sources and Resonance]{#rule.sources section="Sources and Resonance"}); it prevents the next reconstruction.

**Routed cells.** Routing into a containment vessel or engineered cell is a :ref[Source Transfer]{#rule.transfer-rupture-and-scars section="Source Transfer"} (see :ref[Controlled Routing]{#rule.containment section="Controlled Routing"}). A routed cell may hold an active Incursion in a stable loop (Weight → engineered Resonance → Incursion → containment boundary → repeat): the Incursion cannot escape, but the Weight is not at Rest.

### Example

In :ref[Bad Maps]{#encounter.bad-maps}, if the cloth toy is still the Source when the Order arrives, they help Disperse the baby, use the Window, place the toy inside a containment vessel with sufficient Capacity, and sever Resonance across the boundary. The contained toy can then go to the :ref[Hall of Remembrance]{#location.hall-of-remembrance}. If the toy has Ruptured into Gressa, the Order can quarantine the area, protect her and keep Dispersing the Incursion, but its portable, object-rated containment cannot hold a living Source; that needs EGRESS infrastructure.

### Limits

- EGRESS may call a containment destination an Anchor. Unless it has truthful Connection and meets the other requirements of Anchoring, it remains Contained and unanchored.
- A living Source keeps their agency. Physics may permit routing Weight out of a person without Consent; the campaign need not treat that as legitimate.
- A Scar's Boundary can be part of an engineered containment system but is not itself a safe vessel (see :ref[Scars]{#rule.transfer-rupture-and-scars section="Scars"}).

## Controlled Routing

**Controlled routing** is EGRESS's technique for deliberately transferring unresolved Weight without causing Mnemonic Rupture, but only after the phenomenon is sufficiently classified. It is a :ref[Source Transfer]{#rule.transfer-rupture-and-scars section="Source Transfer"} technique, not Resolution. EGRESS cares intensely about the Source's Class and Resonance Type before attempting it.

1. **Classify.** Before routing can begin, EGRESS must have:
   - a measured **Source Class**;
   - an identified **Resonance profile** for the Incursion being routed;
   - a prepared destination with **Capacity at least equal to Class**;
   - an engineered topology compatible with that Resonance.
2. **Route.** The required apparatus, number of actions, checks and hazards belong to the encounter using the technique; establish them before the transfer begins. Any check follows :ref[Source Transfer]{#rule.transfer-rupture-and-scars section="Source Transfer"}.
3. **Complete.** On successful completion, the Weight transfers without a Rupture Pulse. Unless deliberately transformed, it preserves **Source Level, Class, restored Identity, and current stabilization state**.

A successful transfer does not supply missing Identity or Consent. A routed destination is Contained, not Anchored, unless it meets the requirements of :ref[Anchoring and Resolution]{#rule.anchoring-and-resolution}. Holding a known signature in place without moving the Weight is Tuned Suppression, not routing.

## Tuned Suppression

A **tuned suppression lattice** is an EGRESS device calibrated to a **known Incursion signature**: EGRESS's implementation of the suppression described under Containment. It suppresses reconstruction; it does not Stabilize, Anchor, or remove mnemonic Weight.

1. **Calibrate.** The lattice can be calibrated only after EGRESS has observed enough of a specific Incursion to identify the reconstruction/resonance signature it is suppressing.
2. **Apply.** It is normally applied while that Incursion is **Dispersed**.
3. **Hold.** While the Source remains inside a powered, correctly tuned lattice, the specified Incursion does not reconstruct and **Reconstruction Pressure does not accumulate** for that suppressed signature.
4. **Release.** Ending suppression while the relevant Reconstruction Condition is true begins a normal :ref[Stabilization Window]{#rule.dispersal-and-stabilization section="The Stabilization Window"} at 0 Pressure.

- Suppression is **signature-specific**. A different Incursion produced by the same Source, especially one using a different Resonance profile, is not automatically suppressed.
- Suppression never changes Source Level, Class, restored Identity, Capacity requirements, or the ultimate need for Resolution.
- The Order's field containment severs Resonance instead, and actions spent during its Window still add Pressure normally.

See the :ref[Containment]{#encounter.containment} encounter for the portable lattice's particular signature and its limitations in that scene.
