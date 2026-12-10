# 03 - Skills and Dice Pools

Scope: the skill list (name, linked characteristic, category, game line), skill ranks and career status, building dice pools from characteristic and rank, the dice and their symbols, difficulty levels, net-result resolution, opposed and competitive checks, initiative, and what the character sheet's skill block should show. Costs are summarized here; the full creation procedure lives in `01-character-creation.md`. Sources disagree in places; anything not confirmed by at least two independent sources is marked **UNVERIFIED**. The face-by-face die data comes from one code library, and difficulty and opposed-check rules come from one fan summary, so those are single-sourced too.

---

## 1. Skill list

Checked against the OggDude-format community dataset, which records the page in each core book [D]. Knowledge skills are written "Knowledge (X)" on character sheets.

| Category | Skill | Characteristic | Core books (page) |
|---|---|---|---|
| Combat | Brawl | Brawn | EotE p.120, AoR p.131, FaD p.129 |
| Combat | Gunnery | Agility | EotE p.120, AoR p.131, FaD p.130 |
| Combat | Lightsaber | Brawn | FaD p.130 |
| Combat | Melee | Brawn | EotE p.121, AoR p.133, FaD p.131 |
| Combat | Ranged (Heavy) | Agility | EotE p.121, AoR p.133, FaD p.131 |
| Combat | Ranged (Light) | Agility | EotE p.122, AoR p.133, FaD p.131 |
| General | Astrogation | Intellect | EotE p.104, AoR p.116, FaD p.114 |
| General | Athletics | Brawn | EotE p.105, AoR p.117, FaD p.115 |
| General | Charm | Presence | EotE p.105, AoR p.117, FaD p.116 |
| General | Coercion | Willpower | EotE p.106, AoR p.118, FaD p.116 |
| General | Computers | Intellect | EotE p.107, AoR p.119, FaD p.118 |
| General | Cool | Presence | EotE p.108, AoR p.120, FaD p.118 |
| General | Coordination | Agility | EotE p.109, AoR p.121, FaD p.119 |
| General | Deception | Cunning | EotE p.109, AoR p.121, FaD p.120 |
| General | Discipline | Willpower | EotE p.110, AoR p.122, FaD p.120 |
| General | Leadership | Presence | EotE p.111, AoR p.123, FaD p.121 |
| General | Mechanics | Intellect | EotE p.111, AoR p.124, FaD p.122 |
| General | Medicine | Intellect | EotE p.112, AoR p.125, FaD p.122 |
| General | Negotiation | Presence | EotE p.113, AoR p.125, FaD p.123 |
| General | Perception | Cunning | EotE p.114, AoR p.126, FaD p.124 |
| General | Piloting (Planetary) | Agility | EotE p.115, AoR p.126, FaD p.124 |
| General | Piloting (Space) | Agility | EotE p.116, AoR p.127, FaD p.125 |
| General | Resilience | Brawn | EotE p.116, AoR p.127, FaD p.125 |
| General | Skulduggery | Cunning | EotE p.116, AoR p.128, FaD p.126 |
| General | Stealth | Agility | EotE p.117, AoR p.128, FaD p.126 |
| General | Streetwise | Cunning | EotE p.118, AoR p.130, FaD p.127 |
| General | Survival | Cunning | EotE p.119, AoR p.130, FaD p.128 |
| General | Vigilance | Willpower | EotE p.119, AoR p.130, FaD p.129 |
| Knowledge | Core Worlds | Intellect | EotE p.123, AoR p.134, FaD p.132 |
| Knowledge | Education | Intellect | EotE p.123, AoR p.135, FaD p.132 |
| Knowledge | Lore | Intellect | EotE p.123, AoR p.135, FaD p.132 |
| Knowledge | Outer Rim | Intellect | EotE p.124, AoR p.135, FaD p.133 |
| Knowledge | Underworld | Intellect | EotE p.124, AoR p.136, FaD p.133 |
| Knowledge | Warfare | Intellect | AoR p.136 |
| Knowledge | Xenology | Intellect | EotE p.125, AoR p.137, FaD p.133 |

Counts: 22 General, 6 Combat, 7 Knowledge = 35 skills.

Corrections to the first research pass:
- **Lightsaber** is printed only in the FaD core book (Brawn by default). EotE and AoR Force-sensitive characters use it through crossover [D].
- **Knowledge (Warfare)** is printed only in the AoR core book [D]. Treat it as available to all lines in a mixed game; it is an AoR career skill (Commander, Soldier, Spy).
- **Surveillance** and **Piloting (Heavy)** are not skills in this system. They came from a beta-era or homebrew document. Do not add them.
- **Cybernetics** (Intellect) exists only as a custom skill in the dataset, not in any core book. Leave it out.
- Force powers are not skills. A power check rolls Force dice equal to Force rating; some upgrades add a skill check (see `08-obligation-duty-morality-force.md`).

## 2. Ranks, career status, and costs

- **Rank range:** 0 (untrained) to 5. No skill can exceed rank 5.
- **Creation cap:** no skill above rank 2 during character creation, even when free ranks would take it higher.
- **Free ranks at creation:** EotE/AoR careers have 8 career skills and give a free rank in 4 of them; FaD careers have 6 and give a free rank in 3. The starting specialization adds 4 career skills and gives a free rank in 2 of them. All free ranks sit within the rank-2 creation cap [D]. Details in `04-careers-and-specializations.md`.
- **Untrained use:** a character may attempt any skill at rank 0. The pool then uses only the characteristic die (all green dice, no proficiency).
- **Career vs non-career:** career skills are cheaper to raise. Once purchased, both behave the same at the table.
- **XP cost formula** (agrees with `01-character-creation.md`, which has two sources):
  - career skill: 5 x new rank (rank 0 to 1 = 5 XP; rank 1 to 2 = 10 XP; rank 4 to 5 = 25 XP)
  - non-career skill: 5 x new rank + 5 (rank 0 to 1 = 10 XP; rank 1 to 2 = 15 XP)

---

## 3. Dice pool construction

### 3.1 Base pool from characteristic and rank

Let C be the characteristic value (1 to 6) and R the skill rank (0 to 5).

- Total dice = max(C, R). These are green Ability dice.
- Upgraded count = min(C, R). Each one becomes a yellow Proficiency die.
- Result: the rank "upgrades" characteristic dice; it never adds dice beyond the higher of the two.

Worked examples:

| C | R | Ability (green) | Proficiency (yellow) | Notes |
|---|---|---|---|---|
| 3 | 2 | 1 | 2 | 3 dice total; two upgraded |
| 2 | 0 | 2 | 0 | Untrained: characteristic only |
| 4 | 5 | 1 | 4 | Rank 5 exceeds characteristic 4; five dice total |
| 2 | 4 | 0 | 2 | Characteristic caps upgrades at 2 |
| 5 | 5 | 0 | 5 | Fully upgraded |

### 3.2 Modifiers that add dice

- **Difficulty (purple d8):** set by the GM from the difficulty level (section 5). These are the opposition.
- **Challenge (red d12):** a difficulty die upgraded once.
- **Boost (blue d6):** added by advantage on an action, assists, aiming, and similar effects.
- **Setback (black d6):** added by circumstances (environment, injury, disadvantage).
- **Upgrades:** an upgrade turns one green Ability die into a yellow Proficiency die, or one purple Difficulty die into a red Challenge die. Destiny Points can also upgrade a die. The exact fallback when no eligible die is present is **UNVERIFIED**; the cheat sheet's wording is ambiguous ("if no d, then add d/c").
- **Downgrades:** reverse an upgrade. Purple dice cannot be removed by downgrade (forum consensus, not checked against the book).
- **Force (white d12):** committed separately, not part of the normal skill pool.

### 3.3 Die faces

Face data from the open-source `swrpg-online/dice` library (`src/diceFaces.ts`), cross-checked against the Ability face averages in a forum thread and against the Force-die split in a search summary. Treat as strong but not official.

| Die | Faces | Blank | S | A | F | TH | TR | D | Dark pip | Light pip |
|---|---|---|---|---|---|---|---|---|---|---|
| Ability (green) | 8 | 1 | 5 | 5 | 0 | 0 | 0 | 0 | 0 | 0 |
| Proficiency (yellow) | 12 | 1 | 9 | 8 | 0 | 0 | 1 | 0 | 0 | 0 |
| Difficulty (purple) | 8 | 1 | 0 | 0 | 4 | 6 | 0 | 0 | 0 | 0 |
| Challenge (red) | 12 | 1 | 0 | 0 | 8 | 8 | 0 | 1 | 0 | 0 |
| Boost (blue) | 6 | 2 | 2 | 4 | 0 | 0 | 0 | 0 | 0 | 0 |
| Setback (black) | 6 | 2 | 0 | 0 | 2 | 2 | 0 | 0 | 0 | 0 |
| Force (white) | 12 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 8 | 8 |

Per-face detail (from the same source):

- Ability: 1 blank; 2 S; 3 S; 4 SS; 5 A; 6 A; 7 SA; 8 AA.
- Proficiency: 1 blank; 2 S; 3 S; 4 SS; 5 SS; 6 A; 7 SA; 8 SA; 9 SA; 10 AA; 11 AA; 12 TR.
- Difficulty: 1 blank; 2 F; 3 FF; 4 TH; 5 TH; 6 TH; 7 THTH; 8 FTH.
- Challenge: 1 blank; 2 F; 3 F; 4 FF; 5 FF; 6 TH; 7 TH; 8 FTH; 9 FTH; 10 THTH; 11 THTH; 12 D.
- Boost: 1 blank; 2 blank; 3 S; 4 SA; 5 AA; 6 A.
- Setback: 1 blank; 2 blank; 3 F; 4 F; 5 TH; 6 TH.
- Force: faces 1 to 6 show DS (one dark pip each); face 7 shows DS DS; faces 8 to 12 show LS (8 and 9 one light pip each; 10 to 12 two light pips each). That is 7 dark-pip faces and 5 light-pip faces, so dark pips come up more often.

Notes:

- Triumph (TR) sits only on a Proficiency face. Despair (D) sits only on a Challenge face.
- Triumph and Despair are shown as their own symbols. Their meaning is in section 4.

### 3.4 Symbol meanings

| Symbol | Meaning | Cancels with |
|---|---|---|
| Success (S) | Succeeds the check | Failure |
| Failure (F) | Fails the check | Success |
| Advantage (A) | Positive side effect, even on failure | Threat |
| Threat (T) | Negative side effect, even on success | Advantage |
| Triumph (TR) | One success plus a spendable triumph effect (big bonus) | Does not cancel |
| Despair (D) | One failure plus a spendable despair effect (big complication) | Does not cancel |
| Light Side pip (LS) | Force: powers the light-side ability; can also feed Force points | n/a |
| Dark Side pip (DS) | Force: powers dark-side ability; generates Destiny Points for dark side | n/a |

Triumph is one success. Its extra effect is paid for with a triumph (see section 4).

---

## 4. Net result resolution

1. Count successes and failures. Successes cancel failures one for one.
2. A check succeeds if net successes are at least 1. Triumph counts as a success; Despair counts as a failure.
3. Count advantages and threats. They cancel one for one. Leftover advantage is spent by the player; leftover threat is spent by the GM.
4. Triumph and Despair do not cancel. Each one is spent for its own effect.
5. Net advantage or threat is a separate resolution from success or failure. A failed check can still have advantage.

**UNVERIFIED:** the strength of Triumph as Advantage. One search summary says Triumph counts as a success and a stronger advantage; the cheat sheet says "1 success plus triumph effect" and does not count it as advantage. The data library lists TR only, not A. Do not implement the "counts as Advantage" version until checked against the core book.

---

## 5. Difficulty levels

Source: one fan cheat sheet (not the core book). **UNVERIFIED** against the core book.

| Level | Purple dice (base) | Example |
|---|---|---|
| Simple | 0 | Routine task |
| Easy | 1 | Primitive lock |
| Average | 2 | Typical lock, minor surgery |
| Hard | 3 | Complicated lock, serious wounds |
| Daunting | 4 | Sophisticated lock, surgery or grafting |
| Formidable | 5 | Lock with no comprehensible mechanism |
| Impossible | 5 purple + 1 Destiny Point (no DP spend allowed on the check) | GM discretion only |

Other observations:

- Average is repeatedly used as the baseline for combat and skill tests in forum threads, including Melee at 2 purple dice.
- Setback and Boost dice are added to the GM's difficulty. Their use is situational.

---

## 6. Opposed, competitive, and initiative checks

### 6.1 Competitive checks (both sides roll)

- Each side builds its own normal pool and rolls.
- Winner: the character with the most net successes.
- Tie: the one with more Triumphs, then more Advantages.
- Draw: the GM decides, or the check is rolled again.

### 6.2 Opposed checks (defender sets the difficulty)

The cheat sheet summarizes: the attacker's dice pool uses the defender's skill or characteristic (higher of the two sets the difficulty dice, and the lower sets the upgrades). **UNVERIFIED** in exact wording.

Opposed pairs from the social table (cheat sheet; only one source):

| Acting skill | Opposed by |
|---|---|
| Coercion, Deception, Leadership | Discipline |
| Charm | Cool |
| Negotiation | Negotiation or Cool |

Conflicts and gaps:

- Deception is opposed by Discipline in the social table, but one forum reply says the core book's competitive example uses Vigilance. **UNVERIFIED**.
- Stealth versus Perception or Vigilance: not found in any source. **UNVERIFIED**.
- Community debate over Cool versus Discipline: Cool is composure in front of others; Discipline is internal focus and resisting fear effects. Not a rule.

### 6.3 Initiative

- Cool (Presence): use when the character is ready or expecting combat.
- Vigilance (Willpower): use when combat is unexpected or the character is ambushed.
- Tie in initiative: the PC goes ahead of the NPC.

Source: cheat sheet and consistent forum summary.

---

## 7. Character-swap rules (general)

- Skills are tied to one characteristic by default.
- Swaps come from talents, not a general rule. Example: Ataru lets a Lightsaber check use Agility instead of Brawn (FaD).
- The "Skilled Assist" rule uses the best skill and best characteristic from a helper, but this is an assist, not a swap (cheat sheet).
- Do not implement a global swap. Model swaps as talent-granted overrides per skill.

---

## 8. Implementation notes

### 8.1 Dice-pool algorithm (pseudo-code)

```
function buildPool(characteristic, rank, opts):
  // opts: { difficulty: int 0..5, boost: int, setback: int, upgradesDifficulty: int, upgradesAbility: int, extraAdvantageBoost: int }
  total = max(characteristic, rank)           // green ability dice
  prof  = min(characteristic, rank)           // upgraded to yellow proficiency
  ability = total - prof
  proficiency = prof

  // Difficulty dice
  purple = opts.difficulty
  // Upgrades reduce one purple to red per upgrade; if none present, (UNVERIFIED) add-then-upgrade fallback
  red = min(opts.upgradesDifficulty, purple)
  purple = purple - red
  // Setback and boost always add dice, no cancellation (UNVERIFIED for cancellation rules)
  boost = opts.boost
  setback = opts.setback
  // Ability upgrade cap (from talents, Destiny) moves greens to yellow
  moved = min(opts.upgradesAbility, ability)
  ability -= moved
  proficiency += moved

  return { ability, proficiency, difficulty: purple, challenge: red, boost, setback }
```

Ordering matters for upgrades. Apply talent or Destiny upgrades after the base pool, then apply downgrades (purple cannot be removed).

### 8.2 Net result

```
function resolve(symbols):
  s  = count(S) + count(TR)     // Triumph is a success
  f  = count(F) + count(D)      // Despair is a failure
  a  = count(A)
  t  = count(TH)
  tr = count(TR)
  d  = count(D)
  netS = s - f
  success = netS >= 1
  netA = a - t
  return { success, netA, triumphs: tr, despairs: d }
```

Caution: this counts Triumph as one success and does not treat it as advantage (see section 4 UNVERIFIED flag). The success check uses the raw counts (S and TR add, F and D subtract). Triumph and Despair must not cancel symbols; only S/F and A/T cancel.

### 8.3 Data shape for a skill block

```json
{
  "key": "coercion",
  "name": "Coercion",
  "characteristic": "willpower",
  "category": "general",
  "lineTags": ["EotE", "AoR", "FaD"],
  "career": true,
  "rank": 2,
  "pool": { "ability": 1, "proficiency": 2, "boost": 0, "setback": 0 },
  "xpNextRank": 10,
  "creationCapRank": 2
}
```

Fields to display per skill row:

- name
- linked characteristic (with its numeric value)
- career flag (or a visual marker)
- current rank (0 to 5)
- computed dice pool (ability and proficiency counts; show upgrade count)
- optional: XP cost to the next rank (career and non-career values differ)

### 8.4 Validation rules

- Rank must be an integer 0 to 5.
- During creation, rank must not exceed 2 for any skill.
- Characteristic must be 1 to 6. Pool counts must be non-negative.
- Career skills should be a subset of the chosen career and specialization skills, plus any granted extras.
- Keep a `lines` tag on Lightsaber (FaD) and Knowledge (Warfare) (AoR) for display, but do not hide them.
- Force power skills should not appear in the plain skill list. Model them as power rolls.
- Recompute the pool on every change to characteristic, rank, or opposing values.

---

## 9. Game-line differences

- All three core books share the 22 General skills, five Combat skills (all but Lightsaber) and six Knowledge skills (all but Warfare) [D].
- **AoR** adds Knowledge (Warfare). **FaD** adds Lightsaber. Lightsaber's characteristic can be swapped by the FaD form talents (Ataru → Agility, Makashi → Presence, Niman → Willpower, Shien → Cunning, Soresu → Intellect) [D].
- Recommendation: show all 35 skills on every sheet. Crossover play is common and the cost of an unused row is low.

## 10. Open questions / unverified

1. Exact difficulty table (section 5) is from one fan summary. Confirm against the core book's difficulty chart.
2. Triumph as success versus advantage (section 4). Sources disagree.
3. Upgrade fallback when no eligible die is present (section 3.2).
4. Opposed-check wording and whether the defender sets difficulty or upgrades (section 6.2).
5. Deception's opposing skill: Discipline (social table) versus Vigilance (forum and core book example claim).
6. Stealth opposed by Perception or Vigilance: no source found.
7. ~~Knowledge (Warfare), Piloting (Heavy), Surveillance~~: resolved in section 1.
9. Force-power skills in FaD: list and characteristic mapping.
10. XP cost formula (section 2): single source. Cross-check with the creation file.
11. Whether boost and setback dice cancel each other (no source states it).
12. ~~Lightsaber characteristic~~: Brawn by default; form talents swap it (section 9).

---

## 11. Sources

Dataset [D]: `github.com/AvDalfsen/HoloChronicles`, `HoloChronicles.server/Assets/BaseData/Skills.xml` and `Talents.xml`.


Read directly:

- https://swrpg-wiki.pages.dev/players-guide/skills-n-you (skill table, ranks, XP costs)
- https://swrpg-wiki.pages.dev/players-guide/the-dice (symbols and die meanings; no face counts)
- https://www.blackgate.com/?p=419665 (dice colors, opposites, symbol meanings, Destiny)
- https://www.thealexandrian.net/creations/misc/star-wars-force-and-destiny-cheat-sheet.pdf (saved locally and extracted with pdftotext; dice pools, difficulty table, initiative, skill list, social opposition)
- https://db4sgowjqfwig.cloudfront.net/campaigns/207416/assets/912735/Star_Wars_RPG_-_Character_Creation.pdf (saved locally and extracted; skill list by category, rank caps, career rules)
- https://docs.google.com/document/d/1ntdoSK9CNV7lxRRM8HcvYSMXX1KCst9d7760Q1ZhWf0/export?format=pdf (EotE CharGen; saved locally and extracted; skill headings with characteristics)
- https://raw.githubusercontent.com/swrpg-online/dice/master/src/diceFaces.ts (die face definitions, read through the fetch tool's summarizer)
- https://ffg-forum-archive.entropicdreams.com/topic/98482-edge-of-the-empire-die-probabilities (partial; upgrade probabilities only)
- https://ffg-forum-archive.entropicdreams.com/topic/264790-swrpg-condensed-skill-list (fan homebrew; not used for rules)

Search results only (not read in full; cited for leads, not for facts): Roll20 FFG dice roller, tactilehobby dice blog, Paizo Broken Empire page (fan Ability-die breakdown matches the code above), forum threads on opposed checks.

Failed to fetch (402, 403, or 404): star-wars-rpg-ffg.fandom.com Skills and Dice pages (402), swrpg-wiki dice page (404), roll20 wiki pages (403), paizo.com (403), a redlib skills wiki mirror (not rendered).
