# Builds game-data.js (V1, repo root) from the Google Sheet "Once Upon a Time - Game content" (the source of truth for V1 cards).
#
#   python3 tools/v1/from_sheet.py SHEET.xlsx            # import, write game-data.js, print the report
#   python3 tools/v1/from_sheet.py SHEET.xlsx --check    # report only, write nothing
#   python3 tools/v1/from_sheet.py SHEET.xlsx --accept   # also accept the new phrasings (after the engine handles them)
#
# Same procedure as tools/v2/from_sheet.py. FR/IT translations live in i18n-cards.js (root): missing ones are listed in
# tools/v1/sheet/missing_translations.json, to fill and add with tools/v2/add_translations.py --v1.
import json, re, sys
import openpyxl

ROOT = "/home/claude/OnceUponATime/"
V2 = ROOT   # V1 lives at the repo root
HERE = ROOT + "tools/v1/sheet/"
args = [a for a in sys.argv[1:] if not a.startswith("--")]
CHECK = "--check" in sys.argv
ACCEPT = "--accept" in sys.argv
wb = openpyxl.load_workbook(args[0], data_only=True)

FAM = {}   # no families in V1

# Display names in the Sheet -> names used by the engine.
TAGNAME = {"charm": "Charm", "strength": "Strength", "cunning": "Dexterity", "dexterity": "Dexterity",
           "intelligence": "Intelligence", "magic": "Sorcery", "sorcery": "Sorcery"}
TAGS = ["Charm", "Strength", "Dexterity", "Intelligence", "Sorcery"]

report = []
def note(kind, msg): report.append((kind, msg))

def cell(v):
    if v is None: return ""
    if isinstance(v, float) and v.is_integer(): return str(int(v))
    return str(v).strip()
def num(v, where):
    s = cell(v).replace(",", ".")
    try:
        f = float(s); return int(f) if f.is_integer() else f
    except ValueError:
        note("ERROR", f"{where}: number expected, found “{s}”"); return 0
def text(v):
    s = re.sub(r"\s+", " ", cell(v)).strip()
    # tag names as printed (Cunning / Magic) -> engine names, only where they name an icon
    s = re.sub(r"\bCunning\b(?= (?:icons?|tokens?)\b)", "Dexterity", s)
    s = re.sub(r"\bMagic\b(?= (?:icons?|tokens?)\b)", "Sorcery", s)
    # Sheet wording -> engine wording
    s = s.replace("upgrade 1 Legendary character for free", "place XP on a Character so that it levels up")
    return s
def tags_of(v, where):
    out = []
    for t in [x.strip() for x in cell(v).split(",") if x.strip()]:
        if t.lower() not in TAGNAME: note("ERROR", f"{where}: unknown tag “{t}”"); continue
        out.append(TAGNAME[t.lower()])
    return out
def rows(tab, first_col_required=1):
    ws = wb[tab]
    head = [cell(c.value) for c in ws[1]]
    out = []
    for r in ws.iter_rows(min_row=2, values_only=True):
        if not cell(r[first_col_required - 1] if len(r) >= first_col_required else None): continue
        out.append(r)
    return head, out
def col(head, name, tab):
    for i, h in enumerate(head):
        if h.lower() == name.lower(): return i
    for i, h in enumerate(head):
        if h.lower().startswith(name.lower()): return i
    raise SystemExit(f"Column “{name}” not found in tab {tab} (headers: {head})")
def side(v, where, allow_blank=False):
    s = cell(v).capitalize()
    if s in ("Good", "Bad", "Neutral"): return s
    if allow_blank and s == "": return ""
    note("ERROR", f"{where}: side must be Good or Bad, found “{s}”"); return "Good"

# ---------------- Commons ----------------
h, rs = rows("Commons")
cN, cS, cT, cC, cE = (col(h, x, "Commons") for x in ("Name", "Side", "Tag", "Copies", "Effect"))
commons = []
for r in rs:
    name = cell(r[cN])
    for k in range(num(r[cC], f"Commons / {name} / Copies") or 1):
        commons.append({"id": f"C{len(commons)+1}", "deck": "common", "name": name, "alignment": side(r[cS], f"Commons / {name}"),
                        "icons": "Wild 1" if cell(r[cT]).lower() in ("joker", "wild") else "", "effect": text(r[cE]), "copy": sum(1 for c in commons if c["name"] == name) + 1})

# ---------------- Legendaries ----------------
h, rs = rows("Legendaries")
lN, lS, lT, lB, lC, lU = (col(h, x, "Legendaries") for x in ("Name", "Side", "Tags", "Base effect", "Upgrade cost (XP)", "Upgraded effect ("))
def opt(name):
    try: return col(h, name, "Legendaries")
    except SystemExit: return 999
lA, lC2, lU2 = opt("Alternative upgraded effect"), opt("Second upgrade cost"), opt("Second upgraded effect")
leg = []
for r in rs:
    name = cell(r[lN]); where = f"Legendaries / {name}"
    tags = tags_of(r[lT], where)
    lead = ", ".join(f"{t} 1" for t in tags)
    base = text(r[lB]); cost = num(r[lC], where + " / Upgrade cost")
    up = text(r[lU])
    if not up: note("ERROR", f"{where}: a Legendary must have an upgraded effect")
    card = {"id": f"L{len(leg)+1}", "deck": "legendary", "name": name, "rank": None, "alignment": side(r[lS], where),
            "base": (f"{lead}. " if lead else "") + base, "upgrade": f"Cost {cost} XP. {up}", "upgraded": False}
    alt = text(r[lA]) if lA < len(r) else ""
    if alt: card["upgradeAlt"] = f"Cost {cost} XP. {alt}"
    up2 = text(r[lU2]) if lU2 < len(r) else ""
    if up2: card["upgrade2"] = f"Cost {num(r[lC2], where + ' / Second upgrade cost')} XP. {up2}"
    if alt and up2: note("ERROR", f"{where}: a card cannot have both a branch and a second upgrade")
    leg.append(card)

# ---------------- Items ----------------
h, rs = rows("Items")
iN, iP, iS, iT, iE = (col(h, x, "Items") for x in ("Name", "Price", "Side", "Tags", "Effect"))
items = []
for r in rs:
    name = cell(r[iN]); where = f"Items / {name}"
    tags = tags_of(r[iT], where); s = side(r[iS], where, allow_blank=True)
    ic = ", ".join(f"{t} 1" for t in tags)
    if s == "Bad": ic = "Bad 1" + (", " + ic if ic else "")
    ic = ic or "none"
    items.append({"id": f"I{len(items)+1}", "deck": "item", "name": name, "cost": num(r[iP], where + " / Price"), "icons": ic, "effect": text(r[iE]), "copy": 1})

# ---------------- Adventures ----------------
h, rs = rows("Adventures", 2)
qN, qT, qS = (col(h, x, "Adventures") for x in ("Name", "Tale", "Game End scoring"))
quests = [{"id": f"Q{i+1}", "number": i + 1, "name": cell(r[qN]), "theme": cell(r[qT]), "scoring": text(r[qS])} for i, r in enumerate(rs)]

# ---------------- Writers ----------------
h, rs = rows("Writers")
wN, wC, w1, wc2, w2, wc3, w3 = (col(h, x, "Writers") for x in ("Name", "Starting coins", "Level 1", "Level 2 cost", "Level 2", "Level 3 cost", "Level 3 ("))
writers = [{"id": f"W{i+1}", "name": cell(r[wN]), "level1": text(r[w1]), "cost2": num(r[wc2], "Writers / cost2"), "level2": text(r[w2]),
            "cost3": num(r[wc3], "Writers / cost3"), "level3": text(r[w3]), "coins": num(r[wC], "Writers / coins")} for i, r in enumerate(rs)]

# ---------------- Chapter cards ----------------
CH = [  # Sheet wording -> engine code
    (r"^take 1 adventure$", lambda m: "Draft Quest"),
    (r"^activate all your activation cards$", lambda m: "Activate all"),
    (r"^activate 1 of your activation cards$", lambda m: "Activate a single card"),
    (r"^free upgrade of a legendary character$", lambda m: "Free level up"),
    (r"^gain (\d+) coins?$", lambda m: f"{m[1]} Coins"),
    (r"^gain (\d+) xp$", lambda m: f"{m[1]} XP"),
    (r"^draw 1 chapter card, then put 1 card from your hand under your deck$", lambda m: "Draw 1 Chapter"),
    (r"^no effect$", lambda m: None),
]
h, rs = rows("Chapter cards")
actions = []
for r in rs:
    n = num(r[0], "Chapter cards / number"); parts = []
    for p in [x.strip() for x in cell(r[1]).split("+") if x.strip()]:
        for rx, f in CH:
            m = re.match(rx, p, re.I)
            if m:
                v = f(m)
                if v: parts.append(v)
                break
        else:
            note("ENGINE", f"Chapter {n}: “{p}” is not an effect the engine knows (known: take 1 Adventure, activate all / 1 of your Activation cards, free upgrade of a Legendary character, gain N coins, gain N XP, draw 1 Chapter card…, no effect)")
    actions.append({"number": n, "effect": " + ".join(parts)})

# ---------------- Groups per round ----------------
# A cell may say "1 in even rounds" / "1 in odd rounds": that space alternates between a Common and a Legendary.
h, rs = rows("Groups per round")
gP, gC, gL = (col(h, x, "Groups per round") for x in ("Players", "Common cards", "Legendary cards"))
boards, boards_even = {}, {}
def rnum(v, parity):
    s_ = cell(v).lower()
    m = re.match(r"^(\d+) in (even|odd) rounds?$", s_)
    if m: return int(m[1]) if m[2] == parity else 0
    return num(v, "Groups per round")
for r in rs:
    p = str(num(r[gP], "Groups per round / players"))
    boards.setdefault(p, []).append([rnum(r[gC], "odd"), rnum(r[gL], "odd")])
    boards_even.setdefault(p, []).append([rnum(r[gC], "even"), rnum(r[gL], "even")])
boards_even = {p: b for p, b in boards_even.items() if b != boards[p]}

FAMILIES = {}
data = {"common": commons, "items": items, "legendary": leg, "actions": actions, "quests": quests, "writers": writers}

# ---------------- Checks ----------------
def load_js(path, var):
    s = open(path, encoding="utf8").read()
    return json.loads(s[s.index("{" if var == "GAME_DATA" else "["):s.rindex("}" if var == "GAME_DATA" else "]") + 1])
old = load_js(V2 + "game-data.js", "GAME_DATA")
data["board2p"] = old.get("board2p")   # legacy field, not in the Sheet
data["boards"], data["boardsEven"] = boards, boards_even

# 1. What changed, card by card (by name)
def by_name(lst): return {c["name"]: c for c in lst}
for deck, label in (("common", "Common"), ("legendary", "Legendary"), ("items", "Item"), ("quests", "Adventure"), ("writers", "Writer")):
    o, n = by_name(old.get(deck, [])), by_name(data[deck])
    if deck == "common":
        oc = {k: sum(1 for c in old["common"] if c["name"] == k) for k in o}; nc = {k: sum(1 for c in commons if c["name"] == k) for k in n}
    for k in n:
        if k not in o: note("NEW", f"{label}: {k}"); continue
        for f in sorted(set(o[k]) | set(n[k])):
            if f in ("id", "number", "copy", "upgraded", "rank"): continue
            if o[k].get(f) != n[k].get(f): note("CHANGE", f"{label} {k} / {f}: “{o[k].get(f, '')}” → “{n[k].get(f, '')}”")
        if deck == "common" and oc[k] != nc[k]: note("CHANGE", f"Common {k} / copies: {oc[k]} → {nc[k]}")
    for k in o:
        if k not in n: note("REMOVED", f"{label}: {k}")
for i, a in enumerate(actions):
    oa = next((x for x in old["actions"] if x["number"] == a["number"]), None)
    if not oa or oa["effect"] != a["effect"]: note("CHANGE", f"Chapter {a['number']}: “{oa and oa['effect']}” → “{a['effect']}”")
for key, val in (("boards", boards), ("boardsEven", boards_even)):
    if old.get(key) is not None and json.dumps(old.get(key)) != json.dumps(val): note("CHANGE", f"Groups per round ({key}): {old.get(key)} → {val}")

# 2. Phrasings the engine understands. Numbers are free, except inside effects coded with fixed values.
LITERAL = ["make 3 wishes", "discard 1 Bad character from your tableau to gain 6 VP", "1 VP for every 2 coins", "families with 2 cards or more",
           "place 2 XP on your Writer", "take 1 Dwarf from the Common deck", "take 1 Adventure", "set of 5 different icons", "sets of 5 different icons",
           "draw 1 Chapter card, then put 1 Chapter card from your hand under your deck", "pair of", "pairs of"]
FAMWORDS = sorted({w for f in FAM.values() for w in (f["singular"], f["label"])}, key=len, reverse=True)
def norm(clause):
    # V1: the engine matches most effects with fixed numbers and names, so only exact phrasings are known.
    return clause
def _norm_v2_unused(clause):
    s = clause
    keep = {}
    for i, l in enumerate(LITERAL):
        if l in s: key = f"§{i}§"; keep[key] = l; s = s.replace(l, key)
    s = re.sub(r"\d+", "#", s)
    s = re.sub(r"\b(Charm|Strength|Dexterity|Intelligence|Sorcery)\b", "TAG", s)
    for w in FAMWORDS: s = re.sub(rf"\b{re.escape(w)}\b", "FAM", s)
    s = re.sub(r"\b(?:coins?|XP|VP)\b", "RES", s)
    # things the engine can count (v2Count): all interchangeable
    s = re.sub(r"\b(?:TAG icons?|FAM|Items?|Adventures?|Good cards?|Bad cards?|upgraded Legendary cards?|Legendary cards?|different icons?|different famil(?:y|ies)|cards? with an Activation effect|Good–Bad pairs? of cards)\b", "THING", s)   # the engine handles coins, XP and VP alike
    for k, v in keep.items(): s = s.replace(k, v)
    return s
def clauses(t):
    t = re.sub(r"^(?:(?:Charm|Strength|Dexterity|Intelligence|Sorcery) \d+(?:, )?)+\.\s*", "", t or "")
    t = re.sub(r"^Cost \d+ XP\.\s*", "", t)
    return [c.strip() for c in re.split(r"(?=\b(?:Instant|Activation|Ongoing|Game End):)", t) if c.strip()]
def texts(d):
    for c in d["common"]: yield ("Common " + c["name"], c["effect"])
    for c in d["legendary"]:
        for f in ("base", "upgrade", "upgradeAlt", "upgrade2"):
            if c.get(f): yield ("Legendary " + c["name"], c[f])
    for c in d["items"]: yield ("Item " + c["name"], c["effect"])
    for q in d["quests"]: yield ("Adventure " + q["name"], q["scoring"])
known_path = HERE + "known_phrases.json"
try: known = set(json.load(open(known_path, encoding="utf8")))
except FileNotFoundError: known = {norm(c) for _, t in texts(old) for c in clauses(t)}
new_phr = []
for who, t in texts(data):
    for c in clauses(t):
        if norm(c) not in known: new_phr.append((who, c))
for who, c in new_phr: note("ENGINE", f"{who}: new phrasing, the engine may not understand it → “{c}”")

# 3. Effects coded by card name: any change of their text needs a code change.
APP = open(V2 + "app.js", encoding="utf8").read()
def coded(name): return f'"{name}"' in APP or f"'{name}'" in APP
HARD_LEG = {c["name"] for c in leg if coded(c["name"])}
o = by_name(old["legendary"])
for deck, lst, fields in (("Common", commons, ("effect",)), ("Item", items, ("effect",))):
    od = by_name(old["common" if deck == "Common" else "items"])
    for c in {x["name"]: x for x in lst}.values():
        if coded(c["name"]) and c["name"] in od and od[c["name"]]["effect"] != c["effect"]:
            note("ENGINE", f"{deck} {c['name']}: this card is coded by name in app.js; check the code matches the new text")
for c in leg:
    if c["name"] in HARD_LEG and c["name"] in o:
        for f in ("base", "upgrade", "upgradeAlt", "upgrade2"):
            a, b = o[c["name"]].get(f, ""), c.get(f, "")
            if a != b and re.sub(r"Cost \d+ XP\. ", "", a) != re.sub(r"Cost \d+ XP\. ", "", b):
                note("ENGINE", f"Legendary {c['name']} / {f}: this card is coded by name in app.js; check the code matches the new text")
ow = by_name(old["writers"])
for w in writers:
    if w["name"] in ow:
        for f in ("level1", "level2", "level3"):
            if ow[w["name"]][f] != w[f]: note("ENGINE", f"Writer {w['name']} / {f}: Writer powers are coded by name in app.js; the code must be updated to match")
    else: note("ENGINE", f"Writer {w['name']}: new Writer, its powers must be coded in app.js")
for c in leg:
    if c["name"] not in o and re.search(r"Ongoing:", c["base"] + c["upgrade"]): note("ENGINE", f"Legendary {c['name']}: Ongoing effects are coded by name, it must be added to v2/app.js")

# 4. Art: every card name needs a picture in art.js
art = open(V2 + "art.js", encoding="utf8").read()
for c in commons + leg + items:
    if json.dumps(c["name"], ensure_ascii=False) not in art and f'"{c["name"]}"' not in art and f"'{c['name']}'" not in art and c["name"].replace("’", "'") not in art:
        note("ART", f"{c['name']}: no picture in art.js")

# 5. Translations FR/IT (i18n-cards.js)
src = open(V2 + "i18n-cards.js", encoding="utf8").read()
pairs = re.findall(r'^\s*(\[".*?"\]),?\s*$', src, re.M)
trmap = {}
for p in pairs:
    try:
        r = json.loads(p)
        if len(r) >= 3: trmap[r[0]] = r
    except json.JSONDecodeError: pass
TAG_LEAD = re.compile(r"^\s*(?:(?:Charm|Strength|Dexterity|Intelligence|Sorcery)(?:\s*\d+)?\s*[,.]?\s*)+")
body = {TAG_LEAD.sub("", k): v for k, v in trmap.items()}
auto, missing = [], []
def need(en):
    if not en or en in trmap or TAG_LEAD.sub("", en) in body: return
    m = re.match(r"^(Cost \d+ XP\. )(.+)$", en)
    if m and m[2] in trmap:
        r = trmap[m[2]]; auto.append([en, m[1] + r[1], m[1] + r[2]]); trmap[en] = auto[-1]; return
    en = TAG_LEAD.sub("", en)   # the icons that open a Legendary's text are not translated
    if en and en not in missing and en not in trmap: missing.append(en)
for c in commons: need(c["name"]); need(c["effect"])
for c in leg:
    need(c["name"])
    for f in ("base", "upgrade", "upgradeAlt", "upgrade2"):
        if c.get(f):
            m = re.match(r"^Cost \d+ XP\. (.+)$", c[f]);
            need(m[1] if m else c[f])   # V1 translates the upgrade text without its "Cost N XP." prefix
for c in items: need(c["name"]); need(c["effect"])
for q in quests: need(q["name"]); need(q["scoring"])
for w in writers:
    for f in ("level1", "level2", "level3"): need(w[f])
for f in FAMILIES.values(): need(f["label"])
# retry the "Cost N XP." rows now that bodies may be known
missing = [m for m in missing if m not in trmap and m not in body]
for m in missing: note("TRANSLATE", m)

# ---------------- Write ----------------
order = ["ERROR", "ENGINE", "ART", "TRANSLATE", "NEW", "REMOVED", "CHANGE"]
print(f"{len(commons)} commons, {len(leg)} legendaries, {len(items)} items, {len(quests)} adventures, {len(writers)} writers, {len(actions)} chapters")
for k in order:
    lst = [m for kk, m in report if kk == k]
    if lst:
        print(f"\n== {k} ({len(lst)})")
        for m in lst: print("  - " + m)
if not report: print("No difference with the current game.")
errors = [m for kk, m in report if kk == "ERROR"]
if CHECK: sys.exit(0)
if errors:
    print("\nNothing written: fix the errors above in the Sheet first."); sys.exit(1)
open(V2 + "game-data.js", "w", encoding="utf8").write("window.GAME_DATA = " + json.dumps(data, indent=2, ensure_ascii=False) + ";\n")
if auto:
    mk = "  // ---- Adventure scoring ----"
    block = "".join("  " + json.dumps(r, ensure_ascii=False) + ",\n" for r in auto)
    src = src.replace(mk, block + mk, 1)
    open(V2 + "i18n-cards.js", "w", encoding="utf8").write(src)
json.dump([[m, "", ""] for m in missing], open(HERE + "missing_translations.json", "w", encoding="utf8"), ensure_ascii=False, indent=1)
if ACCEPT or not __import__("os").path.exists(known_path):
    known |= {norm(c) for _, t in texts(data) for c in clauses(t)}
    json.dump(sorted(known), open(known_path, "w", encoding="utf8"), ensure_ascii=False, indent=0)
print(f"\nWritten game-data.js ({len(auto)} translation rows added automatically, {len(missing)} to translate in tools/v1/sheet/missing_translations.json)")
