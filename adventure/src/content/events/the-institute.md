---
# yaml-language-server: $schema=../../../schemas/event.schema.json
id: event.the-institute
slug: the-institute
name: The Institute
summary: A damaged OCC reference on the Manor map leads to five corrupted Engrams in the Engram Vault.
function: Investigate Memory
synopsis: >-
  Near the Engram Vault, the Manor map preserves a partially obscured EGRESS reference, #-9.#3/#-OCC/R#22-3, and the Observer's question: WHO DID THIS REMEMBER BEING? EGRESS stores Engrams, technical records of lived experience, including a pre-Reading baseline from every Keeper. It has also made a more dangerous category: corrupted Engrams recorded from Veiled Incursions. Five quarantined records match the damaged reference. The route asks whether genuine remembered experience is enough to reconstruct a person.
part: part.act-2
chapter: the-manor-routes
order: 5
route: EGRESS
links:
  - npc.veyra-kess
  - asset.egress-institute
  - asset.engram-vault
variesBy:
  - branch.the-reading
variants:
  - key: succeeds
    when:
      - path.the-reading-succeeds
    summary: EGRESS still holds Vara's pre-Reading Engram under a recorded identity no one remembers.
    synopsis: >-
      EGRESS still possesses Vara's pre-Reading Engram under her recorded identity even though the Colony no longer consciously remembers her. The Party may experience unexplained reactions to the candidate, to her compass, or to other surviving residues, but those reactions do not replace the deterministic comparison procedure.
    leadsTo:
      - to: encounter.playing-for-keeps
        thread: thread.the-keeper
  - key: stopped
    when:
      - path.the-reading-is-stopped
    summary: Vara's own pre-Reading Engram and her father's record can both appear among the candidates.
    synopsis: >-
      Vara can encounter both her own pre-Reading Engram and Marek's record as ordinary candidates inside the comparison set. Their presence can make the route intensely personal without requiring either one to be the hidden subject.
    leadsTo:
      - to: encounter.playing-for-keeps
        thread: thread.the-missing-father
      - to: encounter.playing-for-keeps
        thread: thread.egress
status: draft
readiness:
  status: compiled
provenance:
  - doc: Campaign Outline
    heading: Manor Route 3 — EGRESS Institute > The Institute → Playing for Keeps > Manor Hook — The Damaged OCC Reference
  - doc: Campaign Outline
    heading: Manor Route 3 — EGRESS Institute > The Institute → Playing for Keeps > Branch Texture
---
:::gm-note
**At the table:** *The Institute* follows **two separate clues** from the Manor: the **Engram Vault circled on the map** and a **torn reference to an Engram code**. No one at EGRESS is expecting the party. The restricted gates refuse entry until the players reveal the code; the guards then insist on escorting them to Director Veyra Kess for questioning. In the **ground-floor archive and demonstration rooms**, Darkwing witnesses an authentic Engram recording and learns that five quarantined records match the damaged code. The Party may proceed downstairs expecting to examine those records **one by one**. The **first-record selection and its consequences** belong entirely to *Playing for Keeps* in the underground Vault.

**Faction spotlight:** EGRESS Institute. Its measurements and its procedures genuinely work. Orlo understands what an Engram records; Veyra believes its technology can eventually overcome the limitations the Colony accepts as inevitable. Their blind spot is mistaking progress for responsibility.

**Entering question:** *Is a genuine memory enough to reconstruct a person?*

**Narrative destination:** :ref[Playing for Keeps]{#encounter.playing-for-keeps}.
:::

## Before Play

- **Campus continuity:** If Darkwing has **never visited EGRESS**, refer to :ref[Containment]{#encounter.containment}, especially **The EGRESS Institute**, **First Sight of the Campus**, **A Most Helpful Reception**, and **The Two Gate Sentries**. Use that introduction if needed.
- **Different buildings and levels:** **Occlusion Containment (Occ-Con)** and the **Engram Vault** are separate restricted facilities. *Containment* and *The Breach* take place in Occ-Con. The building marked **Vault** is the **surface entrance, working archive, and administrative/demonstration facility**; the actual Engram Vault—its main archive, comparison sectors, and central Core—lies **underground beneath it**. This event stays above ground until the handoff to *Playing for Keeps*.
- **No appointment:** There is no arrival notice, automatic clearance, helpful summons from Orlo, or administrator expecting the Party. The guards deny entry without a valid current authorization.
- **Two leads:** On the Manor map, the **Engram Vault site is circled**; the map shows only its above-ground footprint, **not the underground Vault layout**. Separately, a **torn scrap of paper** bears **`#-9.#3/#-OCC/R#22-3`**. The unreadable characters are damage to the paper, not archival wildcard symbols.
- **People:** Review :ref[Veyra Kess]{#npc.veyra-kess} and :ref[Orlombuthalde Nix]{#npc.orlombuthalde-nix}. The **two gate sentries** are the same opinionated security Proxies introduced in *Containment*, even if posted at a different gate.
- **Handout:** Prepare :ref[Vault comparison catalog]{#handout.vault-comparison-catalog}. Keep the five-record GM key from :ref[Playing for Keeps]{#encounter.playing-for-keeps} hidden; catalog labels are evidence, not restored identities.
- **Materials:** The map and torn-paper clues, plus the player catalog. If practical, use a small amber **120-cell** prop for the Engram demonstration; no tactical map or miniatures are needed.

## How to Run This Event

The gate is the only deliberate obstacle. **Possessing a fragment of confidential research gives the Institute a reason to bring them inside.** Let the guards' objection feel genuine, not like a puzzle that was designed for the Party's convenience.

Once Veyra has them, the scene changes from trespass inquiry to scientific negotiation. She wants to know how they acquired the reference; the party wants to know what it points to. EGRESS can narrow the clue to **five** records but cannot identify which record the Manor's investigator meant. A brief exchange with a Proxy in Veyra's office hints at personal stakes without explanation; Orlo then shows a single approved archival Engram in a sealed reader, demonstrating recorded Memory without disclosing what powers the Institute's deployed Frames. **The final decision in this event is whether to go downstairs** to examine the five matches or leave. Darkwing expects to inspect them **one at a time, beginning with whichever it chooses first**. Do not ask for the first selection upstairs, reveal that this is an untried full-power OCC comparison, or disclose the Vault's sector layout or corridor topology. The first selection and the ensuing emergency happen in *Playing for Keeps*.

## A Different Kind of Welcome

### Returning to EGRESS

If this is the Party's first visit, use the established campus approach and public reception from *Containment*, including meeting the reception Frame, Rilee. Its open lawns, academic buildings, public Frame workers, and confident institutional branding provide the contrast to the secured northern complex. The **Engram Vault is not in the public flagship**.

:::read-aloud
The approach to the High Bank Gate brings you past what appears to be the residential part of the Institute's campus. You pass dormitories, a tavern called "The Ale-Go-Rythm", and all sorts of other communal structures.

Ahead, the Colony's inner wall cuts across the campus. Brass-fitted gates interrupt the ancient stone, each bearing the Institute's six-sided emblem.

Two heavy security Frames stand at the gate. Their polished armor and teal markings are familiar.
:::

Two Proxies guard the gate. These are the same two that guarded the Occ-Con gate in *Containment*. If this is the party's first encounter with them, borrow more of their dialogue from that encounter as desired.

This time, there is no prior authorization. The guards will not let the players pass. Read as much of this dialogue as your players can tolerate. Let them interrupt at any time.

:::read-aloud
FIRST FRAME: “Stop there. Authorized personnel only.”

SECOND FRAME: “You haven't even asked what they wanted.”

FIRST FRAME: “I know what they want. They're standing in front of a gate.”

SECOND FRAME: “Could be they're just admiring the masonry.”

FIRST FRAME: “Ah, yes, six heavily armed masons out for an afternoon stroll up to a restricted gate.”

SECOND FRAME: “Well, you don't know they're not masons.”

FIRST FRAME: “Do they look like masons to you?”

SECOND FRAME: “I don't know. I'm not a mason.”

FIRST FRAME: “Neither are they.”

SECOND FRAME: “There you go again. Making assumptions.”

FIRST FRAME: “Look. If they were authorized, we'd have been notified.”

SECOND FRAME: “Maybe you were notified.”

FIRST FRAME: “I wasn't notified.”

SECOND FRAME: “Perhaps you forgot.”

FIRST FRAME: “I don't forget things.”

SECOND FRAME: “You forgot Jerry's birthday.”

FIRST FRAME: “Jerry doesn't have a birthday. He was assembled.”

SECOND FRAME: “That's a bit cruel, innit? Everyone deserves a birthday.”

FIRST FRAME: “He's a machine.”

SECOND FRAME: “So are you.”

FIRST FRAME: “Yes, thank you, I was aware.”

SECOND FRAME: “When's your birthday?”

FIRST FRAME: “I haven't got one.”

SECOND FRAME: “See? That's just sad.”

He turns toward you conspiratorially. If he had eyebrows, they'd be raised.

SECOND FRAME: “Twenty-seven years of service. Never had a cake.”

FIRST FRAME: “We can't even eat cake.”

SECOND FRAME: “It's about the gesture.”

FIRST FRAME: “What, you're tellin me, that you want someone to give you a cake, even though they know you can't eat cake, just so you can see them givin you said inedible cake.”

SECOND FRAME: “It doesn't have to be a cake. Could be a nice scarf. Or a top hat.”

FIRST FRAME: “A top hat?”

SECOND FRAME: “I'd look brilliant in a top hat.”

FIRST FRAME: “Top hats are for special occasions. When was the last time you stood anywhere other than this spot, right here?”

SECOND FRAME: “Yesterday. We were on the Occ-Con gate.”

FIRST FRAME: “That's still a gate, innit?”

SECOND FRAME: “I'd could wear it here, on duty.”

FIRST FRAME: “I will not be seen next to you in a top hat. You'll look ridiculous, and then I will too, by associating with someone wearing a top hat.”

The First Frame turns his head back to you. Right before he speaks, the other frame cuts in:

SECOND FRAME: “It's on tuesday.”

FIRST FRAME: “What is?”

SECOND FRAME: “My birthday.”

FIRST FRAME: "Here we go again."
:::

If the party hasn't interrupted them, continue on...

:::read-aloud
The second frame finally looks at you.

SECOND FRAME: "Right then, where were we?"

FIRST FRAME: “Refusing unauthorized entry.”

SECOND FRAME: “Right. You lot got an appointment?”
:::

Let the players answer. If the party was here previously, during *Containment*:

:::read-aloud
FIRST FRAME: “Previous authorization is not current authorization.”

SECOND FRAME: “But they were authorized before.”

FIRST FRAME: “If they were authorized before, they were authorized before, but they're not authorized anymore.”

SECOND FRAME: “So they've been inside?”

FIRST FRAME: “Yes.”

SECOND FRAME: “And they came back out?”

FIRST FRAME: “Evidently.”

SECOND FRAME: “Well, that shows a certain level of trustworthiness, doesn't it?”

FIRST FRAME: “That's not how trust works.”

SECOND FRAME: “Look, if they were dangerous, they might've stayed in there doing dangerous things.”

FIRST FRAME: “Or they might've come out to fetch more dangerous things to bring inside.”

The Second Frame regards the party's equipment.

SECOND FRAME: “Ah. Good point.”

A pause.
:::

Continue...

:::read-aloud
SECOND FRAME: “Still. Could be harmless.”

FIRST FRAME: “They're carrying weapons.”

SECOND FRAME: “So are we.”

FIRST FRAME: “We're guards.”

SECOND FRAME: “Maybe they're guards.”

FIRST FRAME: “They're not wearing uniforms.”

SECOND FRAME: “Neither's Jerry.”

FIRST FRAME: “Look, there are procedures for entering a restricted facility, right?”

SECOND FRAME: “Right.”

FIRST FRAME: “You submit a request.”

SECOND FRAME: “Right.”

FIRST FRAME: “The request is reviewed.”

SECOND FRAME: “Right.”

FIRST FRAME: “Authorization is granted or denied.”

SECOND FRAME: “Right.”

FIRST FRAME: “And the decision is communicated to security.”

SECOND FRAME: “Right.”

FIRST FRAME: “Which is us.”

SECOND FRAME: “Right.”

FIRST FRAME: “And we have received no such communication.”

SECOND FRAME: “Well, why don't we send a request?”

FIRST FRAME: “We don't submit requests. We just enforce authorization.”

SECOND FRAME: “But we could submit a request asking whether or not they're authorized.”

FIRST FRAME: “That's not an authorization request.”

SECOND FRAME: “No, it's an information about authorization request.”

FIRST FRAME: “And just where would you submit that request?”

SECOND FRAME: “The Department of Authorization.”

FIRST FRAME: “There isn't an Authorization Department.”

SECOND FRAME: “Well, that's your problem, innit?”

FIRST FRAME: “What?”

SECOND FRAME: “No wonder nobody knows who's authorized. You've got nobody in charge of authorization.”

FIRST FRAME: “THERE ARE PEOPLE IN CHARGE OF AUTHORIZATION.”

SECOND FRAME: “Well, they ought to have a department, then.”
:::

And if by some miracle, the players is still permitting you to continue...

:::read-aloud
SECOND FRAME: “You know, I've been thinking.”

FIRST FRAME: “That's usually when things go wrong.”

SECOND FRAME: “What's the purpose of a gate?”

FIRST FRAME: “To control passage.”

SECOND FRAME: “Right. So people are supposed to pass through it.”

FIRST FRAME: “Authorized people.”

SECOND FRAME: “But if nobody ever comes through, it's not really a gate, is it?”

FIRST FRAME: “Of course it's a gate.”

SECOND FRAME: “Could just be a wall with hinges.”

FIRST FRAME: “That's what a gate IS.”

SECOND FRAME: “No, a gate opens. That's what makes it a gate.”

FIRST FRAME: “This gate opens.”

SECOND FRAME: “Haven't seen it open today.”

FIRST FRAME: “Because nobody's been authorized.”

SECOND FRAME: “So you're saying we might've been guarding a wall all morning.”

FIRST FRAME: “I'm saying we're guarding a restricted entrance.”

SECOND FRAME: “But if we let someone through, we'd prove it's an entrance.”

FIRST FRAME: “WE ARE NOT LETTING SOMEONE THROUGH TO PROVE IT'S A GATE.”

A very long silence.

SECOND FRAME: “Could open it just a little.”

FIRST FRAME: “No.”

SECOND FRAME: “Wouldn't even have to let them in.”

FIRST FRAME: “No.”

SECOND FRAME: “Just enough to demonstrate the hinges.”

FIRST FRAME: “NO.”

SECOND FRAME: “Fine. Wall it is, then.”
:::

### The Torn Paper

**The intended admission trigger is showing or reciting the damaged Engram code.** The guards do not know which complete record it indicates, but recognize the structure—and particularly the `OCC` classification—as internal research material that should not be in a visitor's possession.

:::read-aloud
The frames regard you closely.

FIRST FRAME: “Repeat that.”

The Second Frame's head turns sharply toward his partner.

SECOND FRAME: “Oh. That's an OCC reference.”

FIRST FRAME: “That information is restricted.”

SECOND FRAME: “And they're not authorized.”

FIRST FRAME: “Which is precisely what I've been telling you.”

SECOND FRAME: “Well, now what?”

FIRST FRAME: “That is a proprietary Institute code. Where did you obtain it?”
:::

Let the party answer.

:::read-aloud
FIRST FRAME: “Unauthorized possession of restricted research information requires immediate investigation. You'll come with me.”

The second frame quickly looks back and forth between you and the other one.

SECOND FRAME: “What, through the gate?”

FIRST FRAME: “Obviously through the gate.”

SECOND FRAME: “So we're letting them in?”

FIRST FRAME: “Certainly not. We're escorting them to the Director for questioning.”

SECOND FRAME: “Inside?”

FIRST FRAME: “Yes, inside.”

The Second Frame looks at the party.

SECOND FRAME: “Well, there you are. Should've mentioned you were criminals.”

The gate opens.

FIRST FRAME: “You will accompany us directly to Director Kess. Do not enter any other facility, speak with research personnel, or access Institute records.”
:::

This is **an escort, not research clearance**. The Frames need not confiscate the original scrap if the Party reasonably insists on retaining it; a verbatim transcription is sufficient for the report. Let the players enjoy the procedural absurdity: presenting the one thing EGRESS least wants outsiders to possess has gotten them exactly where they hoped to go.

## Into the Northern Complex

### The Engram Vault

The sentries bring Darkwing through the restricted gate, then **past a branch leading toward Occlusion Containment**. The guards instead lead them to another, separate research building: **the Engram Vault**.

:::read-aloud
Beyond the gate, the path divides. A sign indicates the large heavily secured building to the right is called Occ-Con. Your escorts turn left. The sign says "Vault."

The building ahead is less impressive than the Institute's public halls. While it still retains the Institute's clean stone walls and tall panes of glass, it appears too small for a place called "the vault."

As you enter the building, the corridors are immaculate. Behind glazed partitions, shelves of numbered cases, accession ledgers, and carefully labeled reference materials rise in dense rows. Frames move through them with the unhurried precision of librarians who have never misplaced a book. A faint mechanical hum travels through the floor.

Your escorts lead you past the public-facing workstations and stop at a door that opens only after one of them announces your presence.
:::

:::gm-note
**What Darkwing is seeing:** This is the **surface archive**, where EGRESS handles accession, indices, reference cases, administrative work, and safe demonstrations. **It is not the main Engram archive.** The Vault proper is underground.
:::

### An Unexpected Audience

Veyra Kess is not expecting guests or a report of a security breach. The sentries have brought her both.

:::read-aloud
The room is arranged around a long worktable and an array of softly illuminated instruments. A small kobold in an impeccably fitted coat stands at its head, examining a document held at exactly the right angle to catch the light.

An elegant Frame stands at a nearby instrument desk, quietly arranging a row of reports. It glances at the kobold.

**PROXY:** “You've been working since before sunrise. Have you eaten?”

**VEYRA:** “Not now.”

The Director looks to the doors, and motions for the security escort to proceed into the room. She turns back to the frame next to her.

**VEYRA:** “Please finish the reports.”

**PROXY:** “Of course, Veyra.”

**FIRST FRAME:** “Director Kess. Unauthorized visitors in possession of proprietary archival information.”

Veyra raises one hand. Both guards fall silent.

She looks at the torn paper, then at you.

**VEYRA:** “I see. Who gave you this?”
:::

:::gm-note
**Veyra's Proxy:** Its loaded Engram preserves an authentic familiarity with her that she no longer consciously recognizes. Play the intimacy in the Proxy's ordinary concern, and Veyra's barely perceptible pause—not in a confession or explanation.
:::

Let the party answer. Veyra asks concrete questions: where the paper was found, whether other material was recovered, whether the original is available, and who else has seen it.

She is composed rather than blustering; a confidential partial record in outside hands is a security concern, but her curiosity is piqued by the question it represents. If this is the party's first time meeting her and they try to explain who they are:

:::read-aloud
**VEYRA:** “I know precisely who you are. Serevan is not the only one in the Colony with eyes.”

She considers you for a moment.

**VEYRA:** “You're not cleared to search our archive. But I am. Let's see what you've brought me.”
:::

She dismisses both sentries to their post and requests **Orlombuthalde Nix** to examine the code.

## The Damaged Reference

### What the Code Actually Says

Hand Orlo the torn-paper notation as the Party presents it:

> **`#-9.#3/#-OCC/R#22-3`**

The `#` marks a character that is physically **missing or unreadable**. Orlo can parse the surviving pieces but cannot fill in the missing characters by inference alone.

**ORLO:** “It's an Engram access number. Group nine. Specimen number ending in three. Suffix illegible. Transcription batch ending twenty-two dash three.”

He stops at the letters in the middle, his eyes meeting Veyra's.

**ORLO:** “Occlusion. Interesting.”

If asked, Orlo explains the key distinction without dramatizing it:

**ORLO:** “This Engram was generated from a manifestation, not a person.”

### Engrams

When the party inevitably asks what an Engram is:

:::read-aloud
**VEYRA:** “They are, quite simply, the greatest technological achievement of the age.”

**VEYRA:** “Mr. Nix, if you would, please.”

Nix takes a small case from a locked cabinet and sets it in the center of the table. He checks the accession number twice before releasing its clasp.

Within lies a brilliant ball of amber light, about the size of a fist, held in a fitted cradle. Up close, you can see that it isn't round, but actually a twelve-sided solid, each face a flawless pentagon. Yet the longer you look, the less its shape makes sense. Facets appear to continue behind other facets, receding inward in impossible layers. Its light is warm yellow near the surface, deepening somewhere impossibly far inside.

**ORLO:** “This is an Engram. A crystallized record of lived experience.”

He retrieves a device with large concentric brass-rings at its center. The device can be held in two hands. He folds down supports from the bottom of the device and sets it on the table. Carefully, he places the Engram within the brass rings, and then he moves a sliding toggle across its face.

The rings begin to spin around the Engram, and the light within begins to slowly pulse.

After a moment, a voice speaks, accompanied by the faint sounds of rain striking a roof.

**ENGRAM:** “The east window leaked every spring. We kept a bowl beneath it. I remember counting the drops while I waited for the kettle.”

**ORLO:** “What was on the kettle?”

**ENGRAM:** “My mother's spiced tea. The bloom of spring flowers were always hard on her tempers, and the tea helped her feel better.”

Orlo looks you in the eyes, then speaks to the device.

**ORLO:** “Who are you? What is your name?”

**ENGRAM:** “...I ...the rain... the drops of rain were like drops in the kettle... I am... a drop in the kettle...”

Nix slides the aperture open again. The glow of the Engram dims, and the reader falls silent.

**ORLO:** “It is a single captured moment, like a painting. An experience, not a person.”

**VEYRA:** “Everything we have accomplished here, everything we hope to achieve, is based on Engram technology.”
:::

If Darkwing requests more detail, Orlo can discuss **what an authentic Engram records** and why first-person testimony preserved in an archive is not equivalent to an entire restored Identity.

:::gm-note
**Engram appearance:** An Engram is physically a glowing yellow-orange **120-cell**—a four-dimensional polytope composed of dodecahedral cells. It presents an apparent dodecahedral exterior to ordinary sight, with internal facets receding into impossible depth.
:::

:::secret
Within a Frame, an Engram may occupy a socket **at the exact center of its chest cavity**. This imbues the frame with experience to draw upon and a risidual personality. Frames with Engrams loaded are called Proxies. EGRESS does not voluntarily disclose to visitors that Proxies express the memories and experiences of the Colony's inhabitants.
:::

### Five Possible Matches

From a **ground-floor catalog terminal**, Orlo searches the secure Vault index against the literal surviving characters. The partial result returns five possible matches stored below.

:::read-aloud
Nix approaches a device and begins entering the code onto a large brass number wheel.

As he turns each dial, you hear whirs and loud clunks and clicks. Rows upon rows of the large mechanical split-flap display board above the dial begin spinning rapidly, displaying the results of his search one after the other as he enters each new digit.

When he finishes entering the partial code, only five entries remain.

**ORLO:** “Five matches. All quarantined.”

He looks at the torn edge of the paper again.

**ORLO:** “To get anything else, we'll have to try these one by one down on the main terminal.”

Veyra studies the five remaining entries.

**VEYRA:** “If you wish to examine them, I can arrange supervised access to the Vault below.”
:::

**Show the Party** the five matches, limited to their player-facing descriptions, in the :ref[the Vault comparison catalog]{#handout.vault-comparison-catalog} now. The damaged paper does not secretly select one record. **Do not ask the Party to pick one yet.** These are five files they believe they can inspect in succession; which to open first is decided only after they reach the underground terminal.

**If the Party asks why the five records cannot be tested here:** the surface reader can display **approved, authenticated Engrams** and search **catalog metadata**, but cannot conduct a quarantined `-OCC` identity comparison. Only the specialized terminal in the **underground Engram Vault** can do that.

**ORLO:** “This terminal reads the index. It does not read an OCC Engram. The comparison terminal below is the only apparatus capable of doing that. And we don't bring quarantined records upstairs to satisfy curiosity.”

:::secret
**What Veyra and Orlo withhold:** The underground Core routinely compares **authentic** Engrams, but no quarantined `-OCC` record has been subjected to this full-power comparison. EGRESS believes the Core is containment-rated for the pressure it has measured. Veyra considers the experiment worthwhile; Orlo recognizes that it carries an untested risk. **Neither volunteers that this procedure is new, or that loading the first record may trigger a lockdown. Neither knows the hidden subject.** Their error is assuming the comparison will merely observe remembered identity rather than supply Recognition to a corrupted Engram claiming a self.
:::

### Proceeding to the Vault

The Party has the five matching catalog entries but has **not chosen one**. Veyra offers supervised access to the underground terminal as the practical next step, not as a request to select a single subject for a special experiment. Let the players discuss the entries, arrange the order they *intend* to inspect them, or ask more questions. Do not treat an expressed preference as a committed first choice until *Playing for Keeps* begins.

**If they agree:** Veyra instructs Orlo to take them below. The Party reasonably expects to examine the five records in sequence.

**If they decline:** They may retain or negotiate access to the safe catalog, follow another Manor clue, or return later. EGRESS does not start the experiment secretly or force them into the Vault.

:::branch{when=path.the-reading-succeeds}
**If Vara was Forgotten:** EGRESS retains her **pre-Reading Engram** under its recorded identity. If her Engram appears later among the **eighteen authentic comparison candidates**, her recorded name, compass, or familiar turns of phrase may provoke unexplained recognition in the Party. That does **not restore** the missing Relationship or bypass the comparison procedure. The players know who Vara was; the characters do not.
:::

:::branch{when=path.the-reading-is-stopped}
**If Vara lives:** Her authentic pre-Reading Engram and Marek's preserved record may appear among the later comparison candidates. This can be personal if Vara is present, but neither record is automatically the hidden answer to the chosen OCC Engram.
:::

## Outcomes and Handoff

If the Party accepts supervised access, record **who authorized the visit, who accompanies Darkwing, what they learned, and any intended order for examining the five records**. Only then does EGRESS escort them from the surface facility down to the **underground Engram Vault**. Continue into :ref[Playing for Keeps]{#encounter.playing-for-keeps}. **The first thing Darkwing does downstairs is select and load the first of the five matching `-OCC` records**; to the characters, this is simply the beginning of an orderly examination of all five. That first selection triggers the encounter and its lockdown, preventing the intended sequence.

*Playing for Keeps* owns the **first-record choice, Core-and-six-sector layout, full-power comparison, eighteen-subject roster, hidden-subject deduction, lockdown, and emergency**. Reveal the Vault board as that encounter begins, never during the campus approach or surface archive tour.

This event establishes the **Memory** question without answering it for the players:

> **A preserved memory can be authentic without proving that the person who appears to remember it is real.**

The Engram Vault remains a different building from Occlusion Containment, and the later *The Breach* remains an Occ-Con event. Neither the possession of a damaged code nor Veyra's curiosity grants Darkwing permanent unrestricted access to EGRESS.
