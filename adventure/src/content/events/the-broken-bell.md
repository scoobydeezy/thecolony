---
# yaml-language-server: $schema=../../../schemas/event.schema.json
id: event.the-broken-bell
slug: the-broken-bell
name: The Broken Bell
summary: The Manor map links the slums incursion to the Broken Bell.
function: Expose the Shattered
synopsis: >-
  The Broken Bell appears to be an ordinary tavern until the Party uses the phrase written on the Manor map: “The Reckoning is Coming.” The password grants access to a hidden Shattered meeting room where Kivren, Damaris Holt, and Tavia Rusk openly admit their role in the slums incursion. The Party was never their target; they were just a convenient witness to something the Shattered believed the Colony had hidden too long. Damaris concedes that Kivren's method was reckless but insists the evidence behind it is real. The official history says Old Town was destroyed by a catastrophic attack from the Duskwood. The Shattered know that story does not fit the surviving evidence—but rather than tell the Party what to believe, they challenge the Party to enter Old Town and examine the wound for themselves.
part: part.act-2
chapter: the-manor-routes
order: 1
route: Shattered
leadsTo:
  - to: encounter.old-town
    thread: thread.old-town
  - to: encounter.sunny
    thread: thread.the-reckoning-is-coming
links:
  - npc.kivren-quozot
  - asset.broken-bell
  - npc.tavia-rusk
  - npc.damaris-holt
status: draft
inventory:
  - id: inventory.act-two-the-broken-bell-kit
    note: Required table functions, counts, substitutes and reveal timing are listed in the Act II component inventory.
readiness:
  status: compiled
provenance:
  - doc: Campaign Outline
    heading: Manor Route 1 — The Shattered > The Broken Bell → Old Town > The Broken Bell
---

## GM Preparation and First Contact

Check Kivren's actual survival, custody, and recognizability after Bad Maps. Bring the Party's account of Gressa and the toy. Read :ref[Kivren]{#npc.kivren-quozot}, :ref[Damaris]{#npc.damaris-holt}, and :ref[Tavia]{#npc.tavia-rusk} separately: their shared faction does not give them identical intentions.

:::read-aloud
Someone is wiping a table while an argument continues over the last clean cup. The room beyond the tavern is quieter. A sheaf of papers has been squared against the table's edge; the person sitting beside it checks the order of the pages before looking up.
:::

Use the second room only after the password or another earned introduction. Damaris keeps the provenance attached to a claim: **“Tell me what you saw. Then tell me what you were told.”** Her former archival discipline coexists with her willingness to steal the Ledger. She does not concede that indefinite custody is neutral.

If present, Kivren recognizes the Party before deciding where to stand. Their attention keeps finding the exit. **“You saw what came out of that toy. Tell me that was nothing.”** If confronted with Gressa's suffering, let that argument fail to answer the accusation. Do not play insight as absolution. Tavia cuts past the documents: **“And when you've proved it, what will you actually stop?”** Her willingness to kill a Keeper remains a dangerous commitment, not the whole room's approved solution.

If the Party prevented the first Incursion, Kivren cannot cite a manifestation it never witnessed. Use **“You stopped me. Fine. Ask her about her son.”** Their evasion still concerns the actual attempted handoff and Gressa's surviving relationship, not a retroactively forced catastrophe.

Offer Old Town as inspectable evidence. Supply the route and the nature of the disputed official story, not Tom's final answer. If negotiations break down, preserve arrest, departure, violence, or refusal as real possibilities; no compulsory tavern battle or protected escape is introduced.

**Record:** admissions, witnesses, documents actually shared, consequences demanded, and which operative now knows the Party's plans. The bell alarm at Totality is a later event, not triggered by saying the password.

## Opening State

The map marks an ordinary tavern with THE RECKONING IS COMING. The Shattered can offer evidence while still having to answer for the cloth-toy operation.

## The Scene

The Broken Bell first presents as an ordinary tavern. The Observer's map supplies the password **THE RECKONING IS COMING**. Kivren admits the cloth-toy operation and explains that the Party was a useful witness, not its target. The Shattered challenge Darkwing to examine Old Town instead of accepting the official explanation that its devastation arrived from the Duskwood. Damaris insists on evidence and provenance; Tavia is willing to pursue a much more radical conclusion. Neither faction confidence nor exposure alone supplies truthful Restoration.

## Questions Worth Asking

Kivren acknowledges using the Party as witnesses. Let Darkwing confront the actual harm, including Gressa’s current state. Damaris wants verifiable evidence; Tavia is more willing to act on a radical conclusion. None should be flattened into a single faction speech.

The claim they can substantiate is that Old Town deserves direct examination. Do not give away Tom’s whole history or Sundara’s grave before the investigation. The later bell alarm remains a separate physical event; an unresolved map question about the original bell’s location is not evidence of a second named bell.

## Possible Next Developments

:ref[Old Town]{#encounter.old-town} can follow now or later. Refusal leaves the evidence available; it does not force the Party into an ambush or settle the Shattered’s methods as correct.
