#!/usr/bin/env python3
"""Hört die Tondateien eines Themas mit einer Spracherkennung gegen und nimmt misslungene Sätze neu auf.

  python3 werkzeug/ton_pruefen.py dreieck-sss --whisper ORDNER                       (nur prüfen)
  python3 werkzeug/ton_pruefen.py dreieck-sss --whisper ORDNER --modelle ORDNER      (prüfen und neu aufnehmen)

Verglichen wird der gesprochene mit dem erwarteten Text (0 = ganz anders, 1 = gleich). Unter --grenze wird mit anderen
Startwerten neu aufgenommen, die beste Fassung bleibt. Was danach noch auffällt, bitte selbst anhören: Die Erkennung
verhört sich bei Buchstaben und einzelnen Wörtern oft, obwohl der Ton gut ist.
Braucht: pip install faster-whisper, Modell z. B. https://huggingface.co/Systran/faster-whisper-small
"""
import argparse, difflib, json, pathlib, re, shutil, subprocess, tempfile
import ton_erzeugen as te

LAUT = {"es-es-es": "sss", "es-weh-es": "sws", "weh-es-weh": "wsw"}


def norm(t):
    t = te.sprechtext(t.replace("€", " Euro").replace("%", " Prozent").replace("°", " Grad").replace("cm", " Zentimeter").replace("kg", " Kilogramm")).lower()
    for a, b in LAUT.items(): t = t.replace(a, b)
    return re.sub(r"[^a-zäöüß]", "", t.replace("ß", "ss"))


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("thema"); ap.add_argument("--whisper", required=True); ap.add_argument("--modelle")
    ap.add_argument("--stimme", default="sprecher"); ap.add_argument("--grenze", type=float, default=.86)
    ap.add_argument("--seeds", default="8,9,10,11"); ap.add_argument("--threads", type=int, default=2)
    a = ap.parse_args()
    import numpy as np
    from faster_whisper import WhisperModel
    w = WhisperModel(a.whisper, device="cpu", compute_type="int8", cpu_threads=a.threads)

    def hoere(datei, soll):
        roh = subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-i", str(datei), "-ac", "1", "-ar", "16000", "-f", "f32le", "-"],
                             capture_output=True, check=True).stdout
        s, info = w.transcribe(np.frombuffer(roh, np.float32), language="de", beam_size=3, condition_on_previous_text=False)
        t = " ".join(x.text for x in s).strip()
        g = difflib.SequenceMatcher(None, norm(soll), norm(t) if t else "").ratio()
        tempo = info.duration / max(8, len(te.sprechtext(soll)))  # Sekunden je Zeichen; Hänger und Verschlucktes fallen auf
        return (g if .03 < tempo < .16 else g - .3), t
    p = te.HIER / "ton" / a.thema / "ton.js"; x = p.read_text(encoding="utf-8")
    plan = json.loads(x[x.index("{"):x.rindex("}") + 1])["saetze"]; ordner = te.HIER / "ton" / a.thema / a.stimme
    schlecht = []
    for t, k in plan.items():
        g, h = hoere(ordner / (k + ".mp3"), t)
        if g < a.grenze: schlecht.append([g, t, k, h])
    print(a.thema, len(plan), "Sätze,", len(schlecht), "auffällig", flush=True)
    if a.modelle and schlecht:
        sprich = te.lade("qwen", a.modelle, a.threads); sid = te.STIMMEN[a.stimme][2]
        for seed in map(int, a.seeds.split(",")):
            offen = [s for s in schlecht if s[0] < a.grenze]
            if not offen: break
            te.SEED = seed
            with tempfile.TemporaryDirectory() as tmp:
                for i in range(0, len(offen), 8):
                    gr = offen[i:i + 8]; wav = ["%s/n%d.wav" % (tmp, j) for j in range(len(gr))]
                    sprich.stapel([(te.sprechtext(s[1]), f) for s, f in zip(gr, wav)], sid)
                    for s, f in zip(gr, wav):
                        neu = pathlib.Path(tmp) / "neu.mp3"; te.fertig(f, tmp, neu, te.STILLE, te.LAUTHEIT)
                        g, h = hoere(neu, s[1])
                        if g > s[0]: s[0], s[3] = g, h; shutil.copy(neu, ordner / (s[2] + ".mp3"))
    for g, t, k, h in sorted(schlecht): print("%.2f  %s  [%s]\n      gehört: %s" % (g, t, k, h))


if __name__ == "__main__":
    main()
