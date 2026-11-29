# Adds FR/IT translations of card texts to v2/i18n-cards.js (or i18n-cards.js at the root with --v1).
#   python3 tools/v2/add_translations.py [--v1] [path/to/missing_translations.json]
# The JSON is a list of ["English text", "French", "Italian"] (the file written by from_sheet.py, once filled in).
# Rows with an empty translation are skipped; a row whose English text already exists is replaced.
import json, re, sys

ROOT = "/home/claude/OnceUponATime/"
V1 = "--v1" in sys.argv
args = [a for a in sys.argv[1:] if not a.startswith("--")]
path = args[0] if args else ROOT + ("tools/v1/sheet/" if V1 else "tools/v2/sheet/") + "missing_translations.json"
rows = [r for r in json.load(open(path, encoding="utf8")) if len(r) >= 3 and r[0] and r[1] and r[2]]
p = ROOT + ("" if V1 else "v2/") + "i18n-cards.js"
src = open(p, encoding="utf8").read()
added = replaced = 0
for en, fr, it in (r[:3] for r in rows):
    line = "  " + json.dumps([en, fr, it], ensure_ascii=False) + ","
    key = "  " + json.dumps(en, ensure_ascii=False)[:-1] + '"'
    pat = re.compile(r"^  \[" + re.escape(json.dumps(en, ensure_ascii=False)) + r",.*$", re.M)
    if pat.search(src):
        src = pat.sub(lambda m: line, src, count=1); replaced += 1
    else:
        mk = "  // ---- Adventure scoring ----"
        src = src.replace(mk, line + "\n" + mk, 1); added += 1
open(p, "w", encoding="utf8").write(src)
left = [r for r in json.load(open(path, encoding="utf8")) if not (len(r) >= 3 and r[1] and r[2])]
if path.endswith("missing_translations.json"):
    json.dump(left, open(path, "w", encoding="utf8"), ensure_ascii=False, indent=1)
print(f"{added} added, {replaced} replaced, {len(left)} still untranslated")
