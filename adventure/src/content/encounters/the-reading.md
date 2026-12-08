---
# yaml-language-server: $schema=../../../schemas/encounter.schema.json
id: encounter.the-reading
slug: the-reading
name: The Reading
summary: Vara enters the Ritual Chamber and begins reading the Book of Names.
function: Act I Climax
synopsis: >-
  The eclipse advances with the Reading. The Party must decide whether to interrupt a willing sacrifice or allow the inherited system to work. If stopped, Vara survives and the eclipse recoils; if completed, Vara is forgotten and the Party becomes shaped by a relationship it no longer consciously remembers.
part: part.act-1
chapter: act-i-climax
order: 2
leadsTo:
  - to: event.the-morning-after
    thread: thread.the-reading
links:
  - npc.vara-cairn
  - npc.uldren-harthwright
  - npc.kelda-varruk
  - npc.serevan-ilvar
  - asset.book-of-names
  - asset.ritual-chamber
  - source.book-of-names
  - creature.kelda-varruk
  - location.ritual-chamber
status: draft
readiness:
  status: compiled
inventory:
  - id: inventory.book-of-names-prop
    note: The countdown. Turn one page per Read a Name-Page.
provenance:
  - doc: Campaign Outline
    heading: Session 4 — Eclipse
  - doc: Encounters
    heading: 5. The Reading — Ritual Chamber
---

:::design
Compiled from :cite[Encounters §5]{doc=encounters anchor=5-the-reading--ritual-chamber} and the Vara Trust, Appeal and Book Clock material in :cite[Creatures]{doc=creatures anchor=vara-trust-and-appeal}. Kelda's Tactical Priority and nonlethal default moved here from her stat block (ruling 2026-11-17). Production narration, map brief and execution checklist added 2026-11-29; encounter values remain unplaytested.
:::

:::gm-note
**At the table:** *The Reading* begins **the morning after** :ref[An Opportunity]{#event.an-opportunity}. Run the Party's actual route to the Memorial Building before entering the Ritual Chamber: Dawn's plan begins in the back of the public Ledger reading; the Order's begins at the House of Abiding beside Vara.

**Faction spotlight:** The Order of Theia. The procession is a genuine civic celebration; Dawn's protest may interrupt it, depending on the Party's choice and Julian's decision.

**The ceremony may not become an encounter at all.** The Reading is a long, unfolding experience, not a twelve-page race from its first Name. If the Party watches, play the ceremony as narration; it may conclude without initiative or a fight. The **twelve-page clock measures only the final leaves**, and enters play if the Party challenges the Reading once that last, urgent stretch is upon them. Earlier objections are possible, without artificially starting the countdown. Do not deploy combatants merely because the ritual party enters the chamber.

**If it intervenes**, the climax of Act I becomes a struggle over :ref[Vara]{#npc.vara-cairn}'s choice—not a requirement to defeat Serevan or Kelda:

> **Can the Party give Vara a reason to trust its judgment strongly enough to reconsider the Reading before the Book ends?**

Serevan does not tolerate a challenge during the ceremony: he immediately demands silence, then orders the Party escorted out if it persists. **Resistance to removal—not mere presence—can turn the challenge into a fight.** When Vara freely chooses to stop, the ritual ends at once. If she is prevented from reading against her wishes, the Order fights to restore access—but **two full rounds of continuous inability to proceed**, or her actual removal from the chamber, ends the ritual anyway. In either stopped outcome the sunlight begins returning, Serevan orders a stand-down, and his certainty gives way to terror.
:::

## Before Play

- **Party's plan:** From :ref[An Opportunity]{#event.an-opportunity}, know whether the Party is waiting with Dawn at the public Ledger reading, escorting Vara for the Order, splitting its members, or attempting another approach.
- **Public geography:** The procession follows **House of Abiding → Founder's Way → Monument of the First Keeper → Memorial Building → underground Ritual Chamber**. The public **Memorial Hall** is inside the Memorial Building. Its Witnesses' lectern is **not** the Book of Names lectern below.
- **Dawn plan:** Orrister Fenbottom conducts the public Witnesses' Ledger reading before Vara arrives. The Party sits near the back and waits for a Dawn guide when the protest draws the upper-stair guards toward the front. The **foyer guards remain**: the guide cannot simply walk the Party into the chamber.
- **Order plan:** The Party reports to the House of Abiding and chooses its position around Vara. Unless Julian has reason to go forward without the Party's support, he **calls off Dawn's coordinated blockade**; smaller independent demonstrations may remain. Escorting Vara safely and maintaining an open route fulfills Serevan's request, even if no crowd has to be forcibly moved.
- **Restricted approach:** From the back of the Memorial Hall, the route runs through a **spiral stair → long narrow tunnel → guarded foyer → Ritual Chamber**. Two Order guards watch the upper stair; **two others** remain in the lower foyer. Before the ritual party arrives, a single **Book custodian** is inside the chamber at the distant dais.
- **Chamber:** Prepare a **full, unhurried ceremony**, an **early challenge**, and a **last-twelve-pages crisis** if the Party waits to intervene. Have the map, combat profiles, and both :ref[Morning After]{#event.the-morning-after} branches ready, but don't assume battle or a timed contest. Calculate Trust, its lock, Appeal DC and starting Resolve in advance. Put only player-safe evidence on the table.
- **Serevan's escape contingency:** Mark the concealed wall behind the dais and its sealed connection to the old Dawn tunnel on the GM map. Serevan knows the route and has a one-use **Veilstep** described below, but **the ritual's end triggers a stand-down, not an automatic escape**. Reserve the ability for a new attempt to seize or kill him after that order, if events make it necessary.
- **Borrowed memories:** Choose one harmless, emotionally true detail of **[SELECTED PC]** that could plausibly be recalled by a loved one, ideally a phrase the PC's forgotten sibling might remember. Prepare one positive, ordinary borrowed memory for Vara that belongs to neither her nor anyone she can identify. **Don't invent a definitive name, biography or relationship** for an erased person as an answer to a clue.

### Table Components

**Keep available; only put tactical pieces into play if they become necessary:**

- The :ref[Ritual Chamber Floor]{#map.ritual-chamber-floor} map on a 5-foot grid (100-foot nave, 80-foot cross arm), drawn or printed.
- PC tokens; tokens for Vara, Uldren, Serevan and Kelda; **two upper-stair guard markers**, **two lower-foyer guard markers**, and a noncombatant **Book custodian** marker. The lower-foyer pair become the two Order Chamber Guards when the ritual party arrives; do not add two extra chamber guards.
- **For the final window only:** a 12-page Book clock, using the :ref[Book of Names prop]{#inventory.book-of-names-prop} or twelve numbered cards. Do not display it as a four-round deadline at the first name. Keep a separate count of pages since the start of Vara's current turn if the final clock starts.
- Resolve counters (three for six PCs; calculate the actual number below) and one Appeal marker per PC.
- **Interrupted Reading:** a simple **0/2 full-round** tracker when Vara wants to continue but is physically unable to do so. This is separate from the twelve final leaves.
- Initiative and ordinary condition markers.

**Optional presentation:** a bound Book with clear page boundaries, lighting, an eclipse wheel (atmosphere only, not a second countdown).

Calculate Trust, the lock, Appeal DC and starting Resolve before any contested Appeal. Recall one specific shared moment from play for Vara to recognize, and prepare the **borrowed-memory beats** as invitations to interact rather than revelations to force on a PC. **Each PC gets one Appeal for the entire event**, whether attempted early or in the final twelve pages. [SELECTED PC] receives a **+1 circumstance bonus** on that Appeal.

Confirm where the access plan lets the Party stand and whether the rite has begun. Use the map brief's front-pew observation position for a timely, unopposed **authorized** arrival; Dawn's unauthorized route may leave the Party farther back if the distraction is incomplete. An early arrival gives the Party opportunities to speak and observe **before the final-page clock exists**. If the Party never contests the rite, use the ceremony narration without initiative. Do not convert every sentence or page of this long ceremony into a combat action.

## Morning of the Reading

The Colony has prepared for a celebration. Flags, flowers, clean streets, and well-wishers are sincere. Dawn has also prepared to protest, but whether its organized demonstration proceeds depends on Julian's choices and what he knows of the Party's allegiance. **Run the route the Party actually chose.** Dawn must negotiate the restricted descent; the Order arrives openly with Vara. Their different starting positions matter when the ritual party enters the chamber.

| Starting approach | Where the Party begins | What it can do before entering |
|---|---|---|
| **Dawn** | The rear benches of the public Memorial Hall, listening to Orrister's Ledger reading | Watch the ceremony, wait for Julian's guide, then overcome the **two remaining foyer guards** or find another way past them |
| **Order** | The House of Abiding, where Vara and Uldren are preparing to leave | Speak with Vara, choose escort positions, and keep the procession safe; an organized blockade is **not assured** |
| **Neither / another arrangement** | Wherever the Party's own preparation placed it | Attend the public ceremony, watch the route, negotiate access, infiltrate, or pursue a separate plan; no automatic chamber entry |

### If the Party Chose Dawn: The Weading

The Witnesses conduct a customary public observance in the **Memorial Hall**, the main gathering space inside the Memorial Building, **before** the Keeper's procession arrives. Ordinary citizens are welcome. At its front stands a lectern adorned with the Witnesses' silver emblem. Orrister Fenbottom, reads selections from **The Ledger**.

The Party can enter as ordinary spectators and sit near the back, as Julian advised. Set out the rear doors, side aisle, the open route into the building and the interior passage leading toward the **guarded spiral stair**. This is an actual civic building, not a secret door waiting to be discovered. The proximity of its public gathering to the inner stair is what makes Julian's timing useful.

:::read-aloud
The long, open Founder's Mall is busy with activity. The procession path has been marked off, and hundreds of people line the cordons on either side, staking out places for the best view of the festivities. A large stone monument stands near one end of the mall, depicting a towering robed figure standing with hands upstretched. You notice that its large round base is carved around each side with the rays of the Order's sigil. As you approach, you see a plaque identifying this as the Monument of the First Keeper.

At the opposite end of the mall stands the stately Memorial Building, broad steps and ornate columns framing its large, open public doors. Townspeople are filtering inside, carrying flowers, taking seats, and greeting neighbors in low voices.

Beyond the entrance lies a long, high-ceilinged hall. Sunlight falls across rows of benches and a raised lectern. The lectern is closest to the doors, with the benches facing the building's entrance. That seems backwards at first, but you realize it's to give the attendees a view of the approaching procession. Navy banners hang along the walls, embroidered with shining silver thread, depicting the partial eclipse of the Witnesses' emblem. Ushers make room for latecomers, and no one gives your presence a second glance.
:::

Once the party has taken their seats:

:::read-aloud
At the lectern stands a small, immaculately dressed man with an enormous sense of occasion. His dress is ceremonial and ornate, with flowing robes and a tall pointed hat. He places both hands on the open folio, looks solemnly over the crowd, and draws a breath that promises something truly important.

ORRISTER: “The Weading!”

He allows the words to ring through the hall.

ORRISTER: “Today we gavvew to wemembew what wemains. A wing inscrwibed, a weotawd altewed, a toow passed from one paiw of hands to anothew. Some wecowds cannot teww us who vvose hands bewonged to. But they teww us vvat vvose hands wewe hewe.”

He leans toward the folio with tremendous gravity.

ORRISTER: “And so, we wead.”
:::

**Orrister Fenbottom** is the Witnesses' Master of Ceremonies. Play him with the grand, utterly earnest delivery of an official for whom every syllable matters—despite his conspicuous trouble with his *r*s, *l*s, and *th*s. The town is accustomed to him and takes the observance seriously. If the Party converses with him later, he remains impeccably polite and quite proud of his work.

He reads selected object descriptions from the Witnesses' Ledger, with the gravity of a man announcing the fate of nations. The entries are ordinary; the *sounds* are spectacularly ill-suited to his delivery. Read as many as the table enjoys, then move on. These are suggested public summaries rather than newly established catalogue records:

- A bwue umbwewwa, with a wittew scwatch awong the handew, wecovewed wivv a white gwove.
- A wed weathuh wawwet, with thwee wipped stwaps and a wusted bwass cwasp, wecovewed fwom the wivew woad.
- A wed child's mitten, wepaiwed wivv bwue thwead awound the thumb. Its matching mitten wemains unwocated.
- A woven wosemawy wweavv, bound in a wong wed wibbon, wecovewed awong the west wall aftew heavy wain.
- Thwee wittew bwass bells, thweaded thwough a wibbon and wwapped awound a wooden wattle.
- A weathuh wowkman's gwove, wivv wipped stitching acwoss the wight wist and weinforced fingews.
- A wheew fwom a small wooden wheewbawwow, wepaiwed with woughly wought-iwon wivvets.

Orrister never winks, corrects himself for comic effect, or acknowledges the difficulty. The listeners are here to remember things that mattered to someone. **The comedy belongs to his delivery, not to the Witnesses' work.**

#### While Dawn's Protest Begins

**On Dawn's route**, Julian's organized protest goes ahead. Its demands are sincere, even though its timing also gives the Party an opportunity. **Two Order guards are stationed at the top of the restricted spiral stair, behind the rear of the hall.** As the demonstration swells, they abandon that post to reinforce the public entrance. The **two guards in the foyer below remain on duty**.

:::read-aloud
A growing murmur reaches the hall from outside. It is not the usual sound of people waiting for a parade. A voice calls for the Keeper to be heard. Others take up the demand. Somewhere nearer the doors, a guard calls for space to be kept clear.

The calls become louder. Beyond the entrance, hundreds of Dawn supporters have begun moving into the marked processional route, holding it as a public protest. Orrister presses on heroically for another sentence before conceding that no one can hear him.

He turns, indignant, and calls for the Guard. Behind the back benches, **two Order guards leave their post** and hurry toward the public doors. An usher follows them into the aisle. All heads are turned to the commotion outside.

A voice beside you drops to a whisper.

DAWN AGENT: “Now. This way.”
:::

**Julian's guide** leads the Party from the back benches to the newly unguarded spiral stair. The guide knows the public building and the stair's location, but cannot grant clearance beyond it. Unless events establish otherwise, the guide stops at the stairwell and quietly warns that he doesn't know what they will encounter below. The Party must adapt.

If the upper guards did not leave because the demonstration failed or the Party exposed the plan, they remain a real obstacle as well. Do not make either pair disappear simply to reward choosing Dawn. Run the descent and foyer below from their actual positions.

#### Behind the Memorial Hall: The Restricted Descent

Julian's guide has brought the Party to the **back of the public hall**, not into the Ritual Chamber. The way ahead is straightforward, but it is still protected:

1. **Rear passage and spiral stair:** Two Order guards normally watch the stairhead. On Dawn's route, a substantial protest draws them toward the public entrance; if that diversion failed, they are still here.
2. **Spiral staircase:** Narrow stone steps descend out of earshot of the public benches.
3. **Long tunnel:** A straight, enclosed passage, with no branching shortcut, leads toward the ritual rooms.
4. **Lower foyer:** **Two other Order guards remain** immediately outside the chamber doors. The protest does not pull them from their post.
5. **Ritual Chamber:** Before Vara arrives, the only person inside is the **Book custodian**, stationed near the far dais.

If the Party descends while the upper stair is unwatched:

:::read-aloud
Behind the Memorial Hall, a narrow stone stair twists downward. The sounds of the commotion outside quickly fade above you. At the bottom, a long, close tunnel stretches ahead, its walls broken only by occasional lamps. Footsteps and whispers carry worryingly far along the stone.

The tunnel opens into a small foyer. Two Order guards stand before a pair of imposing doors. One watches the passage; the other waits beside a narrow table holding the day's ceremonial instructions. Neither shows any sign of abandoning the post.
:::

**The foyer guards are a real obstacle.** They have orders to admit the Keeper's procession and authorized personnel, not visitors from the public hall. The Party can attempt a ruse, negotiate, distract them, slip past, overcome them, wait for an opening or retreat. Use the ordinary rules for what the characters actually attempt. The Dawn guide knows where the stairs are but cannot declare the Party authorized. A noisy struggle may alert the custodian or draw attention from above. Do not require combat or waive the obstacle because the Party followed Julian's instructions.

**If the Party gets through before Vara**, continue to *The Ritual Chamber — Before Vara Arrives* below. It may find a place to watch unseen or act openly; neither is automatic. The two foyer guards are also the two Order Chamber Guards intended to take positions when the ritual party arrives. If they have been delayed, persuaded to leave, incapacitated or alerted, preserve that result. The upper-stair guards are separate and do not appear inside the chamber by default.


### If the Party Chose the Order: Vara's Escort

The Party reports to the House of Abiding in the morning. Its involvement is **known and authorized**. Kelda or an Order officer meets the visitors; Uldren has Vara ready to depart. The Party chooses where to walk—beside Vara, ahead to keep the street open, among the guards, or at the rear.

:::read-aloud
The House of Abiding is already awake. The doors stand open; a small procession of attendants carries flowers, folded cloth, and the last pieces of ceremonial dress out to waiting officials. The path before it is lined with people who have come early for a glimpse of the Keeper.

Kelda is at the entrance, directing the final arrangements. She spots you and approaches.

KELDA: “Aye. You're here. Good. His Prominence said ye'd be joining us. Tell me where ye mean to walk, so I know where to find ye when the street gets crowded.”

Uldren appears in the doorway, with Vara a few steps behind him. Vara is dressed in traditional Keeper's robes. She tugs at her sleeves anxiously, and for once she seems uncertain what to do with her hands. She turns her head and her eyes meet yours.

VARA: “Oh! [SELECTED PC]! Hi everyone! What are you doing here?”

Uldren's eyes meet yours, a warning there.

ULDREN: “They have asked to accompany you for the procession, Mistress Vara. His Prominence has graciously agreed. Isn't that right?”

KELDA: “Aye, and now you're here, Ah'm off. We've finally got a lead on wee Kiv, and ah won't have the Shattered pull a no'er stunt on the day. Ah trust ye can manage here.”
:::

Use Kelda's Kivren line **only if Kivren remains at large**. Otherwise she leaves to coordinate patrols against further disturbances. She will rejoin the chamber security detail later when the procession finally arrives at the Memorial Building.

#### A Moment Before the Procession

Let Vara talk with the Party as the last preparations finish. The ceremony has become real to her; her familiar curiosity is still there, but she is quieter. She might fiddle with the edge of her sleeve or close her hand around the compass. **Do not force a confession of fear** if the Party does not ask. If the chosen PC has a nickname earned in play, she may use it; if Trust was locked at 0, preserve the actual relationship instead.

If the Party asks how she is feeling, use whichever responses suit the conversation:

- **“Are you nervous?”** VARA: “A bit. Everyone keeps telling me what an honor this is and how brave I am. I thought perhaps I'd feel braver by now.”
- **“What worries you?”** VARA: “Doing it wrong. Everyone's counting on me. I keep thinking there must be something I'll forget when I get down there.”
- **“Do you want to go through with it?”** VARA: “I think so. I want to help. I just wish wanting to help made me less frightened.”
- **“What do you know about the Reading?”** VARA: “I know I'll read the Book. I know it's important. I keep having dreams about people I don't know. I suppose I'll understand more when I see it.”
- **“Can we stay with you?”** VARA: “I'd like that. Even if it's just until we reach the Hall.”

#### A Memory That Isn't Hers

**If [SELECTED PC] is with Vara and the established hook supports it**, let an unexpected memory surface while they are talking, This is a real mnemonic fragment from another life. Ideally, work this into a conversation they're already having.

:::read-aloud
Vara stops fussing with her sleeve. For a moment she looks straight at [SELECTED PC], but her expression changes, becoming softer and strangely familiar.

VARA: “Mom always said you were [TRUE, FAMILIAR TRAIT].”

The words come easily. Then she catches herself.

VARA: “That's—I'm sorry. I don't know why I said that. I don't even know your mother.”

She searches your face, startled less by what she said than by how natural it felt.

VARA: “It was a nice memory, though. I could feel how much someone loved you.”
:::

:::gm-note
**Selected PC hook:** If the PC has a Forgotten sibling among the Keepers, this may be a fragment of that sibling's relationship with them. **Neither Vara nor the Party learns that identification here.** Do not supply the sibling's Name, claim that Vara and the PC share a mother, or prescribe how the PC remembers their family.
:::

If the Party raises **Julian's warnings about the Reading** or tries to begin a political argument during these preparations, Uldren gently intervenes:

ULDREN: “I know you're concerned. I am too. But she's had quite enough people placing their worries on her shoulders this morning. Please, let her have a moment of peace.”

He is redirecting the timing, **not forbidding Vara to hear uncomfortable facts**. If the Party insists it knows something she urgently needs to hear, let it say so and let Vara respond for herself. Uldren does not know the Reading's concealed fate, and cannot honestly assure anyone that there is no danger. A sincere exchange here can affect whether she chooses to begin the rite; the Book clock does not start before she reads.

#### Along Founder's Way

:::read-aloud
The procession begins down the green path leading from the House of Abiding to Founder's Way.

Vara's steps are uncertain. Order adherents in front of the procession carry tall flags, the white sigil of the eclipsed sun waving before the gathered crowds.

The streets are full. People wave, call blessings, and lift children to see above the crowd. A woman offers a small bunch of flowers; an attendant takes it with a practiced thank-you. Shopkeepers pause in their doorways, then return to the work that will still need doing tomorrow.

Vara walks with Uldren, looking from one familiar face to the next. She manages a smile when someone calls her a hero. It lasts only a moment, and her eyes dart back down to the road.

Ahead, it's easy to see why this route was chosen. The Monument of the First Keeper is perfectly visible at the end of the road, rising high above the crowd. The stone monument's arms are raised high above its head. At the right time of day, it might appear to be holding the sun itself.

As the procession approaches the monument, the normally broad open mall, now crowded with people, is visible beyond it. The Memorial Building stands tall and imposing at the far end.
:::

#### A Borrowed Happiness

If the Party is walking close enough to talk with Vara, offer **one** more glimpse during the procession. It should make the Calling seem potentially *wonderful*, not merely alarming. Do not stack this with the selected-PC memory if the table is already absorbed in that conversation.

:::read-aloud
The smell of warm bread drifts from a bakery as you pass. Vara takes a breath and stops looking at the ground. A smile, unguarded and unmistakably happy, appears on her face.

VARA: “Oh. I remember this.”

She looks toward the shop, then shakes her head.

VARA: “No, I don't. Not this place. I remember sitting by a window, with someone asleep against my shoulder. They were old. Really old. Like, at least 40.”

Her smile returns, gentler now.

VARA: “I think they were loved. It doesn't feel like a dream. It feels like something I get to keep for a moment.”
:::

**Let that possibility stand.** She is not pretending happiness to hide fear: the Calling is allowing her to encounter genuine affection that might otherwise be inaccessible. Uldren can quietly check that she is all right, but he has no reason to suppress a peaceful, consoling experience.

#### Does Julian Protest?

**With the Party accompanying Vara, Julian's default decision is to cancel the coordinated blockade.** His planned distraction can no longer serve its intended purpose, and he does not want to create a confrontation for nothing. Individual Dawn sympathizers may still gather, hold signs or call for reform.

If you prefer to let the tension depend on Julian's judgment in the moment, optionally roll **1d6**:

| d6 | Julian's decision |
|---:|---|
| **1–2** | Dawn proceeds with the organized demonstration despite losing the Party's support. The route may become blocked, and the Party must respond. |
| **3–6** | Julian calls off the organized blockade. Small groups of independent protesters remain, but there is no planned obstruction. |

**If the route remains open**, let the Party's escort duty be real without requiring it to disperse a nonexistent blockade: choose positions, manage the crowd pressing close, and bring Vara safely to the Memorial Building. This fulfills Serevan's request when performed responsibly. Julian and Miriel are nowhere to be seen.

**If the demonstration goes ahead**:

:::read-aloud
The voices change as you reach the square beneath the Monument. Some people are still cheering. Others call for answers: “Tell us what she must do!” “Let the Keeper decide!”

A row of guards shifts to protect the approach to the Memorial Building, but suddenly hundreds of protesters have stepped into the way, shouting messages of reform, determined to be prevent the Keeper from reaching the Memorial Building.

An Order officer turns to your escort.

ORDER OFFICER: “You're up, lads. We need a way through. How do you want to handle it?”
:::

Allow the players to improvise. A negotiated opening, a safe diversion, or a convincing appeal may succeed; force has consequences. Neither the Guard nor Dawn's citizens become automatic enemies. If the Party fulfills its responsibility, Serevan honors the access promise. If it changes sides, abandons Vara, or events materially change the deal, carry those changes forward.

#### Arrival at the Memorial Hall

Once the Party has brought Vara through the crowds—or dealt with whatever delayed the procession—complete the escort through the **public Memorial Building**. The Witnesses' Ledger observance has been underway inside. The benches face the main entrance so the assembled citizens can see the Keeper arrive. Orrister Fenbottom, Master of Ceremonies, waits at the lectern near the doors.

:::read-aloud
The procession climbs the broad steps of the Memorial Building and passes beneath its open doors. Inside, sunlight fills a long hall draped in the Witnesses' navy-and-silver banners. Rows of benches face the entrance, occupied by citizens who have been listening to a solemn reading from the Hall of Remembrance Ledger. Many faces are wet with tears.

At the lectern stands a small man in magnificent ceremonial robes and an improbably tall pointed hat. He catches sight of Vara, draws himself up, and raises both hands.

ORRISTER: “Fwiends and fewwow wesidents! Pwease wise fow the awwivaw of ouw most honowed Keepew, Vawenya Caiwn!”

The congregation rises. Orrister bows with tremendous gravity.

ORRISTER: “Untiw the Veiw is wifted!”

The congregation responds as one:

ALL: "The Light Remains."

Cheers and applause echo through the Hall. Vara looks momentarily overwhelmed by the reception. Uldren offers her a quiet word, and the procession continues through the hall toward a passage behind the rear benches.
:::

If the protest spilled into the building or the procession arrived amid violence, adapt the welcome to the actual situation.

At the back of the hall, the **two upper-stair guards** recognize the authorized procession and make way. The spiral staircase leads down to a long, narrow tunnel, ending in a foyer with **two more guards** outside the Ritual Chamber doors. They likewise admit Vara, Uldren and the Party under its fulfilled escort agreement. The custodian waits inside near the Book. The two foyer guards can follow to their assigned chamber positions once the ritual party has passed; they are not additional defenders.

The Party retains the observation positions agreed with the Order, ordinarily near the front pews inside the chamber. Its access is legitimate, not a second stealth challenge. **If it broke its arrangement or changed plans, honor the consequences** instead of granting automatic authorization. Continue to *The Ritual Chamber — Arriving with Vara* below.


## The Ritual Chamber

The :ref[Ritual Chamber]{#location.ritual-chamber} lies directly beneath the Monument of the First Keeper, reached through the Memorial Building's **spiral stair, narrow tunnel and guarded foyer**. The public Hall is far above.

A long nave opens into a cross-shaped sanctuary. Rows of pews create lanes and cover. A circular dais stands beneath a domed ceiling at the far end, with the Book at its centre. The Order's symbol is inlaid at enormous scale into the floor around the dais and repeated on the underside of the dome. Small apertures matching the symbol's rays admit shafts of daylight from the Monument above; as the eclipse deepens, the pattern of light visibly shifts around Vara.

:::read-aloud
Beyond the doors of the foyer, you find a vast underground cathedral. The large open space seems to absorb sound and light ahead of you. Ray-thin shafts of bright sunlight pierce the darkness from the top of a dome, and under them, a podium stands on raised dais. Dull flickerig light comes from iron candleabras that stand along the walls where columns frame recesses that raise to an ornate ceiling, painted in frescoes depicting the storied history of the colony. Long rows of pews stretch toward the dais. On the podium, starkly illuminated by the shafts of bright light, rests a surprisingly small, simple book.
:::

:::secret
A sealed wall behind the dais conceals the passage that eventually leads toward Crescent Island.
:::

The room's tactical grammar:

- **Main aisle:** the fastest path to Vara, and the line Kelda prefers to hold.
- **Pews and side aisles:** slower approaches with cover.
- **Cross arms:** room for guards, flanking, and Serevan's control position.
- **Dais:** Vara, Uldren, the Book, and the ritual's fixed Keeper position.

:::design
The production map brief fixes a usable default observation position and defender layout. Illustrated map production can preserve that geometry while adding visual dressing. Actual access, reconnaissance and late arrival supersede the default positions.
:::

### Before Vara Arrives

**Use this only if the Party gets into the chamber ahead of the procession**, as it might through Dawn's infiltration.

:::read-aloud
The room is empty save for a single attendant behind the far dais, their back turned to you, unaware of your presence.
:::

Determine what the **Custodian** can perceive using actual light, cover, distance and the ordinary Stealth rules. The Party can hide, observe, speak, investigate or otherwise act with the time it truly earned. Do not treat this as automatic invisibility or as a guaranteed confrontation.

### When the Procession Arrives

Use **one** of the openings below according to where the Party actually is. If it split into groups, describe each group's vantage point. If Dawn's plan was exposed, or the Party enters after the rite begins, use the established guards, positions and Reading progress.

#### Arriving with Vara — The Order's Escort

The Party enters alongside the Keeper and her attendants.

:::read-aloud
The custodian waiting beside the book bows and steps aside. Vara slows as she sees the lectern at the far end. Her hand rises to straighten a sleeve that is already perfectly straight.

For a moment she glances back toward you, as though making sure you're still there. Then she squares her shoulders and continues towards the platform, Uldren walking beside her.

Behind you, the remainder of the procession begin filing into the room, filling the pews. Serevan and Kelda walk up and stand near the dais while the Order takes its places.

Kelda motions for you to take a seat up front.
:::

Let the Party occupy the positions allowed by its escort arrangement; the usual observation place is at the front pews, **30 feet south of the lectern**. Vara can still hear an honest concern before she begins.

#### Watching from Hiding — Dawn's Infiltration

If the Party entered the chamber before Vara and **actually remained unnoticed**, it can watch the ritual party arrive from whatever cover it chose.

:::read-aloud
From your places, you hear footsteps beyond the chamber doors: several sets of measured boots, softer voices, and the rustle of ceremonial robes.

The doors open. Attendants and flag-bearers enter the chamber, filing out along the aisle. After a moment, Vara enters beside Uldren, her gaze lifting to the great dome before settling uneasily on the Book ahead. Serevan follows, speaking quietly to an attendant. The custodian at the far lectern bows and moves aside.

Vara reaches the dais. She smooths her sleeve with one thumb, pauses, and looks toward the rows of benches. Then she turns towards the Book.
:::

Place only the guards and officers still available after the Party's approach. The two foyer guards normally move to the side approaches if they were not diverted or stopped. Kelda commands the central aisle **if she has returned**. The custodian falls back into the pews with the rest of the attendants. A concealed PC may stay quiet, reveal themselves, try to reach Vara, or take any other action the circumstances permit. **Do not have Vara automatically spot the Party**; honor the characters' actual Stealth and positioning.

## The Reading: From First Name to Last

If the Party remains seated or concealed, this is a complete ceremony. Play the following stages as a series of significant moments, with breathing room for the Party to speak or act at any time.

The first part should give the players an uncomfortable reason *not* to intervene: Vara appears to be receiving a gift. She encounters warmth, belonging, delight and knowledge as well as grief. The danger is **not** that the Book is poisoning or mind-controlling her. The danger is that a beautiful, voluntary experience is being used to concentrate an unbearable responsibility in one person.

If the Party challenges her during these early stages, stop and adjudicate that challenge under *Encounter — When the Party Intervenes*. It can try to persuade her **before** the time pressure begins. If she insists on continuing, return to the ceremony where it stands rather than treating the first words as the start of twelve tactical pages. **The final twelve-page countdown begins only at *The Unwritten Space* below, and only if the Party contests those last pages.**

:::gm-note
**What the Book contains:** Only names. It supplies no written life stories, dates or explanations. While reading, the Keeper experiences those names as lives. Every borrowed memory is genuine in feeling, but not every fragment can be identified. Do not make Vara's experience uniformly painful or imply that her willing acceptance is fake.
:::

### The Early Reading

#### The First Names

:::read-aloud
A hush settles over the chamber. Even the shifting of robes against the pews gradually stops.

Serevan approaches the foot of the dais but does not ascend it. He looks toward Vara with an expression almost tender.

SEREVAN: “Mistress Cairn. Whenever you're ready.”

Vara reaches out, hesitates, then picks up the simple leather book. She turns it over in her hands before opening it. She looks around the room one more time, searching the eyes of those gathered.

VARA: "Do I have to stand?"

Before Serevan can answer, Uldren interjects.

ULDREN: "Of course not."

And as if he had predicted this need, he produces a cushion and places it on the dais in front of the podium. Vara sits down, cross-legged, and looks up at him.

ULDREN: "Take your time. I'm right here if you need anything."

VARA: “The light remains.”

She opens the book in her lap and begins to read.

She reads a name. Then another, and another. Her voice is tentative at first, speaking the unfamiliar syllables slowly and carefully. The Book looks far too small to carry all the attention suddenly given to it.

When she turns the first page, a thin line of sunlight crossing the dais begins to narrow. The change is so delicate that it might be a cloud passing over the sun.
:::

Give the Party room to act. **If it does not, Vara continues.**

#### The Names Gather

:::read-aloud
The names continue. Some come in long, crowded sequences; others stand alone, spoken into the silence as though there ought to be someone present to answer.

You don’t recognize the names, but you can tell they come from all walks of life.

Vara stops at one. Her mouth forms the name again without sound. For a fleeting instant she smiles, surprised by something no one else has heard. Suddenly she laughs--a startled, delighted sound that carries farther than she expected, but almost as suddenly, the smile fades, and tears gather in her eyes. She moves on.

Across the great symbol beneath the dais, the edges of the sunlight grow less distinct.
:::

If no one intervenes, continue.

#### The Lives Between the Names

:::read-aloud
Vara's voice has found a rhythm. Every few names, it breaks: a sharp breath, a tremor, a pause that seems almost like grief. 

The names here seem to come in waves. As she reads what seems to be dozens of names in succession that all sound like common Kobold names, Vara openly weeps. She takes a moment, looking up at the domed ceiling, her head resting against the podium behind her.

You follow her gaze upward and notice for the first time the sigil of the Order, carved ornately into the underside of the cathedral's dome. The light, which from outside is streaming in through the eight rays that surround the symbol of the eclipsed sun, seems to be becoming more diffuse. The faces painted high above you harder to distinguish, and the chamber seems larger in the gathering dark.

Vara composes herself. For all the tears, she looks more certain, not less.

She reads on.
:::

If the Party remains a passive observer, advance.

#### The Unremembered

:::read-aloud
As Vara continues to read, the chamber grows dim enough that the remaining shafts of sunlight seem almost solid, narrow lines drawn between the dome and the lectern.

Vara blinks away tears, staring at the open pages, then looks toward Uldren.

VARA: “There are so many.”

He does not answer for her, instead silently producing a handkerchief and offering it to her.

She takes it.

Serevan stands motionless at the side of the dais. His hands are clasped, his attention fixed on Vara with an intensity that makes the rest of the room feel very far away.

She turns another page.
:::

If unopposed, Vara continues.

### The Unwritten Space — The Final Twelve Pages

:::read-aloud
The pattern has changed now.

Each page of the book seems to contain only a single name. Vara reads each one in turn. Once, she looks up at the pews with an expression of recognition, though no one there has moved.

Uldren watches her rather than the Book. He shifts a little closer, uncertain whether she needs help, then holds his place when she continues on her own.

Only a narrow thread of daylight remains, the rays casting on the dais now reflecting crescent slivers.

The end of the book appears to be nearing.
:::

:::gm-note
**Now or never.** If the players aren't following, tell them plainly, before proceeding: **“There are twelve pages left. If you intend to intervene, this is your last meaningful window.”** If the Party lets her read **some** of those leaves before acting, start the count at the number already completed, not at zero; if it waits until she reaches for the pen, there is only one page left.
:::

### The Burden

:::read-aloud
When Vara reaches the last page, her eyes widen in surprise. She looks at the final name for a very long time, and a small, almost disbelieving smile crosses her face. Her voice drops to a whisper.

VARA: “Papa?”

She trembles.

VARA: “Oh Papa. I’m so sorry that I forgot.”

Serevan takes the pen and inkwell from the podium and places them within her reach. Then he steps away, leaving her alone. The dim, remaining light makes it seem like she is the only person in the universe.

Vara turns the page, then looks from it to the pen. Her hand hovers above it.

Resolve crosses Vara's face. She takes up the pen.

She looks once across the chamber. Then, without waiting for permission, she writes, very simply: **Varenya Cairn**.

The last thread of light disappears, and in the same instant every candle in chamber goes out. The room is impossibly dark. The only sound is the pen striking the stone floor, echoing through the silence.

Then suddenly, all at once, the sunlight returns.

Someone beside the lectern draws breath to speak, and does not. Uldren's hand remains half-raised toward a place that is suddenly empty. He looks at it for a moment, then lowers his hand.

The Book remains open. The ceremony has ended.

And there is a name written on the open page that no one recognizes.
:::

:::gm-note
**The Reading has succeeded.** The Colony and the PCs have forgotten Vara. The players remember her. If the Party never intervened, no tactical encounter occurred. If a final-page contest occurred, this is the resolution **only when** it actually reaches completion. Continue with *Closing Narration and Campaign Handoff* below; do not narrate her disappearance a second time.
:::

# Encounter

## Running the Reading

| Keep in view | What matters |
|---|---|
| **When to use this encounter** | Only if the Party challenges or interrupts the ceremony. Watching it to completion is a valid outcome with no initiative. |
| **Serevan's response** | At the first challenge to Vara, he angrily demands silence. If the Party persists, he orders Kelda (or an available officer) to escort it out. **Resistance** can make this a fight. |
| **Vara's choice** | A meaningful Appeal can change her decision. Physical restraint can prevent completion without securing her agreement. |
| **Appeals** | **One attempt per PC across the whole Reading**. Trust 0–4 sets the DC; [SELECTED PC] has a **+1 circumstance bonus**. For six PCs Vara begins at Resolve 3. |
| **Book clock** | Only the final twelve Name-Pages are an action-by-action countdown, normally three per round. Appeals used early stay used. |
| **People and positions** | The single *The Order in the Chamber* section covers where Vara, Serevan, Kelda, Uldren, the foyer guards and custodian are, how they react, and what they do in combat. |
| **Forced interruption** | If Vara wants to continue but cannot, count **two full uninterrupted rounds** of inability. If she is actually removed from the Ritual Chamber, the rite ends immediately despite the usual Keeper's Ward restrictions. |
| **Outcome** | **Either stopped path:** the light slowly returns and a terrified Serevan orders the Order to stand down. **Successful Reading:** Vara is Forgotten. Veilstep is only a contingency if Serevan is subsequently threatened. |

### When the Party Intervenes

**Serevan does not permit an orderly debate during the Reading.** Once the Party begins questioning Vara about whether she should continue, he becomes openly incensed—whether he invited them as observers or they have emerged from hiding. This is a threat to the only protection he believes the Colony possesses. His restraint as a politician does not translate into patience here.

An initial objection does not start combat, but it **does** bring an immediate demand to stop speaking. If the Party complies, the ceremony resumes. If it continues challenging Vara or refuses to withdraw, Serevan orders it removed. Kelda attempts an escort before force, but resistance to removal can begin combat.

#### The First Challenge

Use this response when the Party first questions Vara's participation. Adapt the point of interruption to where the Party is; Serevan reacts just as sharply to authorized escorts as to uninvited spectators.

:::read-aloud
Vara turns toward your voice, an answer already forming. Before she can speak, His Prominence turns so sharply that his robes whisper against the stone.

SEREVAN: “Enough!”

The word cracks through the chamber. His customary gentle manner has vanished.

SEREVAN: “You would question the Keeper *now*? Here, with the lives of this entire Colony depending on her? No. You will be silent. You will not burden her with your doubts at the very moment she has taken up this mantle.”

Vara looks between him and you. Uldren shifts closer to her, but says nothing yet.
:::

**Let the Party respond.** Serevan is not inviting rebuttal; if the Party continues addressing Vara, he follows through immediately. Vara may still hear an argument, respond, or make a decision. Serevan's outrage cannot dictate her choice or invalidate a successful Appeal.

If the party attempts an appeal based on Vara's life:

:::read-aloud
SEREVAN: "You believe one innocent life is too high a price. You are about to name thousands in her place"
:::

#### Serevan Orders Their Removal

If the Party persists after the warning, his order is immediate, not the result of another lengthy argument:

:::read-aloud
SEREVAN: “Captain Varruk. Escort them out of this chamber. Now.”

Kelda steps into the aisle and gestures toward the doors.

KELDA: “Ye heard His Prominence. Out. I'd rather ye walked.”

Uldren stands and moves closer to Vara. Vara looks between the speakers, trying to follow what is being decided around her.
:::

If the Party agrees to leave, let it go: **no fight is required**. If it refuses or attempts to keep addressing Vara, Kelda advances to escort it physically, using ordinary movement and restraint. **If it resists removal, roll initiative** and apply the actual actions. 

#### The Order in the Chamber

Use this **single reference** for initial positions, reactions and tactics if the ceremony becomes contested. Honor the actual entry route: the Party retains its earned seats or hiding places, and anyone removed or delayed earlier does not reappear merely because initiative was rolled.

- **Vara — on the dais:** Usually seated cross-legged on Uldren's cushion with the Book in her lap. She wants to finish, but she can hear the Party and decide otherwise. Trust determines how readily their words reach her; it never takes away her choice. She may answer **“I can hear you. I just don't agree,”** or **“Please stop speaking for me.”** If prevented from reading against her will, she remains herself rather than becoming a willing participant in her rescue.
- **Serevan — near the dais:** Incensed by the first challenge, he demands silence; continued argument brings an immediate order to remove the Party. **“You have no idea what you are risking.”** Once combat begins, he uses his control abilities and orders defenders to restore Vara's ability to read. He believes the Reading is the Colony's protection. **When the rite ends for any reason, he is terrified and orders a stand-down**, not another attack.
- **Kelda — in the main aisle, if present:** Carries out Serevan's order, first offering to escort the Party out. **“Don't make me put ye on the floor. Just walk.”** If resisted, she holds the shortest approach to Vara, uses workable nonlethal restraint and protects attendants from harm. She doesn't hunt isolated enemies unless necessary. If she is still away on Shattered business, use only the personnel actually present; never substitute her full capabilities.
- **Uldren — beside Vara:** Protects her safety and keeps the confrontation from swallowing her voice. **“One voice at a time. Let her speak.”** He supports her wish to continue while that remains her choice. If she chooses to stop, he stays with her and supports leaving. If she is forced to stop, he protects her physically without claiming that the Party has secured her agreement.
- **Two Order Chamber Guards — side approaches:** These are the **same two guards from the lower foyer**, not extra defenders. They assist Kelda with removal, protect the approaches and act only if available after the Party's route inside.
- **Book custodian — attending, not fighting:** The attendant who was alone in the chamber before Vara arrived is **not** a third chamber guard or another Keeper. Their position and awareness depend on the Party's earlier entry; they withdraw from danger rather than joining the tactical formation.

#### When Combat Starts

The Order first attempts **removal**, not punishment. Roll initiative if the Party resists Kelda's escort, physically obstructs Vara or the Book, attacks, or otherwise makes their opposition a contest of immediate actions. A spoken objection alone is not a combat trigger.

:::read-aloud
Kelda plants herself in the central aisle, her shield turning toward the closest obstruction. The chamber guards step into the side approaches.

KELDA: “Last chance. Walk away.”

Serevan's voice is tight with anger.

SEREVAN: “Remove them. Mistress Cairn—continue.”

Vara looks from the names in her lap toward the people advancing between the pews.
:::

Start with **the actual positions, remaining guards, and the current point in the Reading**. If Vara still can read and wishes to, she continues; if the Party prevents it, begin tracking full rounds of interruption as described below. Earlier ceremony pages do not suddenly become a four-round clock. When the ritual ends, combat in defense of the rite ends immediately on Serevan's stand-down order.

### Vara Trust and the Appeal DC

Resolve the relationship history from earlier in Act I before any contested Appeal. If the Party never challenges the rite, no one needs to roll against this DC.

**Vara Trust (0–4)** is earned through four opportunities (see the [Act I overview](/docs/act-1/#varas-trust)). Add 1 for each that happened:

1. **Inclusion:** the Party allowed Vara to accompany the first investigation after meeting her.
2. **Confidence:** the Party recognized that her unexplained compass might matter, and deliberately kept her confidence when Serevan asked about suspicious objects.
3. **Continued participation:** the Party again allowed Vara to accompany the Incursion Investigation after the danger was known.
4. **Respecting her agency:** at An Opportunity, with Vara absent, the Party affirmed that she must remain the decision-maker.

If the Party refused Vara's first request to accompany them, **Trust is locked at 0** for this encounter.

> **Appeal DC = 40 − (2 × Trust)**

| Trust | 0 | 1 | 2 | 3 | 4 |
|---|---:|---:|---:|---:|---:|
| Appeal DC | 40 | 38 | 36 | 34 | **32** |

**Selected PC receives a +1 circumstance bonus to their Appeal.**

With little or no Trust, Vara is wary of outsiders deciding what she should do; she still deserves to be heard, and the Party can still try. With strong Trust, she knows the Party is speaking from real shared experience: **“I know you care about me. I'm listening.”** That is not the same as agreeing. Trust lowers the difficulty of reaching her; it never automatically cancels her responsibility, her fear for the Colony, or her right to say no.

#### Vara's Resolve

> **Starting Resolve = max(2, ⌈P ÷ 2⌉)**, where P is the number of participating PCs.

At a six-PC table Vara begins at **Resolve 3**. Resolve can never exceed its starting value. It measures the strength of her intention to complete the Reading; **do not assign each point a named reason or require players to address a particular category**. When an Appeal succeeds, narrate a moment of real hesitation or reconsideration suited to what the character just said. When Resolve reaches 0, she decides to stop.

### The Book Clock — Final Twelve Pages

::clock[Book of Names: final ritual pages]{segments=12 note="This clock begins only when the last twelve Name-Pages remain and the Party contests them. Vara normally reads three per round, never more than four between the starts of her turns."}

If the Party waits to act **until the start of The Unwritten Space**, set the clock at **0/12 final pages completed**. If it deliberately waits while Vara reads some of those final pages, **those pages still count**: establish the remaining time from what it actually let happen. Do not reward waiting until the pen is raised with a fresh twelve-page window.

If the Party began a physical confrontation earlier, track the struggle using real encounter turns without accelerating the whole Book into a few six-second rounds. The final twelve-page clock begins when Vara genuinely reaches those last leaves. Early pages are **not** secretly consumed from that count.

Once active, every successful **Read a Name-Page ◆** advances **one final page**. Vara normally uses up to three actions to read three pages on her turn, with a ceiling of **four completed pages between the starts of her turns** (including a critical-failure Appeal's free page). **The twelfth and last page includes the final inherited Name and Vara's own signature.** Completing it finishes the Reading immediately.

#### Running the Final Window in View

Tell the players when the final twelve-page clock appears, and make their options clear before they commit actions: **Appeal to Vara ◆◆**, interrupt her reading, or make space to do either. **Appeal to Vara is a once-a-day action.**

When a final page is completed, turn the physical page or card and announce the count. Track completed pages since the start of Vara's turn separately; reset that turn count at the start of her next turn.

**If the Party began interfering earlier, don't discard successful Appeals or positional gains.** Carry Vara's remaining Resolve, **every PC's used-or-unused single Appeal**, guard positions, wounds and other consequences into the last-window clock.

When the twelfth page is completed, use *The Burden* above.

#### Handling the Book

The Book's **ritual place remains the dais**. Vara, recognized as Keeper, can lift it from the lectern and read it while seated on Uldren's cushion; this does not make the Book portable outside the ritual position. Unrecognized creatures still cannot turn, close or manipulate its pages. Keep the established Keeper-recognition restrictions and mnemonic backlash in force.

::embed{#source.book-of-names section="Keeper-Bound Handling"}

Short of handling the Book, the Party can still interfere with the Reading by:

- obscuring the visible page without touching or manipulating the Book;
- blocking Vara's physical or visual access;
- occupying the ritual approach;
- applying ordinary conditions that interrupt her reading, speech, actions, or manipulate actions;

If Vara still intends to continue once access is restored, she resumes from the current page.

#### Keeper's Ward

Once Vara begins the Reading, mnemonic pressure fixes her to the Keeper's ritual position. The Ward doesn't make her invulnerable; it exists so that nobody else decides where the Keeper stands. While she willingly continues:

- she cannot be forcibly moved, teleported, or carried without her consent;
- the Order cannot drag her back if she chooses to leave;
- the Party cannot solve the encounter by teleporting her out.

She can still be grabbed, restrained, silenced, blinded, stunned, knocked unconscious, or otherwise kept from reading. If she voluntarily stops or leaves the ritual position, the Ward ends at once.

### Appeal to Vara ◆◆

**Auditory, Concentrate, Emotion, Linguistic, Mental**

**Frequency:** **once per PC per day**. New evidence, a change in tactical circumstances, or new stages of the ceremony **do not refresh** the attempt. Track one used Appeal marker per PC.

The PC makes their best argument directly to Vara and attempts a **Diplomacy** check against the Appeal DC. The argument's quality is represented by the roll; players need not deliver a polished speech.

**[SELECTED PC] gains a +1 circumstance bonus** to their Appeal because of Vara's unusual familiarity with them. The bonus still applies if Trust is locked at 0.

- **Critical Success:** Reduce Vara's Resolve by 2.
- **Success:** Reduce Vara's Resolve by 1.
- **Failure:** No change.
- **Critical Failure:** No change to Resolve. **During the final 12-page clock**, Vara immediately reads a Name-Page as a free action. **Before that** she recommits to the Reading and the ceremony continues at its natural pace; no final-page counter advances.

When Resolve reaches 0, **Vara voluntarily chooses to stop**. Serevan cannot countermand that choice or restore her Resolve by force.

#### Giving an Appeal Its Meaning

Ask the player to make their best argument, in-character or in summary, then roll. The check represents whether their words reach her, with Trust and actual evidence accounted for above.

If an Appeal fails, Vara can respond with uncertainty or disagreement rather than simply ignoring the character. Possible responses, depending on what was said:

- VARA: “I know you're trying to help. I just don't know what happens to everyone outside if I stop.”
- VARA: “It's so heavy. So heavy. I have to keep going.”
- VARA: “I'm afraid too. But being afraid doesn't mean I don't want to do this.”
- VARA: "I'm only one life. How can I make a different choice than everyone before me?"

On a successful Appeal, her composure changes and she visibly reconsiders, but she continues while Resolve remains. Serevan's anger and removal order remain in effect throughout.

Uldren listens to Vara. When she voluntarily stops, he moves beside her without hesitation: **“Then we're leaving.”** If the Party restrains or incapacitates her instead, apply ordinary effects and preserve the current page; temporary inability to read is not voluntary consent.

#### Player Leverage

The Party can address the encounter three ways at once:

- **Relationship:** use each PC's **single Appeal** to persuade Vara; a successful roll lowers Resolve.
- **Timing:** an early intervention creates room to speak or obstruct the ceremony; **in the final twelve pages**, interrupt Read a Name-Page actions to buy rounds.
- **Formation:** withstand or evade the Order's attempt to escort the Party out so it can reach Vara or disrupt the Book.

> Attack Kelda, interrupt Vara, interfere with the Book, or spend two actions trying to reach her?

### When the Reading Is Interrupted

There are **two different ways a Reading can stop**. Neither uses the final-twelve-pages clock to determine how long a physically blocked ceremony lasts.

- **Vara chooses to stop:** Her decision is effective immediately, even mid-round. The Keeper's Ward ends, the Book stops progressing, and the sunlight begins to return. Serevan orders his people to stand down at once.
- **Vara is prevented from proceeding against her choice:** Serevan orders the Order to restore access, and combat may continue. **If she remains unable to read for two consecutive full rounds, the ritual ends**, regardless of whether she changes her mind. The light begins returning and Serevan orders a stand-down. The Party has stopped the rite, but has **not** won Vara's consent.

**Counting two full rounds:** Start the **0/2 interruption counter** at the first of Vara's turns on which she wants to continue but **cannot read** because of the Party's ongoing interference (whether or not the final twelve-page clock has begun). If she is still unable when her **next** turn begins, one full round has elapsed (**1/2**). If she is still unable at the start of the **following** turn, two full rounds have elapsed (**2/2**) and the ritual ends immediately, before any new Reading action. If the obstruction is actually removed and she regains the ability to proceed before that point, reset the interruption counter to **0/2**. If the Party reestablishes the obstruction later, it must hold for two new full rounds. A briefly missed action or a voluntary momentary pause is not the same as two full rounds of forced inability.

**Removing Vara from the chamber:** The Keeper's Ward normally prevents forced relocation while she willingly continues the rite. **If the Party nonetheless succeeds, through an earned exception or other actual events in play, in getting her physically out of the Ritual Chamber, the Reading ends immediately.** Do not require the two rounds. If she walks out because she *chooses* to abandon the Reading, that is the voluntary-stop branch instead.

**Both kinds of cessation have the same visible ritual response:** the eclipse begins to reverse and the chamber brightens. This surprises Serevan; he is **terrified**, not relieved. He orders a stand-down before asking, **“What have you done?”** The return of light does not prove that the accumulated Weight has vanished or that the Colony is permanently safe.

#### Serevan's Escape — If Hostilities Resume After the Stand-Down

Serevan **does not escape instead of recognizing the ritual's end**. He wants the rite to finish; when it fails, the returning daylight visibly overturns his confidence. If he remains conscious and present, let him order his people to stand down and speak his frightened question. **Veilstep** is a contingency for a *new* threat to him—for example, if the Party tries to kill or seize him after the stand-down despite the Order's withdrawal. It is not an automatic consequence of a forced stop or a way to restart the fight.

:::secret
A sealed wall behind the dais conceals the old Dawn tunnel leading toward Crescent Island. Serevan knows this threshold and has prepared a single-use way to cross it without opening the masonry. Keep the passage secret unless player action reveals it.
:::

**Veilstep ◆◆ — Occult, Concentrate, Teleportation**

**Frequency:** once during this encounter. **Requirement:** Serevan is conscious, can act, and is within **60 feet** of the sealed rear wall behind the dais.

**Effect:** Serevan phases across the boundary into a known unoccupied space in the sealed Dawn tunnel immediately beyond the wall. The wall remains intact; he cannot carry another creature. This uses two actions and can be interrupted or prevented by applicable effects that stop teleportation or his ability to act. **Use it only in response to subsequent hostilities or a credible attempt to detain him, not as the Order's response to a completed interruption.**

If seen escaping:

:::read-aloud
Serevan backs toward the wall behind the dais, his eyes still fixed on the light returning overhead. The edges of his robes blur against the stone, and then he is gone. The wall remains untouched.
:::

Run the ability on Serevan's actual turn and from his actual position. Do not grant him an invulnerable exit, regenerate HP, or conceal a failed attempt. Its exact action still needs to be reconciled with his supporting creature profile before play.

## Resolution

:::branch[Vara chooses to stop]{when=path.the-reading-is-stopped}
When Resolve reaches 0—or Vara otherwise **freely decides not to continue**—the Reading ends immediately.

- The Keeper's Ward ends; the Book's final-page clock, if active, stops.
- Uldren supports Vara's choice and departure.
- **The light slowly returns. Serevan orders the Order to stand down.**
- There is no further fight to force her to read. Vara retains the agency to leave.

This is the strongest outcome for Vara's agency, not proof that the Colony has solved its burden.
:::

:::branch[The Party stops the Reading against Vara's choice]{when=path.the-reading-is-stopped}
The Party can stop the ritual through sustained restraint or denial **without persuading Vara**. Record the distinction:

> **Reading stopped; Vara did not choose to stop.**

- While Vara still wants to read, the Order continues fighting to restore her ability to proceed.
- **After two consecutive full rounds in which she remains unable to proceed**, the rite ends. If she is actually removed from the chamber despite the Ward, **it ends immediately** instead.
- **The light begins returning, and Serevan orders all combatants to stand down.** 
- Vara's survival does not mean her consent was respected. Give her room to be angry, frightened or uncertain. Do not force gratitude.

Serevan's prepared escape is available **only if the Party renews hostilities or attempts to detain him after the stand-down**, not as the forced stop's default conclusion.
:::

::::branch{when=path.the-reading-succeeds}
When Vara completes the final page and writes **Varenya Cairn**, the ritual succeeds immediately and the eclipse releases.

:::secret
Vara is forgotten by the Colony and by the Party's characters. The players remember her.
:::
::::

### Closing Narration and Campaign Handoff

Choose the ending that actually occurred. **Once the ritual stops, the Order stands down.** Do not extend combat by inertia or have Serevan flee before reacting to the returning light. If the Party resumes violence against people who have stood down, that is a new escalation with its own consequences.

**When Vara chooses to stop:**

:::read-aloud
Vara's hand stays above the page. She looks away from the Book, toward the people she has come to trust.

VARA: “I don't know what happens next.”

Uldren moves beside her and crouches down, meeting her eyes.

ULDREN: “Then we find out.”

She closes the Book and steps away.
:::

**When the Party prevents completion against her choice:** Describe how she is still being restrained or denied access at the moment the second full round ends—or how she actually leaves the chamber. If she is conscious, allow her to object or ask, **“What are we going to do with what is still here?”** Uldren looks first to her safety. The interruption's success is not her agreement, and neither she nor the Party should be narrated as though it were.

**For either stopped outcome, once the rite actually ends:**

:::read-aloud
For a moment, the chamber seems to hold its breath.

Then, slowly, the narrow shafts of light above the dais begins to brighten. The darkness retreats as daylight slowly returns to the chamber.

Serevan stares upward, his face draining of color. He looks from the light to the Book, then to the people around him. His certainty has given way to something much more naked.

SEREVAN: “Stand down. All of you.”

The guards lower their weapons. For several moments he watches the returning sunlight as if waiting for something terrible to follow.

SEREVAN: “What have you done?”
:::

**If Vara has been carried or otherwise taken out of the chamber, adapt the perspective to the characters' actual locations.** Those left with Serevan can hear his order and see the chamber brighten; those outside see the recovering light from where they are. Do not teleport anyone back to witness the line.

**Play Serevan's question as terror, not anger or an accusation he can substantiate.** For generations he has believed that interrupting the Reading risks disaster; now he is watching the light return with no understanding of what happens next. 

**When the final page is completed:** Use *The Burden* above, adapting the passage to whatever happened if the Party contested the Reading. Do not narrate Vara's disappearance twice.

**For a successful Reading only**, state the player/character boundary out of character: the players remember Vara; the characters no longer consciously remember her. That tension is intentional.

## GM Reference

**Supporting Combat Profiles**

- :ref[Vara at the Reading]{#creature.vara-cairn}
- :ref[Serevan at the Reading]{#creature.serevan-ilvar}
- :ref[Uldren at the Reading]{#creature.uldren-harthwright}
- :ref[Order Chamber Guard]{#creature.order-chamber-guard} (two)

The chapter owns Trust, the **once-per-PC Appeal**, Resolve, the **final-twelve-pages** clock, Serevan's removal order, the **two-full-round interruption limit** and the immediate ending if Vara leaves the chamber. Supporting profiles own individual actions and reactions; **update Serevan's creature profile** to make the stand-down apply to either stopped outcome and Veilstep a contingency only for hostilities afterward. Early ceremony beats are narrative progression, not numbered clock pages; once the final clock begins, keep every page completed even if the rite is interrupted.


**Production Layout**

Map specification: :ref[Ritual Chamber Floor]{#map.ritual-chamber-floor}. These are the encounter's default keyed positions; actual play takes precedence.

Use a **100-foot-long nave**, **60 feet wide**, opening into an **80-foot-wide northern cross arm**. Put the dais in the final 20 feet, the lectern at its centre, and the stair entrance at the southern end. Two banks of pews flank a 10-foot central aisle; leave side aisles and cross passages. State which pews provide cover and require movement over them before initiative. Do not assign invented damage or checks to ordinary furniture.

For an unopposed **authorized** arrival, let the Party take the positions its access agreement allows before the rite. The default observation position is at the front pews, **30 feet south of the lectern**, not at the far entrance. A covert Dawn arrival may reach the chamber before anyone but the custodian is inside, or may be delayed at the lower foyer. **Use the actual result**. Vara stands at the lectern after her arrival; Uldren is adjacent; Serevan is 10 feet behind and to one side. Kelda holds the main aisle **if she has returned**. The two foyer guards ordinarily cover the side approaches **if they can rejoin the rite**. If the Party arrives late or the rite has started, preserve positions and completed pages.

**Approach topology:** On the GM's sketch, show the **rear of Memorial Hall → guarded upper spiral stair → long narrow tunnel → guarded lower foyer → chamber doors → nave**. Mark **two separate guards at the top**, **two separate guards in the foyer**, and **the lone custodian near the far dais before the ritual party arrives**. The upper pair leave their post only if a real public disturbance draws them away; the lower pair stay to protect the ritual approach. Don't conflate the upper pair with the two combat-profile chamber guards. The public hall needs a map only if player actions make positioning there important. Track time lost to negotiation, stealth, fighting or retreat along this actual route.

The concealed wall behind the dais belongs on the GM layer only. Serevan's one-use **Veilstep** can carry him through it into the sealed Dawn tunnel **if renewed hostilities require an escape after the ritual has ended**; it is not the forced-stop resolution. Do not reveal Crescent Island or treat this as an entrance the Party can simply walk through.


:::design
**December 2026 revised encounter ruling:** Serevan responds with visible anger at the first challenge, demands silence and orders removal on continued objection; resisted removal may lead to nonlethal combat. Every PC gets exactly **one** Appeal throughout the event; [SELECTED PC] receives **+1 circumstance** (nonstacking). Resolve has no named categories. **Any actual end to the ritual** causes the eclipse to reverse gradually. A voluntary stop is immediate; a forced stop occurs after **two consecutive full rounds** of Vara being unable to proceed despite wanting to, or **immediately if she is removed from the chamber** despite the Ward. In both cases a terrified Serevan orders the Order to stand down and then asks, **“What have you done?”** His prepared Veilstep remains only as an escape contingency if the Party renews hostilities or attempts to detain him after that stand-down. The Serevan creature profile and character brief require a matching continuity patch.

**December 2026 pacing revision:** The initial Calling and early Reading allow Vara to experience *generous* memories—pleasure, affection, belonging, and a conditional memory of [SELECTED PC] without prematurely revealing the Forgotten sibling's identity. The Book still contains only Names, and her willingness is sincerely her own. The first stages of the Reading are narrative, not a twelve-page combat clock; the **final twelve single-name leaves** at *The Unwritten Space* establish the now-or-never tactical window if the Party contests them. Early Appeals can change Resolve without an artificial countdown; early physical confrontation uses real positions and actual encounter time, **not** a contrived page-per-turn fast-forward through many generations of Names. The final page count never resets an ongoing struggle. The Book remains Keeper-bound on the dais; the staged cushion-and-lap presentation should be reflected in the supporting Source profile if its wording still demands an immovable lectern.

The Reading can now conclude as a **fully narrated, uncontested ceremony** without initiative or a fight. The many Name-pages unfold through distinct theatrical beats with room for intervention; only the *final* twelve pages use the tactical countdown. The Book records **names alone**. The `# Encounter` section begins only when the Party tries to alter the rite. A verbal Appeal can become a timed encounter without violence, while physical obstruction causes the Order to secure the chamber and may start combat. Serevan, Kelda, Uldren and Vara have distinct, playable responses; existing Trust, Resolve, Appeal, Keeper's Ward, Book clock and success/failure branches remain intact. Completion narration appears once, before the optional encounter, and is referenced from the concluding handoff.

The day-of procession opens this encounter. Orrister Fenbottom's public Witnesses' reading now has additional deliberately difficult-to-pronounce example entries, without changing its seriousness to the Colony. The restricted approach is now staged entirely under the Dawn route: rear of Hall → upper guarded spiral stair → narrow tunnel → lower guarded foyer → Ritual Chamber. Two upper guards depart for a substantial Dawn protest, but the two lower guards remain. Before the ritual party arrives, only the Book custodian is in the chamber, at the far dais, allowing a genuinely quiet early entry if the Party earns one. The two foyer guards ordinarily become the two chamber combat guards rather than creating new personnel. The Order route includes a brief opportunity to speak with anxious Vara and ends with Orrister's public welcome as the escort enters the Memorial Hall; Uldren redirects political warnings but does not suppress urgent truths or her agency. Without Dawn's recruited adventurers, Julian normally cancels the organized blockade, with an optional 1d6 procedure for staging uncertainty; independent demonstrators can still attend. Kelda's pursuit of Shattered leads is reconciled with her possible later chamber presence. The shared Memorial Building bridge section is removed. Chamber opening narration now differs for authorized escorts who arrive with Vara and early intruders who remain unseen; the latter may first see the chamber empty except for its custodian. The public Ledger remains separate from the private Book of Names; Trust, Resolve, Appeal, Book clock, Keeper's Ward and ritual outcomes retain their mechanics.
:::
