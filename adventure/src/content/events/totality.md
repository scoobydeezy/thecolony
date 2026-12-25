---
# yaml-language-server: $schema=../../../schemas/event.schema.json
id: event.totality
slug: totality
name: Totality
summary: The old Reading can no longer gather memory now spread across the Colony.
function: Break The Old Solution
synopsis: >-
  The eclipse reaches Totality and stops. On either path, five simultaneous fronts now open in the Colony actually established by play.
part: part.act-3
chapter: catastrophe
order: 1
leadsTo:
  - to: encounter.sunny
    thread: thread.the-reckoning-is-coming
  - to: encounter.the-breach
    thread: thread.egress
  - to: encounter.milltown
    thread: thread.faction-conflict
  - to: encounter.the-tangled-web
    thread: thread.faction-conflict
  - to: encounter.the-open-door
    thread: thread.faction-conflict
links:
  - asset.book-of-names
  - asset.ritual-chamber
  - npc.silas-venn
variesBy:
  - branch.the-reading
variants:
  - key: succeeds
    when:
      - path.the-reading-succeeds
    summary: The Party's distributed reconstruction of Vara has reopened the closed inheritance.
    synopsis: >-
      The eclipse reaches Totality and stops. The Party's distributed reconstruction has reopened the closed inheritance, and five simultaneous fronts now open in the Colony actually established by play.
  - key: stopped
    when:
      - path.the-reading-is-stopped
    summary: The Book has rejected Vara's second Reading; she is not Forgotten.
    synopsis: >-
      The eclipse reaches Totality and stops. The Book has rejected Vara's resumed attempt; she is not Forgotten. Five simultaneous fronts now open in the Colony actually established by play.
status: draft
readiness:
  status: compiled
provenance:
  - doc: Campaign Outline
    heading: Session 9 — Totality
  - doc: Campaign Outline
    heading: Session 9 — Totality > Shared Totality
  - doc: Campaign Outline
    heading: The Observer Reveal
  - doc: Character Briefs
    heading: The Observer - Silas Venn > Relationship to the Party
  - doc: Character Briefs
    heading: The Observer - Silas Venn > The Manor
---
:::gm-note
**At the table:** *Totality* opens Act III **after** the eclipse has already reached Totality in :ref[The Confluence]{#event.the-confluence}. The sun has not returned. The Observer reveals himself because he has already seen what happened in the Ritual Chamber—**Vara still trying** on the stopped path, or **an empty chamber** on the successful path—and wants Darkwing to witness it. One PC remembers their Forgotten sister. An unsettling interval of relative calm gives way to the first outward signs of a catastrophe already spreading through the Colony.

**Entering question:** *When the old protection no longer holds, who will act—and who can Darkwing trust to act without it?*

**Objective:** understand what has changed, protect immediate people and evidence, and organize responses to the five simultaneous fronts.

**Board:** the Colony, not a new tactical encounter.

**Track:** the Party's location and commitments, established faction operations, and **one outcome per front**.

**Finish:** Darkwing has actionable leads and chooses what to do or delegate; the five crises continue under their own encounter rules.
:::

## Before Play

- **Confluence handoff:** Carry forward the actual hearing: testimony, injuries, detained or free people, protected or surrendered evidence, Kelda's choice, and how the eclipse began. The Observer has offered a doorway onto the Manor; Darkwing chooses whether to enter. **Totality is already here.**
- **Silas:** Review :ref[Silas Venn]{#npc.silas-venn} and the Manor map as the Party left it. Know which annotations Darkwing traced, whether it discovered Marek's contribution, and whether it energized an OCC record. **He has already been inside the Ritual Chamber during this crisis.** What he saw there motivates his first direct meeting with Darkwing. He did not manufacture the Colony or cause the eclipse.
- **Vara — stopped Reading:** Know what the Party actually allowed, witnessed, or interrupted at the second Reading. If she reached its end, prepare the open Book and the repeated attempts to write her Name. Silas offers **one doorway to let Darkwing see her for itself**; he is not a general-purpose evacuation or travel service.
- **Vara — successful Reading:** Remember what each PC genuinely recovered at the Confluence. **Prepare the empty Ritual Chamber:** Silas has verified that no new Reading accompanied the eclipse. Vara's recognition does not make her an ordinary, living fifteen-year-old again. Do not replay her return or require another check to recognize her.
- **The sister:** Identify the selected PC and the established Name of their Forgotten sister, if known. Prepare no invented appearance, childhood, or private scene. The player supplies the specific memory. If her authentic Engram was discovered at EGRESS, that record can corroborate the returned relationship; discovering it was not required.
- **Concurrent operations:** For each of the five fronts, note the faction's actual available people and Assets, what is already happening, and a **credible fictional deadline**. Use :ref[Act III Front Outcomes]{#rule.act-three-fronts}; do not create another citywide clock.

### Table Components

- An overview of the Colony, optionally with five front cards. **Reveal each card only when the Party has a credible lead**, not all five by default.
- A roster of available faction champions, communications, and commitments. One person or resource cannot be assigned to two incompatible operations.
- A single front tracker (**Pending / Stable / Damaged / Lost**) with its existing Finale Pressure contribution. Local encounters own their own maps, miniatures, cards, and combat rules.
- Optional: the annotated Manor map and a note of the selected PC's established sibling relationship.

## How to Run This Event

1. **The Observer has something to show.** Pick up where *The Confluence* ended. Silas introduces himself beside the Manor map. He has already visited the Ritual Chamber, and what he found is **why he stopped observing and came to Darkwing**. Allow brief questions; don't deliver his larger thesis.
2. **Open the Chamber door.** On the stopped path, Silas shows them Vara still trying to make the Reading work. On the successful path, he shows them **an empty Ritual Chamber under an unmoving eclipse**—no Keeper performed a new Reading. The Party may decline his doorway or investigate by other means. Neither scene offers a cure.
3. **Let the darkness settle.** Give the Colony a short interval of unnatural but functioning calm. Darkwing can talk, regroup, check on a person, or decide where to go. Do not rush into five alarms.
4. **Return a relationship.** A selected PC remembers their Forgotten sister on **either branch**. Give the player the specific memory and emotional response; a roll, if used, measures detail, not whether the relationship exists.
5. **Let the first contradiction surface.** Show a second, independent sign of returning Recognition reaching the world beyond Darkwing. This is a spreading failure of the old closed system, **not a spell activated by the PC remembering someone**.
6. **Deliver the first real alarm.** Make **one** front's danger concrete, with a person asking for help and an action the Party can take. Pause for Darkwing's response before bringing news of another front.
7. **Reveal an expanding emergency.** Stagger further reports, including what is *not* being reported. The Pilgrim Quarter's silence becomes conspicuous later; the Witnesses' organized response may initially sound like a problem under control.
8. **Ask for commitments.** Darkwing may go itself, divide its efforts, negotiate with factions, or send capable delegates. Establish **who, with what capability, to do what, by when**. State the limits and the known stakes before a deadline expires.
9. **Hand off to the fronts.** Preserve the choices and begin whichever relevant front or other action Darkwing pursues. The other crises are happening concurrently and do not wait for a visit.

**GM emphasis:** Keep the camera on Darkwing. Silas gets a short introduction, not a monologue; Vara gets to speak for herself; the sister's moment belongs to the player. Then put a real decision in front of the Party. **Totality is the condition; the people and factions supply its clocks.**

## The Doorway — The Man Beside the Map

*The Confluence* ends with a threshold opening onto the candlelit Manor and the Observer saying that it is time to meet. **Do not repeat the eclipse or a second dramatic invitation.** If Darkwing goes through, begin here. If it refuses, Silas can answer a few questions from the threshold before letting the Party continue into Totality; he does not force them inside.

:::read-aloud
The Manor's dining room is exactly as you remember it. The map is spread across the great table, with every line and mark you left upon it still in place. A notebook lies open beside it.

The man waits until you've had a moment to look around.

**SILAS:** “Silas Venn. I've been watching you.”

He glances toward the darkened windows.

**SILAS:** “I've studied this Colony for a long time. An extraordinary place. A completely isolated, self-contained system. The phenomena here has produced some truly fascinating social structures, and the wider implications are something I am genuinely excited about.”

He returns his attention to you.

**SILAS:** “But I digress. You need to see something.”

He closes his notebook and opens another door. Through the door, impossibly, is the Ritual Chamber.
:::

### What Silas Will Answer

Give Darkwing room to question or accuse him. **Use one response at a time; don't deliver this table as a speech.** His manner is attentive and precise, not smug, prophetic, or deliberately obscure.

| If Darkwing asks… | Silas can say… |
|---|---|
| **Did you make the Manor map?** | “Yes. Though not all its marks are mine.” He can identify his own work and acknowledge other hands without claiming to remember the people whose identities were erased. |
| **Have you been following us?** | “Watching, yes. Not directing.” He can name an actual choice Darkwing made and a consequence it surprised him with. |
| **Did you create the crisis?** | “No. The Colony was here long before I came to study it. And the eclipse has surprised me as much as it has you.” |
| **Why reveal yourself now?** | “Because I've seen what happened in the Ritual Chamber. You need more than my account of it.” He offers the doorway without demanding that they take it. |
| **What do you want from us?** | “First, I want you to see the Chamber. After that? You aren't bound to the answers these institutions inherited. I think what happens next will depend greatly on what you choose.” |
| **Who made the other corrections?** | He kept an unfamiliar cartographer's marks after the person's Reading. If Darkwing has identified Marek, Silas can acknowledge the evidence: “I kept his corrections. I cannot remember the man who made them.” Don't confer the missing biography automatically. |
| **Was the damaged OCC code an instruction?** | “You put one of those records into the Core?” Let him hear what actually happened. He marked an unresolved anomaly, not a request for an untested full-power experiment. |
| **Can you fix this, or take us everywhere?** | He does not claim a cure or become a transportation resource. He can **offer to show them one immediate consequence**. What the living do with it remains theirs. |

**Do not reveal yet:** Silas's complete institutional thesis, his origin or possible identity beyond Silas Venn, a prescribed solution for the Book, or a guarantee that Darkwing can save the Colony. His interest in the Party is real; his refusal to become responsible for the crisis is a blind spot the players may eventually challenge.

::::branch{when=path.the-reading-is-stopped}
## Vara — The Name That Will Not Take

Silas went to the Ritual Chamber before introducing himself. If Vara completed her second Reading, **he found her still at the Book**, trying to make the promised result happen. Rather than deliver a report about a girl he does not know, he has come to the people who do know her.

**SILAS:** “She's still there. She's been trying to make it work. I thought you should be the ones to go to her.”

He opens an ordinary-looking Manor door directly onto the **Ritual Chamber**. This is a chance to *see* what happened, not a general promise of transport or a mechanism for removing Vara without her consent. If the Party declines, he tells it plainly what he witnessed. If the PCs have already reached Vara by their own route, use the description at their actual arrival.

:::read-aloud
The door opens onto the Ritual Chamber.

At the podium, the Book of Names lies open. Vara stands before it, a pen gripped tightly in her hand. Across the final page her name appears again and again, spilling into the margins. The careful lettering grows smaller, then uneven. Fresh ink stains her fingers.

She doesn't look up at first.

**VARA:** “I did it.”

She looks at the Book, then at you. Her cheeks are wet.

**VARA:** “I read them all. I wrote my name. I did everything they told me.”

She swallows.

**VARA:** “Why isn't it working?”
:::

**Give Vara and Darkwing the scene.** They may comfort her, ask what she remembers, examine what the Book actually permits, challenge her decision, or simply stay. She knows she completed the Reading and remains present; she does **not** know the whole reason the old transfer failed. Repeating her Name is an exhausted attempt to make the promised answer happen, not a new ritual procedure that will eventually work if the Party waits longer.

When frightened, Vara becomes quiet and direct. She is not a mouthpiece for the campaign's philosophy. The Party may offer her a way out, but she must choose whether to take it. **Silas does not carry her away or settle that choice.** If Darkwing remains in the Chamber, continue the next shared beats there; there is no requirement to return to the Manor.

:::gm-note
**If the second Reading did not actually complete:** Honor the Confluence outcome and any credible PC interruption. Adapt the open Book, Vara's words, and her present location to what occurred. Do not retroactively declare her Name written merely to obtain this read-aloud. The eclipse and city emergency already exist; preserve the uncertain consequence honestly.
:::
::::

::::branch{when=path.the-reading-succeeds}
## Vara — Remembered, Not Returned

There is **no new Reading** and no living Vara waiting in the Ritual Chamber. At the Confluence, Gressa's genuine recognition met Darkwing's surviving relationships and restored their awareness that Vara existed. Preserve each PC's actual memories, promises, uncertainties, and any evidence it protected.

Silas has already visited the Chamber and found it **empty**. That is why he has come to Darkwing: the eclipse reached Totality without anyone attempting the ritual that was supposed to govern it.

**SILAS:** “I was in the Ritual Chamber when the shadow came. There's something you ought to see.”

He opens a Manor doorway onto the Chamber. If Darkwing accepts, read:

:::read-aloud
The Ritual Chamber is empty.

The Book of Names rests on its podium beneath the high dome. Nothing stirs around it. No Keeper stands at the pages; no voice is reading the Names.

Through the windows above, the sun remains a perfect black circle.

Silas stands aside, letting you look.

**SILAS:** “No one touched the Book. There was no Reading.”
:::

Let the Party examine what it can, respecting the Book's existing protections. Silas may ask what Darkwing remembers of Vara, but **he does not prompt another memory test, explain her as his own creation, or give her an ordinary living body**. If the Party declines the doorway, he states his observation directly. The return of Recognition is a relationship among people and surviving Weight, not a performance Silas can repeat on command. Move to the shared stillness once the exchange has served the players.
::::

## The Stillness — A City Holding Its Breath

Totality has already darkened the sky, but **the wider catastrophe does not erupt in one simultaneous cutscene**. Give the moment a little room. The Colony is frightened and still functioning. The period may last long enough for a conversation, an urgent visit, or a short regrouping; it is not a guaranteed safe rest or a fixed interval on a new clock.

:::read-aloud
The darkness has stayed.

Lamps burn in windows that should be filled with afternoon sunlight. A few people are making their way home, looking back over their shoulders at the black circle overhead. Guards guide a wagon through the street. Somewhere, a shopkeeper is still arguing over the price of a sack of grain.

The river flows on.

For a little while, that is almost the strangest part of all. The world continues as though it has not noticed what has happened to the sun.
:::

**Let the players act.** They may ask Silas more, stand with Vara, seek a missing ally, send a message, check a Source, or head toward an institution. Answer immediate practical questions honestly. People can be helped before a front is formally introduced; such help matters, but it does not automatically score a whole front as Stable.

## The Sister — Someone Who Was Always There

This is **one shared Act III beat on both Reading branches**. Select the PC whose sister was Forgotten. The return may happen at the Manor, in the Ritual Chamber, on the street, or wherever play has taken Darkwing after the eclipse. The important facts are **the relationship is genuine** and **the return is not the cause of the catastrophe**.

**Before reading:** Use the sister's established Name if it exists; otherwise leave it for the player's established history rather than inventing one. No prior access to EGRESS's authentic catalog is required. Ask for a memory check only if one was already used for this kind of recovery; set it at the deliberately accessible difficulty established in play. **Everyone involved in the recalled relationship knows it exists; the roll measures clarity and detail, not permission to remember.**

:::read-aloud
You, [Selected PC], are suddenly aware of something.

It's something you've always known, but it feels like the first time you've realized it was there. Like a door in a house that's always been shut.

The door in your mind opens, and you already know what you're going to find there, because you've been there so many times before.

You remember her.

You remember [your sister].
:::

**Turn to the selected player.** “What's one ordinary moment you remember with her?” Let the player give the Name, place, gesture, or private detail they have established or wish to author. Don't supply a surprise biography. The PC need not remember an entire lifetime, and remembering a person is not a claim that the person has returned in the flesh. If the Party possesses her EGRESS record, it may now have a deeply personal way to understand that evidence.

:::secret
**Why this can happen:** The closed Keeper inheritance is already reconnecting to relationships outside the Book. Gressa's recovery of Evin and Darkwing's recognition of Vara were earlier signs of the same spread. This sister is **not a uniquely powerful Source**, and her sibling has not endangered the Colony by loving or remembering her. This is the most intimate *observable* threshold of a distributed process already underway—not a magical command word or a new Source Transfer initiated by a PC.
:::

## The First Contradiction

Give the player's returned memory a moment before shifting attention outward. The immediate sequel should be **small and independently occurring**, not a blast that implies the sister caused it.

:::read-aloud
From somewhere nearby comes a voice calling a name, then calling it again—this time with startled recognition.

Another voice answers. For a moment they speak over one another, trying to agree about someone neither expected the other to remember.

Under their feet, the outline of an older street briefly shows through the stones: a curb where there is no curb, a line of paving that runs straight through a newer wall.

Then the sound of the voices carries on into the dark.
:::

**GM meaning:** Recognition is spreading beyond Darkwing, while incompatible remembered places and relationships begin imposing pressure on the physical Colony. This may be the first local contradiction the Party observes, **not the single triggering event for all five fronts**. Adapt the example to Darkwing's actual location; do not create a required sixth encounter or make an incidental passerby the Source of a new boss fight.

## The First Alarms — Not All at Once

The five fronts are **already developing simultaneously**. The Party learns about them through sound, witnesses, messengers, missing contacts, and its own movement. Choose one **credible first report**, give a real decision, and introduce the others as information reaches Darkwing. Do not have five messengers deliver a synchronized list at the Manor table.

:::read-aloud
A bell rings somewhere far away.

It sounds once, then again, then keeps ringing. You cannot place it at first. The sound seems to come from the old, ruined quarter of the city.

A few people stop in the street to listen.

Then another sound rises from a different direction: shouting, urgent this time. Someone is running toward the main road, calling for a guard.
:::

**If Old Town is not the first visible lead**, substitute a concrete sound or witness from the front the Party is actually positioned to hear. The bell is an option, not a mandatory first destination or a supernatural instruction.

### The Five Fronts — GM Report Menu

| Front | What Darkwing can first learn | What is not yet obvious |
|---|---|---|
| **:ref[Sunny]{#encounter.sunny} — Shattered / Old Town** | A bell sounds from ruined streets where no one should be ringing it; black shapes and old buildings are appearing among the graves. | Tom's relationship to Sundara and the correct response to the mass reconstruction. **Sundara is not a Keeper.** |
| **:ref[The Breach]{#encounter.the-breach} — EGRESS** | Frames and staff are fighting a containment emergency at **Occlusion Containment**. A runner seeks reinforcements or warns people away. | The brood, the containment machinery's hidden history, and which abilities the Institute can preserve. **This is not the Engram Vault.** |
| **:ref[Milltown]{#encounter.milltown} — Dawn** | People are being swept through dry streets by a force no one can see. Dawn evacuation teams are mobilizing. | The Floodwarden's historical duty and the true operating pattern of the waterless flood. |
| **:ref[The Tangled Web]{#encounter.the-tangled-web} — Witnesses** | The Hall of Remembrance has sealed access to part of its archives. Celia's defenders are holding a crisis around the Ledger. | The Weaver's deception, the genuine heirlooms, and its new object. An organized defense can initially look successful. |
| **:ref[The Open Door]{#encounter.the-open-door} — Cult** | **No comparable alarm.** Pilgrims enter Pilgrim's Rest, but expected messengers and travelers stop returning. | The whole quarter's gathering and the Welcome that does not let anyone desire departure. Silence is the first evidence. |

**Pacing the information:** Give the Party one actionable report, then time to answer it. Introduce a second through a different channel or an observable development. Others become known through actual contact, scouting, or overdue replies. By default **The Open Door** grows conspicuous after roughly one other front's worth of activity; if Darkwing checks earlier, honor the earlier state rather than declaring the quarter empty already. The Hall's quiet organized defense need not be presented as another immediate alarm.

## Directing the Response

Darkwing cannot be in five places at once, and the Colony's people do not become helpless when the Party looks away. Let the characters choose whether to intervene personally, divide their attention, send credible allies, preserve evidence, redirect resources, or take another meaningful action.

For each proposed response, establish:

1. **Who** is actually available and willing to go?
2. **With what** people, knowledge, Asset, or capability?
3. **To do what** concrete task, in which front?
4. **By when** must it happen, and how will Darkwing learn the result?

A delegate must have the ability and resources to attempt the job; an ally's goodwill is not a guaranteed Stable result. Apply the faction's current goals, Relationship, and actual conditions. A person cannot be in two places at once. A previously Lost or damaged Asset does not reappear because a useful front has started.

**Make time legible:** Announce a meaningful fictional threshold before a deadline passes—a last evacuation cart leaving, a containment shutter failing, a courier overdue. During a local encounter, resolve its own rounds and rules; do not silently subtract invented citywide turns. Keep the outcomes and operations that actually happened.

### One Outcome Per Front

Use :ref[Act III Front Outcomes]{#rule.act-three-fronts}. **A front's outcome is already its associated Asset status, finale capability, and Finale Pressure contribution**; don't score those separately.

| Resolved front | Finale Pressure | Capability in :ref[The Burden]{#encounter.the-burden} |
|---|---:|---|
| **Stable** | **+2** | Full |
| **Damaged** | **+1** | Reduced |
| **Lost** | **+0** | None |

**Pending** fronts contribute no current Pressure and continue developing. At **5 Finale Pressure**, finish the **current scene** before beginning :ref[The Burden]{#encounter.the-burden}. If an established terminal deadline forces collapse sooner, bring the finale forward with the capability the Colony actually preserved. **Perrik/Aspis and Kelda/Order are independent, relationship-led contributions—not extra fronts or Pressure sources.**

## Outcomes and Handoff

*Totality* ends when Darkwing has enough real information to choose a response and the GM has recorded the commitments that are already underway. It does **not** require the Party to attend a particular front, solve an extra mystery about Silas, or wait until all five crises are publicly known.

**Record:** the Party's location and whether it accepted Silas's invitation; what Silas disclosed and what remains unanswered; Vara's actual condition and wishes (stopped path); the returned sibling relationship and any player-authored memory; immediate people helped; first reports and what Darkwing believes; delegates, resources, communications, deadlines, and ongoing faction operations; and the first front Darkwing elects to approach. Carry existing Confluence custody, consequences, and injuries unchanged.

The five encounters own their tactical procedures and final outcomes. :ref[Act III Front Outcomes]{#rule.act-three-fronts} owns the shared front progression. No separate *The Observer* or *Eclipse* event needs to intervene between this page and the front encounters.

:::design
**Consolidation:** This page replaces the former **The Observer → Eclipse → Totality** sequence. *The Confluence* owns the **onset and completed Totality** of the eclipse and Silas's invitation; this page owns the meeting, branch-specific immediate consequences, shared sister-memory return, the initial calm, and staggered activation reports. Remove the sibling's full memory-return narration from the successful branch of *The Confluence* when linkages are updated; keep Vara's recognition there. In either branch, the sibling's return **does not cause** the catastrophe.

**Silas's reason to appear:** He has already visited the Ritual Chamber. On the stopped path he found Vara still trying to finish the Reading; on the successful path he witnessed that no Reading occurred. **Showing that evidence to Darkwing is why he stops watching from a distance.** His offered doorway is not a way to bypass the front encounters or a promise of universal transport. His larger institutional question, origin, and eventual choice to participate remain unresolved.

**Five fronts:** All fronts are concurrent; their reports are staggered. One outcome per front = Asset status = finale capability = Finale Pressure (+2/+1/+0), with no additional global crisis clock. Front encounter documents, faction goals, and the application own specific timing and consequences.
:::
