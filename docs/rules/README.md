# FFG Star Wars RPG rules knowledge base

Rules a character sheet for the Fantasy Flight Games Star Wars Roleplaying Game must implement. It covers *Edge of the Empire* (EotE), *Age of Rebellion* (AoR) and *Force and Destiny* (FaD), which share one narrative-dice system. Genesys and the d6/d20 Star Wars games are out of scope.

Everything is paraphrased; no rulebook text is reproduced. Names, numbers and tables of facts are kept because the app needs them.

## Files

| File | Covers | Reliability |
|---|---|---|
| [01-character-creation.md](01-character-creation.md) | Creation steps, XP costs, creation caps, bonus XP/credits from Obligation, Duty or Morality | Good. Costs agree across sources; free ranks checked against the dataset |
| [02-characteristics-and-derived-stats.md](02-characteristics-and-derived-stats.md) | Characteristics, wound/strain thresholds, soak, defense, encumbrance, critical injuries, status effects | Mixed. Formulas are solid; recovery rules are forum-sourced; critical injury names are [K] |
| [03-skills-and-dice.md](03-skills-and-dice.md) | The 35 skills, dice pools, die faces, difficulty, opposed checks | Good. Skill list checked against the dataset; die faces from an open-source dice library |
| [04-careers-and-specializations.md](04-careers-and-specializations.md) | 18 careers, core specializations, universal specializations, talent-tree rules | Good. Rebuilt from the dataset |
| [05-species.md](05-species.md) | The 19 core species: stats, XP, abilities | Good. Every row checked against the dataset |
| [06-talents.md](06-talents.md) | Talent mechanics and the catalog of talents that change sheet values | Good for the catalog [D]; stacking rules partly forum-sourced |
| [07-equipment.md](07-equipment.md) | Weapons, armor, qualities, attachments, item damage, credits, rarity | Tables good [D]; quality wording, item damage and rarity are [K] |
| [08-obligation-duty-morality-force.md](08-obligation-duty-morality-force.md) | Obligation, Duty, Morality, Motivations, Force rating and powers, Destiny | Mixed. Lists and Force powers [D]; Morality thresholds and Obligation checks single-source |

## Confidence tags

Files use these tags (some first-pass files also use their own legend, explained at their top):

- **[D]**: checked against the OggDude-format community dataset (below). Every record in it cites a book and page.
- **[W] / [V] / [2+]**: confirmed by web sources the research agents read. **[S] / [1]**: one source only.
- **[K]**: maintainer knowledge added during integration, not cross-checked. Verify before shipping.
- **UNVERIFIED / [U]**: conflicting or unconfirmed.

Nothing was checked against a printed rulebook. If you own the books, the open-question lists at the end of each file say where to look first.

## How this was built

1. Eight research agents (one per file) searched the web. The main community wiki (`star-wars-rpg-ffg.fandom.com`) returned HTTP 402 to every request, so they fell back to forum archives, community Google Sites and cheat sheets. They marked what they could not confirm instead of guessing.
2. Integration pass: the gaps were filled from an OggDude-format dataset found on GitHub (`github.com/AvDalfsen/HoloChronicles`, folder `HoloChronicles.server/Assets/BaseData`). OggDude's character generator is the community's standard tool, and its data format records book and page per entry. Tables marked [D] were generated from it by a script that reads the XML only.
3. Errors the integration pass corrected: Rapid Reaction adds successes, not boost dice. Inaccurate and Disorient add setback, not difficulty. Grenades use Ranged (Light), not Gunnery. Surveillance and Piloting (Heavy) are not skills. 76–80 on the critical table is Overpowered, not Staggered. Lightsaber and Knowledge (Warfare) belong to FaD and AoR respectively. The research also showed that FaD careers have **6** career skills and 3 free ranks; an earlier status report in the chat wrongly said 8.

**Using the dataset in the app:** importing it (careers, 129 talent trees, 631 talents, 119 species, 491 weapons) would save weeks of data entry. It is a transcription of copyrighted books. Check the repository's license and Fantasy Flight Games' / Asmodee's fan-content terms before bundling it in a public app. A safer pattern is to let users import their own OggDude data folder.

## Cross-file decisions

1. **Do thresholds rise when Brawn or Willpower rise after creation (via Dedication)?** Sources conflict: the forum posts read for file 02 say no; file 05 assumed yes. **Recommendation:** store the creation-time Brawn and Willpower, compute thresholds from them by default, and add a per-campaign toggle for the other reading. Soak always uses current Brawn.
2. **Defense** is capped at 4. Sources that *provide* defense (armor, cover) don't stack: take the best one. Sources that *increase* defense (+N talents) do stack. This comes from the FaD errata; confirm EotE/AoR match.
3. **Free ranks at creation:** career 4 (EotE/AoR) or 3 (FaD), starting specialization 2, droids 6 + 3. No skill above rank 2 at creation, free ranks included.
4. **Talent cost** comes from the tree row of the cell bought (5–25 XP), never from the talent's rank.
5. **Show all 35 skills on every sheet**, including Lightsaber and Knowledge (Warfare). Crossover play between the three lines is normal, and hiding skills by line causes more bugs than it prevents.
6. **Key everything by id, not by name.** Shared specializations (Pilot, Mechanic, Scout, Slicer) appear under two careers. Morality "Ambition" is a different thing from Motivation "Ambition".

## Suggested build order for the sheet

1. Character core: species → characteristics → derived stats (file 02) with the creation XP ledger (file 01).
2. Skills block with dice-pool display (file 03). It is the most-used part of a sheet and cheap to get right.
3. Career + specializations + talent-tree purchase (files 04, 06), with talents as data-driven effects. Only the ~42 structured talents in file 06 need automatic effects at first; the rest can be text.
4. Equipment with encumbrance, worn armor soak/defense and melee damage including Brawn (file 07).
5. Obligation / Duty / Morality and Force powers (file 08). These are line-specific, so they can come later.

## Biggest open questions

- Critical injury effects (names and bands only so far).
- Obligation check mechanics and Morality threshold boundaries (exactly 30 and 70).
- Attachment modification rules (difficulty, cost, failure).
- A book check of the [K] tables: qualities, item damage, rarity difficulty, critical injury names.
