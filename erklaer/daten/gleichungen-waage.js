/*
  Erklärseite: Gleichungen lösen mit der Waage (Mathe 7, Reihe Terme und Gleichungen)
  Aufbau und Niveaus wie in daten/winkelsumme.js (dort ausführlich erklärt).
  Bild-Befehle der Szene "waage" (Seiten: l, r oder lr für beide):
    weg:l,3 (3 Würfel) · weg:lr,x (je 1 Säckchen) · dazu:r,2 · teile:3 (in 3 Gruppen) · gruppe:1 (eine Gruppe bleibt) · gruppe-zurueck
    oeffne (Säckchen zeigen ihr Gewicht) · waage-weg · zeile:x + 3 = 8 · befehl:− 3 · zeile-neu:Text · zeilen-weg · tafel:Text · tafel-leer
  Mitmach-Typen dazu: "nimm" (l und r = so viele Würfel wegnehmen), "lege" (n = so viele Würfel rechts dazulegen)
*/
window.ERK = {
  "id": "gleichungen-waage",
  "titel": "Gleichungen lösen mit der Waage",
  "fach": "Mathe 7 · Terme und Gleichungen",
  "kompetenzen": ["M78-AA-09.2"],
  "lernzeit": "T4",
  "info": "Auf beiden Seiten dasselbe tun, bis x allein ist. Mit Probe.",
  "dauer": {"L": 5, "B": 11, "S": 12, "E": 14},
  "ziel": {
    "L": "mit der Waage herausfinden, wie viele Würfel im Säckchen sind.",
    "B": "eine [[Gleichung]] wie x + 3 = 8, 3x = 12 oder 2x + 3 = 9 mit der [[Waage]] lösen.",
    "S": "Gleichungen in zwei Schritten lösen und die [[Probe]] machen.",
    "E": "Gleichungen mit x auf beiden Seiten und mit Klammern lösen."
  },
  "ueben": {"link": "../index.html?t=T4", "text": "Jetzt üben (Lernzeit T4)"},
  "schritte": [
    {
      "nur": ["L"],
      "szene": {"typ": "waage", "l": "5", "r": "3"},
      "saetze": ["Links liegen 5 Würfel. Rechts liegen 3 Würfel.", "Links ist es schwerer. Darum geht die linke Seite nach unten."],
      "mitmach": {
        "typ": "lege",
        "frage": "Lege rechts Würfel dazu, bis beide Seiten gleich schwer sind.",
        "n": 2,
        "hilfen": ["Links sind 5 Würfel. Rechts sollen auch 5 Würfel liegen."],
        "weg": "3 + 2 = 5. Du brauchst 2 Würfel.",
        "gut": "3 + 2 = 5. Jetzt ist die Waage im Gleichgewicht."
      }
    },
    {
      "nur": ["L"],
      "saetze": ["Die Waage ist im Gleichgewicht. Beide Seiten sind gleich schwer.", "Wir wollen links 1 Würfel wegnehmen."],
      "mitmach": {
        "typ": "wahl",
        "frage": "Was musst du rechts tun, damit es gleich schwer bleibt?",
        "optionen": ["auch 1 Würfel wegnehmen", "nichts", "1 Würfel dazulegen"],
        "richtig": 0,
        "falsch": ["", "Dann ist rechts mehr als links. Die Waage kippt.", "Dann ist rechts noch mehr. Die Waage kippt."],
        "hilfen": ["Links sind dann 4 Würfel. Wie viele brauchst du rechts?"],
        "gut": "Links 1 weg und rechts 1 weg: Es bleibt gleich schwer.",
        "ende": ["weg:lr,1"]
      }
    },
    {
      "nur": ["L"],
      "szene": {"typ": "waage", "l": "x+2", "r": "6", "x": 4, "name": "□"},
      "saetze": [{"t": "Im Säckchen sind Würfel versteckt. Wie viele sind es?", "do": ["zeile:□ + 2 = 6"]}],
      "mitmach": {
        "typ": "nimm",
        "frage": "Nimm auf beiden Seiten 2 Würfel weg.",
        "l": 2,
        "r": 2,
        "hilfen": ["Nimm links 2 Würfel weg. Nimm rechts auch 2 Würfel weg."],
        "gut": "Rechts bleiben 4 Würfel. Im Säckchen sind auch 4 Würfel.",
        "ende": ["oeffne", "zeile:□ = 4"]
      }
    },
    {
      "nur": ["L"],
      "art": "merke",
      "szene": {"typ": "waage", "l": "x+2", "r": "6", "x": 4, "name": "□"},
      "saetze": ["Was du auf einer Seite machst, machst du auch auf der anderen Seite."]
    },
    {
      "nur": ["L"],
      "szene": {"typ": "waage", "l": "x+4", "r": "7", "x": 3, "name": "□"},
      "saetze": [{"t": "Jetzt du: Links liegen ein Säckchen und 4 Würfel. Rechts liegen 7 Würfel.", "do": ["zeile:□ + 4 = 7"]}],
      "mitmach": {
        "typ": "zahl",
        "frage": "Wie viele Würfel sind im Säckchen?",
        "loesung": 3,
        "einheit": "Würfel",
        "hilfen": ["Nimm in Gedanken auf beiden Seiten 4 Würfel weg. Wie viele bleiben rechts?"],
        "typisch": [
          {"wert": 11, "text": "Du hast 7 plus 4 gerechnet. Nimm rechts 4 Würfel weg."},
          {"wert": 4, "text": "4 Würfel liegen neben dem Säckchen. Wie viele sind im Säckchen?"},
          {"wert": 7, "text": "7 Würfel liegen rechts. Nimm davon 4 weg."}
        ],
        "weg": "7 − 4 = 3. Im Säckchen sind 3 Würfel.",
        "gut": "3 + 4 = 7. Das stimmt.",
        "ende": ["weg:lr,4", "oeffne", "zeile:□ = 3"]
      }
    },
    {
      "nur": ["L"],
      "szene": {"typ": "waage", "l": "2x", "r": "8", "x": 4, "name": "□"},
      "saetze": [
        {"t": "2 gleiche Säckchen sind so schwer wie 8 Würfel.", "do": ["zeile:□ + □ = 8"]},
        {"t": "Wir machen auf beiden Seiten 2 gleiche Gruppen.", "do": ["teile:2"]}
      ],
      "mitmach": {
        "typ": "zahl",
        "frage": "Wie viele Würfel sind in einem Säckchen?",
        "loesung": 4,
        "einheit": "Würfel",
        "hilfen": ["Verteile 8 Würfel auf 2 Säckchen."],
        "typisch": [
          {"wert": 8, "text": "8 Würfel sind in beiden Säckchen zusammen."},
          {"wert": 6, "text": "Du hast 8 minus 2 gerechnet. Teile 8 durch 2."},
          {"wert": 16, "text": "Du hast 8 mal 2 gerechnet. Teile 8 durch 2."}
        ],
        "weg": "8 : 2 = 4. In jedem Säckchen sind 4 Würfel.",
        "gut": "4 + 4 = 8. Das stimmt.",
        "ende": ["gruppe:1", "oeffne", "zeile:□ = 4"]
      }
    },
    {
      "nur": ["B", "S", "E"],
      "szene": {"typ": "waage", "l": "x+3", "r": "8", "x": 5},
      "saetze": [
        "Im Säckchen sind Würfel versteckt. Wie viele es sind, wissen wir noch nicht. Die Zahl nennen wir x.",
        "Die Waage ist im Gleichgewicht. Links und rechts ist es gleich schwer.",
        {"t": "Das schreiben wir als [[Gleichung]]: x + 3 = 8.", "do": ["zeile:x + 3 = 8"]}
      ],
      "mitmach": {
        "typ": "nimm",
        "frage": "Das Säckchen soll links allein liegen. Nimm auf beiden Seiten gleich viele Würfel weg.",
        "l": 3,
        "r": 3,
        "hilfen": ["Links liegen 3 Würfel neben dem Säckchen. Nimm links 3 weg und rechts 3 weg."],
        "gut": "Rechts bleiben 5 Würfel. Also ist x = 5.",
        "ende": ["oeffne"]
      }
    },
    {
      "nur": ["B", "S", "E"],
      "saetze": [
        {"t": "Den Rechenbefehl schreiben wir hinter einen Strich: minus 3.", "do": ["befehl:− 3"]},
        {"t": "Er gilt für beide Seiten. Darunter steht die neue Gleichung.", "do": ["zeile:x = 5"]},
        {"t": "Jetzt die [[Probe]]: Setze 5 für x ein. 5 + 3 = 8. Das stimmt.", "do": ["tafel:Probe: 5 + 3 = 8 ✓"]}
      ]
    },
    {
      "nur": ["B", "S", "E"],
      "art": "merke",
      "szene": {"typ": "waage", "l": "x+3", "r": "8", "x": 5, "zeige": ["zeile:x + 3 = 8", "befehl:− 3", "zeile:x = 5"]},
      "saetze": ["Was du auf einer Seite machst, machst du auch auf der anderen Seite."]
    },
    {
      "nur": ["B", "S", "E"],
      "szene": {"typ": "waage", "l": "3x", "r": "12", "x": 4},
      "saetze": [
        {"t": "3 gleiche Säckchen sind so schwer wie 12 Würfel. 3x bedeutet 3 · x.", "do": ["zeile:3x = 12"]},
        "Wegnehmen hilft hier nicht.",
        {"t": "Wir teilen beide Seiten in 3 gleiche Gruppen.", "do": ["teile:3", "befehl:: 3"]}
      ],
      "mitmach": {
        "typ": "zahl",
        "frage": "Wie schwer ist ein Säckchen? Schreibe die Zahl für x.",
        "loesung": 4,
        "einheit": "",
        "hilfen": ["Schau auf eine Gruppe. Wie viele Würfel gehören zu einem Säckchen?", "Rechne 12 : 3."],
        "typisch": [
          {"wert": 9, "text": "Du hast 12 minus 3 gerechnet. Das Gegenteil von mal 3 ist geteilt durch 3."},
          {"wert": 12, "text": "12 ist das Gewicht von 3 Säckchen."},
          {"wert": 36, "text": "Du hast 12 mal 3 gerechnet. Teile 12 durch 3."}
        ],
        "weg": "12 : 3 = 4. Also ist x = 4.",
        "gut": "Probe: 3 · 4 = 12. Das stimmt.",
        "ende": ["gruppe:1", "oeffne", "zeile:x = 4"]
      }
    },
    {
      "nur": ["B"],
      "szene": {"typ": "waage", "zeige": ["zeile:x + 8 = 20"]},
      "saetze": ["Jetzt du, ohne Waage."],
      "mitmach": {
        "typ": "zahl",
        "frage": "Wie groß ist x?",
        "loesung": 12,
        "einheit": "",
        "hilfen": ["Das Gegenteil von plus 8 ist minus 8.", "Rechne 20 − 8."],
        "typisch": [
          {"wert": 28, "text": "Du hast 20 plus 8 gerechnet. Das Gegenteil von plus 8 ist minus 8."},
          {"wert": 20, "text": "20 ist x + 8. Rechne noch minus 8."}
        ],
        "weg": "20 − 8 = 12. Also ist x = 12.",
        "gut": "Probe: 12 + 8 = 20. Das stimmt.",
        "ende": ["befehl:− 8", "zeile:x = 12"]
      }
    },
    {
      "nur": ["B"],
      "szene": {"typ": "waage", "zeige": ["zeile:5x = 45"]},
      "saetze": ["Und jetzt mit mal."],
      "mitmach": {
        "typ": "zahl",
        "frage": "Wie groß ist x?",
        "loesung": 9,
        "einheit": "",
        "hilfen": ["5x bedeutet 5 · x. Das Gegenteil von mal 5 ist geteilt durch 5.", "Rechne 45 : 5."],
        "typisch": [
          {"wert": 40, "text": "Du hast 45 minus 5 gerechnet. Das Gegenteil von mal 5 ist geteilt durch 5."},
          {"wert": 45, "text": "45 ist 5x. Teile noch durch 5."}
        ],
        "weg": "45 : 5 = 9. Also ist x = 9.",
        "gut": "Probe: 5 · 9 = 45. Das stimmt.",
        "ende": ["befehl:: 5", "zeile:x = 9"]
      }
    },
    {
      "nur": ["B", "S", "E"],
      "szene": {"typ": "waage", "l": "2x+3", "r": "9", "x": 3},
      "saetze": [{"t": "Jetzt kommt beides zusammen: 2x + 3 = 9.", "do": ["zeile:2x + 3 = 9"]}, "Zuerst sollen links nur noch Säckchen liegen."],
      "mitmach": {
        "typ": "nimm",
        "frage": "Nimm auf beiden Seiten gleich viele Würfel weg, bis links nur noch Säckchen liegen.",
        "l": 3,
        "r": 3,
        "hilfen": ["Links liegen 3 Würfel. Nimm links 3 weg und rechts 3 weg."],
        "gut": "Links liegen noch 2 Säckchen, rechts 6 Würfel.",
        "ende": ["befehl:− 3", "zeile:2x = 6"]
      }
    },
    {
      "nur": ["B", "S", "E"],
      "saetze": [{"t": "Jetzt teilen wir beide Seiten durch 2.", "do": ["teile:2", "befehl:: 2"]}],
      "mitmach": {
        "typ": "zahl",
        "frage": "Wie groß ist x?",
        "loesung": 3,
        "einheit": "",
        "hilfen": ["Rechne 6 : 2."],
        "typisch": [
          {"wert": 6, "text": "6 ist das Gewicht von 2 Säckchen. Teile noch durch 2."},
          {"wert": 4, "text": "Du hast 6 minus 2 gerechnet. Teile 6 durch 2."}
        ],
        "weg": "6 : 2 = 3. Also ist x = 3.",
        "gut": "6 durch 2 sind 3.",
        "ende": ["gruppe:1", "oeffne", "zeile:x = 3"]
      },
      "danach": [{"t": "Probe: 2 · 3 + 3 = 9. Das stimmt.", "do": ["tafel:Probe: 2 · 3 + 3 = 9 ✓"]}]
    },
    {
      "nur": ["B", "S", "E"],
      "art": "merke",
      "szene": {"typ": "waage", "zeige": ["zeile:2x + 3 = 9", "befehl:− 3", "zeile:2x = 6", "befehl:: 2", "zeile:x = 3"]},
      "saetze": [
        "1. Zuerst Plus oder Minus wegbringen, auf beiden Seiten.",
        "2. Dann durch die Zahl vor dem x teilen, auf beiden Seiten.",
        "3. Zum Schluss die Probe machen."
      ]
    },
    {
      "nur": ["B"],
      "szene": {"typ": "waage", "zeige": ["zeile:x − 5 = 6"]},
      "saetze": [
        "Hier steht ein Minus. Das kann die Waage nicht gut zeigen. Die Regel gilt trotzdem.",
        {"t": "Das Gegenteil von minus 5 ist plus 5. Also rechnen wir auf beiden Seiten plus 5.", "do": ["befehl:+ 5"]}
      ],
      "mitmach": {
        "typ": "zahl",
        "frage": "Wie groß ist x?",
        "loesung": 11,
        "einheit": "",
        "hilfen": ["Rechne 6 + 5."],
        "typisch": [
          {"wert": 1, "text": "Du hast 6 minus 5 gerechnet. Das Gegenteil von minus 5 ist plus 5."},
          {"wert": 30, "text": "Du hast 6 mal 5 gerechnet. Rechne 6 plus 5."}
        ],
        "weg": "6 + 5 = 11. Also ist x = 11.",
        "gut": "Probe: 11 − 5 = 6. Das stimmt.",
        "ende": ["zeile:x = 11"]
      }
    },
    {
      "nur": ["S", "E"],
      "szene": {"typ": "waage", "zeige": ["zeile:3x − 4 = 11"]},
      "saetze": ["Hier steht ein Minus. Das kann die Waage nicht gut zeigen. Die Regel gilt trotzdem.", "Überlege: Was ist das Gegenteil von minus 4?"],
      "mitmach": {
        "typ": "zahl",
        "frage": "Wie groß ist x?",
        "loesung": 5,
        "einheit": "",
        "hilfen": ["Rechne zuerst auf beiden Seiten plus 4.", "3x = 15. Teile nun durch 3."],
        "typisch": [
          {"wert": 15, "text": "15 ist 3x. Teile noch durch 3."},
          {"wert": 7, "text": "Du hast 11 minus 4 gerechnet. Das Gegenteil von minus 4 ist plus 4."},
          {"wert": 12, "text": "Du hast 15 minus 3 gerechnet. Das Gegenteil von mal 3 ist geteilt durch 3."}
        ],
        "weg": "11 + 4 = 15. 15 : 3 = 5. Also ist x = 5.",
        "gut": "Probe: 3 · 5 − 4 = 11. Das stimmt.",
        "ende": ["befehl:+ 4", "zeile:3x = 15", "befehl:: 3", "zeile:x = 5"]
      }
    },
    {
      "nur": ["S", "E"],
      "szene": {"typ": "waage", "l": "2x+8", "r": "14", "x": 3},
      "saetze": [
        {"t": "Mia löst 2x + 8 = 14. Sie nimmt links 8 weg.", "do": ["zeile:2x + 8 = 14", "befehl:− 8", "weg:l,8"]},
        {"t": "Dann schreibt sie: 2x = 14.", "do": ["zeile:2x = 14"]}
      ],
      "mitmach": {
        "typ": "wahl",
        "frage": "Was hat Mia falsch gemacht?",
        "optionen": ["Sie muss auch rechts 8 wegnehmen.", "Sie muss rechts 8 dazulegen.", "Sie darf links nicht 8 wegnehmen."],
        "richtig": 0,
        "falsch": ["", "Dann wird rechts noch mehr. Schau, wohin die Waage kippt.", "Links ist das richtig. Schau, was auf der rechten Seite passiert."],
        "hilfen": ["Die Waage ist nicht mehr im Gleichgewicht. Was fehlt noch?"],
        "gut": "14 − 8 = 6. Richtig ist also 2x = 6.",
        "ende": ["weg:r,8", "zeile-neu:2x = 6"]
      }
    },
    {
      "nur": ["B", "S", "E"],
      "szene": {"typ": "waage", "zeige": ["tafel:⛳ 4 € Schläger, 3 € je Runde"]},
      "saetze": [
        "Beim Minigolf kostet der Schläger einmal 4 €. Jede Runde kostet 3 €.",
        "Ali bezahlt 16 €. Wie viele Runden hat Ali gespielt? Die Zahl der Runden nennen wir x."
      ],
      "mitmach": {
        "typ": "wahl",
        "frage": "Welche Gleichung passt?",
        "optionen": ["4x + 3 = 16", "3x + 4 = 16", "3x − 4 = 16"],
        "richtig": 1,
        "falsch": ["Hier würde jede Runde 4 € kosten. Was kostet eine Runde wirklich?", "", "Der Schläger kommt zum Preis dazu. Er wird nicht abgezogen."],
        "hilfen": ["Was zahlt Ali für jede Runde? Das steht vor dem x."],
        "gut": "Jede Runde kostet 3 €, das sind 3x. Dazu kommen 4 € für den Schläger.",
        "ende": ["zeile:3x + 4 = 16"]
      }
    },
    {
      "nur": ["B", "S", "E"],
      "szene": {"typ": "waage", "l": "3x+4", "r": "16", "x": 4, "zeige": ["zeile:3x + 4 = 16"]},
      "saetze": ["Löse die Gleichung in zwei Schritten."],
      "mitmach": {
        "typ": "zahl",
        "frage": "Wie viele Runden hat Ali gespielt?",
        "loesung": 4,
        "einheit": "Runden",
        "hilfen": ["Nimm zuerst auf beiden Seiten 4 weg: 16 − 4.", "3x = 12. Teile durch 3."],
        "typisch": [
          {"wert": 12, "text": "12 ist 3x. Teile noch durch 3."},
          {"wert": 9, "text": "Du hast 12 minus 3 gerechnet. Teile 12 durch 3."},
          {"wert": 5, "text": "Prüfe es: 3 · 5 + 4 = 19. Ali bezahlt aber nur 16 €."}
        ],
        "weg": "16 − 4 = 12. 12 : 3 = 4. Ali hat 4 Runden gespielt.",
        "gut": "Probe: 3 · 4 + 4 = 16. Das stimmt.",
        "ende": ["weg:lr,4", "befehl:− 4", "zeile:3x = 12", "teile:3", "befehl:: 3", "gruppe:1", "zeile:x = 4", "oeffne"]
      }
    },
    {
      "nur": ["E"],
      "szene": {"typ": "waage", "l": "3x+1", "r": "x+7", "x": 3},
      "saetze": [
        {"t": "Jetzt liegen auf beiden Seiten Säckchen: 3x + 1 = x + 7.", "do": ["zeile:3x + 1 = x + 7"]},
        {"t": "Wir nehmen zuerst auf beiden Seiten ein Säckchen weg.", "do": ["weg:lr,x", "befehl:− x", "zeile:2x + 1 = 7"]}
      ],
      "mitmach": {
        "typ": "zahl",
        "frage": "Löse weiter. Wie groß ist x?",
        "loesung": 3,
        "einheit": "",
        "hilfen": ["Rechne auf beiden Seiten minus 1.", "2x = 6. Teile durch 2."],
        "typisch": [{"wert": 6, "text": "6 ist 2x. Teile noch durch 2."}, {"wert": 4, "text": "Du hast plus 1 gerechnet. Das Gegenteil von plus 1 ist minus 1."}],
        "weg": "7 − 1 = 6. 6 : 2 = 3. Also ist x = 3.",
        "gut": "Probe: Links 3 · 3 + 1 = 10, rechts 3 + 7 = 10. Das stimmt.",
        "ende": ["weg:lr,1", "befehl:− 1", "zeile:2x = 6", "teile:2", "befehl:: 2", "gruppe:1", "zeile:x = 3", "oeffne"]
      }
    },
    {
      "nur": ["E"],
      "szene": {"typ": "waage", "zeige": ["zeile:3 · (x + 2) = 24"]},
      "saetze": [
        "Zum Schluss eine Gleichung mit Klammer.",
        {"t": "Die Klammer wird mal 3 gerechnet. Darum teilst du hier zuerst beide Seiten durch 3.", "do": ["befehl:: 3"]}
      ],
      "mitmach": {
        "typ": "zahl",
        "frage": "Wie groß ist x?",
        "loesung": 6,
        "einheit": "",
        "hilfen": ["24 : 3 = 8. Dann steht da: x + 2 = 8."],
        "typisch": [
          {"wert": 8, "text": "8 ist x + 2. Rechne noch minus 2."},
          {"wert": 10, "text": "Du hast 8 plus 2 gerechnet. Das Gegenteil von plus 2 ist minus 2."},
          {"wert": 22, "text": "Du hast 24 minus 2 gerechnet. Teile zuerst durch 3."}
        ],
        "weg": "24 : 3 = 8. 8 − 2 = 6. Also ist x = 6.",
        "gut": "Probe: 6 + 2 = 8 und 3 · 8 = 24. Das stimmt.",
        "ende": ["zeile:x + 2 = 8", "befehl:− 2", "zeile:x = 6"]
      }
    }
  ],
  "zusammenfassung": {
    "L": ["Was du auf einer Seite machst, machst du auch auf der anderen Seite.", "So bleibt die Waage im Gleichgewicht."],
    "B": [
      "Was du auf einer Seite machst, machst du auch auf der anderen Seite.",
      "Plus und minus sind Gegenteile. Mal und geteilt sind Gegenteile.",
      "Bringe zuerst Plus oder Minus weg. Teile dann.",
      "Mache am Ende die Probe."
    ],
    "S": [
      "Was du auf einer Seite machst, machst du auch auf der anderen Seite.",
      "Bringe zuerst Plus oder Minus weg. Teile dann durch die Zahl vor dem x.",
      "Mache am Ende die Probe."
    ],
    "E": [
      "Was du auf einer Seite machst, machst du auch auf der anderen Seite.",
      "Auf beiden Seiten steht x? Dann nimm zuerst auf beiden Seiten gleich viele x weg.",
      "Bringe dann Plus oder Minus weg. Teile zum Schluss.", "Steht auf einer Seite nur eine Zahl mal eine Klammer? Dann teile zuerst beide Seiten durch diese Zahl.",
      "Mache am Ende die Probe."
    ]
  }
};
