# The pages of the 4 tags version, folder 4tags/: the same pages and files as the game, with OUAT4 set before them. Run it after each change of an html file or of the cache version
import os, re
R = "/home/claude/OnceUponATime"; os.makedirs(f"{R}/4tags", exist_ok=True)
for f in ("index", "play", "cards", "stats", "rules", "print"):
    s = open(f"{R}/{f}.html", encoding="utf8").read()
    s = re.sub(r'(<link rel="stylesheet" href=")', r"\1../", s); s = re.sub(r'(<script src=")', r"\1../", s).replace("global-data.js", "global-data-4tags.js")
    s = s.replace("<title>", "<title>4 tags · ", 1)
    i = s.index("<script "); s = s[:i] + '<script>window.OUAT4 = 1; window.OUATROOT = "../";</script>\n    ' + s[i:]
    open(f"{R}/4tags/{f}.html", "w", encoding="utf8").write(s)
