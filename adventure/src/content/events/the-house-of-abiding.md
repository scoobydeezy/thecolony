---
# yaml-language-server: $schema=../../../schemas/event.schema.json
id: event.the-house-of-abiding
slug: the-house-of-abiding
name: The House of Abiding
summary: The Party meets Vara while she moves into the House of Abiding.
function: Introduce The Keeper
synopsis: Vara is being moved into the House of Abiding under Uldren's care. She is delighted by her own room, fascinated by the Party's travels, and much more interested in their maps than in explaining what a Keeper is. She notices that an official map of the neighboring slums is badly outdated and asks to come with the Party when they go to check it against the people and places actually there; Uldren has reasonable objections.
part: part.act-1
chapter: arrival-and-the-first-incursion
order: 2
leadsTo:
  - to: encounter.bad-maps
    thread: thread.bad-maps
  - to: encounter.bad-maps
    thread: thread.the-keeper
links:
  - npc.vara-cairn
  - asset.house-of-abiding
  - npc.uldren-harthwright
status: draft
readiness:
  status: compiled
inventory:
  - id: inventory.act-one-the-house-of-abiding-kit
    note: Essential table functions; paper and labelled tokens suffice. See the Act I component inventory.
provenance:
  - doc: Campaign Outline
    heading: Session 1 — The Calling
---

:::design
**First draft, 2026-11-18 (narrative scene, template 3.2).** From :cite[Campaign Outline — Session 1]{doc=campaign-outline anchor=session-1--the-calling} (Vara, the map, Trust 1), :cite[Campaign Outline — Vara Trust Spine]{doc=campaign-outline anchor=vara-trust-spine}, and the briefs for :cite[Vara]{doc=character-briefs anchor=the-keeper---varenya-vara-cairn} and :cite[Uldren]{doc=character-briefs anchor=steward-of-the-house-of-abiding---uldren-harthwright}.

**Editorial staging:** the read-aloud, crowd details and map discrepancies give the GM a way to present the scene; they do not establish additional campaign history. Vara's dreams and recognition of unfamiliar places apply the Calling symptoms from :cite[The Ritual]{doc=the-colony--foundational-truths anchor=the-ritual}; her excited description is draft characterization.

**Recorded map ruling (user, 2026-11-18):** the slums are in **Abiding Way**, the same district as the House of Abiding. The bad map is of the streets right outside. Trust 1 follows the current Campaign Outline; refusal remains a supported branch. Later confidence and participation scenes now live in Prisoners.
:::

:::gm-note
This scene introduces Vara as a person before she is a symbol. The Party should leave liking her, and having made the act's first real choice about her: whether she comes with them.

**Trust 1 (Inclusion) happens here.** See the Act I overview for the whole Trust spine.
:::

## Opening State

The bells are still ringing when the Party reaches the :ref[House of Abiding]{#location.house-of-abiding}. A crowd fills the street, cheerful and loud; neighbours have brought flowers, bread and ribbons. Inside, the new Keeper is being moved into the rooms that will be hers until the Reading.

She is fifteen, and she is not where she is supposed to be.

At the door, a neighbour calls “The light remains” while passing bread to an attendant; the attendant returns the farewell without interrupting the work. Someone else is arguing cheerfully about where the flowers will fit. Let the phrase pass without a pause for interpretation. The neighbours have lives to get back to after bringing their gifts.

:::read-aloud
The House of Abiding is quieter than the street, all polished wood and patient light. Somewhere above, furniture is being moved with great care. A tall, grey-haired man in an immaculate coat is directing it, a satchel over one shoulder and a list in his hand, and he is very obviously looking for someone.

The someone is sitting on the stairs below him, out of his line of sight, with a stack of folded maps in her lap. She looks up at you, takes in the dust on your boots and the weapons on your belts, and her whole face lights up.

"You're not from here," she says. "Where have you *been*?"
:::

## Who Is Here

- :ref[Vara Cairn]{#npc.vara-cairn}, the newly Called Keeper, an apparent orphan: curious, meddlesome, socially fearless, and more interested in the Party's travels than in explaining what a Keeper is.
- :ref[Uldren Harthwright]{#npc.uldren-harthwright}, Steward of the House: patient, capable, impossible to fluster. Vara calls him **Hats**, because he wears all of them. He objects to the nickname, and answers to it immediately.
- Well-wishers, Order functionaries and Witness attendants coming and going. The House stands in :ref[Abiding Way]{#location.abiding-way}, the district the Witnesses maintain; its slums begin a few streets away.

## The Scene

**Vara wants to talk about everything except being the Keeper.** She asks where the Party has travelled, what the roads are like, whether the maps they carry are any good. She gives nicknames to people she likes. She dislikes being discussed while she is standing in the room, and says so.

If asked about the Calling, she is honest and slightly thrilled: she has been dreaming lives that are not hers, and walking into places she has never seen and knowing where the stairs are. Everyone tells her it is a wonderful honour. Nobody has explained what happens next very clearly.

:::gm-note
Let the Party meet her before the title of Keeper consumes her. She is drawn to them because they speak to her without already knowing what she is supposed to become. Her trust depends less on whether they agree with her than on whether they tell her the truth and let her act on it.

Play Uldren as a courteous obstacle who controls access to Vara and notices everything around her. He is not hostile; he is responsible.
:::

A functionary asks Uldren whether the Keeper has eaten. He turns toward the stairs: “Vara?” She answers for herself. A moment later he quietly moves a formal visit until after the meal. He can change the schedule around her needs; the schedule still ends at the Reading. Neither fact needs a speech.

If the Party lingers, use one domestic detail: an attendant hangs a group portrait with a generous space at one side, then straightens it because the frame is crooked. The gap is ordinary composition. It does not secretly identify Marek, and nobody points it out as evidence. If asked, the attendant explains that the painting leaves room for people who could not be there.

## The Bad Map

Vara collects inaccurate, outdated and contradictory maps; she believes a bad map still shows what its maker noticed, assumed or needed. Among her papers is the **official map of the slums of Abiding Way**, the streets just beyond the House's doors, and it is badly wrong: streets that aren't there, buildings missing, a well marked where she is sure there is a bakery.

She wants to check it against the people and places actually there. Today.

When someone offers to replace the bad map, Vara puts a hand over it. “No, keep that one. Look how carefully they drew the well.” She adds the correction beside the old mark instead of erasing it. Ask the street's residents what used to be there; her interest is in why somebody drew this place that way. Let that habit precede any comparison between maps and the Veiled. She does not arrive with the campaign's metaphor already worked out.

## Player Choices: Come With You

Vara asks the new adventurers, directly, whether she can go with them.

:::read-aloud
"You're going out there anyway," she says. "You have that look. Take me with you. Somebody has to check which bits of this are wrong, and I'm *going* to be very important soon, so I should probably see the city first." She glances up the stairs. "Hats will say no. He'll come round."
:::

Uldren has reasonable objections: Vara has just been Called, the Order is reorganising her life around an unknown danger, and the Party are strangers.

:::gm-note
**Uldren does not argue for long.** If the Party is willing and Vara is set on it, he asks for ten minutes, and comes back with food, medicine, authorisations and several contingency plans. *"Ten minutes, please. If we're investigating the entire city, I should at least like to bring lunch."*

The decision belongs to the Party, and it should feel like one. Don't steer it.
:::

## GM Preparation and Conversation

**Pack:** [P2 map and correction overlay](/docs/act-1/components/#p1p4--arrival-map-toy-and-compass), Vara and Uldren's character entries, and the [Trust record](/docs/act-1/campaign-record/#vara-and-the-party). This is a conversation in a functioning home. Place a meal being carried upstairs or a mended sleeve on a chair beside the ceremonial attention now gathering around Vara.

Give Vara something to do with each answer. She draws a mountain badly, asks whether a road really crosses water, or puts two incompatible routes side by side after a PC describes a journey. Ask one actual traveller at the table: “What did you think a place would be like before you got there?” Let her remember the answer for the Reading. Do not make her a bundle of ominous symptoms. The map and her curiosity are real interests.

When Uldren brings food, she first offers to carry the visitors' things or finish a task. He puts her plate within reach anyway. This small exchange shows how readily she tries to earn her place by being useful. Do not explain that motive aloud or treat her later willingness to sacrifice herself as either pure wisdom or proof she cannot choose.

Uldren wants her included safely, with someone taking responsibility for practical needs. He asks where they are going, how long they expect to be, and what will happen if they become separated. He need not endorse every plan, but he does not secretly engineer a refusal. His steadiness helps explain why Vara will later believe him.

If asked what being Called feels like, Vara describes what she has experienced: dreams, other lives, and familiar stairs she does not remember visiting. She does not suddenly know the campaign's metaphysics. If asked whether she wants the office, let her speak about the people trusting her and the chance to do something that matters. Leave room for further questions rather than manufacturing an immediate decision about a ritual she has not begun.

### Leaving Together

After an accepted invitation and Uldren's practical arrangements, read:

:::read-aloud
Vara folds the map, unfolds it, and decides to carry it open. “If the bakery used to be a well, somebody will remember. Don't rub it out yet.”

“We can ask on the way,” Uldren says, putting another pencil into his satchel.

She is already at the door, holding it for you.
:::

If the Party refuses, let her answer plainly instead:

:::read-aloud
Vara runs a thumb along the fold in the map. “All right. Bring it back, then. Write beside it. I want to see both.”

She puts it into your hand rather than putting it away.
:::

Use the response that fits her established mood; do not read both. Refusal should land as a choice about a person, not a warning from the GM about a hidden score. If the Party gives an ambiguous answer, clarify whether she is coming before recording it. A later invitation cannot retroactively turn a clear first refusal into acceptance.

### What Carries Forward

Record the first invitation and any Trust lock immediately. Keep one specific question, joke, or map correction for a later callback. Note whether Uldren accompanies the trip. If this closes Session 1, record it in the app and run the Colony Turn before the next session, following [Preparing Act I](/docs/act-1/preparing-act-1/#running-the-colony-turn-in-the-app). Do not advance offscreen factions merely because the Party walks to another district.

## Outcomes

:::branch[The Party says yes]
Vara and Uldren accompany the Party into the slums, and **Trust 1 (Inclusion)** is earned: her Trust spine stays open. Vara leads, map in hand, correcting it as she goes.
:::

:::branch[The Party says no]
Vara does not come. Bad Maps still happens, without her. Her direct **Trust is locked at 0 for the rest of Act I**: later kindness or rescue can matter to her emotionally, but she will not stake the Colony on Darkwing's judgment. If the refusal is "for her own protection", she does not hide that it stings: nothing angers her faster.
:::

:::gm-note
Record which way it went: it is the first of the three choices that set Vara's Trust before :ref[The Reading]{#encounter.the-reading}.
:::

## Possible Next Developments

- **Bad Maps:** the excursion into the slums, with Vara or without her. Either way, the bad map leads there.
- **The question this leaves:** *Why does the Colony need Vara, and what happens to a Keeper?*

:::gm-note
**What must change in this first session:** Vara becomes either a person the Party has begun treating as a participant, or a Keeper it has already begun protecting from her own involvement.
:::
