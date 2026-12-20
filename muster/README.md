# Muster: neue LernWeg-Startseite (installierbar)

- `start.html` – Muster der neuen Startseite: „Heute für dich“ (ein Knopf), Lernpfad mit Stand je Thema, Lerncode nur beim ersten Mal, Freigabe-Code, Meine Codes, Vorlesen, große Schrift, dunkler Modus.
- Teilt Einstellungen und Fortschritt mit `index.html` (`lz7-prefs`, `lz7-stat`, `lz7-frei`, `lz7-hist`). „Los geht's“ öffnet `index.html?t=<Thema>` mit allem vorausgewählt.
- **Nicht von Hand ändern:** Vorlage ist `start-vorlage.html`, danach `py muster/werkzeug/bau_start.py` (liest die Themenliste aus `index.html`).
- Installierbar (PWA): `manifest.webmanifest`, `sw.js` (offline), `icons/` im Hauptordner. Nur über https (GitHub Pages) oder localhost aktiv.
- Hinweis iPad: Die installierte App speichert getrennt von Safari. Kinder sollten danach nur noch über das Symbol starten.
