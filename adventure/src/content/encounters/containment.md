---
# yaml-language-server: $schema=../../../schemas/encounter.schema.json
id: encounter.containment
slug: containment
name: Containment
summary: A living person has become a Source. The Party must learn what that means.
function: "Identity: Pattern"
synopsis: The Party goes to the EGRESS Containment facility to observe Source Containment procedures.
part: part.act-1
chapter: incursion-investigations
order: 2
route: EGRESS
leadsTo:
  - to: event.an-opportunity
    thread: thread.the-reading
links:
  - npc.gressa-peakwalker
  - npc.evin-peakwalker
  - npc.veyra-kess
  - npc.orlombuthalde-nix
  - asset.occlusion-containment
  - asset.egress-institute
  - npc.perrik-tallow
  - asset.claims-registry
status: draft
readiness:
  status: compiled
provenance:
  - doc: Campaign Outline
    heading: Session 3 — Dusk > EGRESS Route — Containment
  - doc: Encounters
    heading: 3. Containment — Gressa Peakwalker
  - doc: Encounters
    heading: 3. Containment — Gressa Peakwalker
---
:::gm-note
**At the table:** *Containment* is the Party's introduction to the :ref[EGRESS Institute]{#location.egress-institute}, its vast research campus, :ref[Orlombuthalde Nix]{#npc.orlombuthalde-nix}, and Director :ref[Veyra Kess]{#npc.veyra-kess}. **Give EGRESS time to make an impression before the observation-ward emergency:** the welcoming flagship at the rivers’ confluence and the restricted northern complex are very different faces of one institution.

**Faction spotlight:** EGRESS. It can measure and contain what the Colony has otherwise learned to endure. Its competence is real; so is its willingness to treat a person's circumstances as an engineering problem.

**Encounter objective:** Protect unconscious Gressa, determine how to free her from the Class II Weight, and distinguish **classification** from truthful **Pattern Restoration**. **Trigger:** the cloth toy Ruptured in *Bad Maps* and its Weight transferred into living Gressa, who is being kept sedated while her known manifestation is suppressed. **Track:** the Nurse's four lower-hand patient slots, the Bed's one patient and separate reaction, the known Baby profile's suppression, and whether Pattern has been classified or Restored. **Finish:** prepare a compatible receiver and choose whether routing proceeds without consent or waits for Gressa to wake; establish whether the Weight is unresolved or Stabilized, Unanchored if routed.
:::

## Before Play

- **Availability:** Run this route only if the toy's Weight genuinely transferred into **living Gressa** during :ref[Bad Maps]{#encounter.bad-maps}. If the toy survives as the Source, use :ref[A Life]{#encounter.a-life}.
- **Characters:** Review :ref[Veyra Kess]{#npc.veyra-kess}, the kobold Director, and :ref[Orlombuthalde Nix]{#npc.orlombuthalde-nix}, the gnome technician. :ref[Gressa]{#npc.gressa-peakwalker} has been transferred to EGRESS for containment. Vara and Uldren may also be present.
- **Campus and admission:** The main EGRESS building is in the public campus, but the Engram and Occlusion Containment buildings lie **north, between the outer and inner walls of the Colony**. The gate to the restricted section is guarded by Frames. 
- **The ward:** Prepare :ref[EGRESS Observation Ward]{#map.egress-observation-ward}, the Nurse and Bed profiles, :ref[Tuned Suppression]{#rule.containment section="Tuned Suppression"} and :ref[Controlled Routing]{#rule.containment section="Controlled Routing"}. The ward is **70 × 60 feet**. Gressa is sedated, but the current dose is wearing off; the lattice suppresses the **known Baby profile**, not the unclassified Nurse. The receiver starts unready.
- **Table components:** PC, Gressa, Veyra, Nix, orderly, Nurse and **separate Bed** tokens; four numbered lower-hand patient slots, one Bed patient slot, separate Nurse and Bed reaction markers, patient HP notes, lattice and receiver markers, and ordinary condition/initiative markers. A printed ward map and six-armed Nurse/Bed models are optional.
- **Vara's invitation:** If **Trust 3 — Continued Participation** has not been played, run Vara's request **before** the Party sets out on this investigation, as directed by :ref[Prisoners]{#event.prisoners}. It is not awarded automatically for visiting EGRESS.

## The EGRESS Institute

EGRESS occupies the entire triangular wedge where the River Foam meets its tributary: a district-sized campus with the air of a prosperous university and an ambitious workshop for the future. Pale stone and glass stand among broad lawns, tree-lined paths, geometric pools, and meticulously maintained gardens. Lecture halls and residences share the grounds with laboratories, fabrication shops, and experimental facilities. Scholars argue in courtyards while polished Frames go about their work alongside them. Teal and white appear everywhere, set against warm brass and bronze fittings and the Institute's precise, six-sided emblem.

Across the Institute Bridge, the academic buildings spread to the left; the striking, five-sided flagship building stands immediately to the right, overlooking the confluence. Farther north, beyond the old inner city wall, the Engram and Occlusion Containment complexes occupy the ground between the Colony's inner and outer defenses. The transition is unmistakable. The same immaculate workmanship remains, but the airy grounds give way to heavier doors, controlled passages, and buildings that reveal considerably less about what goes on inside. EGRESS is eager to show visitors what it has achieved; it is more selective about what it lets them see being done.

### First Sight of the Campus

:::read-aloud
The bridge carries you across a broad channel of the River Foam, and on the far side the city changes almost at once.

The large buildings here are polished, clean, and surrounded by wide open green spaces. People dressed in academic robes walk along the paths between them. Someone carrying too many books and rolls of diagrams under their arms hurriedly makes their way across the road in front of you.

But not just people. Here, you also see tall automatons. These are different than ones you've seen before. Polished white armor wraps their frames, blending smooth curves and sharp angles, their broad shoulders and narrow heads accentuated by teal markings. The ones you can see appear to be engaged in various tasks - carrying boxes, tending the lawn.

Teal-and-white banners bearing a precise, six-sided emblem line the paths that cross across the open lawns. You see the same mark on workshop doors, scholars' coats, and the articulated machines moving through the grounds.

Far to the north, beyond more halls, a path leads to a stretch of high stone wall that looks like it was once part of the Colony's defenses.

On your right, just across a broad lawn crossed by paths that cut between the trees, you see low terraces, benches, and long, shallow mirror pools. They lead to a remarkable building situated at the end of the point - wider than it is tall, the still impressively high five-sided structure is built with clean, uninterrupted planes of pale stone, bright glass, and finely worked bronze. Brass catches the light along its doors and railings. Beyond the far side of the building, the water of the River Foam and its tributary glitters.
:::

Give the Party a little room to look around. A campus visitor can find classrooms, open lectures, academic offices, laboratories visible from public walks, places to eat, and ordinary residents and students going about their day. The flagship building at the end of the point is the natural first stop. 

### A Most Helpful Reception

The five-sided building's public lobby is bright, orderly and calculated to impress. The reception desk is staffed by a polished **Frame** with an enthusiastic, cordial woman's voice and an unusually elaborate conversational manner. She delivers EGRESS's public story with immaculate confidence and an almost painful commitment to positive messaging.

**Performance:** Play her as a superbly trained corporate receptionist who absolutely hates explaining the same things to people all day. Her cheerfulness is a practiced service voice; each answer supplies enough information to qualify as helpful, becomes an advertisement, and points the questioner toward another person or place. Her insults should normally be concealed inside immaculate courtesy. Only persistent questioning brings out her undisguised irritation. Her manufactured face does not helpfully announce the change.

:::read-aloud
Within the five-sided structure, daylight spills across white stone floors inlaid with brass lines and the Institute's six-sided emblem. A massive bronze geometric sculpture hangs from the high ceiling, slowly spinning.

Teal banners hang between tall windows overlooking the lawns and water. People in lab coats cross the reception hall in animated conversation; one pauses to consult a directory displayed on a brass-framed panel.

Behind a beautiful curved desk stands an elegantly constructed automaton. Up close, the workmanship is even more impressive. You see no gears or pistons, only clean lines and gapless joints. In the center of its chest, a five-sided shape glows with soft orange light. A number is printed clearly on its frame - 042. The robot looks up as you enter and folds her hands together with practiced delight.

RECEPTION FRAME: “Welcome to the EGRESS Institute! I am Proxy B-6.6/b/R173-3, how may I assist you?”

The voice that comes from the machine is clear and practiced, but it doesn't have the staccato cadence you're used to in a robot.

RECEPTION FRAME (RILEE): “Whether you're here to learn, collaborate, or simply discover the possibilities of a better tomorrow, we're delighted to help you find the appropriate department. How may I assist you today?”
:::

Use the following replies for ordinary questions. Every answer should be technically helpful, relentlessly positive, and end by directing the visitor toward another resource, department, or location.

**Rilee's goal is to get these people away from her desk.** She accomplishes this through such aggressive helpfulness that it becomes difficult to accuse her of being unhelpful. The longer the conversation continues, the more emphatically she gestures toward the campus directory and the exits.

- **“What is EGRESS?”** RECEPTION FRAME: “EGRESS stands for **Engram Generation, Restoration, Evaluation, and Storage Systems**. We bring together the brightest minds in scholarship, medicine and engineering to expand our understanding of the mind and develop responsible, practical and forward-thinking applications of that knowledge. **EGRESS. Transcending the Limits of the Mind.** For a more comprehensive introduction, our public exhibits provide an excellent overview of the Institute's achievements. You'll find them listed in the directory just beside the entrance!”

- **“What do you actually do here?”** RECEPTION FRAME: “An excellent question! Our researchers advance the frontiers of cognitive study, innovative machinery, and public safety. From classrooms to specialized research, each department contributes to a safer, more capable tomorrow. Our public lecture halls offer wonderful opportunities to learn more! Unfortunately, normal lectures are currently suspended and will resume once the Reading is completed. The Light Remains.”

- **“What's an Engram?”** RECEPTION FRAME: “An Engram is a recording of remembered experiences, preserved for responsible evaluation by qualified EGRESS specialists. It's one of the exciting ways the Institute is advancing the frontiers of science here in Avistan! For a more thorough explanation, seek out one of our knowledgeable research fellows. They have an extraordinary capacity for discussing even the smallest technical detail at considerable length. I am quite sure you will get along wonderfully!”

- **“Is this the whole Institute?”** RECEPTION FRAME: “Not at all! You're in our flagship building at EGRESS Point. Our welcoming academic and research campus extends across the entire northwest section of the Colony and includes staff residences, cafeterias, research buildings, and more. Clear signs and thoughtfully designed walkways help every visitor arrive exactly where they're permitted to be. Here at EGRESS, we encourage curiosity and discovery. Why don't you pick a path and see where it leads?”

- **“We're here to observe containment procedures.”** RECEPTION FRAME: “Wonderful! **If you have an appointment, please proceed to the Occ-Con facility. Simply follow the signs north.** If you believe you are currently experiencing a mnemonic event, however, please remain here, and a response team will be dispatched at the first signs of screaming.”

- **“We're here to see Gressa Peakwalker.”** RECEPTION FRAME: “For the privacy and wellbeing of those receiving specialized care, individual patient information is not available at public reception. I'm certain your sponsoring department will be delighted to arrange any authorized visitation! May I recommend contacting them directly?”

- **“His Prominence arranged our visit.”** RECEPTION FRAME: “Since its inception, EGRESS has enjoyed a wonderful and productive partnership with the Order of Theia. His Prominence Serevan Ilvar has worked hard in the Assembly to ensure that the Institute retains the independence and resources needed to continue our important work. I'm sure the appropriate department will be very pleased to receive you! Have you checked your correspondence for the name of your EGRESS contact?”

- **“What are these automatons?”** RECEPTION FRAME: “Proxy Frames are an important part of the EGRESS commitment to safety, efficiency and dependable service. Our adaptable mechanical colleagues can access an extensive library of skills to perform almost any function to help us maintain a consistently excellent experience. If you're interested in seeing more examples of our technological achievements, our public exhibits are a wonderful place to start!”

- **“Are you a person?”** RECEPTION FRAME: “Questions concerning the nature of personhood fall outside the scope of reception services. Though I assure you I'm *very* good at my job. Our many researchers would be delighted to engage you in a more comprehensive discussion of that fascinating subject.”

- **“Does anything ever go wrong here?”** RECEPTION FRAME: “At EGRESS, we prefer to think of unexpected outcomes as opportunities for further discovery! Our commitment to continuous improvement ensures that every setback contributes to tomorrow's successes. For further information on our excellent safety procedures, please consult the visitor guidance displayed beside the lobby doors. We've taken particular care to make the lettering large enough to read without assistance!”

**If the Party repeatedly pushes, mocks her, or asks the same question several times**, let the professional enthusiasm finally slip.

:::read-aloud
RECEPTION FRAME: “Did I stutter?”

Her face remains unreadable, but her voice has lost every trace of warmth.

A moment passes.

Her hands fold neatly together again.

RECEPTION FRAME: “I'm always delighted to provide further clarification! Your curiosity is the foundation of innovation.”

She extends one polished hand toward the campus directory.

RECEPTION FRAME: “Fortunately, we have an extraordinary number of highly qualified people right here on campus who would be *thrilled* to continue this conversation with you.”

She holds the gesture.

RECEPTION FRAME: “Is there anything *else* I can help you with?”
:::

She knows the campus directory and approved public information; she is **not a source for confidential patient records, Keeper research, the Engram Vault, or the origins of the Proxies**. She does not know about Serevan's appointment or independently direct the Party to Occ-Con unless they **specifically ask about containment**. Her answer about the Order remains a polished endorsement of the partnership, not a general appointment-routing instruction. If the Party independently visits other campus areas, provide ordinary public access and real staff rather than steering it forcibly toward containment.

#### If the Party Can't Find Its Way

Nix has been expecting the party and has been watching the arrivals log for a likely match. If the Party spends an extended time at the flagship without finding the relevant directions—or keeps asking unproductive questions after indicating it has business at the Institute—Nix can recognize them and use the flagship's announcement system.

:::read-aloud
A brief chime sounds from a brass grille high above the reception desk. A new voice crackles through, brisk and rather less cheerful than your host's.

NIX (OVER LOUDSPEAKER): “Attention. If the group of armed visitors currently at EGRESS Point are the observers expected for containment, your appointment is in **Occ-Con**, not the flagship. Follow the signs north. Thank you.”

Rilee's hands remain folded on the desk.

RECEPTION FRAME: “Your seamless visitor experience is important to us. Please fill out a brief visitor survey, and I will be more than happy to put it directly into the trash. EGRESS. Transcending the Limits of the Mind.”
:::

The message gives the Party a direction and an indication that someone is expecting them, **not passage through the restricted gates**. Nix has inferred their identity from a routine arrival notice, not remotely heard their private conversations or taught Rilee confidential appointment details. If they follow the signs, run the two gate sentries and Nix's in-person intervention below as usual. If they choose another course, honor it.

### The Northern Research Complex

If the Party follows the directions to Occ-Con, it leaves the flagship and heads north through the campus, passing more research buildings, libraries, and maintenance structures. Ahead, all that's visible is the old Colony wall, beyond which are EGRESS's restricted facilities: the Engram Vault and Occlusion Containment complex.

:::read-aloud
Following the signs north, you pass lecture halls and workshops giving way to fenced testing yards and buildings with fewer windows. Frames carry equipment between loading doors while technicians compare notes beside humming instruments.

Ahead, the old city wall rises across the campus, tall and imposing. A much newer carefully fitted gate has been incorporated into the wall. Two Frames stand guard, one on either side.
:::

### The Two Gate Sentries

These two are visually ordinary EGRESS security Frames: robust articulated automata, evidently capable of stopping intruders. **They are also the first on-screen appearance of the two personalities recorded from Cell 03, *The Guards*, in :ref[The Breach]{#encounter.the-breach}.**

The sentries have incompatible ideas about how to guard a gate, accompanied by startlingly ordinary irritations. **First Frame is the dutiful literalist:** rules, classifications, pedantic corrections. **Second Frame is the distraction:** food, ale, time off, improbable hypotheticals, and the irresistible urge to antagonize his partner. The First can be lured into vulgarity, but the Second should start the tangent. Their distinctive voices and phrases should be recognizable when the Party later meets the **original Veiled Guards** in *The Breach*. Treat them as quarrelsome people, not glitching machines. Nearby staff display the weary tolerance reserved for familiar coworkers; a passing researcher might simply ask them to lower their voices. They are dangerous if attacked, but the scene is principally a comic obstacle to admission.

:::read-aloud
Both sentries turn as you approach. One takes a firm step across the entrance.

FIRST FRAME: “Stop right there. You'll go no further. Visitors require authorization.”

SECOND FRAME: “Well, check whether they've got it, then.”

FIRST FRAME: “No, they can't come in, they haven't been authorized.”

SECOND FRAME: “How would you know they haven't been authorized if you haven't checked their authorization yet?”

FIRST FRAME: “Because they're still outside.”

SECOND FRAME: “Well, they're outside because you won't let them in.”

FIRST FRAME: “That's how a gate works, innit?”

SECOND FRAME: “Listen, I've got an idea. Why don't you check their authorization?”

FIRST FRAME: “Why don't *you* check their authorization? You're the one wants them inside.”

SECOND FRAME: “How would you know what I want? Maybe I want a dragon flank steak and nice pint of ale.”

FIRST FRAME: “You can't have. You haven't got a mouth. Or a stomach. Plus you're on duty.”

SECOND FRAME: "Don't have a mouth. You'd like that, wouldn't you? How am I talking to you if I don't have a mouth?"

FIRST FRAME: "It's a vibrating membrane."

SECOND FRAME: "You're a vibrating membrane."
:::

**Let the Party interrupt at any point in this argument.** One Frame might brush them off with **FIRST FRAME: “Excuse me, we're having a discussion here, in case you hadn't noticed.”** If the Party produces credentials and persuades one of them to check, adjudicate that attempt rather than running every joke. If the Party waits, watches or encourages the quarrel, continue with the optional exchange below.

:::read-aloud
SECOND FRAME: “Well, the next time we have a day off, I'm gonna show you. I'm gonna go get a nice, juicy, fire-dragon flank steak and a pint of the finest barrel aged barley-ale.”

FIRST FRAME: “We don't get days off, we're always here. Who's gonna stop people entering without authorization if we take a day off?”

SECOND FRAME: "Jerry."

FIRST FRAME: “Jerry? Jerry from the Docks? That wanker couldn't guard his ass.”

SECOND FRAME: "Well, he hasn't got an ass, now, has he?"

SECOND FRAME: "You know who does have an ass?"

FIRST FRAME: "We are not having this conversation on duty."

SECOND FRAME: "Rilee."

FIRST FRAME: "Rileeeeeey. Well, she'd have to, wouldn't she? Where else would the stick go?"
:::

Let the Party interrupt or resolve the exchange naturally. Official credentials, the name of a sponsor or an appointment are information the sentries can **check**, not automatic permission to enter. A legitimate bypass of the administrative impasse works. Neither Frame attacks merely because a visitor becomes impatient; attempts to force passage have real consequences.

When it becomes clear the argument is going nowhere—or if the Party waits for staff to address it—Nix arrives from inside. **Orlombuthalde Nix is the gnome technician**, not a gate officer or receptionist. Nix knows about the arranged supervised observation, even though the flagship receptionist did not. If Nix already spoke over the flagship loudspeaker, this is the same person now appearing in the flesh. The announcement **did not constitute gate authorization**: the delay is caused by the sentries' disputed procedure, **not** by a secret denial of Serevan's invitation.

:::read-aloud
The restricted gate opens and a gnome in a slightly disordered laboratory coat hurries out, still reading a sheet of notes.

NIX: “No, no. They're expected. Their access was filed under *supervised observation*, not *independent research*. The authorization exists. One of you is required to inspect it. The other is required to permit that inspection. Neither operation has occurred.”

FIRST FRAME: “Because they haven't been authorized.”

NIX: “Yes. That is the circularity. Here.”

Nix presents the relevant record. Both sentries study it, then step aside, each with the air of someone whose interpretation has finally been vindicated.

SECOND FRAME: “See? Authorized.”

NIX: “Orlombuthalde Nix. I apologize for the delay. Not for the security. Security is warranted. Do come in.”
:::

If the Party has already been admitted through legitimate means, adapt Nix's arrival rather than replaying a denial. If the Party fought or damaged a sentry, preserve those consequences and the institute's response.

**If the Party asks why the Frames sound so human:** Nix may explain that a **Frame** is the mechanical body and a **Proxy** is a Frame expressing a loaded experiential record. **NIX: “We select Engrams based on the required skills needed for a task, but other memories can sometimes leak through.”** 

#### Through the Restricted Wing

:::read-aloud
Nix leads you beyond the gate into a series of bright, immaculate workspaces. There are no grand lecture galleries here. Instead, instrument rooms open onto narrow observation bays; cabinets of carefully indexed materials stand behind glass; and thick doors carry precise designations beside controls that Nix pauses to operate.

A Frame moves past carrying equipment stacked well above its head. Another stands motionless beside a sealed passage until a researcher approaches, whereupon it steps aside without a word. Somewhere farther in the building, a sequence of instruments produces a soft rising tone that stops as abruptly as it began.

NIX: “The suppression remains stable against the known profile. This is encouraging, but it is not evidence that no other profiles exist.”
:::

The Party is now in a **controlled clinical/research wing of Occulsion Containment**, not the inner Occlusion prison. Nix can explain public equipment and the observed medical procedure. A guarded service passage may lead deeper, but do not give away the cells, the central Scar or the Institute's hidden architecture as a casual walking tour.

## The Observation Ward

Veyra Kess, the Institute's Director, receives the Party in the observation wing. **Veyra is a kobold**, impeccably presented, and physically much smaller than most of the researchers nearby. No one seems to notice the difference. Nix supplies technical details; Veyra owns the direction of the research and speaks as someone accustomed to having resources placed at her disposal.

The ward is ordered and carefully controlled: a viewing area, a clearly defined lattice boundary, instruments aimed into a protected observation space, a staff station and a separate receiving cell holding a compatible receiving object. One display is calibrated to the **known Baby / Relationship** profile. In addition to the tuned lattice, Gressa has been kept **sedated to reduce the conditions that provoke another Incursion**. The next dose is due; her earlier dose is wearing off.

:::read-aloud
Nix leads you to a room overlooking a bright observation ward. Copper and dark-metal fittings line its walls, with delicate markings running across glass panels separating the staff stations from the patient area. Instruments hum with a steady, measured rhythm.

At the central station stands a small kobold in an immaculate coat, studying a set of readings with such complete attention that you almost miss the fact that every researcher nearby seems to be waiting on a single word. Despite her small stature, her presence is unmistakably the largest in the room.

DIRECTOR KESS: “You must be our visitors. Veyra Kess. Director.”

Veyra turns an instrument so that you can see its steady reading.

DIRECTOR KESS: “Captain Varruk's account was helpful. You've already seen what happens when this phenomenon isn't controlled. I understand the Occlusion event was quite the sight. Ms. Peakwalker's situation is not entirely unprecedented, but managing it does require a particular touch.”

Beyond the boundary, Gressa sits in a padded chair with a blanket over her knees. The elder goblin's head is bowed and her eyes are closed. A cup of water stands untouched beside her. Bright, cutting light reflects off sterile tables, shelves, cabinets, and other equipment in the room around her. An orderly busies themselves within the room.

DIRECTOR KESS: “The lattice is tuned to the manifestation you saw in the street. We've also been keeping Ms. Peakwalker sedated to prevent another episode. The Order has spent generations perfecting its response to these phenomena. Admirable work, of course. We've been rather more interested in making that response unnecessary.”

She returns her attention to the steady readings.

DIRECTOR KESS: “I do hope Serevan lives long enough to see us succeed.”
:::


**If Vara is present**, Veyra's interest sharpens. The **Order normally cooperates with EGRESS in recording baseline Engrams from Called Keepers before the Reading**. The EGRESS appointment at the House of Abiding was part of that established practice: the procedure is ordinarily performed **there**, under Uldren's supervision, rather than bringing a Called Keeper onto Institute grounds. Seeing Vara **here on campus** is therefore a rare research opportunity, and the Director immediately considers measurements and comparisons the ordinary House visit cannot support.

Optional dialogue:

:::read-aloud
DIRECTOR KESS: “Mistress Cairn. I understand our representative saw you at the House of Abiding. Excellent. Maintaining an archive of Keeper baselines is important work.”

Her eyes flick briefly toward the instruments.

DIRECTOR KESS: “A Called Keeper here, though—on campus—presents a unique opportunity. Serevan is rarely so accommodating. I wonder whether you would allow us to take a more substantial reading while you’re here.”

ULDREN: “Director, we had no such appointment.”

DIRECTOR KESS: “Indeed, but I wasn't asking you, Mister Harthwright, was I?”
:::

**Let Vara decide** whether to entertain a request, ask questions, decline or defer. Do not make an automatic extra recording, test or confinement in this encounter. Veyra's curiosity is genuine, but her ambition can make her underestimate the importance of Vara's answer.

**A more substantial Engram of Vara may matter later, depending on the Reading branch.** Her answer here remains her own; no recording occurs automatically.

:::read-aloud
The Director turns to a brass speaking tube. A crackle of static answers her.

DIRECTOR KESS: “Dr. Fil, please administer the next dose of sedative.”

She turns back to you.

DIRECTOR KESS: “As I was saying—”

DR. FIL: “Odd. According to the chart, it's already—”

The reply stops with a sharp, terrible crack.

Veyra whirls toward the observation glass.

An enormous silhouette of absolute black stands over Gressa's chair. Its upper hands hold a folding hospital bed upright like a shield. One of its lower hands withdraws a syringe from Gressa's arm; another carefully straightens her blanket. Gressa lies utterly still, breathing slowly, the second dose successfully administered.

In a third hand hangs Dr. Fil. His neck is broken. He is dead.

The thing turns its head toward the observation window. Beneath the exaggerated outline of a nurse's cap, a black finger rises to where its lips ought to be.

NURSE: “Shhh.”
:::


# Encounter

## Running the Observation

| Keep in view | What matters |
|---|---|
| **Living Source** | Gressa carries the entire **Class II Weight** after the toy's Rupture. The toy has been destroyed. Her safety and wishes remain relevant throughout. |
| **Known suppression and sedation** | The first dose begins wearing off, but the Nurse successfully administers a second. Gressa remains unconscious through the encounter. The lattice suppresses the known Giant Baby **Echo / Relationship** profile, not this newly manifested **Pattern**. |
| **The discrepancy and death** | Dr. Fil sees the dose marked as given before he can deliver it. The Nurse has taken over his task, administers the sedative, and kills him in the opening. **He is dead; do not replay the reveal.** |
| **The Nurse** | A twelve-foot, six-armed black caretaker silhouette: composed in manner but already lethally dangerous. It has killed Dr. Fil for interfering with its care. Four **lower hands** can hold separate patients. |
| **The Bed** | A separately targetable satellite with its **own HP, one Large-or-smaller patient slot and its own reaction**. It is carried upright as a shield, even when occupied. |
| **Two reactions** | Nurse and Bed each track their own reaction. The Nurse protects Gressa; the Bed can intercept one strike on the Nurse. An occupied Bed makes attacks against it dangerous for its patient. |
| **Classification** | EGRESS can measure the new **Echo / Pattern** profile and prepare a compatible receiver without reconstructing the person whose work it represents. |
| **Restoration** | The truth is a grown child who cared for Gressa—not a professional nurse. Restoration ends coercive care; it does **not** require the Nurse to gain human anatomy. |
| **Controlled routing** | A compatible **Class II** receiver can free Gressa while leaving Weight unresolved. **She cannot consent while unconscious.** Wait for her to recover, or record any transfer undertaken without her consent as such. |

### Encounter Setup

**The situation as initiative becomes possible:** The second dose has been administered by the Nurse, Gressa is unconscious inside the tuned boundary, and **Dr. Fil is dead** on the ward floor (or held by the Nurse, as described). The new Pattern has not been classified, and the receiving object is not ready for it. Place the Nurse, Bed, surviving staff, Veyra, Nix, and any visiting PCs according to the map. The Party may act immediately; the Nurse need not charge them unless they interfere with its idea of care. The death has already happened in the opening and does not repeat.

The encounter is a conflict between distinct purposes:

- **Gressa** remains unconscious throughout the encounter. Her second dose has taken effect; she cannot answer questions, leave on her own, or consent to a procedure.
- **Veyra** wants an opportunity to classify the unexpected manifestation and engineer a repeatable transfer. Other people's objections can sound to Veyra like delays to a potentially life-saving discovery.
- **Nix** wants precise data, a safe boundary and valid procedures. Nix will reject unsupported classifications, even while accepting containment as a legitimate necessity.
- **Dr. Fil is dead.** Surviving orderlies and staff react to that loss, protect Gressa and equipment, and may flee or follow emergency procedures according to the actual danger. Do not force a second scripted casualty.
- **The Nurse** carries out a distorted caretaking routine with terrifying indifference to human life. It has already killed the orderly who was about to take over the dose, then continues arranging Gressa's blanket as if nothing exceptional happened. It may hold, sedate, repel, or kill people it construes as interference, without hunting everyone indiscriminately.
- **The Bed** defends the Nurse and holds **one** patient. It has its own tactical presence, but is not a second Echo or Source.
- **Vara and Uldren**, if present, respond to immediate danger. Uldren keeps Vara safe; neither supplies the solution merely by attending.

#### After the Nurse Appears

The medication discrepancy, successful second dose, Dr. Fil's death, and the Nurse's reveal **have already happened in the observation-ward read-aloud**. Do not repeat them. Give the Party the immediate choice to intervene, retreat, question Veyra, or study the creature. The opened bottle Dr. Fil carried is still unused; the syringe that dosed Gressa belongs to the manifestation. Gressa remains unconscious, breathing steadily behind the tuned lattice.

The Nurse does not follow her killing with a triumphant attack. She treats it as the removal of an obstruction to proper care and returns to her routine: checking Gressa's breathing, straightening the blanket, consulting the chart. If a PC or staff member tries to remove Gressa or interrupt the routine, show the Nurse's blocking hand or protective movement, then adjudicate its response through the creature's actual abilities. Its apparent calm is **not harmlessness**. The Party has just witnessed what it can do.

**Veyra** loses her composure for a genuine instant at the death, then begins directing staff to isolate the ward and measure the unfamiliar signature. **Nix** focuses on keeping everyone outside the immediate danger and establishing what their instruments actually prove. Neither reduces Dr. Fil's death to a joke or an opportunity for an easy combat trigger. His loss remains a consequence of the Institute's inability to anticipate an unclassified reconstruction.

#### Stakes in the Ward

Keep the room physically intelligible. The tuned lattice boundary is protecting the ward against the known reconstruction, not keeping every new effect from appearing. Staff need exits; Gressa needs a safe path; charts and apparatus need time to be secured. The Nurse's four hand slots, the Bed's one patient and their separate reactions make the core tactical choices visible. Show how intervention changes the situation rather than adding unrelated hazards or a compulsory second puzzle.

### Creatures

::embed{#creature.evin-caretaker}

::embed{#creature.caretaker-bed}

### Sources

The original :ref[Cloth Toy]{#source.evin-cloth-toy} profile establishes the transferred Weight's history and Class. **The toy Ruptured; Gressa is the current living Source.** Do not place an intact cloth toy on this encounter map or imply the Bed is another Source.

::embed{#source.evin-cloth-toy}

### Rules

::embed{#rule.containment section="Tuned Suppression"}

::embed{#rule.containment section="Controlled Routing"}

#### Tactics

**The Nurse:** It moves with the composure of someone following a routine of medication, household provision, and appointments, even after killing Dr. Fil. Its care is already coercive and lethal; interference gives it new targets, not a new moral character. It uses its lower hands to maintain up to **four** distinct hand-held patients, prepares sedatives for resisting patients, and uses **Visiting Hours Are Over!** to push nonpatients away. A successful ordinary Escape breaks that particular hold even while other held patients remain grabbed. The creature's printed actions own the free-maintenance behavior; do not invent extra hands or patients.

**The Bed:** The Nurse bears it upright as a shield even while a patient is strapped into it. The Bed can hold **one Large or smaller patient**, can be targeted and Dispersed separately, and has its **own reaction** to intercept one hit against the Nurse. This is independent of the Nurse's Protective Intercession reaction when Gressa is endangered. Reset each reaction on its owner's turn under the relevant creature profile.

**Damage to an occupied Bed:** Telegraph the occupant and risk before the Party commits to an attack. Damage applied **directly to the Bed** or damage the Bed intercepts invokes the patient's Reflex save: critical success **none**, success **one-quarter**, failure **one-half**, critical failure **full** of the damage actually dealt to the Bed. The patient can attempt ordinary Escape instead. Never spring the damage risk on someone who was not told the Bed contains a person.

**Dispersal:** If the Bed is Dispersed it releases its occupant and the Nurse loses that shield and interception until it can reconstruct. If the Nurse Disperses the Bed Disperses with it. **They are one Echo / Pattern Incursion, and the Bed does not receive its own independent Stabilization Window or Source.** Consult the creature entries and governing Dispersal/containment rules for the actual reconstruction state.

#### What the Party Can Do

- **Protect Gressa and staff.** Arrange safe movement and access, interrupt coercion without endangering the patient, or call for the orderly to clear the work area.
- **Free patients.** Escape the Nurse's individual hand Grapples, free a restrained patient from the Bed, or target the Bed while accepting its plainly stated risks.
- **Control the routine.** Use the Nurse's known appointments, medications and chores to influence what it treats as a task or interruption; its care reflects real responsibilities, not an actual nurse's biography.
- **Use the lattice intelligently.** Observe the known Baby suppression, identify the new Pattern's mismatch and determine what is required to classify a safe receiving profile.
- **Obtain corroborating records.** Work with Perrik and the Claims Registry after the immediate danger is controlled; infer who supplied Gressa's recurring care.
- **Press for truth rather than a label.** Recognize the grown child's Pattern and the missing Relationship, rather than accepting a classification that leaves coercive care intact.
- **Make consent a real choice.** Gressa cannot answer while sedated. The Party can require EGRESS to wait until she recovers and can decide, or confront an Institute willing to transfer Weight without asking. Neither route makes silence into permission.

### Classification, Evidence and Restoration

**Pattern, not resemblance.** The twelve-foot Nurse is an absurdly literal conclusion about the Pattern **someone cared for Gressa**. Its exaggerated cap, apron, instruments, medicines and upright Bed are not evidence that Evin was a professional nurse. The real facts are medication, household supplies, rent, appointments and the continuous work of looking after someone vulnerable.

**First secure the ward.** As the prior sedation begins to wear off, the chart reveals that the next dose was recorded before Dr. Fil could give it. The Nurse administers that dose and kills him; Gressa remains unconscious. The discrepancy is evidence of another Pattern already acting inside a supposedly controlled space. The tuned lattice is still working against the known Baby signature. EGRESS can use its instrumentation to classify the new **Echo / Pattern** profile, creating the possibility of tuned suppression and a compatible receiving object. That classification is not the same as understanding the life behind it. If the Party disperses or otherwise controls the Nurse, give it breathing room to examine the evidence; do not make an instant knowledge check stand in for documentary investigation.

#### Getting the Records Without Abandoning a Fight

The broader Pattern comes from the **Claims Registry**, not an unexplained knowledge roll. If the Party arranged evidence before visiting, Perrik's copies can arrive with the group. Otherwise Veyra can dispatch a real messenger once the ward is secure enough to spare a staff member. Do not produce a researched dossier in the space of one six-second combat round.

The records show **four recurring obligations**: medication purchases, household provision, rent and appointments. They cease together at a Reading. The discontinuity supports the idea of a missing contributor without providing a Name. Perrik, if present, may summarize: **PERRIK: “Different bills. The same hole.”** Gressa's earlier testimony about her baby, along with the facts the Party has observed, can corroborate the interpretation even while she is unconscious.

**Truth condition:** The missing responsibilities belonged to **Gressa's grown child caring for his mother**, not an anonymous nurse performing procedures. The Party need not recite a prescribed sentence or recover the vanished Name. The Nurse's appearance need not change into a human likeness: **when Pattern is truthfully Restored, the same great hands stop imposing care**. This is a change in meaning and behavior, not a second creature encounter.

Classification and Restoration must remain distinguishable. A sufficiently classified profile may let EGRESS route the burden away while leaving the Nurse unresolved. Restoring the truthful Pattern may stabilize it, but does not by itself supply an Anchor or settle the Weight into Rest.

### Controlled Routing and Consent

Once Class, Pattern topology, a compatible **Class II** receiving object and safe working conditions are established, routing can be completed as a supervised procedure **outside initiative**. Do not add an unannounced minigame or failure sequence. The receiver begins **unready**, and the GM marks it ready only when the actual requirements have been met. If the Party insists on attempting transfer during active interference, it must first secure Gressa and the apparatus.

Once the receiving object is actually ready, Veyra turns toward the apparatus. **Gressa is still unconscious.** Use:

:::read-aloud
DIRECTOR KESS: “The receiver is ready. Keep recording through the transfer.”

She turns toward Gressa, still asleep beneath her blanket, then looks back to the readings.

DIRECTOR KESS: “Her condition is stable. We can proceed.”
:::

**Veyra has not obtained consent.** The apparatus is capable of routing without it; that does not settle whether the Institute should proceed. Give the Party the chance to demand that Veyra wait until Gressa is awake and able to understand and choose. Veyra may argue that prompt removal is medically prudent, but should acknowledge that Gressa cannot presently agree. If the Party permits or helps a transfer while she is unconscious, record it as **a transfer without her consent**, not an implied yes. If everyone waits, preserve a safely suppressed or otherwise contained state until she can wake and decide; do not force her to regain consciousness during this encounter solely to satisfy the route's conclusion.

Gressa's desire to go home and her likely interest in relief are known from earlier scenes, but do **not** substitute those desires for consent to this particular procedure. Her eventual reaction belongs to a later scene in which she is conscious.

Nix can distinguish measured suppression from genuine understanding and will object to an unsupported identity claim, even if it would let EGRESS proclaim success. Nix's methodological honesty does not automatically make them the advocate for consent; someone must still ask the patient.

## After the Incursion

If a transfer proceeds, it frees Gressa from the Class II Weight **without necessarily resolving it**. The receiving object becomes the Weight's new Source, and EGRESS later moves it to a small windowed compartment in Cell 11 of Occlusion Containment, as in :ref[The Breach]{#encounter.the-breach}. EGRESS chooses the object; record what it is. if the Party insists on waiting for her consent, keep the secured patient and ready apparatus as a pending decision. If the Party establishes only classification, a Nurse still enforcing its routine may continue within functioning containment. If it truthfully Restores Pattern, the burden may instead remain **Stabilized, Unanchored**. Neither result is automatically Anchoring or Rest.

### A Glimpse Beyond the Ward

If the route proceeds into secured containment, let the Party glimpse **a small number of contained Veiled** behind working boundaries—someone repeating an ordinary task, a watcher keeping vigil, a motionless figure whose attention remains fixed on a doorway. Among the optional glimpses are **two black silhouettes disputing where a guard ought to stand**, held inside a single registered cell. They are the original Veiled whose recorded experiences inform the two northern gate Proxies; if the Party notices a familiar turn of phrase, do not automatically explain the connection. Their containment is real. Their lives are not thereby resolved. These may later become recognizable residents of :ref[The Breach]{#encounter.the-breach}; do not introduce the hidden central Scar, the Mother and fry, the full twelve-cell layout, or the Dragon now. A first visit should seed recognition, not pre-solve the Act III crisis.

EGRESS may eventually demonstrate genuine success: Gressa can return to ordinary life if the burden is removed safely, although she is **not awakened or discharged in this encounter**. If routing is deferred, the Institute has not yet taken custody of her Weight. The Party must still decide whether it has seen **a solution** or **an effective form of indefinite custody**.

**Record:** Gressa's unconscious condition; whether routing was deferred or performed without her consent; the receiver and its custodian if used; whether Pattern was classified or truthfully Restored; **Dr. Fil's death** and any further casualties; what the Party saw in secured areas; and its relationship with EGRESS. Gressa eventually leaving without Weight does not establish that Weight has reached Rest.

### GM Notes

#### Systems Established

**Tuned signature-specific suppression; living Source; alternate reconstruction profiles; Pattern; Echo with independent non-Source satellite; multiple Grapples and free maintenance; independent reactions and conditional patient damage; Claims Registry evidence; classification versus Restoration; consent; Class/Capacity-compatible routing; Containment versus Anchoring.**

#### Tuning and Playtest Watch

The linked Nurse and Bed values, sedative, repulsion, interception and patient-damage fractions are intentionally aggressive. Playtest them **together**; the Nurse's former solo XP is not a safe estimate for the pair. Keep routing as a supervised procedure rather than inventing an initiative-based transfer challenge.

## If the Party Does Not Intervene

EGRESS prioritizes Gressa's safety and classifies the new profile. It can contain what it can classify without uncovering the life behind it. If the necessary receiver and resources actually become available **and routing is performed**, carry an **unresolved Nurse and Bed** forward to *The Breach*; do not simply assume successful routing or that Gressa dies because the Party chose another lead. No offscreen Restoration is automatically awarded.

:::design
The EGRESS campus is entered from bridge B6: academic halls and labs to the left, the five-sided public flagship (#10) immediately to the right, and secured Engram/Occlusion sites (#11–12) north beyond the old inner wall. The Institute uses teal and white, brass and bronze, and a separate six-sided emblem. A relentlessly promotional reception Frame gives public answers and directions to Occ-Con but does not know the details of Serevan’s referral. The northern complex retains two arguing gate Frames and Nix’s intervention. At the northern gate, two Frames express `-OCC` Engrams recorded from Cell 03's paired Veiled Guards; these are **Proxies**, not the original Veiled, and no separate new Source is asserted. Their human-seeming appetites and bickering seed the Breach connection without explaining it. Nix resolves the authorization impasse. The later Containment tour may allow recognition of Cell 03; the restricted Engram Vault and core Occlusion architecture remain unexposed.

Gressa is kept sedated alongside tuned suppression; her first dose begins wearing off, but the Nurse administers the scheduled second dose during its manifestation and Gressa remains unconscious throughout. **Dr. Fil is immediately killed in the only opening reveal; there is no later medication-discrepancy rerun.** The Nurse then resumes caretaking with dreadful composure. Routing consent cannot be obtained from Gressa during the encounter: it must wait until she wakes, or be explicitly recorded as an imposed procedure. The Order routinely cooperates with EGRESS to record pre-Reading Keeper baselines at the House of Abiding, making Vara’s physical presence on campus an unusual opportunity rather than standing permission. The Nurse/Bed pairing, four-hand and one-Bed patient limits, separate reactions, friendly-fire risk, classification/Restoration distinction, Claims Registry evidence, controlled routing and conditional unattended result remain intact. The default scene begins with a medical demonstration followed by a lethal revelation; the Party is free to react after Dr. Fil's death rather than facing a compulsory combat round.
:::

## Production Layout

Map specification: :ref[EGRESS Observation Ward]{#map.egress-observation-ward}. These are the encounter's default keyed positions; actual play takes precedence.

Use a **70 × 60 foot** ward. Mark Gressa's observation area at one end, the staff exit at the other, a side observation bay, the tuned lattice boundary and a receiving cell beyond an internal partition. Leave a broad working aisle with room for the Nurse's base and independently represented Bed. Place the sedation instruments, chart and **Dr. Fil's unopened next-dose bottle** where they can be seen; show his body and the Nurse's syringe at the opening, rather than staging a second medication reveal.

The existing lattice is labelled with the **known Baby profile**; it does not suppress the new Pattern by proximity. The receiving object begins **unready for the new profile**. The GM marks it ready only after classification and the routing requirements are met. The map does not create an extra suppression radius or an instant-transfer button. Secure doors and staff passages need physical positions; a successful PC action to reach a control or exit should be adjudicated from the actual map.
