---
# yaml-language-server: $schema=../../../schemas/event.schema.json
id: event.the-confluence
slug: the-confluence
name: The Confluence
summary: The party runs out of time as the factions' partial answers collide.
function: Act II Climax
synopsis: >-
  The factions have continued moving in the background while the party pursued their leads. Their goals advance, rivalries harden, and partial solutions move from theory into action until investigation is overtaken by a crisis shaped by the Colony state the party has created.
part: part.act-2
chapter: convergence
order: 1
leadsTo:
  - to: event.totality
    thread: thread.the-observer
  - to: event.totality
    thread: thread.the-reading
  - to: event.totality
    thread: thread.the-keeper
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
**At the table:** *The Confluence* is Act II's political climax, held in the **open debating chamber of the Dawn Assembly Hall**. **Serevan Ilvar** has summoned the six recognized delegations—**Order, Witnesses, Dawn, Aspis, EGRESS, and Cult**—to confront Darkwing over escalating instability. The Shattered have **no invitation**.

**The shared hearing:** Serevan lays out the consequences of Darkwing's investigations; the Party can defend its actions, challenge the official account, present evidence, or accuse the people questioning it. The delegations already have reports from their own representatives. **Do not make Darkwing retell every adventure.**

**Stopped Reading:** Darkwing's conduct at the Reading becomes part of the accusation. While the factions argue about **Vara's fate**, she quietly leaves the Hall for the Ritual Chamber. By the time anyone notices her absence, she has had time to make the journey. Her second completed Reading fails to end the eclipse or make her Forgotten.

**Successful Reading:** Darkwing is accused of reconstructing what the Reading erased. The Assembly moves toward **Closure** of the Party and its resonant evidence. **Gressa**, escorted by an uninvited Shattered operative, recognizes forgotten Keepers—including Vara—and meets Darkwing's surviving traces of her. The eclipse begins without a new Reading.

**Entering question:** *Are these outsiders causing the Colony to come apart—or discovering what was already broken?*

**Track:** Actual incidents and faction-goal progress; testimony and evidence disclosed; changes in trust and custody; Kelda's response; Vara's quiet departure (stopped) or Gressa's intervention (successful); and what each PC does when the eclipse begins.

**Handoff:** :ref[Totality]{#event.totality}. In **both branches**, the eclipse has already begun before Silas's full revelation.
:::

## Before Play

- **Prepare the charges:** Select **two or three specific incidents** from actual play where an Incursion, damaged facility, disrupted operation, dangerous experiment, or changed custody can credibly be laid at Darkwing's feet. Note what Darkwing actually did to *resolve* the incident, too. Do not invent damage for a route the Party completed safely.
- **Check faction state:** Identify one or two currently contested people, Assets, or operations. A faction's spoken demand must follow its real goals and relationships; secret goals are not public knowledge by default.
- **Already briefed:** Veyra knows her own Vault; Celia knows her Hall; Maelyn knows Pilgrim's Rest and Tarn's account; Perrik has **already taken his Manor/Lord-Mayor problem to Serevan**. Kelda knows the Party's movements and reported incidents, **not** its private conversations. **Old Town and the Veiled House** have no firsthand Assembly delegate unless Darkwing brought one.
- **Prepare the Hall:** Six delegations face a central speaking floor. This is an **extraordinary closed hearing**: the public is not invited, and the galleries are empty. Only the delegates, necessary clerks and guards, Darkwing, and any specifically admitted witnesses attend. Keep exits and guard positions clear. What is revealed here is **not automatically public knowledge**. The **Shattered have no official seat**.
- **Stopped-path setup:** Uldren brings Vara but seats her quietly in the **rear audience benches**, not before the delegates as an exhibit. Choose her actual route to the Ritual Chamber. She slips away **early in the argument**, while attention is fixed on Darkwing and the delegates, not at the instant Uldren discovers the empty seat. If she knows the old Dawn tunnel and it is passable, she can use it.
- **Successful-path setup:** Prepare the actual reports supporting Serevan's proposed Closure. Gressa's entrance requires her survival and a credible path to remembering Evin and recognizing the wider Keeper burden. **Do not resurrect her** if previous play foreclosed this.
- **Materials:** A simple Hall seating/security sketch; two or three incident reports; any evidence Darkwing might offer; and the live faction-goal state. A tactical map is only needed if a confrontation becomes physical.

## How to Run This Event

1. **Kelda finds Darkwing.** She has watched their movements through her patrol network. Depending on trust and what they tell her, she invites them to testify or firmly conveys Serevan's summons.
2. **Serevan makes an accusation.** In the open Assembly Hall, he names **real incidents**, links them to Darkwing, and asks why instability keeps following them. On the stopped path, he can additionally accuse them of manipulating Vara's decision.
3. **Give Darkwing the floor.** Let PCs answer, accuse, withhold, present evidence, or question delegates. **Use conditional confrontations below only when triggered**; do not conduct a tour of all investigation sites.
4. **Let consequences become proposals.** The relevant faction can request records, protection, a controlled test, a restricted site, custody, or an investigation. The Party can negotiate, resist, disclose proof, or demand accountability. Let relationships determine who supports them.
5. **Move to deliberation.** The hearing becomes an argument about **Vara** (stopped) or **Darkwing's Closure** (successful). In the stopped branch, Vara has already quietly departed during the proceedings. Let enough in-world time pass for her actual route before her absence is discovered.
6. **The room loses control of the decision.** Uldren discovers Vara's empty seat (stopped), or Gressa interrupts Closure with living recognition (successful). Give the PCs room to respond and act.
7. **The eclipse begins.** Its mechanism differs by branch, but it is visible from the Assembly. Preserve arrests, evidence, allies, injury, promises, and custody; nothing is reset by the transition to the Observer.

**Pacing rule:** **One direct challenge → Darkwing answers → one relevant NPC response → Darkwing acts again.** Two NPC lines together are plenty. If the Party takes control of the discussion, stop feeding it prompts.

## The Summons — Kelda Finds Them

Kelda has had guards, runners and ordinary watch contacts monitor **where** Darkwing went and what happened afterward. She deliberately let them turn over rocks before bringing them in; she did not overhear every private conversation.

:::read-aloud
Captain Varruk approaches with two Order guards. Her eyes take in your companions, what you're carrying, and the nearest exits before settling on you.

**KELDA:** “An Assembly's been called. All six delegations. And ye. Ye're expected.”

She lets that settle.

**KELDA:** “And aye, Ah've known where tae find ye. Wanted tae see whit rocks ye'd turn over first. Ye've been busy.”
:::

**If the party reveals the forgetting of people or Keepers:** Kelda does **not** already know the truth. She takes the claim seriously enough to want it heard and tested.

**KELDA:** “Then come tell them. Ah cannae promise whit happens after. But Ah can make sure ye get heard.”

**Otherwise:** **KELDA:** “His Prominence has *requested* yer attendance. Ah'm here tae make clear whit he means by requested.” Trust and the Party's response determine whether this is an escort, a warning, or a confrontation; don't announce a completed arrest.

:::branch{when=path.the-reading-is-stopped}
**If asked why:** **KELDA:** “It concerns the wee girl. Ah cannae say more.”
:::

:::branch{when=path.the-reading-succeeds}
**If asked why:** **KELDA:** “Ah believe ye're expected tae give an account of yerselves.”
:::

## The Assembly Hall — An Accounting

:::read-aloud
Daylight pours through high windows and the lantern above the Assembly Hall, bright against pale stone and warm wooden benches. The seats rise in wide, curved tiers around an open speaking floor. Clerks have cleared petitions and routine business from the central tables, but papers still lie in stacks beside their ledgers. Beyond the main seating, a public gallery overlooks the proceedings, but the seats all are empty.

The faction representatives occupy distinct places along the lower tiers. Julian Arrett is on his feet, conferring with Miriel. Perrik Tallow has spread papers across every inch of the space in front of him, talking animatedly to no one in particular.

Celia Harthwright sits with her notes carefully ordered; Maelyn watches the room in silence. Director Veyra Kess seems more concerned with the proceedings' efficiency than their ceremony.

Order guards stand at the principal entrances and near the gallery stairs. Captain Varruk leads you to the open floor.

The raised presiding desk overlooks the entire speaking floor. Serevan Ilvar watches your approach from the Order's seats; Julian stands near the Dawn delegation. Every delegation is watching you.
:::

:::gm-note
**Presiding officer:** Serevan leads on the successful-Reading path; **Julian leads on the stopped-Reading path**, when the Order's political authority has weakened. The Hall belongs to Dawn, but a change of presiding officer does not mean the other factions have surrendered their independence. The main doors provide Gressa's entrance on the successful path. Use actual attendance if earlier play has changed it.
:::

### The Accusation

::::branch{when=path.the-reading-succeeds}

:::read-aloud
Serevan moves to the presiding desk and rises to face the speaking floor.

A man in judicial robes announces him.

**CLERIC:** “His Prominence, Serevan Ilvar, First of The Order of Theia.”

**SEREVAN:** “And now we shall have an accounting.”

The cleric motions for you to proceed to the central floor of the chamber.

**CLERK:** “The Representatives of the United Free Opposition.”

His Prominence down at you from his podium, no trace of his previous warmth remaining.

**SEREVAN:** “Since your arrival, disturbances have followed you from one end of this Colony to the other. Damage to our institutions. Dangerous manifestations. You are threatening a peace that we have maintained for centuries.”

He looks across the assembled delegations, then back at you.

**SEREVAN:** “You are here as a courtesy. Some in the Assembly believe your presence here benign. I am not of that persuasion. Make no mistake: you are children meddling in things you do not understand, and I will see these intrusions ended, one way or another.”

From her seat several places to his left, Maelyn, the Pilgrim Hostess, interjects.

**MAELYN:** “Serevan, let the accused speak before rendering judgement.”
:::

**Give the Party the floor.** Let them defend their actions or make accusations of their own.
::::

::::branch{when=path.the-reading-is-stopped}

Serevan's institutional hold on the Colony is faltering. Julian Arrett is presiding over this meeting.

:::read-aloud
Julian takes the presiding desk. Miriel looks at him, as if waiting for something, then suddenly leaps into action as if just remembering something. She hops up onto the desk next to him.

**MIRIEL:** “Oh! I've never gotten to do this before. Uhh, esteemed colleauges, those who dream of a new dawn and a better tomorrow, those who see the world not for what it is but for what it can be, and all who are assembled here-- today, we mark a historic--”

Julian cuts her off.

**JULIAN:** “Miriel.”

Miriel acts like she wasn't interrupted at all, but she quickly finishes.

**MIRIEL:** “I give you Julian Arret, President of the Dawn Assembly, yaaaaay! The Light Remains!”

**JULIAN:** “The Light Remains! Welcome, friends. First, I would simply like to say thank you. Because of you, our fair Colony is looking towards a new Dawn for the first time in ages, and there are many here -- including young Mistress Cairn -- who attribute that, in no small part, to you.”

He pauses just a moment.

**JULIAN:** “But of course, events have continued on that are... concerning. And you seem to be at the center of most of them. We would love your unique perspective, if you'd be so kind as to share.”

From the Order's benches, His Prominence cuts in suddenly, burning with anger. His eyes lock with Vara, who has taken a seat behind you at the top of the gallery.

**SEREVAN:** “You have interfered in our most sacred rite, threatening the lives of every single person in the entire Colony.”

Julian looks across the assembled delegations, then back at you.

**JULIAN:** “Or they have freed us all from it.”
:::

**Give the Party the floor.** Let them defend their actions or make accusations of their own.

:::gm-note
**Vara's departure — mark the time now.** Once the testimony becomes a heated argument, Vara quietly gets up from the rear benches and slips out while Darkwing and the delegates have everyone's attention. She is not reacting to a sudden threat; she has decided to attempt the Reading herself instead of letting this room decide her fate. **Do not cut away to her or call attention to the empty seat yet.**

Choose the route she actually knows and let it take its ordinary travel time. Continue the hearing and the argument over her future while she makes the journey. If the players conclude their testimony quickly, the delegates can spend time disputing proposals or conferring before Uldren speaks; summarize that passage of time rather than performing an extended NPC debate. The empty-seat discovery should occur **after a plausible head start**, not seconds after she departs.

An ordinary lack of attention is enough for her to leave unnoticed. Only if a PC deliberately stationed someone to watch her, blocked her exit, or directly follows her should departure become a played interaction; resolve those choices rather than granting her impossible invisibility.
:::
::::

### Speaker Compass — One Glance

| Speaker | First instinct | Push here |
|---|---|---|
| **Serevan** | Contain danger | Authority, necessity, secrecy |
| **Kelda** | Establish facts | Guards misled; civilian safety |
| **Celia** | See evidence | Facts vs Interpretation |
| **Julian** | Position himself | Public mandate; political advantage |
| **Miriel** | Make lives better | Consent, responsibility, change |
| **Perrik** | Balance the Books | Missing people, property, obligations |
| **Veyra** | Protect research | Evidence, restrictions, obligation |
| **Maelyn** | Protect people | Trust, pilgrimage, Tarn |
| **Uldren** | Protect Vara | Speaking for her; imposed care |

:::secret
**Who knows the truth:** **Serevan and Veyra**

Kelda, Celia, Uldren, Julian, Miriel, Perrik, and Maelyn do not begin with that knowledge.

Serevan privately arranged the Duskwood ambush; 

Veyra knows EGRESS's pre-Reading Engram arrangement with the Order and conceals the use of Engrams in Proxies.

Kelda knows the party's movements.
:::

# Dialogues

:::gm-note
**Use these like lookup prompts.** Pick the relevant response, allow at most one short interjection, and turn immediately back to the PC who raised the issue. Tailor every line to what the speaker legitimately knows and what the Party can actually prove.
:::

## The Assembly May Ask…

### ...why they ran after Town Square

**SEREVAN or JULIAN:** “After the incident at the Bell of the Sun, you vanished. Why.”

### ...about the Manor

**CELIA:** “...after which, Captain Varruk reports you hid in the old Manor in the High Bank. There are not many who know of it -- who led you there?”

### ...where the Party is getting intel

**VEYRA:** “I am very curious to understand how quickly you have gained such impressive knowledge of both our streets and our institutions in such a short period of time. Where are you getting your intel?”

### ...about Old Town

**KELDA:** “Ye were seen returning [wounded, if true] from Old Town. A feat in itself. Ah cannae say whether ye all are fools or fearless ta go in there. Whit were ye looking for?”

## If The Party…

### ...denies causing the Incursions

**SEREVAN:** “A wonderful coincidence, then, that Veiled Incursions have been occurring in your wake since your arrival.”

**If the Party distinguishes provoking a Wound from resolving one:** Serevan can acknowledge a genuine Stabilization without conceding that repeating such interventions is safe. Ask which incidents the Assembly would have faced without Darkwing's help.

### ...brings up the Observer

Veyra and Serevan lock eyes for a moment before looking back at you.

**VEYRA:** “You claim there is another party, hiding here among us, studying our movements, yet you have not seen this person?”

**KELDA:** “Since ye first turned up at the Manor, we've kept eyes on it. Nobody has been seen using the doors but ye [and the wee girl, if known].”

**GM:** Kelda's surveillance is credible reporting, not omniscience: the Observer's movement between rooms would leave no ordinary entrance or exit to witness.

### ...describes the Veiled House

**MIRIEL:** “What house? I walk by that island every morning on my way to get waffles, and I can assure you there's no house on that island.”

### ...admits contacting the Shattered

Kelda interrupts immediately.

**KELDA:** “Ye've seen them? Ye ken where they gather and you hannae said a word? May I remind ye people have died?”

**If the Party reveals a Shattered location:** Kelda signals a guard and gives him quiet orders to investigate. Let the players notice and interrupt before he departs; her response is a real decision with consequences, not an invisible consequence of dialogue.

### ...brings up Dawn's extraction tunnel

**MIRIEL:** “Go on. I already told them about the tunnel, it's not a secret anymore. Tell them what we found.”

Julian looks at the party, then without waiting for them to answer, at Serevan:

**JULIAN:** “Proof. Proof that even a Keeper once sought a way out of the fate you've resigned them to!”

**If Miriel learned the operation's ending,** she can briefly correct his implication: **MIRIEL:** “And the rescuers respected what she chose in the end.” Then return the floor to Darkwing.

### ...accuses the Order of lying about the Duskwood

**SEREVAN:** “Tell me, have you ever been to the Darklands?”

Allow the Party to answer, then choose the reply that fits.

**SEREVAN:** “Then you know nothing of the things that creep up from the darkness through the caverns into the wood on our doorstep. The dangers of the Duskwood are real, and I made certain you knew just how real.”

Maelyn turns to him.

**MAELYN:** “...you what?”

**Return to the party:** Serevan's last sentence gives the Party a genuine opening to demand what he means. If they present the kobold's unsigned note, it proves an arranged payment—not its author. Serevan's boast may implicate him; the Party's questioning and corroborating evidence establish how far the accusation goes.

### ...accuses Serevan of arranging the Black Claw ambush

**SEREVAN:** “Tarn guided you through quite capably. I could not risk the Reading.”

**MAELYN:** “You had no right.”

Serevan bursts in outrage.

**SEREVAN:** “I HAD EVERY RIGHT!”

Softer:

**SEREVAN:** “By all accounts, I fear I did not do enough.”

### ...reveals that Keepers are Forgotten

**JULIAN:** “A troubling prospect. Dawn has long believed the duty of Keeper belongs not to one person, but to all of us, but the idea that the Order has been hiding something so perverse, even I...”

**PERRIK:** “Oh, shit. He really did used to be Mayor. PÉPÉ REALLY WAS THE MAYOR!”

A moment later:

**PERRIK:** “Ohhh. Ohhh, now things are making sense. Oh, the books! I gotta go look at the books! Uhhh, good luck with whatever the heck this is!”

Perrik rushes out toward the Clearing House, unless the party stops him.

**Otherwise:** Perrik realizes the missing Mayor may be another forgotten person, but does not magically know that person's Name or office history. **PERRIK:** “Wait. Does that mean the Mayor might actually have existed?”

Kelda turns to Serevan.

**KELDA:** “Is it true?”

**SEREVAN:** “The Keeper carries what the rest of us cannot. That is the price.”

### ...reveals EGRESS has the names of Keepers

Celia turns to Director Kess.

**CELIA:** “You have been collecting the memories of Keepers? ...for how long?”

**VEYRA:** “More than 150 years now. With each of their consent, I assure you.”

**If pressed — VEYRA:** “It did take a number of years to work out what was happening, but credit where it's due, my esteemed predecessors did figure it out. We have known for some time now exactly what the Reading entails.”

### ...accuses EGRESS of Staying Silent

**VEYRA:** “This Colony is ground zero for a phenomenon that has allowed us to peer into the heart of the Universe and unlock its secrets. And we've yet only scratched the surface. Imagine what we could accomplish if we could harness the power of these Occlusions. And you're asking me why I do not wish that to stop?”

### ...refers to the war with Aspis

**SEREVAN:** “As I have told you before, whatever quarrel you have with Aspis is not our concern. Within our walls, they are a trusted partner.”

**JULIAN:** “On this one thing, we agree. We sympathize with your situation, but the Consortium handles all of the Colony's trading and shipping. Their machine helps us continue to thrive as an independent city-state, free of the politics of Isger and Andoran.”

# The Assembly Responds

When the Party has had sufficient time to present their case, the discussion moves either to **Closure** or to **the Keeper**, depending on branch.

::::branch{when=path.the-reading-is-stopped}

## The Keeper

### Deliberating Vara's Fate

The Assembly has spent the hearing arguing over Darkwing's conduct. As the argument turns to what to do about Vara, **she has already been gone for some time**, making her way to the Ritual Chamber. The delegates do not yet realize this. Let their debate continue long enough for her actual route; the argument is the cover for her disappearance.

:::read-aloud
His Prominence turns to the Assembly.

**SEREVAN:** “Enough of this! The Keeper is here, and every moment we delay the Reading puts the Colony in danger. We must resume the rite.”

**CELIA:** “The Reading is voluntary. It cannot be resumed without a willing vessel. Just what are you proposing?”

Julian Arrett cuts in.

**JULIAN:** “Look outside, Serevan! The sun is still shining. You told us what would happen if the Reading stopped. And yet here we stand.”

He turns back to the Assembly, gathering himself.

**JULIAN:** “Vara Cairn will be the Last Keeper.”

A pause.

**JULIAN:** “No. The first Keeper of a New Dawn.”
:::

**If Darkwing revealed to the delegates that the Reading makes Keepers Forgotten, Julian can add:**

:::read-aloud
**JULIAN:** “You have hidden what this ceremony costs for generations. You sacrifice our people, and then ask us to thank you for it.”
:::

If the party pressed Serevan on sacrificing Keepers:

:::read-aloud
**SEREVAN:** “You think I am deaf to your cries of injustice? That I consider not the cost? The Reading is all that stands between the entire Colony and annihilation. If it is not resumed, the wounds in the world will widen until the flood can no longer be contained.”
:::

**Uldren's intervention:** He seated Vara in the quieter rear benches when the hearing began. Now, after the prolonged argument, he steps forward to defend her, unaware that she quietly left while everyone was focused on the speaking floor. The empty-seat reveal is the **discovery** of her departure, not the moment she starts moving.

:::read-aloud
**ULDREN:** “Her name is Vara. If you intend to decide her future, you might begin by asking her what she wants.”

Uldren points his hand back towards Vara's seat, his gaze fixed on the Assembly.

All eyes follow the path to where he was pointing. Uldren turns his head, and his eyes go wide.

Where Vara was sitting is now an empty seat.
:::

:::secret
**Vara's decision and route:** Vara slipped out **earlier in the hearing**, once the exchange became a dispute over her fate. She left because she is tired of other people deciding what must happen to her. If the party taught her Dawn's extraction tunnel and it remains accessible, she may have used it; otherwise she follows an available established route. By the time Uldren points at her seat, she may already be approaching or inside the Ritual Chamber.
:::

### The Last Keeper

**If Vara reaches the Ritual Chamber**, she completes the Reading and writes her own Name. **She is not Forgotten. The eclipse begins and does not recede.** The inherited procedure no longer closes the burden in its old way. 

Let the Party and Assembly react to her absence. **The argument has already given her a head start**; the eclipse should follow when her travel and the Reading plausibly reach that point, **but ideally a few seconds after Uldren points at the empty seat**. Continue the room's reaction or the Party's next actions as needed. As the Reading advances:

:::read-aloud
Suddenly you hear a great commotion outside. People are shouting, but you can't tell what about.

Then the light in the room begins to darken. Julian's face drains of color. His Prominence is already moving toward the doors, calling for the guards to secure the Ritual Chamber.
:::

The eclipse reaches Totality when Vara writes her Name.

If the party heads toward the Ritual Chamber, use the actual route and elapsed time to determine when they arrive. From the Hall, only credible witnesses or messengers can confirm what Vara has done. The absence of ordinary lunar alignment is observable by anyone who studies the sky.
::::

::::branch{when=path.the-reading-succeeds}

## Closure

### Deliberating Closure

Having heard the party's accounting of events, His Prominence addresses the room.

:::read-aloud
His Prominence turns to the Assembly.

**SEREVAN:** “I've heard enough. I am calling for Closure.”

**MAELYN:** “Closure? Over a few Pilgrims? You can't be serious.”

**JULIAN:** “I have to agree with the Hostess. Dawn will not support such an overreach.”

His Prominence turns to you now.

**SEREVAN:** “I have seen the great void beyond the Veil. It is a flood that will drown us all in an instant if it is unleashed. Our Colony is a dam holding back that flood, but YOU--”

He points a finger straight at [Selected PC].

**SEREVAN:** “--you are finding every crack, every wound, and forcing them open. Tell me, what do you think will happen when the dam breaks?”
:::

**Give the selected PC a chance to answer** before proceeding.

### Gressa — An Uninvited Witness

Before Serevan can secure a decision, **Gressa Peakwalker** comes through the main doors with **Kivren Quozot** or another surviving Shattered escort. Her survival and recovered recognition must follow earlier play.

:::read-aloud
A commotion rises near the great doors. Guards begin to close ranks, then hesitate as an elderly goblin woman ambles into the open aisle, one arm supported by the feathered hand of a certain one-eyed Tengu you immediately recognize.

**KELDA:** “By the Light, it's Kiv. And... he's brought Gressa?”

Kivren helps Gressa up the aisle to where you're standing. Gressa ignores the gawking Assembly. She is looking at you.

**GRESSA:** “I remember my son.”

She swallows.

**GRESSA:** “His name was Evin. He liked to watch the ducks on the river in the mornings. He grew up. He defended the Wall against the Dusk, and he cared for me when I became ill. He was Called. He was a Keeper.”

Her eyes seem to sparkle as they move from one of you to the next.

**GRESSA:** “I had forgotten so many of them. I knew them.”

A moment passes.

**GRESSA:** “And sweet Vara. You knew her, too.”
:::

:::secret
**What Gressa knows:** She has recovered genuine recognition of Evin's life, and of people she personally knew before they were Forgotten. Her description of Evin's adult life is a sincere recovered memory.
:::

**Give the party the next beat.** Let them react to the Name before calling for a roll. Invite each player to attempt the **same memory check used when Vara was Forgotten**, now at the deliberately low DC established for this return.

**Every PC remembers who Vara is, regardless of the roll.** The check determines how many **specific, personal moments** return clearly—not whether the PC recognizes her or can contribute to the scene. On a low result, the person is suddenly familiar while individual conversations remain indistinct; on a high result, a particular lived detail comes sharply into focus. The read-aloud below establishes their shared recognition; use only details actually established in play for individual memories.

Allow every willing PC to answer—including *“I don't know.”* Their authentic surviving relationships can become a new anchor for Vara, whether their words are confident, uncertain or contradictory.

:::read-aloud
And suddenly, you remember her. Varenya Cairn. Vara.

Like a curtain lifting and a spotlight shining on an actor on a stage, the memory of her is vivid and clear.

Her obsession with maps. The silly nicknames she gave everyone.

The [specific interaction with the players].

Her decision to write her name in the book.
:::

Give the players time to react.

:::read-aloud
As you start to process all of this new information, the light begins to darken. The room goes completely silent, and you look up to see Serevan's face drained of color. He doesn't spare you a second glance as he runs past you and out the great doors into the courtyard.
:::

The eclipse reaches Totality as more and more people in the Colony begin remembering Keepers. The dam has broken.
::::

**When Darkwing has a clear view of the sky:** Use the following from the courtyard, or adapt it to what can be seen through the Assembly's high windows. If the Party stays inside, let the unnatural darkness reach them there; **do not require them to go outdoors** to continue the event.

:::read-aloud
You look up to see a shadow moving across the face of the sun.

You’ve seen an eclipse, but nothing like this. There is no moon between you and the sun. In fact, the moon is visible behind you, just above the horizon. Instead, a dark circle, black as the void, begins to quickly obscure the star above you as the sky becomes darker and darker.

Then day turns to night as the sun goes completely black.

A moment passes.

Then another.

Then another.

The light does not return.

You hear someone scream.
:::

## The Open Door

:::gm-note
**Flexible threshold:** The Observer appears at the **next appropriate doorway Darkwing encounters after the eclipse reaches Totality**. If they go into the courtyard, use the Assembly doors as written below. If they stay inside or leave by another route, use an accessible doorway there and adjust the first lines of the read-aloud accordingly: **the doorway opens onto the candlelit Manor instead of the room it should lead to**. Silas invites them through; he does not force their movement or erase what they were doing.
:::

:::read-aloud
Behind you, from the doors you just came out of, you hear a new voice.

**THE OBSERVER:** “That, I will admit, I did not see coming.”

In the darkness, you turn and see the silhouette of a man standing in the doorway to the Assembly Hall, warm light coming from the doors behind him. But something is wrong with the light. It doesn't look like the Asssmbly Hall.

The room behind him is not the hallway you just came out of, but rather the Manor where you've been hiding. The central, candle-lit room, containing the large table with the map is clearly visible just behind him.

The man sees your faces and gestures to the doorway behind him.

**THE OBSERVER:** “I think it's time we met face to face.”

The man turns and walks into the Manor.
:::


## Outcome

**The eclipse has begun before :ref[Totality]{#event.totality}.** Silas may explain his map, methods, and observations; he did not cause the Party's decisions, Vara's choice, or Gressa's recognition, and he does not initiate the eclipse.

**Record:** The charges Serevan made and what Darkwing actually conceded; evidence disclosed before the closed Assembly or only in private; faction relationships changed; who promised protection or investigation; Asset custody, detention and escape; Kelda's choices; **when Vara quietly departed, her actual route, and any direct intervention (stopped)**, or **Gressa's testimony and each PC's recovered traces (successful)**; each PC's actions at the climax; and the first observed eclipse. Continue actual consequences into the next event rather than accepting an offscreen faction-goal result as a substitute for play.

:::design
**Branch rhyme:** On one path, the Assembly debates the fate of a person who leaves to choose for herself. On the other, it attempts to isolate the people whose surviving relationships are making a Forgotten person present.

**Staging:** The grand open Assembly Hall, with broad curved seating, upper galleries, clerks, and a central speaking floor, replaces the private oval-table conference room. The Hall is Dawn's civic forum; Order authority governs this hearing without erasing Dawn's role as host.

**Future continuity:** This revision moves the successful-path eclipse to **the Confluence**, before Silas's reveal in :ref[Totality]{#event.totality}. On the stopped path, Vara leaves during the hearing, **well before** the Assembly notices; the political argument provides the travel time for her attempted Reading. Preserve credible routes and explicit PC interventions.
:::
