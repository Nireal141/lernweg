/*
  Erklärseite: Dreisatz bei proportionalen Zuordnungen (Mathe 7, Reihe Zuordnungen)
  Aufbau und Niveaus wie in daten/winkelsumme.js, Bild-Befehle der Szene "zuordnung" wie in daten/proportional.js.
*/
window.ERK = {
  "id": "dreisatz",
  "titel": "Dreisatz: erst 1, dann viele",
  "fach": "Mathe 7 · Zuordnungen",
  "kompetenzen": ["M78-FU-06.1"],
  "lernzeit": "F4",
  "info": "In drei Schritten zum richtigen Preis.",
  "dauer": {"L": 4, "B": 6, "S": 7, "E": 8},
  "ziel": {
    "L": "ausrechnen, was 1 Sache kostet, wenn du den Preis für 2 Sachen kennst.",
    "B": "mit dem [[Dreisatz]] ausrechnen, was andere Mengen kosten.",
    "S": "den [[Dreisatz]] auch mit Kommazahlen anwenden und erkennen, wann er nicht passt.",
    "E": "den [[Dreisatz]] geschickt abkürzen und prüfen, ob er zur Aufgabe passt."
  },
  "ueben": {"link": "../index.html?t=F4", "text": "Jetzt üben (Lernzeit F4)"},
  "weiter": {"id": "antiproportional", "text": "Weiter: antiproportional"},

  "schritte": [
    {
      "nur": ["L"],
      "szene": {"typ": "zuordnung"},
      "saetze": [{"t": "2 Bälle kosten zusammen 6 €.", "do": ["dinge:⚽,2,6 €"]}, "Beide Bälle kosten gleich viel."],
      "mitmach": {
        "typ": "zahl",
        "frage": "Wie viel Euro kostet 1 Ball?",
        "loesung": 3, "einheit": "€",
        "hilfen": ["Teile 6 € gerecht auf 2 Bälle auf."],
        "typisch": [{"wert": 6, "text": "6 € kosten beide Bälle zusammen."}, {"wert": 12, "text": "Ein Ball kostet weniger als zwei Bälle. Teile durch 2."}],
        "weg": "6 geteilt durch 2 ist 3.",
        "ende": ["dinge:⚽,1,3 €"],
        "gut": "Ein Ball kostet die Hälfte."
      }
    },
    {
      "nur": ["L"],
      "saetze": [{"t": "Jetzt weißt du: 1 Ball kostet 3 €. Nun kaufst du 4 Bälle.", "do": ["dinge:⚽,4,?"]}],
      "mitmach": {
        "typ": "zahl",
        "frage": "Wie viel Euro kosten 4 Bälle?",
        "loesung": 12, "einheit": "€",
        "hilfen": ["Rechne 3 + 3 + 3 + 3."],
        "typisch": [{"wert": 7, "text": "Du hast 4 plus 3 gerechnet. Jeder Ball kostet aber 3 €."}],
        "weg": "3 + 3 + 3 + 3 = 12. Vier Bälle kosten 12 €.",
        "ende": ["dinge:⚽,4,12 €"],
        "gut": "4 mal 3 € sind 12 €."
      }
    },
    {
      "nur": ["L"],
      "szene": {"typ": "zuordnung", "zeige": ["satz:2 Bälle,6 €"]},
      "saetze": [
        "So schreibst du es auf.",
        {"t": "2 Bälle kosten 6 €. 1 Ball kostet 3 €.", "do": ["satz:1 Ball,3 €", "satzpfeil:1,: 2"]},
        {"t": "4 Bälle kosten 12 €.", "do": ["satz:4 Bälle,12 €", "satzpfeil:2,· 4"]}
      ],
      "mitmach": {
        "typ": "wahl",
        "frage": "Was rechnest du zuerst aus?",
        "optionen": ["den Preis für 1 Ball", "den Preis für 10 Bälle"],
        "richtig": 0,
        "falsch": ["", "Zuerst brauchst du den Preis für 1 Ball."],
        "hilfen": ["Schau auf die mittlere Zeile."],
        "gut": "Erst 1, dann viele."
      }
    },
    {
      "nur": ["B", "S", "E"],
      "szene": {"typ": "zuordnung"},
      "saetze": [
        {"t": "4 Muffins kosten 8 €. Was kosten 7 Muffins?", "do": ["dinge:🧁,4,8 €"]},
        "Verdoppeln hilft hier nicht. 7 ist nicht das Doppelte von 4.",
        "Aber es gibt einen Trick: Wir rechnen zuerst den Preis für *einen* Muffin aus."
      ]
    },
    {
      "nur": ["B", "S", "E"],
      "saetze": [
        {"t": "Satz 1: Was wissen wir? 4 Muffins kosten 8 €.", "do": ["dinge:weg", "satz:4 Muffins,8 €"]},
        {"t": "Satz 2: Wir gehen auf 1 Muffin. Links rechnen wir 4 geteilt durch 4.", "do": ["satz:1 Muffin,?", "satzpfeil:1,: 4"]}
      ],
      "mitmach": {
        "typ": "zahl",
        "frage": "Rechts machst du dasselbe: 8 € geteilt durch 4. Wie viel Euro kostet 1 Muffin?",
        "loesung": 2, "einheit": "€",
        "hilfen": ["Verteile 8 € gleichmäßig auf 4 Muffins."],
        "typisch": [{"wert": 4, "text": "Du hast 8 minus 4 gerechnet oder halbiert. Teile 8 durch 4."}, {"wert": 32, "text": "Ein Muffin kostet weniger als vier Muffins. Hier musst du teilen."}],
        "weg": "8 : 4 = 2. Ein Muffin kostet 2 €.",
        "ende": ["satzwert:2,2 €"],
        "gut": "Ein Muffin kostet 2 €."
      }
    },
    {
      "nur": ["B", "S", "E"],
      "saetze": [{"t": "Satz 3: Jetzt gehen wir auf 7 Muffins. Links rechnen wir 1 mal 7.", "do": ["satz:7 Muffins,?", "satzpfeil:2,· 7"]}],
      "mitmach": {
        "typ": "zahl",
        "frage": "Rechts machst du wieder dasselbe. Wie viel Euro kosten 7 Muffins?",
        "loesung": 14, "einheit": "€",
        "hilfen": ["Ein Muffin kostet 2 €. Rechne 2 € mal 7."],
        "typisch": [{"wert": 9, "text": "Du hast 2 plus 7 gerechnet. Rechne mal."}, {"wert": 56, "text": "Du hast mit 8 € gerechnet. Nimm den Preis für 1 Muffin."}],
        "weg": "2 · 7 = 14. Sieben Muffins kosten 14 €.",
        "ende": ["satzwert:3,14 €"],
        "gut": "7 Muffins kosten 14 €."
      },
      "danach": ["Das waren drei Sätze. Darum heißt der Rechenweg [[Dreisatz]]."]
    },
    {
      "nur": ["B", "S", "E"],
      "art": "merke",
      "saetze": ["Dreisatz: Erst auf 1 teilen, dann auf die gesuchte Zahl malnehmen.", "Links und rechts machst du hier dieselbe Rechnung."]
    },
    {
      "nur": ["B"],
      "szene": {"typ": "zuordnung", "zeige": ["satz:5 Hefte,15 €"]},
      "saetze": ["Jetzt du: 5 Hefte kosten 15 €. Du brauchst 3 Hefte."],
      "mitmach": {
        "typ": "zahl",
        "frage": "Wie viel Euro kosten 3 Hefte?",
        "loesung": 9, "einheit": "€",
        "hilfen": ["Rechne zuerst den Preis für 1 Heft: 15 € : 5.", "Ein Heft kostet 3 €. Rechne jetzt 3 € · 3."],
        "typisch": [{"wert": 3, "text": "3 € kostet ein Heft. Jetzt noch mal 3."}, {"wert": 13, "text": "Du hast 2 abgezogen. Geh zuerst auf 1 Heft."}, {"wert": 5, "text": "Du hast 15 durch 3 geteilt. Teile zuerst durch 5, dann hast du den Preis für 1 Heft."}],
        "weg": "15 € : 5 = 3 €. Das kostet 1 Heft. 3 € · 3 = 9 €.",
        "ende": ["satz:1 Heft,3 €", "satzpfeil:1,: 5", "satz:3 Hefte,9 €", "satzpfeil:2,· 3"],
        "gut": "3 Hefte kosten 9 €."
      }
    },
    {
      "nur": ["S", "E"],
      "szene": {"typ": "zuordnung", "zeige": ["satz:5 Brezeln,4 €"]},
      "saetze": ["Jetzt du: 5 Brezeln kosten 4 €. Du brauchst 8 Brezeln."],
      "mitmach": {
        "typ": "zahl",
        "frage": "Wie viel Euro kosten 8 Brezeln?",
        "loesung": 6.4, "einheit": "€",
        "hilfen": ["Rechne zuerst den Preis für 1 Brezel: 4 € : 5.", "Eine Brezel kostet 0,80 €. Rechne jetzt 0,80 € · 8."],
        "typisch": [{"wert": 0.8, "text": "0,80 € kostet eine Brezel. Jetzt noch mal 8."}, {"wert": 10, "text": "Du hast 5 durch 4 geteilt. Teile den Preis durch die Anzahl: 4 € : 5."}, {"wert": 7, "text": "Du hast 3 dazugezählt. Geh zuerst auf 1 Brezel."}],
        "weg": "4 € : 5 = 0,80 €. Das kostet 1 Brezel. 0,80 € · 8 = 6,40 €.",
        "ende": ["satz:1 Brezel,0,80 €", "satzpfeil:1,: 5", "satz:8 Brezeln,6,40 €", "satzpfeil:2,· 8"],
        "gut": "8 Brezeln kosten 6,40 €."
      }
    },
    {
      "nur": ["E"],
      "szene": {"typ": "zuordnung", "zeige": ["satz:6 Flaschen,4,80 €"]},
      "saetze": [
        "Manchmal geht es schneller, ohne auf 1 zu gehen: 6 Flaschen kosten 4,80 €. Was kosten 9 Flaschen?",
        {"t": "6 und 9 sind beide durch 3 teilbar. Also gehen wir auf 3 Flaschen: Das ist die Hälfte von 6.", "do": ["satz:3 Flaschen,2,40 €", "satzpfeil:1,: 2", "satz:9 Flaschen,?", "satzpfeil:2,· 3"]}
      ],
      "mitmach": {
        "typ": "zahl",
        "frage": "Wie viel Euro kosten 9 Flaschen?",
        "loesung": 7.2, "einheit": "€",
        "hilfen": ["Rechne 2,40 € · 3."],
        "typisch": [{"wert": 14.4, "text": "Du hast 4,80 € mal 3 gerechnet. Nimm den Preis für 3 Flaschen."}],
        "weg": "2,40 € · 3 = 7,20 €.",
        "ende": ["satzwert:3,7,20 €"],
        "gut": "Der Zwischenschritt muss nicht immer 1 sein."
      }
    },
    {
      "nur": ["B", "S", "E"],
      "ohneBild": true,
      "saetze": ["Achtung, Falle: Dieser Dreisatz passt nicht immer."],
      "mitmach": {
        "typ": "wahl",
        "frage": "3 T-Shirts trocknen auf der Leine in 2 Stunden. Wie lange brauchen 6 T-Shirts?",
        "optionen": ["1 Stunde", "2 Stunden", "4 Stunden"],
        "richtig": 1,
        "falsch": ["Trocknen mehr T-Shirts schneller? Stell dir die Leine vor.", "", "Die T-Shirts hängen gleichzeitig auf der Leine. Sie warten nicht aufeinander."],
        "hilfen": ["Alle T-Shirts hängen gleichzeitig in der Sonne."],
        "gut": "Alle trocknen gleichzeitig. Frage dich immer zuerst: Wird es beim Doppelten wirklich doppelt so viel?"
      }
    }
  ],

  "zusammenfassung": {
    "L": ["Rechne zuerst aus, was 1 Sache kostet.", "Dann rechnest du mal."],
    "B": ["1. Aufschreiben, was du weißt.", "2. Auf 1 gehen: teilen.", "3. Auf die gesuchte Zahl gehen: malnehmen."],
    "S": ["1. Aufschreiben, was du weißt.", "2. Auf 1 gehen: teilen.", "3. Auf die gesuchte Zahl gehen: malnehmen.", "Dieser Dreisatz passt nur, wenn die Zuordnung proportional ist."],
    "E": ["Links und rechts machst du hier dieselbe Rechnung.", "Der Zwischenschritt muss nicht 1 sein. Suche eine Zahl, die gut passt.", "Dieser Dreisatz passt nur, wenn die Zuordnung proportional ist."]
  }
};
