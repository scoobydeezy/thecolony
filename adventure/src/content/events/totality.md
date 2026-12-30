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
- **Vara — stopped Reading:** Know what the Party actually allowed, witnessed, or interrupted at the second Reading. If she reached its end, prepare the open Book and the repeated attempts to write her Name. Silas offers **one doorway so Darkwing can reach Vara and bring her back to the Manor**; he is not a general-purpose evacuation or travel service.
- **Vara — successful Reading:** Remember what each PC genuinely recovered at the Confluence. **Prepare the empty Ritual Chamber:** Silas has verified that no new Reading accompanied the eclipse. Vara's recognition does not make her an ordinary, living fifteen-year-old again. Do not replay her return or require another check to recognize her.
- **The sister:** Identify the selected PC and the established Name of their Forgotten sister, if known. Prepare no invented appearance, childhood, or private scene. The player supplies the specific memory. If her authentic Engram was discovered at EGRESS, that record can corroborate the returned relationship; discovering it was not required.
- **Kelda’s orders:** After the Order finds the Ritual Chamber empty, Serevan sends Kelda with a guard escort to recover Darkwing for questioning or custody. On the stopped path he also wants Vara found. Kelda knows the Manor through her watch reports; she does not know about the returning sister or the coming fronts. Determine how much trust she has in Darkwing, but have her arrive intending to carry out the order before the alarms change her priorities.
- **Concurrent operations:** For each of the five fronts, note the faction's actual available people and Assets, what is already happening, and a **credible fictional deadline**. Use :ref[Act III Front Outcomes]{#rule.act-three-fronts}; do not create another citywide clock.

### Table Components

- An overview of the Colony, optionally with five front cards. **Reveal each card only when the Party has a credible lead**, not all five by default.
- A roster of available faction champions, communications, and commitments. One person or resource cannot be assigned to two incompatible operations.
- A single front tracker (**Pending / Stable / Damaged / Lost**) with its existing Finale Pressure contribution. Local encounters own their own maps, miniatures, cards, and combat rules.
- Optional: the annotated Manor map and a note of the selected PC's established sibling relationship.

## How to Run This Event

1. **The Observer has something to show.** Pick up where *The Confluence* ended. Silas introduces himself beside the Manor map. He has already visited the Ritual Chamber, and what he found is **why he stopped observing and came to the party**. Allow brief questions; don't deliver his larger thesis.
2. **Open the Chamber door.** On the stopped path, Silas brings Darkwing to Vara, who is still trying to make the Reading work; **the Party can bring her back through the doorway**. On the successful path, he shows them **an empty Ritual Chamber under an unmoving eclipse**—no Keeper performed a new Reading.
3. **Let the darkness settle.** Give the Colony a short interval of unnatural but functioning calm. The party can talk, regroup, check on a person, or decide where to go. Do not rush into five alarms.
4. **Return a relationship.** The selected PC remembers their Forgotten sister. Give the player the specific memory and emotional response; a roll, if used, measures detail, not whether the relationship exists.
5. **Kelda arrives to make an arrest.** She and a guard escort reach the Manor on Serevan's orders, looking for Darkwing and, if applicable, Vara. Their arrival is a real confrontation, not an automatic detention.
6. **The dam breaks.** The distant bell, flood siren, roar and dragon interrupt the attempted arrest. Kelda sees the scale of the emergency, sets her custody orders aside and asks Darkwing to help. She knows enough to warn that the Hall of Remembrance may be especially dangerous, but not what is happening inside it. The Pilgrim Quarter remains conspicuously silent later.
7. **Ask for commitments.** Kelda can help coordinate guards, warnings and escorts; other factions can supply their own responders. The party may go itself, divide its efforts or send capable delegates. Establish **who, with what capability, to do what, by when**. State limits and known stakes before a deadline expires.
8. **Hand off to the fronts.** Preserve the choices and begin whichever relevant front or other action the party pursues. The other crises are happening concurrently and do not wait for a visit.

**GM emphasis:** Keep the camera on the party. Silas gets a short introduction, not a monologue; Darkwing can reach Vara and take her with them; the sister's moment belongs to the player. Kelda's shift from arrest to emergency command should **open choices**, not dictate which front Darkwing must visit. **Totality is the condition; the people and factions supply its clocks.**

## The Door

*The Confluence* ends with a threshold opening onto the candlelit Manor and the Observer saying that it is time to meet. The party must choose to follow him.

:::read-aloud
The Manor's dining room is exactly as you remember it. The colony map is spread across the great table, with every line and mark you left upon it still in place.

When everyone has come through, he closes the door to the living room.
:::

If the party interrupts and opens the door again here, they'll simply find the rest of the Manor. Allow them to remark at this. Silas will watch silently, but amused. Eventually:

:::read-aloud
**SILAS:** “Silas Venn. I've been watching you.”

He glances toward the darkened windows.

**SILAS:** “I've studied this Colony for a very long time. Remarkable place, really. Almost entirely self-contained. Generations of people finding answers to the same problems, building institutions around those answers...”

He gestures toward the map.

**SILAS:** “And producing some truly extraordinary results.”

He returns his attention to you.

**SILAS:** “And then you arrived to stir the pot just as it began to boil. And, while the UFO tends to see every problem as one to solve with force, you have been remarkably unpredictable. Frankly, I couldn't have asked for a better research partner.”

He pauses a beat.

**SILAS:** “But I digress. You need to see something, and we're on a schedule.”

He walks to the living room door and opens it again. Through the door, impossibly, is the Ritual Chamber.
:::

When the eclipse began again, the first thing Silas did was go to the Ritual Chamber to see what was going on. He's already seen what's inside, and now wants to show the party.

On the stopped branch, Vara has returned to complete the ritual, but it no longer works.

On the successful branch, no one is there - the eclipse began on its own, which is just as concerning.

## The Last Keeper

:::read-aloud
The ritual chamber is pitch black but for the iron candelabra along the walls and the soft light of the Manor casting long shadows through the open door. You look up at the cathedral's domed ceiling, and you can barely make out the sigil of the Order above you in the blackness.
:::

::::branch{when=path.the-reading-is-stopped}
:::read-aloud
On the central dais, in the dimness, stands Vara.

At the podium, oblivious to your presence, Vara is furiously scribbling into the Book of Names, weeping and screaming. She turns a page and writes again, tears streaming down her face. Ink stains her fingers. She screams again.
:::

Let Darkwing approach Vara. She is distraught, exhausted, and barely aware of the room, but a familiar voice or gentle attempt to reach her draws her attention. **No check is needed simply to comfort her or begin a conversation.** She may not be ready to step away from the Book immediately; let the Party speak with her instead of treating her distress as a condition to defeat.

:::read-aloud
**VARA:** “I wrote my name.”

She looks at the Book, then at you.

**VARA:** “I read them all. Then I wrote my name. I wrote my name, I did it. I made the choice, and I wrote my name.”

She swallows.

**VARA:** “Where's the light?”
:::

**Give Vara and the Party the scene.** In desperation, she's written her Name dozens of times. They may comfort her, ask what she remembers, ask her about the Book, or sit beside her. She knows she completed the Reading and remains present; she does **not** know the whole reason the old transfer failed. Her distress does not erase the fact that she made her own choice.

**Bring her home:** The approaching Order gives Darkwing a reason to leave the Chamber **with Vara**, not to abandon her there. Let a PC help her away from the podium and through Silas's doorway when they are ready; she may need reassurance, but no arbitrary skill check is required. 
::::

::::branch{when=path.the-reading-succeeds}
There is **no new Reading**. The eclipse reached Totality without anyone attempting the ritual that was supposed to govern it.

:::read-aloud
You look around to see that the chamber is completely empty.

The Book of Names rests on its podium on the central dais. Nothing stirs around it. No Keeper stands at the pages; no voice is reading the Names.

Silas stands aside, letting you look.

**SILAS:** “No one touched the Book. There was no Reading. The eclipse returned on its own.”
:::

Let the Party examine the room. The book is still open to the last page with the name "Varenya Cairn" written on it. Give the party time to react to the name and their memory of Vara.

:::read-aloud
The mysterious man regards you.

**SILAS:** “You remembered her.”

He waits for you to respond.

**SILAS:** “I don't pretend to know exactly how this works. But the Reading has always depended on the Keepers being forgotten.”

He looks toward the Book.

**SILAS:** “And you remembered her.”

A pause. He looks at the ceiling.

**SILAS:** “I don't know whether you broke something, or whether you simply tipped the scales, but the sky doesn't usually do... that.”
:::
::::

While these conversations have been happening, Serevan, Kelda, and other people have been rushing to the Ritual Chamber from the Assembly Hall. They're about to arrive.

:::read-aloud
You hear faint shouting, then footsteps growing louder from the direction of the door at the end of the chamber.

Silas turns to the door.

**SILAS:** “We'd better continue this conversation back at the Manor. I think His Prominence will have things to say about finding you in here again.”
:::

:::branch{when=path.the-reading-is-stopped}
Silas holds the impossible doorway open and glances toward Vara.

**SILAS:** “You'd better bring her, too.”

**Default staging:** Darkwing helps Vara through the doorway **with them**. She is not left in the Ritual Chamber when the Order arrives.
:::

### What Silas Will Answer

Back at the Manor, give the party room to question or accuse Silas. **Use one response at a time; don't deliver this table as a speech.** His manner is attentive and precise, not smug, prophetic, or deliberately obscure.

| If the party asks… | Silas can say… |
|---|---|
| **Who are you?** | “Merely someone looking for answers.” He doesn't expand further. |
| **Did you create the crisis?** | “No, I'm just an observer. The phenomena here is fascinating, but it is far beyond my control. I'm simply here to learn.” |
| **What's with the door?** | “I use it to observe, and ONLY to observe.” If the party challenges him by pointing out he literally just interfered: “At my discretion, I may use it sparingly when the situation calls for a heavier hand. Don't get used to it.” |
| **Is this your house?** | “Not as such. It has been a useful place from which to work and observe, but I suspect not for much longer.” |
| **Is this your map?** | “Yes. Though not all its marks are mine.” He can identify his own work and acknowledge other hands without claiming to remember the people whose identities were erased. |
| **Who made the other corrections?** | If the Party has identified Marek, Silas can acknowledge what the surviving work establishes: “I didn't know until recently, though I suspect that I once did. Marek Cairn, a cartographer who became a Keeper. I believe you know his daughter.” |
| **Why are you watching us?** | “The same reason a child throws a stone into a pond to watch the ripples. And you're a very big stone.” He doesn't explain more than that. |
| **Why reveal yourself now?** | “Generally there are strict limits on my involvement, but given the state of the sky at the moment, I thought you could use one last push.” |
| **One last push?** | “You didn't think I left out all these helpful clues by accident, did you?” |
| **What do you want from us?** | “To prove me wrong. I won't say more than that.” |
| **What was the Engram code about?** | “I tried to track down the Engram of the cartographer that helped me make this map. That partial code was my only lead.” If the party explains what they did: “You put a corrupted Engram into the Central Core? And you're still alive?” |

:::secret
Silas's origin and true identity is deliberately ambiguous. His interest in the Party is real; his refusal to become responsible for the crisis is a blind spot the players may eventually challenge.
:::

## The Quiet Before the Storm

Totality has darkened the sky, but **the wider catastrophe has not yet been triggered**. Give the moment a little room. The Colony is frightened and still functioning. The period may last long enough for a conversation, an urgent visit, or a short rest.

**Let the players act.** They may ask Silas more, stand with Vara, seek a missing ally, send a message, check a Source, or head toward an institution. Answer immediate practical questions honestly.

## The Last Straw

Under Totality, mnemonic pressure has been building. The last thing that tips the scales and causes the Colony to finally rupture is the Selected PC finally remembering their forgotten sibling.

The return may happen at the Manor, in the Ritual Chamber, on the street, or wherever play has taken the party after the eclipse. The default location is the Manor. Use the sibling's previously established name and the history prepared under [Integrating Player Characters](/docs/running/integrating-player-characters/).

Ask for a memory check only if one was already used for this kind of recovery; set it at the deliberately accessible difficulty established in play. **Everyone involved in the recalled relationship knows it exists; the roll measures clarity and detail, not permission to remember.**

::::branch{when=path.the-reading-is-stopped}
:::read-aloud
You hear footsteps coming down the hall. A moment later, Uldren and Celia Harthwright enter the room.

**ULDREN:** “Where's Vara? Have you seen her?”
:::

He and Celia have raced here from the Assembly Hall. Let the party respond.

If pressed on how he knew they would be here, he can answer by saying he saw the Manor through the doorway, but couldn't enter before the Observer closed it behind him.

Vara has barely spoken since the Ritual Chamber.

:::read-aloud
Vara sits in the corner of the room, hugging her knees. Her cheeks are stained with tears.

Uldren kneels down next to her. She looks into his eyes.

**VARA:** “Hats. I wrote my name.”

**ULDREN:** “I know, dear one.”

**VARA:** “I thought I could fix it.”

Uldren considers her a long moment.

**ULDREN:** “Mistress Vara. I have spent my life caring for Keepers. Making certain they were fed, and rested, and comfortable. Making certain they were ready.”

His eyes fall to her ink-stained fingers.

**ULDREN:** “Ready to carry what the rest of us would not.”

He takes her hands gently in his.

**ULDREN:** “But we placed a burden on your shoulders that you should never have been asked to carry alone. And I helped put it there.”

**ULDREN:** “Whatever we've forgotten, whatever we've left behind... it's time the rest of us faced it, too.”

He squeezes her hands.
:::

Turn to the selected PC with the forgotten sibling and move directly into the revelation.
::::

::::branch{when=path.the-reading-succeeds}

:::read-aloud
It's quiet.

Outside the Manor, the Colony lies beneath the blackened sun. Lamps burn along the streets, but there's no shouting. No commotion. Not even the ordinary noise of the market nearby. It's as if the streets themselves are holding their breath and praying the storm will pass.

And for the first time in a long time, there's nothing demanding your attention. No one asking questions. No one telling you what must be done.

And in the quiet, you think about Vara.

Not simply her face, or the Reading, or the moment she wrote her name in the Book.

You remember her.
:::

Turn to the players and ask them to remember a specific detail about her. Give each player an opportunity to contribute, but don't require everyone to speak.

Maybe someone remembers a terrible nickname she gave them. A particularly ridiculous cartographic argument. A moment when she insisted she was old enough to help.

Maybe someone remembers an argument with her, or something they wish they'd said differently.

And maybe someone doesn't want to say anything.

All of those are legitimate responses.

Then, turn to the selected PC with the forgotten sibling and move directly into the revelation.
::::

:::read-aloud
Looking at/Remembering Vara, [Selected PC], you are suddenly aware of something.

There's something you've always known. Something so familiar, you can't understand why you're only noticing it now.

Like a door in your house that's always been shut. And when the door opens, you already know what's on the other side.

You've been there before. So many times.

You remember her.

You remember [sister's name]. You remember your sister.
:::

**Ask the player to author a memory.** “What's one ordinary moment you remember with her?” Let the player give the Name, place, gesture, or private detail.

:::secret
**Why this can happen:** The closed Keeper inheritance is already reconnecting to relationships outside the Book. Gressa's recovery of Evin and the party's recognition of Vara were earlier signs of the same spread. This is the most intimate *observable* threshold of a distributed process already underway throughout the Colony.
:::

## The Dam Breaks

### Orders at the Door

**Default location: the Manor.** After the Ritual Chamber was found empty, Serevan ordered Closure and sends Captain Varruk to arrest the party.

Kelda knows where the Party has been staying; she approaches by the ordinary road with a half-dozen Order guards. If the party has gone elsewhere, let her find them through the watch's established contacts.

:::read-aloud
Boots crunch on the gravel outside. Several pairs, moving together.

Three firm knocks sound against the Manor's front door.

**KELDA:** “It's Captain Varruk. Ah ken ye're here. Open up.”

When the door opens, Kelda stands on the steps, a file of Order guards behind her. Her eyes take in the room, the people inside it, and the available exits before settling on you.

**KELDA:** “His Prominence sent me tae bring ye in.”
:::

**Let the party respond.** If Kelda has reason to trust them, she may admit she dislikes the order; if not, she remains professionally firm.

:::read-aloud
**KELDA:** “I like ye, but Closure's been ordered, and Ah've narry the time nor the mind tae debate it with ye. Ye're coming with me, by force, if Ah have tae.”
:::

**Do not resolve the confrontation by fiat.** Let the first alarms interrupt the demand—or an argument, a negotiation, or even an attempted detention if the Party has already escalated it. Kelda's next decision must be visible.

### The First Alarms

All at once, catastrophes erupt around the Colony. Several are apparent at once. The Party learns about some through witnesses or messengers.

:::read-aloud
A bell rings somewhere far away.

It sounds once, then again, then keeps ringing. You can't place it at first. The sound seems to come from the south, near the old ruined quarter.

Then, from the opposite direction, you hear the long wail of an emergency siren. This sound is more distant than the bell, coming from far to the northeast.

Then, you hear a deep, gutteral roar. The sound is louder and clearer than it has any right to be, as if it was coming from just above you.
:::

Let the party get outside to investigate these sounds if they aren't outside already. When they can see the sky:

:::read-aloud
A sound like a dozen cannon blasts echoes through the air. You turn to see a jet of pitch void-black fire streaming into the sky. The black flame is so dark, it almost makes the darkened sky seem bright by comparison.

The flame cuts out, and the silhouette of an enormous void-black dragon shoots into the air. The black shape absorbs all light, and its hard to see against the sky until it passes in front of the bright moon near the horizon. The dragon is enormous, larger than any you've seen before. It roars again, the sound this time seeming to come from all around you, shaking your very bones.

The dragon blasts streams of void-black fire on the Colony below it, then it turns, flying off to the north beyond the wall. In the distance, the EGRESS campus has erupted into flames, and you can see a huge smoldering hole in the northern wall.

The Colony isn't quiet anymore. Shouting and cries rise up from all directions.
:::

### The Captain Chooses

Give Kelda a moment to take in the scene. She has arrived with an arrest order and suddenly has a citywide defense emergency on her hands.

:::read-aloud
Kelda stares toward the ruined EGRESS Campus for a heartbeat. Then she turns sharply to her guards.

**KELDA:** “Right. New orders. Get word to the watch posts. Find out where the wounded are, which streets are passable, and who's still answering their signals.”

She turns back to you.

**KELDA:** “Whatever His Prominence wants with ye can wait.”

She points toward the distant sounds.

**KELDA:** “That's Milltown's flood siren, the Warden's calling for help. And that bell--that'll be the wall. Southern watchtower. And by Torag's Hammer, that prick of a Kobold let loose a dragon. Ah've not enough guards for three places at once, let alone the rest.”

Her expression hardens, but the accusation is gone from her voice.

**KELDA:** “Darkwing. Ah need yer help.”
:::

**An additional concern — the Hall of Remembrance:** Kelda knows what the Witnesses store there, and privately worries about such a hotspot of fractured objects. Use this if she is asked where else she fears trouble, or while the party considers where to send help:

**KELDA:** “And the Hall of Remembrance. All those Fractured Objects under one roof? If things are waking all over the city, that's somewhere Ah'd want reinforcements, not fewer guards.”

If **Celia is present** at the Manor, she understands the implication immediately. Her staff and the Ledger are still at the Hall. Let her seek a return route or ask for an escort.

**Return the choice to the party.** Kelda can arrange actual guard patrols, runners, evacuation assistance, or escorts within her available resources. She is setting the arrest aside in an emergency, **not suddenly renouncing the Order or guaranteeing its later cooperation**. 

Ask where the Party will go, what it needs from the guard, and what the guard should attempt elsewhere.

### The Five Fronts

| Front | What Darkwing can first learn | What is not yet obvious |
|---|---|---|
| **:ref[Sunny]{#encounter.sunny} — Shattered / Old Town** | A bell sounds from ruined streets where no one should be ringing it; black shapes and old buildings are appearing among the graves. | Tom's relationship to Sundara and the correct response to the mass reconstruction. **Sundara is not a Keeper.** |
| **:ref[The Breach]{#encounter.the-breach} — EGRESS** | Frames and staff are fighting a containment emergency at **Occlusion Containment**. A runner seeks reinforcements or warns people away. | The brood, the containment machinery's hidden history, and which abilities the Institute can preserve. **This is not the Engram Vault.** |
| **:ref[Milltown]{#encounter.milltown} — Dawn** | People are being swept through dry streets by a force no one can see. Dawn evacuation teams are mobilizing. | The Floodwarden's historical duty and the true operating pattern of the waterless flood. |
| **:ref[The Tangled Web]{#encounter.the-tangled-web} — Witnesses** | The Hall of Remembrance has sealed access to part of its archives. Celia's defenders are holding a crisis around the Ledger. | The Weaver's deception, the genuine heirlooms, and its new object. An organized defense can initially look successful. |
| **:ref[The Open Door]{#encounter.the-open-door} — Cult** | **No comparable alarm.** Pilgrims enter Pilgrim's Rest, but expected messengers and travelers stop returning. | The whole quarter's gathering and the Welcome that does not let anyone desire departure. Silence is the first evidence. |

**Pacing the information:** The first three fronts are visible emergencies. EGRESS has a hole in it, a siren sounds in Milltown, and the Bell rings in Old Town. Kelda can identify these immediate threats and raise a **plausible concern** about the Hall; she does not know its actual Wound or report a crisis she has not learned of. Let Darkwing investigate and encounter the Colony as it responds.

The Open Door is best discovered tangentially to Old Town when the party is nearby.

The Tangled Web can be discovered through a credible report, a visit prompted by Kelda's warning, or Celia's attempt to return to her staff. Do not turn the warning into automatic confirmation of its hidden encounter.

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

**Record:** the Party's location and whether it accepted Silas's invitation; what Silas disclosed and what remains unanswered; Vara's actual condition and wishes (stopped path); the returned sibling relationship and any player-authored memory; **Kelda's attempted custody order, her emergency change of priorities, the guards and escorts actually committed**, immediate people helped; first reports and what Darkwing believes; delegates, resources, communications, deadlines, and ongoing faction operations; and the first front Darkwing elects to approach. Carry existing Confluence custody, consequences, and injuries unchanged.

The five encounters own their tactical procedures and final outcomes. :ref[Act III Front Outcomes]{#rule.act-three-fronts} owns the shared front progression. No separate *The Observer* or *Eclipse* event needs to intervene between this page and the front encounters.

:::design
**Consolidation:** This page replaces the former **The Observer → Eclipse → Totality** sequence. *The Confluence* owns the **onset and completed Totality** of the eclipse and Silas's invitation; this page owns the meeting, branch-specific immediate consequences, shared sister-memory return, Kelda's interrupted custody attempt, the initial calm, and the five-front emergency. Remove the sibling's full memory-return narration from the successful branch of *The Confluence* when linkages are updated; keep Vara's recognition there. **The sibling's returning relationship is the last increment in a system already under critical mnemonic pressure, not a blameworthy act or a uniquely powerful Source.**

**Silas's reason to appear:** He has already visited the Ritual Chamber. On the stopped path he found Vara still trying to finish the Reading; on the successful path he witnessed that no Reading occurred. **Showing that evidence to Darkwing is why he stops watching from a distance.** His offered doorway is not a way to bypass the front encounters or a promise of universal transport. His larger institutional question, origin, and eventual choice to participate remain unresolved.

**Five fronts:** All fronts are concurrent; their reports are staggered. One outcome per front = Asset status = finale capability = Finale Pressure (+2/+1/+0), with no additional global crisis clock. Front encounter documents, faction goals, and the application own specific timing and consequences.
:::
