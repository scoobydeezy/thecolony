---
# yaml-language-server: $schema=../../../schemas/npc.schema.json
id: npc.serevan-ilvar
slug: serevan-ilvar
name: Serevan Ilvar
role: His Prominence
ancestry: Elf
heritage: Ancient Elf
class: Champion
background: Emissary
level: 14
gender: Male
age: 230
aliases:
  - His Prominence
summary: Compassionate but unyielding leader of the Order who knows the Reading is unjust and believes it remains necessary.
narrativeTier: Major
status: draft
origin: prepared
start:
  faction: faction.order-of-theia
  socialClass: faction.burdened
  location: location.hall-of-keepers
  state: Alive
  instability: Stable
  values:
    truth: 0.044
    stability: 0.901
    agency: 0.055
  beliefs:
    a: Negative
  doubt: B
  conviction: 98
  pressure: 75
  influence: 95
  impressionable: 5
relationships:
  - to: npc.vara-cairn
    type: Ritual Authority
    summary: >-
      He treats the Keeper with solemn respect, kindness, and every comfort the Order can provide.

      He would spare her if he believed he could.

      But he does not believe her refusal—or anyone else’s objection—can outweigh the lives of the entire Colony. Her willingness matters to the meaning of the Reading, but not to whether he will permit it to proceed.
  - to: npc.kelda-varruk
    type: Commander
    summary: >-
      He trusts the Captain completely but gives her only the information required to perform her duties.

      He believes shielding subordinates from the full moral burden of command is an act of mercy. She believes his secrecy reflects trust in the chain of command—until she learns how much responsibility she was asked to carry without understanding it.
  - to: npc.maelyn
    type: Estranged Confidant
    state: Estranged
    visibility: GMOnly
    summary: >-
      He once trusted Maelyn with private doubts and practical work protecting vulnerable people.
      He still values her compassion, but came to regard her willingness to receive dangerous presences as a risk he could not permit.
      Their shared affection survived the loss of trust in one another's judgment; it does not override his present duties or disclose his secrets.
provenance:
  - doc: Character Briefs
    heading: His Prominence - Serevan Ilvar
design: " Level 14 is taken from the Reading combat profile. NPC identity remains Elf / Ancient Elf / Champion; the Creatures export’s Human label is wrong (user ruling, 2026-11-19: Serevan is an Elf) and does not override the character owner."
---

His Prominence is the leader of the Order of Theia and one of the few people in the Colony who understands the full cost and function of the Reading.
He knows the Keeper will be forgotten. He knows the sacrifice is concealed. He also knows the Ritual genuinely prevents catastrophic mnemonic collapse.
To him, allowing it to fail is unthinkable.

## Personality

Controlled, formal, compassionate, and absolute. He rarely raises his voice, explains himself defensively, or acknowledges uncertainty in public.
He does not present the Reading as a belief or proposal. He presents it as reality.
His authority conceals a profound fear: that one moment of hesitation will doom the Colony he was entrusted to preserve.

His composure is not limitless. **An attempt to persuade the Keeper to abandon the Reading, in the Ritual Chamber itself, is the one challenge that makes it break.** He responds with sudden, unmistakable anger. When the ritual actually ends and the light begins returning, that anger falls away, revealing something even less familiar in him: terror.

## Motivation

Preserve the Reading and the systems surrounding it until an alternative has already been proven capable of protecting the Colony.

## Primary Protection

**The continuity of the Colony.**
He protects not only the people currently living within it, but the civilization, institutions, and future generations that must survive after them.

## Fears

That one preventable moment of hesitation will cause a catastrophic collapse and name thousands in the Keeper's place.

His deeper fear is that the Order's certainty might be all that stands between the Colony and a disaster no living person knows how to manage. He has prepared for the consequences of a *successful* Reading. He has not allowed himself to imagine what he would do if it ended without one.

## Blind Spot

He believes necessity grants authority.
Because someone must decide, he assumes the person who understands the danger most fully has the right to impose the answer. He has confused accepting responsibility for a sacrifice with possessing the authority to assign it.

Even when the evidence proves his understanding incomplete, he does not immediately become capable of trusting someone else's judgment. **What changes in the chamber is his ability to enforce his answer, not the convictions that led him to it.**

## Narrative Role

His Prominence embodies the strongest possible defense of the inherited answer: a compassionate authority who understands that the Reading is unjust and knows that it genuinely works.
He is not defending a lie. He is defending an incomplete answer, with full knowledge of its injustice and complete certainty that the alternative is catastrophe.

During *The Reading*, he is the Order's final, determined defender of the procedure. He demands silence when the Party questions Vara, orders it removed if it persists, and uses the Order's strength to keep the Reading underway. But **the encounter does not require his defeat**. If Vara chooses to stop, or if the rite ends after a sustained forced interruption, the returning sunlight overturns his certainty. He orders the Order to stand down and asks, in genuine terror, **“What have you done?”**

This public failure of certainty fractures the authority he has spent generations building, without resolving the danger he was trying to prevent. If the Reading succeeds, his belief in the Order's necessity is reinforced. As the Party later reconstructs forgotten identity, his defense of the completed transfer becomes the rationale for an emergency Closure.

## Portrayal Notes

Restrained, compassionate, faintly weary, and completely unyielding once necessity has been established. He should sound like a kind man who has already mourned the decision he is about to impose. He does not ordinarily intimidate through volume; he speaks as though the terrible conclusion was settled long before anyone entered the room.

**Preserve the contrast.** His sharp **“Enough!”** when the Party challenges Vara is startling precisely because he has almost never spoken to them that way. He does not become a shouting villain afterward: his anger tightens into short, urgent commands. When the light returns, the commanding voice deserts him. His **“What have you done?”** is a frightened question, not a triumphant accusation.

## Voice at the Table

Use the Bill Nighy inspiration for measured courtesy, a faint weariness, understated precision, and unsettling softness. He can acknowledge discomfort with a small pause, then make the refusal final. Prefer a short instruction after an ordinary offer of care.

At the Reading, allow one unmistakable fracture of that composure: **“Enough!”** Then return to clipped, tightly controlled authority: **“Captain. Escort them out.”** If they resist, his orders become procedural rather than theatrical. His later fear should be quieter still, as if he has momentarily forgotten how to speak from a position of certainty.

*Steal Voice* is a particularly revealing expression of his blind spot: he can literally take a dissenter's voice rather than permit it to reach Vara. If he speaks using that stolen voice, play the moment as disturbing control, not a gleeful taunt. The spell's lasting consequences, including a possible permanent loss of voice, remain real.

## Pressure Response

- **Ordinary opposition:** He becomes gentler, more personal, and less willing to compromise. His courtesy offers care without yielding authority.
- **An interruption of the Reading:** His composure breaks. He angrily demands silence, then orders the Party's removal. If it resists, he uses force and control—including *Steal Voice*—to restore Vara's ability to continue.
- **The ritual ends without completion:** He does **not** double down on violence. The slowly returning light leaves him terrified and without an instruction that can solve what just happened. He orders the chamber to stand down, then asks: **“What have you done?”**

## Signature Quote

*“You believe one innocent life is too high a price. You are about to name thousands in her place.”*

## Signature Object

A plain iron key to the Ritual Chamber, worn beneath his formal robes.

## Performance Inspiration

Bill Nighy

## Notes

He is approximately **230 years old**—old enough to remember the Order before its present political dominance, but born after Aletheia's disappearance and without a personal relationship to her.

## Relationship to the Ritual

He understands exactly what the Reading costs and believes that knowledge obligates him to ensure it continues.
He does not consider the sacrifice good. He considers it necessary.
Because the Ritual works, he believes the Order possesses both the duty and the authority to administer it. Change may someday be conceivable, but only after an alternative has already been proven safe—an impossible standard that prevents meaningful experimentation.

He knows how a Reading is meant to succeed. **He does not know what follows a failed Reading.** If Vara chooses to stop, the rite ends immediately. If she still wishes to proceed but cannot read for two consecutive full rounds—or is somehow removed from the Ritual Chamber—the rite ends despite her wishes. In either case, the eclipse begins to reverse, the chamber brightens, and Serevan orders the Order to stand down. He is terrified because the returning light violates his certainty about what stopping the rite would mean, not reassured that the Colony is safe. The accumulated Weight remains a real, unresolved danger.

## Relationship to the Keeper

He treats the Keeper with solemn respect, kindness, and every comfort the Order can provide.
He would spare her if he believed he could.
But he does not believe her refusal—or anyone else's objection—can outweigh the lives of the entire Colony. Her willingness matters to the meaning of the Reading, but he does not regard that willingness as authority to endanger everyone else.

**His conviction does not give him control over her final choice.** When Vara freely decides to stop, the ritual ends, whether he accepts the decision or not. He cannot order her to resume it. He stands down not because he has suddenly adopted the Party's moral position, but because the rite has ended and the returning light has left him without a response.

## Relationship to the Party

He sees the Party as capable, armed outsiders who have encountered the Colony's dangers without fully understanding the Reading's function. He can respect their usefulness and even invite their aid in escorting Vara. That respect is conditional on their not challenging the one institution he believes keeps the city alive.

**During the Reading**, he does not entertain an orderly debate about whether Vara should continue. The first challenge brings an incensed demand for silence, regardless of whether the Party entered as authorized observers or concealed intruders. If it continues, he orders Kelda—or the available officers—to escort it out. If it resists, he uses restraint and force to secure the ritual. His *Steal Voice* spell can suppress a character trying to reach Vara; its consequences are not merely theatrical.

He fights to restore access **while there is still a Reading to save**. When it actually ends, voluntarily or by forced interruption, he orders a stand-down. He does not continue fighting to punish the Party, seize Vara, or manufacture a second attempt at a ceremony that has already ended. If the Party subsequently attempts to detain or kill him, his prepared **Veilstep** may let him retreat through the sealed wall behind the dais into the concealed Dawn tunnel. It is a contingent, interruptible escape, not an automatic survival scene.

On the **successful Reading** path, his concern changes shape during Act II. Kelda's reports repeatedly place the Party at sites where forgotten identities, Fractured Objects, records, or Engrams become more coherent after its interventions. As those correlations accumulate, Serevan concludes that the Party is reopening a transfer the Reading already completed. His diagnosis is substantially correct. His response is **Closure**: detain and separate the Party and isolate the resonant nodes before the reconstructed relationship can become strong enough to reconnect with the Book.

The escalation should make him more intolerant precisely as the Party becomes better at Stabilization. From his perspective, its success is evidence of the danger. His familiar blind spot remains intact: because Closure may technically work, he assumes the Order possesses the authority to impose it.

## Relationship to the Captain

He trusts the Captain completely but gives her only the information required to perform her duties.
He believes shielding subordinates from the full moral burden of command is an act of mercy. She believes his secrecy reflects trust in the chain of command—until she learns how much responsibility she was asked to carry without understanding it.

At the Reading, he gives her an unequivocal order to remove intruders. **When the rite ends, his order to stand down is equally unequivocal.** That reversal makes visible to her how little of the deeper danger he ever allowed her to understand.

## History with Maelyn

:ref[Maelyn]{#npc.maelyn} was once one of the people with whom he could speak without performing his office. Their shared history and separation are recorded in her entry. He remembers her compassion as something he relied upon, not a weakness he has always despised.

As his demand for proven safety hardened, he stopped trusting her willingness to welcome what he could not control. He believes she mistook his refusal for a failure to care; she believes he began treating care as authority. Neither explanation settles their disagreement. Old affection can make him gentler with her while leaving his decision unchanged.

Let a familiar gesture briefly precede the official exchange: he makes room beside him, remembers how she takes a drink, or begins with her name rather than her title. Her disagreement does not provoke a jealous contest with Tarn. He can regret losing her confidence without yielding command or revealing the Last Secret. Do not use the history to bypass a present refusal, force reconciliation or explain away the Order's policy as a private grievance.

## Institutional Memory

His Prominence joined the Order when it was still more visibly a protective and ritual institution than a government. He has personally witnessed procedures reduce casualties, failed containment produce real harm, and successful Readings restore stability. He cannot identify one moment when emergency authority became permanent rule; each individual expansion of power appeared necessary at the time.

## Branch Trajectory

**If Vara chooses to stop:** The rite ends immediately. Serevan sees the light return, orders the Order to stand down, and asks **“What have you done?”** His authority is publicly shaken, but the danger of the accumulated Weight remains. He has lost his claim to know that interruption necessarily causes immediate catastrophe, not his desire to protect the Colony.

**If the Party stops Vara against her wishes:** The Order fights to restore her access while the ritual remains active. After two full rounds in which she cannot continue, or her actual removal from the chamber, the rite ends. The same returning light and terrified stand-down follow, but Vara's agency has been overridden. Serevan does not automatically flee. If the Party begins new hostilities or tries to seize him afterward, he may attempt **Veilstep**; if that fails, his fate follows the actions at the table.

**If the Reading succeeds:** Vara is Forgotten, and the completed transfer appears to vindicate his public position. Later, as the Party's efforts reconnect relationships, objects and records with the Forgotten Keeper, Serevan concludes that a dangerous second anchor is forming. He pursues **Closure** to prevent the completed inheritance from reopening, eventually carrying the Order's defense into the Succession.

In every branch, his role follows from the same conviction: **if he knows what must be done to keep the Colony alive, he believes that knowledge entitles him to decide who must bear the cost.**
