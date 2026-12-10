# 05 - Playable species (Edge of the Empire / Age of Rebellion / Force and Destiny)

Scope: every playable species in the three FFG Star Wars RPG core books, with starting characteristics, wound and strain threshold bases, starting XP, and the species special abilities an app needs to model. Covers creation-time rules that interact with species (free skill ranks, the creation rank cap, characteristic caps). Does not cover careers, talents in full, or XP costs (other agents own those). Supplement species are listed by name only.

Verification status: the official rulebooks and the Fandom wiki were not reachable. The first pass used two fan sources that agree on almost every row; the integration pass then checked every core species against the OggDude-format dataset. Tags: [D] dataset, [W] web sources, [K] maintainer knowledge (see `README.md`).

Characteristic column order used throughout: Br = Brawn, Ag = Agility, Int = Intellect, Cun = Cunning, Will = Willpower, Pr = Presence. Wound base is added to Brawn; strain base is added to Willpower.

## 1. Master table

Every row below is checked against the OggDude-format community dataset, which records book and page [D]. It agrees with the first-pass fan sources on every number. Wound base is added to Brawn and strain base to Willpower. "Choices" are options the player picks, or rule traits the app must model.

| Species | Br | Ag | Int | Cun | Will | Pr | Wound base | Strain base | XP | Free skill ranks | Free talents | Choices | Core books |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Bothan | 1 | 2 | 2 | 3 | 2 | 2 | 10 | 11 | 100 | Streetwise | Convincing Demeanor 1 | - | EotE p.43, AoR p.51 |
| Cerean | 2 | 1 | 3 | 2 | 2 | 2 | 10 | 13 | 90 | Vigilance | - | - | FaD p.54 |
| Droid | 1 | 1 | 1 | 1 | 1 | 1 | 10 | 10 | 175 | - | Enduring 1 | Skills: Additional Career Skills; Droid: Feature; Droid: Inorganic; Droid: Mechanical Being; Droid: Cybernetics | EotE p.45, AoR p.53 |
| Duros | 1 | 2 | 3 | 2 | 2 | 2 | 11 | 10 | 100 | Piloting (Space) | - | Navigator: Intuitive Navigation | AoR p.55 |
| Gand | 2 | 2 | 2 | 2 | 3 | 1 | 10 | 10 | 100 | Discipline | - | Breathing: Has Lungs / Lungless | EotE p.47 |
| Gran | 2 | 2 | 2 | 1 | 2 | 3 | 10 | 9 | 100 | - | - | Skills: One rank in Charm / One rank in Negotiation; Vision: Enhanced Vision | AoR p.56 |
| Human | 2 | 2 | 2 | 2 | 2 | 2 | 10 | 10 | 110 | - | - | Skills: Additional Non-Career Skills | EotE p.48, AoR p.57, FaD p.55 |
| Ithorian | 2 | 1 | 2 | 2 | 3 | 2 | 9 | 12 | 90 | Survival | - | Attack: Bellow | AoR p.58 |
| Kel Dor | 1 | 2 | 2 | 2 | 3 | 2 | 10 | 10 | 100 | Knowledge (Education) | - | Sight: Dark Vision; Mask: Atmospheric Requirement | FaD p.57 |
| Mirialan | 2 | 3 | 2 | 1 | 2 | 2 | 11 | 10 | 100 | Discipline, Cool | - | - | FaD p.58 |
| Mon Calamari | 2 | 2 | 3 | 1 | 2 | 2 | 10 | 10 | 100 | Knowledge (Education) | - | Water: Amphibious | AoR p.59 |
| Nautolan | 3 | 2 | 2 | 2 | 1 | 2 | 11 | 9 | 100 | Athletics | - | Breathe: Amphibious | FaD p.59 |
| Rodian | 2 | 3 | 2 | 2 | 1 | 2 | 10 | 10 | 100 | Survival | Expert Tracker 1 | - | EotE p.49 |
| Sullustan | 2 | 3 | 2 | 1 | 2 | 2 | 10 | 10 | 100 | Astrogation | Skilled Jockey 1 | - | AoR p.60 |
| Togruta | 1 | 2 | 2 | 3 | 2 | 2 | 10 | 10 | 100 | Perception | - | Combat: Pack Instincts | FaD p.60 |
| Trandoshan | 3 | 1 | 2 | 2 | 2 | 2 | 12 | 9 | 90 | Perception | - | Regeneration: Wound Regeneration; Claws: May use claws when brawling | EotE p.50 |
| Twi'lek | 1 | 2 | 2 | 2 | 2 | 3 | 10 | 11 | 100 | - | - | Skills: Charm / Deception; Environmental: Arid/Hot Environments | EotE p.51, FaD p.61 |
| Wookiee | 3 | 2 | 2 | 2 | 1 | 2 | 14 | 8 | 90 | Brawl | - | Rage: Rages when Wounded | EotE p.52 |
| Zabrak | 2 | 2 | 2 | 2 | 3 | 1 | 10 | 10 | 100 | Survival | - | Fear: Fearsome Countenance | FaD p.62 |

Notes on the table:
- **Gand** is one species with a creation choice (has lungs or lungless). The first pass reported the lungs option as +10 XP; the dataset stores it as an option without an XP field. Verify the XP effect in the book (EotE p.47).
- **Human**: the "extra specialization" claim in one community guide is wrong. Humans get one rank in each of two different non-career skills [D].
- **Shared species** (Bothan, Droid, Human, Twi'lek) use one stat block across the lines that print them [D].
- The dataset lists 119 species in total (core and supplements).

## 2. Per-species special abilities

Summarized in our own words. Free ranks are creation-only bonuses; each is capped at rank 2 during creation (see Section 3).

### Edge of the Empire core
- **Bothan**: Free rank in Streetwise. Free Convincing Demeanor talent.
- **Droid**: Does not need to eat, sleep or breathe, and is unaffected by toxins and poisons. Inorganic: bacta, stimpacks and Medicine checks do not help; repairs use Mechanics. Mechanical Being: can never become Force-sensitive or gain a Force rating, and cannot be affected by mind-altering Force powers. Starts with Enduring 1. Skill training replaces the normal free ranks: after choosing a career, one rank in **six** of its eight career skills; after choosing a specialization, one rank in **three** of its four bonus skills [D]. The "+2 career / +1 specialization" wording from one PDF describes the *extra* ranks compared with the normal 4 + 2, so the two sources agree. The dataset also offers cybernetics and model options; the implant cap is unverified.
- **Gand**: Free rank in Discipline. Ammonia breather. Choice at creation: Lungs (+10 XP, carries an ammonia respirator, oxygen is dangerous to it) or Lungless (immune to suffocation, base 100 XP).
- **Human**: Starts with one rank each in two different non-career skills of the player's choice.
- **Rodian**: Free rank in Survival. Expert Tracker talent.
- **Trandoshan**: Free rank in Perception. Regeneration: when recovering wounds from natural rest or a bacta tank, recovers one extra wound (not from first aid or stimpacks, per the guide). Claws: +1 damage on Brawl, Critical Rating 3.
- **Twi'lek**: Free rank in either Charm or Deception (player choice). Ignores one setback from arid or hot environments.
- **Wookiee**: Free rank in Brawl. Wookiee Rage: +1 damage with Brawl and Melee after the Wookiee has taken any wound; +2 when Critically Injured.

### Age of Rebellion core
- **Duros**: Free rank in Piloting (Space). Intuitive Navigation: adds an advantage to Astrogation checks [D]. Printed in the AoR core book (p.55); *Enter the Unknown* reprints Duros for EotE.
- **Gran** (AoR core p.56): Free rank in Charm or Negotiation (player choice). Enhanced Vision: removes up to two setback dice from environmental conditions or concealment on ranged combat and Perception checks.
- **Ithorian**: Free rank in Survival. Ithorian Bellow: a natural throat-attack weapon (Resilience-based; PDF gives damage 6, critical 4, short range, Blast 3, Concussive 1, Slow-Firing 2, Stun damage). Costs 3 strain per use. Weapon stats from PDF only (UNVERIFIED against the book).
- **Mon Calamari**: Free rank in Knowledge (Education). Amphibious: breathes underwater, no movement penalty in water.
- **Sullustan**: Free rank in Astrogation. Free Skilled Jockey talent.

### Force and Destiny core
- **Cerean**: Free rank in Vigilance. Binary Processing: all Knowledge skills count as career skills for the character.
- **Kel Dor**: Free rank in Knowledge (Education). Dark Vision: removes up to two setback dice from darkness. Needs a breath mask outside native atmosphere (anti-toxin mask; oxygen is dangerous; vacuum survivable for about 5 minutes per PDF).
- **Mirialan**: Free ranks in Discipline and Cool.
- **Nautolan**: Free rank in Athletics. Amphibious (same as Mon Calamari).
- **Togruta**: Free rank in Perception. Pack Instincts: when performing an assist maneuver, grants 2 boost dice instead of 1.
- **Zabrak**: Free rank in Survival. Fearsome Countenance: advantage on Coercion checks.
- **Human (FaD)** and **Twi'lek (FaD)**: same stat block and abilities as EotE [D].

## 3. Implementation notes

### Data shape for a species
Suggested shape (JSON-like, one entry per species, variants as sub-entries):

- `id`, `name`, `books: [{ line: "EotE"|"AoR"|"FaD", core: bool, page?: string }]`
- `characteristics`: `{ brawn, agility, intellect, cunning, willpower, presence }`. Values are starting ratings before any creation-time XP purchases.
- `woundBase`, `strainBase` (integers; the app adds Brawn and Willpower at calculation time).
- `startingXp` (integer, base).
- `grants`: list of creation-time grants, each typed as one of:
  - `skillRank`: `{ skill, ranks: 1 }` (fixed rank, e.g. Survival)
  - `skillRankChoice`: `{ options: [skills], ranks: 1 }` (e.g. Charm or Deceit)
  - `skillRankNonCareer`: `{ count: 2, distinct: true, careerExcluded: true }` (Human)
  - `talent`: `{ talent }` or `talentChoice`
  - `trait`: freeform ability with a key (Regeneration, Claws, Dark Vision, etc.) and optional mechanical modifier
- `variants`: optional choice list that alters XP or grants (Gand Lungs/Lungless).
- `flags`: `{ forceSensitiveAllowed: bool, inorganic: bool, mechanicalBeing: bool }`. Droid sets `forceSensitiveAllowed: false`, `inorganic: true`, `mechanicalBeing: true`.

### How to model the special abilities
- **Free ranks are not a skill purchase.** They are a creation-time bucket. Apply them after the character chooses a species and before career ranks are applied. They are still rank increments on the skill and count toward the cap of 2 during creation (see below).
- **Choices are explicit.** Store the player's choice (e.g. Twi'lek Charm vs Deceit; Gran Charm vs Negotiation; Human's two non-career skills) so a rebuild reproduces it. Do not infer choices from final ranks.
- **Human's two non-career ranks** must reference two distinct skills, neither of which is one of the character's career skills. Validate at selection time.
- **Trait abilities** (Regeneration, Dark Vision, Enhanced Vision, Claws, Wookiee Rage, Pack Instincts, etc.) are not stat changes. They are rules text the sheet should display and, where mechanical, the roll UI should apply (e.g. setback removal, boost dice). Keep them as tagged data, not hard-coded per species.
- **Granted talents** (Bothan Convincing Demeanor, Rodian Expert Tracker, Sullustan Skilled Jockey) should be added to the character's talent list with a `source: "species"` tag so they can be distinguished from purchased talents and are not counted against a purchased-talent budget.
- **Gand XP variant** changes the starting XP pool, not the characteristics. Store the choice and derive the XP.

### Validation rules
- Each characteristic is a species rating plus any creation-time XP increases, and no single characteristic may exceed 5 during creation (PDF).
- Wound threshold = species wound base + Brawn; strain threshold = species strain base + Willpower, taken at the end of creation. Whether later increases (Dedication) raise them is disputed; see `README.md`. Talents add more (see `06-talents.md`).
- During creation, a skill may not exceed rank 2, and this includes free ranks granted by species (PDF, confirmed). The rank cap applies to the total of species, career and specialization grants on the same skill.
- Free ranks from species that point to a skill the character also gets from career or specialization must still stay at or below 2 in total during creation. A species rank and a career or specialization free rank on the same skill stack, up to the cap of 2 [K].
- Droid: no Force sensitivity or Force rating, so block Force-related creation options for droids.
- Species base XP feeds the creation XP pool. Obligation and other XP sources are handled by other agents.

## 4. Game-line differences

- **Bothan**: same block in EotE (p.43) and AoR (p.51) [D].
- **Droid**: same block in EotE (p.45) and AoR (p.53) [D].
- **Human**: same block in all three core books [D].
- **Twi'lek**: same block in EotE (p.51) and FaD (p.61) [D].
- **Gand**: EotE only. No other line lists it as a core species in the sources reached.
- **Duros, Gran**: AoR core [D]; also reprinted in EotE supplements.
- **Ithorian, Mon Calamari, Sullustan**: AoR core. Ithorian also appears in FaD supplement Savage Spirits per a site index.
- **Cerean, Kel Dor, Mirialan, Nautolan, Togruta, Zabrak**: FaD core only.

Practical rule for the app: key species by `id` and store the `books` list. Start with one stat block per species, and add a line-specific override only when a source confirms a difference.

## 5. Open questions / unverified

Resolved by the dataset cross-check: Human ability (two non-career ranks), Droid skill grant (6 career + 3 specialization ranks, plus Enduring 1), Gand Int 2 / Pr 1, Duros (AoR core, Intuitive Navigation), Gran (AoR core), Ithorian 9 / 12, Mon Calamari and Sullustan 10 / 10, shared-species stat blocks.

Still open:
1. **Book check.** The dataset is a community transcription; spot-check a few rows against the printed books.
2. **Gand lungs option**: whether it changes starting XP.
3. **Free species rank on a career skill**: can the player still pick that skill for a career free rank (reaching rank 2)? The creation cap allows it; the book wording was not read.
4. **Ithorian Bellow** weapon profile and **Trandoshan Regeneration** wording: copy from the book when implementing.
5. **Droid cybernetics cap** (one guide says 6 implants replacing the Brawn-based limit).
6. **Recompute thresholds when Brawn/Willpower rise after creation?** This file originally said yes; `02-characteristics-and-derived-stats.md` says no. See the decision in `README.md`.

## 6. Supplement and splatbook species (names only, for data-set sizing)

Grouped by the book code used in the fan spreadsheet. Codes are not all official abbreviations, so confirm the book before citing one. Several names recur across books (e.g. Nikto, Aqualish variants) and should be deduplicated by `id`. Not exhaustive: this is the set the sources reached.

- **Edge of the Empire supplements**: Chiss, Duros (Enter the Unknown), Toydarian (Enter the Unknown); Falleen, Gotal, Quarren (Fly Casual); Gank, Hutt, Sakiyan, Nikto (Red, Green, Mountain, Pale, Southern) (Lords of Nal Hutta); Clawdite, Devaronian, Kalleran (No Disintegrations); Drall, Selonian, Human (Corellian) (Sons of Fortune); Aqualish (Aquali, Ualaq, Quara), Klatooinian, Weequay (Dangerous Covenants); Arcona, Chevin, Gran (Far Horizons); Anomid (Living on the Edge storyline); Besalisk, Dug, Mustafarian (Northern, Southern) (Special Modifications); Barabel, Cathar, Dashade, Defel, Ewok, Farghul, Gamorrean, Givin, Herglic, Jawa, Nagai, Noghri, Ortolan, Ryn, Selkath, Sluissi, Snivvian, Squib, Togorian, Zeltron (Unofficial Species Menagerie; not an official book).
- **Age of Rebellion supplements**: Balosars, Kubaz, Melittos (Cyphers and Masks); Caamsi, Gossam, Neimoidian (Desperate Allies); Chadra-Fan, Dressellian, Xexto (Stay on Target); Elom, Elomin, Kyuzo, Shistavanen (Forged in Battle); Kaminoans, Bith, Skakoans (Fully Operational); Chagrian, Ishi Tib, Lannik (Lead by Example); Polis Massan (two variants), Verpine (Strongholds of Resistance); Human (Mandalorian) (Friends Like These).
- **Force and Destiny supplements**: Pau'an, Arkanian, Cosian (Disciples of Harmony); Iktotchi, Whiphid (Keeping the Peace); Dowutins, Mikkian, Phydolon (Knights of Fate); Muun, Pantoran (Endless Vigil); Aleena, Bardottan, Gungan (Nexus of Power); Anx, Quermian (Savage Spirits); Thisspiasian, Tholothian, Vurk (Unlimited Power); Sathari (Chronicles of the Gatekeeper).
- **Multi-line or era books**: Clone, Geonosian, Umbaran (Rise of the Separatists); Dathomirian, Harch, Karkarodon (Collapse of the Republic); Drabatan, Gigorans, Iakaru, Tognath (Dawn of Rebellion).
- **Core-book species in the fan sheet** (for reference, not supplements): EotE core (Bothan, Droid, Gand, Human, Rodian, Trandoshan, Twi'lek, Wookiee); AoR core (Duros, Gran, Ithorian, Mon Calamari, Sullustan, plus shared Bothan, Droid, Human); FaD core (Cerean, Kel Dor, Mirialan, Nautolan, Togruta, Zabrak).
- **Not in the core-book sets but listed in the sources**: Allies and Adversaries (Ewok, Jawa, Lasat, Tusken Raider) per the site index; Ewok and Jawa also appear in the spreadsheet under Unofficial Species Menagerie.

Size of the data set: the fan spreadsheet alone has well over 150 species rows, counting variants.

## 7. Sources

- Dataset [D]: `github.com/AvDalfsen/HoloChronicles`, `HoloChronicles.server/Assets/BaseData/Species/*.xml`.

Read directly:
- https://sites.google.com/view/starwarscc/species/species (core-book species list by line; supplement names)
- https://wiki.darkjedibrotherhood.com/view/Species (checked; no stats)
- https://docs.google.com/spreadsheets/d/16APFtq305QKUHkJBSUOItBMX-bgEmlgp/export?format=csv (fan species spreadsheet with page references; main stat source)
- https://docs.google.com/document/d/1ntdoSK9CNV7lxRRM8HcvYSMXX1KCst9d7760Q1ZhWf0/export?format=pdf (Edge of the Empire character creation guide, community; redirected to googleusercontent export)
- https://db4sgowjqfwig.cloudfront.net/campaigns/207416/assets/912735/Star_Wars_RPG_-_Character_Creation.pdf (character creation reference covering all three cores; main cross-check and creation-rule source)

Attempted, not usable:
- https://star-wars-rpg-ffg.fandom.com/wiki/Species, /wiki/Bothan, /wiki/Human, /wiki/Droid (HTTP 402)
- Search results only (not read as pages): ffg-forum-archive.entropicdreams.com threads on species and healing; used only as a weak tie-breaker, and flagged where used.
