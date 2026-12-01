---
# yaml-language-server: $schema=../../../schemas/encounter.schema.json
id: encounter.bad-maps
slug: bad-maps
name: Bad Maps
summary: A visit to the slums sets the Party at the center of a Veiled incursion.
function: Introduce The Veiled
synopsis: The Party checks the bad map against Abiding Way, with Vara and Uldren if it accepted her request. Kivren returns a cloth toy to Gressa, whose surviving relationship reconstructs her forgotten child's infancy as an enormous Veiled. The Order responds competently, protects civilians, helps secure the Source, and then detains the outsiders at the center of the incident. The surviving vessel determines whether the next investigation follows the toy to the Witnesses or Gressa to EGRESS; Duskwood remains another choice.
part: part.act-1
chapter: arrival-and-the-first-incursion
order: 3
leadsTo:
  - to: event.prisoners
    thread: thread.the-cloth-toy
links:
  - npc.evin-peakwalker
  - npc.gressa-peakwalker
  - npc.vara-cairn
  - npc.kivren-quozot
  - npc.uldren-harthwright
  - npc.kelda-varruk
  - location.abiding-way
  - creature.evin-baby
  - source.evin-cloth-toy
  - rule.sources
  - rule.dispersal-and-stabilization
  - rule.transfer-rupture-and-scars
  - rule.containment
status: draft
readiness:
  status: compiled
inventory:
  - id: inventory.act-one-bad-maps-kit
    note: Essential table functions; paper and labelled tokens suffice. See the Act I component inventory.
provenance:
  - doc: Campaign Outline
    heading: Session 2 — Bad Maps
  - doc: Encounters
    heading: 1. Bad Maps — Evin Peakwalker Baby Reconstruction
  - doc: The Veiled
    heading: Minimal Worked Example — Bad Maps
---

:::design
Opening-chapter reconciliation, 2026-11-18. The encounter flow follows Encounters; the concrete Baby and Source profiles come from Creatures; The Veiled owns the reusable procedures. The existing Part I rule drafts are reused. The map arrangement and read-aloud below are editorial staging, not new geographical canon.

The 2026-11-29 production pass supplies a schematic map, a compact Guard roster and an arrival cue. Creature and Source entries still own mechanical values; the scene does not introduce a new universal Window rule. Keep the finale payoff for Evin visible even if A Life is skipped. See sources/opening-reconciliation.yaml and sources/act-one-production.yaml. Not playtested.
:::

## At the Table

| Keep in view | Run it this way |
|---|---|
| Objective | Protect Gressa and the street; create enough safety to secure the Source |
| Moving parts | Gressa, the cloth toy, Baby, civilians, and the Order's response |
| First manifestation | Gressa must hold the toy; proximity alone is insufficient |
| Combat evidence | Baby seeks its mother and attacks obstacles; let that behavior be observable |
| The critical distinction | Breaking Resonance prevents reconstruction, but leaves the active Baby present and triggers its Tantrum |
| After Dispersal | Keep initiative; use the Source profile and the embedded Window procedure below |
| Handoff | Intact toy → Witnesses; living Gressa as Source → EGRESS; the Duskwood investigation remains available |

## GM Preparation

**Pack:** [M1 street and Bad Maps kit](/docs/act-1/components/), the Baby and toy profiles, the embedded procedures below, and Prisoners. Before play, check the toy's active handling and Ward rules. A tiny-looking prop is not permission to ignore its active Source Bulk.

Choose the three visible civilian priorities: someone pinned behind the stall, someone helping a slower neighbour, and a doorway that can shelter people if the approach is cleared. These give rescuers meaningful work without adding three mandatory skill challenges. Use actual positions and ordinary actions when danger reaches them.

### The Street Before the Incident

Let the Party have one ordinary exchange here before Kivren arrives. A baker gives an apprentice the next order while taking a delivery; the apprentice already knows the work. The bread set aside from a household meal reaches Gressa wrapped in a clean cloth. These are the Spare Hand and Second Portion in use, not terms the residents stop to define.

Gressa notices that someone has counted the change incorrectly and corrects it with a merchant's ease. Then she asks whether they have seen her boy. The neighbour makes sure she has the bread, says they must get back, and leaves the question unanswered. Give the players room to remain with her. Her grief is real; so are her competence and the things she can still offer another person. The street's kindness does not mean it has found a way to stay with her distress.

If Vara is present, she asks about the old well and keeps the answer beside the old drawing. Let a resident correct an outsider's assumption about the neighbourhood without turning the exchange into another mnemonic mystery. These streets include work, affection, impatience and repairs that have nothing to do with the coming attack.

### Before the Toy Changes Hands

Read while the Party is still checking the map, before Kivren completes the return:

:::read-aloud
Someone has chalked today's prices on the bakery's old stone surround. Across the street, Gressa pauses in her doorway. A tengu with a pale patch around one eye unwraps a small bundle, checks over a shoulder, and offers it to her.

“I thought this might be yours.”

The woman's hands lift toward a worn cloth toy.
:::

Pause for action. If Vara is present, she has been correcting the street on her map; if not, the mismatched landmarks still bring the Party here. Describe Kivren's visible behavior without naming their faction or intent. An attentive PC can remember a face, follow their departure, or stop the handoff. Do not demand the Incursion to preserve the prepared fight.

Kivren watches Gressa's first response with sudden, absorbed interest. If questioned before the handoff, they ask whether she recognizes it while folding away the wrapping and its mismatched tags. At a direct accusation, their attention snaps to the exits. Keep the recognizable face and the change of attention; save their defence of the operation for an actual confrontation. No shouted Shattered slogan is needed to establish the person the Party may meet again.

## Availability and Opening State

The Party comes from :ref[The House of Abiding]{#event.the-house-of-abiding} to check the inaccurate map of :ref[Abiding Way]{#location.abiding-way}. If it invited Vara, she leads the corrections and Uldren accompanies her. If it refused, the same map investigation brings the Party here without either of them. Do not force Vara into the scene to make the attack work.

:ref[Gressa]{#npc.gressa-peakwalker} lives in the slums and remembers her missing child only as an infant. :ref[Kivren]{#npc.kivren-quozot} returns the worn toy to her without openly presenting the act as an attack. They expect danger but do not know exactly what shape it will take or who will be hurt. The Party's presence supplies misdirection; it is not the operation's actual target.

Until Gressa physically takes the toy, the first Incursion has not been triggered. Honor an intervention that prevents that contact. Kivren's attempted return and the dangerous object remain leads even if no monster appears.

## Setup and Map

Use an Abiding Way street with space for a Huge creature. Mark Gressa and the toy separately from Baby: the vessel is not the monster's body. Provide routes for civilians to leave, room for the Party to move either end of the relationship, and an approach for the Guard. Ordinary street clutter can obstruct movement without becoming an additional bespoke hazard.

Keep the Source's distance from Gressa visible once the Party starts testing it. A token for each and a measured separation are enough; the scene does not require a finished illustrated map.

:::read-aloud
The old woman folds both hands around the worn toy. Her expression changes before anything else does: a startled tenderness, as though someone she loves has just come through the door.

Then something enormous reaches for her.

Its proportions are an infant's. Its hand is large enough to close around a person. It turns toward the woman, bewildered and desperate, and the street between them becomes an obstacle.
:::

## Objective and NPC Objectives

The immediate task is safety, not discovering Evin's entire biography. A successful response can leave the Weight unresolved.

- **Baby** tries to reach Gressa. It is dangerous without being malicious.
- **Gressa** is the person in danger, not an enemy or a disposable solution to the puzzle.
- **Kivren** wants concealed suffering made impossible to ignore. Their skittishness and willingness to flee follow their character entry; capture and exposure are possible, not predetermined.
- **Vara**, when present, is a participant whose observations matter. Her relationship with Darkwing continues through the danger; this encounter grants no extra automatic Trust point.
- **Uldren**, when present, alerts the Guard and protects Vara. Without him, the disturbance still gives the Order reason to respond; its arrival does not depend on her attendance.
- **Kelda and the Order** protect civilians, fight alongside the Party, and secure the Source. They investigate responsibility after immediate danger is controlled.

## Running the Emergency

At the first manifestation, identify the mother, toy, creature and escape routes separately. Ask where the PCs are and roll initiative when immediate competing actions require it. Use the read-aloud above only once Gressa has actually taken the toy.

**Guard response:** use Kelda and two guards with the Order Chamber Guard profile. In the default street setup, signal the response during round 1: Uldren calls for help if present; otherwise the street's alarm carries. At the end of round 2, describe approaching whistles and boots. At the start of round 3, place the response team at the marked east edge and have it act on its initiative. This is the response time for this prepared street, not a general Colony rule. If help was summoned earlier, the road blocked, or the emergency averted, use the actual circumstances instead.

Kelda calls:

:::read-aloud
“Class Two Echo. Source unsecured. Get the street clear!”

Her attention moves from the enormous infant to the woman and the toy. “Tell me what changed. Who's hurt?”
:::

She begins with the endangered people and asks the Party to help. The guards open evacuation routes and protect anyone handling the vessel. They use actions and movement; they do not end the encounter on arrival. If the Party already secured it, Kelda acknowledges that rather than demonstrating the solution again. Use :ref[Kelda]{#creature.kelda-varruk} and :ref[the guard profile]{#creature.order-chamber-guard} if their actions need full combat resolution.

Kelda gives the PC already protecting civilians a real job: “Keep that doorway clear. I'll hold this side.” She takes their report while checking the escape route herself. Once the street is safe, the same economical manner turns to custody: “You fought well. I still need you to come with us.” Her respect does not suspend the Order's authority; that is the tension to play.

If Vara is present, her joking and nicknames stop as soon as someone is endangered. She listens, then says what she intends to do; use her actual position and capabilities when resolving it. Uldren's warmth becomes exact, practical instructions. Neither should deliver a lesson about bravery over an injured neighbour.

At each change in state, describe the visible evidence: Baby's attention follows Gressa; separation intensifies its distress without erasing its body; Dispersal exposes a dangerous interval around the surviving vessel. State what the PCs can observe, then let them choose what to try. Keep initiative through the Window. Do not advance it while explaining an unfamiliar rule out of character.

Kivren tries to leave once attention shifts to the emergency, using the actual exits. Follow, capture or expose them if the Party makes that possible; do not grant an automatic escape between paragraphs. The Guard distinguishes witness evidence from a guess about their intentions.

## The Opposition

::embed{#creature.evin-baby}

### Encounter Tactics

Show the relationship through movement. Baby uses Scramble to Mother when obstructed, grabs or throws people in its way, and threatens several blockers with Flail. Its attention returns to Gressa rather than following an arbitrary target-priority chart.

If the Party breaks the Reconstruction Condition while Baby is active, apply Tantrum. Make the change visible: its desperation escalates. Separating the Source is still strategically useful, but the Party must survive the current manifestation.

## The Source

::embed{#source.evin-cloth-toy}

## Player Leverage

- **Protect and move people.** Evacuate the street and keep Gressa out of the creature's reach without treating her death as the answer.
- **Follow the behavior.** The toy, the mother and the creature's attempts to reach her are evidence available through play; no single successful knowledge check is required to notice the connection.
- **Separate the relationship.** Moving the vessel away from Gressa can break the external condition while the toy remains the vessel. Use the active Source's Bulk and handling rules, not its apparent weight as a toy.
- **Disperse the body.** Damage creates an opportunity to handle the exposed Source; it does not destroy the Weight.
- **Use the exposed interval.** Moving or containing the toy can make reconstruction impossible before the Window closes.
- **Attack the vessel.** This is possible under the Ward and Rupture rules, but turns an object problem into another Source topology. Do not quietly equate destruction with resolution.

The Party can recognize a real mother-child relationship here. It cannot yet supply the missing life that would make the infant conclusion untenable. Preserve those later revelations for the Peakwalker investigations.

## Dispersal and the Window

::embed{#rule.dispersal-and-stabilization section="Dispersal"}

::embed{#rule.dispersal-and-stabilization section="The Stabilization Window"}

The Source's threshold is :stat{#source.evin-cloth-toy key=stability-threshold}. Track Pressure openly once the Window begins. Let the Party see that useful actions consume time while ordinary movement can change the relationship without doing so. Resolve an action's effect before its Pressure.

For direct attacks, handling and movement of a manifested Source, use :ref[Active Sources]{#rule.sources section="Active Sources"}. For a destroyed vessel, use :ref[Rupture]{#rule.transfer-rupture-and-scars section="Rupture"}; breaking the toy is never a shortcut around that procedure.

## The Order Arrives

The Order calls the event **“Class Two Echo. Source unsecured.”** It does not need Evin's full Identity to recognize an emergency.

Kelda and the Guard clear civilians, coordinate with the Party and help create a safe interval. If the Party already secured the scene, acknowledge that success. If it needs help, the Order's practical response establishes why people trust the institution. Do not erase player achievements to demonstrate Order competence.

::embed{#rule.containment section="Containment"}

An intact toy can be secured and transferred to the Hall of Remembrance. Living Gressa requires EGRESS's suppression and containment infrastructure; the Order can protect and quarantine her while arranging that response.

## Resolution and Handoff

| State left behind | Carry into Prisoners |
|---|---|
| Toy intact and contained or dormant | Its location, custodian and relation to Gressa; A Life is the supported investigation |
| Weight transferred into living Gressa | Her condition and the Baby suppression arrangements; Containment is the supported investigation |
| A Scar or another recipient | Record the actual vessel and consequences; do not claim the toy or living-Gressa branch occurred |
| First contact prevented | Record the averted Incursion and what evidence remains; the written detention sequence may need adaptation |

Also record injuries, civilian harm, who saw Kivren, whether the Party exposed them, and what the Order actually witnessed. None of these outcomes awards an automatic new Trust point.

Once the immediate emergency is under control, continue to :ref[Prisoners]{#event.prisoners}. The Order's help and its suspicion are both real. If the Party refuses detention or escapes, keep the consequences of that choice rather than making arrest an unavoidable cutscene.

## If the Party Does Not Intervene

The Order responds to the emergency. Its objective remains protection and containment, and the surviving vessel still determines what follows. Gressa's survival and the street's losses are not predetermined. Resolve them from the established situation; do not invent an automatic casualty result or assume the Party earned trust merely by being present.

The unresolved relationship remains a campaign promise. If the Party never follows A Life, Evin's adult life and the cloth-toy child's later fate still need a deliberate payoff.


## Production Layout

Map specification: :ref[Abiding Way Street]{#map.abiding-way-street}. These are the encounter's default keyed positions; actual play takes precedence.

Use a **90 × 60 foot** area. An east–west street occupies the middle 30 feet, with building fronts north and south. Gressa begins beside the north doorway near the centre; Kivren approaches from the east. Darkwing arrives from the west. Leave a 15-foot-square space for Baby beside Gressa without overlapping occupied squares. Put two doorways and both street ends in view as civilian exits. Show the Guard's east approach and two piles of ordinary cover that do not seal the street.

Place three civilian group markers by the doorway, the west stall, and the east crossing. They indicate rescue priorities, not troop stat blocks. Resolve individual exposure where an action actually threatens someone. Keep Gressa and the toy separable, and leave space beyond the drawn edge when testing the Source's range.
