#!/usr/bin/env python3
"""Erzeugt die Tondateien einer Erklärseite mit freien Computerstimmen (kostenlos, läuft lokal ohne Internet).

  node werkzeug/ton_texte.js winkelsumme > texte.json
  python3 werkzeug/ton_erzeugen.py winkelsumme texte.json --modelle ORDNER --stimmen frau,mann

Schreibt ton/<thema>/<stimme>/<kennung>.mp3 und ton/<thema>/ton.js. Vorhandene Dateien bleiben,
nur neue oder geänderte Sätze werden erzeugt. Fehlt ein Satz, liest auf der Seite die Gerätestimme.

Braucht: pip install sherpa-onnx soundfile piper-tts, dazu ffmpeg. Modelle entpackt in ORDNER, von
https://github.com/k2-fsa/sherpa-onnx/releases/tag/tts-models :
  sherpa-onnx-supertonic-3-tts-int8-2026-05-11  (Supertonic 3, Modell-Lizenz OpenRAIL-M)
  vits-piper-de_DE-thorsten-high                (Stimmdaten CC0)
Stimme "sprecher" (Standard): Qwen3-TTS-12Hz-1.7B-Base (Apache 2.0) von https://huggingface.co/Qwen , pip install qwen-tts.
Nachgebildet nach CC0-Aufnahmen von Thorsten Müller (werkzeug/stimmprobe/). Ohne Grafikkarte rund 10 Minuten je Minute Ton.
"""
import argparse, glob, hashlib, json, os, pathlib, re, shutil, subprocess, tempfile, wave

HIER = pathlib.Path(__file__).resolve().parent.parent
STIMMEN = {  # Kennung: (Name auf der Seite, Engine, Sprecher-Nummer)
    "frau": ("Frau", "supertonic", 2),
    "mann": ("Mann", "supertonic", 8),
    "thorsten": ("Thorsten", "piper", 0),
    "sprecher": ("Sprecher", "qwen", "thorsten"),  # von Daniel gewählt (22.12.2026)
}
E = ["null", "eins", "zwei", "drei", "vier", "fünf", "sechs", "sieben", "acht", "neun", "zehn", "elf", "zwölf",
     "dreizehn", "vierzehn", "fünfzehn", "sechzehn", "siebzehn", "achtzehn", "neunzehn"]
Z = ["", "", "zwanzig", "dreißig", "vierzig", "fünfzig", "sechzig", "siebzig", "achtzig", "neunzig"]


SEED = 7  # anderer Wert = andere Betonung desselben Satzes


def zahl(n):
    if n < 20: return E[n]
    if n < 100: return ("" if n % 10 == 0 else ("ein" if n % 10 == 1 else E[n % 10]) + "und") + Z[n // 10]
    if n < 1000: return ("ein" if n // 100 == 1 else E[n // 100]) + "hundert" + (zahl(n % 100) if n % 100 else "")
    if n < 10000: return ("ein" if n // 1000 == 1 else E[n // 1000]) + "tausend" + (zahl(n % 1000) if n % 1000 else "")
    return str(n)


NAMEN = {"SSS": "Es-Es-Es", "SWS": "Es-Weh-Es", "WSW": "Weh-Es-Weh", "x": "Iks", "y": "Ypsilon", "a": "A", "b": "B", "c": "C"}


def sprechtext(t):
    t = re.sub(r"\b(SSS|SWS|WSW|[abcxy])\b", lambda m: NAMEN[m.group()], t)  # Seiten und Achsen als Buchstaben sprechen
    t = re.sub(r"\b(nach|in|von) 1 (?=(Stunde|Person)\b)", r"\1 einer ", t)
    t = re.sub(r"(?<=Komma )\d+", lambda m: " ".join(E[int(c)] for c in m.group()), t)  # 0,08: null Komma null acht
    t = t.replace("%-Zeichen", "Prozentzeichen").replace("-mal ", "mal ")
    t = re.sub(r"\b1 (?=Würfel (weg|dazu))", "einen ", t)
    t = re.sub(r"\b1 (?=(Brezel|Person|Flasche|Stunde|Sache|Mine)\b)", "eine ", t)
    t = re.sub(r"\b(auf|für) 1 (?=(Muffin|Hasen|Becher|Ball)\b)", r"\1 einen ", t)
    t = re.sub(r"\b1 (?=[A-ZÄÖÜ])(?!Grad)", "ein ", t)
    t = re.sub(r"\d+", lambda m: zahl(int(m.group())), t).replace(" …", ",").replace(" (", ", ").replace(")", "")
    if t.endswith(","): t = t.rstrip(", ") + ":"  # offener Satz, z. B. „… ergeben zusammen …“
    t = re.sub(r"(^|[.!?] )([a-zäöü])", lambda m: m.group(1) + m.group(2).upper(), t)
    return t if t[-1] in ".!?:" else t + "."


def kennung(t):
    return hashlib.sha1(t.encode()).hexdigest()[:10]


def lade(engine, modelle, threads):
    def ordner(muster):
        o = [d for d in glob.glob(os.path.join(modelle, "**", muster), recursive=True) if glob.glob(d + "/*.onnx")]
        return o[0] + "/"
    if engine == "piper":
        from piper_tts import PiperVoice, SynthesisConfig
        v = PiperVoice.load(glob.glob(ordner("vits-piper-de_DE-thorsten-high") + "*.onnx")[0])
        def f(text, sid, wav):
            with wave.open(wav, "wb") as w: v.synthesize_wav(text, w, syn_config=SynthesisConfig(length_scale=1.12))
        return f
    if engine == "qwen":
        import torch, soundfile as sf
        from qwen_tts import Qwen3TTSModel
        torch.set_num_threads(threads)
        m = Qwen3TTSModel.from_pretrained(glob.glob(os.path.join(modelle, "**", "Qwen3-TTS-12Hz-1.7B-Base"), recursive=True)[0],
                                          device_map="cpu", dtype=torch.bfloat16)
        ref = HIER / "werkzeug" / "stimmprobe"
        prompt = {}
        def lade_probe(sid):
            if sid not in prompt:
                prompt[sid] = m.create_voice_clone_prompt(ref_audio=str(ref / (sid + ".wav")), ref_text=(ref / (sid + ".txt")).read_text(encoding="utf-8").strip())
            return prompt[sid]
        def f(text, sid, wav):
            torch.manual_seed(SEED)
            w, sr = m.generate_voice_clone(text=text, language="German", voice_clone_prompt=lade_probe(sid), max_new_tokens=300)
            sf.write(wav, w[0], sr)
        def stapel(auftraege, sid):  # viele Sätze auf einmal: auf dem Prozessor etwa doppelt so schnell
            torch.manual_seed(SEED)
            w, sr = m.generate_voice_clone(text=[t for t, _ in auftraege], language=["German"] * len(auftraege),
                                           voice_clone_prompt=lade_probe(sid) * len(auftraege),
                                           max_new_tokens=min(400, 30 + 2 * max(len(t) for t, _ in auftraege)))  # Hänger früh abbrechen
            for (_, wav), x in zip(auftraege, w): sf.write(wav, x, sr)
        f.stapel = stapel
        return f
    import sherpa_onnx as so, soundfile as sf
    d = ordner("sherpa-onnx-supertonic-3-*")
    m = so.OfflineTtsSupertonicModelConfig(
        duration_predictor=d + "duration_predictor.int8.onnx", text_encoder=d + "text_encoder.int8.onnx",
        vector_estimator=d + "vector_estimator.int8.onnx", vocoder=d + "vocoder.int8.onnx",
        tts_json=d + "tts.json", unicode_indexer=d + "unicode_indexer.bin", voice_style=d + "voice.bin")
    s = so.OfflineTts(so.OfflineTtsConfig(model=so.OfflineTtsModelConfig(supertonic=m, num_threads=threads)))
    def f(text, sid, wav):
        g = so.GenerationConfig(); g.sid = sid; g.speed = 0.95; g.num_steps = 12; g.extra = {"lang": "de"}
        a = s.generate(text, g); sf.write(wav, a.samples, a.sample_rate)
    return f


# Stille am Rand weg, Lautstärke angleichen, kleine Mono-MP3
STILLE = ("silenceremove=start_periods=1:start_threshold=-55dB:start_silence=0.08,areverse," * 2).rstrip(",")
LAUTHEIT = "loudnorm=I=-18:TP=-2,aresample=24000,apad=pad_dur=0.1"


def fertig(wav, tmp, mp3, stille, laut):
    # zwei Schritte: zusammen in einer Kette bleibt ffmpeg 6.1 bei manchen Längen hängen
    for ein, aus, f in ((wav, tmp + "/b.wav", stille), (tmp + "/b.wav", tmp + "/a.mp3", laut)):
        subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-y", "-i", ein, "-af", f, "-ac", "1", "-b:a", "48k", aus], check=True, timeout=60)
    shutil.move(tmp + "/a.mp3", mp3)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("thema"); ap.add_argument("texte"); ap.add_argument("--modelle", required=True)
    ap.add_argument("--stimmen", default="sprecher"); ap.add_argument("--threads", type=int, default=2)
    ap.add_argument("--nur-liste", action="store_true", help="nur ton.js schreiben")
    ap.add_argument("--teil", default="0/1", help="z. B. 0/2 und 1/2 in zwei Fenstern gleichzeitig")
    ap.add_argument("--stapel", type=int, default=12, help="so viele Sätze auf einmal (nur Stimme sprecher)")
    ap.add_argument("--seed", type=int, default=7)
    a = ap.parse_args()
    global SEED; SEED = a.seed; teil, von = map(int, a.teil.split("/"))
    texte = json.load(open(a.texte, encoding="utf-8")); st = a.stimmen.split(",")
    ziel = HIER / "ton" / a.thema
    for s in st if not a.nur_liste else []:
        name, engine, sid = STIMMEN[s]; sprich = lade(engine, a.modelle, a.threads); (ziel / s).mkdir(parents=True, exist_ok=True)
        offen = []
        for t in texte[teil::von]:
            mp3 = ziel / s / (kennung(t) + ".mp3")
            if mp3.exists(): continue
            schon = next(HIER.glob("ton/*/%s/%s" % (s, mp3.name)), None)  # derselbe Satz in einem anderen Thema
            if schon: shutil.copy(schon, mp3); continue
            offen.append((t, mp3))
        offen.sort(key=lambda x: len(x[0]))  # ähnlich lange Sätze zusammen
        n = a.stapel if hasattr(sprich, "stapel") else 1
        for i in range(0, len(offen), n):
            with tempfile.TemporaryDirectory() as tmp:
                gruppe = [(t, mp3, "%s/%d.wav" % (tmp, j)) for j, (t, mp3) in enumerate(offen[i:i + n])]
                if n > 1: sprich.stapel([(sprechtext(t), w) for t, _, w in gruppe], sid)
                else: sprich(sprechtext(gruppe[0][0]), sid, gruppe[0][2])
                for t, mp3, wav in gruppe: fertig(wav, tmp, mp3, STILLE, LAUTHEIT)
            print(s, i + len(gruppe), "von", len(offen), flush=True)
        print(s, "fertig", flush=True)
    da = {t: kennung(t) for t in texte if all((ziel / s / (kennung(t) + ".mp3")).exists() for s in st)}
    ton = {"pfad": "ton/%s/" % a.thema, "stimmen": [{"id": s, "name": STIMMEN[s][0]} for s in st], "saetze": da}
    (ziel / "ton.js").write_text("/* Tondateien (KI-erzeugte Computerstimmen). Erzeugt von werkzeug/ton_erzeugen.py */\nwindow.ERK_TON = "
                                 + json.dumps(ton, ensure_ascii=False, indent=1) + ";\n", encoding="utf-8")
    print(len(da), "von", len(texte), "Sätzen vertont")


if __name__ == "__main__":
    main()
