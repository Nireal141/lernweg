#!/usr/bin/env python3
"""Baut die private Vorschau eines Themas oder mehrerer Themen (ohne Verweise auf andere Ordner).

  python3 werkzeug/vorschau.py winkelsumme ZIELORDNER
  python3 werkzeug/vorschau.py dreieck-sss,dreieck-winkel ZIELORDNER      (mit Themenliste)

Schreibt ZIELORDNER/index.html (Seite, Themen und Wortspeicher in einem) und je Thema ZIELORDNER/ton-<thema>.js (Tondateien).
"""
import base64, json, pathlib, re, sys

HIER = pathlib.Path(__file__).resolve().parent.parent
LERNWEG = "https://nireal141.github.io/lernweg/"
themen, ziel = sys.argv[1].split(","), pathlib.Path(sys.argv[2])
lies = lambda p: p.read_text(encoding="utf-8")
s = lies(HIER / "index.html")


def ersetze(alt, neu):
    global s
    assert s.count(alt) == 1, (s.count(alt), alt[:80])
    s = s.replace(alt, neu)


inhalte = {t: lies(HIER / "daten" / (t + ".js")) for t in themen}
namen = {t: re.search(r'"titel":\s*"([^"]+)"', x).group(1) for t, x in inhalte.items()}
titel = ", ".join(namen.values())
glossar = next(p for p in (HIER.parent / "daten/glossar.js", HIER.parent / "mathe7/lernzeit/site/daten/glossar.js") if p.exists())
def tonplan(t):
    p = HIER / "ton" / t / "ton.js"
    if not p.exists(): return None
    x = lies(p); return json.loads(x[x.index("{"):x.rindex("}") + 1])

ersetze("<title>LernWeg · Erklärung</title>", '<title>%s (Vorschau)</title>\n<meta name="claude:search" content="Interaktive '
        "Erklärseite zum Thema %s. Man geht Schritt für Schritt wie in einem Mitmach-Video durch das Thema, mit Animation, Vorlesestimme "
        'und kleinen Aufgaben. Vier Niveaus von Lernen bis Schwer, Wortspeicher mit Übersetzungen.">' % (("Erklärseite " + titel) if len(themen) == 1 else "Erklärseiten Mathe 7", titel))
ersetze('\n<link rel="icon" href="../icons/icon-192.png">', "")
ersetze('href="../start.html"', 'href="%sstart.html" target="_blank" rel="noopener"' % LERNWEG)
ersetze('<a href="index.html"><button>Andere Erklärung</button></a>', "" if len(themen) == 1 else '<button id="andere">Andere Erklärung</button>')
# Themen wechseln ohne Adresse: alles liegt in dieser Datei
s = re.sub(r"^const T=\(P\.get.*$", lambda m: "const VT=%s;" % json.dumps(namen, ensure_ascii=False), s, count=1, flags=re.M)
s = re.sub(r"^if\(!T\)\{.*$\n", "", s, count=1, flags=re.M)
s, n = re.subn(r"^else\{Promise\.all\(\[.*$", lambda m: """function vWahl(t){vStop();RUN++;window.ERK_TON=null;window.VTHEMA[t]();loadJS('ton-'+t+'.js').catch(()=>{}).then(()=>{for(const x of ['list','end','stage','textcard','bar'])$(x).classList.add('hide');init();$('weiter').onclick=e=>{e.preventDefault();vWahl(window.ERK.weiter.id)};if(!window.ERK.weiter||!VT[window.ERK.weiter.id])delete window.ERK.weiter;window.scrollTo(0,0)})}
function vListe(){$('start').classList.add('hide');$('end').classList.add('hide');$('list').classList.remove('hide');$('h1').textContent='Erklärungen';$('tl').innerHTML=Object.entries(VT).map(([k,v])=>`<a href="#" data-t="${k}"><b>${v}</b></a>`).join('')}
setTimeout(()=>{const k=Object.keys(VT);$('tl').onclick=e=>{const a=e.target.closest('a');if(a){e.preventDefault();vWahl(a.dataset.t)}};if($('andere'))$('andere').onclick=vListe;if(k.length>1)vListe();else vWahl(k[0])},0);""", s, count=1, flags=re.M)
assert n == 1
s, n = re.subn(r"^function tonFile\(text\)\{.*$", lambda m: "const BL={};function tonFile(text){const t=TON();if(!t)return null;const f=t.saetze[text];if(!f)return null;"
               "const k=stimme().id+f;return BL[k]||(BL[k]=URL.createObjectURL(new Blob([Uint8Array.from(atob(window.TONPACK[stimme().id][f]),"
               "c=>c.charCodeAt(0))],{type:'audio/mpeg'})))}", s, count=1, flags=re.M)
assert n == 1
i = s.index("<script>")
s = s[:i] + "<script>\n%s\n</script>\n<script>\n%s\n</script>\n" % (lies(glossar), "window.VTHEMA={};\n" + "\n".join("window.VTHEMA[%s]=()=>{%s};" % (json.dumps(t), x) for t, x in inhalte.items()).replace('"../index.html', '"%sindex.html' % LERNWEG)) + s[i:]
ziel.mkdir(parents=True, exist_ok=True)
(ziel / "index.html").write_text(s, encoding="utf-8")
for t in themen:
    plan = tonplan(t)
    if not plan: print(t, "ohne Ton"); continue
    pack = {v["id"]: {f: base64.b64encode((HIER / plan["pfad"] / v["id"] / (f + ".mp3")).read_bytes()).decode() for f in plan["saetze"].values()} for v in plan["stimmen"]}
    (ziel / ("ton-%s.js" % t)).write_text("window.ERK_TON=%s;\nwindow.TONPACK=%s;\n" % (json.dumps(plan, ensure_ascii=False), json.dumps(pack)), encoding="utf-8")
    print(t, len(plan["saetze"]), "Sätze")
