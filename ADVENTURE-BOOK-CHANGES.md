# Adventure Book — Changes

Provenance log for the adventure book work. See `ADVENTURE-BOOK-PLAN.md` for the plan and decisions. Nothing is committed.

## 2026-11-30 — PF2e at the Table removed

- Deleted `docs/running/pf2e-at-the-table.md` by the user's direction; its content is moving elsewhere. Removed its link from `docs/running/index.md` (Before the First Session). Earlier provenance entries that mention adding it are left as history.
- The Colony Turn page's app heading was renamed to "Running the Turn in the Application". Updated the four links to the old `#running-the-colony-turn-in-the-app` anchor (`preparing-act-1`, `preparing-act-2`, `preparing-act-3`, `events/the-morning-after`). The House of Abiding's link to Preparing Act I's own heading of that name is unchanged.
- Checks: validator clean; GM build 448 pages, 208,539 links, privacy scan 930 files.
- Introduction sidebar reordered by the user's direction: Overview, How to Use This Book, Campaign at a Glance, The Reading and Its Branches, The Colony Turn, then the rest in their previous relative order (GM Truths, Faction Operations, Running Investigations, Character Progression, Promises and Threads). `sidebar.order` renumbered 0–9 with no gaps. Checks as above (the first build wrote an empty `dist/`; a rebuild was clean).

### Preparing and Running Sessions; GM Truths removed

- New `docs/running/preparing-and-running-sessions.md` (user-authored text, sidebar order 5, after The Colony Turn) replaces `faction-operations.md` and `running-the-game.md`, both deleted. `gm-truths.md` also deleted. Introduction renumbered 0–7.
- Material without another home was moved, following a review of the old pages against their owning rules:
  - `rules/act-three-fronts.md` (Before the Front): a threatening goal's Progressing Effect leaves the Asset Contested and doesn't lower the front; a change of owner updates the one Asset record without changing its condition, though it can end the defender's Maintain guard. These were stated only in the Jorren and Damaris/Marra worked examples. The Milltown example was already covered by Resolving a Front.
  - `docs/act-3/preparing-act-3.md`: new **Before the Finale** section (finale readiness checks from Running Investigations).
  - `npcs/silas-venn.md` (Narrative Role): `:::gm-note` with GM Truths' "not the villain / creates conditions" framing and Running Investigations' Ask Without Steering guidance.
  - `npcs/vara-cairn.md` (Overview): `:::secret` stating that Marek, the previous Keeper eighteen months ago, was her father. Marek's own entry already held all of GM Truths' Vara/Marek note.
- Links updated: `running/index.md` (Before the First Session; Between Sessions), `running/campaign-at-a-glance.md` (design note; Where to Go Next → History of the Colony), `setting/factions.md` (Act III → Act III Front Outcomes), `scripts/player-handout-safety.test.mjs` (example link).
- Coverage: `scripts/coverage-inventory.mjs` rules and the confirmed rows in `sources/coverage.yaml` remapped. Foundational Truths and Foundational Narrative Truths go to `page:setting/history`; GM Design Guide, Design Principles and Session Preparation go to the new page; Faction Goals sections go to `rule.faction-goals` / `rule.act-three-fronts`. Regenerated. The historical source records (`parts-1-2-reconciliation.yaml`, `narrative-continuity-review.yaml`) are left as they were.
- Backups of the three deleted pages are in the session scratchpad.
- Checks: validator clean (422 entities, 281 markdown files); all 15 documentation tests pass; GM build 446 pages / 206,720 links, privacy scan 926 files clean; designer build 466 pages / 220,533 links.
- At 19:29 the four deleted pages (GM Truths, PF2e at the Table, Faction Operations, Running Investigations) reappeared as older Nov 19/29 versions, mode 600, with no other files changed. This was probably iCloud Drive; no app or script writes them. Deleted again along with their stale `dist/` output and rebuilt clean. Copies of the restored versions are in the session scratchpad (`icloud-restored/`).

### Promises and Threads removed

- Deleted `docs/running/promises-and-threads.md` following the planning agent's review. The Introduction now ends with Character Progression and Rewards.
- `docs/act-3/campaign-record.md`: new **Narrative Payoffs and Continuity** section after the Finale Entry Snapshot. It holds the "a promise exists only once its setup was experienced" principle, the eight-thread payoff table (split into established / payoff / if missed, keeping the original details), the Aletheia reunion-cue link, the pre-finale review, and the list of questions allowed to remain open.
- `docs/running/preparing-and-running-sessions.md`: new **Preserve Narrative Promises** subsection under Carry the Results Forward (the planning agent's text plus one sentence condensed from the promise record's status column). Its closing link now points to the campaign record section.
- Not moved, because the owners already hold it: Monument and Order's name (History of the Colony), Duskwood not the Veiled's origin (Duskwood encounter), the Observer not creating the crisis (Silas), incomplete maps (Bad Maps thread), the Cult's hospitality lessons and Maelyn's release (The Open Door), the fourth object's separate future (The Tangled Web, Counterfeit Weaver), the ordinary traditions (Everyday Life and Traditions, The Light Remains).
- Links: `running/index.md` (Between Sessions), `running/colony-turn.md` (now → Preserve Narrative Promises). Coverage: Campaign-Wide Promises and Campaign Foreshadowing → `page:act-3/campaign-record` (added to the planned homes); regenerated.
- Checks: validator clean (280 markdown files); 15/15 documentation tests pass; GM build 445 pages / 205,811 links, privacy scan 924 files clean; designer build 465 pages / 219,593 links.

### The Colony: Everyday Life before Geography

- Swapped `sidebar.order` so Everyday Life and Traditions (2) precedes Geography and Districts (3), by the user's direction; swapped the matching rows in `setting/index.md`'s Finding Your Way table. GM build 445 pages / 205,811 links, privacy scan clean. The first build wrote a partial `dist/` (1 page); a rebuild was clean.

### Civic Institutions removed

- Deleted `docs/setting/institutions.md` (its body was already emptied; its material was earlier consolidated into The Factions, as that page's design note records). Removed its row from `setting/index.md`'s Finding Your Way table and its planned-home label from `scripts/coverage-inventory.mjs`; coverage regenerated with no remaining references. Who's Who renumbered to order 5.
- Checks: validator clean (279 markdown files); GM build 444 pages / 204,905 links, privacy scan 922 files clean. The first build wrote an empty `dist/` and the second reported 155 transient problems; the third, unchanged, was clean.

### Factions under The Factions

- Part chapters take a new optional `after: <page slug>` (`src/schemas.mjs`). `astro.config.mjs` places that chapter's sidebar group directly after the named page; chapters without it still follow all the part's pages. `scripts/validate.mjs` reports an `after` that isn't one of the part's own pages.
- `setting/index.md`: the Factions chapter has `after: factions`, so the faction entries sit under The Colony › The Factions. Faction Goals stays after Who's Who.
- Reference › Factions removed from the sidebar (`REFERENCE` in `astro.config.mjs`). The `/factions/` index page is still generated, since it hosts the editor's New button, but nothing in the sidebar links to it. BOOK-STRUCTURE.md §1 updated.
- Checks: validator clean; GM build 444 pages / 204,464 links, privacy scan 922 files clean. Two builds failed on missing `dist/` files (iCloud); the third, unchanged, was clean.
- Faction Goals chapter removed from `setting/index.md` (user: each faction entry already lists its goals). The goals are no longer placed in a part, so Reference › Faction Goals becomes a collapsed group of its index and all 54 entries, and the part page's contents no longer list them. BOOK-STRUCTURE.md §1 updated. GM build 444 pages / 204,407 links, privacy scan clean.

## 2026-12-01 — "The Veiled: A Practical Primer" renamed "Veiled Encounters"

- `docs/veiled/primer.md`: title and sidebar label are now "Veiled Encounters". The URL stays `/docs/veiled/primer/`.
- References updated: link text in `running/campaign-at-a-glance.md`, `setting/index.md` and `veiled/index.md`; prose in `veiled/index.md` (design note) and `act-1/preparing-act-1.md` ("the Veiled primer"); the coverage label (`scripts/coverage-inventory.mjs`, regenerated); BOOK-STRUCTURE.md §1. The page's own design note ("the previous practical primer") is left as history.
- Checks: validator clean; GM build 444 pages / 204,154 links, privacy scan 922 files clean.

## 2026-12-01 — Veiled rules: sixteen entries become eight

Planning-agent consolidation, applied conservatively: presentation regrouped, procedures and numbers unchanged.

- **New entries** (`src/content/rules/`): `sources-and-active-sources` (from Sources and Resonance, Class, Active Sources); `dispersal-and-the-stabilization-window` (Dispersal, The Stabilization Window); `recovering-and-restoring-identity` (Identity and Stabilization, Identity Keystones); `containment-routing-and-suppression` (Containment, Controlled Routing, Tuned Suppression, with a comparison table); `transfer-rupture-and-scars` (Source Transfer, Source Destruction; "Source Destruction" retired as a title, the section is Rupture, and Scars has its own section); `engrams-frames-and-proxies` (formerly `corrupted-engrams`, reorganized around what an Engram preserves, Frames and Proxies, corrupted Engrams). Each new entry's `design` keeps the merged entries' notes and open questions.
- **Rewritten in place:** `reconstruction-and-resonance` (v2, title drops "Paths"; about 35% shorter, both tables, Chorus/Composite, Corpora and migration, Coherence, Choice and Form rulings kept; the Cult's representations stated as truthful evidence about observers, not of a person); `anchoring-and-resolution` (v2; requirements, distributed Capacity, Stabilized but Unanchored and Resolution unchanged; the four Anchors-by-Resonance sections are one table; Moral Range and Inherited Responsibility is a `:::gm-note` with the "responsibility is not ancestral guilt" principle).
- **Removed:** the fourteen merged rule files (backups in the session scratchpad, `veiled-rules-backup/`; the backups of `reconstruction-and-resonance` and `anchoring-and-resolution` there are the new versions).
- **Old ids kept:** a rule or Source entry can now list `sections: [{ id, heading, name?, summary?, previousSlug? }]` (`src/schemas.mjs`). The registry indexes each as an entry of its own (in `byId`, not `entities`, like branch paths): `:ref` links to the heading's anchor (github-slugger, as Astro assigns it), `::embed` inlines just that heading's section, the Glossary lists it with its old summary, the editor's index has it, and `previousSlug` makes the old page URL redirect to the heading (`[slug].astro`). The validator reports a section whose heading is missing and counts section slugs in URL uniqueness. All sixteen old ids resolve; `rule.scars` is new.
- **Book of Names:** Keeper-bound handling is now a section of `veiled-sources/book-of-names.md` (`rule.book.keeper-bound-handling` names it), including the Serevan `:::secret`; its provenance and design note moved with it. The entry now says it is the Book's Veiled Source profile and links `asset.book-of-names` as the app-tracked Asset; the two ids are distinct records on purpose. (Its old URL `/rules/book-keeper-bound-handling/` no longer exists: a section redirect stays within its entry's area.)
- **Wording fix:** the retained/supplied Weight paragraph now says attention and ritual shape, concentrate or add Resonance to existing Weight and cannot invent it; Cult manifestations require genuine underlying Weight.
- **Protected, now stated explicitly:** reconstruction is a new manifestation at full HP, with restored Identity persisting and previous HP not carrying over; Spill follows Recognition, not safety or Consent; Contained, Stabilized and Anchored are different outcomes and neither is automatically a failure; Keystone limits as a list (meaningful lead, never manufactures truth, no automatic Restoration, cannot replace local evidence).
- **Moved:** Engrams "Under Totality" is now "Stored Engrams Under Totality" in `encounters/the-breach.md` (the EGRESS front).
- **Sidebar:** `docs/veiled/index.md` replaces the Rules chapter with Understanding the Phenomenon, Restoring Truth and Managing Unresolved Weight; Using This Part describes the groups.
- **Link text:** "Source Destruction" → "Rupture" (`bad-maps`, `evin-cloth-toy`, `primer`); "Reconstruction and Resonance Paths" → "Reconstruction and Resonance"; "Identity and Stabilization" → "Recovering and Restoring Identity"; the cloth toy's Scar links `rule.scars`; `corrupted-engram` links the new Engrams entry.
- Tooling: `scripts/directory.test.mjs` expects section terms in the rule directory; JSON Schemas regenerated (`npm run schema`); coverage regenerated (homes follow the merged provenance; 0 unclassified). BOOK-STRUCTURE.md §1 Part III describes the three chapters and sections.
- Checks: validator clean (414 entities); book tests pass (15); GM build 449 pages / 197,049 links, privacy scan 940 files clean; designer build 469 pages / 210,553 links. Redirects, anchors, Quick Reference and The Reading embeds checked in the output.

## 2026-12-01 — Veiled rules: section aliases removed, references rewritten

Supersedes the "Old ids kept" approach in the entry above (user: get rid of the aliases and rewrite the references).

- **Removed:** `sections:` from the rule and Source schemas, the registry's alias entries and their URLs, the per-section redirects in `[slug].astro`, the validator's section-slug check, and the directory test's expectation of section terms. The Glossary now lists the eight entries only.
- **Added:** `section="Heading"` on `:ref` and `::embed` (`remark-colony.mjs`, using `sectionOf` in `registry.mjs`): a link goes to that heading's anchor; an embed inlines only that heading's section, labelled "Page › Heading". The validator reports a `section` that is not a heading of the target entry.
- **References rewritten** (content, `sources/coverage.yaml`, `sources/migration-map.yaml` targets, `scripts/coverage-inventory.mjs` RULES): every `:ref`/`::embed` to an old id now names the new entry plus its heading (for example `{#rule.dispersal-and-the-stabilization-window section="Dispersal"}`); Keeper-bound handling is `{#source.book-of-names section="Keeper-Bound Handling"}`; bare ids in `links:`/`appliesTo:` lists became the new entry ids, with duplicates the merge produced collapsed (`bad-maps`). No old id remains in `src/`, `scripts/`, coverage or the migration map's targets.
- **Kept as names, not references:** the migration map's concept keys (`rule.keystones`, `rule.identity-and-stabilization`, `rule.book.keeper-bound-handling`) and the dated reconciliation records in `sources/*-reconciliation.yaml`; ADVENTURE-BOOK-PLAN.md and the BOOK-STRUCTURE.md status lines are history.
- **Redirects:** each new page lists its predecessors' slugs in `previousSlugs`, so `/rules/dispersal/` etc. redirect to the merged page (its top, not the heading). `/rules/book-keeper-bound-handling/` no longer exists.
- **Coverage:** the inventory script's thirteen "planned" Veiled rule placeholders are gone (those entries exist); coverage regenerated, 0 unclassified. Design notes on the merged entries describe the retirement instead of sections.
- Checks: validator clean (414 entities); book tests pass (15); JSON Schemas regenerated; GM build 449 pages / 197,032 links, privacy scan 919 files clean; designer build 469 pages / 210,530 links. Spot-checked the redirect, Quick Reference and The Reading embeds, and Bad Maps' section links in the output.

## 2026-11-29 — Act I production pass and review fixes

### Tarn's voice and Maelyn's history

- Reworked Tarn's owner with a tough, guarded exterior, patient tenderness and light Cockney delivery using selective th-fronting. Updated his Maelyn relationship summary and dialogue across Duskwood, the Thin Place, the Shape, the Open Door and the Confluence. His care is practical and freely offered; softness does not erase competence or his existing blind spot.
- Added Maelyn and Serevan's former closeness, lingering affection and ideological estrangement to their character owners, with reciprocal GM-only relationship entries. Exact romantic status and dates remain undefined. Their history grants no secret ritual knowledge and does not explain either faction as a private grievance.
- Added a brief, conditional Assembly exchange through a prepared chair, first names and an actual dispute over protection. Tarn asks where Maelyn wants him rather than becoming a jealous rival. Open Door affection and recovery dialogue remain subject to the existing hazard procedures.
- `adventure/sources/tarn-and-maelyn-history.yaml` records the user's direction, authored staging, ownership and validation. No source-export, app-state or mechanical changes; no commits.
- Validation: source-aware check and all 15 documentation tests pass. GM build: 450 pages / 210,353 links, privacy scan clean across 934 files and 262 private snippets. Designer build: 469 pages / 223,821 links. Confirmed the revised profiles and Assembly section render, with reciprocal GM-only estranged relationships and no duplicate character headings.

### Dialogue and performance pass

- **Supplied-text follow-up:** after the user provided the mail monologue, replaced the original roof-repair exchange with a close Colony adaptation in **Perrik and the Mail**. Kept mail, repeated Pépé, the growing frustration and empty-office discovery; Perrik welcomes the outside help and pauses for unscripted Party responses. Updated P1 to addressed correspondence and an old claims-directory slip. The empty claims room is local staging, not a new named character or mandatory route. The previous original-exchange description below records the earlier iteration; the supplied-text version is current.
- Follow-up validation: source-aware check passes; GM build 450 pages / 210,339 links, privacy scan clean across 934 files and 262 private snippets. Confirmed the adapted opener renders and the previous speech is absent. No script or mechanical changes; designer build and regression suite were not repeated for this prose-only follow-up.

- Added distinct delivery guidance to eighteen NPC owners using their recorded Performance Inspiration fields. Celia's warmth, Uldren's understatement, Orlo's literal precision, Miriel's civic energy and Serevan's soft finality now have concrete directions. No new inspiration was invented for Asha's existing placeholder.
- Revised thirty dialogue passages across twenty scene and phase pages, replacing several statements of theme with immediate requests, observations, corrections and practical offers. Preserved required revelation wording, character motives, knowledge limits and mechanical outcomes. Added a Kivren response for a prevented first Incursion.
- Applied the user's updated named Pépé hook: Perrik now opens with an original, interruptible accounting exchange, a real clerk and three authorizations bearing Pépé Sylvya's signature. Updated the opening synopsis, thread summary, prop list and finale callback. The written name is available early; the Lord-Mayor connection, Keeper history and remembered person remain discoveries. This supersedes the earlier anonymous-counterparty restriction.
- Located a reference clip for the requested television scene. The delivered exchange is original material, not a transcript or near-verbatim adaptation. `adventure/sources/dialogue-tone-review.yaml` records the distinction, inspiration mappings and validation.
- Source exports, live app state, encounter mechanics and prior history records remain unchanged. No commits made.
- Validation: source-aware check and 15/15 documentation tests pass. GM build: 450 pages / 210,339 links; privacy scan clean across 934 files and 262 private snippets. Designer build: 469 pages / 223,807 links. Confirmed Perrik's opening and Celia's delivery guidance in the rendered GM edition.

### Narrative continuity and payoff review

- Reviewed all seventeen thread summaries against their scene references, current character profiles, the Reading branches, optional routes and the ending. Recorded seven editorial continuity walkthroughs in `adventure/sources/narrative-continuity-review.yaml`; these are document checks, not playtests or claims of exhaustive recovered history.
- Corrected Kivren's pronoun in the Broken Bell, Tom's obsolete Act II encounter label, and the successful-path Eclipse synopsis timing. Enclosed the Morning After's performance paragraphs within their actual branch labels. Gave Vara a more immediate, character-specific objection in Eclipse.
- Added playable finale exchanges for Evin/Gressa, Marek/Vara, Pépé/Registry, Willow/Miriel and Portia/House. Preserved estrangement, absence, prior resolution and loss. Replaced the ambiguous Sundara fallback with a separate, evidence-dependent cemetery follow-up that grants no automatic revelation or retroactive front result.
- Expanded Promises and Threads with the missing personal callbacks and a live promise record; added a session-level narrative and tone check to Running Investigations, Relationships and Consequences. The guide distinguishes evidence, character knowledge, actual setup, emotional payoff and deliberately open futures.
- Recorded exceptional continuity watchpoints for Vara's availability before Confluence and for loss of both Last Secret bearers. They require adaptation to actual play, not automatic resurrection, custody or Book-handling permission. No source-export, app-state or mechanical-profile changes; no commits.
- Validation: source-aware check and all 15 documentation tests pass. GM build: 450 pages / 210,301 links, privacy scan clean across 934 files and 259 private snippets. Designer build: 469 pages / 223,769 links. Inspected rendered reunion headings and the narrative checklist; confirmed Morning After performance paragraphs belong to their respective parsed branch containers. The narrative review ledger records the results and the limits of document validation.

### Acts II and III production pass

- Expanded all 24 Act II–III scenes and the four Burden phase chapters with preparation, narration, character behavior and dialogue, reveal timing, player intervention and refusal, and persistent consequences. Cross-checked NPC summaries and retained their blind spots, actual availability and branch-specific relationships.
- Added preparation, component inventories and campaign records for both acts. The Act III guide uses the implemented Sessions workflow for deferred goals, direct effects and front outcomes, with no duplicate effects or invented app dashboard. Front contributions are locked at actual finale entry; zero, one or two Memory Frames are supported.
- Added 24 linked scene kits, 12 schematic map briefs and four safe player handouts. Moved the existing Vault player catalog into its handout owner; the hidden matching key stays in the encounter. House clues are revealed by room, and Book preparation conceals future Names. Inventories specify counts, substitutes, board preparation and four finale trays; physical assembly and finished art remain outstanding.
- Recovered bounded history from sixteen relevant chats, including Idea Inbox and prop discussions. `sources/acts-two-three-history.yaml` identifies evidence and superseded proposals. Older turns and attachments were unavailable; exhaustive history recovery is not claimed.
- `sources/acts-two-three-production.yaml` records authored dialogue and new local staging defaults separately from historical decisions. Existing rules, optional routes, actual NPC states, the six Keystones and the ending without an extra test are preserved. No source-export edits, live app changes or commits.
- Validation: source-aware check passes (422 entities, 285 Markdown files); 15/15 documentation tests pass. GM build: 450 pages / 210,280 links, privacy scan clean across 934 files and 258 private snippets. Designer build: 469 pages / 223,748 links. All four new handout downloads exactly match their player-only extraction, with no GM notes or hidden keys. Readiness remains compiled; balance, physical preparation, advancement and treasure allocation still need their table-specific production work.

### Opening chapters as an adventure guide

- Expanded the Results Pending book home, Introduction overview, and campaign summary with a practical adventure profile, player activities, and the purpose of the three-act structure.
- Added Preparing Your Table and PF2e at the Table: materials, character hooks, content discussion, character/player knowledge, modes of play, custom systems, checks, high-level abilities, and preparation for the first Incursion.
- Added a spoiler-free Campaign Invitation handout with a player-only export. Clarified read-aloud, sharing boundaries, clock triggers, reference ownership, and the difference between component specifications and finished props.
- Expanded progression and rewards with six-character encounter-budget examples, opposition review, advancement choices, equipment preparation, and reward accounting. Linked the underlying Paizo and GM Core rules. Kept the advancement schedule and complete treasure allocation open.
- Moved the existing app checklist into the Introduction's Colony Turn chapter, preserving the Act I heading and a forwarding link. Added practical setting guidance for public knowledge, services, institutional access, and travel; extended Veiled preparation sequencing and the Pattern lesson index.
- Preserved individual canonical owners, source exports, live app state, and existing encounter mechanics. `sources/front-matter-production.yaml` records authored guidance, sources, and remaining preparation work. No commits made.
- Validation: source-aware check passes (382 entities, 239 Markdown files); 15/15 documentation tests pass. GM build: 428 pages / 190,668 links, privacy scan clean across 885 files and 260 private snippets. Designer build: 447 pages / 203,548 links. Inspected the new pages' rendered heading structure and the 256-word invitation download; the export contains player prose without GM notes or metadata.

### Characterization and Colony follow-up

- Compared all nine Act I introductions with the seven faction descriptions, relevant character profiles and relationships, narrative threads, Everyday Life and Traditions, and Promises and Threads. Comparison record: `adventure/sources/act-one-characterization.yaml`.
- Added ordinary actions that establish both competence and limitation: Perrik's practical help and recorded leverage; Vara keeping the old map beside its correction; Gressa's merchant competence and neighbours' incomplete care; Kivren's recognizable appearance and skittish curiosity; Kelda's accurate report and continued authority; Serevan's quiet care and unyielding terms.
- Gave Uldren and Celia a brief, conditional domestic exchange; restored Celia's archival blind spot. Changed EGRESS's routing dialogue so Veyra assumes the next procedure while Gressa and the Party retain room to respond. Nix's precision and comfort coexist with confinement. Added Tarn's preparations and hospitality, and Dawn's actual civic work before its political offer.
- Distributed the Colony's customs through usable details and ordinary speech. The Reading revisits established habits without telling the players what to feel. Added a preparation matrix and a small callback record; no invented secret origins, premature identities, compulsory route visits or new mechanics.
- Updated the component list to name Nix as one existing staff marker and to preserve both versions of Vara's map. Character, faction and thread owners, live app state and source exports remain unchanged.
- Validation after characterization: source-aware check passes; GM build 425 pages / 188,014 internal links, privacy scan 877 files / 259 private snippets clean; designer build 444 pages / 200,813 internal links. No mechanical or application code changed in this follow-up; no commits made.

### Initial production pass

- Fixed player-handout closing-fence validation: a shorter fence cannot close a wider player-facing block, and a closing-looking line inside parsed content is not accepted. Added regressions for the reported leak, indented false closers, valid matching/longer fences and CRLF input. The five existing exports remain unchanged.
- Added `condition.old-town-response`, following `goal.answer-the-reckoning` with the migration's zero-Stress stage rows. Updated the review record; no live database state changed.
- Expanded all nine Act I scenes with GM preparation, read-aloud, NPC motives and responses, evidence delivery, intervention/refusal handling, and state to carry forward. Preserved the three Trust opportunities, first-refusal lock, Agency Stance, accepted Reading formula, forced/voluntary stop distinction, and the faction side-choice requirement. Prevented duplicate Trust from repeating the investigation invitation.
- Added `docs/act-1/preparing-act-1.md`, `components.md`, and `campaign-record.md`. The planning template follows GM Design Guide; app instructions use the implemented Sessions workflow and separate live effects from narrative notes.
- Added five schematic map records and nine linked scene-kit inventory records. Encounter pages own keyed layouts. Packing lists specify counts, low-cost substitutes, reveal timing, cue cards, condition/Source trackers and external profile dependencies. No finished map artwork, miniature collection or fabricated prop is claimed.
- Corrected A Life's first-visit reference to the safe Hall display labels instead of the full later Ledger handout. Added practical pacing for the initial records, the EGRESS records investigation, the Duskwood release and the Reading's visible clock.
- Source exports remain unchanged. `sources/act-one-production.yaml` records the role of all twelve sources, twelve freshly retrieved chats (including Idea Inbox), applied decisions and authored staging. History exposes five recent turns per chat with no older cursor; original detailed discussions and attachments unavailable through that interface are not claimed as recovered.
- New staging includes the Bad Maps response in round 3 with Kelda and two guards, default map geometry, a 90-foot gatewright route, a supervised interview/release handoff, and timely Reading observation 30 feet from the lectern. These are defaults subject to actual play, not new universal rules. No encounter stat rebalance or advancement schedule was introduced.
- Validation: source-aware check passes (381 entities, 236 Markdown files); all 15 documentation tests pass. GM build: 425 pages, 187,966 links, privacy scan 877 files / 259 private snippets clean. Designer build: 444 pages, 200,765 links clean. Server suite: 96/96 pass using an ignored LF-normalized copy of current content for the known Windows byte-for-byte round-trip limitation; repository line endings were not globally changed.
- Still required for a table-tested release: assemble the kit, verify actual character levels against the opposition, and playtest. Readiness has not been promoted to closed or validated. No commits made.

## 2026-11-17 — Stages A and B (no app changes)

### What was built

A new Astro + Starlight project at `adventure/`, serving the book at `/docs/`. No files outside `adventure/` changed, apart from this log and the plan.

- **Stack:** Astro 7.3.8, Starlight 0.42.8 and `@astrojs/markdown-remark` 7.3.5, using the `unified()` processor.
  - These are pinned to versions that run on the machine's Node 22.21. Astro 7.4.6 and later need Node 22.23.4 or later.
  - `npm install` prints two engine warnings, for `@astrojs/prism` and `sitemap`. Both are transitive and unused at runtime: Prism isn't used, and the sitemap is skipped because `site` isn't set.
- **Content model** (`src/schemas.mjs`, `src/content.config.ts`):
  - One Zod schema per entity type: creature, npc, location, rule, source (Veiled Source), item, inventory, revelation, clock, handout.
  - Chapters extend Starlight's `docsSchema()` with `canon.concepts`, `readiness`, `inventory` and `revelations`.
  - The canonical ID comes from frontmatter `id`, never from the filename.
- **Portable markup** (`src/lib/remark-colony.mjs`): the plan's "components" are Markdown directives, so plain `.md` works everywhere and the future drawer export can reuse the same plugin.
  - **Blocks:** `:::read-aloud`, `:::player-facing`, `:::secret`, `:::gm-note`, `:::design`, `:::branch[Label]`.
  - **Leaf:** `::clock[Label]{segments=N note="…"}` and `::embed{#id}` (inlines a rule's text, or a creature's stat block plus abilities).
  - **Inline:** `:ref[Text]{#id}`, `:stat{#source.id key=…}`, `:cite[Label]{doc=… anchor=…}`.
- **Derived Veiled values** (`src/lib/veiled.mjs`, `src/lib/pf2e.mjs`):
  - Source DC = the PF2e level-based DC + Class, and Backlash = `C d(2C+2)` mental damage, plus Ward HP, threshold, Bulk and radius.
  - For the Book (Class V, level 15) this reproduces The Burden's block exactly.
- **One stat-block renderer** (`src/lib/statblock.mjs`), shared by Bestiary pages and inline embeds. The drawer export will use it too.
- **Entity pages and indexes:** Bestiary, NPCs, Gazetteer, Rules Reference and Veiled Sources, plus `previousSlugs` redirects.
- **Two builds:**
  - `npm run build` produces the GM build in `dist/`.
  - `npm run build:designer` produces the designer build in `dist-designer/`, local only.
  - The designer build adds the Migration Status page, the 13 source documents rendered **in place from `The Colony/`** with migration banners under the listed headings, provenance panels, `:::design` notes and `:cite` links. The plan said to copy the documents into `adventure/sources/`; I didn't, because a copy would be a second home for every unmigrated fact.
- **Checks that run on every build:**
  - `scripts/validate.mjs` checks: duplicate IDs; ID prefix against type; URL collisions; unknown references in directives and frontmatter; unknown directive names (catches typos like `:::readaloud`); `:stat` keys; `:cite` documents and anchors; provenance heading paths in the source documents; the migration map's targets, statuses and provenance; and, in the built output, every internal link and `#anchor` plus any unresolved reference that was rendered.
  - `scripts/privacy-scan.mjs` (GM build only) fails if `dist/` contains a designer page, designer markup, a link to a designer page, or any sentence from a `design:` field or `:::design` block. It scans HTML, JSON, XML and the Pagefind index.
- **JSON Schema** for every entity type (`npm run schema` writes to `schemas/`). YAML entities carry `yaml-language-server` hints.
- **Theme** (`src/styles/colony.css`): the dark palette mirrors `client/src/styles.scss`, alongside a matching light theme. The header has a "← Colony" link to `/`. On phones, Starlight moves this link into the menu.

### Content added

| File | Notes |
|---|---|
| `veiled-sources/book-of-names.yaml` | Class 5, Source Level 15. Every other value is derived. |
| `rules/book-keeper-bound-handling.md` | **Pilot concept.** Merged from The Veiled, The Burden, Encounters §5 and Creatures (The Book Clock), following the 2026-11-17 ruling. |
| `creatures/kelda-varruk.md` | **Pilot creature.** "Tactical Priority" and the nonlethal-default line moved to The Reading, per the ruling. |
| `npcs/*.yaml` (5), `locations/*.yaml` (2) | Stubs: name, role and provenance only. No invented text. |
| `inventory/book-of-names-prop.yaml` | Fabrication status left blank because it isn't known. |
| `docs/running/how-to-use.md` | Part I stub that demonstrates every marker. |
| `docs/act-1/the-calling.md` | Scaffold compiled from Campaign Outline › Session 1. Read-aloud is marked "to be written" in designer notes. |
| `docs/act-1/the-reading.md` | Representative section compiled from Encounters §5 and Creatures (Trust, Appeal, Book Clock). It embeds the pilot rule and Kelda's stat block. |
| `sources/migration-map.yaml` | Four concepts, all `in-progress`, with per-location provenance and reconciliation notes. |

### Wording deliberately not changed

I briefly generalised "Vara" to "the Keeper" in Kelda's No One Crosses and Protector of the Keeper, then reverted it because it would change canon. It is now recorded as an open question.

### Verification (2026-11-17)

- `npm run build`: 20 pages and 480 internal links valid; privacy scan clean.
- `npm run build:designer`: 35 pages and 912 links valid. Every migration banner anchor resolves to a heading on its source page.
- **Planted errors**, each caught and then removed:
  - duplicate ID;
  - bad provenance heading;
  - unknown block `:::readaloud`;
  - unknown reference;
  - bad `:stat` key;
  - bad `:cite` anchor;
  - broken link and missing anchor in the built output;
  - designer text injected into the GM output.
- **Browser checks** (Playwright with local Chrome, against `astro preview`; the script is not in the repo), all passing:
  - no horizontal scroll at 390 px in light and dark;
  - search finds the rule and the moved Tactical Priority text;
  - search excerpts never contain designer notes or source-only text;
  - Back and Forward across Calling → Reading → Kelda;
  - a `#the-book-clock` deep link survives a reload;
  - unknown URL → 404;
  - `/docs/designer/…` → 404 in the GM build;
  - "Colony" link → `/`.

### Bugs found and fixed while building

- **Directive attributes split IDs.** `{#npc.vara-cairn}` parses as id `npc` plus class `vara-cairn`. `directiveId()` rebuilds the full ID. The validator now walks the same parsed tree as the renderer, so the two can't disagree.
- **The validator's `err()` returned a number,** which unist-util-visit reads as "skip to index", so a sibling directive was silently skipped. `err()` now returns undefined.
- **The project root was taken from `import.meta.url`,** which is wrong inside Astro's bundled page code. `ROOT` is now the nearest folder containing `astro.config.mjs`.
- **The privacy scan normalised only one side of the comparison,** so a single colon defeated a match. Both sides are now reduced to the same form.
- **Astro's content cache** kept stale renders after plugin or entity changes. All scripts now pass `--force`.

### Known limitations and follow-ups

- **Cross-file freshness in dev:** editing an entity doesn't re-render chapters that `:ref` or `::embed` it until `npm run dev` is restarted. Production builds are always fresh because of `--force`. Fixing this properly means a dependency-aware loader (later stage).
- **Repeated headings:** a provenance path that names a repeated heading (The Burden's three "Book of Names — Source 15" blocks) resolves to the first occurrence. Add an occurrence suffix if that matters.
- **Open questions for the user** (also shown on the designer Migration Status page):
  1. Is the Book's Source Level 15 for the whole campaign, including The Reading?
  2. "Reconstruction Threshold" (The Burden) or "Stability Threshold" (The Veiled)?
  3. Are Kelda's No One Crosses and Protector of the Keeper general abilities, or specific to The Reading?

## 2026-11-17 — Running the book alongside the app (dev)

- **`client/proxy.conf.json`:** added `/docs` → `http://localhost:4321` (with `ws` and `changeOrigin`). This is the first change to the app; it only affects `ng serve`.
- **`adventure/scripts/serve.mjs` (`npm run serve`):** builds the GM book and serves `dist/` on port 4321 the way nginx will (`$uri`, `$uri/index.html`, else `404.html`). It watches `src/`, `sources/`, `public/` and `astro.config.mjs` and rebuilds on save, in about 2 seconds including validation and the privacy scan. If a build fails, it reports why and keeps serving the last good build.
- **Ports:**
  - `serve`: 4321 (the proxy target)
  - `dev`: 4322
  - `dev:designer`: 4323
- **"← Colony" link:** points to `/` in built pages and to `http://localhost:4200/` under `astro dev`. Override with `PUBLIC_APP_URL`.
- **Why not proxy `astro dev`:** Astro 7's dev server emits module and style URLs at root paths (`/node_modules/@astrojs/starlight/…`, `/src/styles/…`), ignoring `base`. Through the Angular proxy, those returned 404, which broke search, the menus and the table of contents. Proxying those paths as well would collide with Angular's own dev server.
- **Verified** with `ng serve` and `npm run serve` both on Node 24.22.3:
  - book pages at `localhost:4200/docs/…` with zero failed requests;
  - search works on the app origin;
  - "← Colony" goes to `/dashboard`, and Back returns to the chapter;
  - editing Kelda's AC (36 → 37) updated both her Bestiary page and the stat block embedded in The Reading after one rebuild, and reverting it propagated the same way.
- **Node:** the Angular CLI needs Node 22.22.3 or later. Non-interactive shells on this machine default to 22.21.0, while nvm's Node 24 works.
- **README:** added "With the adventure book" under Dev Mode.
- **Follow-up:** this mostly resolves the earlier "cross-file freshness in dev" limitation. `serve` is always fresh; only `npm run dev` still needs a restart.

## 2026-11-17 — One-command start

New files: `package.json` (workspace root), `tools/dev.mjs`, `.nvmrc` (`24`). The README now has a "Quick Start" section.

- **`npm start`:**
  1. checks Node (22.22.3+ or 24.15+, as the Angular CLI requires) and fails with "Try: nvm use" if it's too old;
  2. runs `npm install` in `client/` (with `--legacy-peer-deps`, as in its Dockerfile) and in `adventure/` if their `node_modules` are missing;
  3. refuses to start if port 4200 or 4321 is already taken;
  4. runs `docker compose up -d` for the API only;
  5. runs `client` `npm start` and `adventure` `npm run serve` together, with `[app]` and `[book]` prefixes, and prints a **Ready** banner once both are up.

  Ctrl+C stops the app and the book. The API container keeps running, as in the existing dev workflow. If either child exits, the other is stopped too.
- **Other scripts:**
  - `npm run start:web`: the same, but without Docker, for an API you run yourself.
  - `npm run stop`: `docker compose down`.
  - `npm run build:book`: the GM book build.
  - `npm test`: client unit tests.
- **Dependencies:** none added. The launcher is plain Node.
- **Verified on Node 24.22.3:**
  - the guard rejects Node 22.21.0;
  - the app, the book (`/docs/act-1/the-reading/`) and the API (`/api/factions`) all return 200 through port 4200;
  - the Ready banner prints;
  - Ctrl+C frees 4200 and 4321, and the API stays up.
- **Bug fixed during testing:** Angular's "Local:" line is wrapped in ANSI colour codes, so the ready-detection now strips them before matching.

## 2026-11-17 — NPC / stat block ownership split

**User rulings:**
- Kelda is a dwarf.
- The NPC entry owns identity and the Bestiary entry owns mechanics.
- Each page links to the other.

**Drift this removes:**
- The name was stored twice and didn't match ("Kelda Varruk" vs "Captain Kelda Varruk").
- The link was stored on both sides (`npc.statblock` and `creature.npc`).
- The Dwarf ancestry was missing from the stat block. The source block in Creatures.md said only "Medium Humanoid".

**Changes:**
- **Schemas:**
  - `npc` gains `title` and `ancestry`, and loses `statblock`.
  - `creature.name` is now forbidden when `npc:` is set, and required otherwise.
  - `creature.variant` labels the different stat blocks of one person.
  - All entity schemas are now `.strict()`, so unknown fields fail the build. Zod used to drop them silently.
- **`viewOf()` in the registry:** a linked stat block displays the NPC's full name (title plus name) and puts the NPC's ancestry first in its traits. The remark plugin (`:ref`, `::embed`), the stat-block renderer, entity pages and index pages all use it.
- **NPC pages** list their stat blocks by reverse lookup, e.g. "Stat block: Creature 13 in the Bestiary". Bestiary pages keep "NPC profile: …".
- **Validator rules:**
  - an NPC must not have `statblock:` or any stat field;
  - a linked stat block must not have `name:` or repeat the ancestry trait;
  - if a person has several stat blocks, each needs a `variant:`.
- **Content:**
  - all five NPCs have `ancestry` from Character Briefs: Perrik Goblin, Vara Human, Uldren Human, Serevan Elf, Kelda Dwarf;
  - Kelda gets `title: Captain`;
  - her stat block loses `name`;
  - the migration map records the ruling and adds Character Briefs as provenance for her ancestry and title.
- **Side effect:** Uldren's source block also omits his ancestry trait ("Medium Humanoid"). When his stat block is migrated, Human is derived the same way.

**Verified:**
- Kelda's NPC page shows "Captain Kelda Varruk · Ancestry: Dwarf" and links to `/docs/bestiary/kelda-varruk/`.
- Her Bestiary page and the embed in The Reading both show "Captain Kelda Varruk · Creature 13 · Medium Dwarf Humanoid" and link back to the NPC page.
- Planted violations were each caught and removed: name on a linked stat block, a repeated Dwarf trait, two stat blocks with no variants, `ac` on an NPC, and an `acc:` typo (rejected by the strict schema at build).

**Unexplained:** one rebuild straight after the deliberately failed `acc:` build reported 6 validation problems, and I didn't capture their text. I couldn't reproduce it: three further clean builds passed, including the exact failed-then-rebuild sequence. If it happens again, the validator output will show what it was.

## 2026-11-17 — Characters: one store in content files (steps 1–2)

**Decisions** are recorded in `ADVENTURE-BOOK-PLAN.md` §9:
- content files are the single store, tracked in git, and the app reads and saves through its API;
- the whole character lives there, including starting values;
- NPCs read "<Ancestry> <Class> <Level>", and "Creature" is reserved for entities that are not NPCs.

**Ruling 3, applied:**
- `kind` is removed from the creature schema.
- A linked stat block has no `level` of its own (unless it's a `variant`). Level and class live on the character.
- The header is derived: Kelda's stat block now reads **DWARF FIGHTER 13** in the Bestiary and in The Reading, and the app's "Level 11" is replaced.
- The validator requires `class` and `level` on any NPC that has a stat block.

**Step 1: character schema** (`src/schemas.mjs`):
- `npc` and `pc` share one full character schema:
  - **identity:** title, role, ancestry, heritage, class, background, level, gender, pronouns, age, aliases, portrait, narrative tier, origin (prepared or improvised);
  - **`start:`:** faction, social class, location, state, instability, reaffirmed faction, value vector (must sum to 1), belief overrides, doubt, conviction, pressure, influence, impressionable.
- Profile and detail text are `##` sections in the Markdown body. Public sections are wrapped in `:::player-facing`.
- A new `pcs/` type was added, with no book pages.
- I confirmed the `Characters` table holds starting state: the server only writes it from the edit forms, and play is replayed from events.

**Step 2: merge tool** (`scripts/merge-characters.mjs`, run as `node --no-warnings scripts/merge-characters.mjs`):
- **Reads:** `colony-data/colony.db` (read-only, through `node:sqlite`, no new dependency), `Character Briefs.md`, and the book's NPC entries.
- **Writes:** `staging/characters/` (git-ignored): 49 NPC files and 1 PC file, `id-map.yaml` (app GUID → canonical ID, for the link rows at the switch) and `MERGE-REPORT.md`.
- **Precedence:** the book's entries, then Character Briefs, then the app.
- **How differences are classified:**
  - "same" after normalising quotes, emphasis, bullets and whitespace;
  - "kept the longer version" when one value contains the other, so nothing is lost;
  - "conflict" otherwise, which is listed for a decision.
- **Every file is validated** against the Zod schema.
- **Result:** 50 characters, **21 conflicts to decide**, 22 kept-longer, 0 invalid. Three characters exist only in Character Briefs: Silas Venn, Willow Stoutfoot and Portia Harthwright.

**Notable conflicts:**
- **App edits that look like later rewrites:** Serevan's Overview, Personality, Narrative Role and Relationship to the Ritual; Kivren's Methods; Perrik's Motivation.
- **Ages:** Serevan 230 or 260; Veyra 51 or 41.
- **Nine roles worded differently,** e.g. "Shattered Instigator" vs "Shattered Field Operative", or "The Keeper's Father" vs "Civic Surveyor".

**Caveat:** the "book" precedence for Perrik, Serevan and Vara's `role` comes from stubs I created from the briefs, not from your rulings. For Vara, "The Keeper — newly Called" is my own wording, taken from Campaign Outline.

**Not changed:** `src/content/`, the app and the database. Steps 3 and 4 (the API's file store, parallel read, then switch) haven't started.

### Conflict resolutions (user, 2026-11-17)

The decisions live in `adventure/sources/character-merge-resolutions.yaml`, and the merge tool applies them on every run.
- **How a resolution works:** it names a source (`book`, `brief` or `app`), says `keep` (precedence), or gives consolidated `text`.
- **Stale resolutions** (ones that no longer match a conflict) are listed in the report.

The decisions:
- **Kivren:** keep the app for role ("Shattered Field Operative") and Methods.
- **Marek:** keep the app's role ("Civic Surveyor").
- **Tarn:** keep the app's role ("Cult Roadwarden").
- **Vara:** keep the brief's role, "The Keeper". The book's stub `npcs/vara-cairn.yaml` was updated to match, replacing my wording "The Keeper — newly Called".
- **Serevan:** where descriptions differ, combine them. I wrote consolidated text for Overview (identical content), Personality (adds "compassionate" and keeps the brief's paragraph about his fear), Narrative Role (the app's branch framing plus the brief's "not defending a lie" and the consequences of his defeat; the second "genuinely works" is dropped as a repeat) and Relationship to the Ritual (adds "meaningful"). His role and age are not descriptions, so they keep the suggested values ("His Prominence", 230).
- **Everything else:** keep the suggested value.

**Result:** 0 open conflicts, 21 resolved, 0 stale.

### Next stages (from the plan)

- **C:** finish the pilot migrations once the open questions are answered.
- **D:** generated Inventory, Continuity and Readiness pages.
- **E:** reference JSON export.
- **F onward:** app integration (`BookRef`, `/ref/:id`, drawer, Docs navigation), state persistence, hosting, conformance pilot.

## 2026-11-17 — Characters step 3: parallel read path in the API

The app still reads and writes characters in the database. Nothing it does has changed.

### New code

| File | What it does |
|---|---|
| `server/Services/Canon/CanonCharacter.cs` | The character-file model: identity, `start:` and sections |
| `server/Services/Canon/CanonText.cs` | A slug function that matches github-slugger, plus the same text normalisation the merge tool uses |
| `server/Services/Canon/CanonCharacterReader.cs` | Parses the frontmatter (YamlDotNet 18.1.0, added to the server) and the `##` sections (`:::player-facing` means Public). Reports a bad file instead of throwing. |
| `server/Services/Canon/CharacterParity.cs` | Compares each database row with its file, field by field: identity, every `start:` value (exact, including doubles), the 13 profile sections, and each detail section with its audience. Differences listed in `expected-differences.json` are counted, not reported. Duplicate headings are reported. |
| `server/Controllers/CanonController.cs` | `GET /api/canon/characters` (the parsed files) and `GET /api/canon/characters/parity` |
| `server.Tests/CanonCharacterTests.cs` | 10 tests: parsing, slugs checked against keys from the JavaScript side, normalisation, bad files, and parity (clean, unexpected, expected, stale, audience, missing on either side) |

### Configuration

- **`Canon:CharactersPath`:** defaults to `../adventure/staging/characters`.
- **`docker-compose.yml`** mounts `./adventure/staging/characters` read-only at `/app/canon/characters`. At the switch, this becomes `adventure/src/content`, read-write.
- **`tools/dev.mjs`** now runs `docker compose up -d --build`. Before this, `npm start` never rebuilt the API image, so server changes didn't reach the running API.

### Merge tool changes this step required

- **Starting values are written as exact doubles,** not rounded to four places. Rounding would have changed the simulation's inputs at the switch.
- **New output, `expected-differences.json`:** the fields whose final value intentionally differs from the app.
- **`id-map.yaml`** now records section renames (app detail key → file section key).
- **Briefs are also matched through app aliases and brief titles.** The app's "The Observer" (alias "Silas Venn") had become two files; it's now one, `npc.silas-venn`. The merge produces 49 characters (was 50).
- **Brief parsing fix:** Tomlin Cobb's heading in Character Briefs is `# Groundskeeper - Tomlin Cobb` (level 1, not level 2). His whole brief had been merged into Miriel Stoutfoot's file. An H1 in "Title - Name" form now starts a character; any other H1 ends one. Character Briefs itself is unchanged.
- **Duplicate section headings** in a merged character now count as invalid.

### Verification

- **Parity against a copy of the database** (API on port 5083), then against the **live** database through the Docker API: files 49, compared 47 of 47, 2,211 fields, 91 expected differences, **0 unexpected**. Nothing is missing on either side and no expected difference is stale. Files with no app record: Portia Harthwright and Willow Stoutfoot, both one-line brief entries.
- **Tests:** server `dotnet test` 45 of 45 (was 35 of 35); client `npm run test:unit` 228 of 228, including the replay goldens.
- **Not this change:** the build warns about known vulnerabilities in `Microsoft.OpenApi` 2.0.0 and `SQLitePCLRaw.lib.e_sqlite3` 2.1.11. Both were already in the server.

### Open

**9 merge conflicts the fixes uncovered,** listed in `staging/characters/MERGE-REPORT.md`:
- **Silas Venn / The Observer:** name, role, Overview, The Manor.
- **Tomlin Cobb:** age, Blind Spot, Narrative Role, Performance Inspiration, and The Name.

## 2026-11-17 — Last merge conflicts resolved; server vulnerabilities fixed

### Resolutions (user)

Recorded in `adventure/sources/character-merge-resolutions.yaml`:
- **Silas Venn:** name "Silas Venn" (from the brief), aliases `[The Observer]`, role "GM Stand-in". The small wording differences in Overview and The Manor are ignored, so the suggested values are kept.
- **Tomlin Cobb:** the brief's version for age (82), Blind Spot, Narrative Role, Performance Inspiration, and The Name.

**Merge tool change:** a resolution now applies to any field it names, whether or not that field was a conflict (Silas's aliases weren't one). Resolutions can also give a non-text `value:`, such as a list.

**Result:** 0 open conflicts, 31 resolved, 0 stale. Parity on the live database: 47 of 47 characters, 2,211 fields, 92 expected differences, 0 unexpected.

**Noticed, not changed:** the app has Silas's ancestry as "Human?", with the question mark. It has been carried into his file as it stands.

### Vulnerabilities

Both projects had high-severity indirect dependencies:
- `Microsoft.OpenApi` 2.0.0 ([GHSA-v5pm-xwqc-g5wc](https://github.com/advisories/GHSA-v5pm-xwqc-g5wc), fixed in 2.7.5);
- `SQLitePCLRaw.lib.e_sqlite3` 2.1.11 ([GHSA-2m69-gcr7-jv3q](https://github.com/advisories/GHSA-2m69-gcr7-jv3q), affects versions up to 2.1.11).

**Fix:** patch updates within .NET 10. I used 10.0.14 (released 25 October), which has been out for three weeks. 10.0.15 (10 November) is newer but adds no further fix for these two.

| Package | Before | After | Pulls in |
|---|---|---|---|
| `Microsoft.AspNetCore.OpenApi` (server) | 10.0.3 | 10.0.14 | `Microsoft.OpenApi` 2.12.2 |
| `Microsoft.EntityFrameworkCore.Sqlite` (server and tests) | 10.0.9 | 10.0.14 | `SQLitePCLRaw.*` 2.1.13 |
| `Microsoft.EntityFrameworkCore.Design` (server) | 10.0.9 | 10.0.14 | — |

**Verified:**
- `dotnet list package --vulnerable --include-transitive` reports "no vulnerable packages" for both projects.
- The build succeeds with no NU1903 warnings.
- `dotnet test`: 45 of 45.
- The Docker image rebuilds. The API serves `/api/characters` (47) and `/openapi/v1.json` (200), and parity is clean.

**Restore note:** the company NuGet feed `tylertech.jfrog.io` returned 403, which makes `dotnet restore` fail outright. I restored once with `--source https://api.nuget.org/v3/index.json`, leaving the NuGet configuration unchanged. The Docker build restores from nuget.org and isn't affected. The remaining NU1900 warning only means the vulnerability check couldn't query that feed.

## 2026-11-17 — Public package feeds only (user)

**Ruling:** this project must not use the company package feed (`tylertech.jfrog.io`). It was configured user-wide in `~/.nuget/NuGet/NuGet.Config`, which wasn't changed. Project-level config now overrides it:

- **`nuget.config` (repo root):**
  - `<clear />` drops every inherited source, leaving nuget.org as the only one;
  - `packageSourceMapping` pins every package to nuget.org;
  - it covers `server/` and `server.Tests/`, as `dotnet nuget list source` confirms from both;
  - the Docker build context is `./server` with no user config, so it already used nuget.org only.
- **`.npmrc`** with `registry=https://registry.npmjs.org/`, in the repo root, `client/` and `adventure/`. npm reads project config only from the folder that holds the `package.json`, so each package needs its own. All three were already on npmjs, and their lock files resolve only from `registry.npmjs.org`. This pins it.

**Verified:**
- a plain `dotnet restore` (no `--source`) succeeds;
- the NU1900 "unable to load service index" warning is gone;
- `dotnet test`: 45 of 45;
- `npm config get registry --location=project` shows npmjs in all three packages.

This replaces the one-off `--source` workaround described in the previous entry.

## 2026-11-17 — Package updates

**Policy:**
- Updates stay within each package's current major version.
- Each package goes to the newest release that is at least 14 days old. Security fixes are the exception.
- Major versions are held for a decision.
- Everything comes from public feeds only (see the previous entry).

### Client (`client/`)

| Package | Before | After |
|---|---|---|
| `@angular/*` framework (common, compiler, compiler-cli, core, forms, platform-browser, router) | 22.0.1 | 22.2.4 |
| `@angular/cli`, `@angular/build` | 22.0.1 | 22.2.5 |
| `@ngrx/*` (store, effects, operators, signals, store-devtools) | 21.1.1 | **22.0.1** |
| `@analogjs/vitest-angular` | 2.6.0 | 2.9.5 |
| `vitest`, `@vitest/coverage-v8` | 4.1.8 | 4.1.12 |
| `chart.js` | 4.5.1 | 4.6.1 |
| `ngx-vflow` | 2.6.0 | 2.7.0 |
| `prettier` | 3.8.4 | 3.9.10 |
| `tslib` | 2.8.1 | 2.9.1 |
| `d3-drag`, `d3-selection`, `d3-zoom` | 3.0.0 | 3.0.1 |
| `@types/d3-selection`, `@types/d3-zoom`, `@types/leaflet` | — | 3.0.12, 3.0.9, 1.9.22 |
| Indirect: `undici`, `browserslist`, `baseline-browser-mapping` | | Fixed versions, via `npm audit fix` (not `--force`) |

**About NgRx 22:** it is NgRx's release for Angular 22; the app had been running NgRx 21 on Angular 22. I updated it with `ng update`, which applies NgRx's code migrations. None were needed: no source files changed.

**Verified:**
- `npm run test:unit`: 228 of 228, before and after.
- The development build compiles cleanly.
- **Browser check against the live API:** no console or page errors on any of the 12 main screens.
  - Real data renders: characters, goals, Assets, sessions and narrative.
  - Kelda's detail page shows her profile.
  - The Relationship Rules chart draws on chart.js 4.6.1.
  - The dashboard's timeline charts can't be checked yet: the campaign has no session history, so they don't appear.

**Problem that predates this update:** `npm run build` (the production configuration, which `docker-compose.full.yml` uses) **was already failing before any update**. It fails on Angular's size budgets: the initial bundle is 1.34 MB against a 1 MB limit, and six component stylesheets are over their 8 kB limit. The failures are the same before and after the update. This needs a decision: raise the budgets in `angular.json`, or slim the stylesheets and bundle. I haven't changed it.

**Note:** npm 11 holds back package install scripts until they're approved (`npm install-scripts approve`). `esbuild` and `fsevents` are held. The build doesn't need them: esbuild uses its platform-specific package.

### Book (`adventure/`)

| Package | Before | After |
|---|---|---|
| `astro` | 7.3.8 | 7.4.7 |
| `js-yaml` | 4.1.1 | 4.3.2 |
| `hast-util-to-html` | 9.0.5 | 9.0.6 |
| `mdast-util-directive` | 3.1.0 | 3.2.0 |
| `mdast-util-from-markdown` | 2.0.2 | 2.1.0 |
| `unist-util-visit` | 5.1.0 | 5.2.0 |

- **Astro 7.4** needs Node 22.23.4 or later. I had held it at 7.3 for the machine's default Node 22.21. The workspace now standardises on Node 24 (`.nvmrc`), and the Angular CLI already needs 22.22.3 or later, so that reason is gone.
- **7.4.7** is the smallest release that fixes GHSA-r3h5-4585-7x3w. That flaw is in the `@astrojs/node` server adapter, which this static book doesn't use.
- **`js-yaml` 4.3.2** fixes four quadratic-CPU advisories (GHSA-h67p-54hq-rp68 and three others).
- **Starlight stays at 0.42.8:** 0.43 is a minor release in the 0.x series, which can break, and it's only four days old.

**Verified:**
- Both builds pass, with validation and the privacy scan clean.
- All 17 browser checks on the GM build pass (phone layout, search, privacy, history, deep links, 404s).
- The merge tool still produces 49 characters with 0 conflicts.
- With `npm start` on the updated packages: app, book (search included) and API return 200 through port 4200, with no failed requests.

### Security status after the update

- **.NET:** no vulnerable packages.
- **npm, both projects:** the only remaining root advisory is **`picomatch` ≤ 4.0.7** (GHSA-fc5q-39xc-vjpf, ReDoS through repeated extglobs).
  - No fixed version exists yet: 4.0.7 is the newest.
  - It's build-time only (Vite, Angular's builder, Astro), and it only matches patterns from our own config.
  - The other "vulnerable" entries in `npm audit` are packages that depend on it.
  - Re-check when picomatch publishes a fix.

### Held: major versions to decide

- **.NET 11:** EF Core 11, AspNetCore.OpenApi 11. This needs the .NET 11 SDK and runtime images; this machine has the 10.0 SDK.
- **Server test tooling:** Microsoft.NET.Test.Sdk 18, xunit.runner.visualstudio 4, coverlet.collector 10.
- **Client:** TypeScript 7 (check whether Angular 22 supports it first), Vitest 5 and coverage-v8 5, jsdom 31, ng2-charts 11.
- **Book:** Starlight 0.43, js-yaml 5.

## 2026-11-17 — Loose ends, then the switch: characters live in content files

### Loose ends (user rulings)

1. **Production budgets raised** (`client/angular.json`):
   - initial bundle: warning 1.5 MB, error 2 MB (was 500 kB / 1 MB);
   - component styles: warning 24 kB, error 32 kB (was 4 / 8 kB).

   `npm run build` now succeeds. The only remaining warnings are about CommonJS modules (leaflet, leaflet-draw, polylabel), which were already there.
2. **The Book's Source Level is 15 throughout the campaign.** Recorded in the migration map and the Source entity.
3. **Kelda's No One Crosses and Protector of the Keeper are, for now, her general abilities.** They stay on her stat block as written.
4. **Kivren's Methods:** "identifed" is corrected to "identified", as a resolution `text:`. **Silas's ancestry:** "Human?" becomes "Human", as a resolution `value:`.

**Still open:** "Reconstruction Threshold" or "Stability Threshold".

### The switch (ADVENTURE-BOOK-PLAN.md §9, step 4)

#### Content

- 48 NPC files and 1 PC file from the final merge are now in `adventure/src/content/npcs/` and `pcs/`, replacing the 5 stub entries. They are tracked by git from here on.
- The book builds all of them: 63 pages in the GM build and 78 in the designer build. Validation and the privacy scan are clean.

#### Server

| File | Change |
|---|---|
| `Services/Canon/CanonCharacterStore.cs` | **New.** The single store. Loads `npcs/` and `pcs/` and rescans every 300 ms, so outside edits are picked up. A broken file keeps its last good version and is reported. **Writes:** edit the YAML in place, so fields the app doesn't own (title, provenance, design, status, unknown keys) survive; keep the merge tool's key order; validate against `adventure/schemas/<kind>.schema.json` (JsonSchema.Net 9.6.0) plus the values-sum rule; refuse if the file version changed since it was read; write atomically (temp file, then rename). |
| `Services/Canon/CanonCharacterMapping.cs` | **New.** Maps `Character` to the file and back. Lists the 32 file-backed properties. Snapshots each character "as loaded", so edits EF can't see are still detected. `CanonMaterializationInterceptor` fills every character as EF loads it, so the controllers, the simulation and ChampionRules work unchanged. |
| `Services/Canon/CanonSections.cs` | **New.** Maps profile fields to fixed `##` sections, and detail sections to `CharacterDetail` (id `<characterId>~<key>`; Public is wrapped in `:::player-facing`). |
| `Services/Canon/CanonLinks.cs` | **New.** `GuardSwitch` refuses the migration unless the files exist and every row is in the link map. `Backfill` sets `CanonId` from `adventure/staging/characters/id-map.yaml`. |
| `Models/Character.cs` | Adds `CanonId` (column) and `CanonVersion` / `CanonMissing` (not mapped). |
| `Models/CharacterSectionReveal.cs` | **New** table: section key revealed at the table (play state). |
| `Data/AppDbContext.cs` | File-backed properties are ignored as columns, and the profile and detail tables are gone. `SaveChangesAsync` marks characters with file-backed changes as Modified, runs the live lock, then writes files **before** the database commit. A file is deleted only with its last link; a missing file is never written. |
| `Services/SimulationGuard.cs` | **Live lock:** file-backed properties are compared with the file. For a detached update with no `CanonId`, the link is taken from the row. |
| `Controllers/CharactersController.cs` | Sorts by name in memory. On update, `CanonId` comes from the database. |
| `Controllers/CharacterNarrativeProfileController.cs`, `CharacterDetailsController.cs` | Rewritten on the store, with the same API shape. Revealed is kept in the database. |
| `Controllers/CanonController.cs` | Parity is replaced by `GET /api/canon/status` (paths, load errors, missing files) and `GET /api/canon/characters`. `CharacterParity` was removed. |
| `Controllers/CampaignsController.cs` | **Delete:** removes this campaign's links and reveal flags, never the files. **Import skips characters** and says so, because an import re-maps faction ids, which one shared file can't hold. This returns at step 5. |
| `Data/SeedData.cs` | A fresh database links to existing character files; with no files, it seeds the defaults as before. |
| `Program.cs` | Registers the store and the interceptor. Maps conflicts to 409 `canon-conflict` and schema failures to 400 `canon-invalid`. Startup order: GuardSwitch → Migrate → Backfill → Seed. |
| `Migrations/20261117210133_CanonCharacterStore.cs` | Drops 32 columns and the two tables, adds `CanonId` with an index, and creates `CharacterSectionReveals`. **Hand-corrected:** EF had generated `RenameColumn(Summary → CanonId)`, which would have put every summary into the link column. It now drops Summary and adds CanonId. |

- **Tooling:** `dotnet-tools.json` adds `dotnet-ef` 10.0.14 as a repo-local tool.
- **Docker:** both compose files mount `./adventure` at `/app/adventure` read-write, with `Canon__ContentPath`, `Canon__SchemaPath` and `Canon__LinkMapPath`.
- **Merge tool retired:** `scripts/merge-characters.mjs` now exits with a message, since the database no longer has character columns.

#### Tests

- `server.Tests`: 51 of 51.
  - New: `CanonCharacterStoreTests`, 9 tests covering create and read, tracked edits, keeping fields the app doesn't own, outside-edit conflict, schema refusal, the live lock on `start:` values, shared-file delete, missing files, and the section round trip.
  - `TestCanon` provides a temporary store, validated against the real schemas.
  - `ChampionRulesTests` and `SimulationGuardTests` now use it.
- Client: 228 of 228.

**Bugs found while testing:**
- A tracked character whose file was missing had no snapshot, so an edit to it was silently dropped. It's now refused.
- A detached update with no `CanonId` skipped the live lock and would have created a duplicate file. The link is now taken from the row.

#### Verification

1. **Baseline** captured from the live API before any code change: 47 characters, 21 profiles, 26 detail rows.
2. **Rehearsal** on a copy of the database and a scratch copy of the content:
   - the guarded migration ran and linked 47 of 47;
   - before against after across 2,258 fields: the **92 intended merge differences**, plus one format normalisation (Evin's aliases, "The Child; Former Keeper" becomes "The Child, Former Keeper");
   - write paths through the API, 11 of 11: PUT to file; book-owned fields kept; outside edit then stale PUT gives 409 with the file untouched; level 99 gives 400; detail create (player-facing), update (Revealed in the database), reorder and delete; profile upsert; character create (new file) and delete (file removed);
   - an API-written file builds in the book.
3. **Live:** backed up `colony-data/colony.db.bak-pre-canon-20261117150533` (47 characters and 21 profiles, verified), then `docker compose up -d --build`.
   - The migration applied and linked 47 of 47.
   - The same comparison gave the same result (92 intended, 1 normalisation).
4. **End to end with `npm start`:**
   - an edit through the app's origin reached the file, the book showed it about 2 seconds later, and the app's character page showed it with no errors;
   - reverting gave a byte-identical file.

#### Known limits and follow-ups

- **Shared canon:** campaigns that link the same file share its starting values. Campaign import of characters is off until factions are files too (step 5).
- **Section saves** (profile and details) are last-write-wins at section level: the file is re-read at write time and only the sections change. Whole-character saves are version-checked.
- **One batch, several characters:** in a single save that touches several characters, files are written before the database commit, so a failure partway through can leave earlier files written.
- **Characters not in the campaign:** Portia Harthwright and Willow Stoutfoot are canon files with no link in this campaign.
- **Leftovers:** `adventure/staging/` and `Canon__LinkMapPath` are now only needed for database copies made before the switch. They can be retired.

---

## 2026-11-17: Stability Threshold; factions, Assets and locations move into files

### Ruling: "Stability Threshold"

The user chose **Stability Threshold** (The Veiled). The Burden's and Creatures' "Reconstruction Threshold" is retired.
- The book already used Stability Threshold.
- The open question is closed in `book-of-names.yaml` and `sources/migration-map.yaml`.

### Ruling: every other entity into files

Factions, Assets and locations now live only in `adventure/src/content/{factions,assets,locations}/*.yaml` (ADVENTURE-BOOK-PLAN.md §10). The app reads and saves them through the same store as characters.

#### Book

| File | Change |
|---|---|
| `src/schemas.mjs` | New `faction` and `asset` schemas, and `location` extended. Character `start:` references must be canonical IDs. The shared `values` vector check moved into one place. |
| `src/lib/registry.mjs`, `astro.config.mjs` | New Factions and Assets appendix sections. |
| `src/pages/[section]/[slug].astro` | Pages for each new type. A faction page shows its identity table, origin and history, GM notes, Assets and notable members. An Asset page shows its controller and location. A location page shows its parent, Asset, places within and Assets there. |
| `scripts/validate.mjs` | Checks that every reference between files resolves (dotted paths such as `start.faction`). |
| `scripts/merge-entities.mjs` | New: one file per database row, plus the character reference rewrite, into `staging/entities/` with `id-map.yaml` and `MERGE-REPORT.md`. Now retired: it exits because the columns are gone. |

#### Merge decisions

- **Sources:** the app database is the only structured source. No source document has per-faction, per-Asset or per-location entries.
- **Data checks:** the live data had no dangling references, no duplicate names, and every value vector summed to 1.
- **House of Abiding:** merged into the existing book stub. The book's ID, slug, status and provenance were kept, and the app's description became its summary.
- **Ritual Chamber:** the book stub's summary was kept under the standing policy that book entries win: "Beneath the Monument of the First Keeper, reached through the Memorial Building and down a spiral stair." The app's "A hidden chamber where the Reading is performed." is replaced. **This is the only value that changed.**
- **Character files:** 46 of 49 had their `start:` references rewritten from app IDs to canonical IDs. No other byte changed.

#### Server

| File | Change |
|---|---|
| `Services/Canon/CanonStore.cs` | Renamed from `CanonCharacterStore` and now holds five kinds: npc, pc, faction, asset, location. A miss rescans once, so a file created within the 300 ms scan window is found. |
| `Services/Canon/CanonEntityMapping.cs` | New. One field table per type maps each property to a dotted path in the file. Unchanged values keep their YAML node, so their quoting survives. |
| `Services/Canon/CanonYaml` (in the same file) | New. Shared scalar styling: literal blocks for multi-line text, and double quotes where YAML needs them (matching js-yaml). Characters use it too. |
| `Services/Canon/CanonRefs.cs` | New. Translates canonical IDs to and from row IDs per campaign. It loads with a raw query on the context's own connection, so it works during materialisation. |
| `Services/Canon/CanonMapping.cs` | New. Dispatches for all four types, holds the snapshot change detection, and contains the generic materialisation interceptor. |
| `Models/ICanonEntity.cs` | New. Implemented by Character, Faction, Asset and Location; the last three gain `CanonId`, `CanonVersion` and `CanonMissing`. |
| `Data/AppDbContext.cs` | Ignores the file-backed properties for all four types. The save first gives every entity its link (so references between new rows resolve), then writes the files. |
| `Services/SimulationGuard.cs` | The live lock compares against the file for any file-backed type. |
| Controllers | Sorting and filtering on file-backed fields now happen after loading (Factions, Assets, Locations, Relationships, the Asset/location sync). PUT takes the file link from the row. Create always makes a new file. |
| `Controllers/CampaignsController.cs` | Import re-enabled for characters, and it links instead of copying. |
| `Controllers/CanonController.cs` | `/api/canon/status` covers every kind. |
| `Services/Canon/CanonLinks.cs`, `Program.cs` | Guard and backfill for the second switch. It refuses unless every row has a file through `staging/entities/id-map.yaml` and the character files already use canonical references. |
| `Data/SeedData.cs` | A fresh database links to every file when files exist. |
| `Migrations/20261117225526_CanonEntityStore.cs` | Drops 51 columns and adds `CanonId` with indexes. **Hand-corrected again:** EF had scaffolded `RenameColumn` for `Locations.ParentLocationId`, `Factions.Summary` and `Assets.StatusActorFactionId` into `CanonId`. These are now drop plus add. |
| `docker-compose.yml`, `docker-compose.full.yml` | Add `Canon__EntityLinkMapPath`. |

#### Bugs found while testing (latent for characters too)

- **Value-sum check crash:** the check crashed on whole numbers (`agency: 0`). A character with `stability: 1` would have hit it.
- **Spurious `start:` block:** a character file without `start:` gained one on any app save.
- **Single quotes:** new values that needed quoting were written in single quotes, unlike the rest of the files.

#### Tests

- **Server:** 65 of 65.
  - New: `CanonEntityTests`, 14 tests covering:
    - canonical references in, row IDs out;
    - refusing an app ID in a file;
    - the live lock on a faction baseline, with prose staying editable;
    - a detached update keeping book-owned fields;
    - delete;
    - two campaigns sharing files;
    - every content file surviving an unchanged app save byte for byte (`CANON_TEST_CONTENT` points it at another folder);
    - schema enums matching the C# enums.
- **Client:** 230 of 230.

#### Verification

1. **Baseline** captured from the live API before any change: 11 factions, 31 Assets, 37 locations, 47 characters with profiles and details, 49 relationships, 53 goals, 2 maps.
2. **Rehearsal** on a copy of the database and a scratch copy of the content:
   - the guarded migration linked 11, 31 and 37 of 11, 31 and 37;
   - before and after matched across **5,532 values**, list order included, except the one Ritual Chamber summary;
   - write paths, 15 of 15:
     - re-saving all 126 entities unchanged left every file byte-identical;
     - a prose edit changed exactly one line, and reverting it gave a byte-identical file;
     - reference edits wrote canonical IDs;
     - the location/Asset sync worked through both files;
     - create and delete (including "The" being dropped from IDs);
     - 409 on an outside edit;
     - 400 on an invalid tier;
     - a character faction edit;
   - import into a second campaign linked 58 entities with no file writes, references resolved to that campaign's rows, the live lock refused a Momentum change and allowed prose, and deleting the campaign left every file intact.
3. **Live:** backed up `colony-data/colony.db.bak-pre-entities-20261117170141` (11, 31, 37 and 47 rows verified), copied the staged files into `src/content`, then `docker compose up -d --build`.
   - The migration linked every row.
   - Same comparison: 5,532 values, the one intended difference.
4. **End to end with `npm start`:**
   - a motto edit through the API reached the file, the book showed it within about 6 seconds, and the app's faction page showed it with no console errors;
   - the locations map renders all 76 placements;
   - reverting gave a byte-identical file.
5. **Book:** GM build validates 132 entities and the privacy scan is clean. The designer build checked 4,194 links in 157 pages.

#### Known limits

See ADVENTURE-BOOK-PLAN.md §10. Goals remain in the database.

---

## 2026-11-17: Goals into files; Asset location merged into the location

### User rulings

- **Ritual Chamber:** keep the book's summary. No change.
- **Goals:** convert them to files too. See ADVENTURE-BOOK-PLAN.md §11.
- **Asset location:** merge it into the location. An Asset that a location stands for no longer stores its own location (ADVENTURE-BOOK-PLAN.md §10).

### Changes

| Area | Change |
|---|---|
| Book schema | New `goal` schema, with Effects whose IDs are canonical. The Asset `start.location` comment explains the merge. |
| Book registry | An Asset's view derives `location` (and `place`) from the location that stands for it. A new Faction Goals section. |
| Book pages | Goal pages show faction, priority, visibility, Act, champion, target and Effects in words. Faction pages list their goals. Asset and location pages use the derived location. |
| `scripts/validate.mjs` | Checks goal references, including the IDs inside Effects. Refuses `start.location` on an Asset that a location stands for. |
| `scripts/merge-goals.mjs` | New. Writes 53 goal files and removes `start.location` from the 11 linked Assets that had one, after checking each equals the location's parent (all did). Now retired. |
| `CanonEntityMapping` | New goal table. A `PolyRef` kind for the goal target and an `Effects` kind (YAML list ↔ the app's compact JSON, with IDs translated). Unchanged Effects keep their YAML nodes. Assets derive their location from the linking location. |
| `CanonStore` | Adds the `goal` kind and `LocationLinking(assetId)`. |
| `AppDbContext` | When a location takes an Asset, the Asset's own location is removed. When it lets the Asset go (or is deleted), the Asset keeps the location's old parent. Every saved entity is re-read after the writes, so derived values are current. |
| `FactionGoal` | Now `ICanonEntity`. |
| `FactionGoalsController`, `ChampionRules` | Filter and sort after loading. PUT takes the file link from the row; create makes a new file. |
| `CanonRefs`, `CanonController`, `SeedData` | Cover goals. |
| `CanonLinks`, `Program.cs` | Guard and backfill for `CanonGoalStore`, through `staging/goals/id-map.yaml` (`Canon__GoalLinkMapPath` in both compose files). |
| `Migrations/20261117234715_CanonGoalStore.cs` | Drops 18 goal columns and adds `CanonId`. **Hand-corrected a third time:** EF had scaffolded `RenameColumn(TargetState → CanonId)`. |

### Tests

- **Server:** 74 of 74. New tests cover:
  - Assets deriving their location: load, moving the place, unlinking, relinking, deleting;
  - goals written with canonical IDs and their Effects read back as the exact JSON string;
  - the live lock on a goal's baseline;
  - refusing an Effect that names something with no file;
  - goal enums matching the C# enums.
- The byte-for-byte round trip covers goal files.
- **Client:** 230 of 230.

### Verification

1. **Baseline** from the live API.
2. **Rehearsal** on a copy of the database and content:
   - linked 53 of 53;
   - before and after match across 5,532 values with **zero differences**;
   - write paths, 21 of 21, including:
     - re-saving all 179 entities unchanged;
     - moving a location moving its Asset, and moving the Asset moving its location;
     - a goal Effect edit changing exactly one line, and reverting it;
     - the one-champion rule still refusing a second active goal (409);
     - goal create and delete;
   - import and the live lock unchanged.
3. **Live:** backup `colony-data/colony.db.bak-pre-goals-20261117175028` (53 goals). Linked 53 of 53; zero differences.
4. **End to end:**
   - a goal title edit through the API reached the file, the goal's book page, the faction's goal list and the app's Goals page, with no console errors;
   - reverting gave a byte-identical file;
   - the Ritual Chamber Asset page derives "Location: Memorial Building".
5. **Book:** 185 entities validate. The designer build checked 5,913 links in 211 pages.

---

## 2026-11-17: Clean-up

### Staging archived

- `adventure/staging/` (the three merges' output, reports and link maps) moved to `colony-data/canon-switch-archive/staging/`, outside git, beside the database backups. The archive was verified identical before the original was removed.
- It includes the iCloud duplicate copies (`* 2.*`) in `characters/`, kept as found.
- `Canon__LinkMapPath`, `Canon__EntityLinkMapPath` and `Canon__GoalLinkMapPath` stay, pointing at the archive. Both compose files use `/app/data/canon-switch-archive/...`, and the server defaults use `../colony-data/canon-switch-archive/...`.
- The maps matter only if a pre-switch backup is restored: CanonLinks then links its rows to their files. Without them it refuses to migrate rather than lose data.

### All-or-nothing saves

- **Before:** a save that wrote several files did so before the database commit, so a failure partway through could leave some files written.
- **Now:** `CanonStore.BeginJournal()` records each file as it was before the save's first change to it (per async flow, so concurrent requests don't mix). `AppDbContext.SaveChangesAsync` rolls every one back if a later file or the commit fails: changed files are restored, created files removed, deleted files recreated.
- **Tests:** 76 of 76. Two new tests:
  - a schema refusal partway through a batch, after one changed file and one new file were already written;
  - a database commit failure (duplicate key) after the files were written.

  In both, every file ends up byte-identical to before.
- **Live:** API rebuilt. Status clean, and the output still matches the baseline with zero differences.

### Portia Harthwright and Willow Stoutfoot

- **Merge bug found:** the character merge (step 2) dropped the one-line descriptions of characters that existed only in Character Briefs. Their files held only a name.
- **Fixed:** both lines restored verbatim as `summary:`.
  - Willow: “Miriel Stoutfoot’s grandmother. The object of a rescue attempt that she voluntarily rejected.”
  - Portia: “The original owner of the Veiled House on Crescent Island.”
- **No one else affected:** every other one-line brief entry belongs to a character the app also had, and their app text already covers it (Evin, Pépé). Vic had no summary in the app either.
- **Linked (user ruling below):** both are characters in the app, state Forgotten.

## 2026-11-17: One source of truth, both directions

**User ruling:** "If they're characters in the book, they'll show up in the app, and vice versa." Portia Harthwright and Willow Stoutfoot are both Forgotten.

- **New: `Services/Canon/CanonAutoLink.cs`.** A hosted service gives every canon file with no row a link row in each **Design** campaign.
  - This covers files added in VS Code, by git, or by a merge.
  - It checks every 2 s, and queries the database only when the set of files changes.
  - A file under 5 s old is left for a later pass, because it may be one the app is creating right now.
  - **Live campaigns are skipped:** a new entity enters a Live campaign through an Event (`IntroducedAtEventId`), so an unlinked file is listed in `/api/canon/status` instead.
- **A link row writes nothing.** A new row that only links an existing file (seed, import, auto-link) and changes none of its values no longer re-saves the file, so hand-written files keep their exact text.
- **New: `Migrations/*_CanonLinkUnique.cs`.** A unique index on (`CampaignId`, `CanonId`) for characters, factions, Assets, locations and goals: one file is never linked twice in a campaign.
- **Tests:** 78 of 78. New tests cover:
  - a hand-written file linked once, without being rewritten, with its references resolved;
  - Live campaigns skipped and new files left to settle;
  - a double link refused.
- **Live:**
  - backup `colony-data/colony.db.bak-pre-autolink-20261117194554`;
  - on rebuild, the linker linked both characters with their files byte-identical, giving 49 characters and nothing unlinked;
  - both were then set to Forgotten through the API, so their files gained a `start:` block with the app's neutral defaults (values ⅓ each, no faction);
  - the book validates.

## 2026-11-17: Flag, don't delete

**User ruling:** a missing record is flagged in the app and in the book, never deleted automatically. All deletes go through the API; deleting in VS Code is frowned upon. A clean-up button for stale references may come later.

| Area | Change |
|---|---|
| App shell (`app.html`, `app.ts`, `app.scss`) | **Missing-file banner:** every record whose file is missing, from the entities' `canonMissing`. **Stale-reference banner:** grouped by missing entry, with the full list behind "Show all", from `/api/canon/status`. It refreshes whenever an entity list changes. |
| `core/models/types.ts`, `api.service.ts` | `canonId`, `canonVersion` and `canonMissing` on the five models; `getCanonStatus()`. |
| `CanonEntityMapping.References`, `CanonController` | Every canonical id a file refers to, including goal Effects. Status returns `staleReferences` (from, path, to). |
| Book: `registry.mjs` | `REF_FIELDS`, `referencesOf` and `staleReferences`: one implementation for the validator and the pages. |
| Book: `components/Ref.astro`, entity pages | A reference to a missing entry renders flagged ("faction.witnesses (missing)") instead of as a link or bare id. |
| Book: `pages/stale-references.astro` | New **Stale references** appendix: entry, field, missing target. |
| Book: `scripts/validate.mjs` | Unknown references (entry data, `:ref`/`:stat`, chapter inventory and revelations, flagged output) are now warnings listed as stale. Structural problems still fail. |

**Verification:**
- **Scratch copy of the database and the book:**
  - Deleting the Witnesses faction through the API left 23 stale references (its Assets' controllers, goals and members). All were reported by the API and flagged in the app.
  - Deleting `kelda-varruk.md` directly flagged Kelda's record as missing.
  - The book still built: 70 flags in total, 26 in the sources and 44 on rendered pages. Every affected page showed "(missing)", and the Stale references page listed the 24 data references.
- **Tests:** server 79 of 79 (new: an API delete leaves stale references that are flagged, never rewritten); client 230 of 230; the production build passes.
- **Live:** no stale references, no missing files, nothing unlinked, and the book's page reads "None".

## 2026-11-17: Narrative merge, step 1 (staged, awaiting review)

- **`adventure/scripts/merge-narrative.mjs`** (read-only; writes `staging/narrative/`) drafts:
  - 17 events and 18 encounters (two of them new: the Confluence and Totality encounters);
  - 17 threads and 4 chapter pages, from `sources/narrative-outline.yaml`;
  - 47 connections, stored on their source as `leadsTo`, and the cast links, stored on their owner as `links`.
- **The two existing book pages** become the bodies of `event.the-calling` and `encounter.the-reading`. Their `canon.concepts` merge into `links`, and their descriptions give way to the item summaries.
- **Timing ruling applied to connections:** Confluence → Eclipse → Observer → Totality (4 connections rewired, each keeping its thread).
- **Canon check:** four parallel reviewers compared all 52 items, including their per-path versions, with the source documents.
  - 25 conflicts found: 23 contradictions, 1 source conflict, 1 outdated name.
  - Every quote was verified verbatim against the item and the cited source line, and all 107 provenance headings resolve.
  - Decisions are in `adventure/sources/narrative-canon-check.yaml`: 14 default to the canon text, 10 low-confidence ones to the app's text, and 1 awaits a ruling.
- **Applied in staging:** 9 fixes, including The Way Out ("Miriel's grandfather led the operation") and The Burden ("the final Name is restored"). 5 per-path fixes wait for step 2.
- **Validation:** all 52 staged files pass the new `event`, `encounter` and `thread` schemas (also added: `chapter` on chapter pages), and 208 references resolve.
- **Found along the way:** the Campaign Outline (Session 9) says the Sheep "punishes unbroken observation". Encounters.md and Creatures.md say the opposite: it is harmless while watched, and losing sight of it is the catastrophe.

## 2026-11-18: Narrative canon check ruled

- **Rulings:** the planning agent's review, accepted by the user, with one change: "Pépé Sylvya" (the Golarion spelling) everywhere, including the thread.
  - Result: 21 canon, 1 app (The Observer), 3 still open.
  - Reviewer confidence no longer picks the default.
- **Rewritten whole from Encounters.md**, so that no sentences from obsolete designs survive:
  - A Life (§2): the Infant and Child, then the bow and the Adult, then the Ledger and the shaving case.
  - The Shape of Someone (§7): Form Stations, Totems, the Ward, three Releases, the Formless Shape, Source becomes Anchor.
  - Revolutionaries, both versions (§9): the Mirror Squad, Vara or Miriel as the target, Choice restored by dropping the rope.
  - Witness Me, Stopped version (§10): the Knocker, one fixed maze, the house's own Order Keeper. Vara is no longer cast into the role.
- **Other changes:**
  - The Official Duskwood Story drops Candlestone, which no source ties to the official story.
  - The thread id is now `thread.pepe-sylvya`: `merge-narrative.mjs` takes the id from a corrected title.
  - The report now lists open per-path decisions as well.
- **Still open:**
  - Eclipse, both versions: Observer before or after the eclipse, which changes what causes the transfer.
  - The Thin Place: the introductory demonstration's Source.
- **Staging:** 17 fixes applied at the switch, 3 per-path fixes wait for step 2, 52 files valid, and 208 references resolve.
- **Source document:** `Campaign Outline.md` line 2337, in The Breach, now says "the Sheep is harmless while watched but kills its last watcher the moment observation breaks", matching Encounters.md and Creatures.md.
  - A copy of the earlier file is in the session scratchpad (`Campaign Outline.pre-sheep.md`).

## 2026-11-18: Observer timing and The Thin Place ruled

- **The Observer ends Act II** (last item in Convergence) and holds the whole reveal, in whichever order the path puts it.
  - Reading stopped: the eclipse begins at the Confluence, and then the Observer calls the Party back.
  - Reading succeeded: the anchors converge at the Manor, the Observer reveals himself, and then the eclipse begins.
  - Eclipse opens Act III with the eclipse already begun.
  - Connections: Confluence → Observer → Eclipse → Totality, the app's own order. The 2026-11-17 rewiring of 4 connections is withdrawn.
- **Canon check:**
  - Eclipse, Reading succeeded: app (correct as written).
  - Eclipse, Reading stopped: canon (Vara disappears in the aftermath of the Confluence; applied in step 2).
  - The Thin Place: app. The demonstration uses an ordinary object as a second Source.
  - Totals: 22 canon, 3 app, none open.
- **Source documents** (copies of the earlier files are in the session scratchpad, `*.pre-observer.md`):
  - `Campaign Outline.md`, Session 8 "If the Reading Was Stopped": Vara disappears after the collision, and the Observer calls the Party back once the eclipse is under way.
  - `Campaign Outline.md`, The Observer Reveal: the timing now depends on the path.
  - `Character Briefs.md`, The Manor (second visit) and Relationship to the Party: now depend on the path.
- **Staging:** 17 fixes applied at the switch, 4 per-path fixes wait for step 2, 52 files valid, 208 references resolve.

## 2026-11-18: Narrative switch, step 1 (live)

Events, encounters and threads are canonical files (ADVENTURE-BOOK-PLAN.md §13), shared by the app and the book.
- Event and encounter files: `adventure/src/content/events/*.md` (17) and `encounters/*.md` (18).
- Thread files: `threads/*.yaml` (17).
- Connections are stored on the source event as `leadsTo`.
- Links to factions, characters, Assets and locations are stored on the owner as `links`.
- Play data stays in the database: event status, thread state, sort order, board positions, realizations, session links, and the per-path versions (step 2).

| Where | Change |
|---|---|
| `server/Models/NarrativeEvent.cs`, `NarrativeThread.cs` | `ICanonEntity`. Events gain `Kind` (Event / Encounter, from which file it is, fixed at creation) and `ParentEventId` (an encounter's `event:`). |
| `server/Models/NarrativeEventConnection.cs`, `NarrativeEntityLink.cs` | A connection is no longer a table. Authored links are no longer rows; session links still are. |
| `server/Services/Canon/CanonNarrativeLists.cs` (new) | `leadsTo` and `links` between YAML (canonical ids) and the entity's JSON (row ids). Book-only link ids (`creature.`, `rule.`, `source.`) stay in the file untouched. |
| `server/Services/NarrativeGraph.cs` (new) | Serves connections and links as before, with ids derived from what each connects. Edits them by saving the owner. |
| `CanonEntityMapping`, `CanonStore`, `CanonRefs`, `CanonMapping`, `CanonAutoLink`, `CanonController` | New kinds `event`, `encounter` and `thread`. The Markdown body is kept byte for byte. GMOnly visibility is left out of the file. New event and thread ids keep a leading "The". Stale-reference checks cover only kinds the app stores. |
| `CanonLinks`, `Program.cs`, migration `CanonNarrativeStore`, `docker-compose.yml` | Guard: every event and thread row has its file, and every dropped connection or link is in its owner's file. Backfill from `Canon__NarrativeLinkMapPath`. EF's guessed `Summary → CanonId` rename was replaced with drop plus add, in both directions. |
| Controllers: narrative events, threads, connections, entity links; campaigns | Rewritten for the above. Deleting an item leaves references to it flagged as stale, never rewritten. Unknown owner → 404. |
| Client: `types.ts`, `app.store.ts`, event editor, events list, event card, `styles.scss` | Kind (chosen at creation, read-only afterwards), "Part of event" for encounters, an Encounter badge on cards. The store replaces a connection by its old id. The events list keeps fields it doesn't show. |
| Book: `schemas.mjs`, `registry.mjs`, `remark-colony.mjs`, `[section]/[slug].astro`, `[section]/index.astro`, `unplaced/index.astro`, `astro.config.mjs`, `validate.mjs` | `links` entries may carry a role and so on; chapter, section and order are optional (unplaced items get their own page). Items live at `/<chapter>/<slug>/`. Item pages show synopsis, body, led from / leads to, and involves. Thread pages show where each thread runs. `::chapter-contents` lists a chapter's sections with their arrangement. The sidebar is built from the chapter pages. |
| Book content | `docs/act-1|act-2|act-3|running/index.md` are chapter pages. `docs/act-1/the-calling.md` and `the-reading.md` are now the bodies of `event.the-calling` and `encounter.the-reading` (copies of the pages are in the session scratchpad). Migration map: `chapter.act-1.the-reading` targets `encounter.the-reading`. |
| `scripts/merge-narrative.mjs` | Files are named by id. An encounter that shares its event's slug in a chapter takes its title's slug (`the-confluence-faction-pileup`, `totality-race-against-the-eclipse`). Chapter pages get `::chapter-contents`. |

**Verification:**
- **Tests:** server 85 of 85 (new `CanonNarrativeTests`). Every staged and live file survives an unchanged app save byte for byte. Client 230 of 230 (`ng test`). The production build passes.
- **Book:** GM and designer builds validate (237 entries, 18,112 internal links), and the privacy scan is clean.
- **Rehearsal (database copy and content copy):**
  - The guard passed. 33 events and 17 threads were linked, and the two new encounters were auto-linked.
  - Against the baseline API capture, 7,885 values were compared and 89 differ, all intended:
    - 66 new `kind` and `parentEventId` fields;
    - 14 text fields carrying the 17 canon fixes, including the thread title "Pépé Sylvya";
    - 2 new encounters;
    - 4 new links from the old book pages' featured entries (The Calling → Vara, Uldren, House of Abiding; The Reading → Ritual Chamber);
    - list order.
  - Writes through the API (edit and revert, add, change and delete a connection and a link, create and delete an encounter) left the content byte-identical.
- **Live:**
  - Backup: `colony-data/colony.db.bak-pre-narrative-20261118092214`.
  - Staging was re-run against the live database just before the switch (unchanged) and archived to `colony-data/canon-switch-archive/staging/narrative/`.
  - The live result equals the rehearsal, apart from the two new encounters' row ids.
  - Status: 179 files, none missing, no stale references, none unlinked. The Narrative page has no console errors.
- **Noticed:** `colony-data/canon-switch-archive/staging/characters/` holds iCloud duplicates (`npcs 2`, `id-map 2.yaml`, ...) from before. Left alone.

## 2026-11-18: Narrative step 2, branching (live)

Branches, paths and per-path versions move into the files (ADVENTURE-BOOK-PLAN.md §14).
- **Branch file:** `branches/the-reading.yaml` declares its paths (`path.the-reading-succeeds`, `path.the-reading-is-stopped`), its origin and its convergence.
- **Event files** gain `variesBy` (8 events), `onPaths` (The Manor) and `variants` (16 versions). Each version has a `key` and `when`, plus optional `summary`, `synopsis`, `leadsTo` and `links`. An absent field is inherited; a present one replaces, even when empty.
- **The book** gets "If The Reading…" sections on event pages, a Branches appendix with a page per branch, and `:::branch{when=path.…}` for path-specific notes inside the prose (labelled from the branch file and checked by the validator).
- **Merge** (`adventure/scripts/merge-branches.mjs`, writes staging only):
  - applies the 4 waiting per-path fixes: Revolutionaries ×2, Witness Me (Stopped) and Eclipse (Stopped);
  - drops 4 links whose "replaces links" switch was off, per the user's ruling (The Manor / Succeeds: Uldren, Vara; Revolutionaries / Stopped: Miriel, Dawn Charter).

| Where | Change |
|---|---|
| Models: `PathSet` (`ICanonEntity`); `NarrativePath`, `PathSetContext`, `PathEventScope`, `NarrativeEventVariantParticipation`, `NarrativeEventOverride` (+ `Key`), `EventOverridePath`, `EventOverrideConnection`, `EventOverrideEntityLink` | No longer tables. A path's app id is its canonical id. A version's id is derived from its event and key, and its connections and links from what they connect. |
| `CanonNarrativeLists`, `CanonEntityMapping`, `CanonStore`, `CanonRefs`, `CanonMapping`, `CanonAutoLink`, `CanonController` | New field kinds: RefList, Paths, Variants. New kind `branch`. Stale-reference checks know declared path ids. |
| `server/Services/NarrativeBranches.cs` (new) and the nine path / version controllers | Same routes and shapes as before, scoped to the active campaign. Edits save the owning file. Deleting a path or branch leaves references flagged, never rewritten. |
| `CanonLinks`, `Program.cs`, migration `CanonBranchStore`, `docker-compose.yml` | Guard: every path, version (shape), participation and scope row is in the files. Backfill from `Canon__BranchLinkMapPath`. EF's guessed `OriginEventId → CanonId` rename was replaced with drop plus add. |
| Client: `app.store.ts`, `types.ts` | A version's connections and links are replaced by their old id, and are removed with their version. |
| Book: `schemas.mjs`, `registry.mjs` (paths indexed as entries), `[section]/[slug].astro`, `remark-colony.mjs`, `validate.mjs`, `astro.config.mjs` | As described above. |

**Verification so far:**
- **Tests:** server 87 of 87 (new `CanonBranchTests`). All content, including the staged files, survives an unchanged app save byte for byte. Client 230 of 230.
- **Book:** the scratch build validates (238 entries, 17,030 links).
- **Rehearsal (database and content copies):**
  - The guard passed, and 1 path set was linked.
  - 7,947 values were compared; 13 differ, all intended: the 4 dropped links, the 4 fixed per-path texts, and list order.
  - A full write round trip through every endpoint left the content byte-identical.
  - Status is clean.
- **Live (approved by the user after the classifier paused it):**
  - Backup: `colony-data/colony.db.bak-pre-branches-20261118094530`.
  - Staging was re-run against the live database (unchanged) and archived to `colony-data/canon-switch-archive/staging/branches/`.
  - Migration applied and 1 path set linked.
  - Live equals the rehearsal: 7,943 values compared, 0 differences.
  - Status: 234 files, nothing missing or stale.
  - The book rebuilt and validated (238 entries; the privacy scan is clean).
  - The Narrative page has no console errors.

## 2026-11-18: World Conditions and character relationships into files (live)

World Conditions and character relationships are now canonical (ADVENTURE-BOOK-PLAN.md §15).
- **World Conditions:** `adventure/src/content/conditions/*.yaml` (36).
  - Each has `rule`, `otherwise`, `stress` (absent = 0), `requires`, `variesBy` and `start.established` (absent = true).
  - Requirements and "varies by" keep the app's structure (`kind`, `assetId`, `factionId`, …), with canonical ids; `""` still means "no one" / "no faction".
  - Sort order stays in the row, and so do the Events that establish or end a condition (play data).
- **Relationships:** each character's are `relationships:` in its own file (27 in 17 files): `to`, `type`, `summary`, `state` (absent = Active), `visibility` (absent = GMOnly).

| Where | Change |
|---|---|
| `server/Models/WorldCondition.cs` (`ICanonEntity`), `Character.cs` (`RelationshipsJson`), `CharacterRelationship.cs` | A relationship is no longer a table. Its id is derived from the character, the other character and the type. |
| `server/Services/Canon/CanonConditionJson.cs`, `CanonCharacterRelations.cs` (new) | Translation between the files and the app's JSON. Unchanged lists keep their nodes. |
| `CanonEntityMapping`, `CanonCharacterMapping`, `CanonStore`, `CanonRefs`, `CanonMapping`, `CanonAutoLink`, `CanonController`, `AppDbContext` | New kind `condition`, and `relationships` on characters. A condition back at the defaults loses `start:`. |
| `WorldConditionsController`, `CharacterRelationshipsController`, `CampaignsController` | Conditions are updated on the loaded record. Relationships are edited in the character's file; a duplicate (same other character and type) is refused. |
| `CanonLinks`, `Program.cs`, migration `CanonConditionStore`, `docker-compose.yml` | Guard: every condition row has its file, and every relationship row is in its character's file. Backfill from `Canon__ConditionLinkMapPath`. EF's guessed `VariesByJson → CanonId` rename was replaced with drop plus add. |
| Client: `character-detail.component.ts`, `types.ts` | An edited relationship is replaced by its old id. |
| Book: `schemas.mjs`, `registry.mjs`, `[section]/[slug].astro`, `astro.config.mjs` | New World Conditions appendix: each page gives the rule, the requirements as sentences, and a table for "varies by". Entity pages list the conditions that use them. NPC pages show relationships, and who names them in theirs. |
| `adventure/scripts/merge-conditions.mjs` (new) | Read-only merge into `staging/conditions/`. Relationships are inserted as a block, so each character file keeps its exact text. |

**Verification:**
- **Tests:** server 89 of 89 (new `CanonConditionTests`). Every live and staged file survives an unchanged app save byte for byte. Client 230 of 230.
- **Book:** the scratch build validates (274 entries, 19,780 links), and the privacy scan is clean.
- **Rehearsal:**
  - 36 conditions linked. 8,797 values compared; 1 differs: Gressa's "Daughter" relationship summary was `""` and is now absent. Empty text isn't stored in the files.
  - A write round trip (edit, revert, create and delete a condition; add, retype and delete a relationship) left the content byte-identical.
  - Status is clean.
- **Live:**
  - Backup: `colony-data/colony.db.bak-pre-conditions-20261118101301`.
  - Staging was re-checked against the live database and archived to `colony-data/canon-switch-archive/staging/conditions/`.
  - Live equals the rehearsal: 0 differences, 270 files, nothing missing or stale.
  - The book rebuilt (274 entries). The World Conditions page and Celia's relationships show in the app, with no console errors.
- **Noticed:** during the work the `colony-tracker-api` container disappeared, after a Docker restart outside this session. It was restarted from its existing image (`--no-build`, the branching version) before the baseline was taken, so nothing ran against the database early.

## 2026-11-18: Ruling: overrides are play data

The user ruled that relationship overrides (manual score adjustments between factions) and other manual adjustments are play tuning, not authoring. They stay in the database and are not moved into canonical files.

## 2026-11-18: Clean-up after the switches

- **Plan:** ADVENTURE-BOOK-PLAN.md §13 is rewritten as done, and §14 (branching) and §15 (World Conditions, relationships) are new, so the references in the code lead somewhere.
- **Migration map:** three narrative rulings are now concepts, all `migrated`: `narrative.observer-timing`, `narrative.final-reading` and `narrative.sheep-observation` (7 concepts in all).
- **The Reading's outcome blocks** name their paths:
  - `:::branch[Vara chooses to stop]{when=path.the-reading-is-stopped}`;
  - the same for the Party stopping the Reading against her choice;
  - `::::branch{when=path.the-reading-succeeds}` (its label was redundant).
  - They render "If The Reading is Stopped: …" and "If The Reading Succeeds". The Calling's yes/no blocks are in-scene choices and were left alone. A copy of the earlier file is in the session scratchpad.
- **`merge-narrative.mjs`** now refuses to run after the switch, like the other merge scripts.
- **Historical records:** `sources/narrative-outline.yaml` and `sources/narrative-canon-check.yaml` are marked as historical (edit the content files instead).
- **Deleted placeholder files** (their migrations were applied long ago): `server/Models/CampaignPath.cs`, `NarrativeEventPathVariant.cs`, `server/Controllers/CampaignPathsController.cs`, `NarrativeEventVariantsController.cs`.
- **Cleared** `adventure/staging/{narrative,branches,conditions}`. The archived copies under `colony-data/canon-switch-archive/staging/` were checked identical first; the only differences were iCloud duplicates inside staging.
- **Left as the user asked:**
  - the database backups (24 files);
  - iCloud's duplicate files;
  - the Flow board's Encounter badge (the user will do it).
- **Checks:** server 89 of 89; the book builds and validates (274 entries, 7 migration concepts), and the privacy scan is clean.

## 2026-11-18: The Confluence and Totality are events only

- **User ruling:** The Confluence and Totality are narrative events, not encounters.
- **Removed through the API** (`DELETE /api/narrative/events/{id}`, which also deletes the file): the two encounters the narrative merge had created for them. Both were stubs, with no text and no connections.
  - The Confluence — Faction Pileup (`encounter.the-confluence`)
  - Totality — Race Against the Eclipse (`encounter.totality`)
- **Nothing else referred to them.** Status after: 16 encounters, 17 events, nothing missing or stale. The book validates (272 entries).
- **Records updated:** ADVENTURE-BOOK-PLAN.md §13 has the ruling, and `sources/narrative-outline.yaml` notes it.

## 2026-11-18: Editing in the book (§16)

An in-browser editor in the book, with create, edit and delete. Saves go through the API into the same source files the app reads (user ruling: edits can come from anywhere, as long as they update the one source).

| Where | Change |
|---|---|
| `server/Services/Canon/CanonStore.cs` | `ResolveContent`, `ReadFile`, `WriteFile`, `DeleteFile`, `NewFile`: path checks, schema validation for every entry type, an app-readability check for app kinds, id rules (prefix; no change; unique on create), version check, atomic write. |
| `server/Controllers/ContentController.cs` (new) | `GET/PUT/DELETE /api/content/file`, `POST /api/content/new`. A delete of an app-tracked entry removes its rows in every campaign (and its session links, for events and threads). |
| `server/Program.cs` | CORS also allows the book's own ports (4321-4323). |
| `adventure/src/components/overrides/PageTitle.astro` (new), `astro.config.mjs` | The toolbar (Edit / New / Delete), hidden unless the API answers. |
| `adventure/src/editor/toolbar.js`, `editor.js` (new) | The editor: CodeMirror, two panes, autocomplete, checks before saving, waiting for the rebuild, build errors shown. |
| `adventure/src/lib/markup.mjs` (new) | The markup vocabulary and parser, split out of remark-colony so the browser checks are the build's (remark-colony re-exports them). |
| `adventure/src/pages/rp-index.json.js` (new) | Every entry's id, name, type, file and URL, for autocomplete, link checks and finding a new entry's page. |
| `adventure/src/schemas.mjs`, `[section]/[slug].astro`, `[section]/index.astro` | `rpSource` and `rpNew` page metadata. |
| `adventure/scripts/serve.mjs` | `/docs/__build`: whether a build that started after a save has finished, and its errors. |
| `adventure/package.json` | `codemirror` 6.0.2, `@codemirror/lang-markdown` 6.5.2, `@codemirror/lang-yaml` 6.1.3, `@codemirror/autocomplete` 6.20.4, `@codemirror/view` 6.43.15, `@codemirror/state` 6.7.6 (exact versions, public registry). |

**Verification:**
- **Server tests:** 96 of 96. New `ContentEditorTests`: a book edit is what the app reads; a stale version is refused; path checks; invalid YAML, a schema error and a changed id are refused (nothing written); new ids and pages; deleting a book-only file; deleting an app entry removes its rows.
- **Book:** builds and validates; the privacy scan is clean.
- **Browser, through the running app:**
  - The toolbar appears and the editor opens with two panes.
  - An unknown `:::block` is refused before saving.
  - A new rule without `version` is refused by the schema, then created once it's fixed.
  - Deleting through the toolbar removed the file.
  - Everything was restored afterwards: "How to Use" byte for byte, and the test rule deleted.
- **The full loop, verified after the restart (on Node 24):** a save rebuilt the book (`/docs/__build` reported it) and the reloaded page showed the edit, with the editor closed. A new rule opened at its new page once created. Deleting returned to the index. All test content was put back.
  - The only console error was the expected 400 from the deliberate schema refusal.

## 2026-11-18: Fixes from the first real save in the book

- **`adventure/scripts/serve.mjs`:** `/docs/__build` crashed the book server ("Cannot access 'status' before initialization"). The request handler declares its own `status`. The build status object is now `buildStatus`.
- **`tools/dev.mjs`:** the Node check accepted 22.22.3 (the Angular CLI's minimum), but Astro needs 22.23.4+. So `npm start` could run on a Node that can't build the book, and every rebuild failed at once; that was the earlier "book stopped rebuilding". It now requires 22.23.4+ or 24.15+ and says to run `nvm use` (the repo's `.nvmrc` says 24).

## 2026-11-18: Book structure approved; coverage inventory

- **`BOOK-STRUCTURE.md`** (new), revision 2, approved by the user.
  - Six Parts, page templates, the ownership contract, the five readiness measures and the tooling the structure needs.
  - The decisions are settled, from the planning agent's review.
  - Kept against that review, per the user's 2026-11-18 rulings: The Observer ends Act II (`narrative.observer-timing`), and The Confluence and Totality stay events that carry the procedures of Encounters #11 and #12.
- **Coverage inventory** (BOOK-STRUCTURE.md §8):
  - `adventure/scripts/coverage-inventory.mjs` (new) generates `adventure/sources/coverage.yaml`.
  - **Sections:** 352 across the 13 source documents; subheadings are grouped under the section that owns them; 0 are unclassified.
  - **Homes** come from names in the headings, then a rule table pointing at the planned pages, then provenance. Citations are recorded as `citedBy`, and seeded `dependsOn` entries cover foreshadowing.
  - **Status:** migrated only when a reconciled concept covers the section itself.
  - **Edited rows:** a row marked `confirmed: true` survives regeneration.
- **Designer build:** a Coverage inventory page (by document, by destination, every section with its home and status).
- **Validator:** every home must be an entry or a planned page.
- **Gaps found** (planned pages with no source material): Character Progression and Rewards; Geography and Districts; Civic Institutions; Who's Who; and The Seven Components of Identity (thin).

## 2026-11-18: First chapter drafts (Act I overview, The Calling, The House of Abiding)

- **Pages written:**
  - The Act I overview (`docs/act-1/index.md`, template 3.1): the act in brief, its questions, GM truths, Vara's Trust spine, routes with their availability and the convergence choice, what changes, and pacing.
  - **The Calling** (template 3.2): Perrik's records as a table of five anomalies, two read-alouds, and the bells with the resting stroke. It ends as the crowd moves to the House.
  - **The House of Abiding:** meeting Vara and Uldren, the bad map, and Trust 1 as a branch, with the session's Required Change.
  - Vara's meeting moved from The Calling to The House of Abiding (one fact, one place).
  - Both events' readiness: `compiled`.
- **Canon check:** an independent reviewer compared the drafts with the sources. Its fixes are applied:
  - "Debts without debtors" was described backwards (a debt with no creditor); it now means a debt no one can be named as owing.
  - The eclipse gaps are the Registry's historical records, at irregular intervals, not Perrik's own yearly reconciliations (he is approaching his first Reading).
  - Perrik's knowledge is no longer limited beyond what his brief says.
  - The Lord-Mayor *office* exists; the forgotten person is the one who held it.
  - The Manor no longer appears in Session 1; that discovery belongs to Session 5.
  - The House of Abiding synopsis: Vara *asks* to come; it no longer says she invites the Party.
  - Restored: the Required Change, the "Hats" objection and Vara as an apparent orphan.
  - The "no" branch follows her brief: being refused "for her own protection" angers her.
  - The overview: Trust 2's "she believes she has always owned it"; Trust 3's refusal rule; the route availability conditions; Dawn against Serevan as the side choice; the emotional progression without inventing a session mapping.
- **Open for the user** (listed in each page's designer note):
  - the arrival hook ("UFO mission order" is undefined);
  - Perrik's timeline (years on the records against his first Reading);
  - seeding Pépé Sylvya through the Lord-Mayor file;
  - which district the bad map shows;
  - two stale entity facts: Perrik's note "personal name remains undecided", and the Manor's summary "Abandoned manor" (the sources say maintained and occupied).
- **Checks:** validator passes, the GM build shows no designer content, and no references are missing.

## 2026-11-18: Rulings on the first drafts

- **The arrival:** Darkwing comes under a **UFO mission order** (to be expanded later). The Calling's Opening State now says so, with the initial intelligence from the Synopsis: Aspis influence, suspicious disappearances, cult activity, an unusually secretive Keeper order.
- **Perrik's timeline:** he has been in the Colony **less than eighteen months**, between Marek Cairn's Reading and Vara's Calling.
  - The eclipse gaps he shows are in the Registry's historical records, and this Calling is the first he has seen.
  - `npcs/perrik-tallow.md` Overview: "He has spent years…" became "Since arriving, less than eighteen months ago, he has been trying…".
- **No Lord-Mayor line:** too on the nose. The unrecognised signatures stay anonymous.
- **The bad map:** the slums are in **Abiding Way**, the same district as the House of Abiding.
- **Stale data:** removed "personal name remains undecided" from Perrik Tallow and Silas Venn. The user expects more stale notes like these; fix them as they turn up.
- **The Manor, "abandoned" and recently lived in:** intentional, a clue to the Observer. Left as it is.
- **Checks:** validator passes; the round-trip test passes; the app reads both characters.

## 2026-11-18: Lean Part I and the first rule entries

- **Part I pages (new):**
  - `docs/running/campaign-at-a-glance.md`: premise, the kind of campaign, the Colony, the three acts, the shape of the ending.
  - `docs/running/gm-truths.md`: the First Law, the Book, Aletheia, the Calling and the Reading, the inversion, the eclipse, the Forgotten and the Veiled; Vara and Marek and the Observer as secrets; The Light Remains, never defined.
  - `docs/running/veiled-primer.md`: the Veiled at the table, step by step through an Incursion, linking to the rules.
- **Rule entries (new; version 1, draft):** `rule.sources-and-resonance`, `rule.class`, `rule.active-sources`, `rule.dispersal`, `rule.stabilization-window`, `rule.source-transfer`, `rule.source-destruction`, `rule.containment`. These are the universal mechanics Bad Maps uses (Encounters §1, "Systems Established"). The Class formulas match `veiled.mjs`; "Stability Threshold" is used throughout.
- **How they were made:** a writing agent drafted the rules and the primer, the narrative pages were written directly, and an independent canon check reviewed all eleven files. Its 21 fixes are applied, among them:
  - Restore and Anchor are possible in Act I, on the A Life route.
  - Rupture moves the Weight and doesn't close the Window.
  - The movement exception.
  - Reflected damage applies in full only to a non-creature Vessel.
  - A Scar's universal defaults versus its site-specific numbers.
  - Containment's severing is the Order's procedure, not a universal rule.
  - "Never define *the light remains*" added as GM guidance.
- **Open (in the entries' `design:` fields):**
  - whether a Reconstruction Condition restored after the threshold was crossed reconstructs at once or opens a fresh Window;
  - what happens to a manifested Incursion when its Weight becomes a Scar.
- **Defaults taken where the sources imply but don't state them:** the Spill radius equals the Rupture radius; a hands-on Reposition counts as direct contact; sufficient Capacity means Capacity ≥ Class; transfer checks use the Source DC.
- **Needed when Bad Maps is written:**
  - the cloth toy's Source stats (the worked example's Source Level 15 is odd for a first encounter);
  - Tantrum (encounter-specific);
  - Gressa's Reconstruction Condition as a living Source;
  - rule entries for the Echo and the Restoration paths;
  - the Capacity of the Order's portable vessel.
- **Checks:** validator passes (280 entries); the GM build shows no designer content and no missing references. The coverage inventory was regenerated: 84 sections in progress.

## 2026-11-18: Sidebar labels without "Part" prefixes

- **`adventure/astro.config.mjs`:** the sidebar group labels are now the chapter pages' own titles ("Running Results Pending", "Act I — The Secret", …). The generated "Part I — …" prefixes are gone (user, 2026-11-18). The Parts remain the book's organising idea in BOOK-STRUCTURE.md; they just aren't shown in the navigation.

## 2026-11-18: Separate names for a chapter's sidebar group and its page

- **The three names a chapter page can have:**
  - its `title` (the page heading);
  - `chapter.label`, the sidebar group's name (new, optional);
  - `sidebar.label`, the page's own entry inside the group (Starlight's).

  Both labels default to the title, so nothing changes until one is set.
- **Files:** `src/schemas.mjs` (`chapterMeta.chapter.label`), `src/lib/registry.mjs` (`loadChapters` returns `label` and `pageLabel`), and `astro.config.mjs` (uses them). JSON schemas regenerated; validator passes.

## 2026-11-18: The whole book structure, stubbed and navigable

Every page of the approved structure (BOOK-STRUCTURE.md §1) now exists. A new page is a stub: a title, "not written yet", and a designer note with what it covers and its main sources.

- **Running Results Pending:** the 7 missing pages, in order (Reading and Branches, Seven Components, Colony Turn, Faction Operations, Running the Game, Progression and Rewards, Promises and Threads).
- **The Colony** (new chapter `docs/setting/`, `chapter.the-colony`, between Running and Act I): History, Geography and Districts, Everyday Life and Traditions, The Factions, Civic Institutions, Who's Who. Chapter order: Running 0, The Colony 1, Acts 2–4.
- **Act II:** a Resources section (arrangement `reference`) listing the Clearing House location.
- **Act III:** The Burden's four phase pages (`docs/act-3/the-burden-phase-1…4.md`, `partOf: encounter.the-burden`), grouped under the encounter in the sidebar (Overview, then the phases). The Light Remains opens with a named "The Final Reading" section.
- **Reference** (was "Appendices"), in the approved order:
  - Bestiary, Veiled Sources, Hazards, Items and Treasure;
  - NPCs, Factions, Faction Goals, Assets, Locations;
  - World Conditions, Narrative Threads, Branches;
  - Rules Reference, Maps, Handouts and Props;
  - Glossary and Quick Reference (stub pages in `docs/reference/`).
- **Designer area:** Readiness, Open decisions, Fabrication and Playtest log (stub pages). Stale references and Unplaced events moved here from the GM navigation.

**Tooling:**
- **Schema:** chapter sections may list other `entries`; a fifth arrangement, `reference`; `partOf` on book pages. New book-only types `hazard` and `map` (`hazards/`, `maps/`); empty folders for `items/` and `handouts/` (each has an ignored `_about.md`). The locations index is titled "Locations" (its web address stays `/gazetteer/`). Handouts get an index page.
- **Sidebar:** section labels show their arrangement ("(alternatives)", "(any order)", "(at the same time)", "(throughout the act)"). `::chapter-contents` lists an item's own pages under it.
- **Editor:** `CanonStore.TypeOfFolder` covers `hazards` and `maps`.

**Checks:** validator passes (280 entries, 121 Markdown files); the GM build (the user's running book) and the designer build both pass, the designer build checking 35,452 internal links in 345 pages; server tests pass.

## 2026-11-18: Structural terms match Starlight (parts, chapters, sections)

The book used "chapter" for a top-level group and "section" for a sub-group. Starlight calls those a group and a sub-group, and its own UI uses "section" for a heading on a page ("Section titled …"). The terms are now:

- **part:** a top-level sidebar group and its docs folder (`running`, `setting`, `act-1`, `act-2`, `act-3`), id `part.<dir>`;
- **chapter:** a sub-group within a part (key, title, arrangement, optional `entries`);
- **item page:** an event's or encounter's page; an item can span several pages;
- **section:** a heading on a page;
- **area:** the URL's first segment (a part folder or an entry-type folder).

**Renamed:**
- **Frontmatter:** a part page's `chapter: {id: chapter.x, sections: […]}` is now `part: {id: part.x, chapters: […]}`. An event's or encounter's `chapter: chapter.act-N` / `section: <key>` is now `part: part.act-N` / `chapter: <key>`. A book page's `partOf` is now `belongsTo` (the Burden's phase pages). 38 content files.
- **Markup:** `::chapter-contents` is now `::part-contents`.
- **Code:** schema `chapterMeta` → `partMeta`; registry `CHAPTER` → `PART`, `loadChapters` → `loadParts`, `chapterSections` → `partChapters`, the entry types' `section` field → `area`; route folder `src/pages/[section]/` → `src/pages/[area]/`; `rp-index.json` lists `parts`; editor, validator, remark plugin, sidebar and designer pages follow.
- **Server:** `CanonStore.NarrativeKeys` orders `part, chapter, order`; one test fixture updated.
- **Migration map:** concept `chapter.act-1.the-reading` → `encounter.the-reading`.
- **Documents:** BOOK-STRUCTURE.md (adds a terms note) and ADVENTURE-BOOK-PLAN.md use the new terms.

Web addresses are unchanged. A backup of the content before the rename is in the session scratchpad (`pre-part-rename/`).

**Checks:** validator passes (280 entries, 121 Markdown files, 7 concepts); server tests pass (96); the running book rebuilt cleanly; the designer build checks 35,452 internal links in 345 pages, none broken.

## 2026-11-18: Every sidebar label can be overridden; chapters styled like pages

**Labels.** Each label defaults to the title; set one to override it:

| Sidebar entry | Override |
|---|---|
| A part (its group) | `part.label` on the part page |
| The part page's own link | `sidebar.label` on the part page (Starlight's) |
| A page in a general part (Running, The Colony) or in Reference (Glossary, Quick Reference) | `sidebar.label` on that page |
| A chapter | `label` on the chapter, used as written (default: the title plus its arrangement hint) |
| An event or encounter | `sidebar.label` on the item (default: its name) |
| The first link of an item with pages of its own (The Burden) | `sidebar.overviewLabel` on the item (default: "Overview") |
| An item's extra pages (the Burden phases) | `sidebar.label` on that page |

The generated index pages (Bestiary, NPCs, …) and the Designer links are labelled in the `appendices` and `designer` lists in `astro.config.mjs`.

**Styling.** A chapter's label (any sub-group in a part) now looks like a page link (same size, weight and colour). Parts keep Starlight's larger group heading. `src/styles/colony.css`.

**Files:** `src/schemas.mjs` (chapter `label`; event and encounter `sidebar: {label, overviewLabel}`, book only), `astro.config.mjs`, `src/styles/colony.css`, `server/Services/Canon/CanonStore.cs` (`sidebar` added to the narrative key order, after `order`). JSON schemas regenerated; API container rebuilt.

**Checks:** validator passes; server tests pass (96); a live test set a chapter label, an item label and an overview label, saw all three in the rebuilt sidebar, then restored both files.

## 2026-11-18: Narrative threads in the right sidebar

An event's or encounter's page now has a **Narrative threads** section under "On this page", linking to each thread the item is on. A thread counts when a connection carrying it leads into or out of the item (including its variants' connections), or when the item links to it. The Burden's phase pages show The Burden's threads. Pages that aren't about an event or encounter show no section; so would an item on no thread (none today: all 33 have at least one). A thread with a `color` gets a matching dot.

The section is in the desktop right sidebar only; on narrow screens Starlight folds "On this page" into a dropdown, and the threads stay listed in the page's own Leads to / Led from lines.

- **Files:** `src/components/overrides/PageSidebar.astro` (new; Starlight's sidebar, then the threads), `astro.config.mjs` (registers it), `src/lib/registry.mjs` (`threadsOf`), `src/schemas.mjs` (`rpEntity`: the entry a generated page shows), `src/pages/[area]/[slug].astro` (passes it). JSON schemas regenerated.
- **Checks:** validator passes; the running book rebuilt; The Calling shows Pépé Sylvya and The Keeper, The Burden and its phase pages show its six threads, Running and part pages show none; the designer build checks 35,554 internal links in 345 pages.

## 2026-11-18: Opening chapter reconciliation

Expanded **Bad Maps** and **Prisoners** into compiled GM-facing scenes, with conditional NPC availability, player choices, aftermath, and handoffs. Added separate entries for the Evin reconstruction (Baby) and Evin's cloth toy Source, preserving the current source statistics and linking reusable rules instead of duplicating their ownership. Corrected The Calling's arrival wording, clarified The House of Abiding's editorial staging, and removed Kivren's obsolete assumption that Gressa necessarily dies.

Recorded source and recovered conversation evidence, superseded proposals, editorial additions, and unresolved decisions in `adventure/sources/opening-reconciliation.yaml`. These scenes are compiled drafts, not playtested or declared run-ready. Open questions include arrival order, response timing and roster, cloth-toy durability, unusual Source-transfer and Scar outcomes, and exceptional detention outcomes. Later Evin scenes and Duskwood remain subsequent migration work.

The migration now inventories the twelve current source documents. Campaign Synopsis is retired in favour of Campaign Vision and Campaign Outline. Updated the book plan, landing-page navigation, migration map, and coverage inventory; the inventory contains 333 sections with none unclassified. Original source exports remain unchanged.

Made source-folder selection configurable, corrected Astro's handling of Windows source paths, and made designer commands portable. Normal book validation no longer requires the original exports; explicit `--sources` validation checks their provenance. Coverage regeneration fails without source documents rather than replacing the inventory with an empty one.

- **Checks:** entity/reference validation and explicit source-provenance validation pass (282 entities, 123 Markdown files, nine migration concepts). GM build passes with 327 pages and 30,891 internal links; designer build passes with 346 pages and 35,765 internal links. The GM privacy scan passes. Generated HTML checks confirm the encounter's embedded statistics and aftermath content. Missing-source failure behaviour and inventory preservation were checked. The local browser preview could not connect, so visual layout has not been verified.
- **Commits:** none; the user handles commits.

## 2026-11-18: Parts I and II handbook and setting pass

At the user's request, moved the authoring priority to the overview and Colony setting before further narrative chapters. The nineteen pages in `docs/running/` and `docs/setting/` now contain compiled prose or reviewed existing drafts: navigation, campaign branches, Identity lessons, the Veiled primer, Colony Turn guidance, faction operations, session preparation, rewards, promises, history, districts, traditions, institutions, factions, and people. Readiness remains **compiled**, not playtested or closed.

Added five owning rules for Identity and Stabilization, Anchoring and Resolution, Faction Goals and Champions, the Colony Turn, and Act III Front Outcomes. The primer now links procedural owners instead of repeating numbers or scripting the first encounter's aftermath. The current source and adopted review decisions govern faction draws, guards, Priority, Character Phase ordering, and Stress; retired versions were not reintroduced.

Added generated setting directories for NPCs by faction and location, all locations by parent, and faction perspectives with the four social classes separated from the seven factions. They show baseline facts, including Forgotten states and unassigned locations, directly from the owning entries. Corrected the Order's references to the Colony's founding and Aletheia as the first name in the Book, and removed the Ritual Chamber Asset's fixed annual schedule.

Evidence and unresolved questions are in `adventure/sources/parts-1-2-reconciliation.yaml`. Remaining gaps include five versus six Identity Keystones (the Dawn Charter conflict), advancement and treasure planning beyond the documented six-PC level-12 encounter baseline, canonical map selection, some setting-record discrepancies, and front deadline tuning. Original source exports and live app state were not changed.

- **Checks:** source validation passes (287 entities, 128 Markdown files, 15 migration concepts); four directory tests pass. Rendered HTML checks cover all nineteen pages, both NPC groupings, 37 locations, and separate faction/social-class groups. GM build and search pass with 332 pages and 32,042 internal links; designer build and search pass with 351 pages and 37,094 internal links. GM privacy scan passes. An initial Windows search-index file-access failure was resolved by rebuilding with normal file access. Visual layout remains unverified.
- **Migration tracking:** 333 source sections, zero unclassified, 115 in progress, three previously migrated; the new material is not marked fully migrated merely because it builds.
- **Commits:** none; the user handles commits.

### Follow-up ruling: six Keystones; level schedule deferred

The user confirmed **six Identity Keystones**, with the **Dawn Charter supporting Choice**. Context remains without a Keystone. Added `rule.keystones` as the owning reference for the mapping and access limits, and updated the Identity and rewards chapters and reconciliation records. The six existing Asset Keystone flags already match this ruling. Tools still require evidence and do not replace local recovery, Restoration, or a person's actual agency.

The user explicitly left the level schedule open. The six-PC level-12 encounter baseline remains documented without turning it into an advancement schedule. Source exports remain untouched; no commits made.

Source validation, both builds and search indexes, link checks, and the GM privacy scan pass after this ruling (333 GM pages; 352 designer pages). The rendered Keystone reference and all six Asset flags were checked.

## 2026-11-18: Remaining campaign draft and context reconciliation

Compiled the remaining Act I material, all Act II routes and transitions, five Act III fronts, four Burden phases, Aletheia, and The Light Remains. All 33 events and encounters now have compiled bodies. Added the mechanical owners required by those chapters, plus Reconstruction and Resonance, Corrupted Engrams, Tuned Suppression, and Controlled Routing. Expanded the rule index, quick reference, and faction-method guidance. NPC identity remains owned by NPC entries; scene aftermath remains in chapters; Source-derived statistics use their owning references.

Recovered context from sixteen accessible campaign-chat excerpts and recorded a lookup for every event and encounter in `adventure/sources/remaining-reconciliation.yaml`. The excerpts were bounded, supplied no older cursor, and omitted linked attachments; this is not exhaustive history recovery. Explicit user decisions were distinguished from assistant suggestions. Notable reconciliations include Black Claw Gorge, Vara remaining remembered after the stopped-path resumed Reading fails, branch-specific Observer/eclipse timing, five-front consequences, and the standalone finale source’s Wound → Composite → Echo → Chorus order.

Authored missing prototype details under the user’s autonomy instruction and recorded them in `MIGRATION-REVIEW.md`: Duskwood profile completion, missing Source values, Sunny troop recovery timing, Milltown numerical hazards and a deterministic Floodwarden sequence, Open Door hazard numbers, announced fictional deadlines, and exceptional ending fallbacks. Preserved the source’s Milltown collision degrees and per-debris-piece frequency. Corrected import errors that treated AC labels as creature traits. These decisions are drafts for review, not retroactive user approvals or playtest results.

Added five player-only Markdown exports for the display labels, Celia’s procedure, Focus card, Ledger, and Material Concordance. Exports allow only explicit player-facing blocks and reject nested directives; GM notes and the sealed key remain excluded. The actual generated downloads were compared with their filtered content.

The inventory covers 333 source sections: none unclassified or unreviewed, 330 in progress and three previously migrated. Reviewed ranges identify their chapter and reference destinations; design criteria are retained in `adventure/sources/design-review.md`. “In progress” deliberately preserves pending meaning-changing review and preparation. Source exports remain unchanged, and no commits were made.

**Validation:** source-provenance and entity/reference checks pass (366 entities, 209 Markdown files, 17 migration concepts), with no stale references. All six directory/export tests pass. Final GM build: 411 pages, 40,353 internal links, successful search index and privacy scan (846 files; 255 private snippets). Final designer build: 430 pages, 46,588 internal links and successful search index. Additional content checks confirm 33 compiled scene bodies, five correct player exports, corrected profile traits, and non-overlapping prototype barrier placements. Browser visual layout, encounter balance, and physical components have not been playtested. Advancement and the other preparation items in `MIGRATION-REVIEW.md` remain open.

## 2026-11-19: Review of the source-doc conversion; fixes

Four independent reviews of commit 2320b6e. Open items and decisions are in `CONVERSION-REVIEW.md`. Fixed here:

- **App round trip:** 30 app-owned files (29 events and encounters, plus Serevan) had been rewritten by js-yaml: the schema line was dropped and text was folded at 120 characters. The app would have rewritten each one on its next save. I rewrote them with the app's own serializer; parsed values are identical in all 268 files. The byte-for-byte server test passes again.
- **Player downloads:**
  - each handout had the download link typed in three times; the handout page now renders one link itself;
  - GM material inside player blocks moved into GM notes: the Concordance's §9 (the editorial standard) and two GM-voice lines; the Ledger's "give an excerpt only when…" instruction; two dossier sentences that resolved red herrings; and "non-Spider" wording;
  - the exporter now refuses raw HTML, links, images, link definitions and unclosed blocks, leaves a block's label out, and keeps a bare `word:word` as prose;
  - downloads exist only for handouts that have a player block (`audience` defaults to players);
  - the privacy scan now covers the `.md` downloads;
  - the dev server serves `.md` as Markdown;
  - new test file `scripts/player-handout-safety.test.mjs`.
- **Contents list:** generated entry pages now pass their headings to Starlight (Synopsis, the body's headings, Connections, path variants), so long item pages have a working "On this page".
- **Editor:** accepts `::directory` (it had refused to save the four directory pages).
- **Remark:** a failed `::directory` no longer skips the node after it.
- **Directory:** a stale id shows as missing (it used to read "Not recorded"); a missing key no longer crashes.
- **Designer notes:** an entry's `design:` note renders even when the entry has no provenance (the invented Duskwood numbers' flags were hidden).
- **Validator:** provenance checks run whenever the source exports are present. `--sources` still demands them, and `--no-sources` skips them.

**Checks:** validator passes (with source checks); 12 node tests and 96 server tests pass. The GM build has 411 pages and 43,113 links, and the privacy scan covers 851 files. The designer build has 431 pages and 49,470 links. Screenshots confirmed the contents lists, the single download link and the designer note.

### Follow-up: the user's rulings on the review (2026-11-19)

- **Second Reading (stopped path):** it happens during the Confluence, while the Party is in the Assembly with the factions; they don't interrupt it, and the Book rejects it. I rewrote the Confluence's stopped branch (and removed the "if Darkwing prevents the rite" fallback) and Eclipse's stopped variant and branch.
- **Pépé Sylvya is a Keeper:** in Playing for Keeps, Pépé is now Adult / Keeper / Archive. Iven Quill, an ordinary recorded life, takes Adult / Civilian / Archive, so the 18 combinations stay unique.
- **Party level:** expected to be 12 or 13, possibly higher. The progression page and four encounter passages now say this; tuning still refers to six level-12 PCs.
- **The Keeper host is corporeal** (Aletheia now agrees with The Burden).
- **Serevan is an Elf.** This was already rendered (the trait derives from the NPC entry); the NPC's design note is updated.
- **The Veiled formula supersedes the source's arithmetic.** No change: the book already shows DC 32.
- **No provisional markers:** removed from GM-facing text in 31 files. Provenance headings that quote a source heading, and the Spider Focus record code, are unchanged.
- **Not a defect:** the Pépé Sylvya thread is the records investigation by design.

Checks: validator and server tests (96) pass. A copy of the content before these edits is in the session scratchpad (`pre-rulings/`).

## 2026-11-19: Full integration fixes

**Storage:**
- **Factions are `.md` files** (frontmatter is app data; the body is the book's), like events. `CanonStore` uses `.md` for the faction kind; the 11 files are wrapped, already in the app's canonical form, with parsed values unchanged. One server test assertion and ADVENTURE-BOOK-PLAN.md §10 updated. API image rebuilt (not started).
- **Clearing House restored to `locations/clearing-house.yaml`** (with its provenance), so the app sees it again. Its GM guidance moved to a new "Resources: the Clearing House" section on the Act II part page; the "not a sixth encounter" rationale became a designer note.

**Narrative** (all of CONVERSION-REVIEW §2):
- **Witness Me:** invented path variants removed.
- **The Institute:** variants rewritten from the Outline's Branch Texture, with `:::branch` blocks.
- **The Thin Place:** a GM "Demonstration" section (an ordinary object as a second Source); the duplicate heading renamed.
- **An Opportunity:** the Party must choose a side.
- **Stale references:** the Synopsis citation and "ninth crisis board" removed.
- **Totality:** a path-neutral synopsis, plus variants and branches.
- **Act II and Act III overviews:** Act Question and Emotional Progression added; Act III phase names now match the phase pages.
- **Branch markup:** Phase IV's path differences are now `:::branch` blocks; the Observer has `variesBy` and order 2.
- **Headings:** empty headings filled or removed (The Manor, Aletheia); The Burden's source section numbers dropped, and its §11–12 now link to the events that own that material.
- **Duplicated mechanics:** Phase II's restated numbers replaced by a link; Raw Weight uses `:stat`.
- **Smaller fixes:** Witness Me's duplicate provenance removed; Phase IV heading levels corrected.

**Rules and entries:**
- **Silas Venn:** the summary follows Character Briefs.
- **Act III fronts:** the rule owns the front, faction, goal, Asset and guard table, and "Damaged" means half contribution. Faction Operations links to it.
- **Routing and suppression:** Containment, Controlled Routing and Tuned Suppression each own one procedure and link each other.
- **Rule template:** every rule has Definition and Procedure sections, summaries and, where scoped, `appliesTo`. The primer links every Veiled rule, and the two orphan rules now have inbound links.
- **Gazetteer:** Abiding Way contains the slums.
- **New goal file:** `goals/answer-the-reckoning.yaml` (see CONVERSION-REVIEW §3).
- **Stale descriptions:** Glossary and GM Truths.

**Creatures, hazards and Sources:**
- **The Eclipse** moved to the Monument of the First Keeper.
- **Duplication removed:** a duplicate heading, three repeated stat or resistance passages, and source labels in five creature names.
- **Counterfeit Weaver:** `abilityDC` added and the pre-Remaster school trait dropped.
- **Veiled House:** the Class I–V table restored (it matches the formula).
- **Memory hazards:** the HP triggers now link to their owner.
- **Strikes:** structured `strikes:` added to 30 creatures, transcribed from their prose.

**Tooling:** coverage regeneration skips retired documents and refuses to run when any document the inventory covers is missing.

**Checks:** validator passes (367 entities, 219 Markdown files); 12 node tests and 96 server tests pass, including byte for byte. The GM build has 412 pages and 43,365 links (privacy scan: 853 files). The designer build has 432 pages and 49,730 links. Coverage regenerated (one new citation).

## 2026-11-19: Reference entries in the sidebar

- `adventure/astro.config.mjs`: each Reference index (Bestiary, NPCs, Rules Reference, …) is now a collapsed sidebar group: an "Index" link to the index page, then every entry with a page, sorted as the index page sorts them (full name, alphabetical). Starlight opens the group holding the current page, so an entry page is highlighted under its parent. Indexes with no entries (Items and Treasure, Maps) stay plain links. The base-stripping of entity URLs is shared (`stripBase`) with the part sidebar.
- Checks: GM build 412 pages, 180,479 internal links, validator and privacy scan (853 files) clean; designer build 432 pages, 193,484 links clean.

## 2026-11-19: New part, The Veiled

- New part `docs/veiled/` (part.the-veiled), after The Colony; the acts' `sidebar.order` moved to 3–5. It holds the primer (moved from `running/veiled-primer.md` to `veiled/primer.md`, sidebar label "A Practical Primer") and The Seven Components of Identity (moved from `running/`), then two chapters: **Rules** (the sixteen Veiled rule entries in reading order; Colony Turn, Faction Goals and Act III Front Outcomes stay in Rules Reference) and **Veiled Sources** (all source entries by name). Links in `running/index.md`, `campaign-at-a-glance.md` and the primer updated.
- Entries keep their URLs and their Reference index pages. An entry listed in a part's chapter no longer also appears under its Reference group, so each page has one place in the sidebar; Reference › Veiled Sources is now a plain link to its index.
- Tooling: a chapter can list `entriesOf: <type>` (every entry of that type, by name) as well as `entries:` (schemas.mjs, registry.mjs); a part with chapters lists its own folder pages after the part page in the sidebar (`loadParts().pages`); the validator checks `entriesOf` names a type with pages and that chapter `entries` exist. The part-page text for `reference` chapters now reads "For reference: available at any point." (it said "in the act").
- Coverage: page keys renamed (`page:veiled/primer`, `page:veiled/seven-components`) in the inventory script, `sources/coverage.yaml` and `sources/remaining-reconciliation.yaml`; part numbers in the coverage labels shifted (acts IV–VI, Reference VII). `parts-1-2-reconciliation.yaml` is a dated record and keeps the old paths. BOOK-STRUCTURE.md §1 has the new Part III.
- Checks: validator clean; 12 book tests pass; GM build 413 pages, 180,949 links, privacy scan 856 files clean; designer build 433 pages, 193,962 links.

## 2026-11-19: Factions and Faction Goals in The Colony

- `docs/setting/index.md` (part.the-colony) now has two chapters, **Factions** (`entriesOf: faction`, all 11 entries including the social classes) and **Faction Goals** (`entriesOf: goal`, all 54), shown after the part's own pages in the sidebar and listed on the part page (`::part-contents`); two rows added to its Finding Your Way table. Reference › Factions and Reference › Faction Goals are now plain links to their indexes. BOOK-STRUCTURE.md §1 Part II updated.
- Checks: validator clean; GM build 413 pages, 181,020 links, privacy scan 856 files; designer build 433 pages, 194,033 links; server tests 96 pass. (The first GM build of this pass reported broken links in a partly written `dist/`; an immediate rebuild was clean, as on the earlier occasion. Likely iCloud syncing the output folder.)

## 2026-11-19: Stat block variants in the Reference sidebar

- `adventure/astro.config.mjs`: a Reference sidebar entry adds its stat block `variant` in parentheses, as the index page does, so Serevan's two blocks read "Serevan Ilvar (The Reading)" and "Serevan Ilvar (The Succession)" (Uldren and Vara also gain "(The Reading)"). Before, both Serevan entries were labelled with the name alone.
- Checks: GM build 413 pages, 181,020 links, privacy scan 856 files; designer build 433 pages, 194,033 links. The first GM build again wrote an empty `dist/` (0 pages checked); a rebuild was clean.

## 2026-11-19: One stat block per NPC (Serevan, Uldren, Vara)

- Serevan's two blocks (`creature.serevan-reading`, `creature.serevan-succession`) are merged into `creatures/serevan-ilvar.md` (`creature.serevan-ilvar`), by the user's ruling. They differed only in Stay Your Hand (DC 34 / DC 35), so it now reads "DC 34 Will save (DC 35 in the Succession)" and the Succession note is an "In the Succession" section. Both provenance headings kept; `level:` removed (it comes from the NPC, 14). `previousSlugs: [serevan-reading, serevan-succession]` redirect.
- Uldren and Vara had one block each, labelled `variant: The Reading` only because the blocks are level 10 and the NPC entries said 7 and 2. Ruling: the source's level 10 is right. `npcs/uldren-harthwright.md` and `npcs/vara-cairn.md` now say `level: 10` (headers read "Human Rogue 10", "Human Psychic 10"); the blocks lost `variant:` and `level:` and are renamed `creature.uldren-harthwright` / `creature.vara-cairn` (from `uldren-reading` / `vara-reading`, which redirect).
- References updated: `encounters/the-reading.md`, `docs/act-3/the-burden-phase-4.md` (`::embed`), `sources/remaining-reconciliation.yaml`, `sources/coverage.yaml` (regenerated).
- Checks: validator 366 entities; GM build 416 pages, 180,179 links, privacy scan 858 files; designer build 437 pages, 193,171 links; server tests 96 pass. The first designer build again wrote a partial output folder (broken source-doc links); a rebuild was clean.

## 2026-12-01 — "Sources and Active Sources" renamed "Sources"

- `rules/sources-and-active-sources.md` → `rules/sources.md`: name "Sources", id `rule.sources`, slug `sources`; `previousSlugs` gains `sources-and-active-sources`, so the old URL (and the three before it) redirect to `/rules/sources/`.
- References updated: every `{#rule.sources-and-active-sources …}` in content (section attributes unchanged), the Veiled part's chapter entries, `bad-maps` links, `scripts/coverage-inventory.mjs` RULES, `sources/coverage.yaml` (regenerated); BOOK-STRUCTURE.md §1 Part III.
- Checks: validator clean; GM build 450 pages / 197,034 links, privacy scan 920 files clean (the first attempt failed on a missing `.prerender` chunk, the usual iCloud problem; a rerun was clean).

## 2026-12-01 — Three more Veiled rule renames

- "Dispersal and the Stabilization Window" → **Dispersal and Stabilization** (`rule.dispersal-and-stabilization`, `rules/dispersal-and-stabilization.md`).
- "Recovering and Restoring Identity" → **Recovering Identity** (`rule.recovering-identity`, `rules/recovering-identity.md`).
- "Containment, Routing, and Suppression" → **Containment** (`rule.containment`, `rules/containment.md`). Its `previousSlugs` no longer lists `containment` (now its own slug) and gains `containment-routing-and-suppression`.
- Each entry's `previousSlugs` gains its previous slug, so the just-retired URLs and the pre-merge ones redirect to the new page.
- References rewritten in content (ids; `section=` attributes unchanged; `:ref` text that named a page now uses the new name), `scripts/coverage-inventory.mjs`, `sources/coverage.yaml` (regenerated), `sources/migration-map.yaml` targets, the Veiled part's chapter entries, and BOOK-STRUCTURE.md §1 Part III.
- Checks: validator clean; GM build 452 pages / 197,038 links, privacy scan 922 files clean (two build attempts failed first, the usual iCloud problem; the third was clean). Redirects and the sidebar checked in the output.

## 2026-12-01 — Veiled rules: planning-review corrections

- **Rule decision, Window timing** (`rules/dispersal-and-stabilization.md`, new "When the Condition Breaks"): Pressure accumulates only while the Reconstruction Condition is true. When it turns false the Window ends at once (the breaking action adds none) and the Source is dormant and safely exposed; Identity work continues there without Pressure; a condition that becomes true again opens a fresh Window at Pressure 0. Closing no longer lists "condition false"; the Bad Maps example is reordered to show it. This resolves the design note's open question, recorded there as a ruling with the untested-clock note (about 10 non-exempt actions at Class I, about 5 at Class V; playtest Bad Maps and The Burden before tuning).
- `rules/recovering-identity.md`: Stabilization is about what reality is reconstructing (usually a forgotten life; also a relationship, an event, or genuine Weight versus an observer-supplied Form); Fragments and Acceptance wording broadened to match; Restoration may also happen while the Source is dormant and safely exposed (links the new section).
- `rules/anchoring-and-resolution.md`: opening and the Connection question no longer assume one Forgotten person.
- `rules/sources.md`: creature, institutional and distributed Sources must have their Ward-bearing interfaces (what bears the Ward, whether attacks strike Ward or body, what counts as contact, movement) stated in their Source entry or encounter before play. Not yet done for Gressa as the cloth toy's post-Rupture Source (`veiled-sources/evin-cloth-toy.md`); needs a user ruling.
- `rules/reconstruction-and-resonance.md`: the Echo Imperative is a common pattern ("often has… can"), not a requirement.
- Reference check: no pre-merge rule id remains in content, scripts, coverage or migration-map targets; the app does not model rule ids; `:stat` values name Source ids and are unaffected.
- Checks: validator clean; GM build 452 pages / 197,047 links, privacy scan 922 files clean.

## 2026-12-01 — Living creatures share Mnemonic Backlash (user ruling)

- `rules/sources.md`, Touching an Active Source, new step 4: when contact triggers Backlash from a Ward around a living creature (a living Source, or a creature the Ward encloses or binds), that creature also attempts the basic Will save against the Source DC and takes the same rolled damage on its own degree of success. Reflection stays with the contacting creature; if it critically succeeds, the living creature is the endpoint (one save, not two). The creature/institutional/distributed Sources paragraph now asks entries for Ward-bearing interfaces, contact and movement only, since attacks and Backlash follow the universal rules. Ruling recorded in the entry's design note, with the reading taken ("a percentage" = the basic-save degrees).
- `veiled-sources/evin-cloth-toy.md`: new "Gressa's Ward" (her body bears the Ward once one exists; attacks strike the Ward first; touching her is contact and she shares the Backlash, so Backlash that kills her causes another Rupture; she moves as a creature). Closes the gap noted in the previous entry.
- `encounters/the-tangled-web.md`, The Webbed Witnesses: a restrained person shares the Backlash from ordinary handling of the web. Slicing's concentrated Backlash and the web's calibration remain the encounter's open items.
- Checks: validator clean; GM build 452 pages / 197,050 links, privacy scan 922 files clean (one build retry, iCloud).

## 2026-12-01 — Act I chapter "Session 3 investigations" renamed "Incursion Investigations"

- `docs/act-1/index.md`: chapter key `session-3-investigations` → `incursion-investigations`, title → "Incursion Investigations". The three encounters in it (`a-life.md`, `containment.md`, `duskwood.md`) now name the new key in `chapter:`. `sources/narrative-outline.yaml` section title updated to match. Chapter keys don't appear in URLs, so no redirects are needed. The prose in `the-reading.md` ("the Session 3 investigation") and the dated reconciliation records are left as they were.
- Checks: validator clean; GM build 452 pages / 197,060 links, privacy scan 922 files clean.

## 2026-12-01 — Links repaired after the user trimmed "Preparing Act I"

- `events/the-house-of-abiding.md`, What Carries Forward: the link to the removed "Running the Colony Turn in the App" section of Preparing Act I now points to `running/colony-turn.md#running-the-turn-in-the-application`.
- `docs/running/index.md`, Before the First Session: Preparing Act I no longer carries the packing plan, so the sentence now sends readers to the Act I component inventory for it.
- `docs/act-1/preparing-act-1.md`: the opening link to the general GM approach pointed at a page that doesn't exist (`/docs/running/running-the-game/`); it now points to `/docs/running/preparing-and-running-sessions/`.
- Checks: validator clean; GM build 452 pages / 197,046 links, privacy scan 922 files clean.

## 2026-12-01 — Act I component inventory and campaign record removed; encounters own their components (user request)

- **Deleted** `docs/act-1/components.md` (Act I Component Inventory), `docs/act-1/campaign-record.md` (Act I Campaign Record), and the nine thin `inventory/act-one-*-kit.md` entries that only pointed at the inventory page. The scenes' `inventory:` frontmatter no longer lists them; The Reading keeps `inventory.book-of-names-prop`. Backups are in the session scratchpad (`act1-components-backup/`).
- **Encounter-owned components.** Bad Maps, A Life, Containment, Duskwood and The Reading each gained a `### Table Components` subsection in GM Preparation, split into **Required play materials** (map and grid size, PC and NPC tokens, creature markers, Source/slot/mechanism markers, trackers and counters, initiative and condition markers) and **Optional presentation** (sculpted miniatures, printed maps, physical props standing in for markers or cards). The four narrative scenes (The Calling, The House of Abiding, Prisoners, An Opportunity) now say that no map, miniatures or props are needed.
- **Unrequested props dropped:** P1 (Pépé's mail and the directory slip), P2 (Vara's map and correction overlay), P4 (compass card), P5 clue faces (the E.P. initials now sit on A Life's four required Source cards), P6 (Containment's medication card and obligation slips; the scene now names the four obligations), the Calling's box of correspondence (now in-fiction scene dressing), and An Opportunity's offer notes.
- **Trust 0–4 throughout; Agency Stance removed.** The Reading's Trust section lists the four opportunities and uses `Appeal DC = 40 − (2 × Trust)` (40/38/36/34/32; the best case is unchanged at 32). An Opportunity's three-way stance is now the fourth Trust opportunity (earns 1 Trust or nothing). Prisoners, Reading and Its Branches, Preparing Act I and the Act I overview design note no longer mention the stance.
- **Narrative stages, not session numbers:** The Reading ("the Incursion Investigation"), The House of Abiding ("If the session ends here", "in this scene"), Aletheia ("in Bad Maps"). The Colony Turn rules' "from Session 2 onward" is left as is: it is the real-session cadence of the app, not Act I preparation.
- **Campaign state:** references to the Act I record now say the application or the GM's own notes (Preparing Act I, the Act I overview, A Life, Containment, Act II campaign record, Preparing Act II). The five map entries, the Geography page and the Running overview now point to each encounter's Table Components.
- `BOOK-STRUCTURE.md` Part IV: chapter renamed "Incursion Investigations" (missed in the earlier rename) and a note that Act I has no inventory or record page. `sources/coverage.yaml` regenerated. Dated records (`sources/*.yaml`) left as history.
- Checks: validator clean (405 entities); GM build 450 pages / 195,220 links, privacy scan 939 files clean; designer build 470 pages clean; book tests pass (15).

## 2026-12-01 — Act II and III: component inventories and campaign records removed; encounters own their components (user request)

- **Deleted** `docs/act-2/components.md`, `docs/act-2/campaign-record.md`, `docs/act-3/components.md`, `docs/act-3/campaign-record.md`, and the 24 `inventory/act-two-*-kit.md` / `inventory/act-three-*-kit.md` pointer entries, with their `inventory:` frontmatter in the scenes. Only `inventory.book-of-names-prop` remains. Backups in the session scratchpad (`act23-components-backup/`).
- **Table Components** (required play materials vs optional presentation) added to Old Town, The Shape of Someone, Playing for Keeps, Revolutionaries, Witness Me, Sunny, The Breach, Milltown, The Tangled Web and The Open Door, built from each scene's own prep text and the former inventory rows, with map size from the map entries. The Thin Place (twelve Form prompts, six station cards, Face and demonstration markers) and Totality (five front cards, delegate roster) are events with required cards, so they list them too. The other events say no map, miniatures or props are needed.
- **The Burden:** its "Book / Table Prop Structure" section was inside a designer-only `:::design` block, so GMs never saw it. It is now the published `## Table Components` section (common pieces, a map per phase, optional presentation, then each phase's required list); Performance Ownership and Remaining Work stay designer-only. GM Preparation links to it.
- **Props dropped:** Revolutionaries' damaged-maneuver evidence (the GM describes the diagram), Sunny's physical whistle (optional sound cue), the Manor's lead cards and large sheet (the map annotations handout stays), The Way Out's tunnel sketch and family-mark copy, The Veiled House's Hearth sketch and knocker marker (Witness Me owns the Hearth), the Thin Place's GM slips, the Institute's damaged-notation prop, and the Observer's correction-in-Marek's-hand prop (now something the GM knows). Existing handouts are unchanged.
- **Guidance kept from the records:** Act III's "Narrative Payoffs and Continuity" (the payoff table) moved to Preparing Act III; the Running page's link and Aletheia now point there. Act II's board-pause rule (photograph a board; don't reshuffle, restore capacity or remove Names) moved to Preparing Act II. Act III's phase-pause rule (a break preserves positions and triggers; no refreshed resources) moved to Preparing Act III's finale packing. The fill-in worksheets are gone.
- **Links and wording:** the Act II and III overviews and preparation pages, The Confluence, Eclipse, Totality and Aletheia now refer to each encounter's Table Components and to the application or the GM's own notes. Preparing Act III's "GM worksheet" for Finale Pressure is now "your own notes".
- **Records:** `scripts/coverage-inventory.mjs` and two confirmed rows in `sources/coverage.yaml` (Campaign-Wide Promises, Campaign Foreshadowing) now home to `page:act-3/preparing-act-3`; coverage regenerated. `BOOK-STRUCTURE.md` Part IV note now states the convention for all three acts.
- Checks: validator clean (381 entities); GM build 446 pages / 191,728 links, privacy scan 910 files clean; designer build 466 pages / 205,050 links clean; book tests pass (15).

## 2026-12-01 — Act I chapter "Arrival and the first Incursion" renamed "Arrival"

- `docs/act-1/index.md`: chapter key `arrival-and-the-first-incursion` → `arrival`, title → "Arrival". The Calling, The House of Abiding, Bad Maps and Prisoners now name the new key in `chapter:`. `sources/narrative-outline.yaml` and `BOOK-STRUCTURE.md` Part IV updated to match. Chapter keys don't appear in URLs, so no redirects are needed. `sources/opening-reconciliation.yaml` and `remaining-reconciliation.yaml` are dated records and keep the old key.
- Checks: validator clean; GM build 446 pages / 191,728 links, privacy scan 910 files clean (iCloud retries).

## 2026-12-01 — The Calling: Before Play reduced to a preparation checklist (user request)

- `events/the-calling.md`: the synopsis is the user's rewrite (now a folded `>-` block, because its colon broke plain YAML). Before Play is now four items: the handout, the evidence, the characters to review and the materials, linking to the mission order, What the Records Show and Perrik's entry. The investigation guidance (no required sequence; no check needed to notice the contradictions; abilities corroborate, trace or challenge) moved to the start of What the Records Show, and Perrik's eighteen-month timeline to just after its table, next to the historical eclipse row.
- `npcs/perrik-tallow.md`: Portrayal Notes replaced with the fuller portrayal paragraph from The Calling ("The comedy is in his presentation, never his competence"). The section heading is unchanged, so the app's character profile still finds it.
- `BOOK-STRUCTURE.md`: Before Play convention recorded (preparation only; characterization, mechanics and evidence advice have their own homes). Other scenes not yet converted.

## 2026-12-04 — Book editor: sticky title bar, live preview, and the wait after a save (user request)

- **Sticky title and toolbar** (`src/components/overrides/PageTitle.astro`, `src/editor/toolbar.js`): once the title scrolls away, a compact bar with the title, Edit/New/Delete and the build status stays under the top bar, over the content column only. Anchored headings land below it (the scroll padding includes its measured height). At phone width it sits under the mobile "On this page" bar.
- **Source | Split | Preview** (`src/editor/editor.js`): Split is the default and the choice is remembered (`localStorage` `rp-ed-mode`). The preview updates about 350 ms after typing stops and opens at the section the page was showing. Links in it open in a new tab; `#section` links scroll the preview.
- **Preview rendering** (`src/lib/preview.mjs`, `POST /docs/__preview` in `scripts/serve.mjs`): the build's own Markdown pipeline, about 30 ms per render. Its output is identical to the built HTML for a book page, a part page (`::part-contents`), an encounter, a hazard and a creature. Entry pages mark their body `data-rp-body` (`src/pages/[area]/[slug].astro`) so the preview and the post-save update replace only that part; CSS keeps the first block's spacing unchanged.
- **After a save:** the editor closes. The page shows the saved body and title, and the status line says the book is rebuilding. The sidebar fades if a field that shapes it changed, and "On this page" fades if the body changed. Edit/New/Delete are disabled until the build is done, then the page reloads at the same scroll position. A failed build shows its errors and **Edit again**. Create and Delete report through the same status line. Every page watches `/docs/__build`, so a rebuild started elsewhere pauses editing and offers **Reload**.
- **Whole builds only** (`scripts/serve.mjs`): builds go to `dist-next/` (same checks as `npm run build`) and replace `dist/` with two renames. `astro build` used to empty `dist/` first, so pages returned 404 during a rebuild. In testing, 17 requests during a rebuild all returned 200. `dist-next/` and `dist-prev/` are in `.gitignore`. `npm run build` is unchanged.
- **One build per save:** iCloud Drive reports a changed file again four or more times over about 15 s while it syncs, and each event started another whole build (a save took ~29 s to reload). The watcher now counts a change only when the modification time or size differs. A save now reloads in ~10 s.
- Checks: GM build clean (validate 381 entities; privacy scan 911 files clean). Browser runs in Chrome (Colony API stubbed, real book server and rebuilds): the compact bar, Split, Preview and Source, typing into the preview, save, the faded sidebar and TOC, disabled buttons, reload with scroll kept, a failed build with Edit again, a rebuild from elsewhere, the anchor offset, and a 390 px phone layout.
- Needs Node 24 (`.nvmrc`); Astro 7.4.7 refuses Node 22.22.

## 2026-12-04 — Veiled Sources: one statistics table, generated; embeds carry it (user request)

- **Shared table** (`src/lib/veiled.mjs` `sourceStatsHast`): a Source's statistics, derived from `class` and `sourceLevel`, rendered the same way on its page and in embeds, as `statblockHast` is for creatures. Rows and labels follow the authored tables: Class, Source Level, Source DC / Ward AC (Ward AC is the Source DC, Rules: Sources), Ward HP, Mnemonic Backlash, Active Bulk minimum, Stability Threshold and Rupture radius (the rules' wording).
- **Source page** (`src/pages/[area]/[slug].astro`): the table is under a generated `## Source Statistics` heading (`#source-statistics`, listed in "On this page"), in place of the template's old table with no heading.
- **Bodies:** the `## Source Statistics` heading and its 8-row table removed from 20 Source files (all but `egress-central-scar` and `evin-cloth-toy`, which had none). Each removed table was checked first: its own id and the same eight keys, so nothing was lost. The "Use Active Sources, Dispersal, and The Stabilization Window" line now follows the generated table. `veiled-house`'s table of statistics by wrong Context relationships stays. Backups in the session scratchpad (`sources-backup/`).
- **Embeds** (`src/lib/remark-colony.mjs`): `::embed{#source.x}` now includes the table after its label, as a creature embed includes its stat block. A section embed (`section="…"`) stays just that passage. Bad Maps' Cloth Toy embed now shows the Toy's statistics; The Reading's Keeper-Bound Handling embed is unchanged.
- No other page held a full copy of a Source's table (checked: no table elsewhere with four or more `:stat` cells for one Source).
- Checks: GM build clean (validate 381 entities; privacy scan 911 files clean); designer build clean.

## 2026-12-04 — Fix: iCloud copies of dist/ ("dist 2" to "dist 8")

- The staged build in `scripts/serve.mjs` replaced `dist/` by renaming folders (`dist` → `dist-prev`, `dist-next` → `dist`). In iCloud Drive a replaced folder is kept as a numbered copy, so each rebuild left one: `adventure/dist 2` … `dist 8`. Six were empty; `dist 6` held 883 build files, which showed as untracked changes (git ignores only `dist/`). All seven were deleted (they were copies of build output).
- Now each build goes to `dist-next.nosync/` (the `.nosync` suffix keeps it out of iCloud). After the checks pass, the changed files are copied into `dist/` (assets before pages), unchanged files are left alone (so iCloud syncs only real changes), and files the new build no longer has are deleted. `dist/` is never renamed. `.gitignore`: `*.nosync/` replaces `dist-next/` and `dist-prev/`.
- The copy step was tested on its own (changed, unchanged, added and removed files and folders). A book server started before this fix still runs the old code; restart it.

## 2026-12-05 — A Life: creatures and Sources reconciled with the revised encounter (user request)

From the user's revised `encounters/a-life.md` and the "A Life — Creature & Source Reference Patch" (2026-12-05). The patch addresses `Creatures.md` and `Encounters.md`; those source documents are frozen, so the book entries were changed instead.

- **Infant Evin** (`creatures/evin-infant.md`, HP 10 already set by the user): Comfort Baby grants **You're Not Mommy** for the rest of the encounter (it was 1 minute), so each creature can Comfort once. **Fleeting Dispersal is replaced by Brief Stabilization Window**: the ordinary Window starting at 0 Pressure, 1d2 per non-movement action, reconstruction when Pressure exceeds an Infant-only Threshold 4, and the Cloth Toy's Class II statistics and Keeper Evin's Threshold 12 unchanged. The condition section is now "Encounter-specific condition — You're Not Mommy", with no countdown, removed at Coherence or the encounter's end.
- **Child Evin** (`creatures/evin-child.md`): Goblin-Horse is now a pure-black small goblin-taur silhouette with no visible wooden-horse detail. Ready or Not! uses ordinary PF2e Hide (a secret Stealth +26 check against each observer's Perception DC); Seek targets a fixed **Stealth DC 36**. The rolled-DC exception is gone. Found You! also triggers when an observer sees the Child after a failed Hide check. On first discovery the bow joins only if the collision actually moves it **within 30 feet** of the network, with a link to A Life's Production Layout. Fascination, Nobody Found Me!, Your Turn to Hide!, Count Down, I See You! and Little Menace are unchanged.
- **Keeper Evin** (`creatures/evin-keeper.md`): its post-Coherence Window states Threshold 12 and that the Infant exception doesn't apply.
- **Sources:** each first-activation trigger is now **30 feet** (it was 5). Cloth Toy: placed within 30 feet of the Hobby Horse after inspection, with the Infant first, plus a note on the Infant-only Threshold 4. Hobby Horse: the Child's first appearance is delayed by staging, not by a second clock, and doesn't happen if the Sources are separated first. Bow: the real bow enters within 30 feet, normally when the Child dislodges it. Fourth Source: **Evin's Medicine Case** (it was the Shaving Case), with the patch's vessel (caregiving supplies, E.P. inside the lid, no label naming Gressa) and a 30-foot trigger that starts full Coherence. Its derived statistics already matched the patch (Class I, Source Level 13: DC 31, Ward HP 140, Backlash 1d4, Threshold 14, radius 10 feet). The id and slug stay `source.evin-shaving-case`, as the patch and A Life's design note ask; a designer note records why.
- **A Life** synopsis: "a shaving case" → "a medicine case". The dated records (`sources/narrative-canon-check.yaml`, `remaining-reconciliation.yaml`) keep the old wording as history.
- Checks: validator clean (381 entities); GM build 446 pages / 192,377 links clean; privacy scan 911 files clean. On the rendered A Life page, no old rule text remains apart from A Life's own note that Fleeting Dispersal was replaced.

## 2026-12-05 — Medicine Case id renamed (user request)

- `veiled-sources/evin-shaving-case.md` → `evin-medicine-case.md`; id `source.evin-shaving-case` → `source.evin-medicine-case`, slug likewise, with `previousSlugs: [evin-shaving-case]` so `/docs/veiled-sources/evin-shaving-case/` redirects. The designer note records the old id.
- References updated: A Life's `::embed` and eight homes in `sources/coverage.yaml`. Sources are book-only (the app tracks no Source entities), so nothing in the app or database refers to the id. `sources/remaining-reconciliation.yaml` is a dated record and keeps the old id.
- Checks: validator clean; GM build 447 pages (one more: the redirect) / 192,379 links clean; privacy scan 912 files clean.

## 2026-12-08 — Heading pass: The Calling and all Act II/III events and encounters (user request)

Extends the user's Act I heading standardization (A Life, Containment, Duskwood, Prisoners, The House of Abiding). The Act II/III files haven't had a narrative pass, so this is the user's chosen "Act I skeleton, headings only": heading levels and names change and wrapper headings are inserted, but no text is moved or reworded, and `## At the Table` stays. Every changed line in the 25 files is a heading or a blank line.

- **Events (13 Act II/III):** `## GM Preparation and …` → `## Before Play`; `## Possible Next Developments` → `## Outcomes and Handoff`. A `##` scene heading is inserted where the old prep section ran into the opening read-aloud: The Next Morning, Arrival (the Manor), First Contact, Hospitality, At the Entrance, The Passage, Entering the House, The Assembly, The Man Beside the Map, The Light Thins, First Reports, The Woman After the Office, Taking Their Places.
- **The Calling:** `## The Clearing House` wraps At the Clearing House, The Mail for Pépé Sylvya, The Bells, Responses to Questions and If the Party Remains Behind (now `###`, their children `####`), matching Prisoners' Hall of Keepers grouping.
- **Encounters (10):** `## Before Play` (with `### Table Components`), plus an opening scene heading where needed (Arrival, The Shape Takes Form, The Experiment Brief, The Person in the Middle, The House Shifts, The Returning District, The Dragon Departs, The Flood Arrives, The First Performance, Welcome). Then `# Encounter` and the mechanical section renamed `## Running the …`: Chorus, Shape, Experiment, Faceoff, House, Cemetery, Breach, Flood, Archive, Sanctuary, Finale. The trailing action and procedure blocks move under it (`##`→`###`, children `####`). Systems Established/Exercised and tuning/open notes are grouped under `### GM Notes` (`####`); designer-only tuning sections get `## GM Notes` inside their `:::design` block. `If the Party Leaves…` → `## If the Party Does Not Intervene`. Stray h1s (The Shape of Someone) are demoted.
- **The Burden:** `## Before Play`; `# Encounter` and `## Running the Finale` over Entry and Persistent State through Exceptional Continuity (each one level down). Its late `## Table Components` stays where it is. The four phase pages are unchanged.
- **Nesting fixes:** Witness Me's six rooms and Secret Storage Cache go under Waypoint Clues (`####`). The Breach's two empty wrappers (Return to Service, Reinitialization and Recapture) are siblings, so nothing goes deeper than `####`. No file skips a level; `# Encounter` is the only h1.
- **Left as is:** Witness Me's two `### Set the Hearth` sections (an overview and the action reference; already duplicated, at `###` and `##`).
- Checks: validator clean; GM build 447 pages / 192,303 links clean (no anchor depended on a renamed heading); privacy scan 914 files clean.

## 2026-12-08 — Act II/III events and encounters restructured to the Act I pattern (user request)

User choices: restructure and fill the pattern's gaps with new writing; embed each encounter's main opposition; all 24 files in one pass. The spec was derived from A Life, Duskwood, Bad Maps, Containment, Prisoners, The House of Abiding, The Calling and An Opportunity.

- **Encounters (11)**, in this order:
  - a heading-less `:::gm-note` (At the table, Faction spotlight where one faction is central, Encounter objective / Trigger / Track / Finish from the old `## At the Table`);
  - `## Before Play` as bold-labelled bullets, with Table Components;
  - the narrative scene(s), with GM truth in `:::secret`;
  - `# Encounter`;
  - `## Running the …`, holding:
    - a Keep in view table;
    - `### Encounter Setup` with who-wants-what bullets;
    - `### Creatures` / `### Sources` / `### Hazard` embeds;
    - `### Rules` (Tactics, What the Party Can Do, then the encounter's own procedures);
    - `### Staging the …`;
    - the resolution mechanics;
  - `## Resolution` with `### GM Notes`;
  - the closing sections (If the Party Does Not Intervene, Printed Evidence, Front Handoff last for the Act III fronts).
- **Embeds:**
  - Old Town: the Corpus.
  - Shape: the Shape and the Face.
  - Playing for Keeps: the Occlusion and the Corrupted Engram.
  - Revolutionaries: the six rescuers and the extraction tunnel.
  - Witness Me: the House Keeper and the Veiled House.
  - Sunny: Veiled Sundara and the Shambler Troop.
  - The Breach: the Mother, her Source, the Central Scar, Sheep Duty and the observation beam.
  - Milltown: the Flood and the Floodwarden.
  - The Tangled Web: the Counterfeit Weaver and the Spider Focus.
  - The Open Door: the Welcome.
  - The Burden: the Book of Names.
  - Supporting cast stays linked.
- **Events (13):** the gm-note (At the table, Faction spotlight for the five single-faction events, Entering question); Before Play bullets; scenes in play order, with the old Opening State folded into the first scene and GM truth in `:::secret` or a GM-facing section; `## Outcomes and Handoff` last.
- **The Burden** (finale overview) has no narrative scene and no objective line. Contribution Strength stays a `###` with faction `####` and outcome `#####`: the only place deeper than four levels. Its four phase pages are unchanged.
- **Text conservation:** a checker compared each file with its pre-restructure snapshot. No body sentence was lost. The remaining "missing" lines are:
  - removed headings;
  - the "Objective:" → "Encounter objective:" relabel;
  - Revolutionaries' "procedure above" → "below" (the procedure moved);
  - The Open Door's response table turned into bold-led bullets, word for word.
  - Frontmatter is byte-identical.
- **New writing** (506 sentences: gm-note lines, Keep in view cells, who-wants-what bullets, beat headings, transitions) is listed per file in `RESTRUCTURE-REVIEW.md` for the user to review.
- **Depth:** after the restructure, Old Town's six-bodies prep, Witness Me's waypoint rooms and Set the Hearth steps, and The Tangled Web's evidence key were raised to `###` sections so their parts sit at `####`.
- **For the author:**
  - Playing for Keeps' stopped-branch text says neither Vara's nor Marek's record is the hidden subject, while its GM Key maps two of the five OCC records to them. The new Vara bullet avoids taking a side.
  - The Manor keeps its existing inline "At the table:" paragraph about the map, so the file has two such labels.
  - The Light Remains has two near-duplicate lines side by side ("The light remains", and Silas's closing note) after its summary paragraphs were spread into their sections.
- Checks: validator clean; GM build 447 pages / 192,504 links clean; privacy scan 915 files clean; designer build 467 pages / 205,830 links clean.

## The Observer and Eclipse consolidated into Totality (2026-12-25)

User ruling: the Act II event *The Observer* and the Act III event *Eclipse* are merged into **Totality**, which already holds their scenes. Both events had their bodies emptied to "DELETE THIS EVENT".

- **Deleted through the API** (`DELETE /api/narrative/events/{id}`; files and DB rows removed): `event.the-observer` (6e2cbd25-…), `event.eclipse` (63813803-…).
- **Connections redirected:** The Confluence → Totality (thread.the-observer), and The Manor's stopped variant → Totality (thread.the-observer). The deleted events' own outgoing edges (Observer → Eclipse on thread.the-reading and thread.the-keeper; Eclipse → Totality on thread.the-reading) now sit inside Totality itself and were dropped, not redirected. Follow-up (user): The Confluence → Totality now also carries thread.the-reading and thread.the-keeper, so both threads still run from Act II into Totality.
- **Totality:** `order` 2 → 1 (now first in Act III › Catastrophe). Added the links it took over (asset.ritual-chamber, npc.silas-venn) and the Observer provenance (Campaign Outline › The Observer Reveal; Character Briefs › The Observer - Silas Venn › Relationship to the Party / The Manor).
- **Prose refs → Totality:** The Confluence (handoff, outcome, design note; dropped the stale "update The Observer" instruction), silas-venn.md (second visit), running/reading-and-branches.md (path table, rewritten so that the eclipse begins at the Confluence on both paths and the Observer reveals himself in Totality).
- **Sources:** migration-map `narrative.observer-timing` targets → [the-confluence, totality] plus a 2026-12-25 reconciliation line; removed from `campaign.remaining-chapters`; coverage.yaml homes/citedBy updated. Historical review records (narrative-canon-check, remaining-reconciliation, narrative-outline, etc.) left as written.
- Checks: validator clean (379 entities).

## Integrating Player Characters (2026-12-28)

New Introduction page `docs/running/integrating-player-characters.md` (sidebar order 5, before Preparing and Running Sessions). Source: the PC integration brief, saved with the user's corrections as `adventure/sources/integrating-player-characters-brief.md`.

- **User corrections over the brief:** the thread is **required** and prepared before Session 1. The sister's archival name must be fixed before *The Institute* / *Playing for Keeps*. The PC fully remembers her at the start of Act III, in *Totality* (The Last Straw).
- **Aligned with existing canon:** the relationship is a **sister** (an adult Keeper, Read before Marek; authentic record E-1.52/a/R121-2, OCC E-9.73/c-OCC/R122-3, profile Adult / Keeper / Long-Term). The brief's distant-relative and Aletheia-as-ancestor options were dropped. "Session 3 investigation" became The Incursion Investigation.
- **Darkwing note** (brief §18): in a `:::design` block, per the user's ruling. Designer build only; the privacy scan is clean.
- **Sidebar:** Preparing and Running Sessions 5 → 6, Character Progression and Rewards 6 → 7.
- **Cross-references:**
  - `running/index.md` (Before the First Session) and `preparing-and-running-sessions.md` (Preserve Narrative Promises): one link each.
  - `act-1/preparing-act-1.md` § A Forgotten Connection: shortened to the fixed facts plus Vara's interest. "Sibling" became "sister", and "may find its resolution during the final reconstruction" became the Institute-name and Totality-return timing. Links to the new page.
  - `handouts/vault-comparison-catalog.md` GM note, `events/totality.md` § The Last Straw, and the `act-3/preparing-act-3.md` payoff row: one link each.
- **Checks:** validator clean (379 entities, 231 markdown files). The GM build has no "(missing)" refs and all anchors resolve. Privacy scan 915 files clean. The designer build validates and shows the Darkwing note.
- **Canon-check fixes:**
  - The page now names The Reading's existing +1 Appeal bonus for the selected PC, and Vara's unexplained fragment of the sister's relationship during the Reading, instead of claiming there is no mechanical effect.
  - The Prisoners row now matches the event: Vara doesn't volunteer the compass; whoever notices it and asks is up to play.
  - Rebuilt clean.

## Integrating Player Characters: The Missing Party Member (2026-12-28)

The user's amendment (saved as `adventure/sources/missing-party-member-amendment.md`) adds an **optional** second framework to `docs/running/integrating-player-characters.md`.

- **New `## The Missing Party Member`** (after When Plans Change, before the worksheet). It turns the rotating-GM absence into a mystery. Shared opening: the GM's PC is sent ahead to scout Aspis and misses the rendezvous. Truth is chosen before play:
  - **Genuine Forgetting:** the mechanism is left undesigned, in `:::secret`. The Scar Horizon rule is offered only as a starting point, with the amendment's prohibitions. This section includes the party-retirement guidance.
  - **Apparent Forgetting:** Aspis interception, with a fair-misdirection table. Perrik is not complicit, and the story hands off to the next GM.
  - **Also:** presentation, Through the Acts (renamed from "Across the Campaign" to avoid duplicating the existing heading), Alongside the Other Threads, The Reading and the Finale, guardrails, and two closing truths.
- **Intro** gets a paragraph naming both frameworks (sister required, Missing Party Member optional). The frontmatter description is updated.
- **Worksheet:** new `### The Missing Party Member (optional)` with Shared, Genuine, Apparent and Retirement fields.
- **Design note:** the Vic plan (`:ref` to `pc.vic-the-houseless`, both versions, his parallels, the unresolved list, "do not finalize or canonize") and a line about the master sergeant. GM text says "optional", never "provisional".
- No entity, finale or app changes.
- Checks: validator clean; privacy scan clean (383 snippets); the GM build has no Vic text and the designer build does; the Scar section ref resolves.
- Canon-check fix: the canon mission order in The Calling names no scout, so The Advance Assignment now tells the GM to add a line to it or issue a separate earlier order. The handout itself is unchanged. The succeeds-path deduction is reworded as a gradual discovery. Rebuilt clean.

## The Breach: build fix, Source embeds, alignment (2026-12-30)

The user reworked `encounters/the-breach.md`, which is now authoritative.

- **Build fix:** the Appendix image `./The Breach — OccCon Pipe Schematic — Player (Revised).svg` (Astro ImageNotFound) and the two `.svg` links were removed. The handout descriptions stay as "to be produced".
- **Embeds:**
  - Each `#### Cell NN` now ends with its Source embed (egress-waiting-woman … egress-doorman).
  - Cell 11 embeds `evin-cloth-toy` § "Routed into EGRESS Containment".
  - Cell 12 embeds `egress-dragon`, introduced as carried away with the Dragon.
  - Moved: the Mother's creature and Source embeds to Cell 08; Sheep Duty and the Observation Beam to Cell 04; the Central Scar to § The Central Scar. The old catch-all section was removed.
- **User rulings applied:**
  - **Cell effects:** the cell text wins, keeping the reference DCs. Waiting Woman: DC 28 Will, fascinated + enfeebled 1; critical failure adds stupefied 1 and can't move away. Unfixed: DC 30 Fortitude, sickened 1/2, capped at 2. The Background / Optional Containment Effects bullets were rewritten to match, and the passive-occupant list is now 01, 04, 07, 08, 10.
  - **Sheep:** the vessel is a shepherd's crook (`egress-sheep.md` name and vessel; `sheep-duty.md`). The watcher Frame stands just inside Cell 04, which moved the Observation Beam there. The instant kill now hits the closest creature, Veyra included. Added a GM-leniency note.
  - **Cell 11:** in `containment.md`, the Weight is routed into a compatible Class II receiving object (EGRESS chooses it; record what it is), which becomes the new Source in a windowed compartment in Cell 11. Updated `evin-cloth-toy.md` (heading renamed) and the Breach's Cell 11 text, table and read-aloud (routed and vacant variants).
  - **Mother:** her Labor Cry stays in the stat block. The Breach notes her cries are narration unless she is attacked or threatened. `egress-mother.md` now has the vessel behind G-1 and the screen, a still reservoir, the D-8 / P-2 / G-1 procedure in place of the two Interacts, and the Breach's homecoming. The Crafting DC 33 repair and the fry-surge hazard are kept.
- **Also:**
  - `egress-dragon.md`: the cell-bound exception no longer applies.
  - Breach typos fixed: "foritute", "rear of the house", "she sheep".
  - Index link texts updated; the Central Scar was added.
- **Noted, not changed:**
  - Guards are "towering" in the Breach but Medium in the creature file.
  - The Glassblower's "forced repositioning" has no matching ability.
  - In Containment the Nurse kills Dr. Fil, but its Open Hand is nonlethal.
- **Checks:** GM build clean (validator, links, privacy scan). The designer build validates. Every cell renders its Source embed.

## The Breach follow-ups (2026-12-30)

- **Guards:** `creatures/containment-guard.md` size changed from Medium to **Large**, to match "towering".
- **Glassblower:** the Breach wave text now says it slows the crossing with heat and the molten ground it leaves behind. "Forced repositioning" is gone.
- **Nurse:** removed `nonlethal` from the Open Hand strike in `creatures/evin-caretaker.md`.
- **Observation Beam removed:**
  - `hazard.observation-beam` was deleted through the API (`DELETE /api/content/file`).
  - Removed its Breach embed, the beam line in Before Play, and the Mother's Labor Cry beam clause.
  - Removed its 15 lines in `sources/coverage.yaml`.
- **Sheep suppression and delayed field restoration removed:**
  - Removed the "Sheep-Specific Suppression" section of `hazards/sheep-duty.md`, and "closed opaque barrier" from its trigger list.
  - Removed from the Breach: Part II step 7 (warn about Sheep Duty before startup), the "one full round before suppression" warning, the return-to-service and calibration strips in Table Components, the settling-round and one-round-later suppression timing in the Operational Reference, the "Sheep observation" step in the design note, and Nix's "arrangements established during reinitialization".
  - The cell barriers still come back on at the Homecoming.
- Checks: GM and designer builds clean (378 entities). Privacy scan clean.
