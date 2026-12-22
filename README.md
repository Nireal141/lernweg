# LernWeg Mathe 7

Online: https://nireal141.github.io/lernweg/ (läuft ohne Konto, Fortschritt bleibt auf dem Gerät).

- `start.html` – Startseite für die Kinder (Heute für dich, Lernpfad, Meine Codes). **Nicht von Hand ändern:** Quelle ist `werkzeug/start-vorlage.html`, danach `py werkzeug/bau_start.py` (liest die Themenliste aus `index.html`).
- `index.html` – Übungsseite (Lernzeit). Ohne Zusatz in der Adresse leitet sie zur Startseite.
- `lehrer.html` – Freigabe der Themen für die Lehrkraft, erzeugt Links auf `start.html?f=…`.
- `daten/` – Aufgaben je Paket, `daten/glossar.js` Wortspeicher.
- Als App installierbar: `manifest.webmanifest`, `sw.js` (offline; bei größeren Änderungen `VERSION` hochzählen), `icons/`.
- iPad: Die installierte App speichert getrennt von Safari. Kinder geben den Lerncode dort einmal neu ein und starten danach nur noch über das Symbol.
