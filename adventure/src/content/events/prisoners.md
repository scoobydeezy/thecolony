---
# yaml-language-server: $schema=../../../schemas/event.schema.json
id: event.prisoners
slug: prisoners
name: Prisoners
summary: The Order detains the Party and offers two ways to explain what happened.
function: Introduce The Order
synopsis: After the emergency, the Order detains the Party to establish responsibility. Vara's visit introduces her inexplicable compass before Serevan asks about unexplained possessions, testing whether Darkwing deliberately keeps her confidence. Serevan defends the Colony's protective procedures. The surviving toy opens the Witnesses' investigation, living Gressa as Source opens EGRESS's, and the Party can instead test the official explanation in the Duskwood. Before departure, Vara asks to participate again.
part: part.act-1
chapter: arrival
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
provenance:
  - doc: Campaign Outline
    heading: Session 2 — Bad Maps
  - doc: Campaign Outline
    heading: Session 3 — Dusk
---
:::gm-note
**At the table:** *Prisoners* introduces the Order as both a genuinely capable protector and the Colony's main authority. The scene unfolds in **two places**: Kelda questions the Party and Vara visits at the fortified main garrison; Serevan receives the Party afterward at the Hall of Keepers.

Serevan defends the Order's precautions by directing attention toward the Duskwood's genuine dangers, without claiming to know that the forest caused the Incursion. His Prominence should be composed, persuasive, courteous—and clearly accustomed to deciding what others need to know. He offers the Party supervised access to observe containment work, a chance to investigate the Duskwood for itself, and a place to rest at Pilgrim's Rest. Vara's next invitation can follow there after her EGRESS appointment.

**Faction spotlight:** Order of Theia. **Entering question:** *Can the Party trust an institution that protects people effectively, yet insists on controlling the explanation?*

**Vara Trust:** Her compass offers **Confidence**, the second opportunity in the 0–4 Trust progression. Her later request to join the next investigation is **Continued Participation**, the third. See the [Act I overview](/docs/act-1/#varas-trust).
:::

## Before Play

- **Characters:** Review :ref[Kelda Varruk]{#npc.kelda-varruk}, :ref[Serevan Ilvar]{#npc.serevan-ilvar}, :ref[Vara Cairn]{#npc.vara-cairn} and :ref[Uldren Harthwright]{#npc.uldren-harthwright}. Have :ref[Maelyn]{#npc.maelyn} and Roadwarden Tarn available if the Party accepts the invitation to Pilgrim's Rest.
- **PC Connection:** Have the PC with the forgotten sibling selected and finalized. Vara will begin to drift towards this PC.
- **Bad Maps aftermath:** Know who was injured, what the Party did, whether Kivren was seen or detained, and the current state and custody of Gressa and the toy's Weight.
- **Locations:** The Order's **main garrison and prison**, bordering the West District, is the site of Kelda's interview and Vara's visit. The **Hall of Keepers** is the separate venue for Serevan's audience.
- **Leads and lodging:** Know whether the surviving Source supports a visit to the Hall of Remembrance, an EGRESS response, or another consequence. Serevan can offer a supervised introduction, suggest the Duskwood with Roadwarden Tarn, and recommend Pilgrim's Rest for lodging regardless of which investigation the Party chooses.
- **Materials:** No tactical map is needed for the default conversation. A compass or compass card is optional. Do not invent an unavoidable equipment seizure, search or restraint if the Party prevented it in play.

The intended flow is **garrison arrival and detention → Kelda's interview → Kelda departs with her report → Vara's visit during the wait → escort through the Hall → Kelda's warning outside His Prominence's office → Serevan's audience and invitations → release and next lead**. A prison cell is the default, not an unavoidable outcome. If the Party evaded arrest, prevented the Incursion or negotiated a voluntary interview, preserve what actually happened. The Order can request testimony and arrange a formal audience without retroactively capturing anyone.

## The Main Garrison

The Order takes the Party to prison cells located at its principal garrison, a large, heavily secured military complex at the edge of the West District. This is not a small guardhouse improvised for a single detention. It houses soldiers, prison cells, secured passages and the personnel responsible for the Colony's daily defense.

The garrison should feel formidable. Its guards are disciplined, its procedures practiced, and its facilities maintained. The Order has built a prison capable of holding dangerous creatures because it genuinely expects to need one.

**For the default arrest**, use the following description. If the Party agreed to a voluntary interview, retain the journey through the city and the imposing garrison, but omit the cage and locked cell.

:::read-aloud
The Captain of the Guard has you loaded into an iron cage on the back of a horse-drawn cart. The wheels rumble along a broad road, and the Colony passes around you.

You pass a towering hall with the sigil of an eclipsed sun hanging from its vaulted windows. At a busy crossing the cart turns west, farther into the city. A library and a bank give way to taverns, workshops, busy shops and neat rows of homes. People carry purchases, argue over deliveries, and wave to neighbors. A large manor stands back from the road among green trees and wide spaces.

For all the extraordinary things you've just seen, this Colony looks like a remarkably ordinary place to live.

At last, an old stone wall rises ahead. The cart passes through heavy gates into a military yard. Soldiers stand watch above you. Others cross the yard in organized groups, drilling, carrying supplies, tending equipment, and exchanging reports. More gates and locked doors lie beyond.

Kelda walks around to the back of the cart, unlocks the cage and motions you down.

KELDA: “Aye, you helped the day. Ah'll see it in my report, but ma duty's not tae guess which armed strangers mean well after they turn up richt in the middle o something like that in our streets. As ye can see, we're well prepared to deal with the likes of ye.”

She surveys the soldiers on the walls, then looks back at you.

KELDA: “Ah'll have a proper account of whit happened. His Prominence will want one as well. Till we're satisfied the danger's understood, ye're staying where I can find ye. Come along.”
:::

**A cell is the default destination.** Kelda has the Party placed in a secure iron-barred cell adjoining the prison yard, behind several guarded doors. The guards remain professional: injuries receive treatment, water is provided, and the Party can ask after Gressa and the other victims. If the arrest ended in a struggle, reflect its consequences. If Kelda negotiated voluntary cooperation, describe an escorted interview instead; do not impose a cell on characters who were never taken into custody.

### Kelda Takes Their Statement

Kelda wants an accurate chronology, not a confession. She knows what she and her guards witnessed, but she didn't see the incursion begin. She asks about the first suspicious action, the manifestation, the Party's interventions and what became of the object.

:::read-aloud
Kelda draws a chair up outside the bars, sets her guards' reports on a small writing table and checks the corridor, the guard at the door, and each of you before sitting. It seems less a decision than a habit.

KELDA: “Right. Ah've got my guards' reports. Noo I want yours.”

She dips her pen into an inkwell.

KELDA: “Start afore the screaming, gin ye please. Whit did ye *see*? Not whit ye ken it means. Whit happened first?”
:::

Let the Party give its account without repeating it back to them as a list of mandatory questions. Kelda distinguishes observation from inference and records rescues as readily as suspicious conduct. If the characters disagree, she asks about the differences. If they bring credible evidence that they prevented an Incursion or were framed, she takes it seriously.

**Kelda does not know the Reading's concealed cost.** She is an expert in the Order's emergency procedures and has seen those procedures save lives. She is not a spokesperson for Serevan's hidden knowledge.

#### If the Party Invokes UFO Authority

If the Party presents credentials, says it is acting under United Free Opposition orders, or insists that its conflict with Aspis gives it authority to investigate or resist detention, Kelda draws a firm distinction between **the Party's mission** and **the Colony's jurisdiction**. She can acknowledge the credentials as genuine without recognizing a foreign command over her officers.

KELDA: “The United Free Opposition? Aye, I've heard of ye. But whatever quarrel ye've got with Aspis outside our walls, it's no' ours.”

She taps the report with one thick finger.

KELDA: “This is the Colony. These are our streets, our folk, and our laws. Aspis helps keep the trade moving here. They're a partner, not an occupying army. And the UFO doesnae give orders to my guards.”

KELDA: “Now, I'll put who ye are in the report. It doesnae change what I need to know about what happened out there.”

She records the affiliation accurately and passes it to Serevan. Do not treat UFO credentials as incriminating, but do not let them automatically override the Order's authority or erase the Party's actual conduct.

#### If They Describe Kivren

If the Party reports **seeing someone return the cloth toy to Gressa** and can give a recognizable description—particularly the tengu with the eye patch—Kelda knows whom they mean.

:::read-aloud
Kelda stops writing.

KELDA: “A tengu, ye said? Eye patch? Cannae keep still?”

She studies you more closely.

KELDA: “Kivren Quozot. Aye, I know them.”

Her expression hardens.

KELDA: “The Shattered. Getting bolder, they are. Used ta be they'd just stir up fash from the shadows. Now they're putting ordinary folk in the middle of it. Of all the days for an Incursion, they choose the day.”

She returns to the report.

KELDA: “Tell me exactly whit that beaked bastard's done. Ah'll have someone looking for wee Kiv afore we're finished here.”
:::

This identification is **conditional**. Do not have Kelda volunteer Kivren's name or faction affiliation if the Party only saw a monster, or never obtained a description of the person responsible. If Kivren was captured, she can identify them directly. If the description is uncertain, she treats the lead as a possibility to investigate, not established guilt.

#### What Kelda Does With the Report

Kelda concludes when she has a usable account. She checks that evidence and injured people are accounted for, then prepares to **take the report to His Prominence in person**. If the Party has earned her respect, show it in her accuracy: she records its rescues as carefully as its suspicious circumstances.

:::read-aloud
Kelda reads the final line, sands the wet ink and closes the report.

KELDA: “Good. Ah've enough ta take to His Prominence. And Ah mean ta take it myself.”

She rises, tucking the papers beneath one arm.

KELDA: “Ye'll stay here while I speak with him. I'll see that someone's looking after ye, and I'll come back when I have his orders.”

The door closes behind her. The guards remain, but the Captain is gone.
:::

Let the Party experience a short interval of actual confinement: guards moving through the yard, voices beyond locked doors, perhaps water or a meal brought by an orderly. The characters can talk, rest, or examine whatever they actually retain, without assuming this brief wait grants days of downtime.

## Vara's Visit

While the Party waits for Kelda to return from her meeting, Vara comes to see them. She is not surprised to find them behind bars. If she witnessed *Bad Maps*, she wants to know how the people in the slums are faring. If she stayed behind, she has heard enough to be concerned, though she may still be irritated with the Party for excluding her. Let serious injuries or deaths temper her humor.

Uldren accompanies her and has secured permission for a brief visit. Vara's newly Called status explains her access. A guard opens the visitors' door but leaves the cell locked. Uldren arranges to remain nearby while giving her some conversational privacy.

:::read-aloud
A lock turns somewhere down the corridor. The visitors' door opens, and Uldren Harthwright, the Steward of the House of Abiding, appears in the doorway, carrying a parcel of food and looking as though he has spent much of the afternoon persuading officials to adjust their schedules. Vara immediately appears from behind him and bounds into the room.

VARA: "I've never seen it from this side!"

Vara's eyes scan the room before settling on [SELECTED PC].

VARA: “So. You've met Kelda.”

She tilts her head, inspecting the cell with resigned familiarity.

VARA: “She's very thorough, isn't she?”

ULDREN: “The Captain is exceptionally good at her work.”

Uldren sets down the parcel and speaks quietly to the guard, giving Vara room to step closer.

VARA: “Are you alright? I came to see if you were hurt."

She looks at everyone else.

VARA: "All of you, obviously.”
:::

Give Vara room to ask about Gressa, the toy and what the Party thought it saw. If she was excluded from the outing, her earlier sulk may give way to genuine concern; if she accompanied the Party, her usual rapid questions may be tempered by the violence she witnessed. Neither version requires her to joke through trauma.

### The Compass, Unspoken

As Vara talks about the toy, let the Party notice what she's doing **without having her call attention to it**. The professional cartographer's compass is simply in her hand. She has taken it out almost unconsciously and is worrying its hinges and worn case while her mind is elsewhere. Her uncertainty is in the gesture, not an explanation of the object's history.

:::read-aloud
Vara rests her elbows on the narrow table outside the cell. There is a small brass instrument in her hand, its hinges finely made, its case worn smooth in one familiar place. She opens it with her thumb without looking, closes it, then opens it again.

VARA: “I keep thinking about that toy.”

The instrument turns slowly between her fingers.

VARA: “Gressa looked so happy when she saw it. Just for a moment. Did you notice?”

She pauses. Her thumb finds the catch again.

VARA: “Then everyone started shouting, and that *thing* appeared, and suddenly it was the most frightening thing in the world.”

She looks down at her hands and closes the little instrument with a soft click.

VARA: “I wonder if she knew what it was before she touched it. Or if she just thought she'd found something she'd lost.”
:::

Let the Party answer. If someone asks about the compass, Vara answers honestly but briefly: she uses it with her maps and has had it for as long as she remembers. **She does not volunteer that detail, describe its provenance as mysterious, or ask the Party to solve it.** If no one asks, she simply puts it away, a little too carefully.

:::secret
The compass belonged to **Marek Cairn**, Vara's forgotten father and the previous Keeper. It is a genuine trace of their relationship. No one in this scene knows or remembers him.
:::

If the Party's first Inclusion decision locked Vara Trust at 0, she can still share this moment and care about the Party. It does not retroactively reopen that mechanical progression.

Uldren reminds Vara that the EGRESS representative has now been waiting all day, and they leave to return to the House of Abiding. 

## The Hall of Keepers

### From the Garrison to the Hall of Keepers

Some time afterwards, Kelda returns with orders to bring the Party to :ref[the Hall of Keepers]{#location.hall-of-keepers}. She has already relayed their account in full, including any evidence implicating Kivren, Gressa's condition, the Source's whereabouts, and the Party's actions.

:::read-aloud
The corridor grows briefly quiet. Then you hear the familiar sound of an officer giving orders, and Kelda appears at the cell door.

KELDA: “Ah've spoken with His Prominence. He's read my report, and he wants to meet ye.”

She gestures to the guards waiting behind her.

KELDA: “Ye'll be escorted to the Hall of Keepers. And before ye ask—no, Ah'll not be making ye tell yer whole tale again. Ah gave him yer account myself.”

She waits for the lock to turn.

KELDA: “Come along. Let's not keep him waiting.”
:::

This time, the wagon is not barred. The party is loaded onto what appears to be a standard troop-carrier. The Hall of Keepers is the high vaulted structure the Party passed on their way to the Garrison, and the journey only takes around ten minutes by cart.

Do not require a second confession or another witness statement to justify this meeting. If the Party avoided custody, an invitation or formal summons can bring it to the Hall under terms the players actually accept.

#### At His Prominence's Door

The Hall of Keepers is more than the Order's administrative center. It is the building in which the Colony's governing authority has been made visible: imposing in scale, precise in its ornament, and designed to endure rather than impress through luxury. Give the Party time to feel that authority as Kelda leads it toward Serevan's office.

:::read-aloud
The Hall of Keepers is even larger from within. High stone walls rise to vaulted ceilings, and narrow, towering windows cast long bands of daylight across the floor. Broad columns line the central passage, their faces carved with sunbursts and the eclipsed sun of the Order. Between those careful designs, great stretches of stone have been left bare.

There is little gilding, no extravagance of tapestries or expensive furnishings. The grandeur is in the weight of the place: massive blocks, severe angles, doors tall enough to seem disproportionate to the people passing through them. Every corridor is spotless. Officials and guards move with quiet purpose; conversations grow softer as your escort approaches.

At the end of a long gallery, Kelda stops outside a pair of heavy doors. Her guards stop with her.

KELDA: “Right. Before we go in, a word.”

She looks at each of you in turn.

KELDA: “His Prominence has kept order in this city longer than most folk have drawn breath. He's given his life to it. Ye'll address him properly, ye'll show him respect, and ye'll let him finish speaking before ye start.”

Her gaze flicks to the doors.

KELDA: “If he asks ye a question, Ah'd advise answering it plainly. He's a great deal more patient than Ah, but don't mistake that for softness.”

She straightens her coat, knocks, and opens the door.
:::

If the Party jokes, protests, or refuses to perform deference, let Kelda react in character. This warning establishes her view of Serevan; it does not require the players to obey a scripted etiquette test.

### An Audience with His Prominence

:ref[Serevan Ilvar]{#npc.serevan-ilvar} is a controlled, impeccably mannered elf with considerable authority—and a surprising capacity for **genuine gentleness**. After Kelda's warning, let the Party expect a cold tribunal and instead find someone who receives tired, shaken visitors as people. This warmth is not a disguise for cruelty. It coexists with his conviction that the Order must make certain decisions for everyone.

:::read-aloud
Beyond the doors is a quiet, sunlit office, comfortably furnished rather than imposing. Papers are laid in orderly stacks, and a pot of tea rests beside several empty cups. An elegantly dressed elf looks up from a writing desk.

His expression brightens as he rises to meet you.

SEREVAN: “Ah. There you are. Come in, please.”

He turns to Kelda with a small, warm smile.

SEREVAN: “Captain Varruk. The Light Remains. Thank you for bringing our guests. And for your report. Thorough as ever.”

Kelda inclines her head with unmistakable respect.

Serevan looks back at you, his attention briefly resting on any visible injuries.

SEREVAN: “What a dreadful day you've had. Have you been properly attended to? I hope the Captain's people have at least seen to that.”

He gestures toward the chairs.

SEREVAN: “Please, sit. Tea, if you would like some. I regret that your first day within our walls has been so inhospitable.”

Once everyone is settled, he folds his hands comfortably in his lap.

SEREVAN: “The Captain has told me what occurred. I understand you did what you could to protect our people, and I am grateful.”
:::

This should **reverse the expectation Kelda created**, not expose her as a liar. She holds Serevan in awe; he has no need to demand that awe for himself. If the Party prevented the manifestation, or if someone died or was seriously injured, adapt his acknowledgment to Kelda's report. He does not praise rescues that never happened or ignore harm simply because the Order contained the danger.

#### The Order's Protection

Serevan is careful about what he says. The Duskwood is genuinely dangerous, and the Order genuinely protects people from supernatural emergencies. **He presents those truths together so the Party will suspect a connection**, but does not directly claim that the forest created the Incursion in *Bad Maps*. He knows the actual explanation and chooses not to offer it.

:::read-aloud
Serevan looks at each of you in turn.

SEREVAN: “What occurred today was dreadful, and I should prefer not to see it repeated.”

He pauses, choosing his words with care.

SEREVAN: “You have come to a city that lives beside the Duskwood. It is a dangerous place. Our people have learned, at considerable cost, that the world beyond these walls does not always yield to the assurances we would like from it.”

SEREVAN: “And you have seen what can happen here, in an ordinary street, when something as familiar as a child's toy becomes dangerous. A citizen goes about her day; a moment later, Captain Varruk is clearing families from the road.”

He folds his hands.

SEREVAN: “We do not have the luxury of waiting for every question to be answered before we protect the people standing closest to the danger. The Order of Theia has spent generations preparing for moments such as this. Its precautions are not always popular, I grant you. But they have saved lives. Including, I understand, some today.”
:::

If Kelda's report identifies Kivren or otherwise establishes credible Shattered involvement, Serevan can add:

:::read-aloud
SEREVAN: “And if the Captain's account is correct, someone deliberately placed an innocent woman in harm's way. The Shattered have grown increasingly willing to confuse protest with endangering the very people they claim to defend. That will not go unanswered.”
:::

If the Party did not uncover Shattered involvement, **omit that accusation**. Serevan does not know who handed Gressa the toy merely because he knows the Order's enemies.

:::gm-note
**A misleading conclusion built from true statements.** Serevan has not said that the Duskwood produced the manifestation. He has described a genuinely dangerous forest, an unexplained event in the city, and effective precautions in immediate succession. He wants the Party to look outward rather than examine the Colony's own inherited system.

He does **not** willingly explain Fractured Objects, mnemonic Resonance, Forgotten identities, or the Reading's concealed cost. If challenged, he can distinguish what has been established from what remains publicly unknown, but he will not volunteer the missing explanation. Honor valid Sense Motive, investigation, and other abilities: the Party may notice that he is choosing his words very deliberately without receiving the whole secret from a successful check.
:::

### Questions for His Prominence

The Party may ask about what happened. Serevan can address its concerns without treating the conversation as another factual debrief. These responses express his public position; they are conversational prompts, not a script to deliver in order.

**“Why were we arrested? We helped.”**

SEREVAN: “You were armed strangers found at the center of a serious threat. Captain Varruk would have neglected her duty had she failed to establish your part in it. She has done so, and I have read her report. I do not intend to detain you longer without cause.”

**“We're here on UFO orders. Don't you recognize our authority? Aspis is our enemy.”**

SEREVAN: “I am familiar with the United Free Opposition, and I appreciate that you have your own reasons for scrutinizing the Consortium. But the Colony is an independent state. Whatever authority your organization exercises elsewhere does not extend inside our walls.”

His tone remains gentle, though there is no uncertainty in it.

SEREVAN: “Aspis has been an invaluable partner to us. It facilitates our trade with our neighbors and handles much of the administration that keeps this city functioning. Here, the Consortium is not an enemy simply because another power regards it as one.”

SEREVAN: “That does not place Aspis above our laws. Nor does it place you beneath our consideration. If you have evidence of wrongdoing, I will hear it. I welcome a reasonable inquiry. But our affairs are governed by the Colony, and I cannot recognize an authority you do not possess here.”

He neither takes offense at the Party's mission nor offers to enlist in it. His courtesy should make the boundary easier to hear, **not easier to negotiate away**. If Kelda heard the same claim at the garrison, Serevan has already read it in her report; he may address it before the Party asks rather than feigning surprise.

**“What was that thing?”**

SEREVAN: “A dangerous manifestation, and one our guards are trained to confront. Captain Varruk's people know how to contain such dangers even when the precise circumstances of their appearance are not yet established. I am grateful they were close enough to act.”

He does not define the hidden Source mechanics or identify the child behind the manifestation.

**“What does the toy have to do with it?”**

SEREVAN: “An ordinary thing is not necessarily a harmless one, as I think you will now agree. It will be examined and secured according to the precautions that have protected this city.”

He does not explain why Gressa's surviving relationship supplied the reconstruction.

**“Why do you say it comes from the Duskwood?”**

SEREVAN: “Because the Duskwood is dangerous, and because we have good reason to understand the threats close to our walls. I won't pretend every event in this city has been traced to the forest. This one certainly has not. But that is no reason to neglect a danger we can actually investigate.”

His answer is carefully bounded. He does not claim to have proved a connection to the toy, and he offers no competing explanation for it. He hopes the Party will find the forest the more promising line of inquiry.

**“What about the tengu? Kelda knows who it is.”**

If the Party identified Kivren, Serevan already has that information from Kelda.

SEREVAN: “Captain Varruk has informed me. The Shattered have a talent for turning discontent into reckless action. If this person deliberately endangered a citizen, they will answer for it. You need not repeat your statement; the Captain has it.”

If the Party did not identify Kivren, omit this exchange rather than inventing knowledge.

**“What happened to Gressa?”**

SEREVAN: “She is receiving the care our people can provide. I will not give you a comforting answer if I do not yet have an accurate one.”

Give the actual condition and any arrangements that can legitimately be shared. If she carries Weight, Serevan need not explain that topology to answer whether she is alive, protected or in specialized care.

**“What is the Reading? What happens to the Keeper?”**

SEREVAN: “In most years a new Keeper is Called to serve the Colony. We do not choose the person or the hour; the Calling does that. We recognize that person as our guardian, a living symbol of the protection this city has entrusted to the Order. It is among our oldest and most beloved traditions.”

He smiles.

SEREVAN: “The Reading is the sacred rite through which that guardianship is fulfilled. The inner observance belongs to the Keeper and the Order, but the procession and public ceremonies belong to everyone. If you remain in the Colony, I hope you will attend. You would be most welcome.”

The invitation is genuine and public. It does **not** grant access to the restricted Ritual Chamber, which remains a meaningful question later in Act I. Serevan is describing the honor and the celebration, not volunteering the Reading's mechanics or its cost. If asked directly what happens inside the Chamber, he can explain that its inner observances are entrusted to the Keeper and the Order rather than presenting the whole tradition as forbidden knowledge.

**“Is Vara safe?”**

SEREVAN: “Mistress Cairn is under Master Harthwright's care, and I can assure you there is no one I would trust more with her welfare.”

He genuinely trusts Uldren. This does not promise the Reading will leave Vara unharmed.


### Serevan's Invitations

Serevan has more to offer than a warning. He sees capable outsiders who witnessed the emergency and are plainly interested in what caused it. By allowing them to observe the Colony's response, he hopes to demonstrate the Order's competence—and encourage the investigation in directions he considers useful. He also sees visitors who have had an exhausting first day and need somewhere to stay.

:::read-aloud
SEREVAN: “You have no reason to take all of this on my assurance alone. In fact, I would rather you didn't.”

He gives a small, inviting gesture.

SEREVAN: “If you wish to understand how we protect the Colony, I can arrange for you to see some of that work for yourselves.”
:::

**If the toy remains intact and is being held or prepared for transfer to the Hall of Remembrance:**

:::read-aloud
SEREVAN: “The object recovered from the street will be entrusted to the Witnesses at the Hall of Remembrance. They are extraordinarily conscientious about handling and preserving such things. I shall send word requesting that they show you their precautions. You may find their methods reassuring.”
:::

This is an invitation to the Witnesses' real archival work, not an Order grant of unlimited access to their holdings. Its natural continuation is :ref[A Life]{#encounter.a-life}, provided the actual Source state supports it.

**If the toy Ruptured and living Gressa carries the Weight:**

:::read-aloud
SEREVAN: “Ms. Peakwalker's circumstances call for specialized care. The EGRESS Institute has facilities and expertise our field officers cannot provide. If you would like to see what is being done for her, I can request that the Institute receive you, subject to their precautions.”
:::

Serevan does not describe Gressa as a living Source or disclose mnemonic routing. This introduction can lead to :ref[Containment]{#encounter.containment}; the Institute retains its own authority over safety and access.

**If the incident ended differently**, offer only access the actual state permits. A prevented handoff, a Scar, or a different Vessel does not conjure an intact toy at the Hall or a living Source at EGRESS. Serevan can still offer the Party a contact and continued cooperation without inventing a replacement demonstration.

**The Duskwood is a separate invitation, available regardless of the Source outcome.**

:::read-aloud
SEREVAN: “Before you go, there is another matter in which you might be of service to us. As I have mentioned, the nearby Duskwood houses dangers that are neither rumor nor superstition, and our people would benefit from capable people such as yourselves taking a closer look at the approaches. It is no coincidence that the events of today occurred in such proximity to Mistress Cairn and her Calling. I fear for her wellbeing as the Reading approaches, and if you are willing, I would consider it a personal favor if you investigated and dealt with whatever hazards you can safely address.”

He considers for a moment.

SEREVAN: “If you do go, speak to Tarn, the roadwarden at Pilgrim's Rest. He knows those paths better than most. I shall send word asking that he make himself available.”

He pauses, then smiles.

SEREVAN: “And whether you take up my request or not, I imagine you'll need somewhere to stay during your time here. Pilgrim's Rest is a fine place to recover from a difficult day. Maelyn, its host, is a gracious woman. I shall send word for her to expect you, if that would be agreeable.”
:::

If Kivren was credibly identified, Serevan may add one guarded conjecture:

SEREVAN: “And the Shattered have proved willing to hide their movements. The forest would offer cover to anyone wishing to avoid our patrols. If you find a trace of their network, I would like to know.”

**He has no evidence that the Shattered are hiding in the Duskwood, and they are not.** This is conjecture, not an established fact. Tarn's expertise and the forest's ordinary dangers are real. The request supports :ref[Duskwood]{#encounter.duskwood} without making it compulsory or promising a Shattered hideout.

**Pilgrim's Rest is a separate offer of hospitality, not a commitment to the Duskwood investigation.** Serevan will have a message sent to Maelyn when the Party accepts or expresses an interest in staying. He can recommend her hospitality without directing her household or ordering Tarn to serve the Party; both make their own arrangements. The Party may rest there, meet Tarn, pursue another investigation, or decline the invitation entirely.

Let the Party respond, negotiate the terms of access, decline, or pursue another lead. Serevan is intentionally offering concrete paths rather than leaving capable witnesses without direction. The Party chooses which to follow, if any.

#### One Further Question

As the meeting draws toward a close, Serevan asks about other unexplained possessions. His question sounds like a prudent officer looking for another dangerous object. **It is not an invitation to explain their true significance.**

:::read-aloud
Serevan closes the report and regards you for a moment.

SEREVAN: “One further question, if you would indulge me. Since arriving here, have you encountered any other unusual possessions? Objects whose provenance their owners cannot account for? I would prefer to know of a potential danger before someone has to bring me another report like this one.”
:::

Vara's compass is a plausible answer to this question, though it has not behaved dangerously. She may or may not have told the players that she has always had it; the players may instead remember how she handled it while worrying about the toy. **Do not point it out for them or imply that Serevan already knows about it.**

**If the Party notices the implication and deliberately keeps Vara's private worries and the compass out of the report**, award **Trust 2 — Confidence** if the progression remains open. Her trust reflects the Party's demonstrated discretion; if it matters later, let her learn of that choice through a truthful conversation rather than claiming she overheard the audience.

**If the Party does not make the connection**, no point is earned, but it has not betrayed her.

**If the Party volunteers the compass**, record exactly what was shared. No Confidence point is earned, but there is no automatic subtraction of earlier Trust and no automatic confiscation. Serevan may ask for further examination through proper channels; access and consequences follow actual play.

A prior lock at Trust 0 remains in effect if applicable.

#### Released from the Hall

Once the audience is finished, Serevan has no reason to continue holding cooperative witnesses whose account Kelda has already checked. If circumstances justify another arrangement—violence, evasion, a serious unresolved accusation—follow what actually happened rather than granting or imposing release by script.

:::read-aloud
Serevan rises. The attendant at the door straightens almost imperceptibly.

SEREVAN: “Thank you for suffering through our caution. Now, I have no intention of making prisoners of people merely because they have seen something unpleasant.”

He inclines his head.

SEREVAN: “You are free to continue your inquiries. I shall see that the introductions I've offered are sent—and that Maelyn knows to expect you, should you choose to stay at Pilgrim's Rest. Where you go from there is, of course, your decision.”

Serevan considers you one last moment.

SEREVAN: "Until the Veil is Lifted."

KELDA: "The Light Remains."
:::

Kelda sees the Party out. Serevan has acknowledged its ability and offered practical introductions and hospitality without recruiting it, guaranteeing access to another faction's restricted facilities, or surrendering the Order's authority. He hopes the Party will look outward toward the Duskwood, but he has also given it a chance to examine genuine containment work.

## The Investigation Opens

**Serevan offers the next steps directly.** This is a practical act of hospitality and persuasion, not a secret quest menu. The response to the actual Source is one lead; Tarn and the Duskwood are another. Pilgrim's Rest provides a place to stay even if the Party pursues neither. The Party remains free to choose its own questions and destinations.

| What actually remains | Serevan's offer and possible next step |
|---|---|
| **The toy survives and can reach the Witnesses** | A requested visit to the Hall of Remembrance, leading toward :ref[A Life]{#encounter.a-life}. |
| **The toy Ruptured; Gressa is alive and carries its Weight** | A requested introduction to EGRESS and the care being given to Gressa, leading toward :ref[Containment]{#encounter.containment}. |
| **The Party wishes to test the forest's dangers** | An introduction to Roadwarden Tarn at Pilgrim's Rest, leading toward :ref[Duskwood]{#encounter.duskwood}. |
| **The Party needs lodging or a place to gather its thoughts** | Serevan recommends :ref[Pilgrim's Rest]{#location.pilgrim-s-rest} and offers to notify Maelyn. Staying there does not require a Duskwood expedition. |
| **The Source has another Vessel, became a Scar, or never manifested** | Follow what actually happened. Neither institutional visit is guaranteed to be the authored *A Life* or *Containment* encounter. |

The invitations support the Party's next move; they do not establish a required order or force the characters to accept Serevan's theory.

### At Pilgrim's Rest

If the Party accepts Serevan's recommendation, run the **arrival at Pilgrim's Rest and introduction to Maelyn** from :ref[Duskwood]{#encounter.duskwood}, **even if the Party has no intention of investigating the forest**.

That page owns the location's introduction and hospitality; it is not necessary to begin the Duskwood investigation to use those scenes.

Once the Party has settled in, return here for **Vara Wants to Go Again**.

### Vara Wants to Go Again

**Pilgrim's Rest is the preferred setting for this scene**, after the Party has had a chance to settle. Vara has finished the EGRESS representative's assessment at the House of Abiding, learned where the Party might be staying, and slipped out to find them without waiting for Uldren's permission. She is proud of this small success. Uldren, who has already noticed her absence, is only a short distance behind.

If the Party stays elsewhere or goes straight to an investigation, let her make this request at the next plausible meeting **after her appointment**. Do not send her to a place the Party never visited or make a visit to Pilgrim's Rest a requirement for Trust 3. A messenger, a chance encounter, or Vara and Uldren finding the Party before it departs may all work according to what actually happened.

:::read-aloud
The door opens, and Vara hurries in, trying with limited success to look as though she hasn't been running. She spots you almost immediately. Her eyes go first to [SELECTED PC].

VARA: “There you are! Good. I was hoping I wouldn't have to check every inn in the Colony.”

She draws up beside your table, looking immensely pleased with herself.

VARA: “I finished my appointment. Answered all their questions. And now I have one of my own.”

She looks between you, her expression becoming more serious.

VARA: “You're going to find out what happened to Gressa, aren't you? Or find out where that thing came from?”

VARA: “I want to come. I know it was dangerous. That's why I want to understand it.”

The door opens again. Uldren steps through, his coat still immaculate, though his expression suggests that this is not the first time he has had to follow someone who thought she was being discreet.

ULDREN: “Mistress Vara.”

VARA: “Oh. Hello, Hats.”

ULDREN: “You left the House without telling anyone where you were going.”

VARA: “You found me.”

ULDREN: “As I generally do. I would prefer to be informed before the search becomes necessary.”

He regards the Party, then the nearest available chair.

ULDREN: “I gather there is an excursion under discussion.”
:::

Let the Party respond to Vara rather than having Uldren settle the matter for it. If she has already given the selected PC a nickname, have her use it naturally when asking them to support her; its familiarity need not be explained here. Her wish to participate is genuine, and so is Uldren's concern. He has just had to follow his charge through the city, and the Party now knows how dangerous the next investigation might be.

Uldren insists that any workable plan account for the actual destination, its risks, the EGRESS appointment already completed, and his continued presence as Vara's escort. He will not simply endorse an unsafe plan, but he can be persuaded by practical safeguards and a meaningful role for Vara. Maelyn need not intervene in this family argument; if they are at Pilgrim's Rest, she may simply make room for everyone at the table.

**Trust 3 — Continued Participation:** If the Party supports Vara's involvement and makes a credible arrangement, award the third Trust point if the progression remains open. If it refuses, the investigation proceeds without her; existing Trust remains, but no new point is earned. Award this opportunity only once, regardless of where the conversation occurs. Uldren accompanies her if she is allowed to go.

## Outcomes and Handoff

By the end of *Prisoners*, the Party should have encountered two distinct faces of the Order: Kelda's practical, thoroughly documented public safety work, and Serevan's confident defense of an institution he regards as essential. It may respect both while doubting the explanation His Prominence offers.

Carry forward the Source's actual state and custodian; Gressa's care; whether the Party identified Kivren; Kelda's report; the terms of the Hall audience and release; any lodging or introductions at Pilgrim's Rest; the compass confidence; and Vara's renewed invitation. Trust remains a single **0–4** score, with no Agency Stance.

The Order has shown the Party that it can protect the Colony. Now the Party can investigate **whether the Order's explanation of the danger is as trustworthy as its response to it**.

:::design
Two-location structure preserved: Kelda questions the Party at the garrison, personally reports to His Prominence, and leaves the Party confined during Vara's visit. The Hall of Keepers now expresses the Order's authority through monumental but restrained stone architecture, heightening the contrast with Serevan's genuine personal warmth. Serevan directs suspicion toward the Duskwood through true but incomplete statements, publicly invites the Party to the Keeper's celebration without granting Chamber access, and offers conditional introductions to the Hall of Remembrance or EGRESS plus an independent investigation with Roadwarden Tarn. He also recommends Pilgrim's Rest for lodging and sends word to Maelyn if the Party is interested. Vara's third Trust request is now staged there by default after her EGRESS appointment: she slips out to find the Party, and Uldren follows shortly afterward. The meeting can occur elsewhere when the Party never visits the Rest. Shattered involvement is named only when evidenced; possible forest hideouts are explicitly speculation and not new canon. Kelda and Serevan now explicitly distinguish the UFO's foreign mission from the Colony's own jurisdiction, while recognizing Aspis as an important commercial and administrative partner without granting it immunity from local law. Trust remains 0–4; the compass-confidence test, live Source outcomes, and non-forced custody alternatives remain intact. No new encounter, compulsory route, legal procedure, guaranteed access, or mechanical reward is established.
:::
