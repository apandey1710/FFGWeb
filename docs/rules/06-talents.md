# 06 - Talents and their sheet effects

Scope: talents in the FFG Star Wars narrative-dice system (Edge of the Empire, Age of Rebellion, Force and Destiny). This file covers what a talent is, how it activates and stacks, and which talents change values on the character sheet and therefore need to be modeled as data. Talent-tree layout, specialization costs and career skills are covered by the careers file; this file only references them. Verification legend: **D** = checked against the OggDude-format dataset; **V** = confirmed in a fetched web source; **S** = search snippet or secondary summary only; **U** = unverified; **K** = maintainer knowledge.

## 1. Talent properties and stacking

| Property | Meaning | Status |
|---|---|---|
| Name | Unique display name; some names repeat across lines with different effects, so key by line + name. | V (general) |
| Activation | `Passive`, or `Active` with a timing sub-type: `Incidental`, `Incidental (Out of Turn)`, `Maneuver`, `Action`. Passive talents are always in effect; active talents are used by spending a turn resource or strain. | D (all five values appear in the dataset) |
| Ranked | Yes = can be bought repeatedly, each purchase adds a rank and usually scales the effect. No = one purchase only. | V for Grit, Toughened, Durable, Dedication (ranked), Armor Master and Heightened Awareness (not ranked, errata) |
| Force-sensitive | Force-sensitive talents (Force and Destiny) are gated behind Force-user trees and interact with Force rating and Force points. | S |
| Cost | Set by the tree row of the cell bought (5, 10, 15, 20, 25 XP), not by rank | D (see `04-careers-and-specializations.md`) |

### Stacking rules

- **Ranks add within one talent.** A ranked passive such as Grit or Toughened grants its bonus once per rank. The bonus is linear per rank (see catalog). V (forum thread: each Grit purchase adds one strain threshold; Toughened adds two wound threshold per rank).
- **Ranks can be bought in several trees.** A ranked talent appearing in multiple trees accumulates ranks across all of them. Forum evidence: Dedication can be taken in different trees up to a cap of 6 per characteristic; Force Rating increase is limited to 0-2 purchases per tree. S (forum).
- **Non-ranked talents cannot be taken twice, even across trees.** Armor Master and Improved Armor Master are not ranked and cannot be stacked with themselves. V (forum: "not a ranked talent. It can only be taken once.").
- **Cap on Toughened or Grit ranks.** A forum reply says there is no rank limit on either. S.
- **Defense does not stack the way talents usually do.** The official FaD errata (see Section 3 and Section 7) splits defense into two kinds: sources that *provide* defense do not stack with each other (player takes the best one), and sources that *increase* defense (a `+` value) do stack. The total defense rating is capped at 4. V (FaD errata v10, Chapter VI).
- **Durable is not per-rank choosable.** Official ruling (quoted on the forum): the reduction is the total from all purchased ranks applied to one critical injury, and the player may choose whether to apply it. V (forum thread quoting an FFG developer ruling).

## 2. Sheet-value mechanics the catalog touches

These are the sheet values a talent can change. The implementation should treat each as a named target.

| Target | Where it lives | Notes |
|---|---|---|
| `woundThreshold` | Derived | Base from Brawn + species + career; talents add to it. |
| `strainThreshold` | Derived | Base from Willpower + species + career. |
| `soak` | Derived | Brawn + armor soak + talent modifiers. |
| `meleeDefense`, `rangedDefense` | Derived | Defense rating, typed general / melee / ranged per FaD errata. |
| characteristic values | Core stats | Brawn, Agility, Intellect, Cunning, Willpower, Presence. Dedication raises one. |
| `forceRating` | Force section | Separate from characteristics (Force and Destiny). |
| skill dice | Per check | Add/remove boost, setback, upgrade, downgrade on named skill checks. |
| weapon profile | Per weapon | Damage, critical, range, qualities; Jury Rigged touches these. |
| critical injury result | Per hit | Durable reduces the result, not a sheet number directly. |

## 3. Catalog of sheet-changing talents

### 3a. Talents with structured effects [D]

Generated from the OggDude-format dataset, which encodes these effects as data fields (threshold, soak, defense, Force rating, characteristic choice, skill-characteristic swap, career-skill grant, dice modifier, damage bonus). Effect wording is ours. Core-book talents only.

| Talent | Ranked | Activation | Force | Structured effect | Core books |
|---|---|---|---|---|---|
| Armor Master | no | Passive |  | +1 soak; (only while wearing armor) | EotE, AoR |
| Armor Master (Improved) | no | Passive |  | +1 ranged defense; +1 melee defense; (only while wearing armor with soak ≥ 2) | EotE, AoR |
| Ataru Technique | no | Passive | yes | Lightsaber may use Agility | FaD |
| Basic Combat Training | no | Passive |  | makes career skills: Brawl, Ranged (Light) | AoR |
| Command | yes | Passive |  | add 1 Boost per rank to Leadership | EotE, AoR, FaD |
| Commanding Presence | yes | Passive |  | remove 1 Setback per rank from Cool, Leadership | AoR, FaD |
| Conditioned | yes | Passive |  | remove 1 Setback per rank from Athletics, Coordination | FaD |
| Convincing Demeanor | yes | Passive |  | remove 1 Setback per rank from Deception, Skulduggery | EotE, AoR |
| Deadly Accuracy | yes | Passive |  | choose a Combat skill (a different one per rank); add its rank as damage to one hit | EotE, AoR |
| Dedication | yes | Passive |  | +1 to a chosen characteristic (max 6) | EotE, AoR, FaD |
| Enduring | yes | Passive |  | +1 soak | EotE, AoR, FaD |
| Feral Strength | yes | Passive |  | +1 damage with Brawl, Melee | EotE, AoR |
| Force Rating | yes | Passive | yes | +1 Force rating | EotE, AoR, FaD |
| Galaxy Mapper | yes | Passive |  | remove 1 Setback per rank from Astrogation | EotE, AoR, FaD |
| Gearhead | yes | Passive |  | remove 1 Setback per rank from Mechanics | EotE, AoR |
| Grit | yes | Passive |  | +1 strain threshold | EotE, AoR, FaD |
| Insight | no | Passive | yes | makes career skills: Discipline, Perception | EotE, AoR |
| Keen Eyed | yes | Passive |  | remove 1 Setback per rank from Perception, Vigilance | FaD |
| Kill With Kindness | yes | Passive |  | remove 1 Setback per rank from Charm, Leadership | EotE, AoR, FaD |
| Knowledge Specialization | yes | Passive |  | choose a Knowledge skill; a Triumph on it may add successes equal to ranks | EotE, AoR, FaD |
| Makashi Technique | no | Passive | yes | Lightsaber may use Presence | FaD |
| Niman Technique | no | Passive | yes | Lightsaber may use Willpower | FaD |
| Physical Training | yes | Passive |  | add 1 Boost per rank to Athletics, Resilience | AoR |
| Plausible Deniability | yes | Passive |  | remove 1 Setback per rank from Coercion, Deception | EotE, AoR, FaD |
| Researcher | yes | Passive |  | remove 1 Setback per rank from all Knowledge skills; research takes half the time | EotE, AoR, FaD |
| Sense Emotions | no | Passive | yes | add 1 Boost to Charm, Coercion, Deception (target must be living) | EotE, FaD |
| Shien Technique | no | Passive | yes | Lightsaber may use Cunning | FaD |
| Sixth Sense | no | Passive |  | +1 ranged defense | EotE, AoR, FaD |
| Skilled Jockey | yes | Passive |  | remove 1 Setback per rank from Piloting (Planetary), Piloting (Space) | EotE, AoR, FaD |
| Sleight of Mind | yes | Passive | yes | add 1 Boost per rank to Stealth | AoR, FaD |
| Smooth Talker | yes | Incidental |  | choose Charm, Coercion, Deception or Negotiation; a Triumph on it may add successes equal to ranks | EotE, AoR, FaD |
| Soresu Technique | no | Passive | yes | Lightsaber may use Intellect | FaD |
| Stalker | yes | Passive |  | add 1 Boost per rank to Coordination, Stealth | EotE, AoR |
| Street Smarts | yes | Passive |  | remove 1 Setback per rank from Streetwise, Knowledge (Underworld) | EotE, AoR, FaD |
| Superior Reflexes | no | Passive |  | +1 melee defense | EotE, AoR |
| Tactical Combat Training | no | Passive |  | makes career skills: Melee, Ranged (Heavy) | AoR |
| Toughened | yes | Passive |  | +2 wound threshold | EotE, AoR, FaD |
| Uncanny Reactions | yes | Passive | yes | add 1 Boost per rank to Vigilance | EotE, AoR, FaD |
| Uncanny Senses | yes | Passive | yes | add 1 Boost per rank to Perception | EotE, AoR, FaD |
| Vehicle Combat Training | no | Passive |  | makes career skills: Gunnery, Piloting (Planetary) | AoR |
| Well Rounded | yes | Passive |  | makes career skills: any 2 chosen | EotE, AoR, FaD |
| Well Traveled | no | Passive |  | makes career skills: Knowledge (Core Worlds), Knowledge (Outer Rim) | AoR |


42 of 268 core-book talents carry structured sheet effects; 631 talents in the dataset overall.

### 3b. Other talents a sheet should model [D, effect wording ours]

These carry no structured fields in the dataset but change a number, a roll, or a rule the sheet or roller must apply.

| Talent | Ranked | Activation | Effect | Where it applies |
|---|---|---|---|---|
| Durable | yes | Passive | Reduce a Critical Injury roll by 10 per rank, minimum 1; the player may decline | Critical roll |
| Lethal Blows | yes | Passive | Add 10 per rank to Critical Injury rolls the character inflicts | Attack resolution |
| Point Blank | yes | Passive | +1 damage per rank to one hit with Ranged (Light/Heavy) at Engaged or Short range | Weapon damage display |
| Barrage | yes | Passive | +1 damage per rank to one hit with Ranged (Heavy) or Gunnery at Long or Extreme range | Weapon damage display |
| Feral Strength | yes | Passive | +1 damage per rank to one hit with Brawl or Melee | Weapon damage display |
| Rapid Reaction | yes | Incidental (out of turn) | Suffer strain (up to ranks) to add that many **successes** to an initiative check. The first pass said boost dice; that was wrong [D][K] | Initiative roll |
| Nobody's Fool | yes | Passive | Upgrade the difficulty of incoming Charm, Coercion or Deception checks once per rank | Opposed social checks |
| Defensive Stance | yes | Maneuver | Once per round, suffer strain (up to ranks) to upgrade the difficulty of incoming melee attacks by that much | Combat |
| Second Wind | yes | Incidental | Once per encounter, recover strain equal to ranks | Strain track |
| Stimpack Specialization | yes | Passive | Stimpacks heal 1 extra wound per rank (AoR, FaD) | Healing |
| Hard Headed | yes | Action | When staggered or disoriented, a Daunting Discipline check removes the status; each rank lowers the difficulty by one step | Status effects |
| Intense Presence | no | Incidental (out of turn) | Spend a Destiny Point to recover strain equal to Presence | Strain track |
| Quick Draw | no | Incidental | Once per round, draw or holster a weapon or item | Combat |
| Natural Pilot (and the other "Natural" talents) | no | Incidental | Once per session, reroll a check with the named skills | Roller |
| Armor Master / Improved Armor Master | no | Passive | See table 3a: +1 soak in armor; +1 defense in armor with soak 2+ | Soak, defense |
| Superior Reflexes | no | Passive | +1 **melee defense** (the dataset's text says "melee damage", a typo; its data field is melee defense) | Defense |

### 3c. Characteristic substitution

The verified examples are the FaD lightsaber form talents: Ataru (Agility), Makashi (Presence), Niman (Willpower), Shien (Cunning), Soresu (Intellect). Each lets Lightsaber checks use that characteristic instead of Brawn [D]. Model them as per-skill overrides; the roller uses the highest allowed characteristic unless the player chooses otherwise [K].

### 3d. Signature abilities

Not covered. They come from the career sourcebooks, not the core books, and use their own small tree (`SigAbilities/` in the dataset). Defer until the app supports supplements.

## 4. Implementation notes

### 4a. Proposed data-driven effect schema

A talent record carries a list of effects. Effects are declarative; the sheet computes derived values from base values plus all active effects.

```ts
type Activation =
  | 'passive'
  | 'incidental'
  | 'incidentalOutOfTurn'
  | 'maneuver'
  | 'action';

interface TalentDef {
  id: string;            // stable key, e.g. "GRIT" (dataset key)
  sources: SourceRef[];  // every book and page that prints it
  name: string;
  ranked: boolean;
  maxRanks?: number;     // omit for no cap, or cap per characteristic
  activation: Activation;
  forceSensitive?: boolean;
  effects: Effect[];
  choices?: ChoiceSpec[]; // player decisions at purchase or use
}

type Effect =
  | { type: 'thresholdModifier'; target: 'woundThreshold' | 'strainThreshold'; perRank: number }
  | { type: 'soakModifier'; perRank?: number; flat?: number }
  | { type: 'defenseModifier'; kind: 'general' | 'melee' | 'ranged'; perRank?: number; flat?: number; mode: 'provide' | 'increase'; condition?: Condition }
  | { type: 'characteristicModifier'; choice: 'characteristic'; perRank: number; max: number }
  | { type: 'forceRatingModifier'; perRank: number }
  | { type: 'skillDiceModifier'; skill: string[]; dice: 'boost' | 'setback' | 'upgrade' | 'downgrade' | 'advantage' | 'threat'; perRank: number; sign: 'add' | 'remove' }
  | { type: 'criticalReduction'; perRank: number; min: number; optional: true }
  | { type: 'weaponModifier'; weapon: 'any' | 'selected'; field: 'damage' | 'qualities' | 'critical'; perRank?: number }
  | { type: 'characteristicSubstitution'; skill: string; characteristic: string }  // not yet verified against any talent
  | { type: 'flag'; key: string };                       // situational, shown as note only

type Condition =
  | { kind: 'wearingArmorWithSoakAtLeast'; value: number }
  | { kind: 'situational'; note: string };

interface ChoiceSpec {
  key: string;
  prompt: string;
  options: 'characteristic' | 'skill' | 'weapon' | 'yesNo';
  optional?: boolean;
}
```

Derived values are computed as: base + sum of matching effects, with two exceptions. Provide-type defense takes the best single source, and total defense is clamped to 4. Non-ranked talents always have `perRank` undefined and a flat value.

### 4b. Example records

```ts
{ id: 'GRIT', name: 'Grit', ranked: true, activation: 'passive',
  effects: [{ type: 'thresholdModifier', target: 'strainThreshold', perRank: 1 }] }

{ id: 'TOUGH', name: 'Toughened', ranked: true, activation: 'passive',
  effects: [{ type: 'thresholdModifier', target: 'woundThreshold', perRank: 2 }] }

{ id: 'DEDI', name: 'Dedication', ranked: true, activation: 'passive',
  choices: [{ key: 'char', prompt: 'Which characteristic?', options: 'characteristic' }],
  effects: [{ type: 'characteristicModifier', choice: 'characteristic', perRank: 1, max: 6 }] }

{ id: 'DURA', name: 'Durable', ranked: true, activation: 'passive',
  effects: [{ type: 'criticalReduction', perRank: 10, min: 1, optional: true }] }
```

Note that the Dedication `max` is a cap per characteristic and should be checked against cybernetic bonuses (U).

### 4c. Where player choices are required

- **Dedication:** pick a characteristic at each purchase. Each rank can target a different characteristic.
- **Durable:** player decides whether to apply the reduction to a given critical injury (optional).
- **Jury Rigged:** pick the weapon and the quality or damage to modify.
- **Defense (provide-type sources):** when several provide-type sources apply, the player (or the system) takes the best one.
- **Rapid Reaction:** player chooses how much strain to spend, up to the rank.
- **Improved Armor Master:** only applies when the condition on worn armor is met, so the sheet needs armor state.

### 4d. Derived values that need a recompute trigger

Wound and strain thresholds, soak, defense and characteristics should recompute whenever talents, equipped armor, or characteristic choices change. Critical reduction and skill-dice effects are per-roll and belong in the roll resolver rather than in stored sheet values.

## 5. Game-line differences

- **Shared system.** EotE, AoR and FaD share the activation scheme and the ranked flag. Most core talents are printed in two or three core books with the same effect, and the dataset keeps one record per talent with every source page [D]. Key talents by id, not by line plus name.
- **Force talents exist in all three lines.** The Force Rating talent is printed in EotE, AoR and FaD [D]. EotE/AoR reach it through the Force-sensitive universal specializations; FaD careers start with Force rating 1 [D].
- **Errata differ per line.** The FaD errata changed Heightened Awareness to not ranked and rewrote the defense section; the EotE and AoR errata may differ and were not checked here. V (FaD only).

## 6. Open questions and unverified items

Resolved by the dataset: Enduring (+1 soak per rank, ranked), Sixth Sense (+1 ranged defense), Superior Reflexes (+1 melee defense), Nobody's Fool, Hard Headed, Feral Strength, Lethal Blows, Barrage, Point Blank, Quick Draw, Second Wind, Stimpack Specialization, Insight, Knowledge Specialization, Natural talents, Intense Presence, Defensive Stance, the Incidental (Out of Turn) activation, characteristic-substitution talents.

Still open:
1. **Defense cap of 4** and the provide/increase split come from the FaD errata. Confirm the EotE/AoR errata say the same (the combined FAQ PDF was too large to fetch).
2. **Force Rating talent limit per tree** (0–2 per tree) is forum-sourced; the trees in the dataset can answer it directly when imported.
3. **Supreme Armor Master** and other supplement talents: out of scope until supplements are supported.
4. **Signature abilities**: see 3d.

## 7. Sources

Dataset [D]: `github.com/AvDalfsen/HoloChronicles`, `HoloChronicles.server/Assets/BaseData/Talents.xml` (631 talents, 268 from core books).


Fetched and read:
- https://ffg-forum-archive.entropicdreams.com/topic/78248-grit-vs-toughened/
- https://ffg-forum-archive.entropicdreams.com/topic/91404-durable-talent-interpretation
- https://ffg-forum-archive.entropicdreams.com/topic/104002-armor-master-talent
- https://ffg-forum-archive.entropicdreams.com/topic/98653-talents-that-raise-characteristics
- https://cdn.svc.asmodee.net/production-edge/uploads/2021/09/fad_errata_v10.pdf (read via local text extraction of the downloaded PDF; the direct WebFetch returned raw PDF bytes)

Consulted through search snippets only (not fetched; treat as S):
- https://ffg-forum-archive.entropicdreams.com/topic/174348-confusion-about-ranked-talents
- https://ffg-forum-archive.entropicdreams.com/topic/227857-quick-question
- https://ffg-forum-archive.entropicdreams.com/topic/124153-raising-force-raiting
- https://ffg-forum-archive.entropicdreams.com/topic/248994-jury-rigged-question
- https://cdn.svc.asmodee.net/production-edge/uploads/2021/09/swrpg_faq_20.pdf (too large to fetch; snippet only)
- https://www.worldanvil.com/w/the-crucible-gorgefodder/a/talents-in-the-crucible-article (generic talent article, not Star Wars-specific)

Attempted and failed: star-wars-rpg-ffg.fandom.com/wiki/Toughened (HTTP 402), star-wars-rpg-ffg.fandom.com/wiki/Confidence_talent (HTTP 402), sw-eote-srd.vercel.app/talents (HTTP 404), d20radio.com Investigator/Racer/Sentry article (HTTP 404), fantasyflightgames.com 2014 signature-move news (wrong page), Google Docs talent reference (binary PDF, unreadable).
