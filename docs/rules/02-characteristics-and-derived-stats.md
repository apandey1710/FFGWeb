# 02. Characteristics, derived attributes, and condition tracking

Scope: the six characteristics, the derived numbers a character sheet shows (wound and strain thresholds, soak, defense, encumbrance), the wound/strain/incapacitation loop, critical injuries, and status effects. Applies to the Fantasy Flight Star Wars RPG lines (Edge of the Empire, Age of Rebellion, Force and Destiny). Force Rating and Destiny Points are only touched on here; other files cover them.

**Confidence key:** **UNVERIFIED** = not confirmed by two sources; **(FORUM)** = fan forum posts quoting the rulebook; **[K]** = maintainer knowledge added in the integration pass; **[D]** = checked against the OggDude-format dataset. See `README.md`. Check the printed core rulebook before treating any number as final.

---

## 1. Characteristics

| Characteristic | Range (PC, starting) | Governs |
|---|---|---|
| Brawn | 1–5 typical start, species-modified | Physical strength and toughness; adds to Soak; adds to wound threshold at creation; sets encumbrance threshold |
| Agility | 1–5 typical | Coordination, reflexes, ranged and light-melee skills |
| Intellect | 1–5 typical | Knowledge, mental reasoning, Medicine/Mechanics-style skills |
| Cunning | 1–5 typical | Perception, deception, improvisation |
| Willpower | 1–5 typical | Mental fortitude; adds to strain threshold at creation; Force-user checks |
| Presence | 1–5 typical | Social influence, leadership, Charm/Coercion-style skills |

- Species start characteristics at 1–3 [D]. Creation maximum is 5; after creation only Dedication raises them, to a maximum of 6 (see `01-character-creation.md`, `06-talents.md`).
- Characteristics are the dice-pool base for skills: the pool has max(characteristic, rank) dice, of which min(characteristic, rank) are upgraded to Proficiency (see `03-skills-and-dice.md`).
- The species table supplies starting characteristic values before XP; species wound and strain bases are in the same table.

## 2. Wound and strain thresholds

| Stat | Starting value | Later changes |
|---|---|---|
| Wound threshold | species wound base + Brawn (computed after spending starting XP) | Disputed: the forum sources read say later Brawn increases do **not** raise it; the species file assumed they do. See the decision in `README.md`. Talents (Toughened) add to it. |
| Strain threshold | species strain base + Willpower (after starting XP) | Same dispute as wound threshold. Talents (Grit) add to it. |

- Sources agree (FORUM + the unofficial EotE SRD and a derived-attributes page for AoR). Species base numbers are **UNVERIFIED** in this file; the species table lives in the species file.
- Wound and strain thresholds are "set at creation, then modified" — store the creation value and a modifier sum, not a live recalculation from Brawn/Willpower. (See implementation notes.)

## 3. Soak and defense

| Stat | Rule |
|---|---|
| Soak | Default = Brawn. Later Brawn increases **do** raise soak. Armor adds soak; talents (e.g. Enduring) add soak. Different soak sources stack. |
| Soak application | Incoming damage minus soak = wounds. If the result is zero or less, no wounds. Soak does not reduce strain unless a specific rule says so (e.g. Stun Damage). |
| Melee defense | Default 0. Armor, cover/defensive positions, and some talents raise it. |
| Ranged defense | Default 0. Same sources. |
| General defense | Applies to all attacks. |
| Defense effect | Each point of defense adds one setback die to checks that target the character. Melee defense applies only to melee attacks; ranged defense only to ranged; general defense to both. Stacks across types as applicable. |
| Defense cap | **4** (official FaD errata v10, read by the talents agent). Defense sources that *provide* a rating do not stack (take the best); sources that *increase* defense (+N) stack. See `06-talents.md`. |

Sources for soak/defense: the zardozgames EotE summary and the AoR derived-attributes page agree on the above.

## 4. Encumbrance

| Rule | Value |
|---|---|
| Encumbrance threshold | **5 + Brawn** (FORUM, multiple posts; consistent with the rulebook p.152 cited by posters) |
| Carried item encumbrance | Each item has an encumbrance value; total carried = sum |
| Worn armor | Worn armor's encumbrance is reduced by **3** (FORUM citing p.168). Carried armor counts at full value. Worn armor can reduce to 0. |
| Over-encumbrance penalty | One Setback die **per point** over the threshold on Brawn and Agility checks [K]. The forum posts the first pass read disagreed; this is the maintainer's reading of the core rule. |
| Free maneuver loss | If the excess over the threshold is at least the character's Brawn, the character loses the free maneuver each turn [K]. |
| Cumbersome (weapon quality) | Separate from encumbrance. +1 difficulty per point the wielder's Brawn is below the rating [K]. See `07-equipment.md`. |

## 5. Wounds, strain, and incapacitation

| State | Trigger | Effect |
|---|---|---|
| Wounds below threshold | wounds < wound threshold | No penalty beyond what wounds mean at that level (sources: penalties begin at threshold) |
| Incapacitated (wounds) | wounds ≥ wound threshold (exceeding it per FORUM) | Knocked out. **Immediately suffer one critical injury.** |
| Incapacitated (strain) | strain > strain threshold | Unconscious or too stressed to act |
| Track ceiling | Wounds tracked up to 2× threshold (FORUM). Strain tracked to one point past threshold (FORUM, house rule in one thread). | - |
| Clearing incapacitation | Wounds/strain must be reduced below the threshold | (A forum example suggested an off-by-one; treat "at or below threshold" as **UNVERIFIED**.) |

**Recovering wounds** (all FORUM, from a 2013 EotE summary; marked HR where the thread labels house rules):

| Method | Rate / check |
|---|---|
| Full night's rest | 1 wound healed |
| Medicine/Mechanics check (medical care) | Successes heal that many wounds; one check per hour |
| First aid | One check per encounter per character; successes heal wounds |
| Self-healing | +2 to Medicine or +1 to Mechanics (droid self-repair) |
| Medicine difficulty (wounds) | ≤ half threshold: Easy (1). Above half: Average (2). Over threshold: Hard (3). |
| Bacta tank (organic) | 1 wound per 2 hours; 1 per 6 hours if incapacitated (HR-tagged in the summary) |

**Recovering strain** (FORUM summary, HR in parts):

- End of encounter: Simple (-) Discipline or Cool check; remove strain equal to successes (also Advantage can remove strain). Check the book for the exact skill.
- Each hour without adding strain removes 1, 2, 3, ... strain (HR).
- Full night's sleep normally removes all strain.

**Stimpacks** (FORUM): first use heals 5 wounds, then 4, 3, ... (diminishing); max 5 uses per day; resets after a full night's rest or 24 hours. No effect on critical injuries. Temporary revival (HR) raises strain threshold by 2 until the encounter ends.

**Voluntary strain:** Strain can be spent to buy extra maneuvers and some abilities (FORUM mentions "maneuvers purchased by spending strain"). The full list of strain-for-benefit options is **UNVERIFIED**; they live in the talent/skill rules.

## 6. Critical injuries

**Tracking:** each critical injury is its own record (name, severity, d100 roll, date/session, healed flag). The count of unhealed criticals drives the modifier on future rolls.

**Rolling:** d100 on the critical injury table. Modifier **+10 per existing unhealed critical injury** (book p.218, quoted by FORUM). Multiple criticals from one hit still produce only one injury per hit.

**Table bands.** Names and bands below are maintainer knowledge [K]; the first pass confirmed four rows from forum quotes. Severity is also the difficulty of the Medicine check to heal it (Easy = 1 purple, Average = 2, Hard = 3, Daunting = 4). Effects are left out on purpose: copy them from the book (as short paraphrases) when building the injury picker.

| d100 | Severity | Injuries |
|---|---|---|
| 01–40 | Easy | Minor Nick (01–05), Slowed Down (06–10), Sudden Jolt (11–15), Distracted (16–20), Off-Balance (21–25), Discouraging Wound (26–30), Stunned (31–35), Stinger (36–40) |
| 41–90 | Average | Bowled Over (41–45), Head Ringer (46–50), Fearsome Wound (51–55), Agonizing Wound (56–60), Slightly Dazed (61–65), Scattered Senses (66–70), Hamstrung (71–75), Overpowered (76–80), Winded (81–85), Compromised (86–90) |
| 91–125 | Hard | At the Brink (91–95), Crippled (96–100), Maimed (101–105), Horrific Injury (106–110), Temporarily Lame (111–115), Blinded (116–120), Knocked Senseless (121–125) |
| 126–150 | Daunting | Gruesome Injury (126–130), Bleeding Out (131–140), The End is Nigh (141–150) |
| 151+ | - | Dead |

- The first pass listed 76–80 as "Staggered"; the injury there is Overpowered [K].
- Vehicle criticals use a separate table (not covered here).

**Healing:**

- Medicine (or Resilience, per one post) check against difficulty = the critical's severity. Some sources say one attempt per week per critical; the rule is **contested** (FORUM).
- Healing a critical does not necessarily remove its debilitating effect (e.g. Maimed penalty persists).
- A triumph on a healing check may heal one additional critical (house rules; verify).
- Bacta critical care: **UNVERIFIED** rate.

## 7. Status effects a sheet might track

| Status | Effect (summary) | Duration | Source |
|---|---|---|---|
| Incapacitated | Cannot act; from threshold exceedance | Until healed below threshold | SRD + FORUM |
| Staggered | No actions; may downgrade action to maneuver only (cannot take actions) | Until end of character's next turn (no set duration) | SRD |
| Disoriented | Setback die on every check made | Until end of character's next turn (no set duration) | SRD |
| Immobilized | Cannot take maneuvers, including those bought with strain | Usually a set duration | SRD |
| Bleeding Out | 1 wound + 1 strain per round | Until healed | Critical table |
| The End is Nigh | Dies after initiative slot | Until healed | Critical table |
| Slowed Down | Acts only last allied slot | Next turn | Critical table |
| Overwhelmed | Labelled a house rule in sources | n/a | UNVERIFIED |

- Some sources note EotE and AoR differ on how poison maps to these conditions. **UNVERIFIED.**
- Status effects are mostly a checkbox/enum on the sheet; durations are "until end of next turn" rather than rounds.

## 8. Force Rating (stub)

Force Rating is a derived stat on Force-sensitive characters, computed from talents (the number of Force-related talent ranks / Force-user talents). Exact formula: **UNVERIFIED** here. Covered in the Force file.

## 9. Destiny Pool (stub)

Destiny Points are party-level: a shared pool, not per character. Sheet-level UI should show them on a group/session view rather than per character. Pool sizing and spend rules: **UNVERIFIED** here (covered in the Destiny file).

---

## Implementation notes

**Formulas (pseudo-code):**

```
woundThreshold = species.woundBase + startBrawn + Σ woundThresholdMods   // startBrawn fixed at creation
strainThreshold = species.strainBase + startWillpower + Σ strainThresholdMods
soak = currentBrawn + Σ armorSoak(worn) + Σ talentSoak
meleeDefense = Σ armorMeleeDefense(worn) + Σ cover/position + Σ talentMeleeDefense
rangedDefense = Σ armorRangedDefense(worn) + Σ cover/position + Σ talentRangedDefense
encumbranceThreshold = 5 + currentBrawn
carriedEncumbrance = Σ over items: (worn ? max(0, item.enc - 3) : item.enc)   // worn armor -3, floor 0 (per forum)
overEncumbered = carriedEncumbrance > encumbranceThreshold
applyDamage(raw):
   wounds += max(0, raw - soak)
   if wounds >= woundThreshold: incapacitated, add one critical injury
```

**What to store vs. compute:**

- **Store:** base characteristics, species base values (or species ID), creation-time threshold snapshot (or the creation-time Brawn/Willpower used), talent/gear modifiers as a list, current wounds, current strain, critical injury records (name, severity, healed flag), active status effects with durations, worn flag per item.
- **Compute:** soak, defense totals, encumbrance threshold and total, "over threshold" flags, incapacitation booleans, critical roll modifier (count of unhealed criticals × 10).
- Wound/strain thresholds: follow the decision in `README.md` (store the creation-time Brawn/Willpower so either reading can be computed).

**Validation rules:**

- Current wounds: 0 ≤ wounds ≤ 2 × woundThreshold (track ceiling per FORUM); allow display clamp.
- Current strain: 0 ≤ strain ≤ strainThreshold + 1 (per FORUM house-rule note; **UNVERIFIED** as official). Consider allowing up to 2× for the UI and flag.
- Characteristic values: integer 1–5 for PCs (UNVERIFIED max; confirm before enforcing).
- Critical injury d100 input: 1–150 for non-dead rows; 151+ = dead; reject values outside 1–150+ if not dead.
- Item encumbrance ≥ 0; worn-armor adjusted value floored at 0.
- Defense values: 0 to 4 (cap from the FaD errata).
- Soak ≥ 0.

**Event hooks:** on any wound/strain change, re-evaluate incapacitation. On wounds reaching threshold, prompt to roll a critical (d100 + 10 × unhealedCriticals).

---

## Game-line differences (EotE / AoR / FaD)

- **Shared core:** characteristics, threshold formulas (species base + characteristic), soak = Brawn, encumbrance = 5 + Brawn, critical table (EotE p.142 cited in forum threads; also shared in the Critical Injury Deck for all three lines per a product description).
- **Species base values differ** by species; species lists differ across lines. Use the per-line species file.
- **Threshold talents** (Toughened, Grit) are printed in all three core books with the same effect [D].
- Some sources note EotE and AoR differ on poison-to-condition mapping. Treat as **UNVERIFIED**.
- **Force and Destiny:** Force Rating and Force-user thresholds differ; see the Force file.

---

## Open questions / unverified

1. Critical injury table: names and bands are now listed [K]; effects still need copying (as paraphrases) from the book. **Highest priority.**
2. Exact severity-to-difficulty mapping for healing criticals (Easy = 1, Average = 2, Hard = 3, Daunting = 4?, Formidable = 5?). Only Average/Hard confirmed by one post.
3. Whether healing criticals is once per week or once per encounter/day; whether bacta cures criticals.
4. Over-encumbrance penalty: flat one setback die or scaling per point over threshold.
5. Whether Brawn vs. threshold triggers loss of the free maneuver.
6. Cumbersome formula (per-point penalty when Brawn < Cumbersome) and whether armor interacts.
7. ~~Defense cap~~: 4, per the FaD errata. Confirm the EotE/AoR errata agree.
8. Species wound/strain base table and starting characteristic ranges (in the species file).
9. Exact strain-for-benefit list and whether Force Rating/Destiny rules here match the other files.
10. Whether a triumph heals a critical injury (house-rule claims in forum posts).
11. Clearing incapacitation: "below threshold" vs. "at or below" threshold.
12. Stimpack potency and reset timing: forum summary is from one 2013 post, not the book.

---

## Sources

Read (URLs actually fetched or searched successfully):

- https://sites.google.com/view/starwarscc/attributes/derived-attributes-in-age-of-rebellion (AoR derived attributes: thresholds, soak, defense)
- https://sites.google.com/view/starwarscc/attributes/derived-attributes-in-force-and-destiny (search result only, not fetched)
- https://deltaburn.netlify.app/players-guide/character-creation/determine-derived-attributes (threshold and soak rules; no encumbrance)
- https://zardozgames.blogspot.com/2017/08/star-wars-taking-wounds-and-stress.html (EotE defense, soak, wounds, incapacitation, critical injury overview)
- https://ffg-forum-archive.entropicdreams.com/topic/88561-health-and-recovery-summary-with-houserules (2013 EotE recovery, stimpacks, medicine difficulty; house rules flagged in source)
- https://ffg-forum-archive.entropicdreams.com/topic/133039-encumbrance (encumbrance threshold, worn armor -3, p.168 and p.152 citations)
- https://ffg-forum-archive.entropicdreams.com/topic/83234-critical-injury-results-p142-01-thru-151-for-severity-result-details (critical table rows, p.142 reference)
- https://ffg-forum-archive.entropicdreams.com/topic/124945-healing-critical-injuries (severity-to-difficulty examples)
- https://www.worldanvil.com/sheet/18192/view (search result; Genesys table, used only for cross-check of the d100 +10 mechanic, not as FFG data)
- https://www.worldanvil.com/w/... Genesys healing article (search result only)
- https://sw-eote-srd.vercel.app/personal/status-recovery/status-effects (search snippet only; the direct fetch returned 404; status effect rules taken from the search summary)
- https://starwars.fandom.com/pl/wiki/Critical_Injury_Deck (search result: Minor Nick, Bleeding Out, Dead confirmation)
- https://www.fantasyflightgames.com/en/news/2015/6/4/hard-knocks/ (fetched; news index only, no rules)

Failed / blocked (not used as sources): star-wars-rpg-ffg.fandom.com Critical_Injuries (HTTP 402), starwars.fandom.com pl page (HTTP 402), Scribd rules sheet (no rules text), Alexandrian cheat sheet PDF (not decodable), Google Docs export (redirect loop).
