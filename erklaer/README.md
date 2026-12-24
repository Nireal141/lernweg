# Erklärseiten (LernWeg) – interaktive „Videos“ zum Mitmachen

Eine Vorlage für alle Themen. Die Kinder gehen Schritt für Schritt in ihrem Tempo durch ein Thema:
Bild mit Animation, Text wird Satz für Satz hervorgehoben und vorgelesen, zwischendurch Mitmach-Aufgaben
mit Rückmeldung und Hilfen. Niveaus: ■ Lernen, ● Einfach, ●● Mittel, ●●● Schwer.

- Online (nach Freigabe): https://nireal141.github.io/lernweg/erklaer/  
  Ein Thema direkt: `.../erklaer/index.html?t=winkelsumme`, festes Niveau: `&n=L` (L, B, S, E)
- Offline: `index.html` im Ordner doppelklicken (geht ohne Internet; Vorlesen hängt von den Stimmen des Geräts ab).

## Aufbau
| Datei | Zweck |
|---|---|
| `index.html` | Vorlage/Player für alle Themen (nicht pro Thema kopieren) |
| `daten/<thema>.js` | Inhalt eines Themas (Texte je Niveau, Bild-Befehle, Mitmach-Aufgaben) |
| `daten/liste.js` | Themenliste (wird von `werkzeug/pruefen.py` erzeugt) |
| `werkzeug/pruefen.py` | prüft alle Themen und baut die Liste neu |
| `werkzeug/vorschau.py` | baut eine private Vorschau, für ein Thema oder mehrere |
| `../daten/glossar.js` | Wortspeicher des LernWeg (Bild, Erklärung, Übersetzung en/ru/tr/ar) |

## Neues Thema ohne Claude
1. Ein ähnliches Thema aus `daten/` kopieren, z. B. `daten/winkelsumme.js`, umbenennen (z. B. `daten/nebenwinkel.js`), `id` anpassen.
2. Texte im Editor ändern. Das Format steht oben in der Datei.
3. `python3 werkzeug/pruefen.py` ausführen (zeigt Fehler, baut die Themenliste).
4. Im Browser öffnen: `index.html?t=nebenwinkel`.

### Bild-Szenen
| Szene (`"typ"`) | Kann | Befehle erklärt in |
|---|---|---|
| `figur` | Dreiecke und Vierecke: Winkel, Abreißen, Parallele, Diagonale, Ziehen | `daten/winkelsumme.js` |
| `konstruktion` | Lineal, Zirkel, Geodreieck, Planfigur, alles in cm | `daten/dreieck-sss.js` |
| `zuordnung` | Dinge mit Preis, gerecht verteilen, Wertetabelle mit Pfeilen, Dreisatz-Treppe, Graph | `daten/proportional.js` |
| `streifen` | Prozentstreifen mit Feldern, Prozent oben, Werte unten, Fachwörter, Dreisatz-Treppe, auch über 100 % | `daten/prozentwert.js` |
| `waage` | Waage mit Säckchen und Würfeln, kippt nach Gewicht, Gruppen bilden, Gleichungszeilen mit Rechenbefehl | `daten/gleichungen-waage.js` |

Mitmach-Aufgaben: `wahl`, `zahl`, `ordne` (Schritte sortieren) gehen überall; `ziehe`, `tippe` nur bei `figur`; `zirkel`, `winkel` nur bei
`konstruktion`; `setze` (Punkt im Graphen) nur bei `zuordnung`; `punkt` bei `konstruktion` und `zuordnung`;
`faerbe` nur bei `streifen`; `nimm`, `lege` nur bei `waage`. Brüche schreibt man `{7|20}`.
Für andere Themen (z. B. Zahlenstrahl) kommt je eine neue Szene in `index.html` dazu (`SZENEN.<typ>`) und ihre Befehle in `werkzeug/pruefen.py`.
Mit `"weiter": {"id": …, "text": …}` verweist ein Thema am Ende auf das nächste.

## Stimme
Die Sätze sind vorab mit einer freien KI-Stimme erzeugt (kostenlos, einmalig, ohne Dienst oder Plugin) und liegen als MP3 unter
`ton/<thema>/sprecher/`. `ton/<thema>/ton.js` ordnet jedem Text seine Datei zu.
- **Satz geändert?** Dann passt der Text nicht mehr zur Datei, und die Gerätestimme liest diesen Satz. Nichts geht kaputt.
- **Neu vertonen** (Computer mit Python, Node und ffmpeg): `werkzeug/ton_texte.js`, dann `werkzeug/ton_erzeugen.py`. Anleitung oben in der Datei.
- **Lizenzen:** Modell Qwen3-TTS-12Hz-1.7B-Base (Apache 2.0). Die Stimme ist nachgebildet nach Aufnahmen von Thorsten Müller
  (thorsten-voice.de, CC0, `werkzeug/stimmprobe/`). Der Hinweis „Computerstimme (KI-erzeugt)“ auf der Startseite soll bleiben.

## Design
Farben und Grundformen stehen zwischen `DESIGN-ANFANG` und `DESIGN-ENDE` in `index.html`. Sie kommen aus der gemeinsamen Datei
`design/lernweg-design.css` im Projektordner; `werkzeug/pruefen.py` übernimmt Änderungen von dort, wenn die Datei da ist.

## Datenschutz
Es werden keine Eingaben der Kinder gespeichert oder gesendet. Nur Einstellungen (Stimme an/aus, Tempo, Sprache,
Niveau) bleiben im Browser des Geräts. Vorgelesen wird aus fertigen
Tondateien im selben Ordner; dabei geht nichts an andere Dienste. Nur wenn eine Tondatei fehlt, liest die Stimme des Geräts.
Manche Gerätestimmen (Edge, Chrome) erzeugen den Ton auf Servern von Microsoft oder Google; übertragen wird dann nur der Lehrtext.

## Themen
| Thema | Kompetenzen | Üben danach |
|---|---|---|
| Winkelsumme | M78-GE-01.2, M78-GE-08.1 | D2 |
| Dreieck aus drei Seiten (SSS) | M78-GE-05.1, M78-GE-09.1 | D3 |
| Dreieck mit Winkeln (SWS, WSW) | M78-GE-05.1 | D3 |
| Proportionale Zuordnungen | M78-FU-01.1, M78-FU-04.1 | F1 |
| Dreisatz | M78-FU-06.1 | F4 |
| Antiproportionale Zuordnungen | M78-FU-01.1, M78-FU-06.2 | F5 |
| Prozentwert am Prozentstreifen | M78-FU-08.1, M78-FU-08.2, M78-FU-08.3 | P2 |
| Prozentsatz und Grundwert | M78-FU-08.2, M78-FU-08.4 | P3 |
| Gleichungen lösen mit der Waage | M78-AA-09.2 | T4 |

Die Startseite zeigt die Erklärung beim passenden Lernzeit-Paket (`const ERK=` in `werkzeug/start-vorlage.html`, danach `python3 werkzeug/bau_start.py`).
