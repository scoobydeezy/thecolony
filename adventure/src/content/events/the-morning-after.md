---
# yaml-language-server: $schema=../../../schemas/event.schema.json
id: event.the-morning-after
slug: the-morning-after
name: The Morning After
summary: The Reading's result reshapes the Colony before its deeper cost is clear.
function: Show Branch Consequence
synopsis: >-
  The Reading decision immediately reorganizes the Colony even before anyone understands its supernatural consequences. If Vara survives, political legitimacy collapses around a living Keeper every faction wants to influence. If the Reading completes, the system appears vindicated while Darkwing and the records remain shaped around a person no one remembers.
part: part.act-2
chapter: opening
order: 1
variesBy:
  - branch.the-reading
variants:
  - key: succeeds
    when:
      - path.the-reading-succeeds
    summary: Vara is gone. The Party is subtly shaped around someone no one remembers.
    synopsis: >-
      The Reading was completed, the eclipse passed, and Vara was forgotten by the Colony and by the Party. The Order appears vindicated because the inherited system worked exactly as promised. The Party nevertheless finds themselves impacted by an absence: possessions, habits, emotional reactions, records, and unexplained obligations point toward someone who no longer exists in conscious memory. The Aspis Administrator experiences his first post-Reading accounting discontinuity in real time and realizes that the impossible records from his interrupted investigation were not clerical errors.
    leadsTo:
      - to: event.the-manor
        thread: thread.pepe-sylvya
    links:
      - npc.serevan-ilvar
      - npc.julian-arrett
      - npc.uldren-harthwright
  - key: stopped
    when:
      - path.the-reading-is-stopped
    summary: Vara lives. Nothing supernatural happens. Politically, everything changes.
    synopsis: >-
      The Party interrupted the Reading, the eclipse recoiled, and Vara survived. No immediate supernatural disaster follows, making the Order look catastrophically wrong and Dawn look vindicated. Every faction now has a reason to influence, study, protect, recruit, or control the surviving Keeper. Uldren refuses to return Vara to the House of Abiding, where the Order can immediately reclaim her and Dawn can turn her into a public symbol. The Witnesses know of an apparently ownerless Manor that may provide temporary refuge.
    leadsTo:
      - to: event.the-manor
        thread: thread.the-manor
    links:
      - npc.vara-cairn
      - npc.uldren-harthwright
      - npc.serevan-ilvar
      - npc.julian-arrett
status: draft
readiness:
  status: compiled
provenance:
  - doc: Campaign Outline
    heading: Session 5 — Dawn / The Morning After
---
:::gm-note
**At the table:** *The Morning After* begins **in the Ritual Chamber, at the exact moment Act I ended**. Do not cut ahead to the following morning. Let the result of the Reading change the room first, then follow its consequences into the streets and the Town Square. The stopped Reading produces political upheaval around a living Vara; the successful Reading produces sincere celebration around someone nobody remembers. **Neither ordinary citizens nor Dawn understand that completed Keepers are forgotten.** The successful path reveals that truth to the players alone.

**The successful Reading is the players' first explicit confirmation that Keepers are forgotten.** Reveal this plainly **to the players**, not to their characters. Their characters remember that the Reading worked, feel its genuine relief, and see no reason to mourn.

**Entering question:** *What has the Reading changed—and who now claims the right to say what it means?*

**The fixed public rupture:** the Bell of the Sun is destroyed by a Shattered operation in **both branches**. 

**Narrative destination:** :ref[The Manor]{#event.the-manor}.
:::

## Before Play

Carry the actual final state of :ref[The Reading]{#encounter.the-reading} directly into the opening. The eclipse's outcome does not automatically end an ongoing fight, release prisoners, heal anyone, or settle Vara's wishes.

- **The Reading:** Did it stop or complete? If stopped, did Vara freely choose to stop, or did the party prevent her from continuing against her wishes?
- **The chamber:** Which NPCs are alive, present, injured, detained, or still fighting? Adapt or omit the scripted dialogue accordingly. Serevan's reaction, Kelda's duties, and Uldren's protection are not reasons to override actual play.
- **The public:** Prepare several incompatible reactions. On the stopped path, nobody suddenly learns the Keeper is forgotten after a successful Reading. The public knows only that the Reading was not completed, the Keeper remains, and the sun returned.
- **The Bell:** Prepare a catastrophic tower collapse in either branch. The Shattered publicly claim responsibility immediately before a *Disintegrate* spell removes a critical structural support. The Bell is doomed, but the bell-ringer and other civilians may still be saved through play.
- **Faction introduction:** Treat *Silence the Bell* as the **one authored, guaranteed faction operation** introducing Act II. The Shattered openly announce their responsibility; the precise spellcaster, organizers, and operational details need not be known. Explain the wider faction-goal system above the table after the crisis without pretending this first outcome was rolled.
- **The Manor lead:** On the stopped path, Uldren knows the way to an apparently abandoned Manor and proposes leaving the square with Vara while attention is on the Bell. On the successful path, Perrik brings **one connected breakthrough**: Pépé Sylvya was a forgotten Lord-Mayor, and the Manor was his residence. The records identify the address even though no one can account for its current occupant or upkeep. Either way, the party can reach the building without another investigative gate.
- **Table materials:** The Town Square catastrophe can run as a short rescue scene without a new tactical map, but have a simple sketch or debris tokens available if player tactics need them. Have the **full physical Colony map ready for The Manor**, but do not reveal it in this event.
- **Successful Reading:** Prepare to tell the players the truth explicitly and ask **every player** to author one specific unconscious trace of Vara. The suggested Will save changes *when the trace becomes visible*, not whether it exists or what the character consciously remembers.

The Town Square is a public consequence, not an uninterruptible cutscene. If the party remains in the chamber, pursues someone, or chooses an immediate obligation, let the public events proceed and make their results discoverable afterward.

## From the Ritual Chamber

Play the first silence after the Reading before moving the scene. In both branches, the light returns. What that return *means* is utterly different.

### If the Reading Was Stopped

::::branch{when=path.the-reading-is-stopped}
The Reading stops. Vara remains. The light returns without the completion Serevan believes necessary. The Colony has not been visibly destroyed, but neither has its burden been carried away. Do not imply the Order was secretly wrong about the danger.

If Serevan is present and capable, let his control fail for one human moment. He has spent generations treating the Reading's completion as the only acceptable answer. The light returning anyway is not reassurance to him. It is evidence that he no longer understands the shape of the emergency.

:::read-aloud
Light gathers in the apertures high above the dais. Narrow shafts of light illuminate the Order's sigil. The shadow withdraws from the dome, and the last of the darkness slips away.

For a moment, nobody moves.

SEREVAN: “The light... has returned?”

He looks up, blinking against the rays of sunlight. His eyes return to the Book. Then to Vara. Then back to the Book, as though he has misread something written there.

SEREVAN: “But... the Reading wasn't completed.”

His knees give way. He collapses to the cold stone, staring at the light.

Across the chamber, an Order guard lowers their weapon by an inch. Another looks to Captain Varruk for an order.

The captain stands stock-still, eyes wide, looking from Serevan to Vara to the outsiders. For the first time, you see fear in her eyes.

Suddenly, Serevan jumps to his feet, and without a word, sprints to the cathedral's exit, practically flying up the spiral staircase. Several guards start after him. Captain Varruk catches one by the arm.

KELDA: “Nae. Stay here. We've wounded tae tend.”

She looks from the open Book to Vara and then to you.

KELDA: “Ah cannae tell ye whit comes next. But the wee lass is still here, an' somebody needs tae make sure she stays safe.”

Uldren kneels beside Vara, brushes a little dust from her sleeve, and takes a moment to inspect her face and check that she is unhurt.

Only then does he turn to you.

ULDREN: “Well. This has all been rather unexpected.”
:::

Let the Party react. Uldren remains with Vara. His duty has just lost its appointed ending, but the girl he has cared for is still here.

**Preserve Vara's agency.** If she chose to stop, she can still fear what she has done. If the party forced her to stop, she may be angry, frightened, relieved, or unwilling to discuss any of it. Uldren protects her without assuming the Party earned her gratitude.
::::

### If the Reading Succeeded

::::branch{when=path.the-reading-succeeds}
The final name has been written. The Reading has genuinely worked. The eclipse passes, and the accumulated pressure settles. **Vara is Forgotten.**

**First, narrate only what the characters experience.** Do not signal that they should be horrified, give them a conscious blank to interrogate, or describe the celebration as subtly wrong. They remember the office of Keeper, the ceremony, and its successful completion. They do not remember Vara Cairn.

:::read-aloud
The light returns.

Not slowly, like the first rays of dawn, but with a sudden brightness that floods the dome and spills across the chamber floor. It catches on the edges of armor, on the dust hanging in the air, on the open pages of the Book.

And with it comes relief.

A great weight you never knew you carried is simply ... gone. Your thoughts are clearer. Your breath comes easier. The world feels wider, kinder, full of possibilities that were difficult to imagine only a moment ago. It doesn't matter what happened yesterday, because you know that today, anything is possible.

This is what the Reading was for. You understand that now.

SEREVAN: “The light remains.”

A guard begins to clap. Another joins them. Someone laughs and starts to weep at the same time. Captain Varruk clasps a soldier's shoulder. The sound swells through the chamber until even the wounded are smiling.

Uldren does not join the cheers. He quietly straightens the clothing at his cuffs, looks once toward the dais, and begins making his way to the exit. His work here is finished.

His Prominence turns toward you.

SEREVAN: “Despite our ... differences, I am grateful you were here to witness our beloved rite. The Keeper has taken their place among all who came before in the sacred work of safeguarding the Colony.”

He looks back toward the Book, and his expression softens.

SEREVAN: “Their duty is fulfilled. Ours is to live well in the world they have illuminated.”

His words are reassuring. The Colony is safe. Whatever disagreements brought you into this chamber, you were present for something important. Something good.
:::

:::gm-note
**Stop here. Address the players directly, outside character knowledge.** Do not bury this revelation in a clue or require a check.

> **Varenya Cairn is gone.**
>
> You remember her. You remember meeting her, the things she said, the things you did together, and the choices you made about her future. You watched her write her name.
>
> **Your characters remember none of it.**
>
> They know a Keeper completed the Reading. They know the Colony is safe. They feel the same extraordinary relief as everyone around them. They do not remember that Vara Cairn ever existed.
>
> **This is what happens to the Keepers.**

Let the silence stand. Allow the players to react *as players*. Do not turn those reactions into thoughts the characters are having.
:::

#### What Remains of Vara

**Will save:** Have each PC attempt a difficult Will save against the completed transfer. For the [Selected PC], the DC is easy. **Every player authors a trace regardless of the result.** On a success, that trace may surface immediately; on a failure, it remains latent until a later natural moment.

Ask each player for one specific, persistent, unconscious trace of Vara: a gesture, a phrase, a small habit, a reflex, a way of holding a map, an expectation that somebody ought to be nearby, or an attachment to an object that survives without explanation. The trace must fit the actual relationship formed during Act I.

**Everyone still feels relief and everyone still forgets.** 

Have each player record the exact detail. Invite them to bring it into play without requiring its immediate performance. This is a durable contribution to the successful-Reading path, not a one-scene reaction roll.

Then resume the characters' experience:

:::read-aloud
Serevan raises his hands, waiting for the applause to settle.

SEREVAN: “There will be time enough for disagreements tomorrow. Today, the light has returned. Let the celebrations begin!”

The chamber erupts once more. Beyond the stairwell, you can already hear bells beginning to answer one another across the Colony.
:::
::::

## The Town Square

The Town Square has been prepared **by the Order, for the Order**. Its platform, decorations, bell service, guards, and processional space were assembled for the traditional celebration of a successful Reading. The square is already packed when the consequences of the Ritual Chamber reach it.

In either branch, the **Bell of the Sun will be destroyed**. The Shattered have made their move during the Reading.

### If the Reading Was Stopped

::::branch{when=path.the-reading-is-stopped}
The public **does not know what completing the Reading would have done to Vara**. They are not learning that generations of Keepers have been forgotten. Most do not even know how the ritual ends for its bearer. The immediate facts are simpler and more frightening: **the Reading was interrupted, the Keeper has returned, and the light came back anyway**.

Nobody knows whether the Colony is safe. The Order's ceremony is in ruins, its leader has fled or lost authority, and the institution that has always interpreted the eclipse cannot provide a coherent explanation.

Loyalists fear catastrophe. Others wonder whether the Order ever understood the rite as completely as it claimed. The Dawn Assembly moves faster than either camp.

:::read-aloud
By the time you reach the street, the news has already outrun you.

“The Keeper's returned!” someone shouts.

“What? After the Reading?” calls a voice from a window.

“No! They stopped it!”

The words ripple through the crowd, changing as they go. A woman clutches a small child against her side while arguing with an Order guard. Two merchants have abandoned their stalls to stare toward the Monument. A man standing on a cart declares that the city has been doomed, while another insists that the sunshine is proof there was never any danger at all.

You can hear the Bell of the Sun from the Town Square above the shouting. It was meant to announce the successful Reading, the return of the sun, and a joyous celebration.

It's ringing anyway.

All around you, people race towards the sound.
:::

#### Julian Takes the Stage

This is the day Julian Arrett has worked toward for years. The platform has been draped in the Order's colors, with its ceremonial lectern and the Bell towering over it. Now Dawn volunteers are scrambling to cover those banners with their own, moving aside the Order's attendants, and ushering speakers into positions that were prepared for the Order.

Julian has not constructed a rival celebration. **He has taken control of the Order's.**

:::read-aloud
The Town Square is packed shoulder to shoulder. The Order's great standards still hang over the platform, but bright Dawn banners have been thrown across them. A pair of Dawn adherents is moving the ceremonial lectern aside as an indignant Order official argues with them. Nobody seems to be listening.

Julian Arrett steps into the center of the stage.

He raises one hand, and the shouts nearest him fade to a murmur. For a moment his familiar smile returns; you can almost see him measuring the crowd and discovering that, for once, he has all of it.

JULIAN: “My friends. We have been told that the Reading must be completed for the light to return. That without it, the Colony could not endure.”

He gestures toward the sky.

JULIAN: “Look above you. The light has returned. And our Keeper is still among us!”

He points directly to where you're standing. All eyes fix on Vara. Uldren tenses, tightening his grip on her arm.

The square erupts: some cheering, others shouting questions. Julian waits only long enough to claim the noise as approval.

JULIAN: "Today, the lies the Order tells to keep its desperate hold on power have been revealed for what they are!"

Julian's voice is loud and clear over the uproars and shouting.

JULIAN: “Today, the Order has lost its monopoly on our tomorrow. Today, the people of the Colony will have a say in what happens next! Today, we look to a new Dawn!”

He extends his hand to Vara.
:::

**Stop. Let the Party and Vara choose what happens.** If Vara willingly steps forward, she speaks for herself. Julian wants her on stage with him to further invalidate the Order's authority.

If he is challenged, let his polished charm falter under impatience:

**Julian:** “This is larger than what any one of us wants right now.”

That line reveals his blind spot. He wants the Keeper's freedom, but he wants her to use it in service of the future he intends to lead.
::::

### If the Reading Succeeded

::::branch{when=path.the-reading-succeeds}
The Town Square has been prepared for the beginning of a grand celebration. The Bell of the Sun rings to announce it.

The characters are genuinely relieved. **Do not make the festival feel secretly wrong to them.** Only the players know whose absence the celebrations are built around.

:::read-aloud
The Town Square has become a festival.

The Order's banners stretch between the rooftops. Long tables have been set beneath the Bell of the Sun, laden with bread, fruit, hot pastries, and piles of roasted meat. A child with ribbons tied around both wrists runs past a guard carrying a tray of cups. The guard laughs, lifts the tray above the child's head, and keeps walking.

The Bell rings clear and steady over the square, celebrating the return of the light and announcing the beginning of the Colony's greatest celebration.

Everywhere, people wear the unmistakable expression of those who have lived with fear and have finally been told they can put it down. Families embrace. Neighbors share food. Songs of revelry and abandon are sung.

The Reading is complete. The Colony is safe.

Today is a good day.
:::

If Serevan survives and remains able to lead the observance, he addresses the crowd from the stage. He sincerely believes the Reading has saved thousands of lives. He conceals the cost because he believes that concealment protects the institution that performs the work.

:::read-aloud
The crowd gradually quiets as His Prominence approaches the lectern. He does not need to ask for silence. People set down their cups, turn toward the platform, and lift children high enough to see.

SEREVAN: “When the shadow falls over us, we hold fast. Today, we gather to celebrate and remember what our fathers and their fathers knew before them: that the light can never truly be taken away from us. The shadow is but a transient thing, a falsity. The light can only ever be hidden from us, and even when it is so, it shines still behind the veil.”

He gestures toward the crowded tables.

SEREVAN: “Our streets again are safe. Our homes again are warm. We have been gifted another tomorrow. Let us spend it well! Share your tables. Open your doors. Send belongings in passage on to whom they may best serve. And remember the Keepers who have given us this gift.”

He places a hand over his heart.

SEREVAN: “Until the Veil is lifted!”

From all around the square comes the familiar answer:

“The light remains.”
:::

If Serevan is unavailable, an appropriate Order official can conduct the holiday without inheriting his knowledge or voice.
::::

## The Fall of the Bell

The Shattered have arranged a public strike on the Bell's tower. **Their declaration is deliberate:** they want the Colony to know that the Reckoning has begun, regardless of whether the Reading succeeded. The strike is not a supernatural consequence of Vara's choice.

The decisive blow is a casting of ***Disintegrate*** against a critical load-bearing section of the tower. The unsupported masonry and enormous Bell bring the rest down under their own weight.

:::read-aloud
The Bell of the Sun rings loud and clear.

Once. Twice.

Then its next note comes out wrong: a short, broken clang that seems to catch in the air.

The square falls silent. Then a voice shouts, louder than it should be:

SHATTERED INSTIGATOR: **“THE RECKONING IS COMING!”**

As you turn toward the voice, a dark bolt strikes the tower. For one impossible instant, an entire section of its stone support simply ceases to exist. There is no explosion there, no scattering of broken rock—just an empty space where the tower was whole a moment before.

Above it, the great metal body of the Bell lurches sideways. Its fittings strain. You hear something snap like an enormous bone.

The bell-ringer careens off the edge of the tower as the Bell comes crashing down, smashing through the masonry beneath it.

A huge section of the tower tears free and drops into the crowd below. People scream and run. Timber strikes the platform; an awning collapses; someone vanishes beneath a fallen beam. A wall of dust rushes outward across the square as the entire tower collapses.

For an instant, all you can hear is breaking stone and screaming.

Then the Bell of the Sun is silent.
:::

**The Bell of the Sun is Destroyed.** Several people have already been killed, and others are trapped or injured. If a player interrupts the narration with a credible immediate intervention, resolve it. The structural catastrophe occurs, but the extent of the human loss is responsive to play.

### Possible Rescues

Ask the party what it does **now**. Use the group's abilities and position to resolve the actual emergency. Select two or three visible opportunities.

- **The bell-ringer:** Falling from the tower. A fast spell, leap, catch, or other credible response may save them before impact. If nobody can reach them, they fall to their likely death.
- **The buried:** A fallen beam or broken masonry has pinned several people. Someone is still calling for help beneath it. Strength, leverage, healing, and coordinated labor can matter.
- **The stampede:** Citizens flee toward a narrowing street, trampling those who fall. Crowd direction, barriers, loud commands, or magic can prevent additional casualties.
- **The platform:** If Vara or a named NPC is near the stage, falling debris or the surge threatens them. Their position and choices should follow the actual scene, not an automatic rescue or capture.

Let normal Pathfinder abilities work. The players can save people, spend resources, improvise rescues, investigate visible damage, or make choices the GM never prepared.

### Above the Table — Introduce the Faction Goals

Once the party has had a meaningful opportunity to respond, explain the moving faction system. **The Shattered's public claim is already known in the fiction**; keep the operation's individual agents and planning details private unless discovered through play.

A possible out-of-character explanation:

> “The Colony doesn't wait for you to decide what to do next. Its factions have people, resources, and goals of their own. Some things will happen where you aren't looking; other operations you can uncover, redirect, or stop. The destruction of the Bell is our first example, an intentionally fixed opening event. Future faction goals move through the Colony Turn system and your decisions at the table. Their outcomes are not predetermined.”

Show **Bell of the Sun — Destroyed** in the campaign application if appropriate. The Shattered have openly claimed responsibility, but do not automatically identify the caster or reveal champion Vorik Ash and any undiscovered operational details.

:::gm-note
**GM/app reconciliation:** *Silence the Bell* currently belongs to the Shattered, has Vorik Ash as champion, targets the Bell's **Destroyed** status, and is configured with Earliest Act III. Move its applicability to Act II and resolve this event as an **authored direct-play operation**, rather than rolling or pretending a random faction check guaranteed success. Record the Bell's destruction as an Event caused by the Shattered operation and set the goal to Accomplished under the normal “completion by any source” rule. Do not add a second Colony Turn in the middle of this scene. This is the **single exception** being used to teach the otherwise emergent goal system.
:::

## The Way to the Manor

The Shattered have publicly taken responsibility for the Bell's destruction. The caster and the full operation may remain unidentified, but the attack itself is no mystery. Order guards are pulling people from the ruins, and the Colony's other factions are already deciding what the catastrophe means.

**The rescue is real, but it is not another mandatory encounter.** Let the party act during the collapse and its immediate consequences. When the Order and volunteers have the response in hand, bring forward the branch-specific reason to leave the square. The Manor is the next destination, not a reward for completing every possible rescue.

### If the Reading Was Stopped

::::branch{when=path.the-reading-is-stopped}
Dawn has attempted to turn Vara into the proof of its political victory. The Shattered have now demonstrated a willingness to kill in the center of the Colony. Kelda and the Guard move to secure the wreckage and hunt for the attackers; Miriel and Dawn volunteers can help the wounded, even while Julian struggles to preserve his hold on the crowd.

Amid this confusion, **Uldren sees an opportunity to get Vara out of reach of both Dawn and the Shattered**. He knows of an old Manor generally treated as abandoned. He cannot guarantee that it is empty or safe, but he knows where it is, and the square is no place for her now.

:::read-aloud
Dust still hangs between the buildings. Where the Bell of the Sun once rose above the square, guards and rescuers move through a mountain of broken stone. Someone calls for a stretcher. An Order officer repeats instructions over the noise until the people around her begin to move with purpose.

Uldren emerges from the confusion, his immaculate coat grey with dust. He finds Vara first. For a moment, he says nothing. He simply looks her over, checking for injuries, then follows her gaze toward the ruined tower.

VARA: “Did this happen because of me?”

ULDREN: “No.”

She looks at the people being carried away.

Uldren's expression hardens—not toward her, but toward the wreckage.

ULDREN: “That was a choice. That choice belongs to them, not to you.”

Vara watches as group of rescuers lift a beam that's pinned someone's leg. Beyond them, people are shouting.

VARA: “Then why do they keep looking at me?”

Uldren lowers his voice, then turns his head to you.

ULDREN: “His Prominence will want the Reading completed. Mr. Arrett will want her standing beside him when he announces his new government. And the Shattered have just demonstrated how they intend to participate in that conversation.”

Uldren turns back to Vara.

ULDREN: "Every faction in this city is making plans for you."

He glances toward a narrow street leading away from the square. He turns back to you.

ULDREN: “I know a place. An old Manor, some distance from the square. Abandoned. I can get us there while everyone's attention is here.”

Vara looks once more toward the wounded. She quickly nods.

Uldren turns to you.

ULDREN: “I think it would be wise for **all of us** to disappear for a little while. You're nearly as conspicuous as she is, and I would be grateful for your company. Shall we?”
:::

**Preserve the actual relationship.** Vara's agreement to leave the square is about the danger in front of her; if the party stopped the Reading against her wishes, she has not suddenly forgiven them. Adjust her words to reflect injury, fear, anger, or any other choices she's made. The essential beat is that she is frightened, still herself, and willing to get away from the crowd.
::::

### If the Reading Succeeded

::::branch{when=path.the-reading-succeeds}
Perrik finds the party **in the Town Square after the attack**, wherever the Party has ended up. The Guard has taken charge of the rescue, but Perrik has spent so long pursuing a different emergency—an accounting mystery—that he barrels through the scene without registering the chaos.

Perrik's breakthrough: **Pépé Sylvya was a forgotten Lord-Mayor.** The historical civic record and the Claims Registry have given him an address.

:::read-aloud
Through the dust and shouted orders comes another voice—small, shrill, and utterly delighted.

PERRIK: “THERE YOU ARE!”

Perrik Tallow barrels toward you with papers spilling from under both arms. He slips between two guards carrying a stretcher, steps over a fallen stone, and swerves around a broken cart without looking at any of them.

PERRIK: “I've been looking for you for DAYS. **DAYS!** Do you have any idea how difficult you people are to find? It's not even a particularly large Colony!”

He stops in front of you, breathless, and immediately starts counting places on his fingers.

PERRIK: “First I went to the Clearing House, which was a perfectly reasonable place to begin, except of course that's where *I* was, and I already knew you weren't there. So then I went to the House of Abiding, which was the LAST PLACE I SAW YOU, and they said you'd gone to the Slums. Fine! The Slums! Not a problem!”

He throws his hands up.

PERRIK: “Except apparently a **GIANT BABY** tore through the slums, and nobody thought to mention that! By the time I got there, you'd all been arrested!”

He stops, suddenly impressed.

PERRIK: “Which, by the way, getting arrested on your *first day* here? Remarkable. Really. I've been here for more than a year and I haven't managed it once.”

He resumes counting.

PERRIK: “So then I went to the prison. Naturally, you'd already left, gone to the Hall of Keepers. So I go to the Hall of Keepers. This is where things get a little fuzzy. They said you'd gone to see the archive, but they didn't know **which** archive. The Colony has two archives! There's the giant museum of useless junk, which is a tax nightmare, by the way, and the eggheads across the river have their sciency library thing, so I had to go to both! Both!”

He makes a frustrated little circle with his finger.

PERRIK: “Then somebody mentioned the Cult, so I went down to see THOSE freaks, and do you know what they told me? They said they had a room waiting for me. A room! For ME! I didn't ask for a room! I asked for six heavily armed adventurers!”

He shakes his head, momentarily distracted by the memory.

PERRIK: “Anyway. Eventually someone said the Monument. So I went to the Monument. Then the Memorial Building. Then I found out you'd gone UNDER the Memorial Building, into the Ritual Chamber, which apparently I am not authorized to enter, despite having perfectly legitimate Consortium business!”

He raises an indignant finger.

PERRIK: “So I waited. Then someone said you'd gone to the square. I went to the square. Not *this* part of the square, mind you, the OTHER side, by the market. And a woman there said she'd seen you going back toward the Monument, so BACK I went, only to be told you'd already gone to the square!”

He pauses to catch his breath.

PERRIK: “THE SQUARE! AGAIN!”

A sheet slips from his bundle. He snatches it out of the air without breaking eye contact.

PERRIK: “I even made a list. A very good list! I've crossed off most of it, although one of the addresses turned out to be a bakery, and that cost me nearly an hour because the proprietor was convinced I'd come to audit his flour. Which, actually, I should do. Remind me to do that.”

He examines the paper for another moment. Then looks back up at you.

PERRIK: “Now, where was I?”

A pause.

PERRIK: “Oh! Right! I was looking for you because—”

His eyes go wide. He nearly drops the entire bundle.

PERRIK: “**I FOUND PÉPÉ!**”

He holds up an old civic register as though it were a royal proclamation.

PERRIK: “PÉPÉ SYLVYA! The signatures! The missing authorizations! All those approvals nobody remembers approving! They're his! The name wasn't a clerk or a supplier or some very industrious man signing contracts all over the city—”

He slaps the register with his palm.

PERRIK: **“HE'S THE GODS-DAMN MAYOR!”**

He beams at you.

PERRIK: “Lord-Mayor, technically. There was a whole office! Civic rolls, official seals, household accounts, everything. And the best part? I FOUND HIS HOUSE.”

He produces a second page and spreads it across the first.

PERRIK: “A Manor. His residence, right here on the property records. Address, transfers, maintenance, supply deliveries—the lot. Pépé lived there. Lives there? I don't know, maybe he lives there, but nobody can tell me who owns the place, and somebody's *still paying to keep it standing*. Do you understand? We can go to an actual building! A real, physical place! With walls! And doors! And quite possibly answers!”

For the first time since arriving, Perrik looks over your shoulders.

His eyes move across the smashed platform, the wounded being carried away, and the mound of rubble where the Bell's tower used to stand.

He stares upward at the empty space above the square.

A long pause.

PERRIK: **“Oh. What happened here?”**
:::

**Let the punchline land.** Perrik's obliviousness is tunnel vision, not indifference. Once he understands what happened, he can be genuinely appalled. But Kelda and the Order already have the emergency response underway.

**The documents make one coherent lead:** historical civic records identify Pépé as Lord-Mayor and link his household to the Manor; the Claims Registry corroborates its location and its ongoing maintenance. This establishes **Pépé's former residence**. Perrik has the address and is eager to go.
::::

## Following the Lead

Both branches point to :ref[The Manor]{#event.the-manor}, and each provides **an actionable location**.

| Reading outcome | Why the party might go | Evidence in hand |
|---|---|---|
| **Stopped** | Escape the Shattered's violence and Dawn's attempt to claim Vara while the crowd's attention is on the Bell. | Uldren's firsthand knowledge of an apparently empty Manor and usable directions. |
| **Succeeded** | Follow Perrik to the former residence of the forgotten Lord-Mayor Pépé Sylvya and investigate it. | Civic records linking Pépé directly to the Manor, corroborating Registry entries, and the address. |

:::secret
In the absence of a remembered Lord-Mayor, the Manor is currently being maintained and lived in by The Observer.
:::

## What to Carry Forward

Record what actually happened instead of presuming every Party made the same choices:

- **Reading and agency:** whether Vara stopped willingly, was overruled, or completed the Reading; her wishes and location if living.
- **Public understanding:** the stopped branch does **not** reveal that Keepers are forgotten; record only what particular characters actually learned and said. On the successful branch, players know the truth while their characters do not.
- **Who held the platform:** Julian's takeover and Vara's response on the stopped path; Serevan's observance on the successful path.
- **The Bell:** record the Bell of the Sun **Destroyed** in both paths, with the Shattered's public declaration and *Disintegrate* strike as the established cause. Record who actually witnessed the caster, casualties, the bell-ringer's fate, rescues, injuries, and the relief response separately.
- **Faction positions:** Julian's opportunism, Miriel's decisions, Kelda's public-safety choices, Serevan's fate, and any new relationships created amid the disaster.
- **Successful-Reading residues:** each player's exact authored unconscious trace of Vara, Will save result if used, and any trace that surfaced in play.
- **Pépé's discovery (successful branch):** the historical proof of the Lord-Mayor and his former residence, how the party responded, and whether it followed Perrik to the Manor.
- **The Manor:** on the stopped path, Vara's decision to leave with Uldren; on the successful path, the evidence connecting Pépé to his former residence and the unresolved question of its current occupant. Record why the party chose to go.

The [Colony Turn](/docs/running/colony-turn/#running-the-turn-in-the-application) determines other faction operations between sessions. It does not pause for the party, but neither does the fixed Bell event authorize extra offscreen rolls in the middle of live play. Once the exceptional introductory goal is resolved, use the ordinary Faction Goal rules and the Party's actual decisions.

> **The Reading changed the Colony. The Bell proves the party was never the only one changing it.**
