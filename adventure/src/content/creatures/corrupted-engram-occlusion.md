---
id: creature.corrupted-engram-occlusion
slug: corrupted-engram-occlusion
name: Corrupted Engram Occlusion
status: draft
level: 14
rarity: unique
size: Medium
traits:
  - ABERRATION
  - VEILED
  - ECHO
  - PATTERN RESONANCE
perception: 28
senses:
  - darkvision
  - vault resonance sense
languages:
  - varies with the hidden subject; speech is sparse and cannot reveal comparison traits
skills:
  Athletics: 28
  Stealth: 30
ac: 35
hp: 315
saves:
  fort: 25
  ref: 28
  will: 30
immunities:
  - bleed
  - disease
  - poison
  - death effects
speed: 30 feet
abilityDC: 34
strikes:
  - name: Occluded Hand
    type: melee
    bonus: 29
    damage: 3d10+14 bludgeoning plus 1d6 mental
    traits: [reach 10 feet]
provenance:
  - doc: Creatures
    heading: Corrupted Engram Occlusion — Creature 14
---
## Quick Reference

The Occlusion is a **Class II Veiled Echo / Pattern**: an almost-human black silhouette reconstructed from a corrupted Engram's *false first-person memory*. It is a **deterministic pursuer**, not an investigator or a tactical mastermind. Its attacks pressure Darkwing while the Vault's terminals provide the only reliable identity clues.

| At a glance | Run it this way |
|---|---|
| **Destination** | Active comparison terminal → Validated Engram terminal → nearest reachable living creature. |
| **Movement** | **Stalk ◆◆:** up to **two OPEN corridor sections** by shortest route, regardless of mapped corridor length. |
| **On contact** | Entering an occupied sector triggers its occupants' **Emergency Egress** before Stalk continues. If anyone remains, Stalk stops. |
| **At the terminal** | **Compare Engram ◆:** one **Smash per incorrect trait**; **0 Smashes = Validated**. |
| **Combat** | Use the remaining actions for grab, fear, disorientation, or false Memory; don't deviate from its pursuit priorities to optimize attacks. |
| **Visibility** | Track secretly on the GM Vault board when unobserved. There is **no automatic telemetry**. |
| **At 0 HP** | **Disperse**, then use the Source's normal Class II Stabilization Window (**Threshold 12**). Damage does not solve the identity puzzle. |

### On Its Turn

1. **Choose a Recognition target** using the priority table below; consider only reachable targets.
2. If it is not in the target's sector, **Stalk ◆◆** along the shortest OPEN route. Resolve each entered sector and any **Emergency Egress** before continuing.
3. If it reaches the active comparison terminal, **Compare Engram ◆**.
4. Spend any remaining actions against creatures it can reach or perceive, using the combat preferences below.

**Never alter a pursuit route, visible Form, or Smash result to hint at the hidden subject.** All three identity traits are learned through comparison, not monster behavior.

## Recognition and Movement

### Recognition Priority

Choose the **highest reachable** destination:

| Priority | Destination |
|---|---|
| **1** | The **active comparison terminal**. |
| **2** | After a 3/3 comparison, the **Validated Engram's terminal**, while the authentic Engram remains mounted. |
| **3** | Otherwise, the **nearest reachable living creature**, measured by OPEN-corridor distance. |

**Ties between living creatures:** prefer the earliest occupied sector in **A → B → C → D → E → F** order; then the creature nearest by ordinary mapped distance; then a fixed, predeclared token order. If no target is reachable, remain in the current Vault node. Never select a more convenient substitute for tactical reasons.

### Hidden Position

- Track its **sector on the GM Vault board** whenever no PC can perceive it. Remove its token from the player board.
- Reveal its position when it enters or occupies a PC's sector, or otherwise becomes perceptible through **ordinary Pathfinder senses**. Hide it again when nobody can perceive it.
- **No continuous route telemetry:** Darkwing tracks it using sight, sound, exposed passage, corridor states, and the predictable movement procedure.

### Stalk ◆◆ — MOVE

Move through up to **two currently OPEN corridor sections** toward the Recognition target. One connection between Vault nodes counts as one section, independent of its length on the map. Use a **shortest legal route**.

**Route ties:** from an outer sector, take the eligible corridor with the **lowest local corridor number**; from the Core, choose the earliest sector **A → B → C → D → E → F**.

Resolve **each section separately**:

1. On entering a sector occupied by living creatures, **each occupant resolves Emergency Egress immediately** (per the encounter's rule).
2. If **everyone leaves**, continue Stalk if another section remains.
3. If **anyone remains**, end Stalk and place the Occlusion in a legal space adjacent to a remaining creature if possible.

PCs still move using **ordinary PF2e movement** on the physical map. The corridor-section abstraction applies only to Stalk.

## Visible Form — Not an Identity Clue

### Baseline: The Almost-Person

An absolute-black, vaguely humanoid void without a stable face, age, clothing, or anatomy. Arms stretch and fold into nothing; a hand exists just long enough to Strike or Grab. Its instability comes from a recording of an earlier **false Veiled self-model**, not from the original person's direct Memory.

This is **visual presentation only**: no free Hide, invisibility, additional reach, concealed condition, senses, or attack bonus. The Occlusion remains mechanically **Echo / Pattern**, never Composite / Form Resonance.

### Candidate-Imposed Form

When **Load Engram** or successful **Hot-Load Engram** finishes, the selected authentic candidate imposes a temporary outward impression on the Occlusion: perhaps a child's posture, an Order recruit's rigid bearing, or a civilian's familiar working motion. It remains pure black and unstable.

| Comparison outcome | What the observers can see |
|---|---|
| **Candidate loaded** | A Form based on the **selected candidate's known appearance or habits**, regardless of whether **0, 1, 2, or 3** traits match. |
| **1–3 Smashes** | The imposed Form falls apart, returning to the baseline silhouette. How violently or slowly it falls apart supplies **no additional clue**. |
| **3 / 3 (0 Smashes)** | The candidate's Form holds as its outward appearance **until Dispersal**. It remains hostile; Memory is **not** yet Restored. |

**Evidence safeguards:**

- A Form change is visible **only if a PC can already perceive the Occlusion**. It never reveals the hidden stalker's location through walls or creates telemetry.
- Loaded Forms are **equally plausible at every match count**. No voice, face, tic, gesture, anatomical stability, or source-related pursuit may disclose the hidden subject's **Age, Role, Provenance**, or which traits matched.
- Candidate Form never changes statistics, attacks, conditions, routing, comparison math, Source topology, or Recognition Priority.
- Checks can identify the creature as a Veiled Echo or interpret tactical evidence, **not** reveal its hidden Mastermind profile.
- Before validation, it does not pursue Vara, Marek, a compass, or any other relationship-specific target because of the hidden answer. After reconstruction, it may again be formless; **Validated** status and Recognition Priority persist.

## Comparison — The Only Identity Test

### Compare Engram ◆ — CONCENTRATE

**Requirement:** The Occlusion is in the sector with the **active comparison terminal**.

Compare the active authentic candidate with the fixed hidden profile in three fields:

| Trait | Possible values |
|---|---|
| **Subject Age** | Child / Adult |
| **Subject Role** | Civilian / Keeper / Order |
| **Engram Provenance** | Short-Term / Long-Term / Archive |

| Matching traits | Smashes | Result |
|---:|---:|---|
| **3 / 3** | **0** | **Validate** the candidate. |
| **2 / 3** | **1** | One incorrect field. |
| **1 / 3** | **2** | Two incorrect fields. |
| **0 / 3** | **3** | Three incorrect fields. |

For **each incorrect trait**, resolve **one Smash** using *Playing for Keeps* (including damage to sector Closure Capacity and reseal consequences). After all Smashes, **end the comparison cycle and the sector's Overload**.

At **3 / 3**, mark the candidate **Validated**: it remains mounted at its terminal as a **low-strength Recognition point**, and **Reintegrate Memory** becomes available at the Core. Validation **does not end the fight or Restore Memory**.

**The Smash count is exact.** Never distort it because of a check, condition, creature damage, or GM judgment.

## Combat Abilities

| Ability | Cost | Range / save | Main effect |
|---|---|---|---|
| **Hold Still** | ◆ | Occluded Hand Strike; Escape **DC 38** | Strike damage and **grabbed** on hit. |
| **You Don't Recognize Me** | ◆ | 30 ft; **DC 34 Will** | **Dazzled**, possibly **off-guard**. |
| **That's Not What Happened** | ◆◆ | 30 ft; **DC 34 basic Will** | **6d8 mental**, possibly **stupefied**. |
| **Get Away From Me!** | ◆◆ | 20-ft emanation; **DC 34 Will** | **Frightened**, possibly **fleeing**; 1d4-turn recharge. |
| **Reactive Strike** | ↻ | Standard reaction | **Emergency Egress** movement does not trigger it. |

### Hold Still ◆ — ATTACK

Assemble a hand and make an **Occluded Hand Strike** within reach (normal MAP applies).

- **Hit:** Normal Strike damage and **grabbed**; **Escape DC 38** (Athletics DC). The grab ends at the end of the Occlusion's next turn, on Escape, or when the target leaves its reach, whichever happens first.
- **Miss:** No grab; resolve the Strike normally.

Maintain at most **two** grabbed creatures at a time; a further grab immediately releases one previous target of the Occlusion's choice. Targets can Escape normally. **All grabs end on Dispersal.** This ability is an on-hit effect, not a free second attack.

### You Don't Recognize Me ◆ — MENTAL, CONCENTRATE, ILLUSION

**One creature within 30 feet that can perceive the Occlusion** attempts **DC 34 Will** as its silhouette briefly resembles someone nearly remembered.

| Result | Effect |
|---|---|
| Critical success / Success | Unaffected. |
| Failure | **Dazzled** until the end of its next turn. |
| Critical failure | **Dazzled and off-guard** until the end of its next turn. |

The apparition supplies **no true subject-specific Memory** or hidden-profile information.

### That's Not What Happened ◆◆ — MENTAL, CONCENTRATE

**One creature within 30 feet** attempts a **DC 34 basic Will save** against **6d8 mental damage** from a genuine first-person recollection belonging to the *false* reconstruction.

| Result | Additional effect beyond basic-save damage |
|---|---|
| Critical success / Success | None. |
| Failure | **Stupefied 1** until the end of its next turn. |
| Critical failure | **Stupefied 2** until the end of its next turn. |

### Get Away From Me! ◆◆ — MENTAL, EMOTION, FEAR, CONCENTRATE

**All living creatures other than the Occlusion in a 20-foot emanation** attempt **DC 34 Will** as contradictory silhouettes erupt from its body.

| Result | Effect |
|---|---|
| Critical success | Unaffected. |
| Success | **Frightened 1**. |
| Failure | **Frightened 2; fleeing** until the end of the creature's next turn. |
| Critical failure | **Frightened 3; fleeing** until the end of the creature's next turn. |

**Recharge:** after use, immediately roll **1d4** and count that many of the Occlusion's subsequent turns; reuse is available on the turn **after** that count has elapsed. Reconstruction resets the cooldown.

The Occlusion is the source of fleeing. A fleeing creature must escape using actual OPEN routes or ordinary means of opening them. Fleeing grants **no free movement, bypass, special terminal permissions, or override** of the Vault's corridor AND-gates. Frightened recovers normally; ending fleeing does not end frightened.

### Reactive Strike ↻

Use standard **Reactive Strike**. Movement from **Emergency Egress does not trigger** this reaction.

### Combat Preferences — After Stalk and Compare

Use the first practical option, without abandoning the Recognition destination:

1. **Two or more ungrabbed living creatures in range; fear ready:** **Get Away From Me!** to push off interference.
2. **One creature in melee range:** **Hold Still**; if already holding a viable grab and it has two actions, prefer **That's Not What Happened** against an interfering creature.
3. **No reachable Strike, but visible creature in range:** **You Don't Recognize Me**.
4. **Otherwise:** ordinary **Occluded Hand Strike**.

Pursuit always outranks damage optimization. No condition, candidate Form, or personal clue changes Stalk targeting or shortest-route movement.

## Dispersal and Reconstruction

At **0 HP**, the Occlusion **Disperses normally**. If the corrupted Engram's Reconstruction Condition remains true, resolve the Source's **Class II Stabilization Window, Threshold 12**. A later reconstruction returns at **full HP** and restores the Source's Ward normally.

Dispersal releases all grabs and provides time for Darkwing to access the Core; it does **not** alter the hidden subject, comparison results, Smash count, or Closure Capacity. **Combat buys the opening; Reintegrate Memory resolves the Source.**
