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
inventory:
  - id: inventory.act-two-the-institute-kit
    note: Required table functions, counts, substitutes and reveal timing are listed in the Act II component inventory.
readiness:
  status: compiled
provenance:
  - doc: Campaign Outline
    heading: Manor Route 3 — EGRESS Institute > The Institute → Playing for Keeps > Manor Hook — The Damaged OCC Reference
  - doc: Campaign Outline
    heading: Manor Route 3 — EGRESS Institute > The Institute → Playing for Keeps > Branch Texture
---

## GM Preparation and Demonstration

Check prior EGRESS visits and Gressa's actual state. Prepare the :ref[Vault comparison catalog]{#handout.vault-comparison-catalog}, the damaged notation, and the five-record GM key in Playing for Keeps. Keep that key behind the screen. The catalog's Names are recorded labels, not restored relationships.

:::read-aloud
A figure at the entrance turns with exact, economical movements. Beyond it, a technician checks a label against a second label before opening a case. The interruption is dealt with by authorization, entered and acknowledged, before anyone calls it a welcome.
:::

If the Party already has access, begin inside that procedure instead of replaying a confrontation with the Frames. Orlo corrects terminology without apology: **“Frame. Unloaded. Load an Engram and it is a Proxy. It is not the person. That distinction is rather important.”** Let him become animated over the comparison apparatus, then brief again when asking someone to stand clear.

Veyra shows the personal Proxy with controlled precision. It can express remembered familiarity while she answers as a researcher. Do not invent the lost person's identity or a new family relationship. **“It can still answer. We simply no longer recognize the answers. That is what I intend to change.”** Her discomfort appears in a pause or a repeated adjustment to the demonstration, not a confession delivered for the Party's benefit.

Before activation, explain the novel full-power experiment and let the Party choose a matching OCC record or decline. Orlo recognizes the quarantine suffix. **“Lower-strength observation was stable. No, we have not run this comparison at full power. That is the experiment.”** Neither he nor Veyra knows the hidden subject in advance. Offer voluntary PC baselines without quietly recording a refuser.

**Record:** permissions, selected record, accepted or refused baseline recordings, named personnel present, and what the characters actually learned from any familiar candidate. Preserve that selection into the encounter and the Observer's later response.

## Opening State

The damaged OCC notation leads to EGRESS. Use the established relationship if Darkwing already visited with Gressa; do not repeat first-contact hostility as though Containment never happened.

## Arrival and Demonstration

On a first visit, Frames enforce access literally until Orlo authorizes entry. He can intervene before violence causes irreversible harm; the purpose is to establish classification and literal procedure. Show an authentic Engram loaded into a Frame, creating a Proxy. It expresses Memory without becoming the original person. Veyra’s personal Proxy makes that distinction relationally painful.

## The Damaged Reference

### Manor Hook — The Damaged OCC Reference
The Observer's Manor map does not merely circle EGRESS. Near the **Engram Vault** it preserves a partially obscured internal reference:

> **`#-9.#3/#-OCC/R#22-3`**

The `#` marks unreadable characters on the physical notation, not EGRESS wildcard syntax.

The surviving reference is enough to establish several things before Darkwing understands their significance:

- the record belongs to **archival group 9**;
- the subject/specimen number ends in **3**;
- the individual Engram letter is unreadable;
- the **OCC** suffix is intact;
- the transcription batch ends in **22-3**;
- the Vault sector and the hundreds place of the Reading number are lost.

The notation is a question, not an instruction. A nearby Observer annotation can read:

> **WHO DID THIS REMEMBER BEING?**

When EGRESS searches its archive against the surviving characters, exactly five quarantined corrupted Engrams match:

:ref[The five matching records and safe descriptions]{#handout.vault-comparison-catalog} are printed in the player catalog. Reveal that section now; the full comparison roster is for experiment preparation.

The damaged reference genuinely does not determine which of the five the Observer meant. Darkwing must decide which thread to pull.

## A Deliberate Experiment

Orlo recognizes the OCC suffix. The proposed full-power comparison is intentional, not a filing error. Explain that these records were safely inspected at lower strength but have never been used in this topology. EGRESS offers voluntary baseline recordings to willing characters without promising resurrection.

Darkwing chooses among five genuine matches. The institution believes the Core observes data; the encounter reveals that its comparison can itself supply Recognition.

:::branch{when=path.the-reading-succeeds}
EGRESS still possesses Vara's pre-Reading Engram under her recorded identity even though the Colony no longer consciously remembers her. The Party may experience unexplained reactions to the candidate, to her compass, or to other surviving residues, but those reactions do not replace the deterministic comparison procedure.
:::

:::branch{when=path.the-reading-is-stopped}
Vara can encounter both her own pre-Reading Engram and Marek's record as ordinary candidates inside the comparison set. Their presence can make the route intensely personal without requiring either one to be the hidden subject.
:::

## Possible Next Developments

:ref[Playing for Keeps]{#encounter.playing-for-keeps} owns the Vault experiment, roster, deduction and emergency. Declining the experiment leaves other routes available and does not trigger it secretly behind the Party’s backs.
