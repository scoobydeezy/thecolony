---
# yaml-language-server: $schema=../../../schemas/event.schema.json
id: event.the-confluence
slug: the-confluence
name: The Confluence
summary: Darkwing runs out of time as the factions' partial answers collide.
function: Act II Climax
synopsis: >-
  Darkwing has time to deeply pursue only some of the Manor's leads. The factions it does not visit continue acting anyway. Their goals advance, rivalries harden, and partial solutions move from theory into action until investigation is overtaken by a crisis shaped by the Colony state Darkwing has created.
part: part.act-2
chapter: convergence
order: 1
leadsTo:
  - to: event.the-observer
    thread: thread.the-observer
variesBy:
  - branch.the-reading
variants:
  - key: succeeds
    when:
      - path.the-reading-succeeds
    summary: Vara's surviving pieces become coherent enough that the Order moves to separate them.
    synopsis: >-
      The Party has had time to deeply pursue only some of the Manor's leads while every unvisited faction continued advancing its own goals. The Order has been watching the Party and understands the danger of what recreating Vara might do. His Prominence recognizes the Party as a second distributed anchor for the forgotten Keeper. The Order launches an emergency Closure intended to separate people, evidence, objects, and mnemonic resources before the reconstruction becomes complete. Other factions intervene according to the goals the Party has helped or hindered, turning the operation into a collision of partial solutions.
    links:
      - npc.serevan-ilvar
      - npc.kelda-varruk
  - key: stopped
    when:
      - path.the-reading-is-stopped
    summary: Every faction has an answer for Vara, and several try to impose theirs at once.
    synopsis: >-
      The Party has had time to deeply pursue only some of the Manor's leads while every unvisited faction continued advancing its own goals. Vara remains both a political symbol and the living focal point of an interrupted ritual whose burden has not been resolved. The Order, Dawn, EGRESS, Witnesses, Shattered, and others act on incompatible ideas about what should happen to her and to the Colony. Their operations collide according to the goals the Party has helped or hindered, while Vara pursues her own priorities rather than waiting to become someone else's solution.
status: draft
readiness:
  status: compiled
provenance:
  - doc: Campaign Outline
    heading: Session 8 — The Confluence
---
:::gm-note
**At the table:** *The Confluence* is Act II's climax. The factions' partial answers move from investigation into action and collide around the person or Asset under greatest pressure. Show those operations in motion rather than a debate, and give time to what the Party does inside them.

**Entering question:** *When every faction acts on its own answer at once, what will the Party protect?*

**Objective:** preserve people and meaningful evidence while incompatible institutional answers collide. **Preparation:** give each present actor a concrete objective, method and red line. **Trigger:** Darkwing knows enough to recognize the conflict, several factions are implementing partial answers, and branch pressure makes collision unavoidable. Two completed routes are a pacing expectation, never a gate.
:::

## Before Play

- **Collision:** Use what the application and your own notes hold from Act II to select the actual collision.
- **Faction actors:** Write one immediate demand, one concrete action already underway, and one thing each participating faction will not willingly surrender. Bring two or three spokespeople into focus; other institutions can act through orders, staff, or absences. Do not conjure every faction leader into one room regardless of campaign state.
- **Materials:** No map, miniatures or props are needed.

## The Assembly

Faction projects have become actions. Choose the person or Asset under greatest actual pressure, drawing participants from progressed goals and direct play.

:::read-aloud
Someone has covered the ordinary business on the Assembly's table with new papers. A messenger waits for a signature before leaving. Another has returned without the person they were sent to fetch. Outside, work is already being done in the names of decisions the room has not yet agreed to make.
:::

Use this in the Assembly, or adapt its concrete work to the established collision site. Julian offers a publicly legible victory; Miriel asks who will carry out the promise; Veyra wants authorization for an operation she considers ready; Celia wants endangered evidence secured. Give an available representative a short demand, then ask the Party what it does. This is a scene of competing actions, not a round of faction manifestos.

On the stopped path, preserve the authored second Reading while Darkwing is in the Assembly. Report what an actual witness could know: Vara completed it, wrote her Name, and remained present. Do not tell the Party she chose freely if she was manipulated or taken. Her own account follows when they reach her. The eclipse begins here, before Silas's complete reveal.

On the successful path, show Closure through its practical instructions: separating companions, impounding records, or restricting access. Serevan speaks quietly: **“Leave the records here. You will need to remain apart for a time. I am sorry; I cannot permit this to continue.”** Kelda verifies the people and exits affected before carrying out or refusing her orders. Her decision follows the actual relationship, not an automatic redemption beat.

**Record before leaving:** custody, specific losses or preserved evidence, agreements, and who is still free to act. Enter established changes as session Events; defer unresolved played confrontations rather than accepting an app outcome to finish the scene. Silas's threshold offers a transition to the Manor, not a rescue that undoes these results.

### An Old Familiarity

Use this only if :ref[Maelyn]{#npc.maelyn} and :ref[Serevan]{#npc.serevan-ilvar} are actually present. Their shared history belongs to their character entries. Give it one small interruption in the public business, not a separate compulsory scene.

Serevan clears the chair beside him before Maelyn reaches the table. She notices, then takes a place where she can face the room. **“Maelyn. I had hoped you would come.”** **“So had I. Tell me what you've ordered.”** Neither explains the familiarity to an audience.

If the actual dispute concerns keeping someone under protection, Serevan can say **“For now, they remain where we can protect them.”** Maelyn answers **“Have you asked whether they will stay?”** He replies to the practical objection; she follows through on it. Let the present decision carry their old disagreement. Do not add a custody order merely to deliver these lines, or let old affection settle the Party's dispute.

If Tarn accompanies her, he notices the prepared chair and then looks to Maelyn: **“Want me wiv you?”** He follows her answer. No possessive challenge, comic jealousy or speech explaining her past is required. If she asks for privacy, he gives it.

If questioned afterward, either can acknowledge that they were close and disagreed about how to care for people. Neither owes the Party a complete private history. If one is absent, omit the exchange; their past does not summon them into the Assembly or require a substitute to reveal it.

## Stage the Collision

Use :ref[the Colony Turn]{#rule.colony-turn} and actual campaign state. Show the operation in motion—custody, seizure, relocation, Closure or an attempted Reading—rather than convening seven speakers for a debate. Allies can act independently. Central NPCs retain choices the Party did not authorize.

:::branch{when=path.the-reading-is-stopped}
Vara is a living person whom the factions have begun treating as proof. She may return to the Book willingly, be persuaded, manipulated, or taken; none is mandatory. Her second Reading happens **while the Party is in the Assembly with the rest of the factions**: they are not there to interrupt it. She completes it and writes her name, and **the Book rejects the attempt**: she is not Forgotten and the eclipse does not move. The resumed Reading’s eclipse begins during the Confluence, before the Observer’s full reveal. Do not replay the Act I transfer to force branch convergence.

A normal threshold can open into the Manor, with Silas waiting. Treat this as the authored transition, not evidence that Silas secretly caused every phenomenon.
:::

:::branch{when=path.the-reading-succeeds}
Darkwing’s reconstruction carries Vara as a distributed second anchor. Serevan initiates Closure: separate people from one another and from objects, engrams or records that sustain the reconstruction. Kelda’s role follows her actual relationship and availability. The diagnosis can be correct while the coercive remedy repeats the original injustice. Preserve enough of Vara’s pattern for the surviving anchors to converge at the Manor. The eclipse begins **after** the Observer reveal and the Party’s truthful acknowledgment of the relationship.
:::

## Outcomes and Handoff

:ref[The Observer]{#event.the-observer} holds the complete reveal and ends Act II on both paths.

### Resolution

Record who has custody of people, evidence and Keystones; which goals changed; what Vara actually chose; and the state of any threatened Asset. Do not award a universal faction reconciliation simply because Darkwing survived the collision.

:::design
The stopped-path rejected Reading follows the latest explicit user ruling recovered from Campaign Narrative Outline. It overrides the older export’s suggestion that the Book accepts a portion. User ruling, 2026-11-19: the second Reading happens while the Party is in the Assembly with the factions, and they do not interrupt it.
:::
