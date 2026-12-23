# Once Upon a Time — handoff notes for Claude

Board game by **Simone Luciani & Matthieu Verdier**: vanilla-JS web app + Print & Play.
French summary of the whole project (versions, design rules, state, open points, how to start a new version): `RECAP.md`.
The owner (Matthieu) writes in French: **always answer in French**.

- Repo: `StFrantic82/OnceUponATime`, cloned at `/home/claude/OnceUponATime`
- Live site: https://stfrantic82.github.io/OnceUponATime/
- Claude artifact: slug `4f6794dc-7dd7-45c5-bee3-28b919e22270` (latest version `1798022661-bac3`; re-read it with get_artifact before publishing)
- Google Sheets (must stay **entirely in English**):
  - V1: "Once Upon a Time - Game content", `1-T5ociuEKVqO3t9nZMQV-LYTBJ7Qmrsi1pC6fGH-Mxs` — **source of truth for V1 cards** (since 2026-11-29), imported with `tools/v1/from_sheet.py`.
  - V2: "Once Upon a Time V2 - Game content", `1I0M8sJbO7hwBeb40rQc9wplDB-KVwD55MgUSQRxak4s` (Drive folder `1B9dbphjQRivOuOpu5R_Fvwc5KFg3XXjL`)
  - Tabs: How to edit, Overview, Assumptions, Commons, Legendaries, Items, Adventures, Writers, Chapter cards, Groups per round, Iconography.
  - **The V2 Sheet is the SOURCE OF TRUTH for V2 cards** (since 2026-11-29): Matthieu and his co-author (GitHub `magobaol77`) edit it; `tools/v2/gen.py` is legacy and refuses to run.
  - V2 Legendaries tab: names in A (row 2 = L1 Snow White … row 38 = L37 The Hunter, same order as `gen.py`), tags D–I, base type/text J–K, upgrade cost L, upgrade type/text M–N, sim edge AI, sim VP AJ, upgrade type AL, branch alternative AM, second upgrade cost AN, second upgrade text AO.

## Two versions

- **V1** (repo root): single-card offer, 12 rounds, 15 Chapter cards (1–15).
- **V2** (`v2/`, the version under development): lots of 1–2 cards, 8 rounds, 12 chapters, families of Commons, Legendaries with signature effects.
- **V3** (`v3/`, prototype since 2026-12-23, **cards page only, not playable yet**): the Chapters played stay on the table and the cards taken go into slots around them. See "V3" below.
- The site's first page is a version chooser (`version-pick.js`); skipped with `?room`, `?local` or `?v1`.

## Standing instructions (always apply)

- After any change: **commit + push to GitHub AND publish the artifact**.
- On card changes regenerate everything: Print & Play FR/EN/IT, box PNGs (V1 and V2), and the Google Sheet.
- Change things everywhere in FR/EN/IT: cards, rules, tutorial, presentation.
- Legendaries must have an upgrade; an upgraded effect is **added** to the base effect.
- Only Bad cards have mean effects. Villains are weird/mean but give fewer VP.
- No "max X" caps (use rates, pairs, tiers). No memory effects, nothing untrackable.
- Card texts = gameplay only, no lore. No repeatable Tag-token sources.
- The Beast keeps the Belle allusion. Ages 14+, 40 min, 2–4 players.
- Card layout: effect-type icon at the LEFT, text at the right, one row per effect. Good/Bad/Neutral = round icon top-right of the name band. Multi-copy cards show "(×N)". Tags 29 px.
- The words Good/Bad/Neutral in texts are replaced by the icon, and the word card/carte/carta next to them is dropped.
- Don't sanitize Legendaries: their personality makes the gameplay.
- **Effects that depend on player count must scale** ("1 coin per player", "1 VP per opponent").
- **Don't add effects that change how Chapter cards are played / turn order** (only the Queen of Hearts does). Effects *triggered* by the value of the Chapter played are welcome (combo, no rule change).
- **Branching upgrades must oppose different kinds** of effect (one scoring vs one Instant vs one Ongoing/Activation), never two scorings. Avoid cards with several scorings on different things.
- **Tag ⇒ gameplay style** (V2): Charm = families & Good/Bad cards, Strength = direct VP, Cunning (Dexterity) = coins, Intelligence = Items, Adventures & Chapter cards, Magic (Sorcery) = XP.
- Commit messages end with:
  ```
  Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
  Claude-Session: https://claude.ai/code/session_01SHozX5dmscNspSziz6ubYi
  ```
  (use the attribution lines given by the current session if they differ)

## "Mets à jour depuis le Sheet" (V2 cards; same for V1 below)

1. Download the Sheet as xlsx: `mcp__Google_Drive__download_file_content` fileId `1I0M8sJbO7hwBeb40rQc9wplDB-KVwD55MgUSQRxak4s`, exportMimeType `application/vnd.openxmlformats-officedocument.spreadsheetml.sheet`. The result says where it was saved (`/tmp/claude-tool-results/.../*.xlsx`): `cp` it to `/tmp/sheet.xlsx`. (The workspace cannot reach Google directly.)
2. `python3 tools/v2/from_sheet.py /tmp/sheet.xlsx --check` → report: ERROR (fix in the Sheet / ask), ENGINE (new phrasing, effect coded by name, new Writer power: code it in v2/app.js, or ask), ART (new card name without picture in v2/art.js), TRANSLATE, NEW / REMOVED / CHANGE (summarise these to the user).
3. `python3 tools/v2/from_sheet.py /tmp/sheet.xlsx` writes v2/game-data.js (+ `--accept` once the engine handles the new phrasings: adds them to `tools/v2/sheet/known_phrases.json`).
4. Fill FR/IT in `tools/v2/sheet/missing_translations.json` (keys are without the leading tags; keep icon words in English: Instant, Activation, Ongoing, Game End, tag names, VP, XP, coin(s)), then `python3 tools/v2/add_translations.py`. "Cost N XP." rows are derived automatically.
5. Checks (test4/test6, fxcheck, pchk), optionally the simulations, then Print & Play FR/EN/IT, V2 box PNGs, cache bump, commit + push, publish the artifact. Optionally write the new simulated edges back to the Sheet's sim columns (never touch the edited columns).

**V1** ("mets à jour la V1 depuis le Sheet"): same steps with the V1 Sheet `1-T5ociuEKVqO3t9nZMQV-LYTBJ7Qmrsi1pC6fGH-Mxs` → `/tmp/sheet_v1.xlsx`, `python3 tools/v1/from_sheet.py /tmp/sheet_v1.xlsx [--check|--accept]` (writes `game-data.js` at the root), translations in `tools/v1/sheet/missing_translations.json` + `python3 tools/v2/add_translations.py --v1`, checks `tools/v1/test4.py`/`test6.py`, V1 Print & Play and V1 box PNGs. The V1 engine matches effects with fixed numbers and names, so its phrase check is exact: **any** change inside a V1 effect text is flagged ENGINE and needs code in `app.js` (root); only costs, prices, copies, Writer costs/coins and groups are free. V1 Sheet wording mapped by the import: Cunning/Magic (icons and tokens) → Dexterity/Sorcery, "upgrade 1 Legendary character for free" → "place XP on a Character so that it levels up", Commons Tag "Joker" → icons "Wild 1", Items without tags → icons "none". V1 groups: `DATA.boards` (odd rounds) + `DATA.boardsEven` (3 players), read by app.js and print.js.

Read by the import: Commons (Name, Side, Family, Copies, Effect), Legendaries (Name, Side, Tags, Base effect, Upgrade cost (XP), Upgraded effect, Alternative upgraded effect, Second upgrade cost, Second upgraded effect), Items (Name, Price, Side, Tags, Effect), Adventures (Name, Tale, Game End scoring), Writers (all), Chapter cards (phrases → engine codes, see `CH` in from_sheet.py), Groups per round (→ `DATA.boards`, read by app.js, rules.js, print.js). Sheet tag names Cunning/Magic = engine Dexterity/Sorcery. Families (with FR/IT names) are in `tools/v2/sheet/families.json`. IDs are renumbered in row order.

## Workflow

```bash
cd /home/claude/OnceUponATime
(nohup python3 -m http.server 8765 >/dev/null 2>&1 &)        # local server for checks

# V2 data: from the Google Sheet, see "Mets à jour depuis le Sheet" above (gen.py is legacy)
python3 tools/v2/from_sheet.py /tmp/sheet.xlsx --check

# V2 balance: simulations then report (bal.py reads /tmp/v*_a.json)
for n in 2 3 4; do python3 tools/v2/sim.py $n 400 /tmp/v${n}_a.json & done; wait
(cd /home/claude && python3 OnceUponATime/tools/v2/bal.py > /tmp/v2bal.txt)     # bal.py must run from /home/claude; "edge" = win-rate edge in points; aim within about ±6

# Checks
python3 tools/checks/fxcheck.py               # card text overflow, V1 + V2 app
python3 tools/checks/fx2.py fr                # screenshots of upgrade2/branch Legendaries
python3 tools/checks/pchk.py                  # overflow on V2 print page FR/EN/IT
python3 tools/v2/test4.py; python3 tools/v2/test6.py   # full UI games (expect "errors []")
python3 tools/v2/test_tuto.py fr              # tutorial game: lists the coach steps shown

# Print & Play (then compress)
python3 tools/v2/make_pdf.py fr en it         # V2 -> v2/pnp/
python3 tools/v1/make_pdf.py fr en it         # V1 -> pnp/
for f in v2/pnp/*.pdf pnp/*.pdf; do qpdf --compress-streams=y --object-streams=generate --recompress-flate "$f" /tmp/q.pdf && mv /tmp/q.pdf "$f"; done
# Box PNGs: V1 tools/checks/bx.py LANG (-> /tmp, copy to box/), V2 tools/checks/bx2.py LANG (-> v2/box/)

# Cache busting: bump ?v=N in html (root currently v=225, version-pick.js v=226, v3 v=1, v2 currently v=325)
sed -i 's/?v=325/?v=326/g' v2/*.html

# Git
git add -A && git -c user.name="Claude" -c user.email="noreply@anthropic.com" commit -q -m "..." && git -c push.negotiate=true push -q origin main
```

Artifact: `mcp__claude-artifacts__publish_files`, mode `patch`, `base_version` = latest version; send the changed js/css plus all html files of the version touched (root and/or v2) and box PNGs if changed. Served paths mirror the repo (`v2/app.js`, `app.js`, …).

Scripts in `tools/` have absolute paths `/home/claude/OnceUponATime/...` — clone the repo there.

## V2 engine key points (v2/app.js)

- `const V2 = Boolean(DATA.v2)`; generic effect vocabulary parsed from card text: `clausesOf`, `v2Count`, `v2Do`, `v2EndValue`, `v2ScoreCards`, `familyScore`, `activeCardText`.
- Effects coded by card name (a text change in the Sheet needs code): Beast, Cheshire Cat, Little Red Riding Hood, Mad Hatter, Peter Pan, Pinocchio, Prince Charming, Princess Briar Rose, Queen of Hearts, The Wizard of Oz, Tinker Bell, Wendy, Genie, The Hunter, and all Writer powers.
- Upgrades: `isMaxed`, `chosenUpgrade`, `upgradesText`, `stepCost`, `upgradeCost`, `completeUpgrade`, `chooseBranch` (human: choice `branch <id> a|b`; bot: compares scoring vs rough worth), `upgradeInstant` (an Instant printed on an upgrade fires when chosen).
- Card fields: `upgrade`, optional `upgrade2` (second step, 3 rows) or `upgradeAlt` (branch); state `upgraded`, `upgraded2`, `branch`.
- Chapter-value triggers in the "Pinocchio set" block (~line 1576): Briar Rose ≤4 → 2 XP, Pinocchio ≥10 → 1 VP, Cheshire even → 1 XP, Wizard of Oz 5–8 → 2 coins; Mad Hatter (lowest chapter → 1 VP per opponent) near line 484.
- `v2AfterGroup`: Prince Charming, Peter Pan (2 coins per Lost Boy taken), Wendy.
- V1 name literals inside v2 code are disabled with a "§" prefix.

## Current V2 Legendaries with special upgrades

- Double upgrade: Mad Hatter, Tinker Bell, Wendy (2nd step 5 XP), Puss in Boots, Pinocchio (2nd 4 XP), The Hunter.
- Branch: Snow White (pairs of Good / take 1 Dwarf from the Common deck), Alice (2 VP per Adventure / take 1 Adventure), Robin Hood (2 VP per Merry Man / Activation 1 coin), Belle (1 VP per Intelligence / Items cost 1 less), Dorothy (1 coin per different family / Activation 1 XP).

## Open points / last balance notes (1 500 sims)

- Strong outliers to watch: Undersea Throne item (+14.5, now Intelligence), Geppetto (+9), Pumpkin Carriage, Mad Hatter's Hat (+9), Rumpelstiltskin (+8.7), Poisoned Apple (+8.7), Grandmother (+7.6), Evil Sorcerer (+6.6, upgrade 3 VP per set of 5 icons, cost 4).
- Weak: Peter Pan (−5.8, upgrade lowered to 2 XP, not re-simulated), Rabbit's Clock, The Hunter, Stepmother, Carlo Collodi writer (−7.6 after "1 coin per player").
- Remaining tag-style exceptions kept on purpose: Queen of Hearts (turn order), Briar Rose (Charm, gives XP), Belle (Intelligence, gives XP), Snow White (Charm, XP per pair of Dwarves).
- Done 2026-11-28: V2 box PNGs (`v2/box/`, linked from v2/box.js); V2 tutorial reviewed FR/EN/IT (families, Good/Bad, second star row, unplaced XP order, end of round) with new coach steps `freeUp`, `branch`, `choice` (home.js + i18n.js).
- Balance 2026-11-28 (1 200 sims): Peter Pan −0.3 and Geppetto −0.8 now fine. Outliers: Rumpelstiltskin +10.6, Grandmother +10.2, Undersea Throne +9.3, Poisoned Apple +9.1, Genie/Pinocchio/Evil Fairy ≈ +8.3; weak: Stepmother −7.9, Snow White/Sheriff −5.3, Briar Rose −5.0. Adventures: The Final Wish +12.6, The Apple's Bite +9.1, The House of Seven +8.2, The Marquis of Carabas −6.9. Writers: Andersen −4.5.
- V1 2026-12-01 (900 sims): Commons all within ±4 (weakest The Forest Animals −3.9, but Matthieu finds it strong: keep). Pirate combos added: Captain Hook upgrade "2 VP for each Pirate", new Item **Treasure Chest** (3 coins, Dexterity: stolen coins go on it, 2 VP each; `takeStolenCoins` in app.js, `loot` field, shown by `keptCoins`). The Lost Boys now "Ongoing: at the end of each round, 1 VP for each Good Common character nobody took" (`lostBoysRoundEnd`, +1.8; earlier tries: 2 coins was too close to the Dwarves, coin→VP duplicates the Merry Men). Cinderella upgrade: "Cost 3 XP. Game End: 2 VP for each Mice" (Mice combo; Sirens keep their Joker). Matthieu wants **creative, non-redundant Item effects** (many V1 Items repeat "X per icon / pair of icons"). Card counts on rules/print/box pages are now computed from the data (`COUNT`).
- V1 Items reworked 2026-12-01 (creative, few coin sources so players don't buy an Item every turn; items per player 7.0 → 6.5): Enchanted Sword (2 VP when an opponent steals/makes you lose, `swordStrikesBack`), Puss's Boots (reveal top Common: Good 1 XP / Bad 2 VP), Wishing Ring (2 coins, discard for a free upgrade), Spellbook (Ongoing: 2 XP when you play a Chapter whose value is a multiple of 3, in `onPlayChapter`; the first version, re-resolving a Chapter, was rejected because it replays Adventures), Magic Mirror (most VP → 2 VP else 3 XP), Seashell (copy a Common's Instant, `offerSeashell`), Trident (5 coins, 1 XP on each Legendary), The Whale (2 coins → a Common from the discard), Enchanted Candelabra (6 coins, opponents +1 XP, you 1 VP + 1 XP per opponent), Puppet Strings (activate an opponent's Activation card, `offerPuppet`, `PUPPET_SKIP`), Stolen Purse (Bad, steal 2 from the richest, −2 VP without Robin Hood / Merry Men). All within −2.1…+4.7 (900 sims). Bot estimates for them in bot.js ("Items whose effect the text reading above cannot measure well").
- V1 double upgrades and branches (2026-12-01, ported from V2: `stepCost`, `upgradeCost` = cost of the next step, `isMaxed`, `chosenUpgrade`, `upgradesText`, `chooseBranch`/`setBranch`, `secondUpgrade` = second-step Instant coded by name; V1 Sheet Legendaries columns AL type, AM branch alternative, AN second cost, AO second effect; cards.js legendary face and CSS copied from V2). Double (2nd step is a one-time Instant, gameplay-only text): Pinocchio (discard all Tag tokens, 3 VP each), Beast (becomes Good, 3 VP / 5 with Belle), Cinderella (take Glass Slipper or Pumpkin Carriage from Item deck/discard, else 4 coins), Snow White (2 VP per Dwarf), Little Mermaid (5 XP: top 3 Adventures keep 1), Alice (top Common + top Legendary, keep one), Dorothy (1 Tag token per Oz character), Wendy (discard all Lost Boys, 4 VP each). Branch: Cheshire Cat (b: 1 XP on even Chapters), Queen of Hearts (b: 2 VP per Soldier), Genie (b: 1 VP per Sorcery), Robin Hood (a: 2 VP per Merry Men / b: spend up to 4 coins for VP), Little Red Riding Hood (b: Activation 2 coins or 2 XP, both with the Wolf), Evil Sorcerer (b: 2 XP per new set of 5 icons). "Fully upgraded" (isMaxed) counts for Enchanted Rose, The Pact with the Beast, Leprince de Beaumont L3. Rules FR/EN/IT updated. Sims: all 14 within −0.2…+5.6 (Mermaid +5.6, Cheshire +5.2 at the top); XP left 3.5 → 2.7. Matthieu: no flavour phrases in card texts; 2nd-level effects should be unique one-time Instants; adding one card now and then is fine, not many at once.
- V1 economy 2026-12-01 (Matthieu: too much money / Items too cheap): +1 coin on all Items that cost 1–3; Bottle "Drink Me" (5 coins, discard a Common to take the top Legendary, `offerDrinkMe`), Basket of Treats (5 coins, 1 VP per different Good Common), Horn of Sherwood (3 coins, coin sink: spend 2 → 1 VP per Merry Men +1 with Robin Hood). Dwarves kept as they are. Items per player 6.2 → 4.9, average score 58.2 → 53.5. 38 % of coins come from Chapter cards (2 coins on chapters 2, 4, 5, 6, 9, 10). Note: sims credit some Chapter coins to "The Talking Cricket" (vpSource left set in onPlayChapter).
- V1 Adventures 2026-12-01: removed The House of Seven, Neverland, The Marquis of Carabas, The King's Trident (25 → 21; a 4-player game uses up to 15 + 5 on display, so 20 is the minimum). Their scoring code in app.js is now unused. Presentation/box illustrations switched to The Fairies’ Gift, Grandmother's Path, The Dwarves House, The Duel with Hook. 4.9 VP per Adventure, 3 % at 0. Extremes: The Final Wish 6.8, Rob the Rich 6.7; The Queen's Command 3.3.
- Not done yet: rebalancing the outliers above, some app UI labels still show Good/Bad words, `test_rules_app` blocked by the version chooser.

## V3 (prototype, 2026-12-23)

- Design decided with Matthieu: 6 rounds, 10 Chapters per player (table space), hand 4, the word shown to players is always "Adventure" / Aventure / Avventura (never quest), no free XP per round (Matthieu: one rule too many; awakening costs were lowered to 1-3 instead), coins and XP as the only resources, **no Activation**, Commons very simple (1 tag + 1 Instant or Ongoing, or 2 tags), Legendaries with tags whose effect sleeps until paid in XP, scoring local to a Chapter ("here"), Prefaces = Writers with 2 slots and 3 levels (2 then 4 XP). Few cards: only the iconic ones (35 Commons, 24 Legendaries, 12 Items, 12 Adventures).
- Turn: place the Chapter, choose a group, place its cards in matching slots of any Chapter (no free slot: discard the new card or an older one), buy 1 Item (free slot needed), take 1 Adventure (Chapters 1-3 or an effect, free slot needed), place XP. A "complete" bonus is gained once.
- Files: `v3/game-data.js` (cards with EN/FR/IT together), `v3/cards.js` (Chapter/Preface faces + page), `v3/v3.css`; it loads V2's fonts, icons, `styles.css`, `i18n.js`, `art.js`, `cards.js` from `../v2/`. No Google Sheet yet.
- `tools/v3/sim.js`: simulation (effects coded by hand, keep in step with game-data.js). `tools/checks/v3shot.py`: errors, overflow, screenshots.
- Cache version of the V3 files: `?v=N` in `v3/index.html`.
- Last results (1200 games each for 2/3/4 players): score 37.6-39.5, about 4.4 complete blocks out of 7, 2.3-3 awake Legendaries out of 2.8-3.7 taken, Preface level 3 reached in 63-75 % of games. Chapters within about +/-1 VP (Chapter 4 weakest at 4 players, -1.1). To watch: Barrie (+0.5 to +2.7) and Andersen (+0.8 to +2) strong; Grimm, Carroll, Collodi, Beaumont weak at 4 players (-1.3 to -1.5).
