/*
  Erklärseite: Prozentwert am Prozentstreifen (Mathe 7, Reihe Prozentrechnung, Teil 1 von 2)
  Aufbau und Niveaus wie in daten/winkelsumme.js (dort ausführlich erklärt).
  Bild-Befehle der Szene "streifen" (Stellen immer in Prozent, 0 bis "max"):
    bild:🎧,60 € · streifen · felder:10 · prozent:alle|30 · prozent-weg[:30] · wert:30,18 € · wert-weg:30 · faerbe:30
    frage:30 (Wert unten als ?) · frage-oben:30 (Prozent oben als ?) · name:G,W,p (Fachwörter) · name-weg
    pfeil:10,30,· 3 (von, nach, Text) · pfeil-weg · tafel:Text · tafel-leer
    satz, satzpfeil, satzwert, saetze-weg (Dreisatz-Treppe wie in daten/proportional.js)
  Mitmach-Typ dazu: "faerbe" (Streifen bis "soll" Prozent färben)
*/
window.ERK = {
  "id": "prozentwert",
  "titel": "Prozentwert am Prozentstreifen",
  "fach": "Mathe 7 · Prozentrechnung",
  "kompetenzen": ["M78-FU-08.1", "M78-FU-08.2", "M78-FU-08.3"],
  "lernzeit": "P2",
  "info": "Wie viel sind 30 % von 60 €? Erst mit Feldern, dann über 1 %. Teil 1 von 2.",
  "dauer": {"L": 6, "B": 10, "S": 11, "E": 13},
  "ziel": {
    "L": "sagen, wie viel Euro 50 %, 25 % und 10 % sind.",
    "B": "[[Grundwert]], [[Prozentwert]] und [[Prozentsatz]] erkennen und den Prozentwert berechnen.",
    "S": "den [[Prozentwert]] mit dem [[Dreisatz]] und in einer Zeile berechnen.",
    "E": "den [[Prozentwert]] sicher berechnen, auch bei mehr als 100 %."
  },
  "ueben": {"link": "../index.html?t=P2", "text": "Jetzt üben (Lernzeit P2)"},
  "weiter": {"id": "prozentsatz-grundwert", "text": "Weiter: Prozentsatz und Grundwert"},
  "schritte": [
    {
      "szene": {"typ": "streifen", "ganz": "60 €"},
      "saetze": [
        {"t": "Ein Kopfhörer kostet 60 €.", "do": ["bild:🎧,60 €"]},
        {"t": "Wir malen den Preis als Streifen.", "do": ["streifen"]},
        "Der ganze Streifen sind 100 %.",
        {"t": "Die Hälfte vom Streifen sind 50 %.", "do": ["felder:2", "faerbe:50", "prozent:50", "frage:50", "wert:50,30 €"]}
      ],
      "mitmach": {
        "typ": "zahl",
        "frage": "Wie viel Euro sind 50 %?",
        "loesung": 30,
        "einheit": "€",
        "hilfen": ["50 % ist die Hälfte. Teile 60 € durch 2."],
        "typisch": [
          {"wert": 50, "text": "50 % sind nicht 50 €. 50 % ist die Hälfte von 60 €."},
          {"wert": 10, "text": "Du hast 60 minus 50 gerechnet. 50 % ist die Hälfte."}
        ],
        "weg": "60 : 2 = 30. 50 % sind 30 €.",
        "gut": "50 % ist die Hälfte. Die Hälfte von 60 € sind 30 €."
      }
    },
    {
      "saetze": [
        {"t": "Jetzt teilen wir den Streifen in 10 gleich große Felder.", "do": ["faerbe:0", "wert-weg:50", "prozent-weg", "felder:10"]},
        {"t": "Jedes Feld sind 10 %.", "do": ["prozent:alle", "faerbe:10", "frage:10", "wert:10,6 €"]}
      ],
      "mitmach": {
        "typ": "zahl",
        "frage": "Wie viel Euro sind 10 %?",
        "loesung": 6,
        "einheit": "€",
        "hilfen": ["Teile 60 € in 10 gleich große Teile.", "Rechne 60 : 10."],
        "typisch": [
          {"wert": 10, "text": "10 ist die Zahl der Felder. Wie viel Euro passen in ein Feld?"},
          {"wert": 50, "text": "Du hast 60 minus 10 gerechnet. Teile 60 € durch 10."}
        ],
        "weg": "60 : 10 = 6. 10 % sind 6 €.",
        "gut": "60 € durch 10 sind 6 €. In jedem Feld sind 6 €."
      }
    },
    {
      "saetze": ["Heute wird der Kopfhörer 30 % billiger."],
      "mitmach": {
        "typ": "faerbe",
        "frage": "Färbe 30 % vom Streifen.",
        "soll": 30,
        "schritt": 10,
        "hilfen": ["Ein Feld sind 10 %. Zähle die Felder: 10, 20, 30."],
        "weg": "3 Felder sind 30 %.",
        "gut": "3 Felder sind 30 %."
      }
    },
    {
      "saetze": [{"t": "In einem Feld sind 6 €. Du brauchst 3 Felder.", "do": ["frage:30", "wert:30,18 €", "pfeil:10,30,· 3"]}],
      "mitmach": {
        "typ": "zahl",
        "frage": "Wie viel Euro sparst du?",
        "loesung": 18,
        "einheit": "€",
        "hilfen": ["Rechne 3 · 6."],
        "typisch": [
          {"wert": 30, "text": "30 ist die Prozentzahl. Rechne die Euro in 3 Feldern aus."},
          {"wert": 9, "text": "Du hast 6 plus 3 gerechnet. Es sind 3 Felder mit je 6 €."},
          {"wert": 42, "text": "42 € bezahlst du noch. Gefragt ist, was du sparst."}
        ],
        "weg": "3 · 6 = 18. 30 % von 60 € sind 18 €.",
        "gut": "30 % von 60 € sind 18 €."
      }
    },
    {
      "nur": ["L"],
      "szene": {"typ": "streifen", "ganz": "16 €"},
      "saetze": [
        {"t": "Ein Buch kostet 16 €.", "do": ["bild:📘,16 €", "streifen"]},
        {"t": "Der Streifen hat jetzt 4 gleich große Felder.", "do": ["felder:4"]},
        {"t": "Ein Feld ist ein Viertel. Das sind 25 %.", "do": ["faerbe:25", "prozent:25", "frage:25", "wert:25,4 €"]}
      ],
      "mitmach": {
        "typ": "zahl",
        "frage": "Wie viel Euro sind 25 %?",
        "loesung": 4,
        "einheit": "€",
        "hilfen": ["Teile 16 € in 4 gleich große Teile."],
        "typisch": [
          {"wert": 25, "text": "25 ist die Prozentzahl. Teile 16 € durch 4."},
          {"wert": 8, "text": "8 € ist die Hälfte. Ein Viertel ist noch weniger."},
          {"wert": 12, "text": "Du hast 16 minus 4 gerechnet. Teile 16 € durch 4."}
        ],
        "weg": "16 : 4 = 4. 25 % sind 4 €.",
        "gut": "25 % ist ein Viertel. Ein Viertel von 16 € sind 4 €."
      }
    },
    {
      "nur": ["L"],
      "art": "merke",
      "szene": {"typ": "streifen", "zeige": ["streifen", "felder:4", "prozent:25,50", "faerbe:100"]},
      "saetze": [
        "100 % ist alles.",
        {"t": "50 % ist die Hälfte.", "do": ["faerbe:50"]},
        {"t": "25 % ist ein Viertel.", "do": ["faerbe:25"]},
        {"t": "10 % ist eins von 10 gleich großen Feldern.", "do": ["prozent-weg", "felder:10", "prozent:10", "faerbe:10"]}
      ]
    },
    {
      "nur": ["L"],
      "szene": {"typ": "streifen", "ganz": "80 €"},
      "saetze": [
        {
          "t": "Jetzt du: Eine Klasse hat 80 € gesammelt. 10 % davon bekommt das Tierheim.",
          "do": ["bild:🐶,80 €", "streifen", "felder:10", "faerbe:10", "prozent:10", "frage:10", "wert:10,8 €"]
        }
      ],
      "mitmach": {
        "typ": "zahl",
        "frage": "Wie viel Euro bekommt das Tierheim?",
        "loesung": 8,
        "einheit": "€",
        "hilfen": ["Teile 80 € in 10 gleich große Teile."],
        "typisch": [
          {"wert": 10, "text": "10 ist die Prozentzahl. Teile 80 € durch 10."},
          {"wert": 70, "text": "Du hast 80 minus 10 gerechnet. 10 % sind nicht 10 €."}
        ],
        "weg": "80 : 10 = 8. Das Tierheim bekommt 8 €.",
        "gut": "10 % von 80 € sind 8 €."
      }
    },
    {
      "nur": ["B", "S", "E"],
      "szene": {
        "typ": "streifen",
        "ganz": "60 €",
        "zeige": ["bild:🎧,60 €", "streifen", "felder:10", "prozent:alle", "faerbe:30", "wert:10,6 €", "wert:30,18 €"]
      },
      "saetze": [
        {"t": "Für diese drei Zahlen gibt es Namen.", "do": ["pfeil-weg", "wert-weg:10", "prozent-weg", "prozent:30"]},
        {"t": "Das Ganze heißt [[Grundwert]]. Hier sind es 60 €.", "do": ["name:G"]},
        {"t": "Der Teil heißt [[Prozentwert]]. Hier sind es 18 €.", "do": ["name:W"]},
        {"t": "Die Zahl mit dem Prozentzeichen heißt [[Prozentsatz]]. Hier sind es 30 %.", "do": ["name:p"]}
      ]
    },
    {
      "nur": ["B", "S", "E"],
      "szene": {"typ": "streifen", "ganz": "80 Kinder"},
      "saetze": [{"t": "Im Chor singen 80 Kinder. 20 % davon spielen Klavier. Das sind 16 Kinder.", "do": ["bild:🎹"]}],
      "mitmach": {
        "typ": "wahl",
        "frage": "Was ist hier der Grundwert?",
        "optionen": ["80 Kinder", "16 Kinder", "20 %"],
        "richtig": 0,
        "falsch": ["", "16 Kinder ist nur ein Teil vom Chor. Das ist der Prozentwert.", "20 % hat das Prozentzeichen. Das ist der Prozentsatz."],
        "hilfen": ["Der Grundwert ist das Ganze. Wie viele Kinder sind es insgesamt?"],
        "gut": "Der ganze Chor sind 80 Kinder. Das sind 100 %.",
        "ende": ["streifen", "felder:10", "faerbe:20", "prozent:20", "wert:20,16 Kinder", "name:G,W,p"]
      }
    },
    {
      "nur": ["B", "S", "E"],
      "art": "merke",
      "szene": {"typ": "streifen", "ganz": "60 €", "zeige": ["streifen", "felder:10", "faerbe:30", "prozent:30", "wert:30,18 €", "name:G,W,p"]},
      "saetze": ["Der Grundwert ist das Ganze. Das sind 100 %.", "Der Prozentwert ist der Teil.", "Der Prozentsatz hat das Prozentzeichen."]
    },
    {
      "nur": ["B", "S", "E"],
      "szene": {"typ": "streifen", "ganz": "500 Tiere"},
      "saetze": [
        {"t": "Ein Zoo hat 500 Tiere. 12 % davon sind Vögel.", "do": ["bild:🦜", "streifen", "felder:10", "faerbe:12", "prozent:12"]},
        "12 % passt nicht genau auf die Felder.",
        {"t": "Darum rechnen wir zuerst aus, wie viel 1 % ist.", "do": ["satz:100 %,500 Tiere", "satz:1 %,?", "satzpfeil:1,: 100"]}
      ],
      "mitmach": {
        "typ": "zahl",
        "frage": "Wie viele Tiere sind 1 %?",
        "loesung": 5,
        "einheit": "Tiere",
        "hilfen": ["Teile 500 durch 100."],
        "typisch": [
          {"wert": 50, "text": "50 Tiere sind 10 %. Teile 500 durch 100, nicht durch 10."},
          {"wert": 400, "text": "Du hast 500 minus 100 gerechnet. Teile 500 durch 100."}
        ],
        "weg": "500 : 100 = 5. 1 % sind 5 Tiere.",
        "gut": "500 durch 100 sind 5.",
        "ende": ["satzwert:2,5 Tiere"]
      }
    },
    {
      "nur": ["B", "S", "E"],
      "saetze": [
        {
          "t": "Jetzt brauchen wir 12 %. Das ist 12-mal so viel wie 1 %. So ein Rechenweg heißt [[Dreisatz]].",
          "do": ["satz:12 %,?", "satzpfeil:2,· 12", "frage:12", "wert:12,60 Tiere"]
        }
      ],
      "mitmach": {
        "typ": "zahl",
        "frage": "Wie viele Vögel leben im Zoo?",
        "loesung": 60,
        "einheit": "Vögel",
        "hilfen": ["1 % sind 5 Tiere. Rechne 12 · 5."],
        "typisch": [
          {"wert": 17, "text": "Du hast 5 plus 12 gerechnet. Rechne 12 mal 5."},
          {"wert": 12, "text": "12 ist die Prozentzahl. Rechne 12 mal 5."},
          {"wert": 6000, "text": "Du hast vergessen, durch 100 zu teilen."}
        ],
        "weg": "12 · 5 = 60. 12 % sind 60 Tiere.",
        "gut": "12 % von 500 Tieren sind 60 Tiere.",
        "ende": ["satzwert:3,60 Tiere"]
      }
    },
    {
      "nur": ["S", "E"],
      "saetze": [
        {"t": "Das geht auch in einer Zeile. 12 % sind 12 Hundertstel.", "do": ["saetze-weg", "tafel:500 · {12|100} = 60"]},
        {"t": "12 % ist dasselbe wie 0,12. Im Taschenrechner tippst du 500 · 0,12.", "do": ["tafel:500 · 0,12 = 60"]},
        {"t": "Als Formel schreiben wir das so.", "do": ["tafel-leer", "tafel:W = G · {p|100}"]}
      ]
    },
    {
      "nur": ["B", "S", "E"],
      "art": "merke",
      "szene": {
        "typ": "streifen",
        "ganz": "500 Tiere",
        "zeige": ["satz:100 %,500 Tiere", "satz:1 %,5 Tiere", "satz:12 %,60 Tiere", "satzpfeil:1,: 100", "satzpfeil:2,· 12"]
      },
      "saetze": {
        "B": ["Rechne zuerst aus, wie viel 1 % ist: Teile durch 100.", "Dann rechnest du mal die Prozentzahl."],
        "S": ["Prozentwert gesucht? Teile den Grundwert durch 100. Rechne dann mal die Prozentzahl.", "In einer Zeile: 12 % von 500 sind 500 · 0,12 = 60."]
      }
    },
    {
      "nur": ["B"],
      "szene": {"typ": "streifen", "ganz": "200 Plätze"},
      "saetze": [
        {
          "t": "Jetzt du: Ein Parkhaus hat 200 Plätze. 45 % davon sind frei.",
          "do": ["bild:🅿️", "streifen", "felder:10", "faerbe:45", "prozent:45", "frage:45", "wert:45,90 Plätze"]
        }
      ],
      "mitmach": {
        "typ": "zahl",
        "frage": "Wie viele Plätze sind frei?",
        "loesung": 90,
        "einheit": "Plätze",
        "hilfen": ["Rechne zuerst 1 % aus: 200 : 100.", "1 % sind 2 Plätze. Rechne 45 · 2."],
        "typisch": [
          {"wert": 45, "text": "45 ist die Prozentzahl. Rechne zuerst 1 % aus."},
          {"wert": 155, "text": "Du hast 200 minus 45 gerechnet. 45 % sind nicht 45 Plätze."},
          {"wert": 110, "text": "110 Plätze sind besetzt. Gefragt sind die freien Plätze."}
        ],
        "weg": "200 : 100 = 2. 45 · 2 = 90. Es sind 90 Plätze frei.",
        "gut": "45 % von 200 Plätzen sind 90 Plätze."
      }
    },
    {
      "nur": ["S", "E"],
      "szene": {"typ": "streifen", "ganz": "150 min"},
      "saetze": [
        {
          "t": "Jetzt du: Eine Sendung dauert 150 Minuten. 8 % davon sind Werbung.",
          "do": ["bild:📺", "streifen", "felder:10", "faerbe:8", "prozent:8", "frage:8", "wert:8,12 min"]
        },
        "Überlege zuerst: 10 % wären 15 Minuten. Es muss also etwas weniger sein."
      ],
      "mitmach": {
        "typ": "zahl",
        "frage": "Wie viele Minuten Werbung sind das?",
        "loesung": 12,
        "einheit": "min",
        "hilfen": ["Rechne zuerst 1 % aus: 150 : 100.", "1 % sind 1,5 Minuten. Rechne 8 · 1,5."],
        "typisch": [
          {"wert": 8, "text": "8 ist die Prozentzahl. Rechne 8 % von 150 aus."},
          {"wert": 15, "text": "15 Minuten sind 10 %. Du brauchst nur 8 %."},
          {"wert": 120, "text": "Du hast mit 0,8 gerechnet. 8 % ist 0,08."},
          {"wert": 1200, "text": "Du hast vergessen, durch 100 zu teilen."}
        ],
        "weg": "150 : 100 = 1,5. 8 · 1,5 = 12. Es sind 12 Minuten.",
        "gut": "150 · 0,08 = 12. Das passt zum Überschlag."
      }
    },
    {
      "nur": ["B", "S", "E"],
      "szene": {"typ": "streifen", "ganz": "200 €", "zeige": ["bild:💬"]},
      "saetze": ["Tom sagt: „12 % sind immer 12 €.“"],
      "mitmach": {
        "typ": "wahl",
        "frage": "Hat Tom recht?",
        "optionen": ["Ja, denn 12 % sind immer 12 €.", "Nein, denn es kommt auf den Grundwert an."],
        "richtig": 1,
        "falsch": ["Prüfe es mit 200 €: 1 % sind 2 €. Wie viel sind dann 12 %?", ""],
        "hilfen": ["Wie viel sind 12 % von 100 €? Und wie viel sind 12 % von 200 €?"],
        "gut": "12 % von 100 € sind 12 €. 12 % von 200 € sind aber 24 €.",
        "ende": ["streifen", "faerbe:12", "prozent:12", "wert:12,24 €"]
      }
    },
    {
      "nur": ["E"],
      "szene": {"typ": "streifen", "ganz": "80 Kinder", "max": 150},
      "saetze": [
        {"t": "Letztes Jahr waren 80 Kinder in der Kletter-AG. Das sind 100 %.", "do": ["bild:🧗", "streifen", "felder:10", "faerbe:100"]},
        {"t": "Dieses Jahr sind es 150 % davon. Der Streifen wird länger.", "do": ["prozent:150", "faerbe:150", "frage:150", "wert:150,120 Kinder"]}
      ],
      "mitmach": {
        "typ": "zahl",
        "frage": "Wie viele Kinder sind es dieses Jahr?",
        "loesung": 120,
        "einheit": "Kinder",
        "hilfen": ["50 % sind 40 Kinder. Die 100 % gehören auch noch dazu."],
        "typisch": [
          {"wert": 40, "text": "40 Kinder sind nur 50 %. Die 100 % gehören auch noch dazu."},
          {"wert": 230, "text": "Du hast 80 plus 150 gerechnet. 150 % sind nicht 150 Kinder."}
        ],
        "weg": "80 · 1,5 = 120. Es sind 120 Kinder.",
        "gut": "80 · 1,5 = 120. Mehr als 100 % heißt: mehr als der Grundwert."
      }
    },
    {
      "nur": ["E"],
      "szene": {"typ": "streifen", "zeige": ["bild:🤔"]},
      "saetze": ["Zum Knobeln: Rechne beide Prozentwerte aus und vergleiche."],
      "mitmach": {
        "typ": "wahl",
        "frage": "Was ist mehr: 40 % von 25 € oder 25 % von 40 €?",
        "optionen": ["40 % von 25 €", "25 % von 40 €", "Beides ist gleich viel."],
        "richtig": 2,
        "falsch": ["Rechne auch 25 % von 40 € aus. Das ist ein Viertel.", "Rechne auch 40 % von 25 € aus: 25 · 0,40."],
        "hilfen": ["Ein Viertel von 40 € ist leicht. Rechne dann 25 · 0,40."],
        "gut": "Beides sind 10 €. Du rechnest beide Male 25 mal 40 durch 100.",
        "ende": ["tafel:25 · {40|100} = 10", "tafel:40 · {25|100} = 10"]
      }
    }
  ],
  "zusammenfassung": {
    "L": ["50 % ist die Hälfte.", "25 % ist ein Viertel.", "Bei 10 % teilst du durch 10."],
    "B": ["Der Grundwert ist das Ganze. Das sind 100 %.", "Der Prozentwert ist der Teil.", "Rechne zuerst auf 1 %, dann mal die Prozentzahl."],
    "S": [
      "Der Grundwert ist das Ganze, der Prozentwert ist der Teil.",
      "Rechne zuerst auf 1 %, dann mal die Prozentzahl.",
      "In einer Zeile: 12 % von 500 sind 500 · 0,12."
    ],
    "E": [
      "Der Grundwert ist das Ganze, der Prozentwert ist der Teil.",
      "In einer Zeile: 12 % von 500 sind 500 · 0,12.",
      "Mehr als 100 % heißt: mehr als der Grundwert."
    ]
  }
};
