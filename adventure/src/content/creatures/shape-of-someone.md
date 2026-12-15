---
id: creature.shape-of-someone
slug: shape-of-someone
name: The Shape of Someone
status: draft
level: 16
rarity: unique
size: Large
traits:
  - ABERRATION
  - VEILED
  - COMPOSITE
  - FORM RESONANCE
perception: 29
senses:
  - darkvision
  - resonance sense (Form Stations, imprecise) 60 feet
languages: []
skills: {}
ac: 37
hp: 390
saves:
  fort: 30
  ref: 28
  will: 32
immunities:
  - bleed
  - disease
  - poison
  - death effects
speed: 30 feet
abilityDC: 37
strikes:
  - name: Unformed Hand
    type: melee
    bonus: 30
    damage: 3d10+14 bludgeoning
    traits: [reach 10 feet]
provenance:
  - doc: Creatures
    heading: The Shape of Someone — Creature 16
---

The :ref[The Shape of Someone encounter]{#encounter.the-shape-of-someone} owns **Station control, Totem handling, Release, the Ward, and the phase transition**. This creature reference owns **Assume Form, Resonant Expression, Projected Reconstruction, and all twelve Form packages**.

> **At the table:** When the Shape takes control of an **Available Station**, immediately **Assume** its Form and resolve the **Resonant** Claim. Keep no more than **three active Forms**. Each grants **both Claims**, but only the marked Claim gains its Resonant effect.

### Core Rules — Quick Reference

| Event | Creature rule |
|---|---|
| **Capture Strength** | `ceil(P / 2)`, normally **3** for six participating PCs. |
| **Capacity** | At most **3 active Forms**, granting up to **6 Claims** (one Resonant Claim per Form); normal **3 actions and 1 reaction**. |
| **Shape captures an Available Station** | **Assume Form ◇** immediately; resolve the marked Claim's **Resonant Expression**. |
| **A fourth Form is Assumed** | Remove the **oldest active Form** and both Claims before adding the new one. The old Station stays Available if its Totem remains there. |
| **A Totem is Taken or Released** | Immediately remove its Form and **both Claims** from the Shape, if active. |
| **Shape reaches 0 HP before three Releases** | **Projected Reconstruction:** Disperse, then return **at end of next round** at the Face, **full HP**, with no Forms. Station/Totem states persist. |

### Assume Form ◇ — Free Action

**Trigger:** The Shape gains control of an **Available Form Station** whose Form it does not already have.

1. If already at capacity, remove its **oldest** Form and both Claims.
2. Add the new Form token to the Shape; gain **both Claims** for that artwork.
3. Resolve **Resonant Expression** for its marked Claim.

**Resonant Expression:** The participant's earlier interpretation marks **one** of each artwork's two Claims as Resonant.

- **Action Claim:** The Shape may **use the Resonant Claim once immediately as a free action** when it Assumes the Form.
- **Passive / reaction Claim:** Its Resonant effect begins immediately; resolve any explicit **on-capture** effect then.
- **While active:** The marked Claim uses its **Resonant** rider instead of its base version.

This initial use is **not quickened** and requires **no extra duration token**.

### Reject the Claim ◆◆

Stride up to Speed. At any point during that movement, make **one Unformed Hand Strike** against a creature carrying a Form Totem. **On a hit**, the Shape may deal **no damage** to force the carrier to **drop the Totem in its space** instead.

### Reclaim Projection ◆

**Requirement:** The Shape is adjacent to a **dropped Form Totem**.

Return that Totem to its **original Station**, making the Station **Available**. If the Shape already controls that Station, it immediately **Assumes the Form** and resolves Resonant Expression.

### Projected Reconstruction

If reduced to **0 HP before three Forms have been Released**, the Shape **Disperses** instead of dying:

1. Remove the Shape and all of its active Form tokens.
2. **Do not change** Stations, Released Forms, carried Totems, or dropped Totems.
3. It reconstructs at the **end of the next round**, at the Face, with **full HP and no active Forms**.

Dispersal buys a round to pursue raid objectives; **damage alone does not resolve the Source**.

## Gallery Index — Twelve Possible Forms

Each artwork supplies a fixed **Representation** and **two Claims** from different families. The player's prior interpretation marks one Claim **Resonant**, but the Shape gains **both** when it Assumes that Form. Across the twelve artworks, each of the six Claim families appears **four times**.

| # | Artwork · Representation | Claim A | Claim B |
|---:|---|---|---|
| **1** | Antlered Wayfarer · **Antlers** | Assault · Goring Charge ◆◆ | Mobility · Trailbreaker ◆ |
| **2** | Many-Handed Saint · **Many Arms** | Assault · Hands Everywhere ◆◆ | Sustain · Tend the Shape ◆ |
| **3** | Mother at the Threshold · **Doorway** | Guard · Safe Threshold | Mobility · Through the Threshold ◆ |
| **4** | Three-Eyed Hound · **Three Eyes** | Assault · Threefold Gaze ◆◆ | Influence · Seen |
| **5** | Star-Winged Pilgrim · **Wings** | Mobility · Take Flight | Guard · Sheltering Wings ↻ |
| **6** | Crowned Magistrate · **Chains** | Control · Bind ◆ | Influence · Weight of Authority |
| **7** | Lantern Beyond the Rain · **Lantern** | Influence · Follow the Light ◆◆ | Sustain · Guiding Light |
| **8** | Patterned Stranger · **Geometric Pattern** | Control · Snap to Pattern ◆◆ | Influence · Reconfigure ◆ |
| **9** | Sleeper Under Stone · **Stone** | Guard · Living Rock | Sustain · Rest in Stone |
| **10** | River That Learned to Walk · **Water** | Control · Current ◆◆ | Sustain · Flow Back Together |
| **11** | Chainbreaker · **Broken Chains** | Assault · Shatter Bonds ◆◆ | Mobility · Unbound |
| **12** | Child's Sky-Friend · **Giant Hand** | Control · Hold Hands ◆ | Guard · Protective Palm ↻ |

**Claim families:** Assault (damage), Control (movement/terrain), Mobility (traversal), Guard (defense), Influence (perception/compulsion/capture), Sustain (recovery). **Only selected artworks enter play**; consult the encounter for how selection and participation are handled.

---

### 1 — The Antlered Wayfarer

**Representation:** **Antlers**  
**Artwork:** polychrome wood sculpture  
**Gallery depiction:** an elk-headed traveler with branching antlers, road ribbons, bow, mud-worn boots, and an outstretched guiding hand; strongly influenced by Erastilian frontier imagery.

#### Assault · Goring Charge ◆◆

**Base:** Stride up to Speed, then make an **Unformed Hand** Strike as a horn Strike. If the Shape moved at least 20 feet toward the target, add **one weapon damage die** and push the target 5 feet on a hit.

**Resonant:** Push the target **10 feet** instead; on a critical hit, also knock it prone.

#### Mobility · Trailbreaker ◆

**Base:** Stride up to Speed, ignoring difficult terrain and moving through occupied spaces. The Shape must end in a legal space.

**Resonant:** Stride **twice** instead of once.

---

### 2 — The Many-Handed Saint

**Representation:** **Many Arms**  
**Artwork:** glazed ceramic relief assembled from differently colored clay  
**Gallery depiction:** a serene six-armed figure whose hands paint, feed, bind a wound, offer a flower, play music, and reach outward; influenced by Shelynite artistic traditions.

#### Assault · Hands Everywhere ◆◆

**Base:** Make three **Unformed Hand** Strikes against up to three different creatures. These attacks count toward MAP, but MAP does not increase until all three attacks are resolved.

**Resonant:** One creature may be targeted by **two** of the three Strikes.

#### Sustain · Tend the Shape ◆

**Base:** The Shape regains **16 HP** and reduces one persistent-damage value or its frightened or sickened condition by 1.

**Resonant:** Regain **32 HP** instead.

---

### 3 — The Mother at the Threshold

**Representation:** **Doorway**  
**Artwork:** layered household tapestry repaired and expanded by many hands  
**Gallery depiction:** a fully rendered older woman standing in a brightly woven doorway between a warm household and a dark storm, surrounded by domestic details.

#### Guard · Safe Threshold

**Base:** While the Shape occupies any Form Station, it gains a **+2 circumstance bonus to AC**.

**Resonant:** The +2 circumstance bonus also applies to saves and DCs against **forced movement** while the Shape occupies a Form Station.

#### Mobility · Through the Threshold ◆

**Base:** Teleport from the Shape's current space to an unoccupied space inside any **Available unreleased Form Station within 60 feet**.

**Resonant:** Increase the range to **120 feet**, and this teleport does not trigger reactions.

---

### 4 — The Three-Eyed Hound

**Representation:** **Three Eyes**  
**Artwork:** charcoal and red-chalk mural preserved on a removed plaster panel  
**Gallery depiction:** a huge three-eyed jackal or hyena beside a tiny human companion, using culturally familiar Lamashtan monster imagery without necessarily being devotional art.

#### Assault · Threefold Gaze ◆◆

**Base:** Make three ranged gaze Strikes, **+30**, range 60 feet, against up to three creatures. Each hit deals **3d8+12 mental damage**. These attacks count toward MAP, but MAP does not increase until all three are resolved.

**Resonant:** One creature may be targeted by **two** of the three gaze Strikes.

#### Influence · Seen

**Base:** The Shape ignores the **concealed** and **hidden** conditions against creatures it can sense. A creature carrying a Form Totem is also **off-guard** to the Shape.

**Resonant:** Totem carriers cannot benefit from **cover** against the Shape, and the Shape always knows their direction and distance while they remain on the encounter map.

---

### 5 — The Star-Winged Pilgrim

**Representation:** **Wings**  
**Artwork:** painted silk devotional hanging  
**Gallery depiction:** a joyful traveler with huge butterfly-like wings painted with constellations, influenced by Desnan and Varisian visual traditions.

#### Mobility · Take Flight

**Base:** The Shape gains a **Fly Speed equal to its land Speed**.

**Resonant:** Increase that Fly Speed by **10 feet**. When this Form is Assumed, the Shape immediately Flies up to **half its Fly Speed** as part of Resonant Expression.

#### Guard · Sheltering Wings ↻

**Trigger:** The Shape takes damage.  
Reduce the triggering damage by **16**.

**Resonant:** Reduce the triggering damage by **32** instead.

---

### 6 — The Crowned Magistrate

**Representation:** **Chains**  
**Artwork:** precise black-ink woodcut on cream paper  
**Gallery depiction:** a richly dressed horned Chelish magistrate surrounded by chains, seals, keys, and contractual script; authority rendered through familiar infernal civic aesthetics.

#### Control · Bind ◆

**Base:** One creature within 30 feet attempts a **DC 37 Reflex save**. On a failure, it is **immobilized** by manifested chains until it Escapes against DC 37.

**Resonant:** On a failure, the creature is **restrained** instead of immobilized.

#### Influence · Weight of Authority

**Base:** While the Shape occupies a Form Station, reduce Darkwing's total Capture Strength in that Station by **1**, to a minimum total of 1.

**Resonant:** Reduce Darkwing's total Capture Strength by **2** instead, still to a minimum total of 1.

---

### 7 — The Lantern Beyond the Rain

**Representation:** **Lantern**  
**Artwork:** hanging totem made from bone, black wood, feathers, colored glass, and a tiny working lantern  
**Gallery depiction:** a four-winged ravenlike psychopomp wearing an elaborate funerary mask and carrying a lantern; strongly influenced by Pharasmin and psychopomp imagery.

#### Influence · Follow the Light ◆◆

**Base:** One creature within 60 feet attempts a **DC 37 Will save**. On a failure, it must immediately Stride once toward a Form Station chosen by the Shape. This movement is forced movement.

**Resonant:** On a failure, the creature must **Stride twice** toward that Station; on a success, it must **Step once** toward it if able.

#### Sustain · Guiding Light

**Base:** Whenever the Shape gains control of a Form Station, it gains **16 temporary HP** until the start of its next turn.

**Resonant:** Gain **32 temporary HP** instead.

---

### 8 — The Patterned Stranger

**Representation:** **Geometric Pattern**  
**Artwork:** portable tile mosaic composed from interlocking symbolic geometric shapes  
**Gallery depiction:** a complete humanoid portrait built from precise tessellated patterns influenced by Varisian Harrow geometry rather than literal anatomy.

#### Control · Snap to Pattern ◆◆

**Base:** Up to three creatures within 30 feet attempt a **DC 37 Reflex save**. Reposition each creature that fails up to **10 feet** to an unoccupied space chosen by the Shape.

**Resonant:** Reposition each failed creature up to **15 feet** instead.

#### Influence · Reconfigure ◆

**Frequency:** once per round.  
Exchange one active Form for the Form of an unreleased Form Station the Shape currently controls, without moving to that Station. The new Form is Assumed normally and resolves Resonant Expression.

**Resonant:** Exchange **up to two active Forms** instead of one.

---

### 9 — The Sleeper Under Stone

**Representation:** **Stone**  
**Artwork:** heavy basalt sculpture with bronze-filled cracks  
**Gallery depiction:** a dwarven figure half-emerging from a mountain, beard becoming strata, rune-marked hammer clasped to the chest; influenced by Torag and Five Kings traditions.

#### Guard · Living Rock

**Base:** The Shape gains **resistance 5 to physical damage** and a **+2 circumstance bonus to checks and DCs against forced movement**.

**Resonant:** Increase the physical resistance to **10**.

#### Sustain · Rest in Stone

**Base:** If the Shape used no move actions during its turn, it regains **32 HP** at the end of that turn.

**Resonant:** Regain **48 HP** instead.

---

### 10 — The River That Learned to Walk

**Representation:** **Water**  
**Artwork:** long horizontal dyed-fabric scroll  
**Gallery depiction:** a river creature transitioning from fishlike tail through scaled legs into a weathered riverwoman, influenced by local River Foam and Gozren nature imagery.

#### Control · Current ◆◆

**Base:** Creatures in a **30-foot line** attempt a **DC 37 Reflex save**. On a failure, a creature is pushed **10 feet**. The affected line becomes difficult terrain until the start of the Shape's next turn.

**Resonant:** Failed creatures are pushed **20 feet** instead.

#### Sustain · Flow Back Together

**Base:** The first time each round the Shape moves at least **20 feet** during its turn, it regains **16 HP**.

**Resonant:** Regain **32 HP** instead.

---

### 11 — The Chainbreaker

**Representation:** **Broken Chains**  
**Artwork:** hammered copper relief  
**Gallery depiction:** an exhausted woman standing on broken manacles with an eagle spreading its wings behind her; influenced by Andoren liberation imagery and the Eagle Knights.

#### Assault · Shatter Bonds ◆◆

**Base:** Make an **Unformed Hand** Strike. On a hit, add **one weapon damage die** and ignore the target's physical resistance for that Strike.

**Resonant:** Add **two weapon damage dice** instead of one.

#### Mobility · Unbound

**Base:** The Shape ignores difficult terrain and the **immobilized** condition. At the start of its turn, it automatically ends **grabbed** or **restrained** on itself.

**Resonant:** The Shape's movement does **not trigger reactions**.

---

### 12 — The Child's Sky-Friend

**Representation:** **Giant Hand**  
**Artwork:** wax crayon, charcoal, and cheap blue chalk on rough paper, carefully framed by the Cult with the same respect as masterworks  
**Gallery depiction:** a child's enormous smiling friend with purple hair, yellow boots, too many fingers, stars overhead, and the child holding its gigantic hand.

#### Control · Hold Hands ◆

**Base:** Make an **Unformed Hand** Strike. On a hit, the target is **grabbed**. While it has that creature grabbed, the Shape can move normally and carry the target with it; the target moves with the Shape and must remain in a legal adjacent space when possible.

**Resonant:** A carried creature is **restrained** rather than grabbed for as long as the Shape continues carrying it.

#### Guard · Protective Palm ↻

**Trigger:** The Shape is targeted by an attack.  
The Shape gains a **+2 circumstance bonus to AC** against the triggering attack. If the attack still hits, reduce its damage by **8**.

**Resonant:** The AC bonus becomes **+3** and the damage reduction becomes **16**.

