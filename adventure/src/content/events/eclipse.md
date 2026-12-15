---
# yaml-language-server: $schema=../../../schemas/event.schema.json
id: event.eclipse
slug: eclipse
name: Eclipse
summary: The eclipse returns because the Reading's closed inheritance has reopened.
function: Begin Act III
synopsis: >-
  Act III opens with the eclipse already underway: it began at the Confluence on the stopped path, or after the Observer reveal on the successful path. The Colony races toward Totality while the consequences for Vara remain distinct.
part: part.act-3
chapter: catastrophe
order: 1
leadsTo:
  - to: event.totality
    thread: thread.the-reading
links:
  - asset.book-of-names
  - asset.ritual-chamber
variesBy:
  - branch.the-reading
variants:
  - key: succeeds
    when:
      - path.the-reading-succeeds
    summary: Remembering Vara reopens a Reading the Colony believed was finished.
    synopsis: >-
      No new Keeper begins a Reading. Instead, the pieces of Vara preserved across the Party, records, objects, and other anchors have become coherent enough to reestablish a living relationship with the Book's supposedly closed inheritance. After the Observer's reveal and the Party's acknowledgment of that relationship, the eclipse begins again. The returning shadow is the first undeniable sign that reconstructing the forgotten Keeper has reopened a transfer the Colony believed complete.
  - key: stopped
    when:
      - path.the-reading-is-stopped
    summary: Vara's second Reading, completed during the Confluence, was rejected; it cannot restore the old closed transfer.
    synopsis: >-
      Vara completed her second attempt while the Party was in the Assembly with the factions, and the Book rejected it: Vara remains present and the eclipse does not move. The Observer’s full reveal follows that onset before Act III begins.
status: draft
readiness:
  status: compiled
provenance:
  - doc: Campaign Outline
    heading: Session 8 — The Confluence > If the Reading Was Stopped
  - doc: Campaign Outline
    heading: Session 8 — The Confluence > If the Reading Succeeded
  - doc: Campaign Outline
    heading: Session 9 — Totality
  - doc: Character Briefs
    heading: The Observer - Silas Venn > The Manor
---
:::gm-note
**At the table:** *Eclipse* opens Act III with the shadow already moving across the Colony. It is a short scene on the way to Totality: the Party sees people react to a change everyone can see, makes practical choices on its route, and hears from Vara in whatever state her branch left her. Give those choices time before the citywide briefing.

**Entering question:** *As the light fails, whom will the Party protect, and where will it go?*
:::

## Before Play

- **Location:** Choose one location or working relationship the players actually know, one visible emergency on their route, and one destination they can reach.
- **Carry forward:** Carry forward the Confluence's custody and the Observer's branch timing.
- **Onset:** Do not replay the eclipse's onset as a new event.
- **Materials:** No map, miniatures or props are needed.

## The Light Thins

**The eclipse is already advancing when Act III opens.** On the stopped path it began at the Confluence; on the successful path it followed the Observer’s reveal and renewed Relationship.

:::read-aloud
The light has been thinning while people work. Now someone stops with a shutter half closed. Farther down the street, two neighbors try to agree where a doorway used to be. A handcart keeps moving between them, its owner asking them to make room.
:::

Let practical choices happen before the citywide briefing: help a person cross, secure evidence, reach a companion, or continue toward the ritual complex. Use actual distances and capabilities. An effective rescue matters without automatically resolving a front.

Living Vara can state what happened at the Book and what she intends next. A reconstructed Vara can express a surviving relationship without becoming ordinarily alive. In either case, avoid a speech that declares the Party's branch morally correct. If others discuss her as though she is absent, she can interrupt: **“I'm here. Ask me.”** Then let her answer the actual proposal. Fear makes her quiet and direct; it does not turn her into a spokesperson for the campaign's philosophy.

**Record:** present locations, people protected, interrupted operations, active Sources or changed custody, and the Party's immediate destination. Record them in the application or your own notes; do not start a new round of offscreen faction draws during the street scene.

## The Race Through the Colony

Show existing faction operations colliding with a physical change everyone can see. Let Darkwing choose whom to protect, what evidence to preserve and where to go. The ritual route remains legible, but the Party’s actual position and priorities determine the journey.

:::branch{when=path.the-reading-is-stopped}
Vara’s second attempt, completed during the Confluence while the Party was in the Assembly, could not repeat the old transfer: the Book rejected her name. She remains present and the eclipse does not move, while the already distributed Weight continues its crisis. Another coerced Reading is not the only way forward.
:::

:::branch{when=path.the-reading-succeeds}
No new Keeper reads. The Party’s living reconstruction reconnects Vara with the closed inheritance. Different characters experience different surviving fragments. The Order may try to sever anchors; actual choices determine what is surrendered, protected or redistributed. Vara can become perceptible enough to testify without returning to ordinary life. She can both value being remembered and resent a burden reopened without a prepared destination.
:::

## What the Eclipse Proves

The old cancellation behavior is gone because memory now has relationships outside the single closed chain. Do not erase those relationships to force the old rules to work one last time.

## Outcomes and Handoff

:ref[Totality]{#event.totality} fixes the eclipse and opens the simultaneous fronts. Keep the branches’ personal consequences distinct even as their civic emergency converges.
