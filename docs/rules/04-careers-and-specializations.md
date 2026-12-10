# 04 - Careers, Specializations and Talent Trees

Scope: the career and specialization data a character sheet needs (career skills, free ranks, starting Force rating, specialization bonus skills), the universal specializations, the talent-tree grid and its purchase rules, and the cost of extra specializations. Talent *effects* are in `06-talents.md`; XP formulas are also summarized in `01-character-creation.md`.

Confidence tags (see `README.md`): **[D]** = checked against the OggDude-format community dataset, which records a book and page for every entry; **[W]** = web sources read by the research agents; **[K]** = maintainer knowledge, not cross-checked. Nothing here was checked against a physical rulebook.

> History: the first research pass could not reach any source for career skill lists (the community wiki returned HTTP 402), so this file was rebuilt from the dataset. The first pass correctly reported that Force and Destiny careers have **6** career skills; the dataset confirms it.

## 1. Rules summary

| Rule | EotE / AoR | FaD | Tag |
|---|---|---|---|
| Career skills per career | 8 | 6 | [D] |
| Free ranks from career (one rank each, player picks which career skills) | 4 | 3 | [D] |
| Starting Force rating from career | 0 | 1 | [D] |
| Bonus career skills per specialization | 4 | 4 | [D] |
| Free ranks from the *starting* specialization (one rank each, picked from its 4 bonus skills) | 2 | 2 | [D] (stated in the dataset's paraphrase of each core specialization) |
| Free ranks from later specializations | none | none | [W][K] |
| Creation cap on any skill rank, free ranks included | 2 | 2 | [W] |

- A skill may receive one free rank from the career and one from the starting specialization; the total still cannot exceed rank 2 at creation [W][K].
- Every bonus skill of every specialization the character owns counts as a career skill for XP cost [W][K].
- Droids replace the free-rank rules: six of the career's eight skills and three of the specialization's four bonus skills get a free rank [D; see `05-species.md`].

## 2. Careers and core-book specializations

Bold specializations are printed in a core rulebook; their four bonus career skills follow the colon. Italic entries are supplement specializations attached to the same career, listed so the data set's size is visible. All rows are [D].

### EotE

| Career | Career skills | Free ranks | Force rating | Specializations (bonus career skills) |
|---|---|---|---|---|
| Bounty Hunter | Athletics, Brawl, Perception, Piloting (Planetary), Piloting (Space), Ranged (Heavy), Streetwise, Vigilance | 4 | 0 | **Assassin**: Melee, Ranged (Heavy), Skulduggery, Stealth<br>**Gadgeteer**: Brawl, Coercion, Mechanics, Ranged (Light)<br>Martial Artist *(No Disintegrations)*<br>Operator *(No Disintegrations)*<br>Skip Tracer *(No Disintegrations)*<br>**Survivalist**: Knowledge (Xenology), Perception, Resilience, Survival |
| Colonist | Charm, Knowledge (Core Worlds), Deception, Knowledge (Education), Leadership, Knowledge (Lore), Negotiation, Streetwise | 4 | 0 | **Doctor**: Cool, Knowledge (Education), Medicine, Resilience<br>Entrepreneur *(Far Horizons)*<br>Marshal *(Far Horizons)*<br>Performer *(Far Horizons)*<br>**Politico**: Charm, Coercion, Deception, Knowledge (Core Worlds)<br>**Scholar**: Knowledge (Outer Rim), Knowledge (Underworld), Knowledge (Xenology), Perception |
| Explorer | Astrogation, Cool, Knowledge (Lore), Knowledge (Outer Rim), Perception, Piloting (Space), Survival, Knowledge (Xenology) | 4 | 0 | Archaeologist *(Enter the Unknown)*<br>Big-Game Hunter *(Enter the Unknown)*<br>**Driver**: Cool, Gunnery, Mechanics, Piloting (Planetary)<br>**Fringer**: Astrogation, Coordination, Negotiation, Streetwise<br>**Scout**: Athletics, Medicine, Piloting (Planetary), Survival<br>**Trader**: Deception, Knowledge (Core Worlds), Knowledge (Underworld), Negotiation |
| Hired Gun | Athletics, Brawl, Discipline, Melee, Piloting (Planetary), Ranged (Light), Resilience, Vigilance | 4 | 0 | **Bodyguard**: Gunnery, Perception, Piloting (Planetary), Ranged (Heavy)<br>Demolitionist *(Dangerous Covenants)*<br>Enforcer *(Dangerous Covenants)*<br>Heavy *(Dangerous Covenants)*<br>**Marauder**: Coercion, Melee, Resilience, Survival<br>**Mercenary Soldier**: Discipline, Gunnery, Leadership, Ranged (Heavy) |
| Smuggler | Coordination, Deception, Perception, Piloting (Space), Skulduggery, Streetwise, Knowledge (Underworld), Vigilance | 4 | 0 | Charmer *(Fly Casual)*<br>Gambler *(Fly Casual)*<br>Gunslinger *(Fly Casual)*<br>**Pilot**: Astrogation, Gunnery, Piloting (Planetary), Piloting (Space)<br>**Scoundrel**: Charm, Cool, Deception, Ranged (Light)<br>**Thief**: Computers, Skulduggery, Stealth, Vigilance |
| Technician | Astrogation, Computers, Coordination, Discipline, Mechanics, Knowledge (Outer Rim), Perception, Piloting (Planetary) | 4 | 0 | Cyber Tech *(Special Modifications)*<br>Droid Tech *(Special Modifications)*<br>**Mechanic**: Brawl, Mechanics, Piloting (Space), Skulduggery<br>Modder *(Special Modifications)*<br>**Outlaw Tech**: Knowledge (Education), Knowledge (Underworld), Mechanics, Streetwise<br>**Slicer**: Computers, Knowledge (Education), Knowledge (Underworld), Stealth |

### AoR

| Career | Career skills | Free ranks | Force rating | Specializations (bonus career skills) |
|---|---|---|---|---|
| Ace | Astrogation, Cool, Gunnery, Mechanics, Perception, Piloting (Planetary), Piloting (Space), Ranged (Light) | 4 | 0 | Beast Rider *(Stay on Target)*<br>**Driver**: Cool, Gunnery, Mechanics, Piloting (Planetary)<br>**Gunner**: Discipline, Gunnery, Resilience, Ranged (Heavy)<br>Hotshot *(Stay on Target)*<br>**Pilot**: Astrogation, Gunnery, Piloting (Planetary), Piloting (Space)<br>Rigger *(Stay on Target)* |
| Commander | Coercion, Cool, Discipline, Leadership, Perception, Ranged (Light), Vigilance, Knowledge (Warfare) | 4 | 0 | **Commodore**: Astrogation, Computers, Knowledge (Education), Knowledge (Outer Rim)<br>Figurehead *(Lead by Example)*<br>Instructor *(Lead by Example)*<br>**Squadron Leader**: Gunnery, Mechanics, Piloting (Planetary), Piloting (Space)<br>Strategist *(Lead by Example)*<br>**Tactician**: Brawl, Discipline, Leadership, Ranged (Heavy) |
| Diplomat | Charm, Knowledge (Core Worlds), Deception, Leadership, Knowledge (Lore), Negotiation, Knowledge (Outer Rim), Knowledge (Xenology) | 4 | 0 | Advocate *(Desperate Allies)*<br>**Agitator**: Coercion, Deception, Knowledge (Underworld), Streetwise<br>**Ambassador**: Charm, Discipline, Knowledge (Core Worlds), Negotiation<br>Analyst *(Desperate Allies)*<br>Propagandist *(Desperate Allies)*<br>**Quartermaster**: Computers, Negotiation, Skulduggery, Vigilance |
| Engineer | Athletics, Computers, Knowledge (Education), Mechanics, Perception, Piloting (Space), Ranged (Light), Vigilance | 4 | 0 | Droid Specialist *(Fully Operational)*<br>**Mechanic**: Brawl, Mechanics, Piloting (Space), Skulduggery<br>**Saboteur**: Coordination, Mechanics, Skulduggery, Stealth<br>Sapper *(Fully Operational)*<br>**Scientist**: Computers, Knowledge (Education), Knowledge (Lore), Medicine<br>Shipwright *(Fully Operational)* |
| Soldier | Athletics, Brawl, Medicine, Melee, Ranged (Heavy), Ranged (Light), Survival, Knowledge (Warfare) | 4 | 0 | **Commando**: Brawl, Melee, Resilience, Survival<br>Heavy *(Dangerous Covenants)*<br>**Medic**: Medicine, Resilience, Vigilance, Knowledge (Xenology)<br>**Sharpshooter**: Cool, Perception, Ranged (Heavy), Ranged (Light)<br>Trailblazer *(Forged in Battle)*<br>Vanguard *(Forged in Battle)* |
| Spy | Computers, Cool, Coordination, Deception, Perception, Skulduggery, Stealth, Knowledge (Warfare) | 4 | 0 | Courier *(Cyphers and Masks)*<br>**Infiltrator**: Deception, Melee, Skulduggery, Streetwise<br>Interrogator *(Cyphers and Masks)*<br>**Scout**: Athletics, Medicine, Piloting (Planetary), Survival<br>Sleeper Agent *(Cyphers and Masks)*<br>**Slicer**: Computers, Knowledge (Education), Knowledge (Underworld), Stealth |

### FaD

| Career | Career skills | Free ranks | Force rating | Specializations (bonus career skills) |
|---|---|---|---|---|
| Consular | Cool, Discipline, Knowledge (Education), Leadership, Knowledge (Lore), Negotiation | 3 | 1 | Arbiter *(Disciples of Harmony)*<br>Ascetic *(Disciples of Harmony)*<br>**Healer**: Discipline, Knowledge (Education), Medicine, Knowledge (Xenology)<br>**Niman Disciple**: Discipline, Leadership, Lightsaber, Negotiation<br>**Sage**: Astrogation, Charm, Cool, Knowledge (Lore)<br>Teacher *(Disciples of Harmony)* |
| Guardian | Brawl, Cool, Discipline, Melee, Resilience, Vigilance | 3 | 1 | Armorer *(Keeping the Peace)*<br>**Peacekeeper**: Discipline, Leadership, Perception, Piloting (Planetary)<br>**Protector**: Athletics, Medicine, Ranged (Light), Resilience<br>**Soresu Defender**: Discipline, Lightsaber, Knowledge (Lore), Vigilance<br>Warden *(Keeping the Peace)*<br>Warleader *(Keeping the Peace)* |
| Mystic | Charm, Coercion, Knowledge (Lore), Knowledge (Outer Rim), Perception, Vigilance | 3 | 1 | **Advisor**: Charm, Deception, Negotiation, Streetwise<br>Alchemist *(Unlimited Power)*<br>Magus *(Unlimited Power)*<br>**Makashi Duelist**: Charm, Cool, Coordination, Lightsaber<br>Prophet *(Unlimited Power)*<br>**Seer**: Discipline, Knowledge (Lore), Survival, Vigilance |
| Seeker | Piloting (Planetary), Piloting (Space), Ranged (Heavy), Survival, Vigilance, Knowledge (Xenology) | 3 | 1 | **Ataru Striker**: Athletics, Coordination, Lightsaber, Perception<br>Executioner *(Savage Spirits)*<br>Hermit *(Savage Spirits)*<br>**Hunter**: Coordination, Ranged (Heavy), Stealth, Vigilance<br>Navigator *(Savage Spirits)*<br>**Pathfinder**: Medicine, Ranged (Light), Resilience, Survival |
| Sentinel | Computers, Knowledge (Core Worlds), Deception, Perception, Skulduggery, Stealth | 3 | 1 | **Artisan**: Astrogation, Computers, Knowledge (Education), Mechanics<br>Investigator *(Endless Vigil)*<br>Racer *(Endless Vigil)*<br>Sentry *(Endless Vigil)*<br>**Shadow**: Skulduggery, Stealth, Streetwise, Knowledge (Underworld)<br>**Shien Expert**: Athletics, Lightsaber, Resilience, Skulduggery |
| Warrior | Athletics, Brawl, Cool, Melee, Perception, Survival | 3 | 1 | **Aggressor**: Coercion, Ranged (Light), Streetwise, Knowledge (Underworld)<br>Colossus *(Knights of Fate)*<br>Juyo Berserker *(Knights of Fate)*<br>**Shii-Cho Knight**: Athletics, Coordination, Lightsaber, Melee<br>**Starfighter Ace**: Astrogation, Gunnery, Mechanics, Piloting (Space)<br>Steel Hand Adept *(Knights of Fate)* |

### Universal specializations

| Specialization | Source | Bonus career skills | Force rating |
|---|---|---|---|
| Death Watch Warrior | Collapse of the Republic | Coercion, Mechanics, Piloting (Planetary), Ranged (Light) | 0 |
| Force Adherent | Dawn of Rebellion | Discipline, Knowledge (Lore), Melee, Vigilance | 0 |
| Force Sensitive Exile | Edge of the Empire Core Rulebook | (none) | 1 |
| Force-Sensitive Emergent | Age of Rebellion Core Rulebook | (none) | 1 |
| Force-Sensitive Outcast | Rise of the Separatists | (none) | 1 |
| Imperial Academy Cadet | Dawn of Rebellion | Leadership, Piloting (Space), Ranged (Light), Knowledge (Warfare) | 0 |
| Nightsister | Collapse of the Republic | Discipline, Knowledge (Lore), Stealth, Survival | 0 |
| Padawan Survivor | Dawn of Rebellion | (none) | 1 |
| Pirate | Dawn of Rebellion | Coercion, Deception, Skulduggery, Knowledge (Underworld) | 0 |
| Recruit | Age of Rebellion Core Rulebook | Athletics, Discipline, Survival, Vigilance | 0 |
| Republic Navy Officer | Rise of the Separatists | Astrogation, Discipline, Leadership, Knowledge (Warfare) | 0 |
| Republic Representative | Rise of the Separatists | Charm, Cool, Negotiation | 0 |
| Retired Clone Trooper | Dawn of Rebellion | Discipline, Ranged (Heavy), Ranged (Light), Resilience, Vigilance, Knowledge (Warfare) | 0 |
| Scavenger | Rise of the Separatists | Mechanics, Perception, Streetwise, Survival | 0 |
| Senator | Collapse of the Republic | Charm, Deception, Knowledge (Education), Negotiation | 0 |
| Separatist Commander | Collapse of the Republic | Coercion, Leadership, Vigilance, Knowledge (Warfare) | 0 |
| Ship Captain | Dawn of Rebellion | Charm, Leadership, Negotiation, Piloting (Space) | 0 |

Notes:
- **Shared specializations.** Pilot (Smuggler/Ace), Mechanic (Technician/Engineer), Scout (Explorer/Spy) and Slicer (Technician/Spy) appear under two careers with the same tree. Driver is an AoR core specialization that *Enter the Unknown* also attaches to Explorer. Key specializations by id, not by career.
- **Force-sensitive universal specializations** (Force Sensitive Exile in EotE, Force-Sensitive Emergent in AoR) give Force rating 1 and no bonus career skills. They are the only route to the Force for EotE/AoR careers [D].
- Universal specializations belong to no career, so they always cost the out-of-career price [K].

## 3. Talent trees

Structure, verified across all 129 specializations in the dataset [D]:

- Grid of **4 columns × 5 rows**; one talent per cell.
- Row costs are **5, 10, 15, 20, 25 XP** in every tree.
- Each cell records which neighbours it connects to (up / down / left / right). Connections may run sideways within a row, not only downward.
- A cell may be bought if it is in the top row, or if it connects to a cell the character already owns in the **same** tree [W][K].
- Each cell is bought once. A ranked talent can appear in several cells and in several trees; each purchased cell adds one rank [D][W].
- Rows 1–5 bought straight down one column cost 75 XP in total.

Worked example: Assassin (Bounty Hunter, EotE core p.59) [D]. Arrows show the connections each cell has.

| Row (cost) | Col 1 | Col 2 | Col 3 | Col 4 |
|---|---|---|---|---|
| 1 (5) | Grit ↓ | Lethal Blows ↓ | Stalker ↓ | Dodge ↓ |
| 2 (10) | Precise Aim ↑↓→ | Jump Up ↑↓←→ | Quick Strike ↑↓←→ | Quick Draw ↑↓← |
| 3 (15) | Targeted Blow ↑↓ | Stalker ↑↓→ | Lethal Blows ↑↓← | Anatomy Lessons ↑↓ |
| 4 (20) | Stalker ↑↓→ | Sniper Shot ↑↓← | Dodge ↑↓ | Lethal Blows ↑↓ |
| 5 (25) | Precise Aim ↑ | Deadly Accuracy ↑ | Dedication ↑ | Master of Shadows ↑ |

Row-cost patterns across all 129 specializations: [('5', '10', '15', '20', '25')]

Ranked talents recur: Stalker, Lethal Blows, Dodge and Precise Aim each appear more than once in this one tree.

## 4. Buying more specializations

| Purchase | Cost | Tag |
|---|---|---|
| In-career specialization | 10 × (number of specializations owned after the purchase) | [W] |
| Out-of-career or universal specialization | the same + 10 | [W][K] |

Example: a character with one specialization buys a second in-career one for 20 XP, or an out-of-career one for 30 XP.

## 5. Implementation notes

```ts
interface Career {
  id: string; name: string; line: 'EotE' | 'AoR' | 'FaD'; source: SourceRef;
  careerSkills: SkillId[];          // 8 (EotE/AoR) or 6 (FaD)
  freeRanks: number;                // 4 or 3
  forceRating: number;              // 0 or 1
  specializationIds: SpecId[];
}

interface Specialization {
  id: string; name: string; source: SourceRef;
  careerIds: CareerId[];            // empty for universal specializations
  universal: boolean;
  bonusCareerSkills: SkillId[];     // 4, or none for Force-sensitive universals
  forceRating?: number;             // e.g. Force Sensitive Exile = 1
  tree: TalentCell[][];             // [row 0..4][col 0..3]
}

interface TalentCell {
  talentId: TalentId;
  cost: 5 | 10 | 15 | 20 | 25;      // store it; never derive it from UI position
  links: { up: boolean; down: boolean; left: boolean; right: boolean };
}

// character state
interface OwnedSpecialization { specId: SpecId; order: number; purchased: Array<[row: number, col: number]> }
```

Purchase check:

```text
canBuy(spec, r, c):
  if (r, c) already purchased in this spec → no
  if r == 0 → yes (subject to XP)
  else → yes iff some purchased neighbour (r', c') in this spec links to (r, c)
         (a link counts in either direction: the owned cell's arrow toward this cell,
          or this cell's arrow toward the owned cell; the dataset stores both)
specCost(career, spec, ownedCount) = 10 * (ownedCount + 1) + (spec in career.specializationIds ? 0 : 10)
```

Derived data:
- `careerSkills(character) = career.careerSkills ∪ ⋃ bonusCareerSkills of owned specs ∪ talent grants (Insight, Well Rounded, …) ∪ species grants (Cerean)`.
- `talentRanks(talentId) = count of purchased cells holding talentId across all owned trees + species grants`.

Data source: the dataset holds every tree with its connections. Importing it is much cheaper than hand-entering 129 trees. Check its license and the publisher's terms before bundling it.

## 6. Open questions

1. Book check of the free-rank counts (4 + 2 for EotE/AoR; 3 + 2 for FaD). The dataset agrees, but it is a community transcription.
2. Exact wording on whether an out-of-career specialization costs +10, and whether universal specializations always count as out-of-career.
3. Whether a talent cell can be reached through a sideways link from a cell bought in the same row in the same purchase session (assumed yes; the order of purchase does not matter once both are owned).

## 7. Sources

- Dataset: `github.com/AvDalfsen/HoloChronicles`, folder `HoloChronicles.server/Assets/BaseData` (`Careers/`, `Specializations/`, `Skills.xml`, `Talents.xml`). OggDude character-generator format; each record cites book and page.
- First-pass web sources: `sites.google.com/view/starwarscc` FaD career pages; `ffg-forum-archive.entropicdreams.com` topics 96173 (compiled career list) and 100253 (career skills); `arhickox.github.io/SWTTP` Trailblazer page.
