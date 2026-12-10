# 01 - Character Creation and the XP Economy

Scope: the ordered creation steps, bonus XP/credit options taken at creation, the XP cost of every purchasable creation or advancement element (characteristics, skills, talents, specializations), creation-time caps and free ranks, post-creation advancement limits, and starting credits. It covers the Star Wars FFG narrative-dice system (Edge of the Empire, Age of Rebellion, Force and Destiny). Species XP tables, career/spec lists, talent contents, gear and Force powers are deliberately left to the other rule files.

Confidence legend: **[V]** = stated on at least two independent pages read this session; **[S]** = one source only; **[U]** = UNVERIFIED (conflicting or not confirmed; do not build on it without checking the book); **[D]** = checked against the OggDude-format dataset in the integration pass (see `README.md`).

Primary-source caveat: no official rulebook text was readable this session. The FFG news pages returned only index pages, and the rulebook PDFs were binary or blocked. Most numbers below come from two community reference sites (starwarscc Google Site pages for AoR and F&D) plus forum-archive threads. The two starwarscc pages agree with each other on every cost number.

---

## 1. Creation step order

Community step list (F&D-oriented; step numbers differ across guides):

| # | Step | What happens | Detail file |
|---|------|--------------|-------------|
| 1 | Species ("who before what") | Pick species; sets starting XP budget and innate traits | species file |
| 2 | Obligation / Duty / Morality | Take (or not) the burden that funds bonus XP or credits; sets the line's "story" stat | this file, section 3 |
| 3 | Species abilities | Apply alien-heritage / species modifiers (some grant free skill ranks) | species file |
| 4 | Career | Pick career; career skills become cheap | career file |
| 5 | First specialization | Pick first spec; free career and spec skill ranks | career file |
| 6 | Spend starting XP | Buy characteristics, skills, talents, extra specs; unspent XP carries into play | this file, section 4 |
| 7 | Derived attributes | Wounds, Strain, Defense, Soak derived from characteristics and armor | attributes file |
| 8 | Motivation | Narrative only | - |
| 9 | Credits and gear | Spend starting credits on gear | equipment file |

Note: one EotE guide lists species as step 4 and career as step 5 [S]. The order above is consistent in substance; only the numbering differs.

---

## 2. Starting XP

- Starting XP is set by species, and it is a budget the player spends in step 6 [V].
- Unspent creation XP carries into play [V].
- Per-species values are in `05-species.md`, checked against the OggDude-format dataset [D]: 90 to 110 for organic core species, 175 for droids.

---

## 3. Bonus XP and credits taken at creation

These are "burdens" traded for extra XP or credits. Each option may be taken only once per character. Taking extra burden cannot exceed the character's starting burden value [V for the Obligation cap; S for Duty].

### 3a. Obligation (Edge of the Empire; reused in F&D thread discussions)

| Extra Obligation taken | Option A | Option B |
|------------------------|----------|----------|
| +5 Obligation | +5 starting XP **or** +1,000 starting credits | - |
| +10 Obligation | +10 starting XP **or** +2,500 starting credits | - |

- Four options total (two at 5, two at 10), each usable once [V].
- A forum post claims the +5 XP and +10 XP options cannot be combined [S]. The cap (extra Obligation ≤ starting Obligation) already limits combinations; do not enforce the forum claim.
- Starting Obligation itself gives no XP [S].
- Starting Obligation value is set by party size (a table; the values in fan sources conflict, e.g. 20 for two PCs vs 25, so treat party-size values as UNVERIFIED) [U].
- Page cites EotE core book p. 40 for the table [S].

### 3b. Duty (Age of Rebellion)

Duty works in reverse: the character *lowers* starting Duty to gain bonus.

| Lower starting Duty by | Gain |
|------------------------|------|
| 5 | +5 starting XP **or** +1,000 starting credits |
| 10 | +10 starting XP **or** +2,500 starting credits |

- Each option once per character; a character cannot spend more Duty than its starting value [V on option structure, S on exact pairings].
- Starting Duty: "a value between 5 and 20" per player, set by group size; group total 30 to 50 before reductions [V]. Exact per-size table is an image on the source page and is UNVERIFIED.
- Bonus credits must be taken during creation. Bonus XP can go into characteristics because Duty is resolved before XP is invested [S].

### 3c. Morality (Force and Destiny)

Morality is a scale of 1 to 100. Start at 50 [V]. Choose one option:

| Option | Effect |
|--------|--------|
| A | +10 starting XP |
| B | +2,500 starting credits |
| C | +5 starting XP and +1,000 starting credits |
| D | Shift starting Morality by 21 (up to 71 or down to 29) |

- Morality shift value: 21 per the source page and the community list. One forum thread says 20; the page says 21, so use 21 [S].
- Thresholds (for later sheet logic, not creation): below 30 = dark side Force user; above 70 = light side paragon. Full thresholds live in the Force/Morality file.
- Conflict between Obligation and Morality bonuses at creation is UNVERIFIED. Community claim: a character takes the bonus from only one of Duty/Obligation/Morality [S, U]. The F&D book's group-option text (pp. 338-339 as cited in a thread) was not read.

### 3d. Starting credits

- Standard starting credits: **500** [V across F&D guide and a community quick-reference; the EotE/AoR primary citation is NOT verified].
- Bonus-credit options above add to this.
- Restricted-item rules: UNVERIFIED (community house-rule sheet only).

---

## 4. XP costs

All costs are cumulative per step; a rating or rank is bought one step at a time.

### 4a. Characteristics

| Transition | Cost | Note |
|------------|------|------|
| Raise to rating N | 10 x N | Formula [V] |
| 1 -> 2 | 20 | derived from formula [derived] |
| 2 -> 3 | 30 | derived |
| 3 -> 4 | 40 | stated example [V] |
| 4 -> 5 | 50 | derived |
| 5 -> 6 | 60 | derived; NOT buyable at creation |

- Going 3 -> 5 costs 90 (40 + 50) [V].
- Creation maximum: 5 [V].
- Play maximum: 6 [V].
- Characteristics can only be bought with XP during creation. After creation the only sanctioned route is the Dedication talent (exceptions mentioned for Seer and Sage in one source) [V for Dedication; U for the exceptions].

### 4b. Skills

Five ranks per skill (0 to 5) [V].

| Transition | Career skill | Non-career skill |
|------------|--------------|------------------|
| 0 -> 1 | 5 | 10 |
| 1 -> 2 | 10 | 15 |
| 0 -> 2 | 15 | 25 |
| 2 -> 3 | 15 [derived] | 20 [derived] |
| 3 -> 4 | 20 [derived] | 25 [derived] |
| 4 -> 5 | 25 [derived] | 30 [derived] |

- Formula: career = 5 x new rank; non-career = 5 x new rank + 5 [V].
- Creation cap: rank 2, "regardless of species or career bonuses" [V].
- Rank 3+ costs above are derived from the formula and are NOT in a source table; they are not checked against the book [U-derived].
- Whether post-creation skill costs match creation costs is not stated on the pages [U]. Assume the same and flag it.

### 4c. Talents

Cost depends on the row the talent occupies in its specialization tree. Each tree is 4 columns x 5 rows = 20 talents [V].

| Row | 1 | 2 | 3 | 4 | 5 |
|-----|---|---|---|---|---|
| XP | 5 | 10 | 15 | 20 | 25 |

- Straight path from row 1 to row 5 = 75 XP [S; consistent with table].
- Talent rank costs for ranked talents (rank 2, 3 ...) are not confirmed here [U].
- Talent prerequisites and ordering rules belong to the talents file.

### 4d. Specializations

| Spec purchase | Cost |
|---------------|------|
| Career spec #2 | 10 x 2 = 20 |
| Career spec #3 | 10 x 3 = 30 |
| Non-career spec #2 (with 1 spec held) | 10 x 2 + 10 = 30 |
| Non-career spec #3 (with 2 specs held) | 10 x 3 + 10 = 40 |

- Formula uses the total number of specializations the character would hold after the purchase [V].
- Career and first specialization are free; no additional free skill ranks come from a second spec, only access to its talents and possibly more career skills [S].

### 4e. Force powers

Out of scope; see Force file. Note only: Force powers cost XP in the F&D line and are gated by Force rating; exact costs not verified here [U].

---

## 5. Creation-time limits

| Rule | Value | Source |
|------|-------|--------|
| Max characteristic at creation | 5 | [V] |
| Max skill rank at creation | 2 | [V] |
| Free career-skill ranks | 1 rank in each of 4 career skills (EotE/AoR) or 3 (FaD) | [D] |
| Free specialization-skill ranks | 1 rank in each of 2 of the starting spec's bonus skills | [D] |
| Same skill in both lists | 2 ranks total (1 + 1) | [S] |
| Second spec free ranks | none | [S] |
| Characteristic purchase after creation | only via Dedication (play rule) | [V] |
| Starting Obligation/Duty bonus caps | cannot exceed starting value | [V/S] |

- Free-rank counts are confirmed by the dataset [D]. Droids instead get 6 career + 3 specialization ranks (see `05-species.md`).

---

## 6. Post-creation advancement

- XP is earned in play and spent with the same costs as section 4 [U for identical costs; see section 4b].
- Characteristics: max 6; increase only through the Dedication talent [V].
- Skills: max rank 5 [V].
- Talents: bought by row cost (5 to 25) [V].
- Specializations: bought with the formula in 4d [V].
- Earned vs spent: the pages do not define a ledger. Implementation decision (see section 8): store total earned and total spent, derive available = earned - spent.

---

## 7. Game-line differences

| Topic | EotE | AoR | FaD |
|-------|------|-----|-----|
| Burden at creation | Obligation (cap = starting value) | Duty (lower starting Duty) | Morality (start 50, one option) |
| Bonus XP amounts | +5 or +10 | +5 or +10 | +5/+10 (in a combined option) |
| Bonus credit amounts | 1,000 / 2,500 | 1,000 / 2,500 | 1,000 / 2,500 (in combined option) |
| Morality shift option | no | no | yes, 21 |
| Characteristic/skill/talent/spec costs | same formulas (community) [S, U for EotE/AoR primary] | same [V on starwarscc AoR page] | same [V on starwarscc F&D page] |
| Creation caps (char 5, skill 2) | [U for EotE] | [V] | [V] |
| Starting credits | 500 [U] | 500 [U] | 500 [V] |

- Mixing lines: a F&D group-option ruling reportedly sends each PC to the step 2 of its own line's core book [S, U]. The rule for mixed tables is UNVERIFIED.

---

## 8. Implementation notes

### 8a. Pseudo-code for costs

```text
char_cost(new_rating)          = 10 * new_rating           # creation only
skill_cost(new_rank, career)   = 5 * new_rank + (0 if career else 5)
talent_cost(row)               = 5 * row                   # row in 1..5
spec_cost(n_after, career)     = 10 * n_after + (0 if career else 10)
bonus_xp_option(burden, kind)  = see table 3; each option once; burden <= starting burden
```

### 8b. Validation rules (sheet must enforce)

- Creation phase: reject characteristic > 5; reject skill rank > 2; reject a purchase that breaks the row/spec gating.
- Characteristic buys happen one step at a time: reject 3 -> 5 in one action without the intermediate step.
- Reject characteristic increases after creation unless a Dedication talent grants them.
- Skill max 5, characteristic max 6 in play.
- Reject any bonus option taken more than once; reject Obligation/Duty bonus whose amount exceeds starting value.
- Warn (do not reject) when both the +5 XP and +10 XP Obligation options are taken (forum claim, [S]).
- Reject taking Morality option and Obligation/Duty option together, UNTIL the book is checked; make this a warning, not a hard error.
- XP ledger: spent <= earned at all times; creation ends with leftover XP carried forward.
- Starting credits: start 500 plus bonus credits; reject gear purchases above the balance.

### 8c. Character model fields to store

```text
Character {
  species_id, starting_xp_budget
  career_id, spec_ids[] (ordered; index 0 = free)
  burden: { type: "obligation"|"duty"|"morality"|"none",
            starting_value, bonus_choices: [ { option_id, cost, xp, credits } ] }
  morality (F&D only; start 50 or shifted)
  xp: { earned, spent }                        # available = earned - spent
  characteristics: { brawn, agility, intellect, cunning, willpower, presence }  # rating, creation_cap=5, play_cap=6
  skills: { name -> { rank, is_career, bought_at_creation } }   # rank cap 2 at creation, 5 in play
  talents: { id -> { rank, row, tree_id, bought_at_creation } }
  specializations_bought: [ { id, is_career, cost_paid } ]
  credits: { start, bonus, spent }
  creation_complete: bool
}
```

- Store `bought_at_creation` on skills and talents so rules for rank caps can be enforced after the phase ends.
- Store the row number on talents so cost is never recomputed from a UI-only value.

---

## 9. Open questions / unverified

1. ~~Species XP~~: resolved in `05-species.md` [D].
2. Obligation/Duty starting-value tables by party size (images on the source pages; numbers conflict between fan sources). [U]
3. Duty exchange rates: sources disagree on whether lowering Duty by 5 gives the same XP/credit as Obligation. [U]
4. Whether a character can take bonus from Obligation AND Morality in F&D (the F&D Morality page lists four options; a forum thread lists Obligation options for F&D too). [U]
5. Whether +5 XP and +10 XP options can be combined (forum-quoted ruling says no). [S]
6. Morality shift 20 vs 21 (page says 21). [S]
7. Starting credits 500 for EotE and AoR (verified only for F&D in a primary-style source). [U]
8. ~~Free ranks~~: 4 + 2 (EotE/AoR), 3 + 2 (FaD), confirmed by the dataset [D].
9. Post-creation skill and talent costs assumed identical to creation costs. [U]
10. Talent rank-2+ costs (ranked talents). [U]
11. Whether Seer/Sage allow characteristic increases besides Dedication. [U]
12. Mixed-line group creation rules. [U]
13. EotE and AoR core-book page numbers for the creation tables (EotE p.40 cited for Obligation; other numbers unconfirmed). [U]

---

## 10. Sources

Read this session (content used):
- https://sites.google.com/view/starwarscc/experience/experience-in-age-of-rebellion
- https://sites.google.com/view/starwarscc/experience/experience-in-force-and-destiny
- https://sites.google.com/view/starwarscc/core-mechanics/obligation
- https://sites.google.com/view/starwarscc/core-mechanics/duty
- https://sites.google.com/view/starwarscc/core-mechanics/morality
- https://ffg-forum-archive.entropicdreams.com/topic/254978-10xp-or-2500-credits/
- https://startplaying.games/blog/posts/building-your-star-wars-hero-with-fantasy-flight-games
- https://www.enworld.org/goto/post?id=7047683

Seen only in search snippets (not read in full; use with caution):
- https://ffg-forum-archive.entropicdreams.com/topic/233617-cost-of-characteristics-after-creation (search snippet)
- https://ffg-forum-archive.entropicdreams.com/topic/99878-understanding-the-costs-in-talent-trees (search snippet)
- https://www.scribd.com/document/712979768/Character-Creation-Guide-v5 (search snippet; quick-ref values)

Attempted but unusable:
- https://www.fantasyflightgames.com/en/news/2013/4/2/bound-for-adventure-part-two/ (returned news index only)
- https://www.fantasyflightgames.com/en/news/2014/3/25/your-duty-to-the-rebels/ (returned news index only)
- https://www.fantasyflightgames.com/en/news/2015/6/19/the-path-towards-destiny/ (returned news index only)
- https://db4sgowjqfwig.cloudfront.net/campaigns/207416/assets/912735/Star_Wars_RPG_-_Character_Creation.pdf (binary PDF, unreadable)
- https://docs.google.com/document/d/1ntdoSK9CNV7lxRRM8HcvYSMXX1KCst9d7760Q1ZhWf0/ (PDF export; binary, unreadable)
- https://www.rpglibrary.org/settings/starwars/behlings/character_creation.pdf (403)
- https://star-wars-rpg-ffg.fandom.com/wiki/Character_Creation (402)
- https://swrpg.fandom.com/wiki/Obligation (402)
- https://www.worldanvil.com/w/vspace/a/tales-from-nigita-new-player-guide-article (403)
