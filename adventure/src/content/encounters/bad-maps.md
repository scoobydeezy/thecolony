---
# yaml-language-server: $schema=../../../schemas/encounter.schema.json
id: encounter.bad-maps
slug: bad-maps
name: Bad Maps
summary: A visit to the slums sets the Party at the center of a Veiled incursion.
function: Introduce The Veiled
synopsis: The Party checks the bad map against Abiding Way, with Vara and Uldren if it accepted her request. Kivren returns a cloth toy to Gressa, whose surviving relationship reconstructs her forgotten child's infancy as an enormous Veiled. The Order responds competently, protects civilians, helps secure the Source, and then detains the outsiders at the center of the incident. The surviving vessel determines whether the next investigation follows the toy to the Witnesses or Gressa to EGRESS; Duskwood remains another choice.
part: part.act-1
chapter: arrival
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
provenance:
  - doc: Campaign Outline
    heading: Session 2 — Bad Maps
  - doc: Encounters
    heading: 1. Bad Maps — Evin Peakwalker Baby Reconstruction
  - doc: The Veiled
    heading: Minimal Worked Example — Bad Maps
---
:::gm-note
**At the table:** *Bad Maps* introduces the Veiled through a danger the Party can fight but cannot solve by fighting alone. The immediate objective is to protect Gressa and anyone caught nearby, then deal with the Source before the manifestation returns. The Order's response should demonstrate why the Colony trusts its protection, even as its suspicion of the Party creates the next conflict.

**Location:** Abiding Way is the preferred setting, especially if Vara accompanies the Party to correct her map. **It is not a required destination.** Kivren intends to return the cloth toy to Gressa near the conspicuous newcomers wherever a plausible opportunity presents itself. The Party's route determines the scene's surroundings, not whether Kivren attempts the handoff.

**Faction spotlight:** Order of Theia. **Hidden instigator:** the Shattered. **Entering question:** What danger is the Colony so carefully preparing to contain?
:::

## Before Play

- **Characters:** Review :ref[Gressa Peakwalker]{#npc.gressa-peakwalker}, :ref[Kivren Quozot]{#npc.kivren-quozot}, and :ref[Kelda Varruk]{#npc.kelda-varruk}. Have Vara and Uldren's entries available if they accompany the Party.
- **Opposition and Source:** Have the Baby's creature profile and the cloth toy's Source entry open. Know the Incursion Trigger, Reconstruction Condition, Resonance Break, Ward, Backlash, and Rupture consequences.
- **Location:** Use :ref[Abiding Way Street]{#map.abiding-way-street} if the Party follows Vara's map. Otherwise, prepare a short stretch of the **public place the Party actually visits**, with space for a Huge creature, civilian movement, exits, and an approach for the Guard. No particular district or fixed map is required.
- **Table materials:** PC and NPC markers, a Huge Baby marker, and **a separate marker for the toy**. Track its holder, position, Ward state, and Reconstruction Pressure. Ordinary tokens are sufficient; a cloth toy miniature is optional.
- **Rules:** Keep :ref[Sources and Active Sources]{#rule.sources}, :ref[Dispersal and the Stabilization Window]{#rule.dispersal-and-stabilization}, :ref[Containment]{#rule.containment section="Containment"}, and :ref[Rupture]{#rule.transfer-rupture-and-scars section="Rupture"} ready. The next narrative scene is :ref[Prisoners]{#event.prisoners}, adapted to what the Guard actually witnessed.

## The Return of the Toy

The Party need not go looking for this encounter. :ref[Kivren Quozot]{#npc.kivren-quozot} has identified the newcomers as useful cover for an operation already planned: returning a worn cloth toy to :ref[Gressa Peakwalker]{#npc.gressa-peakwalker}, a Fractured woman whose lost child once owned it.

Kivren believes the return will force a hidden wound into the open. They anticipate something dangerous, but do not know what form it will take or who might be harmed. A highly visible group of armed outsiders at the center of the resulting commotion offers convenient misdirection. **Gressa is Kivren's target. The Party is a scapegoat.**

Kivren can recognize the Party in the streets and choose a moment when Gressa will be nearby. Gressa lives in Abiding Way, but she has ordinary reasons to move through the city: buying or selling something, collecting supplies, visiting a neighbor, or dealing with a practical obligation. Choose a reason that fits the location and the people already in play.

#### Where to Begin

| Where the Party goes | How the encounter enters play |
|---|---|
| **Abiding Way with Vara** | Vara is correcting the map with the help of local residents. Gressa is nearby, occupied with an ordinary errand or conversation. Kivren approaches while the Party's attention is on the neighborhood. Uldren remains with Vara. |
| **Abiding Way without Vara** | The Party may be checking the map or following another lead. Gressa and Kivren are in the same neighborhood; the encounter proceeds without making Vara appear or awarding Trust. |
| **Another busy part of the Colony** | Gressa is there for an ordinary reason—at a market, collecting supplies, visiting a public office, or passing through a familiar route. Kivren chooses the moment to offer her the toy within sight of the Party. |

**Use the first plausible opportunity after the House of Abiding**, or soon after leaving the Clearing House if the Party never follows the Calling.

### Before the Danger

Let the Party meet Gressa as a person before she becomes the center of an emergency. She is a tiny, frail, elderly goblin who has plainly spent years in poverty. Her clothes have been patched so often that little of the original fabric remains, and her hands are thin and unsteady. Yet she can still count a merchant's change at a glance. What unsettles people is not simply her age or her circumstances, but the way her attention keeps slipping back to a baby nobody else believes exists.

If the Party is in Abiding Way, set this exchange among its poorer streets. Crooked huts crowd close to one another, their roofs patched with whatever could be found; neighbors buy food, mend tools, trade favors, and get on with their day. Elsewhere in the Colony, put Gressa at an ordinary stall or counter on a plausible errand. The encounter does not require her to be at home.

:::read-aloud
A very small goblin woman stands beside a merchant's stall, bent almost double beneath a threadbare shawl. Her coat is faded and carefully mended, though the patches have patches of their own. She counts a few coins into the merchant's palm with surprising speed, then plucks one back out.

GRESSA: “No, that's yours. You gave me too much.”

The merchant accepts the coin. The old woman looks down at her bundle of bread, then anxiously over one shoulder.

GRESSA: “I'll need a little more. Something soft. He doesn't have his teeth yet, you see.”

MERCHANT: “Gressa…”

GRESSA: “Oh, don't start. He's a *baby*. Babies get hungry. You'd think folk had never seen a baby before.”

She peers past the stall, searching the faces in the street.

GRESSA: “Have you seen my boy? I only stepped out for a moment. He'll be wanting his supper soon.”

The merchant presses another piece of bread into her bundle but doesn't answer the question.
:::

Gressa can return to the same question several times in a conversation, sometimes forgetting that she has just asked it. One moment she is perfectly sharp about a price, a shortcut, or a neighborhood habit; the next she is urgent about an infant who must be waiting somewhere. She is not performing for the Party, and she does not understand why everyone keeps dismissing her.

If the Party asks a neighbor, the response is familiar, weary disbelief rather than a grand revelation. Someone might say, “She's been talking about that baby for years. There's no child in her house. Look at her—she's much too old to have one that little.” Others simply change the subject or make certain she has enough to eat. **They are willing to care for Gressa without believing her.**

:::secret
**Gressa is Fractured.** Her memory is not a fantasy: she really had a son. But the fragment she retains is of him as an infant, and she has no coherent memory of the adult life he lived afterward. The neighbors see an impoverished, elderly woman insisting she still has a baby no one has ever met, and assume she is confused. The truth of Evin's later life belongs to subsequent investigation, not this introduction.
:::

If Vara is present, she can ask Gressa or another resident about an incorrect landmark and write the correction beside the original mark. Give the Party room to help with the map or to respond to Gressa. Vara's curiosity remains a genuine interest, not something staged solely to introduce a monster.

:::gm-note
**Keep this opening brief and responsive.** Gressa should be memorable and visibly troubled, not a comic spectacle or a diagnosis for the players to solve. Her poverty is real; so is her competence, and so is the grief no one around her knows how to acknowledge. Don't require a conversation, a map puzzle, or a clue before Kivren acts.
:::

### Kivren Returns the Toy

Kivren approaches Gressa with a small, carefully wrapped bundle. They are a tengu with a pale patch around one eye—an appearance the Party may remember later. Their manner is watchful but eager; once Gressa recognizes the object, Kivren becomes almost unable to look away.

Read the following wherever Gressa and the Party's paths actually intersect. Replace nearby scenery according to the location.

:::read-aloud
A tengu with a pale patch around one eye makes their way toward the older woman, a small bundle in their hands. They glance at the people nearby before carefully unfolding the wrapping.

KIVREN: “Miss Gressa. I thought you might recognize this.”

Inside is a worn cloth toy.

The woman's expression changes. She reaches toward it.
:::

**Pause here.** The first Incursion begins only if **Gressa physically touches and holds the toy**. Proximity, seeing it, or hearing someone describe it is not enough. Let the Party question Kivren, intervene, warn Gressa, take the toy, or otherwise change what happens. Do not skip past that opportunity just to reach the fight.

Kivren can say they believe the toy belonged to Gressa's family and ask if she remembers it. They do not announce a Shattered affiliation or deliver a speech. If challenged, their attention shifts to the exits. Their curiosity is genuine; so is their willingness to endanger her.

If the handoff is prevented, **the Incursion does not begin**. The dangerous object, Gressa's reaction, and Kivren's attempted operation remain meaningful leads. Kivren may try again under credible circumstances, but don't undo a successful intervention by declaring that Gressa touched it anyway.

#### When Gressa Takes the Toy

Once contact actually occurs, use the Incursion Trigger from :ref[the cloth toy]{#source.evin-cloth-toy}.

:::read-aloud
The woman folds her hands around the toy. For an instant, her face softens with a tenderness that seems to surprise even her.

GRESSA: “Oh. I know you.”

The toy suddenly pulls downward with impossible weight. Gressa stumbles, struggling to keep her grip on it.

Beside her, the air begins to shimmer. Thin tendrils of black curl out of empty space, twisting and coalescing into a roiling mass. It grows rapidly, swelling upward until it towers above the nearby huts. The shape is darker than anything you've ever seen. It seems to swallow the daylight around it. Its surface reflects nothing, and despite its enormous size, it casts no shadow.

Then suddenly, in the deep black, you see two points of pure, white light. Eyes. As you stare up into the void, you realize it has taken shape. At first, you can't make out what that shape is -- but then it begins moving. The shifting blackness reveals glimpses of a silhouette. Two long, pointed ears. Short, chubby arms and legs. A head far too large for its body.

It has the unmistakable proportions of a goblin infant.

An enormous, house-sized goblin infant.

The thing turns toward Gressa and stretches out a hand large enough to close around her.

Gressa looks up at it, her eyes filling with tears.

GRESSA: “Oh, my baby. There you are.”
:::

:::gm-note
Have players roll perception during the description of the Veiled to get them to identify pieces of the silhouette.
:::

The thing that has appeared is not Evin Peakwalker restored to life. It is a false reconstruction of the one relationship Gressa can still recognize: **mother and infant**, huge because the memory of him is huge in Gressa's mind. Its need to reach her is real within that reconstruction; its size and actions make it dangerous without making it malicious.

Choose an unoccupied space large enough for the Huge manifestation on the actual map. Keep Gressa and the toy as separate positions, even if she dropped the toy when its active Bulk increased.

# Encounter

## Running the Emergency

| Keep in view | What matters |
|---|---|
| **Gressa and the toy** | Gressa holding the toy triggers the first Incursion. After manifestation, Gressa within **30 feet of the current Source** sustains its Reconstruction Condition. |
| **Baby's behavior** | It seeks Gressa, attacking obstacles and people in its way. Let that relationship be visible through its movement. |
| **Separation** | Breaking the Reconstruction Condition while Baby is manifested does **not** Disperse it. Apply its **Tantrum** response. |
| **Dispersal** | Defeating the manifestation exposes the surviving Source. A timed Stabilization Window begins only if the Reconstruction Condition remains true. |
| **Rupture** | Destroying the Source Vessel does not destroy its Weight. If Gressa is within the Spill radius, the Weight transfers into her, changing the next investigation. |
| **Order response** | Kelda and the Guard protect civilians and secure the danger. Their arrival depends on the actual site and how the alarm was raised. |

When immediate danger begins, establish where the PCs, Gressa, the toy, Kivren, and nearby civilians actually are. Roll initiative as normal. Give the Party genuine opportunities to protect people, move through the space, and notice the creature's behavior.

The scene's moving parts are people with their own purposes:

- **Gressa** is frail and visibly Fractured, but her memories of caring for a baby are emotionally real to her. The toy and the apparent return of her child overwhelm her. Her survival, injury, or death is not predetermined.
- **Baby** seeks Gressa. Its violence comes from a false reconstruction pursuing an incomplete need, not from a plan to kill strangers.
- **Kivren** wants the hidden wound exposed. Once the manifestation begins and attention shifts to it, they try to escape unless the Party or Guard prevents them. Do not give them an automatic disappearance.
- **Vara**, if present, stops joking when people are endangered. She may recognize a practical way to help, but let her actual position and capabilities govern her actions. The encounter awards no additional Trust point.
- **Uldren**, if present, keeps Vara in sight, directs people away from danger, and calls for help. His immediate priority is protecting her without abandoning others.
- **Kelda and the Order** protect civilians, help control the Source, and investigate what happened. They need not be present at the start to prove their competence.

#### Civilian Stakes

Choose two or three concrete problems suited to the site: an obstructed exit, a fallen stall, someone helping a slower neighbor, or people caught between the manifestation and Gressa. They are reasons to act, not mandatory skill challenges. Use the actual map, ordinary PF2e actions, and the creature's behavior to establish their danger.

Show what changes when the Party intervenes. Someone gets out; a passage clears; Gressa is separated from the toy; Baby's behavior changes. The Party should learn how the situation works from consequences it can see.

### Creatures

::embed{#creature.evin-baby}

### Sources

::embed{#source.evin-cloth-toy}

### Rules

#### Tactics

Baby uses **Scramble to Mother** to close on Gressa, striking those who obstruct its path. Its other abilities make the space between them dangerous. If that connection is broken while the Incursion is active, apply its **Tantrum**: a tactically useful separation makes the current manifestation more dangerous before it can be Dispersed.

Let the Party discover the relationship through behavior rather than a required knowledge check. Do not treat a successful Strike as a solution to the underlying Weight.

#### What the Party Can Do

- **Protect people.** Move Gressa or bystanders to safety, open escape routes, and keep the manifestation from reaching her.
- **Follow the evidence.** The toy, Gressa's response, and Baby's single-minded movement all point toward a surviving relationship.
- **Change the topology.** Moving the toy or Gressa apart can break the Reconstruction Condition. An active Source's Bulk, Ward, Backlash, and movement requirements still apply.
- **Disperse Baby.** This removes the immediate threat and makes the Source safer to handle, but does not erase the Weight.
- **Use the opening.** Move, contain, or investigate the Source before it can reconstruct.
- **Risk a Rupture.** Breaking the Vessel may transfer the Weight into Gressa or leave a Scar rather than resolving anything.

Full Identity Restoration is not expected here. The Party can recognize that a mother-child relationship survived; it cannot yet recover the complete life that makes the enormous-infant reconstruction false. Protecting people and containing unresolved Weight are real successes.

### Dispersal and the Stabilization Window

::embed{#rule.dispersal-and-stabilization section="Dispersal"}

::embed{#rule.dispersal-and-stabilization section="The Stabilization Window"}

The toy's Stability Threshold is :stat{#source.evin-cloth-toy key=stability-threshold}. Track Reconstruction Pressure openly when a timed Window begins. Resolve each action before adding its Pressure. Movement whose sole effect is ordinary movement is exempt under the governing rule.

Use :ref[Active Sources]{#rule.sources section="Active Sources"} for Source contact and movement. If the Vessel is destroyed, follow :ref[Rupture]{#rule.transfer-rupture-and-scars section="Rupture"}; destruction is never a shortcut that deletes Weight.

## The Order Responds

An Incursion in a populated place attracts attention. If Uldren is present, he calls for help; otherwise, witnesses and ordinary alarms can bring the Guard. The Order responds to the danger whether or not Vara attended the excursion.

**Default Abiding Way timing:** alarm during round 1; approaching whistles or boots at the end of round 2; Kelda and two guards enter at the start of round 3, using the actual available approach and initiative. This timing belongs to the default street scene, **not** to every possible site. If the Party is nearer a patrol, farther from a garrison, has blocked a route, or has already prevented the Incursion, use the circumstances rather than a fixed round count.

:ref[Kelda Varruk]{#npc.kelda-varruk} is a formidable dwarven captain with a broad Scottish accent and the composure of someone accustomed to being obeyed in an emergency. She is not interested in grandstanding. Her first glance finds the exits, the people in danger, and the object everyone is avoiding. Play the accent through her cadence and occasional Scots words; her authority comes from how quickly she takes command.

:::read-aloud
A sharp whistle cuts through the commotion. A broad-shouldered dwarf in a gray and white uniform pushes through the crowd at the head of a pair of guards. The sigil of an eclipsed sun decorates her chest. She barely pauses to take in the scene: the enormous infant-shaped void, the little goblin woman, the object nearby, and the civilians scrambling for cover.

She points to an open doorway, then to the street behind her. The guards move before she has finished speaking.

KELDA: “Aye. Class Two Echo. Source unsecured. Third pairty engaged. You two—clear that way oot. Get the injured ahint me. Move!”

She turns toward the nearest person already trying to help, her gaze as steady as her voice.

KELDA: “You there. Tell me whit changed. Who's hurt?”
:::

Kelda and the guards act within the encounter. They help evacuate people, contain the danger, and protect whoever is handling the Source. **Their arrival is assistance, not an automatic victory.** If the Party has already secured the situation, Kelda recognizes that success. Adapt the read-aloud accordingly if Baby has Dispersed or the manifestation was prevented. Use :ref[Kelda]{#creature.kelda-varruk} and :ref[Order Chamber Guards]{#creature.order-chamber-guard} if their actions need full combat resolution.

### Gratitude, Then Custody

Once the immediate danger is controlled, Kelda's attention turns to the circumstances that brought armed outsiders into the middle of an Incursion. She wants witness accounts and custody of the Source. She has not necessarily concluded that the Party is responsible, but she is not prepared to let its members disappear before she has answers.

If the Order has reason to detain the Party, play the change in posture gradually. As Kelda thanks the characters, her guards stop directing civilians and move into positions covering the nearby exits. Additional guards who have plausibly arrived after the alarm take up the other approaches. Their weapons remain lowered. **This is a practiced effort to control the scene, and it should be obvious that the garrison that has arrived is an overwhelming force that the party should not attempt to fight.**

:::read-aloud
Kelda looks over the street once more, making certain the wounded have help and the danger is contained. Then she faces you.

KELDA: “Aye. Ya fought well. Kept folk alive. I don't ken who ya are, but ya have my thanks for that.”

While she speaks, one of her guards moves quietly toward the nearest alley. Another takes up a position behind you, where the street opens toward the market. The bustle of rescue is giving way to something much more deliberate.

Kelda notices that you've noticed.

KELDA: “Which is why I'm sorry for whit I'm aboot to do.”

She meets your eyes without reaching for her weapon.

KELDA: “You're under arrest.”
:::

Give the Party room to respond. Kelda will explain that the Order needs to establish what happened and why the newcomers were present; she does not need to accuse them of deliberately causing the Incursion. If they cooperate, her guards treat them professionally. If they refuse, negotiate, or attempt to leave, resolve that through the actual positions, resources, and circumstances—**the guards' formation does not predetermine their success**, but a fight should be obviously a bad choice for the players.

If the Party has already exposed or captured Kivren, presented compelling evidence of what caused the danger, or prevented the handoff entirely, use Kelda's judgment rather than forcing the arrest reveal. She may request formal statements, escort the Party for questioning, or secure the toy without detaining everyone. Adapt :ref[Prisoners]{#event.prisoners} to the relationship actually established, rather than manufacturing an arrest to reach the next page.

#### Securing the Source

::embed{#rule.containment section="Containment"}

An intact toy can be isolated and ultimately taken to the :ref[Hall of Remembrance]{#location.hall-of-remembrance}. If its Weight has Ruptured into living Gressa, the Order can protect and quarantine her, but portable object containment cannot safely hold a living Source; that requires EGRESS's infrastructure.

## Outcomes and Handoff

| What actually happened | What follows |
|---|---|
| **Toy intact, contained, or safely dormant** | Record its custodian, location, and connection to Gressa. The Witnesses' :ref[A Life]{#encounter.a-life} investigation is supported when the toy reaches the Hall. |
| **Toy Ruptured into living Gressa** | Record her condition, the new Source, and any suppression or transport arrangements. This supports :ref[Containment]{#encounter.containment} through EGRESS. |
| **Another recipient or Scar** | Record the actual transfer, losses, and surviving evidence. Do not pretend the intact-toy or living-Gressa branch occurred. Follow the resulting topology. |
| **Handoff prevented** | No Incursion occurs unless Gressa subsequently fulfills the actual Trigger. Preserve the toy, Kivren's attempted return, the witnesses, and the Party's successful intervention. |
| **The Party does not engage** | The event unfolds around the civilians and the responding Order. Determine harm and containment from the circumstances, not from an automatic casualty or victory. |

Record who saw Kivren, whether they escaped or were detained, Gressa's condition, civilian harm, Source custody, and what the Order actually learned. Nothing in this encounter grants an automatic additional Vara Trust point.

The usual next development is :ref[Prisoners]{#event.prisoners}, as the Order seeks to understand both the Incursion and the outsiders who arrived at its center. If the Party was not detained—or no Incursion occurred—the scene's information and relationship opportunities may need a different setting. Preserve the causal facts rather than reenacting a scripted custody outcome.

**The remaining mystery:** what did this toy remember, and why did reality reconstruct only an infant? If *A Life* is never investigated, Evin's later life still deserves a credible opportunity for discovery. The optional :ref[Duskwood]{#encounter.duskwood} lead remains available regardless of where this incident occurred.

## Default Tactical Layout: Abiding Way

Use :ref[Abiding Way Street]{#map.abiding-way-street} when the Party accompanies Vara or otherwise reaches the slums. The **90 × 60-foot** area is a default encounter map, not a constraint on where Kivren can act.

An east–west street runs through the middle, with building fronts to north and south. Place Gressa near a familiar doorway, Kivren approaching from a public route, and leave an unoccupied 15-foot-square space for Baby. Show accessible exits, ordinary cover, two or three civilian rescue priorities, and a viable Guard approach. If Vara is present, place her and Uldren according to the Party's actual map-checking conversation.

For another location, preserve those **functions**, not the street geometry: a plausible place where Gressa was already going, a visible handoff, room for the manifestation, ways to protect bystanders, and a way for the Order to reach the scene. Keep the Source and Gressa separately marked and their distance measurable.

:::design
Revised to make **Bad Maps** location-flexible without changing its canonical trigger or mechanics. Abiding Way remains the preferred scene when Vara accompanies the Party; Gressa's ordinary errands and Kivren's opportunistic timing allow the return of the toy near the Party elsewhere. Gressa's Fractured condition and impoverished appearance are made visible before the handoff; Kelda's Scottish voice, tactical command, and conditional arrest reveal are sharpened without guaranteeing custody. No forced handoff or guaranteed Incursion has been added: the first manifestation still requires Gressa to hold the toy, and an intercepted operation remains a legitimate outcome. Fixed guard arrival and the 90 × 60-foot map apply only to the default Abiding Way layout. The Source, creature profiles, and reusable rules remain authoritative; the next investigation follows the actual Source state. The written arrest remains adaptable to what the Party and Order actually did. No new Trust point is awarded.
:::
