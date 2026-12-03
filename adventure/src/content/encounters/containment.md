---
# yaml-language-server: $schema=../../../schemas/encounter.schema.json
id: encounter.containment
slug: containment
name: Containment
summary: A living person has become a Source. The Party must learn what that means.
function: "Identity: Pattern"
synopsis: The Party goes to the EGRESS Containment facility to observe Source Containment procedures.
part: part.act-1
chapter: incursion-investigations
order: 2
route: EGRESS
leadsTo:
  - to: event.an-opportunity
    thread: thread.the-reading
links:
  - npc.gressa-peakwalker
  - npc.evin-peakwalker
  - npc.veyra-kess
  - npc.orlombuthalde-nix
  - asset.occlusion-containment
  - asset.egress-institute
  - npc.perrik-tallow
  - asset.claims-registry
status: draft
readiness:
  status: compiled
provenance:
  - doc: Campaign Outline
    heading: Session 3 — Dusk > EGRESS Route — Containment
  - doc: Encounters
    heading: 3. Containment — Gressa Peakwalker
  - doc: Encounters
    heading: 3. Containment — Gressa Peakwalker
---

## At the Table

**Objective:** free Gressa from the Weight and distinguish classification from truthful Restoration. **Trigger:** Bad Maps transfers the toy’s Weight into living Gressa. **Track:** the Nurse’s four lower hands, the Bed’s one patient and separate reaction, and whether Pattern is classified or Restored. **Finish:** route the same Weight into a compatible cell; determine whether it is unresolved or Stabilized, Unanchored.

## GM Preparation and Arrival

**Pack:** the components below, the Nurse and Bed profiles, and the routing reference. Put a captured character's marker into the relevant slot; never imply a fifth hand patient or a second Bed patient through loose description.

### Table Components

**Required play materials:**

- The :ref[EGRESS Observation Ward]{#map.egress-observation-ward} map on a 5-foot grid (70 × 60 feet), drawn or printed, with the tuned lattice boundary and receiving cell marked.
- PC tokens; markers for the Nurse and, separately, the Bed; tokens for Gressa, Veyra, Nix and one orderly.
- Four labelled hand slots and one Bed patient slot beside the Nurse, and two reaction markers (one for the Nurse, one for the Bed).
- Lattice and receiver markers; the receiver starts unready.
- Initiative and ordinary condition markers, and a separate HP note for each patient.

**Optional presentation:** a six-armed Nurse miniature, a folding Bed, a printed or illustrated ward. Tokens must still show separate patients and HP.

Confirm that living Gressa actually carries the Weight. If the toy survived, do not destroy it between scenes to activate this route. Resolve Vara's investigation invitation only if it remains unplayed. Veyra Kess is the Director; Orlombuthalde Nix is the laboratory technician. Their scientific confidence does not make Gressa's permission irrelevant.

Veyra wants a repeatable way to free a living person from a burden and make EGRESS responsible for what becomes possible afterward. She fears losing an opportunity that could end the Keeper system. Gressa wants relief and an account of what is happening to her. Give her turns in the conversation even when the scientists address one another over her head.

Before the discrepancy, Veyra demonstrates the working suppression by letting the Party watch a stable reading. She then turns the instrument so Gressa can see it too. When Gressa asks when she can go home, Veyra answers with the next measurement they need. Relief is the promised destination; another observation is the immediate priority.

Use Nix as the technician and the other staff marker as the orderly. Nix adjusts Gressa's chair, supplies an exact answer about the known profile, and corrects a colleague who calls that proof that the whole phenomenon is understood. The correction is useful. When asked to open the boundary before the profile is safe, Nix refuses without embarrassment. Comfort and technical honesty do not imply that the technician regards consent as a veto.

If Vara is present, Veyra asks for an opportunity to observe her Calling symptoms, already considering how to arrange it with Uldren. Let Vara answer. A proposed observation is not permission to conduct it. Do not force an additional experiment into this encounter; the request establishes an interest that matters when the Party returns to the Institute.

:::read-aloud
Inside the observation boundary, Gressa sits with a blanket over her knees. The instruments beside her keep a steady rhythm. A staff member checks a chart, then the bottle in their hand.

“Director. This says the dose has been given.”

“Has it?”

The staff member holds up the unopened bottle.
:::

Then reveal the new manifestation:

:::read-aloud
A black hand straightens the blanket. Another returns a bottle to the shelf. Above them, a towering nurse's silhouette bends beneath an exaggerated cap. Her upper hands hold a folding bed upright; four more attend to the room with terrible care.

One finger rises to where her lips should be.

“Shhh.”
:::

The Nurse is initially calm. Let observation and conversation occur before someone interrupts the routine. Do not manufacture an attack merely because its miniature is on the table. When Gressa tries to leave or staff attempt to move or examine her, show the hand barring the way before it becomes a grab.

## Reference at the Table

Use :ref[Caretaker]{#creature.evin-caretaker}, :ref[the Bed]{#creature.caretaker-bed}, and :ref[the transferred Weight]{#source.evin-cloth-toy}. :ref[Tuned Suppression]{#rule.containment section="Tuned Suppression"} explains why the known Baby profile stays quiet while the Nurse emerges; :ref[Controlled Routing]{#rule.containment section="Controlled Routing"} owns the transfer requirements.

## Objective

Keep Gressa safe, learn whose recurring responsibilities the Nurse embodies, and decide whether to accept containment alone or pursue Rest. A successful institution procedure is not proof that the institution understands the person.

### Narrative Container
This route exists only if the cloth toy ruptures during *Bad Maps* and its full Class II Weight transfers into Gressa. The Order can Disperse the active Giant Baby and hold a perimeter, but a living Source cannot be treated like an object in a standard containment vessel. EGRESS responds with a **tuned suppression lattice** calibrated to the observed Echo / Relationship reconstruction. It suppresses Giant Baby during transport without resolving the Weight.

Living Sources are rare. EGRESS can measure Gressa's Class and suppress the *known* Incursion, but the Director requires enough classified Resonance to engineer a compatible receiver before routing the Weight out of her. Ordinary treatment becomes the dangerous experiment.

### Encounter Signature — The Nightmare Nurse
The first new manifestation does **not** look like Evin or a conventional adult humanoid. It is a twelve-foot, six-armed, absolutely black nurse silhouette with an exaggerated cap, apron, armfuls of medicines and instruments, and a gigantic folding hospital bed held upright like a shield in its upper hands. This is reality's sincere false conclusion about the Pattern **someone cared for Gressa**—not evidence that Evin was a nurse.

The **Bed** is an independently targetable allied satellite creature with its **own HP and reaction**, carried as a shield whether empty or occupied. It can secure **one Large or smaller patient**. The Nurse maintains several separate hand-held patients, sedates them, and shoves unclaimed visitors away. Nurse and Bed are **one Echo / Pattern Incursion**, supported by Gressa's **one living Source**; neither the Bed nor its captive patients are additional Sources or separate Identity puzzles.

The tableau should be immediately legible: a giant nurse holding a patient-filled bed as a shield, two or more adventurers dangling from spare hands, a syringe prepared for whoever resists, and an explosive *SHHH!* that clears the surrounding ward.

### Opening State
- Gressa is under observation in a functioning EGRESS cell with Giant Baby's Relationship profile suppressed.
- The new Pattern-resonant Nurse has **not** yet been correctly classified; the existing suppression cannot block it.
- An orderly is preparing a scheduled dose for Gressa; the recorded medication administration happens before the orderly delivers it.
- The Nurse arrives **calm and nonhostile**, already completing care. It becomes dangerous when Gressa attempts to leave or others disrupt the routine.
- The Bed arrives with the Nurse and is treated as her cooperating but separately targetable satellite, not ordinary inert equipment.

### Encounter Flow
1. **The known answer works.** EGRESS's tuned lattice keeps Giant Baby suppressed after the toy's Rupture sends its Weight into Gressa.
2. **Medication without an orderly.** The Director notes that Gressa's scheduled dose is already recorded. The orderly objects that it is still in their hand. Everyone turns to discover a towering six-armed Nurse placing a medicine bottle away, straightening Gressa's blanket, and silently shushing the room.
3. **Pattern, not resemblance.** The new Incursion expresses recurring medical and domestic responsibilities. Its nurse anatomy is a false interpretation of *caretaker*, not a likeness of Evin. It knows genuine facts about medication, provisioning, appointments, and household routines.
4. **Care becomes coercion.** Staff attempts to examine or move Gressa; the Nurse refuses to let its patient be disturbed. It reaches for intervening PCs, takes multiple patients at once, sedates captured characters, and propels nonpatients away with **Visiting Hours Are Over!**. It protects Gressa but has lost the Context and Choice that would make care humane.
5. **The Bed changes positioning.** The Nurse carries the Bed upright as a shield even while occupied. A patient may be transferred from a hand to the Bed, becoming restrained while the Nurse frees that hand for another patient. The Bed can use its **own reaction** to intercept one hit against the Nurse, independently of the Nurse's Protective Intercession reaction protecting Gressa.
6. **Friendly fire is a visible risk.** Attacks **directly against the occupied Bed**, or attacks whose damage the Bed intercepts, trigger a Reflex save for its patient: critical success no damage, success one-quarter, failure one-half, critical failure full damage actually dealt to the Bed (details in the mechanical reference entries linked on this page). The patient can attempt ordinary Escape instead. Never spring this risk on the players without clearly showing the bed's occupant and its shield position.
7. **No extra source puzzle.** If the Bed is Dispersed, it releases the patient and removes the Nurse's shield/interception until reconstruction; it does **not** cause Source Rupture. If the Nurse Disperses, the Bed Disperses too. Restoring Pattern settles both, and neither has a separate Stabilization Window.
8. **EGRESS classifies.** Instrumentation identifies the new **Echo / Pattern** profile but cannot supply the missing life or justify automatic consent to routing. The Director prefers studying the new phenomenon while it remains observable.
9. **Claims Registry supplies Pattern evidence.** Darkwing, Perrik, and EGRESS trace recurring medication purchases, household provision, rent, appointment obligations, and other records toward a single missing contributor.
10. **A date-shaped hole.** The responsibilities stop together at a Reading. This supports classification without giving the absent adult's Name.
11. **Classification versus Restoration.** Once Class and Pattern topology are sufficiently known, controlled routing becomes possible. If Darkwing also establishes the truthful Pattern—that **Gressa's grown child had been caring for her**—the Nurse stops imposing unwanted care. She does **not** have to become anatomically human or resemble Evin; her hands and bed simply stop acting as instruments of coercion.
12. **Controlled routing and consent.** EGRESS prepares a compatible **Class II** receiving cell and routes the Weight out of Gressa without Rupture. The procedure is technically possible without consent, but Gressa's permission remains a moral and narrative decision. She likely wants it removed.
13. **The wing of successful failures.** The receiving cell reveals other Veiled still acting out their mistaken imperatives behind functioning boundaries. These can later be recognizable residents of **The Breach**, but do not automatically generate extra fight encounters now.
14. **Transfer completed.** A merely classified but unresolved Nurse and Bed resume their routine behind the containment boundary. A Pattern-Restored Source may remain **Stabilized, Unanchored**. EGRESS has freed Gressa of the Weight without necessarily letting it find Rest.

## Running Care, Evidence and Consent

Use the Nurse's literal caretaking as evidence throughout the scene: an appointment remembered, provisions checked, medicine prepared, an objection to a missed routine. These are real responsibilities distorted into coercion. Her medical appearance is not proof that the missing person worked as a nurse.

If a character is put into the Bed, identify the occupant, its independent HP and reaction, and the risk of damage to the patient before an attack decision. Distinguish the Bed intercepting an attack on the Nurse from the Nurse protecting Gressa. Reset each reaction on its owner's turn under its profile. Ordinary Escape remains available; the patient is not required to endure attacks while allies solve the mystery.

### Getting the Records Without Abandoning a Fight

The medication chart supplies the first inconsistency immediately. The broader Pattern comes from the Claims Registry, not from an instant unexplained knowledge roll. If the Party arranged records before visiting, have Perrik's copies arrive with it. Otherwise Veyra can send an actual staff messenger while the Party establishes safety. Do not deliver a researched dossier within a six-second combat round.

After the new profile is classified and safely suppressed or otherwise controlled, use that breathing space to obtain the records and compare the four recurring obligations. If safety has not been established, keep the immediate objective on freeing patients and securing the ward. Classification can make containment possible before the group understands the life behind it.

When the records arrive, name the four recurring obligations (medication purchases, household provision, rent and appointments) and show that they stop together at a Reading. Perrik can say, “Different bills. The same hole.” Ask the players who was repeatedly doing these things for Gressa. Her ordinary memories and the already established mother–child relationship can corroborate their conclusion; no exact phrase or recovered Name is required.

### Choosing the Destination

Once the routing requirements are met, Veyra turns toward the prepared apparatus:

:::read-aloud
“The receiving cell is ready. Keep recording through the transfer.”

Gressa looks toward the exit. “And then I can go home?”

Veyra pauses with a hand above the instrument. “Once we confirm you are clear.”
:::

Only read this exchange once a compatible receiver is actually ready. Veyra has stated the next procedure without first asking whether Gressa agrees. Leave room for Gressa or the Party to interrupt, request an explanation or insist that her permission be sought. She may want the transfer; record what she actually agrees to. Do not perform it as part of the read-aloud or resolve consent with a technical-success roll. If the Party accepts an imposed procedure, record that choice rather than rewriting it as informed agreement.

When told that the body has stopped resisting, Nix distinguishes a measured change from an explanation of whose life it represents. Nix will reject a convenient false identification even if it would let EGRESS claim success. That methodological objection does not make the technician the automatic advocate for Gressa's freedom; someone still has to ask what she wants.

If the true Pattern is Restored, show the same enormous hands opening rather than gripping. The body need not become a likeness of Evin. If the Party accepts classification alone, the procedure can still free Gressa while leaving the unresolved Nurse and Bed inside the receiving cell. Read the resulting wing through one concrete task repeated behind a working boundary, then stop; it is an introduction to The Breach, not a demand to clear every cell now.

### Record and Handoff

Record Gressa's condition, consent and destination; the actual receiver and its custodian; whether Pattern was merely classified or truthfully Restored; any patient injuries; and what the Party saw elsewhere in the wing. Record them in the app or in your own notes. Gressa leaving without Weight does not itself mean that Weight reached Rest.

### Player Leverage
- Observe the nurse's real caregiving knowledge to identify recurring responsibilities rather than seek a facial resemblance.
- Escape hand-held Grapples normally; a successful Escape ends that particular hold despite the Nurse's free maintenance of other holds.
- Escape the Bed through ordinary PF2e Escape against its defined DC, or target/disperse the Bed at the explicitly telegraphed risk of injuring its patient.
- Exploit the Nurse's occupied hands and Bed capacity; freeing a patient changes which new targets can be held or transferred.
- Decide whether to expose staff or Gressa to danger in order to classify the Pattern, and whether to push beyond classification into truthful Restoration.
- Insist on informed consent before EGRESS routes Weight out of a living Source.

### Restoration / Truth Condition
**The missing obligations belonged to a grown child caring for Gressa, not a generic nurse performing procedures.** This truthful Pattern ends the dangerous false conclusion. The Nurse's absurd medical Form need not turn into Evin's true likeness. Recognition of Class and Resonance is enough for **Containment**, but not automatically for **Stabilization**.

### Resolution
Gressa leaves the Institute without the Class II Weight. Depending on Darkwing's investigation, EGRESS either has a living unresolved Caretaker Incursion in a cell or a coherent, stabilized but unanchored burden. The final reveal remains: **Containment is not Anchoring.**

### Systems Established / Extended
**Tuned signature-specific suppression, living Source, alternate Source resonance profiles, Pattern, Echo, independent non-Source satellite body, multiple Grapples, free maintenance, independent reactions, conditional transferred damage, Claims Registry, classification vs Restoration, consent, Class/Capacity-compatible routing, Containment vs Anchoring.**

### Playtest Watch
The Nurse/Bed paired combat values, sedative, repulsion, interception, and patient damage fractions are specified in the mechanical reference entries linked on this page and are intentionally aggressive. Playtest the linked pair as one encounter instead of assuming the Nurse's old solo XP is unchanged. Use the supervised routing procedure below after securing safe working conditions; this encounter adds no round-by-round transfer minigame.

## Routing at the Table

Once Class, Pattern topology, a compatible receiving cell, and safe working conditions are established, complete routing as a supervised procedure outside initiative. Do not add an unannounced sequence of failure rolls. If the Party insists on routing during active interference, first secure the patient and apparatus; resolving that immediate obstacle is the encounter objective. Gressa’s consent remains a separate decision.

## If the Party Does Not Intervene

EGRESS prioritizes protecting its patient and classifying the new signature. It can contain a classified profile without restoring its history; carry an unresolved Nurse and Bed forward to The Breach if routing succeeds in the fiction. Do not assume Gressa dies because the Party chose another investigation.

:::design
Routing outside initiative simplifies a procedure whose source leaves action/check counts open. The unattended outcome is conditional on EGRESS actually having the required destination and resources. No automatic offscreen Restoration is awarded.
:::


## Production Layout

Map specification: :ref[EGRESS Observation Ward]{#map.egress-observation-ward}. These are the encounter's default keyed positions; actual play takes precedence.

Use a **70 × 60 foot** ward. Mark Gressa's observation area at one end, the staff exit at the other, a side observation bay, the tuned lattice boundary, and a receiving cell beyond an internal partition. Leave a broad working aisle and room for the Nurse's base and independently represented Bed. Place charts and the orderly's bottle where they can be seen without entering a control cabinet.

The existing lattice is labelled with the **known Baby profile**; it does not suppress the new Pattern by proximity. The receiver begins unready for this profile. The GM marks it ready only after classification and the routing requirements are met. The map does not create an extra suppression radius or an instant-transfer button.
