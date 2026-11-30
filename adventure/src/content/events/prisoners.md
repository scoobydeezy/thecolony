---
# yaml-language-server: $schema=../../../schemas/event.schema.json
id: event.prisoners
slug: prisoners
name: Prisoners
summary: The Order detains the Party and offers two ways to explain what happened.
function: Introduce The Order
synopsis: After the emergency, the Order detains the Party to establish responsibility. Vara's visit introduces her inexplicable compass before Serevan asks about unexplained possessions, testing whether Darkwing deliberately keeps her confidence. Serevan defends the Colony's protective procedures. The surviving toy opens the Witnesses' investigation, living Gressa as Source opens EGRESS's, and the Party can instead test the official explanation in the Duskwood. Before departure, Vara asks to participate again.
part: part.act-1
chapter: arrival-and-the-first-incursion
order: 4
leadsTo:
  - to: encounter.a-life
    thread: thread.the-cloth-toy
  - to: encounter.duskwood
    thread: thread.the-official-duskwood-story
  - to: encounter.containment
    thread: thread.egress
links:
  - npc.kelda-varruk
  - npc.serevan-ilvar
  - asset.hall-of-the-keepers
  - npc.vara-cairn
  - npc.uldren-harthwright
  - npc.gressa-peakwalker
  - npc.celia-harthwright
  - location.hall-of-remembrance
  - location.egress-institute
status: draft
readiness:
  status: compiled
inventory:
  - id: inventory.act-one-prisoners-kit
    note: Essential table functions; paper and labelled tokens suffice. See the Act I component inventory.
provenance:
  - doc: Campaign Outline
    heading: Session 2 — Bad Maps
  - doc: Campaign Outline
    heading: Session 3 — Dusk
---

:::design
Opening-chapter reconciliation, 2026-11-18. Campaign Outline owns the detention, compass confidence, route availability and second invitation. Exact dialogue and scene ordering below stage those decisions without creating new legal procedures or a mechanical interrogation contest. The visit precedes Serevan's question so keeping confidence can be deliberate. No automatic penalties for reporting the compass, and no forced reset of prior Trust, have been invented.

This page assumes the ordinary aftermath of Bad Maps. Escape, prevented manifestation, a Scar, or Gressa's death require the GM to follow actual events. The Order's physical detention arrangements, release terms and response to exceptional outcomes remain to be designed. The arrival hook remains the recorded UFO mission order; optional PC family hooks from General Campaign Discussion remain deferred, not canon.
:::

## Opening State

The immediate danger in :ref[Bad Maps]{#encounter.bad-maps} has been brought under control. :ref[Kelda]{#npc.kelda-varruk} and the Order detain the armed newcomers found at its center while :ref[Serevan]{#npc.serevan-ilvar} establishes what happened.

Bring the actual aftermath into this scene: the current vessel, Gressa's condition, civilian losses, the Party's help, and any evidence of Kivren's involvement. Serevan's suspicion is not proof of guilt. Kelda's competent rescue does not make the detention harmless or voluntary.

If the Party did not submit to custody, stage the same information through a negotiation or later contact where plausible. Do not narrate an arrest that the players prevented.

## Who Is Here

- **Kelda** knows what the Guard witnessed. Preserve that distinction from what Serevan suspects.
- **Serevan**, His Prominence, treats the incident as evidence that the Colony's handling precautions are necessary.
- **Vara and Uldren** can visit before the formal questioning. Their visit supplies a personal moment amid institutional scrutiny.

## GM Preparation and Scene Order

**Pack:** [P4 compass](/docs/act-1/components/#p1p4--arrival-map-toy-and-compass), the actual Bad Maps outcome, Serevan's questions, and the Trust record. Run **arrival → private visit → formal questions → practical investigation terms**. The compass must precede the question that tests its confidence.

Use a supervised interview room with a table, benches, a visible doorway and somewhere to provide water and basic treatment. Kelda names the reason for holding witnesses and the next step. The default is an interview after a dangerous incident, not a hidden execution or an obligatory prison escape. If the Party negotiated a voluntary interview, use that agreement. Do not narrate confiscation, restraints or a search that the Party has not accepted or that the Order has not actually achieved.

For a cooperative arrival:

:::read-aloud
The door closes on the noise of the street. Kelda sets a cup of water within reach and waits for the last injured person to be seated.

“You saw it start. Tell me in order. What you saw first; what you think it means afterward.”
:::

Let the Party ask about Gressa and the vessel. Give their actual location and current care arrangements. Rescue does not automatically clear suspicion, and suspicion does not erase witnessed rescue. If the Party is hostile or escapes, replace the cooperative framing and preserve the outstanding questions through a later meeting; do not replay a forced arrest.

Kelda keeps the doorway in view and moves a chair that obstructs it before she sits. A guard starts describing the outsiders' part in the incident; she asks for the order of events and includes the rescue work in the report. If the Party earned her respect, show it in accurate testimony and a task entrusted to it. She is still prepared to detain people she respects.

If Vara calls her **Doors**, Kelda answers the practical question without acknowledging the nickname. Keep this to a moment after immediate danger, when Vara is actually ready to joke again. Kelda knows how the emergency response works; she does **not** know the Reading's concealed cost. Do not let her explain forgetting or knowingly defend the full sacrifice on Serevan's behalf.

## Vara's Visit

Give Vara time to speak with the Party before Serevan asks about other objects. She shows them the professional cartographer's compass she carries everywhere. Asked where it came from, she answers sincerely that she has always had it.

The important evidence is the mismatch: an instrument with a professional purpose, carried with complete familiarity, whose provenance she cannot explain. She is not offering a theory about a missing person or confessing a secret she understands.

:::secret
The compass belongs to the surviving traces of Marek Cairn in :ref[Vara's character entry]{#npc.vara-cairn}. Preserve the absent father's thread. Do not name him for the players or explain the object on Vara's behalf.
:::

If Darkwing refused her first invitation, this interaction can still matter to her; the Act I Trust lock is not lifted by a later visit.

### Playing the Compass Moment

Give Vara and the Party conversational space while Uldren handles an ordinary practical matter nearby. Vara takes out the compass when the map or the day's events comes up.

:::read-aloud
Vara sets a small instrument on the table. It is better made than the map: precise hinges, careful graduations, a case worn smooth by years of use.

“This part is right, at least.” She turns it in her fingers. “I've always had it.”
:::

If they ask who gave it to her, she tries to answer and cannot: “I don't know. I just have.” Let the silence belong to her. She can ask them not to make a fuss about it. Do not supply the missing father's name, and do not have Serevan overhear merely to cancel the choice.

Her hands know the instrument better than her explanation does. She opens it without looking for the catch, spins it while considering a map, and stills it in her fist when the questions become uncomfortable. Keep the movement available to recognize later; do not call it an inherited habit in player-facing narration. In a Colony where possessions are commonly “in passage,” having an old thing without a tidy history is socially unremarkable. The mismatch matters because of this particular instrument, her familiarity, and what the Party has just seen.

## Serevan's Questions

Serevan asks what the Party saw, who handled the object, and what changed during the manifestation. Let evidence of Kivren's actions affect the account. Do not require the Party to remain falsely accused in order to reach the next investigation.

His argument rests on an observable truth: the danger was real, and the Order's procedures protected people. He presents the Witnesses' careful handling as evidence of the need for those precautions. If Gressa became the vessel, the need for EGRESS expertise is equally concrete.

Then he asks whether Darkwing has encountered other possessions with unexplained provenance—especially objects whose owners insist they have always had them.

The question must be recognizable without telling the players that a Trust test is occurring. Let them decide whether it applies to Vara's compass and what to reveal.

### Serevan at the Table

Serevan listens to the sequence of events before offering an explanation. He wants actionable information and confidence in the Order's safeguards. His fear is uncontrolled danger being mistaken for liberation. He can acknowledge the Party's evidence and courage without surrendering his position on the Reading.

On entering, he waits while someone finishes dressing an injury and asks whether help has reached the affected households. He accepts Kelda's operational account, then asks to hear from the witnesses. If challenged, his voice becomes quieter rather than louder. He can allow rest or change an immediate arrangement; he does not invite the Party to decide whether the Order has authority over the emergency. His kindness and that settled assumption should occupy the same exchange.

Ask the initial questions individually; let answers alter the interview. Then ask the crucial one without emphasis from the GM:

:::read-aloud
“One more question. Have you encountered other possessions whose origins no one can explain? Not merely old things. Things people insist they have always had, though they cannot tell you where they came from.”
:::

If the compass is disclosed, ask what the Party is willing to share and play Serevan's response to that actual information. Disclosure does not authorize automatic confiscation. If confidence is kept, allow Vara to learn that through a later honest exchange rather than behaving as if she heard a private interview.

## Trust 2: Keeping Confidence

| The Party's choice | Record |
|---|---|
| Recognizes the implication and deliberately keeps Vara's confidence | Earn Trust 2 if the Trust spine remains open; Vara can learn afterward that they protected what she shared |
| Does not connect the question to the compass | No Trust gained; this is not a betrayal |
| Reveals the compass | Record what was disclosed and to whom; no confidence point is earned |

Use the [Act I Trust spine](/docs/act-1/#varas-trust) for the continuing relationship state. Refusing the first invitation still locks direct Trust at 0 through Act I. Disclosure awards no confidence point; it does not automatically subtract earned Trust or confiscate the compass. Follow the resulting conversation and preserve the distinction between protecting Vara and overruling her.

## The Investigation Opens

The next step is to test an explanation. The Order's ability to secure a dangerous Source does not settle what it remembers or where the Veiled come from.

| Route | What makes it available | Question it can answer |
|---|---|---|
| :ref[A Life]{#encounter.a-life} | The cloth toy remains the intact Source | What else did the child become? |
| :ref[Containment]{#encounter.containment} | The toy Ruptured and living Gressa carries its Weight | What responsibilities survive when a person is forgotten? |
| :ref[Duskwood]{#encounter.duskwood} | Available regardless of the two ordinary Source outcomes | Do the Veiled actually come from the forest? |

These are alternative investigations, not three successive required stops. Offer the available evidence and leads; record what the Party chooses. If Bad Maps left a different vessel or averted the manifestation, adapt the lead rather than silently restoring the expected state.

## Trust 3: Come With You Again

Before departure, Vara asks to accompany the Party again. Now everyone knows mnemonic phenomena can kill. The choice tests whether her earlier inclusion survives real danger. Play and record this invitation once; if the conversation is deferred until the chosen investigation, resolve it there instead.

- **Include her:** earn Trust 3 if the Trust spine remains open. Uldren accompanies her in his established caretaker role.
- **Refuse:** the investigation proceeds without her; existing Trust remains, but no point is earned.

Do not confuse this with the later **Agency Stance** conversation. That happens in :ref[An Opportunity]{#event.an-opportunity} while Vara is absent and adds no Trust point.

### Releasing the Investigation

Once the immediate account and Source custody are established, the default handoff is release to investigate, with a named contact and a request to report what the Party finds. This is Serevan's practical use for capable witnesses; it is not a promise to believe every conclusion. State any conditions negotiated at the table. Additional detention requires a reason arising from play, not a need to keep the chapter title accurate.

Vara's second request can be simple: “I know what happened yesterday. I still want to know why. Can I come?” Use the actual elapsed time if it is not the following day. Uldren accompanies an accepted invitation. She is neither a bonus to a skill check nor a compulsory hostage.

## Outcomes and Possible Next Developments

Carry forward the Source's condition and custodian, the Party's relationship with the Order, knowledge of the compass, whether its confidence was deliberately kept, and whether Vara is joining the investigation.

The chapter ends with a practical question and a chosen lead: **what actually caused the manifestation, and what do these objects remember?** The Order has shown that it knows a method. The following investigation tests the limits of its explanation.
