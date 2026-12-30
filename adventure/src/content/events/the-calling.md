---
# yaml-language-server: $schema=../../../schemas/event.schema.json
id: event.the-calling
slug: the-calling
name: The Calling
summary: The Party investigates why Aspis has been investing resources into a Colony in the middle of nowhere.
function: Invert Expectations
synopsis: The Party arrives in the Colony to investigate Aspis's disproportionate investment, only to find its local administrator eager for help with an impossible accounting problem - correspondence addressed to Pépé Sylvya, a person that doesn't seem to exist, and obligations with no debtors. Before the investigation can progress, the city's bells announce the Calling of a new Keeper, drawing the Party toward the House of Abiding.
part: part.act-1
chapter: arrival
order: 1
leadsTo:
  - to: event.the-house-of-abiding
    thread: thread.the-keeper
  - to: event.the-morning-after
    thread: thread.pepe-sylvya
links:
  - npc.perrik-tallow
  - asset.clearing-house
  - asset.claims-registry
  - npc.silas-venn
  - npc.pepe-sylvya
status: draft
readiness:
  status: compiled
provenance:
  - doc: Campaign Outline
    heading: Session 1 — The Calling
  - doc: Character Briefs
    heading: Aspis Administrator - Perrik Tallow
---

:::gm-note
**At the table:** The purpose of this encounter is to invert expectations. The Party is expecting an Aspis problem, but instead finds the local Aspis administrator to be a willing and helpful ally. Then the bells ring to introduce the real actors of the campaign.

**Entering question:** Why is Aspis investing so heavily in the Colony?

**Faction spotlight:** Aspis Consortium.
:::

## Before Play

- **Handout:** Prepare the [UFO mission order](#orders-from-the-office-of-irregular-operations) below for the Party.
- **Evidence:** Have Perrik's [five accounting discrepancies](#what-the-records-show) available for questions during the walk or a return visit. Do not present them all before the bells.
- **Characters:** Review :ref[Perrik Tallow]{#npc.perrik-tallow} for his personality, motivations, and portrayal.
- **Materials:** No tactical map or miniatures are required. Letters, ledgers, and Perrik's wall of string are optional props.

## Orders from the Office of Irregular Operations

Deliver the following correspondence to begin the campaign. If the Party must travel to the Colony, the journey can provide a natural opportunity for rest and recovery after its previous adventure. No additional encounter is required.

:::read-aloud
You see a man riding towards you on a two-wheeled contraption. You recognize his uniform as that worn by UFO Couriers. He rides up and stops his vehicle in front of you.

"Priority Correspondence for Darkwing" he says, as he holds up a sealed envelope bearing the insignia of the UFO Office of Irregular Operations.

When you take it, he rides off without another word.
:::

:::player-facing
**UNITED FREE OPPOSITION**  
**OFFICE OF IRREGULAR OPERATIONS**  
*Field Directive — Authorized Personnel Only*

**TO:** Field Unit Darkwing  
**FROM:** Major Ra-Burrdich, Office of Irregular Operations  
**SUBJECT:** Aspis Consortium Activity — The Colony, Avistan

Darkwing,

May this letter find you well. We haven't had a chance to meet yet, but you're busy men, so I'll get straight to the point. I run intelligence ops for the Admiral, and I have something for you that she's assured me is right up your alley.

We've received intel that the Aspis Consortium has committed a remarkable quantity of personnel, capital, and material to a small city-state in southern Avistan that is known only as **the Colony**.

By every assessment available to this Office, the Colony's size, resources, and strategic position fail to justify the scale of that investment. We have found no obvious interest sufficient to account for it.

**Your assignment is to ascertain Aspis' interests in the Colony and determine whether its activities warrant intervention by the United Free Opposition.**

**Your associate [GM's PC] has already been sent ahead as an advance scout.**

The Colony's exact location is included in this correspondence. Our intel indicates that Aspis operates in an unofficial capacity as the Colony's primary trading liasons with Isger to the north and Andoran to the south, therefore you should expect to find an administrative Aspis office along a major trade route through the city. Examine the Consortium's operation, corroborate what you are told, and follow any credible leads.

The Colony is an independent political entity. Exercise your infamous discretion, but know you are authorized to act on substantiated threats within your standing field authority. Send an initial report when your findings support one.

Oh, and welcome to the OIO.

**Major Ra-Burrdich**  
Office of Irregular Operations  
United Free Opposition
:::

## On Arrival

The Party's arrival in the Colony should be uneventful. The Mercantile District is the city's principal face of industry and trade, visible from both the main road and the river. Aspis signs and offices are familiar sights, and finding the Clearing House should be straightforward.

:::gm-note
If the players are doing everything *except* finding their way to the Clearing House, this is a perfect time to use :ref[The Observer]{#npc.silas-venn}. He can introduce himself simply as Silas as give the party directions to the Clearing House.

He should feel completely unremarkable at this stage, only noticeable in retrospect as someone who's been watching the party all along.
:::

## The Clearing House

### At the Clearing House

The :ref[Clearing House]{#location.clearing-house}, in the Keeper District, handles the Colony's commercial records and continuing obligations. From the street it is an ordinary working office. Goods are being delivered, clerks are answering questions, and the Aspis Administrator, Perrik Tallow, is hard at work reconciling accounts.

Give Perrik an energetic, interruptible opening. He is finally speaking to people who might take his evidence seriously. **When his Pépé speech reaches its final question, sound the Calling bells immediately.** The players can ask all the questions they want afterward, but the conversation will be moving.

:::read-aloud
The Clearing House smells of ink and candle smoke. Piles of ledgers cover nearly every surface: stacked in careful towers, spread open across desks, and wedged under an uneven table leg. A large desk sits at one end of the room. On the wall above it, colored strings connect receipts, names, sketches, and strips of parchment in an arrangement that looks like an argument nobody has finished winning.

Two clerks make their way around the stacks without so much as brushing a page, indifferent to your presence.

A small goblin in an ink-stained coat appears from behind a tower of accounts. He studies you for a moment, and his expression changes from disbelief to profound relief.

“Oh, *thank Desna*, they finally sent someone! You're from Corporate? Good, good, good. Excellent. Please, come, sit—no, not there, that's-I guess there's nowhere to sit, standing's fine, we'll stand-are you okay standing? we'll stand. Hey, I've got something I need you to see before someone tells me, *once again*, that it's PERFECTLY NORMAL.”

One of the clerks rolls their eyes and indicates the only chair without papers on it and goes to fetch more stools.
:::

### The Mail for Pépé Sylvya

Perrik has a box of ordinary correspondence addressed to **Pépé Sylvya**: invoices, account statements, requests for guarantees, and returned letters. The writing is legible. The transactions are real. But Perrik cannot find a single person who remembers the addressee.

:::read-aloud
Perrik hauls a wooden box onto the desk. It lands with a thud and a small avalanche of envelopes.

"That right there is the mail. Now let's talk about the mail. Can I talk to you about the mail, please? I've been dying to talk to someone about the mail for months, Mac. Can I call you Mac?"

Perrik walks over to a wall covered with papers, receipts, sketches, and reports. Red string stretches across them like a web, and in the middle is a name. 

“Pépé Sylvya. This name keeps coming up over and over again. Every day Pépé's mail keeps getting sent back to me. That's who it's for. Here is another for Pépé Sylvya. Every day his mail keeps getting sent back to me! Pépé Sylvya, Pépé Sylvya, this whole box is Pépé Sylvya! So I say to myself I gotta find this guy. I gotta go over to his house, put his mail in his godsdamn hands! Otherwise, he's never gonna get it, it's gonna keep coming back here. So I go to his house and what do I find out, Mac, what do I find out? There is no Pépé Sylvya! The man does not exist, okay? So I decided, ohhh shit I gotta dig a little bit deeper. There's no Pépé Sylvya, you gotta be kidding me, I've got boxes full of Pépé! All right, so I go marching from my office over here to Carol in the Clearing House, and I knock on the door, and I say Caaaaarol, Caaaaarol I gotta talk to you about Pépé!  And when I open the door what do I find?  Not a single godsdamn person at the desk in this office. There is no Carol at the Clearing House, Mac, half the people in this town have been made up! It's a gods-damn ghost town!"

He pulls out another ledger.

“And it isn't just this one name. We've got houses paying taxes for decades without owners. Loans disbursed, supplies delivered, wages paid—perfectly ordinary transactions with the people missing right out of the middle. Poof! Every trade and debt in the entire Colony goes through this office and half of them don't have a second party. Who trades with themselves? I mean, besides Aspis.”

He pauses, and for the first time speaks slowly.

“If somebody were forging these records, I could find the fraud, report back to the bosses, bing bang boom. If somebody were stealing the money, I could follow the trail. But the goods arrived. The work was completed.”

He looks from one of you to another.

“I can account for almost everything. Except the people. I can't find the people. Please tell me that strikes you as a problem.”
:::

### The Bells

**Read this immediately after Perrik's final question.** Don't stop to work through the evidence table or wait for the Party to begin a full interrogation. They should scarcely have time to decide what to make of his story before something much louder claims the room's attention. If the players interrupted Perrik earlier, honor the interruption; let the bells break into the ensuing exchange instead of forcing him to finish every line.

:::read-aloud
A bell begins to ring somewhere across the city in a slow, jubilant peal. Outside, a door flies open. Footsteps hurry along the street. Someone laughs; someone else shouts a name you cannot quite catch.

The bells reach the end of their measure. Where the final stroke should fall, they stop together. For one beat, the whole city seems to listen to the silence. Then the bell begins again.

Perrik has gone completely still, an open ledger in one hand.

“Oh! Oh, shit, it's finally happening!”

He turns toward the window, forgetting the ledger altogether.

“Thank Pharasma. People have been wound tighter than a clock spring for months. Nobody sleeping, everybody muttering that we're overdue. Something about a book. Apparently everything settles down afterward. Maybe now they'll finally stop worrying.”

He is already reaching for his coat.

“I've never seen one, you know. A Calling. The last one was before I arrived. The special house or whatever is just next door, and *everyone* will be going. Besides I've got some letters to serve and some of the assholes don't ever come out of their houses.”
:::

Perrik does not wait to finish his accounting presentation. He and all of the clerks head for the door and start across the street toward Abiding Way. He is not concealing the records or escaping an interrogation: he's genuinely fascinated, and this is his first chance to see a Calling for himself.

:::gm-note
Perrik knows the public understanding of the Reading: a Called Keeper is celebrated, a ceremony follows, and people believe it protects the Colony. He does **not** know that the Reading erases the Keeper or that it explains his impossible accounts. His relief reflects the nervousness he has observed in the city, not secret knowledge of the ritual's mechanics.
:::

#### A Working Office, Even on the Way Out

As Perrik reaches the door, a clerk catches him with a shipment waiting on an unresolved guarantee. His frantic momentum stops immediately.

“Release the flour. Put the guarantee against the Clearing House account, and keep the original receipt with the delivery. I'll sign the adjustment when I get back.”

He identifies the correct form without searching, gestures to the right ledger, and resumes his stride toward the street. The clerk gets a decision that will keep someone's business operating; Aspis gets another legitimate guarantee on its books.

The Consortium's practical help and its financial leverage are both real. Perrik will explain the arrangement plainly if questioned. The comedy is in his presentation, not his competence.

### Responses to Questions the Party may Ask

Perrik can keep answering questions during the walk, if the players pursue him, or on a return visit. Perrik may answer from memory as he moves; documents can be examined properly back at the Clearing House.

**“What do you want from us?”**  
“What do I want? What do you mean, what do I want? What do I want? I want Help. Help. I want help. Why did corporate send you if you weren't gonna help? This place is leaking like a gods-damned sieve and nobody here seems to care.”

**“Who benefits from this?”**  
“Who benefits? Ohh, I'll tell you who benefits, who benefits is anyone that wants to get out paying back a gods-damned loan, that's who benefits. Imagine this, you're a young goblin, you've met a nice girl named Pocket with a sharp set of teeth, corporate has just given you a promotion, and maybe you decide it's time to take out a loan, buy a nice place, settle down, maybe go fishing on the weekends. So what do you? You go to the consortium, you take out a loan, you get a nice place by the lake. But then, oh thennnn, then you dicsover it's not a lake, it's a SWAMP infested with gods-damned blights, and the house is literally sinking into the swamp. So now Pocket doesn't want anything to do with you, and her dad who gave you the loan suddenly defaults on it, and now you're stuck in a sinking house in a swamp with no Pocket, no money, and no self-respect. Things get dark for a while, you start drinking more, and you start to imagine, what if you could just vanish? Just BOOM. You vanish. You're gone. You don't exist. Well I'll tell you what. The consortium can't track you down if you don't exist. The consortium can't buy out your loan in exchange for 50 years of sitting behind a desk if you don't exist. They can't send you off to a colony in the middle of gods-damned NOWHERE if you don't exist, Mac. That's the dream, right there, Mac. That's the dream.”

**“Can we take the documents?”**  
He readily provides copies and asks that originals remain traceable. If the Party accompanies him, he can ask a clerk to prepare copies for collection later. Record which particular documents the Party actually receives. Importantly, the :ref[Claims Registry]{#asset.claims-registry} remains in his possession.

**“Why is Aspis spending so much here?”**  
“Because contracts are our business. Imagine a place where someone can disappear but the debts don't. That's a nightmare if you're trying to collect what you're owed. And if anyone ever figured out how to make it happen deliberately…” He gestures helplessly. “Well, I can think of a few people in the Consortium who'd pay a great deal to understand that. I don't know if it's possible. I don't think *they* know. But now, Aspis does so much work here managing trade and reconciling bad accounts, I don't think the Colony could function without us.”

Perrik recognizes the potential threat and opportunity; he is **inferring** Aspis's strategic interest, not revealing a known mechanism or admitting that the Consortium can control forgetting. He remains personally motivated to make the books reconcile.

**“Why have there been so many administrators?”**  
“You think I'm the first person corporate sent to try to fix this? This place goes through administrators like a dragon through peasants. Everyone arrives with a tidy little plan, but I'll tell you right now, the notes they leave behind get stranger and stranger. The administrator here before me? She was convinced there were mole people tunneling under the hills and taking people away. No offense to mole people.” He glances back toward the Clearing House. “At first I thought this assignment was a punishment. Now I know that it was.”

### If the Party Remains Behind

The mail and ledgers remain available. Perrik can answer questions as he walks toward the House of Abiding, but a careful examination of the office's records is more naturally conducted if the Party stays behind or returns later. This is an open lead, not a compulsory investigation to complete before meeting Vara.

:::secret
Pépé Sylvya was real. His written name survives, but the memories that would identify him do not. **Do not reveal his former office, Keeper history, or personal relationships in this scene.** Perrik has found the shape of an absence, not its explanation.
:::

#### What the Records Show

Perrik has more evidence than the Party needs to hear in one conversation. Use whichever records the characters ask about. A simple transaction can be checked without a roll: its arithmetic is correct, but a human participant is absent from living memory.

Let the Party follow whichever discrepancy interests it. There is no required sequence of clues. The contradictions are plainly visible and require no skill check to notice; characters can use their abilities to corroborate records, trace transactions, or challenge Perrik's conclusions.

| Record | What the Party can establish | Perrik's perspective |
|---|---|---|
| **Debts without remembered debtors** | Money was lent and spent; payments and obligations remain, but no one can identify the person who undertook them. | “Fraud has a beneficiary. I have the money trail and no one at the end of it.” |
| **Houses without remembered owners** | Properties remain maintained, taxed, supplied, and occupied even when no one remembers the person who arranged their upkeep. | “Somebody ordered the firewood. The firewood arrived. Who placed the order?” |
| **Continuing support** | Children and elders receive food, supplies, or other provision whose former organizer cannot be identified. | “They're being looked after. That's good. I'd like to know whom to thank.” |
| **Unrecognized signatures** | Pépé Sylvya's name recurs on ordinary authorizations. Other valid documents have counterparties nobody recalls. | “The signature matches. The obligations match. The man doesn't.” |
| **Historical eclipse gaps** | Older Registry records show irregular discontinuities around past eclipses, sometimes separated by months and sometimes by years. | “The figures are wrong in a pattern. That means something is causing it.” |

Perrik arrived less than eighteen months ago, after the previous Keeper's Reading. The historical eclipse discrepancies come from older Registry records, not from events he personally witnessed.

The office has had a succession of administrators, few of whom lasted long. Each arrived expecting to straighten out the accounts; each became consumed by the same contradictions and eventually left the post. Perrik has found traces of their unfinished attempts in the records. He is beginning to understand why the position is so difficult to keep filled.

The records are not fabricated bait. If the Party suspects Aspis, let it cross-check ordinary transactions, compare signatures, question clerks, or request independent copies where they exist. An appropriate skill can corroborate the evidence or reveal a better line of inquiry; it does not make the underlying discrepancy appear for the first time.

## Outcomes and Handoff

The Party may head toward the House of Abiding with unanswered questions, copies of a few records, a working relationship with Perrik, or simply the unsettling certainty that something in the Colony does not add up. None of those outcomes requires a successful check or a promise to work for Aspis.

Record what the Party actually noticed and retained: particular documents, Perrik's offers of assistance, suspicions about Aspis, and any ordinary custom it recognized. These can recur later without being treated as facts the characters somehow learned offscreen.

The natural next scene is :ref[The House of Abiding]{#event.the-house-of-abiding}, where the newly Called Keeper is being welcomed. Perrik can accompany the Party as far as the gathering, but need not become the center of that scene. His records remain available if the Party chooses to return to them. If the Reading succeeds, :ref[The Morning After]{#event.the-morning-after} provides a later opportunity for new discrepancies to appear in accounts Perrik personally understood before the ritual.

:::gm-note
**The answer to this scene's immediate question:** Aspis is not secretly manufacturing the Colony's absences. It is documenting real discontinuities that others have learned to accommodate. Perrik's investment in understanding them is sincere. The Consortium's interest is more strategic: forgetting that can sever a debtor from their obligations could upend commerce, and a controllable version would be invaluable. Perrik has recognized the stakes, not discovered a method of exploiting them.

Do not require the Party to accept this explanation immediately. Let the documents and Perrik's actions earn it.
:::

:::design
The Office of Irregular Operations directive and the table's Pépé Sylvya speech are preserved. The Calling bells now interrupt immediately after Perrik's opening, before extended questioning; the five records remain an optional lead during the walk or a later visit. Perrik can recognize Aspis's threat/opportunity in disappearing debtors without knowing the mnemonic mechanism. Administrator turnover is established as professional attrition, not a new forgetting event. Vara's first appearance and Trust opportunity remain in *The House of Abiding*.
:::
