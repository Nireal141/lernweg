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
| `../daten/glossar.js` | Wortspeicher des LernWeg (Bild, Erklärung, Übersetzung en/ru/tr/ar) |

## Neues Thema ohne Claude
1. `daten/winkelsumme.js` kopieren, umbenennen (z. B. `daten/nebenwinkel.js`), `id` anpassen.
2. Texte im Editor ändern. Das Format steht oben in der Datei.
3. `python3 werkzeug/pruefen.py` ausführen (zeigt Fehler, baut die Themenliste).
4. Im Browser öffnen: `index.html?t=nebenwinkel`.

Die Bild-Szene kann bisher Dreiecke und Vierecke (Winkel, Abreißen, Parallele, Diagonale, Ziehen).
Für andere Themen (z. B. Prozentstreifen, Zahlenstrahl, Graphen) kommt je eine neue Szene in `index.html` dazu.

## Datenschutz
Es werden keine Eingaben der Kinder gespeichert oder gesendet. Nur Einstellungen (Stimme an/aus, Tempo, Sprache,
Niveau) bleiben im Browser des Geräts. Die Vorlesestimme ist die kostenlose Sprachausgabe des Browsers.
Hinweis: Manche „Natural/Online“-Stimmen (Edge, Chrome) erzeugen die Sprache auf Servern von Microsoft bzw. Google.
Dabei wird nur der Lehrtext der Seite übertragen, nie etwas von den Kindern.

Kompetenzen: Winkelsumme = M78-GE-01.2, M78-GE-08.1. Üben danach: Lernzeit-Paket D2.
