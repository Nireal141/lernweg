/*
  Erklärseite: Prozentsatz und Grundwert (Mathe 7, Reihe Prozentrechnung, Teil 2 von 2)
  Aufbau und Niveaus wie in daten/winkelsumme.js, Bild-Befehle der Szene "streifen" wie in daten/prozentwert.js.
*/
window.ERK = {
  "id": "prozentsatz-grundwert",
  "titel": "Prozentsatz und Grundwert",
  "fach": "Mathe 7 · Prozentrechnung",
  "kompetenzen": ["M78-FU-08.2", "M78-FU-08.4"],
  "lernzeit": "P3",
  "info": "Wie viel Prozent sind das? Und wie viel ist das Ganze? Teil 2 von 2.",
  "dauer": {"L": 5, "B": 9, "S": 10, "E": 11},
  "ziel": {
    "L": "sagen, wie viel Prozent gefärbt sind, und das Ganze finden.",
    "B": "[[Prozentsatz]] und [[Grundwert]] am Streifen berechnen.",
    "S": "[[Prozentsatz]] und [[Grundwert]] berechnen und eine [[Probe]] machen.",
    "E": "entscheiden, was gesucht ist, und auch den alten Preis vor einer Erhöhung berechnen."
  },
  "ueben": {"link": "../index.html?t=P3", "text": "Jetzt üben (Lernzeit P3)"},
  "schritte": [
    {
      "nur": ["L"],
      "szene": {"typ": "streifen"},
      "saetze": [
        {"t": "Hier sind 10 Luftballons.", "do": ["bild:🎈,10"]},
        {"t": "Für jeden Ballon malen wir ein Feld.", "do": ["streifen", "felder:10"]},
        {"t": "4 Ballons sind geplatzt.", "do": ["faerbe:40", "frage-oben:40"]}
      ],
      "mitmach": {
        "typ": "zahl",
        "frage": "Wie viel Prozent sind geplatzt?",
        "loesung": 40,
        "einheit": "%",
        "hilfen": ["Ein Feld sind 10 %. Zähle: 10, 20, 30, 40."],
        "typisch": [
          {"wert": 4, "text": "4 ist die Zahl der geplatzten Ballons. Jedes Feld sind 10 %."},
          {"wert": 60, "text": "60 % sind noch ganz. Zähle die gefärbten Felder."}
        ],
        "weg": "4 Felder mit je 10 % sind 40 %.",
        "gut": "4 von 10 sind 40 %.",
        "ende": ["prozent:40"]
      }
    },
    {
      "nur": ["L"],
      "szene": {"typ": "streifen"},
      "saetze": [
        {"t": "Von einem Preis kennst du nur die Hälfte: 50 % sind 7 €.", "do": ["streifen", "felder:2", "faerbe:50", "prozent:50", "wert:50,7 €"]},
        {"t": "Wie viel ist das Ganze?", "do": ["frage:100", "wert:100,14 €"]}
      ],
      "mitmach": {
        "typ": "zahl",
        "frage": "Wie viel Euro sind 100 %?",
        "loesung": 14,
        "einheit": "€",
        "hilfen": ["Das Ganze ist doppelt so viel wie die Hälfte. Rechne 7 + 7."],
        "typisch": [
          {"wert": 7, "text": "7 € ist nur die Hälfte."},
          {"wert": 57, "text": "Du hast 50 plus 7 gerechnet. Verdopple 7 €."},
          {"wert": 100, "text": "100 ist die Prozentzahl. Verdopple 7 €."}
        ],
        "weg": "7 + 7 = 14. Das Ganze sind 14 €.",
        "gut": "2 mal 7 € sind 14 €."
      }
    },
    {
      "nur": ["L"],
      "szene": {"typ": "streifen"},
      "saetze": [
        {
          "t": "Von einem anderen Preis kennst du nur ein Viertel: 25 % sind 5 €.",
          "do": ["streifen", "felder:4", "faerbe:25", "prozent:25", "wert:25,5 €"]
        },
        {"t": "Das Ganze hat 4 solche Felder.", "do": ["frage:100", "wert:100,20 €"]}
      ],
      "mitmach": {
        "typ": "zahl",
        "frage": "Wie viel Euro sind 100 %?",
        "loesung": 20,
        "einheit": "€",
        "hilfen": ["Rechne 5 + 5 + 5 + 5."],
        "typisch": [
          {"wert": 10, "text": "10 € sind 2 Felder. Es sind aber 4 Felder."},
          {"wert": 9, "text": "Du hast 5 plus 4 gerechnet. Rechne 4 mal 5."},
          {"wert": 100, "text": "100 ist die Prozentzahl. Rechne 4 mal 5 €."}
        ],
        "weg": "5 + 5 + 5 + 5 = 20. Das Ganze sind 20 €.",
        "gut": "4 mal 5 € sind 20 €."
      }
    },
    {
      "nur": ["L"],
      "art": "merke",
      "szene": {"typ": "streifen", "zeige": ["streifen", "faerbe:100"]},
      "saetze": [
        "Das Ganze sind immer 100 %.",
        {"t": "Du kennst die Hälfte? Rechne mal 2.", "do": ["felder:2", "faerbe:50", "prozent:50"]},
        {"t": "Du kennst ein Viertel? Rechne mal 4.", "do": ["prozent-weg", "felder:4", "faerbe:25", "prozent:25"]}
      ]
    },
    {
      "nur": ["L"],
      "szene": {"typ": "streifen"},
      "saetze": [{"t": "Jetzt du: 10 % sind 5 €.", "do": ["streifen", "felder:10", "faerbe:10", "prozent:10", "wert:10,5 €", "frage:100", "wert:100,50 €"]}],
      "mitmach": {
        "typ": "zahl",
        "frage": "Wie viel Euro sind 100 %?",
        "loesung": 50,
        "einheit": "€",
        "hilfen": ["100 % sind 10 Felder. In jedem Feld sind 5 €."],
        "typisch": [{"wert": 15, "text": "Du hast 10 plus 5 gerechnet. Rechne 10 mal 5."}, {"wert": 100, "text": "100 ist die Prozentzahl. Rechne 10 mal 5 €."}],
        "weg": "10 · 5 = 50. Das Ganze sind 50 €.",
        "gut": "10 mal 5 € sind 50 €."
      }
    },
    {
      "nur": ["B", "S", "E"],
      "szene": {"typ": "streifen", "ganz": "20 Kinder"},
      "saetze": [
        {"t": "In der Theater-AG sind 20 Kinder.", "do": ["bild:🎭", "streifen"]},
        {"t": "7 davon sind neu.", "do": ["felder:20", "faerbe:35", "wert:35,7 Kinder"]},
        {"t": "Wie viel Prozent sind das?", "do": ["frage-oben:35"]}
      ],
      "mitmach": {
        "typ": "wahl",
        "frage": "Was ist gesucht?",
        "optionen": ["der Grundwert", "der Prozentwert", "der Prozentsatz"],
        "richtig": 2,
        "falsch": ["Der Grundwert ist das Ganze. Das sind die 20 Kinder.", "Der Prozentwert ist der Teil. Das sind die 7 Kinder.", ""],
        "hilfen": ["Lies die Frage noch einmal: Fragt sie nach Kindern oder nach Prozent?"],
        "gut": "Gesucht ist, wie viel Prozent 7 von 20 Kindern sind."
      }
    },
    {
      "nur": ["B", "S", "E"],
      "saetze": ["Der Streifen hat 20 Felder, für jedes Kind ein Feld."],
      "mitmach": {
        "typ": "zahl",
        "frage": "Wie viel Prozent ist ein Feld?",
        "loesung": 5,
        "einheit": "%",
        "hilfen": ["Alle 20 Felder zusammen sind 100 %. Rechne 100 : 20."],
        "typisch": [
          {"wert": 20, "text": "20 ist die Zahl der Felder. Teile 100 % durch 20."},
          {"wert": 10, "text": "Bei 10 % hätte der Streifen nur 10 Felder. Zähle: Es sind 20."}
        ],
        "weg": "100 : 20 = 5. Ein Feld sind 5 %.",
        "gut": "100 % durch 20 sind 5 %."
      }
    },
    {
      "nur": ["B", "S", "E"],
      "saetze": [{"t": "7 Felder sind gefärbt. Jedes Feld sind 5 %.", "do": ["frage-oben:35"]}],
      "mitmach": {
        "typ": "zahl",
        "frage": "Wie viel Prozent sind 7 Kinder?",
        "loesung": 35,
        "einheit": "%",
        "hilfen": ["Rechne 7 · 5."],
        "typisch": [{"wert": 7, "text": "7 ist die Zahl der Kinder. Jedes Kind sind 5 %."}, {"wert": 12, "text": "Du hast 7 plus 5 gerechnet. Rechne 7 mal 5."}],
        "weg": "7 · 5 = 35. 7 Kinder sind 35 %.",
        "gut": "7 von 20 Kindern sind 35 %.",
        "ende": ["prozent:35"]
      }
    },
    {
      "nur": ["B", "S", "E"],
      "saetze": {
        "B": [
          {"t": "Als Bruch schreiben wir: 7 von 20.", "do": ["tafel:{7|20}"]},
          {"t": "Wir erweitern mit 5. Dann steht unten 100.", "do": ["tafel-leer", "tafel:{7|20} = {35|100} = 35 %"]},
          "Jetzt kannst du die Prozent ablesen."
        ],
        "S": [
          {"t": "Als Bruch erweitern wir auf Hundertstel.", "do": ["tafel:{7|20} = {35|100} = 35 %"]},
          {"t": "Oder du teilst mit dem Taschenrechner: Teil durch Ganzes.", "do": ["tafel:7 : 20 = 0,35 = 35 %"]},
          "Das klappt auch, wenn du nicht auf Hundertstel erweitern kannst."
        ]
      }
    },
    {
      "nur": ["B", "S", "E"],
      "art": "merke",
      "szene": {"typ": "streifen", "ganz": "20 Kinder", "zeige": ["streifen", "felder:20", "faerbe:35", "prozent:35", "wert:35,7 Kinder", "name:G,W,p"]},
      "saetze": {
        "B": ["Prozentsatz gesucht? Schreibe den Teil und das Ganze als Bruch.", "Erweitere, bis unten 100 steht."],
        "S": ["Prozentsatz gesucht? Rechne Teil durch Ganzes.", "0,35 sind 35 %."]
      }
    },
    {
      "nur": ["B"],
      "szene": {"typ": "streifen", "ganz": "50 Perlen"},
      "saetze": [
        {
          "t": "Jetzt du: In einer Dose sind 50 Perlen. 11 davon sind rot.",
          "do": ["bild:🔴", "streifen", "felder:10", "faerbe:22", "wert:22,11 Perlen", "frage-oben:22"]
        }
      ],
      "mitmach": {
        "typ": "zahl",
        "frage": "Wie viel Prozent der Perlen sind rot?",
        "loesung": 22,
        "einheit": "%",
        "hilfen": ["Schreibe 11 von 50 als Bruch. Mit welcher Zahl kommst du unten auf 100?", "Erweitere mit 2: 11 · 2."],
        "typisch": [
          {"wert": 11, "text": "11 ist die Zahl der roten Perlen. Erweitere den Bruch auf Hundertstel."},
          {"wert": 61, "text": "Du hast 50 plus 11 gerechnet. Schreibe 11 von 50 als Bruch."},
          {"wert": 39, "text": "Du hast 50 minus 11 gerechnet. Schreibe 11 von 50 als Bruch."}
        ],
        "weg": "11 von 50 sind 22 von 100. Das sind 22 %.",
        "gut": "11 von 50 sind 22 von 100.",
        "ende": ["prozent:22", "tafel:{11|50} = {22|100} = 22 %"]
      }
    },
    {
      "nur": ["S", "E"],
      "szene": {"typ": "streifen", "ganz": "45 Fotos"},
      "saetze": [{"t": "Jetzt du: Von 45 Fotos sind 19 unscharf.", "do": ["bild:📷", "streifen", "felder:10", "faerbe:42", "wert:42,19 Fotos", "frage-oben:42"]}],
      "mitmach": {
        "typ": "zahl",
        "frage": "Wie viel Prozent sind das? Runde auf ganze Prozent.",
        "loesung": 42,
        "einheit": "%",
        "hilfen": ["Rechne Teil durch Ganzes: 19 : 45."],
        "typisch": [
          {"wert": 237, "text": "Du hast 45 durch 19 gerechnet. Rechne Teil durch Ganzes."},
          {"wert": 2.37, "text": "Du hast 45 durch 19 gerechnet. Rechne Teil durch Ganzes."},
          {"wert": 0.42, "text": "0,42 ist richtig gerechnet. Wie viel Prozent sind das?"},
          {"wert": 42.2, "text": "Fast fertig. Runde noch auf ganze Prozent."},
          {"wert": 42.22, "text": "Fast fertig. Runde noch auf ganze Prozent."},
          {"wert": 19, "text": "19 ist die Zahl der unscharfen Fotos. Rechne 19 : 45."}
        ],
        "weg": "19 : 45 ist ungefähr 0,42. Das sind 42 %.",
        "gut": "19 : 45 ist ungefähr 0,42.",
        "ende": ["prozent:42", "tafel:19 : 45 ≈ 0,42 = 42 %"]
      }
    },
    {
      "nur": ["B", "S", "E"],
      "szene": {"typ": "streifen"},
      "saetze": [
        {"t": "Ein Spiel wird auf das Handy geladen.", "do": ["bild:📱", "streifen"]},
        {"t": "60 Megabyte sind schon da. Das sind 30 %.", "do": ["felder:10", "faerbe:30", "prozent:30", "wert:30,60 MB"]},
        {"t": "Jetzt fehlt das Ganze, also der [[Grundwert]].", "do": ["frage:100", "wert:100,200 MB"]},
        {"t": "Wir rechnen zuerst aus, wie viel in einem Feld ist.", "do": ["wert:100,?", "pfeil:30,10,: 3", "frage:10", "wert:10,20 MB"]}
      ],
      "mitmach": {
        "typ": "zahl",
        "frage": "Wie viel Megabyte sind 10 %?",
        "loesung": 20,
        "einheit": "MB",
        "hilfen": ["30 % sind 3 Felder. Teile 60 durch 3."],
        "typisch": [
          {"wert": 6, "text": "Du hast 60 durch 10 gerechnet. Die 60 Megabyte sind aber 3 Felder."},
          {"wert": 57, "text": "Du hast 60 minus 3 gerechnet. Teile 60 durch 3."},
          {"wert": 180, "text": "Du hast 60 mal 3 gerechnet. Ein Feld ist weniger, nicht mehr."}
        ],
        "weg": "60 : 3 = 20. 10 % sind 20 Megabyte.",
        "gut": "60 durch 3 sind 20."
      }
    },
    {
      "nur": ["B", "S", "E"],
      "saetze": [{"t": "Der ganze Streifen hat 10 Felder.", "do": ["pfeil-weg", "pfeil:10,100,· 10", "frage:100", "wert:100,200 MB"]}],
      "mitmach": {
        "typ": "zahl",
        "frage": "Wie viel Megabyte hat das ganze Spiel?",
        "loesung": 200,
        "einheit": "MB",
        "hilfen": ["In einem Feld sind 20 Megabyte. Rechne 10 · 20."],
        "typisch": [
          {"wert": 30, "text": "Du hast 20 plus 10 gerechnet. Rechne 10 mal 20."},
          {"wert": 180, "text": "In 3 Feldern sind 60 Megabyte. 180 Megabyte sind erst 9 Felder."},
          {"wert": 18, "text": "Das sind 30 % von 60. Hier sind die 60 aber der Teil, nicht das Ganze."}
        ],
        "weg": "10 · 20 = 200. Das ganze Spiel hat 200 Megabyte.",
        "gut": "100 % sind 200 Megabyte."
      }
    },
    {
      "nur": ["B", "S", "E"],
      "art": "merke",
      "szene": {"typ": "streifen", "ganz": "200 MB", "zeige": ["streifen", "felder:10", "faerbe:30", "prozent:30", "wert:30,60 MB", "name:G,W,p"]},
      "saetze": {
        "B": ["Grundwert gesucht? Rechne zuerst auf 10 % oder auf 1 %.", "Dann rechnest du auf 100 %."],
        "S": ["Grundwert gesucht? Rechne zuerst auf 10 % oder auf 1 %.", "Dann rechnest du auf 100 %. Der Grundwert ist das Ganze."]
      }
    },
    {
      "nur": ["B"],
      "szene": {"typ": "streifen"},
      "saetze": [
        {
          "t": "Jetzt du: Eine Kanne ist zu 25 % voll. Das sind 300 Milliliter.",
          "do": ["bild:🫖", "streifen", "felder:4", "faerbe:25", "prozent:25", "wert:25,300 ml", "frage:100", "wert:100,1200 ml"]
        }
      ],
      "mitmach": {
        "typ": "zahl",
        "frage": "Wie viel Milliliter passen in die Kanne?",
        "loesung": 1200,
        "einheit": "ml",
        "hilfen": ["Wie oft passen 25 % in 100 %?", "25 % passen 4-mal in 100 %. Rechne 4 · 300."],
        "typisch": [
          {"wert": 75, "text": "75 Milliliter sind 25 % von 300. Die 300 Milliliter sind aber der Teil, nicht das Ganze."},
          {"wert": 400, "text": "Du hast 300 plus 100 gerechnet. Rechne 4 mal 300."},
          {"wert": 325, "text": "Du hast 300 plus 25 gerechnet. Rechne 4 mal 300."}
        ],
        "weg": "4 · 300 = 1200. In die Kanne passen 1200 Milliliter.",
        "gut": "4 mal 300 Milliliter sind 1200 Milliliter."
      }
    },
    {
      "nur": ["S", "E"],
      "szene": {"typ": "streifen"},
      "saetze": [
        {"t": "Ein Tank ist zu 35 % voll. Das sind 28 Liter.", "do": ["bild:🛢️", "streifen", "felder:10", "faerbe:35", "prozent:35", "wert:35,28 l"]},
        {"t": "Hier rechnen wir auf 1 %.", "do": ["satz:35 %,28 l", "satz:1 %,?", "satzpfeil:1,: 35"]}
      ],
      "mitmach": {
        "typ": "zahl",
        "frage": "Wie viel Liter sind 1 %?",
        "loesung": 0.8,
        "einheit": "l",
        "hilfen": ["Rechne 28 : 35."],
        "typisch": [
          {"wert": 1.25, "text": "Du hast 35 durch 28 gerechnet. Teile die 28 Liter durch 35."},
          {"wert": 0.28, "text": "Du hast durch 100 geteilt. 28 Liter sind aber 35 %."}
        ],
        "weg": "28 : 35 = 0,8. 1 % sind 0,8 Liter.",
        "gut": "28 durch 35 sind 0,8.",
        "ende": ["satzwert:2,0,8 l"]
      }
    },
    {
      "nur": ["S", "E"],
      "saetze": [{"t": "Jetzt noch auf 100 %.", "do": ["satz:100 %,?", "satzpfeil:2,· 100", "frage:100", "wert:100,80 l"]}],
      "mitmach": {
        "typ": "zahl",
        "frage": "Wie viel Liter passen in den Tank?",
        "loesung": 80,
        "einheit": "l",
        "hilfen": ["Rechne 0,8 · 100."],
        "typisch": [
          {"wert": 8, "text": "Du hast mal 10 gerechnet. Rechne mal 100."},
          {"wert": 9.8, "text": "Das sind 35 % von 28 Litern. Die 28 Liter sind aber der Teil, nicht das Ganze."}
        ],
        "weg": "0,8 · 100 = 80. In den Tank passen 80 Liter.",
        "gut": "100 % sind 80 Liter.",
        "ende": ["satzwert:3,80 l"]
      },
      "danach": [{"t": "Wir machen die [[Probe]]: 35 % von 80 Litern sind 28 Liter. Das stimmt.", "do": ["tafel:80 · 0,35 = 28 ✓"]}]
    },
    {
      "nur": ["E"],
      "szene": {"typ": "streifen", "max": 130},
      "saetze": [
        {
          "t": "Ein Paar Inliner wird 30 % teurer. Es kostet jetzt 91 €.",
          "do": ["bild:🛼", "streifen", "felder:10", "faerbe:130", "prozent:130", "wert:130,91 €"]
        },
        {"t": "Der alte Preis ist der Grundwert. Die 91 € sind also 130 %.", "do": ["frage:100", "wert:100,70 €"]}
      ],
      "mitmach": {
        "typ": "zahl",
        "frage": "Wie viel Euro haben die Inliner vorher gekostet?",
        "loesung": 70,
        "einheit": "€",
        "hilfen": ["91 € sind 130 %. Das sind 13 Felder.", "Ein Feld: 91 : 13 = 7. Rechne nun auf 10 Felder."],
        "typisch": [
          {"wert": 63.7, "text": "Du hast 30 % von 91 € abgezogen. Die 30 % gehören aber zum alten Preis."},
          {"wert": 61, "text": "Du hast 91 minus 30 gerechnet. 30 % sind nicht 30 €."},
          {"wert": 7, "text": "7 € sind 10 %. Rechne noch auf 100 %."}
        ],
        "weg": "91 : 13 = 7. 7 · 10 = 70. Vorher haben sie 70 € gekostet.",
        "gut": "91 : 1,3 = 70. Probe: 30 % von 70 € sind 21 €. 70 + 21 = 91."
      }
    },
    {
      "nur": ["B", "S", "E"],
      "szene": {"typ": "streifen"},
      "saetze": [{"t": "Im Café sind 24 Tische besetzt. Das sind 80 % aller Tische. Wie viele Tische gibt es?", "do": ["bild:☕"]}],
      "mitmach": {
        "typ": "wahl",
        "frage": "Was ist hier gesucht?",
        "optionen": ["der Grundwert", "der Prozentwert", "der Prozentsatz"],
        "richtig": 0,
        "falsch": ["", "Der Prozentwert ist der Teil. Das sind die 24 besetzten Tische.", "Der Prozentsatz ist schon da: 80 %."],
        "hilfen": ["Gesucht sind alle Tische. Ist das der Teil oder das Ganze?"],
        "gut": "Gesucht ist das Ganze. Es sind 30 Tische.",
        "ende": ["streifen", "felder:10", "faerbe:80", "prozent:80", "wert:80,24 Tische", "wert:100,30 Tische"]
      }
    }
  ],
  "zusammenfassung": {
    "L": ["Das Ganze sind 100 %.", "Die Hälfte sind 50 %. Rechne mal 2.", "Ein Viertel sind 25 %. Rechne mal 4."],
    "B": [
      "Überlege zuerst: Was ist gesucht?",
      "Prozentsatz: Schreibe Teil und Ganzes als Bruch. Erweitere auf 100.",
      "Grundwert: Rechne zuerst auf 10 % oder 1 %, dann auf 100 %."
    ],
    "S": [
      "Überlege zuerst: Was ist gesucht?",
      "Prozentsatz: Rechne Teil durch Ganzes.",
      "Grundwert: Rechne zuerst auf 10 % oder 1 %, dann auf 100 %. Mache die Probe."
    ],
    "E": [
      "Überlege zuerst: Was ist gesucht?",
      "Prozentsatz: Rechne Teil durch Ganzes.",
      "Grundwert: Rechne zuerst auf 10 % oder 1 %, dann auf 100 %.",
      "Nach 30 % Erhöhung ist der neue Preis 130 % vom alten Preis."
    ]
  }
};
