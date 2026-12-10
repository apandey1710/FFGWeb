# 07 - Equipment on the Character Sheet

Scope (tags: [D] dataset, [W] web, [K] maintainer knowledge; see `README.md`): how weapons, armor, gear, attachments, credits and consumables appear on a FFG Star Wars narrative-dice character sheet (Edge of the Empire, Age of Rebellion, Force and Destiny). This file covers stat-block fields, the quality list, example tables, armor, encumbrance of items (formula is owned by the characteristics file, referenced here), attachments, damage states, credits, and consumables, plus data-model notes for the app. The first research pass could reach few sources (HTTP 402/403/404). The integration pass replaced the weapon, armor and attachment tables with dataset data and rewrote the quality list.

## 1. Weapon stat block

| Field | Meaning | Notes |
|---|---|---|
| Name | Display name | Unique within the catalog. |
| Skill | Skill used to attack | Ranged (Light), Ranged (Heavy), Gunnery, Melee, Brawl, Lightsaber, Athletics/Brawl variants. Exact skill for each weapon is UNVERIFIED in this pass except where noted. |
| Damage | Base damage | Written as a number. Melee and brawl weapons add the wielder's Brawn (see Implementation notes). |
| Critical | Critical rating | Lower is better. Critical rating is a number from 1 to 5 in practice. |
| Range | Range band | Engaged, Short, Medium, Long, Extreme. |
| Encumbrance | Carry weight | Counts toward the carrier's encumbrance total when carried. Worn armor is reduced by 3 (Section 4). |
| Hard points | Modification capacity | Spent on attachments (Section 6). |
| Price | Credit cost | Restricted items are marked (R). |
| Rarity | Availability roll target | Higher is rarer (0–10). Location modifiers: see section 8. |
| Qualities | Special effects | Listed with rating if any (Section 2). |

Melee and Brawl damage: most such weapons list damage as "+N", meaning the wielder's Brawn + N [D: the dataset stores these as `DamageAdd`]. Show the computed total (for example, a vibroknife "+1" with Brawn 3 deals 4) and the listed value. Lightsabers and a few others list a flat number that does not add Brawn [D].

## 2. Weapon and item qualities

The first pass had single-source definitions and three outright errors (Inaccurate and Disorient add **setback**, not difficulty; grenades use Ranged (Light), not Gunnery). This table was rewritten from maintainer knowledge [K] and checked for names and ratings against the weapon data in section 3 [D]. Active qualities trigger by spending advantage on a successful attack (Triumph also works); the cost column is the default.

| Quality | Passive / Active | Rated | Cost | Effect (our wording) |
|---|---|---|---|---|
| Accurate | Passive | yes | - | Add 1 Boost per rating to attack checks |
| Auto-fire | Active | no | 2 per extra hit | Using it adds 1 difficulty to the attack; each 2 advantage adds a hit on the target or another target in range |
| Blast | Active | yes | 2 | Everyone engaged with the target takes damage equal to the rating (+1 per success); on a miss a Triumph can still trigger it |
| Breach | Passive | yes | - | Ignores 1 point of vehicle armor (10 soak) per rating |
| Burn | Active | yes | 2 | Target keeps taking the weapon's base damage for rating rounds |
| Concussive | Active | yes | 2 | Target is staggered for rating rounds |
| Cortosis | Passive | no | - | Weapon cannot be sundered; on armor, soak ignores Pierce and Breach |
| Cumbersome | Passive | yes | - | Needs Brawn ≥ rating; +1 difficulty per point short |
| Defensive | Passive | yes | - | +rating melee defense while wielded |
| Deflection | Passive | yes | - | +rating ranged defense while wielded |
| Disorient | Active | yes | 2 | Target is disoriented (Setback on all checks) for rating rounds |
| Ensnare | Active | yes | 2 | Target is immobilized for rating rounds; Hard Athletics check to break free |
| Guided | Active | yes | 3 | On a miss, the projectile can attack again next round |
| Inaccurate | Passive | yes | - | Add 1 Setback per rating to attack checks |
| Inferior | Passive | no | - | Adds a threat to checks; base damage −1 |
| Ion | Passive | no | - | Damage against droids and vehicles is dealt as strain / system strain |
| Knockdown | Active | no | 2 (+1 per silhouette above 1) | Target is knocked prone |
| Limited Ammo | Passive | yes | - | Rating attacks, then a maneuver to reload; grenades are used up |
| Linked | Active | yes | 2 per extra hit | Up to rating extra hits on the same target |
| Pierce | Passive | yes | - | Ignores 1 soak per rating |
| Prepare | Passive | yes | - | Rating preparation maneuvers before attacking |
| Slow-Firing | Passive | yes | - | Must wait rating rounds between attacks |
| Stun | Active | yes | 2 | Target suffers strain equal to the rating |
| Stun Damage | Passive | no | - | Deals damage as strain (soak still applies) |
| Stun Setting | Passive | no | - | May switch to stun: Stun Damage, range Short |
| Sunder | Active | no | 1 | Damage one item the target openly holds by one step |
| Superior | Passive | no | - | Adds an advantage to checks; base damage +1 |
| Tractor | Passive | yes | - | Vehicle weapons only |
| Unwieldy | Passive | yes | - | Needs Agility ≥ rating; +1 difficulty per point short (introduced in FaD) |
| Vicious | Passive | yes | - | Add 10 per rating to Critical Injury rolls |

Model qualities as `{ key, rating? }` with a catalog entry holding `passive|active`, `rated`, and `cost`. The roller offers active qualities as advantage spends.

## 3. Core-book weapons [D]

All weapons printed in a core rulebook, generated from the dataset. Melee and Brawl damage written "+N" means Brawn + N. "(R)" marks restricted items. FaD lightsabers are assembled from a hilt plus a crystal; the rows below show the assembled defaults.

| Weapon | Skill | Dmg | Crit | Range | Enc | HP | Price | Rarity | Qualities | Core books |
|---|---|---|---|---|---|---|---|---|---|---|
| Brass Knuckles | Brawl | +1 | 4 | Engaged | 1 | 0 | 25 | 0 | Disorient 3, Pierce 1 | EotE, AoR, FaD |
| Refined Cortosis Gauntlets | Brawl | +1 | 4 | Engaged | 3 | 2 | 1000 | 7 | Cortosis | FaD |
| Shock Gloves | Brawl | +0 | 5 | Engaged | 0 | 1 | 300 | 2 | Stun 3 | EotE, AoR, FaD |
| Heavy Repeating Blaster | Gunnery | 15 | 2 | Long | 9 | 4 | (R) 6000 | 8 | Auto-Fire, Cumbersome 5, Pierce 2, Vicious 1 | EotE, AoR |
| Missile Tube | Gunnery | 20 | 2 | Extreme | 7 | 4 | (R) 7500 | 8 | Breach 1, Blast 10, Cumbersome 3, Guided 3, Limited Ammo 6, Prepare 1 | EotE, AoR, FaD |
| Ancient Sword | Lightsaber | +2 | 3 | Engaged | 3 | 1 | 350 | 8 | Defensive 1 | FaD |
| Basic Lightsaber | Lightsaber | 6 | 2 | Engaged | 1 | 5 | (R) 9300 | 10 | Breach 1, Sunder | FaD |
| Basic Lightsaber Hilt | Lightsaber | +0 | 0 | Engaged | 1 | 5 | 300 | 5 |  | FaD |
| Double-Bladed Lightsaber | Lightsaber | 6 | 2 | Engaged | 2 | 4 | (R) 18600 | 10 | Breach 1, Linked 1, Sunder, Unwieldy 3 | FaD |
| Double-Bladed Lightsaber Hilt | Lightsaber | +0 | 0 | Engaged | 2 | 4 | 600 | 6 | Linked 1, Unwieldy 3 | FaD |
| Lightsaber | Lightsaber | 10 | 1 | Engaged | 1 | 0 | (R) 10000 | 10 | Breach 1, Sunder, Vicious 2 | EotE, AoR |
| Lightsaber Pike | Lightsaber | 6 | 2 | Engaged | 3 | 3 | (R) 9600 | 10 | Breach 1, Cumbersome 3, Defensive 1, Sunder | FaD |
| Lightsaber Pike Hilt | Lightsaber | +0 | 0 | Engaged | 3 | 3 | 600 | 7 | Cumbersome 3, Defensive 1 | FaD |
| Shoto | Lightsaber | 5 | 2 | Engaged | 1 | 3 | (R) 9300 | 10 | Accurate 1, Breach 1, Sunder | FaD |
| Shoto Hilt | Lightsaber | +0 | 0 | Engaged | 1 | 3 | 300 | 6 | Accurate 1 | FaD |
| Training Lightsaber | Lightsaber | 6 | 0 | Engaged | 1 | 5 | 400 | 6 | Stun Damage 1 | FaD |
| Anti-Personnel Mine | Mechanics | 12 | 3 | Engaged | 3 | 0 | (R) 850 | 6 | Blast 4, Limited Ammo 1, Vicious 4 | AoR |
| Anti-Vehicle Mine | Mechanics | 25 | 2 | Engaged | 4 | 0 | (R) 1400 | 6 | Breach 4, Blast 2, Limited Ammo 1 | AoR |
| Combat Knife | Melee | +1 | 3 | Engaged | 1 | 0 | 25 | 1 |  | EotE, AoR, FaD |
| Cortosis Shield | Melee | +0 | 6 | Engaged | 4 | 0 | 900 | 7 | Cortosis, Cumbersome 3, Defensive 2, Deflection 2 | FaD |
| Cortosis Sword | Melee | +2 | 3 | Engaged | 3 | 2 | 1350 | 7 | Cortosis, Defensive 1 | FaD |
| Electrostaff | Melee | +4 | 3 | Engaged | 4 | 3 | 4500 | 6 | Cortosis, Cumbersome 3, Linked 1, Stun Setting, Unwieldy 3 | FaD |
| Force Pike | Melee | +3 | 2 | Engaged | 3 | 3 | 500 | 4 | Pierce 2, Stun Setting | EotE, AoR, FaD |
| Fusion Cutter | Melee | 5 | 3 | Engaged | 2 | 0 | 175 | 2 | Breach 1, Burn 3, Sunder 0, Vicious 3 | AoR |
| Gaffi Stick | Melee | +2 | 3 | Engaged | 3 | 0 | 100 | 2 | Defensive 1, Disorient 3 | EotE |
| Refined Cortosis Staff | Melee | +3 | 5 | Engaged | 4 | 2 | 2500 | 7 | Cortosis | FaD |
| Truncheon | Melee | +2 | 5 | Engaged | 2 | 0 | 15 | 1 | Disorient 2 | EotE, AoR, FaD |
| Vibro-ax | Melee | +3 | 2 | Engaged | 4 | 3 | 750 | 5 | Pierce 2, Sunder, Vicious 3 | EotE, AoR, FaD |
| Vibroknife | Melee | +1 | 2 | Engaged | 1 | 2 | 250 | 3 | Pierce 2, Vicious 1 | EotE, AoR, FaD |
| Vibrosword | Melee | +2 | 2 | Engaged | 3 | 3 | 750 | 5 | Defensive 1, Pierce 2, Vicious 1 | EotE, AoR, FaD |
| Blaster Carbine | Ranged (Heavy) | 9 | 3 | Medium | 3 | 4 | 850 | 5 | Stun Setting | EotE, AoR, FaD |
| Blaster Rifle | Ranged (Heavy) | 9 | 3 | Long | 4 | 4 | 900 | 5 | Stun Setting | EotE, AoR, FaD |
| Bowcaster | Ranged (Heavy) | 10 | 3 | Medium | 5 | 2 | 1250 | 7 | Cumbersome 3, Knockdown | EotE |
| Disruptor Rifle | Ranged (Heavy) | 10 | 2 | Long | 5 | 4 | (R) 5000 | 6 | Cumbersome 2, Vicious 5 | EotE, AoR |
| Flame Projector | Ranged (Heavy) | 8 | 2 | Short | 6 | 2 | 1000 | 6 | Burn 3, Blast 8 | EotE, AoR |
| Heavy Blaster Rifle | Ranged (Heavy) | 10 | 3 | Long | 6 | 4 | 1500 | 6 | Auto-Fire, Cumbersome 3 | EotE, AoR |
| Light Repeating Blaster | Ranged (Heavy) | 11 | 3 | Long | 7 | 4 | (R) 2250 | 7 | Auto-Fire, Cumbersome 4, Pierce 1 | EotE, AoR |
| Slugthrower Rifle | Ranged (Heavy) | 7 | 5 | Medium | 5 | 1 | 250 | 3 | Cumbersome 2 | EotE, AoR, FaD |
| Armor Piercing Grenade | Ranged (Light) | 13 | 3 | Short | 1 | 0 | 100 | 6 | Blast 4, Limited Ammo 1, Pierce 3 | AoR |
| Blaster Pistol | Ranged (Light) | 6 | 3 | Medium | 1 | 3 | 400 | 4 | Stun Setting | EotE, AoR, FaD |
| Bola/Net | Ranged (Light) | 2 | 0 | Short | 1 | 2 | 20 | 2 | Knockdown, Limited Ammo 1, Ensnare 3 | EotE |
| Disruptor Pistol | Ranged (Light) | 10 | 2 | Short | 2 | 2 | (R) 3000 | 6 | Vicious 4 | EotE, AoR |
| Frag Grenade | Ranged (Light) | 8 | 4 | Short | 1 | 0 | 50 | 5 | Blast 6, Limited Ammo 1 | EotE, AoR, FaD |
| Heavy Blaster Pistol | Ranged (Light) | 7 | 3 | Medium | 2 | 3 | 700 | 6 | Stun Setting | EotE, AoR, FaD |
| Holdout Blaster | Ranged (Light) | 5 | 4 | Short | 1 | 1 | 200 | 4 | Stun Setting | EotE, AoR, FaD |
| Ion Blaster | Ranged (Light) | 10 | 5 | Short | 3 | 3 | 250 | 3 | Disorient 5, Ion | EotE, AoR |
| Light Blaster Pistol | Ranged (Light) | 5 | 4 | Medium | 1 | 2 | 300 | 4 | Stun Setting | EotE, AoR, FaD |
| Slugthrower Pistol | Ranged (Light) | 4 | 5 | Short | 1 | 0 | 100 | 3 |  | EotE, AoR, FaD |
| Stun Grenade | Ranged (Light) | 8 | 0 | Short | 1 | 0 | 75 | 4 | Blast 8, Disorient 3, Limited Ammo 1, Stun Damage | EotE, AoR, FaD |
| Thermal Detonator | Ranged (Light) | 20 | 2 | Short | 1 | 0 | (R) 2000 | 8 | Breach 1, Blast 15, Limited Ammo 1, Vicious 4 | EotE, AoR, FaD |

## 4. Core-book armor [D]

| Armor | Defense | Soak | Enc | HP | Price | Rarity | Core books |
|---|---|---|---|---|---|---|---|
| Adverse Environment Gear | 0 | 1 | 2 | 1 | 500 | 1 | EotE, AoR, FaD |
| Armored Clothing | 1 | 1 | 3 | 1 | 1000 | 6 | EotE, AoR, FaD |
| Armored Robes | 1 | 2 | 5 | 2 | (R) 4500 | 8 | FaD |
| Concealing Robes | 0 | 1 | 1 | 0 | 150 | 2 | FaD |
| Heavy Battle Armor | 1 | 2 | 6 | 4 | (R) 5000 | 7 | EotE, AoR |
| Heavy Clothing | 0 | 1 | 1 | 0 | 50 | 0 | EotE, AoR, FaD |
| Laminate | 0 | 2 | 4 | 3 | 2500 | 5 | EotE, AoR |
| Padded Armor | 0 | 2 | 2 | 0 | 500 | 1 | EotE, AoR, FaD |
| Personal Deflector Shield | 2 | 0 | 3 | 0 | 10000 | 8 | EotE, AoR |

Worn armor counts its encumbrance −3 (minimum 0) [W][K]. Defense from several sources: take the best "provides" source and add the "+" sources, capped at 4 (FaD errata; see `06-talents.md`). Soak from armor adds to Brawn.

## 5. Encumbrance of items

The characteristics file owns the threshold formula. Current working assumption from forum sources: encumbrance threshold = 5 + Brawn. Verify before implementing.

Rules as read in forum sources:
- Carried items count at their listed encumbrance.
- Worn armor counts at listed encumbrance minus 3. Forum readings differ on the floor: one reading clamps at 0, another says worn armor with value 0 to 3 becomes 0. Implement the clamp at 0 and mark UNVERIFIED.
- The claim that backpacks or load-bearing gear raise the threshold is NOT supported by any source read in this pass. Threshold comes from Brawn. Carrying gear only raises current encumbrance. Recommended stance: do not model a "backpack bonus" unless the core book says so.
- Worn versus carried vs stored: model three states per item: `worn`, `carried`, `stored` (stored items do not count toward encumbrance, and stored/ship/vehicle items are outside the sheet).

Penalty if over threshold: one Setback per point over on Brawn and Agility checks. If the excess is at least the character's Brawn, the character also loses the free maneuver each turn [K]. The first pass found the rule only in disputed forum posts.

## 6. Attachments and modifications

- Weapons and armor have hard points (HP). An attachment uses one or more HP; the sum may not exceed the item's HP [D][K].
- An attachment's **base modifiers** apply once installed. Each attachment also lists **modification options**; every option needs a separate Mechanics check, and failed attempts can damage the item [K]. Exact difficulties and costs: check the book before implementing.
- Core-book examples [D]:

| Attachment | Applies to | HP | Price | Rarity |
|---|---|---|---|---|
| Bipod Mount | Weapon | 1 | 100 | 1 |
| Telescopic Optical Sight | Weapon | 1 | 250 | 1 |
| Serrated Edge | Weapon | 1 | 50 | 1 |
| Mono-Molecular Edge | Weapon | 1 | 1000 | 5 |
| Weighted Head | Weapon | 2 | 250 | 3 |
| Tripod Mount | Weapon | 2 | 250 | 3 |
| Superior Weapon Customization | Weapon | 1 | 5000 | 6 |
| Superior Armor Customization | Armor | 1 | 5000 | 6 |
| Thermal Shielding System | Armor | 1 | 1000 | 3 |
| Heating System | Armor | 1 | 1000 | 3 |

The dataset lists 64 core-book attachments (weapon, armor and vehicle).

## 7. Item condition and repair [K]

| State | Effect | Repair (Mechanics) | Repair cost |
|---|---|---|---|
| Undamaged | - | - | - |
| Minor | Add 1 Setback to checks using the item | Easy | 25% of base price |
| Moderate | Add 1 difficulty to checks using the item | Average | 50% |
| Major | Item cannot be used | Hard | 75% |

Sunder and some despair results move an item one step down. Store `condition` per inventory item; verify the numbers before shipping.

## 8. Starting credits and leftover credits

- Base starting credits: 500 for gear (2 sources: forum and search snippets).
- Obligation conversion: +5 Obligation = 1,000 extra starting credits; +10 Obligation = 2,500 extra. Two community pages agree; see `01-character-creation.md` [W].
- Leftover credits: a forum thread quotes the core book (p.98) as saying that after spending starting credits, the player rolls 1d100 and gains that many "pocket" credits, and that these cannot be spent during character creation (secondhand: OggDude citing the core book via forum). The rule text was not read directly. Mark as 1 secondhand source.
- A beta-era forum post treats the 1d100 as unspendable at creation, and a homebrew Beginner Game variant gives 300 pocket money. Neither is canon.
- Finding an item is a Negotiation or Streetwise check whose difficulty comes from rarity [K]:

| Rarity | 0–1 | 2–3 | 4–5 | 6–7 | 8–9 | 10 |
|---|---|---|---|---|---|---|
| Difficulty | Simple | Easy | Average | Hard | Daunting | Formidable |

- Location shifts the effective rarity (lower in the Core Worlds and trade hubs, higher on the frontier), and restricted (R) items need a license or the black market [K]. Exact modifiers: check the book.

## 9. Consumables

- Ammunition: tracked via Limited Ammo (rating = number of attacks before reload). Model as a counter on the weapon; a reload is a maneuver per the quality text (UNVERIFIED details).
- Grenades: a limited-use item with a count; Limited Ammo 1 and Blast (frag, stun, thermal detonator) [D].
- Stimpacks: track a count, plus uses today per character (each later stimpack the same day heals 1 less; see `02-characteristics-and-derived-stats.md`).

## Implementation notes

### Data shapes

```
Weapon {
  id, name, skill (enum), damage (int), damageAddsBrawn (bool),
  critical (int 1..5), range (enum: Engaged|Short|Medium|Long|Extreme),
  encumbrance (int >= 0), hardPoints (int >= 0),
  price (int >= 0), restricted (bool), rarity (int | null),
  qualities: [{ name (enum), rating (int | null) }],
  attachments: [{ attachmentId, installedAt }],
  ammo: { max, current } | null,
  condition: enum | null,
  source: { book, page } | null,
  verified: bool
}

Armor {
  id, name, defense (int), soak (int), encumbrance (int >= 0),
  hardPoints (int), price, restricted, rarity, qualities[], source, verified
}

Gear {
  id, name, encumbrance, price, restricted, rarity, quantity, source, verified
}

Attachment {
  id, name, hardPointCost, encumbrancePenalty (int, may be negative),
  appliesTo (enum: weapon|armor|any), effects[], installDifficulty, source, verified
}

InventoryItem {
  itemRef (catalog id), kind (weapon|armor|gear),
  location (enum: worn|carried|stored),
  attachments: attachmentId[]
}
```

### Computed values
- Melee or Brawl damage shown = Brawn + DamageAdd for "+N" weapons; flat damage otherwise [D].
- Worn armor encumbrance = max(0, listed - 3) (UNVERIFIED floor).
- Total encumbrance = sum(carried weapons + carried gear + worn armor effective value) (counts also stored items?: no, UNVERIFIED).
- Threshold = 5 + Brawn (single forum source; verify).
- Defense = best "provides" source (armor, cover) + all "+N" sources, capped at 4 (FaD errata).
- Soak from worn armor = sum of distinct armor types (forum reading).

### Validation rules
- Attachments cannot exceed the item's hard points. Sum of attachment HP cost <= hardPoints.
- Only one armor of each type can be worn; reject duplicates.
- Limited Ammo: `ammo.current` cannot be negative or exceed `ammo.max`.
- Price, encumbrance, hard points are integers >= 0.
- Rating-bearing qualities require a rating; no-rating qualities must not have one.
- R (restricted) items should carry a flag and need a license or black-market path to purchase (UNVERIFIED rule).

## Game-line differences

- Weapons, armor and qualities are shared: most core items are printed in two or three core books with the same stats [D].
- FaD adds lightsaber hilts and crystals (a lightsaber is a hilt plus a crystal attachment), cortosis gear, robes, and the Unwieldy quality [D][K].
- EotE's 1d100 leftover-credits rule is the only creation-gear difference found; see section 8.

## Open questions / unverified

1. Attachment modification rules: check difficulty, time, cost and failure results.
2. Item condition numbers (section 7) and rarity location modifiers (section 8) are [K]; verify before shipping.
3. Quality definitions (section 2) are [K]; spot-check Blast, Guided, Inferior and Superior especially.
4. Encumbrance: worn-armor floor at 0, and the free-maneuver rule (section 5).
5. Starting credits: 500 base plus the 1d100 leftover rule (EotE p.98 per a secondhand citation); confirm for AoR and FaD.

## Sources

Dataset [D]: `github.com/AvDalfsen/HoloChronicles`, `HoloChronicles.server/Assets/BaseData/Weapons.xml`, `Armor.xml`, `ItemAttachments.xml`.


Successfully read (fetched content used):
- https://ffg-forum-archive.entropicdreams.com/topic/88939-armor-encumbrance-question
- https://ffg-forum-archive.entropicdreams.com/topic/100158-boba-fett-armor/page/2
- https://ffg-forum-archive.entropicdreams.com/topic/144947-character-creation-500-credits-d100
- https://ffg-forum-archive.entropicdreams.com/topic/308965-heavy-blaster-pistol
- https://ffg-forum-archive.entropicdreams.com/topic/256642-proper-weapon-names
- https://deltaburn.netlify.app/players-guide/equipment/qualities

Search results used (snippets only, not fetched):
- https://www.worldanvil.com/w/star-wars-steephendrew/a/weapon-qualities-article
- https://www.worldanvil.com/w/star-wars-rpg-mattlockie/a/weapons-article (fetch returned 403; snippet from search only)
- https://star-wars-rpg-ffg.fandom.com/wiki/Category:Armor (fetch returned 402)
- https://star-wars-rpg-ffg.fandom.com/wiki/Category:Ranged_Weapon (fetch returned 402)
- https://ffg-forum-archive.entropicdreams.com/topic/133039-encumbrance
- https://ffg-forum-archive.entropicdreams.com/topic/97940-can-anybody-help-me-understand-personal-encumbrance-threshold

Attempted and failed (no content used): star-wars-rpg-ffg.fandom.com Blaster_Pistol (402); sparkofrebellion.fandom.com Hero_Character_Creation (402); scribd Rules-Reference-Sheets (no rules content); docs.google.com EotE CharGen PDF (binary, unreadable); d20radio.com ?p=900 (404) and ?p=227 (no table); sw-eote-srd.vercel.app pages (404); rpglibrary.org weapons_and_armor.pdf (403).
