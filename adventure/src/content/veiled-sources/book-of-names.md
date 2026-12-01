---
id: source.book-of-names
slug: book-of-names
name: Book of Names
summary: >-
  The Class V Source of the Keeper inheritance, retaining its Weight and restored Identity through all four finale
  reconstructions.
status: draft
class: 5
sourceLevel: 15
keystone: true
provenance:
  - doc: The Burden — Final Veiled Encounter
    heading: Book of Names — Source 15
    note: the same block appears three times in The Burden
  - doc: The Veiled
    heading: Class > Class I–V
  - doc: The Veiled
    heading: The Book of Names — Keeper-Bound Handling
  - doc: The Burden — Final Veiled Encounter
    heading: The Book of Names — Keeper-Bound Handling
  - doc: Encounters
    heading: 5. The Reading — Ritual Chamber > The Book and Ritual Interruption
  - doc: Creatures
    heading: The Reading — Ritual Chamber > The Book Clock
    note: handling paragraph
design: >-
  Pilot Source entity. Derived values reproduce The Burden's block exactly (Source DC 39, Ward AC 39, Ward HP 200,
  Backlash 5d12 basic Will DC 39, threshold 6, radius 50 ft). The threshold is named "Stability Threshold" (The Veiled);
  The Burden's "Reconstruction Threshold" is retired (user, 2026-11-17). Source Level 15 applies throughout the campaign
  (user, 2026-11-17).


  Keeper-Bound Handling (formerly a rule entry of its own, moved here 2026-12-01 as a property of this one artifact; references now point at this entry's heading). Merged from four statements of the same rule.
  The Burden's "full current Class V Mnemonic Backlash" and "Keeper-Bound Backlash" are ruled (2026-11-17) to
  mean ordinary Mnemonic Backlash computed from the Book's Class; the values are derived, never typed.
---

This entry is the Book's **Veiled Source** profile: its Class, Source statistics and the physical rules of the object. The Book as a faction-controlled, app-tracked Asset (its controller, condition and Keystone role) is :ref[Book of Names]{#asset.book-of-names}.

## Source Statistics

| Statistic | Value |
|---|---|
| Class | :stat{#source.book-of-names key=class} |
| Source Level | :stat{#source.book-of-names key=source-level} |
| Source DC / Ward AC | :stat{#source.book-of-names key=source-dc} |
| Ward HP | :stat{#source.book-of-names key=ward-hp} |
| Mnemonic Backlash | :stat{#source.book-of-names key=backlash} |
| Minimum active Bulk | :stat{#source.book-of-names key=active-bulk-minimum} |
| Stability Threshold | :stat{#source.book-of-names key=stability-threshold} |
| Rupture radius | :stat{#source.book-of-names key=rupture-radius} |

Use :ref[Active Sources]{#rule.sources section="Active Sources"}, :ref[Dispersal]{#rule.dispersal-and-stabilization section="Dispersal"}, and :ref[The Stabilization Window]{#rule.dispersal-and-stabilization section="The Stabilization Window"}.

## The Same Book Throughout

The physical Book remains the Source through the Monument, Composite, Echo and Chorus. Its Class is V throughout; the diminishing **Institutional Class** in Phase IV belongs to the encounter’s Ward and does not reclassify the Book.

The Book's vessel cannot be destroyed or forced to Rupture by reflected Backlash. Its Ward can be Breached, and its Weight can be transferred, partitioned or Anchored through valid procedures. Handling it is governed by Keeper-Bound Handling, below.

Its history as a community memorial and its intrinsic physical rules are distinct from whatever an institution claims it means. The finale recovers that history without making the moral decision for the living.

## Keeper-Bound Handling

The Book has an intrinsic handling restriction, **independent of its ordinary mnemonic Ward**. It is a property of the Book itself, not of any Incursion the Book creates.

> **Only a creature the Book recognizes as a Keeper can physically handle it.**

A creature the Book does **not** recognize as a Keeper cannot successfully:

- pick it up, hold it, or carry it;
- open or close it;
- turn its pages;
- deliberately reposition or otherwise manipulate it by hand.

The attempted interaction fails, and that creature is immediately subjected to the Book's full Mnemonic Backlash: **:stat{#source.book-of-names key=backlash}**. As with any Source, the Backlash comes from the Book's Class (:stat{#source.book-of-names key=class}) and its Source DC.

This handling Backlash applies even while the Book's ordinary Ward is absent, Breached, or suppressed.

Without handling the Book, any creature may still:

- look at the Book or read a page that is already open;
- obscure the visible page without touching the Book;
- attack an active Ward from range;
- interact with the surrounding battlefield.

The Book may recognize a creature as eligible without the living Colony understanding why. The exact history behind such recognition need not be recoverable.

:::secret
:ref[Serevan Ilvar]{#npc.serevan-ilvar} can handle the Book. Why the Book recognizes him is a deliberate, unresolved canonical thread; it does not prove a specific secret biography. It is not a permission granted to every Order officer.
:::
