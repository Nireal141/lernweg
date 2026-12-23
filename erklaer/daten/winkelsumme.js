/*
  Erklärseite: Winkelsumme im Dreieck (Mathe 7, Reihe Dreiecke)
  ------------------------------------------------------------
  So pflegst du diese Datei ohne Claude (z. B. im Editor):
  - Jeder Schritt steht in "schritte". Reihenfolge = Reihenfolge im Film.
  - "saetze": was gezeigt und vorgelesen wird. Ein Satz = ein Abschnitt.
      Einfach:      "Das ist ein Dreieck."
      Mit Bild-Befehl: {"t":"Es hat drei Ecken.", "do":["zeige:ecken"]}
  - Niveaus: Statt eines Textes geht auch {"L":..., "B":..., "S":..., "E":...}
      L = Lernen, B = Einfach (●), S = Mittel (●●), E = Schwer (●●●).
      Fehlt ein Niveau, nimmt die Seite das nächste passende (L→B→S, E→S→B).
  - "nur":["S","E"] zeigt einen Schritt nur auf diesen Niveaus.
  - [[Wort]] verlinkt auf den Wortspeicher (mit Bild, Übersetzung, Vorlesen).
    [[angezeigt|Glossarwort]], wenn das Wort anders gebeugt ist.
  - Bild-Befehle (Szene "figur"): zeige:figur,ecken,winkel,werte,griechisch · verstecke:… ·
    frage:C · markiere:A · abreissen · lege:alle · linie · halbkreis · parallele ·
    wechsel:alpha · wechsel:beta · diagonale · summe · tafel:Text · tafel-leer ·
    puls:C · winkelform:70,50 (Dreieck mit diesen Winkeln bei A und B)
  - Mitmach-Typen: "wahl" (Antwort tippen), "zahl" (Zahl eingeben),
    "ziehe" (Ecken ziehen), "tippe" (Ecken antippen).
  Prüfen: python3 werkzeug/pruefen.py daten/winkelsumme.js
*/
window.ERK = {
  "id": "winkelsumme",
  "titel": "Winkelsumme im Dreieck",
  "fach": "Mathe 7 · Dreiecke",
  "kompetenzen": ["M78-GE-01.2", "M78-GE-08.1"],
  "lernzeit": "D2",
  "info": "Warum sind es immer 180°? Mit Mitmach-Aufgaben.",
  "dauer": {"L": 7, "B": 9, "S": 10, "E": 12},
  "ziel": {
    "L": "zeigen, dass sich die 3 Winkel von einem Dreieck zu einer geraden Linie zusammenlegen lassen, und Winkel als spitz, recht oder stumpf erkennen.",
    "B": "den fehlenden Winkel im Dreieck mit der [[Winkelsumme]] 180° berechnen.",
    "S": "Winkel in Dreiecken berechnen, auch in besonderen Dreiecken, und den Beweis mit [[Wechselwinkeln|Wechselwinkel]] erklären.",
    "E": "die Winkelsumme im Dreieck beweisen und auf Vierecke (360°) übertragen."
  },
  "ueben": {"link": "../index.html?t=D2", "text": "Jetzt üben (Lernzeit D2)"},

  "schritte": [
    {
      "szene": {"typ": "figur", "winkel": [50, 60]},
      "saetze": {
        "L": [
          {"t": "Das ist ein [[Dreieck]].", "do": ["zeige:figur"]},
          {"t": "Es hat 3 Ecken.", "do": ["zeige:ecken"]},
          {"t": "In jeder Ecke ist ein [[Winkel]].", "do": ["zeige:winkel"]}
        ],
        "B": [
          {"t": "Das ist ein [[Dreieck]].", "do": ["zeige:figur"]},
          {"t": "Es hat drei Ecken: A, B und C.", "do": ["zeige:ecken"]},
          {"t": "In jeder Ecke ist ein [[Winkel]].", "do": ["zeige:winkel"]}
        ],
        "S": [
          {"t": "Das ist ein [[Dreieck]] mit den Ecken A, B und C.", "do": ["zeige:figur", "zeige:ecken"]},
          {"t": "In jeder Ecke ist ein [[Winkel]].", "do": ["zeige:winkel"]},
          {"t": "Die Winkel heißen α, β und γ.", "do": ["zeige:griechisch"]}
        ]
      }
    },
    {
      "saetze": {
        "L": [
          {"t": "Die Winkel sind 50°, 60° und 70° groß.", "do": ["zeige:werte"]},
          "Wie groß sind die 3 Winkel zusammen?"
        ],
        "B": [
          {"t": "Hier sind die Winkel 50°, 60° und 70° groß.", "do": ["zeige:werte"]},
          "Wie groß sind alle drei Winkel zusammen?",
          "Ist das bei jedem Dreieck gleich? Das finden wir jetzt heraus."
        ],
        "S": [
          {"t": "Hier gilt: α = 50°, β = 60° und γ = 70°.", "do": ["zeige:werte"]},
          "Wie groß ist die Summe der drei Winkel?",
          "Und ist sie bei jedem Dreieck gleich?"
        ]
      }
    },
    {
      "nur": ["L"],
      "szene": {"typ": "figur", "winkel": [50, 60], "zeige": ["figur", "winkel"], "markiere": "A"},
      "saetze": [
        "Ein Winkel kann *spitz*, *recht* oder *stumpf* sein.",
        {"t": "Dieser Winkel ist kleiner als die Ecke von einem Blatt Papier. Er ist *spitz*.", "do": ["puls:A"]},
        {"t": "Dieser Winkel ist genauso groß wie die Ecke vom Blatt. Er ist *recht*.", "do": ["winkelform:90,45"]},
        {"t": "Dieser Winkel ist größer als die Ecke vom Blatt. Er ist *stumpf*.", "do": ["winkelform:120,30"]}
      ]
    },
    {
      "nur": ["L"],
      "szene": {"typ": "figur", "winkel": [90, 40], "zeige": ["figur"], "markiere": "A"},
      "saetze": ["Schau dir den farbigen Winkel an."],
      "mitmach": {
        "typ": "wahl",
        "frage": "Wie ist der farbige Winkel?",
        "optionen": ["spitz", "recht", "stumpf"],
        "richtig": 1,
        "falsch": ["Spitz ist kleiner als die Ecke vom Blatt. Hier passt die Ecke vom Blatt genau.", "", "Stumpf ist größer als die Ecke vom Blatt. Hier passt die Ecke vom Blatt genau."],
        "hilfen": ["Halte in Gedanken die Ecke von einem Blatt Papier an den Winkel."],
        "gut": "Der Winkel ist recht. Das kleine Quadrat mit dem Punkt zeigt das."
      }
    },
    {
      "nur": ["L"],
      "szene": {"typ": "figur", "winkel": [50, 60], "zeige": ["figur", "winkel", "ecken"]},
      "saetze": ["Jetzt bist du dran."],
      "mitmach": {
        "typ": "ziehe",
        "frage": "Ziehe an den blauen Punkten. Mach einen Winkel *stumpf*.",
        "bis": "winkel>93",
        "hilfen": ["Ziehe eine Ecke weit nach außen."],
        "gut": "Jetzt hat dein Dreieck einen stumpfen Winkel."
      }
    },
    {
      "szene": {"typ": "figur", "winkel": [50, 60], "zeige": ["figur", "winkel", "ecken"]},
      "saetze": {
        "L": [{"t": "Unter dem Bild stehen die 3 Winkel und ihre Summe.", "do": ["summe"]}],
        "B": [{"t": "Unter dem Bild siehst du die drei Winkel und ihre Summe.", "do": ["summe"]}],
        "S": [{"t": "Unter dem Bild siehst du α, β, γ und ihre Summe.", "do": ["zeige:griechisch", "summe"]}]
      },
      "mitmach": {
        "typ": "ziehe",
        "frage": {"L": "Ziehe an den blauen Punkten. Schau auf die Zahlen.", "B": "Ziehe an den blauen Punkten. Mach ganz verschiedene Dreiecke. Schau auf die Zahlen."},
        "bis": "bewegt",
        "strecke": 180,
        "gut": "Gut ausprobiert."
      },
      "danach": {
        "L": ["Hast du es gesehen? Die Winkel ändern sich. Aber zusammen sind es immer 180°."],
        "B": ["Hast du es gemerkt? Die einzelnen Winkel ändern sich.", "Aber zusammen sind es immer 180°."],
        "S": ["Die einzelnen Winkel ändern sich. Die Summe bleibt immer 180°.", "Diese Summe heißt [[Winkelsumme]]."]
      }
    },
    {
      "szene": {"typ": "figur", "winkel": [50, 60], "zeige": ["figur", "winkel", "ecken"]},
      "saetze": {
        "L": ["Wir prüfen das mit einem Trick.", {"t": "Wir reißen die 3 Ecken ab.", "do": ["abreissen"]}],
        "B": ["Stimmt das wirklich? Wir prüfen es mit einem Trick.", {"t": "Wir reißen die drei Ecken vom Dreieck ab.", "do": ["abreissen"]}, "Das kannst du auch mit einem Papierdreieck machen."]
      }
    },
    {
      "saetze": [{"t": "Unten ist eine gerade Linie. Dort legen wir die Ecken hin.", "do": ["linie"]}],
      "mitmach": {
        "typ": "tippe",
        "frage": {"L": "Tippe auf jede farbige Ecke.", "B": "Tippe nacheinander auf die drei farbigen Ecken."},
        "ende": ["lege:alle"],
        "gut": "Alle Ecken liegen unten."
      },
      "danach": {
        "L": ["Die 3 Ecken passen genau aneinander.", {"t": "Sie ergeben eine gerade Linie. Das sind 180°.", "do": ["halbkreis"]}],
        "B": ["Schau genau hin: Die drei Ecken passen genau aneinander.", {"t": "Zusammen ergeben sie einen halben Kreis an der geraden Linie.", "do": ["halbkreis"]}, "Ein halber Kreis hat 180°."]
      }
    },
    {
      "mitmach": {
        "typ": "wahl",
        "frage": {"L": "Die 3 Ecken von einem Dreieck ergeben zusammen …", "B": "Was bedeutet das für jedes Dreieck?"},
        "optionen": {
          "L": ["eine gerade Linie", "einen ganzen Kreis", "ein Quadrat"],
          "B": ["Die drei Winkel sind zusammen 180°.", "Jeder Winkel ist 60°.", "Die drei Winkel sind zusammen 360°."]
        },
        "richtig": 0,
        "falsch": {
          "L": ["", "Ein ganzer Kreis wäre doppelt so viel. Schau auf die Linie unten.", "Schau auf die Linie unten. Die Ecken liegen an einer geraden Linie."],
          "B": ["", "Das gilt nur im gleichseitigen Dreieck. Hier waren es 50°, 60° und 70°.", "360° wäre ein ganzer Kreis. Unten liegt aber nur ein halber Kreis."]
        },
        "gut": {"L": "Eine gerade Linie hat 180°.", "B": "Das gilt für jedes Dreieck."}
      }
    },
    {
      "art": "merke",
      "szene": {"typ": "figur", "winkel": [50, 60], "zeige": ["figur", "winkel", "ecken", "werte"]},
      "saetze": {
        "L": ["Die 3 Winkel im Dreieck sind zusammen immer 180°.", {"t": "50° + 60° + 70° = 180°", "do": ["tafel:50° + 60° + 70° = 180°"]}],
        "B": ["In jedem Dreieck sind die drei Winkel zusammen 180°.", {"t": "Hier: 50° + 60° + 70° = 180°", "do": ["tafel:50° + 60° + 70° = 180°"]}],
        "S": [{"t": "In jedem Dreieck gilt: α + β + γ = 180°.", "do": ["zeige:griechisch", "tafel:α + β + γ = 180°"]}, "Das ist die [[Winkelsumme]] im Dreieck."]
      }
    },
    {
      "szene": {"typ": "figur", "winkel": [70, 50], "zeige": ["figur", "winkel", "ecken", "werte"], "frage": "C"},
      "saetze": {
        "L": [
          "Jetzt fehlt ein Winkel. Wir rechnen in 2 Schritten.",
          {"t": "Schritt 1: Rechne die 2 Winkel zusammen. 70° + 50° = 120°.", "do": ["tafel:70° + 50° = 120°"]},
          {"t": "Schritt 2: Was fehlt bis 180°? 180° − 120° = 60°.", "do": ["tafel:180° − 120° = 60°"]},
          {"t": "Der Winkel bei C ist 60°.", "do": ["frage:", "puls:C"]}
        ],
        "B": [
          "Ein Winkel fehlt. Wie groß ist der Winkel bei C?",
          {"t": "Schritt 1: Rechne die zwei Winkel zusammen. 70° + 50° = 120°.", "do": ["tafel:70° + 50° = 120°"]},
          {"t": "Schritt 2: Rechne 180° minus dieses Ergebnis. 180° − 120° = 60°.", "do": ["tafel:180° − 120° = 60°"]},
          {"t": "Der Winkel bei C ist 60° groß.", "do": ["frage:", "puls:C"]}
        ],
        "S": [
          {"t": "Gegeben sind α = 70° und β = 50°. Gesucht ist γ.", "do": ["zeige:griechisch"]},
          {"t": "Ziehe beide Winkel von 180° ab: γ = 180° − 70° − 50°.", "do": ["tafel:γ = 180° − 70° − 50°"]},
          {"t": "Also ist γ = 60°.", "do": ["tafel:γ = 60°", "frage:", "puls:C"]}
        ]
      }
    },
    {
      "szene": {"typ": "figur", "winkel": [60, 80], "zeige": ["figur", "winkel", "ecken", "werte"], "frage": "C"},
      "nur": ["B"],
      "saetze": ["Jetzt rechnest du."],
      "mitmach": {
        "typ": "zahl",
        "frage": "Wie groß ist der Winkel bei C?",
        "loesung": 40, "einheit": "°",
        "hilfen": ["Rechne zuerst: 60° + 80°.", "60° + 80° = 140°. Rechne jetzt: 180° − 140°."],
        "typisch": [{"wert": 140, "text": "140° sind die zwei Winkel zusammen. Jetzt noch: 180° − 140°."}, {"wert": 320, "text": "Du hast alles plus gerechnet. Rechne 180° − 140°."}],
        "weg": "60° + 80° = 140°. 180° − 140° = 40°."
      }
    },
    {
      "szene": {"typ": "figur", "winkel": [60, 40], "zeige": ["figur", "winkel", "ecken", "werte"], "frage": "C"},
      "nur": ["L"],
      "saetze": [{"t": "Die 2 Winkel sind zusammen 100°.", "do": ["tafel:60° + 40° = 100°"]}],
      "mitmach": {
        "typ": "zahl",
        "frage": "Was fehlt von 100° bis 180°?",
        "loesung": 80, "einheit": "°",
        "hilfen": ["Zähle in Zehnern weiter: 110, 120, 130 … bis 180.", "180 − 100 = ?"],
        "typisch": [{"wert": 280, "text": "Du hast plus gerechnet. Wir brauchen: Was fehlt bis 180?"}],
        "weg": "180° − 100° = 80°.",
        "gut": "Der Winkel bei C ist 80°."
      }
    },
    {
      "szene": {"typ": "figur", "winkel": [90, 30], "zeige": ["figur", "winkel", "ecken", "werte"], "frage": "C"},
      "nur": ["B", "S"],
      "saetze": {
        "B": ["Das kleine Quadrat mit dem Punkt bedeutet: ein [[rechter Winkel|rechte Winkel]]. Er ist 90° groß."],
        "S": [{"t": "Das Dreieck ist [[rechtwinklig|rechtwinklige Dreieck]]: α = 90°.", "do": ["zeige:griechisch"]}]
      },
      "mitmach": {
        "typ": "zahl",
        "frage": {"B": "Wie groß ist der Winkel bei C?", "S": "Berechne γ."},
        "loesung": 60, "einheit": "°",
        "hilfen": ["Der rechte Winkel ist 90°. Rechne 90° + 30°.", "90° + 30° = 120°. Rechne 180° − 120°."],
        "typisch": [{"wert": 120, "text": "120° sind die zwei Winkel zusammen. Jetzt noch: 180° − 120°."}, {"wert": 150, "text": "Achtung: Der rechte Winkel ist 90°, nicht 0°."}],
        "weg": "90° + 30° = 120°. 180° − 120° = 60°."
      }
    },
    {
      "szene": {"typ": "figur", "winkel": [70, 70], "zeige": ["figur", "winkel", "ecken", "griechisch"], "werte": ["70°", "70°", "?"]},
      "nur": ["S"],
      "saetze": ["Das Dreieck ist [[gleichschenklig|gleichschenklige Dreieck]]. Die Winkel bei A und B sind gleich groß: je 70°."],
      "mitmach": {
        "typ": "zahl",
        "frage": "Berechne γ.",
        "loesung": 40, "einheit": "°",
        "hilfen": ["Beide Winkel unten sind 70°. Rechne 70° + 70°.", "70° + 70° = 140°. Rechne 180° − 140°."],
        "typisch": [{"wert": 110, "text": "Du hast nur einen Winkel abgezogen. Es gibt zwei Winkel mit 70°."}],
        "weg": "γ = 180° − 70° − 70° = 40°.",
        "ende": ["werte:70°,70°,40°"]
      }
    },
    {
      "szene": {"typ": "figur", "winkel": [65, 65], "zeige": ["figur", "winkel", "ecken", "griechisch"], "werte": ["?", "?", "50°"]},
      "nur": ["E"],
      "saetze": ["Das Dreieck ist [[gleichschenklig|gleichschenklige Dreieck]]. α und β sind die *Basiswinkel*. Sie sind gleich groß. γ = 50°."],
      "mitmach": {
        "typ": "zahl",
        "frage": "Berechne α.",
        "loesung": 65, "einheit": "°",
        "hilfen": ["α und β sind zusammen 180° − 50°.", "180° − 50° = 130°. α ist die Hälfte davon."],
        "typisch": [{"wert": 130, "text": "130° sind α und β zusammen. Jeder Winkel ist die Hälfte."}],
        "weg": "180° − 50° = 130°. 130° : 2 = 65°. Also α = β = 65°.",
        "ende": ["werte:65°,65°,50°"]
      }
    },
    {
      "nur": ["S", "E"],
      "szene": {"typ": "figur", "winkel": [50, 60], "zeige": ["figur", "winkel", "ecken", "griechisch"]},
      "saetze": [
        "Warum gilt das für jedes Dreieck? Hier ist ein [[Beweis]].",
        {"t": "Zeichne durch C eine Gerade g [[parallel|parallel / die Parallele]] zur Seite AB.", "do": ["parallele"]},
        {"t": "Links an C entsteht ein Winkel. Er ist genauso groß wie α. Das ist ein [[Wechselwinkel]].", "do": ["wechsel:alpha", "puls:alpha"]},
        {"t": "Rechts an C entsteht genauso ein Wechselwinkel zu β.", "do": ["wechsel:beta", "puls:beta"]},
        "An C liegen jetzt α, γ und β nebeneinander an der Geraden g.",
        {"t": "Zusammen bilden sie einen gestreckten Winkel. Er ist 180° groß. Also gilt: α + β + γ = 180°.", "do": ["tafel:α + γ + β = 180°"]}
      ],
      "mitmach": {
        "typ": "wahl",
        "frage": "Welcher Winkelsatz zeigt: Der linke Winkel an C ist so groß wie α?",
        "optionen": ["[[Nebenwinkel]]", "[[Scheitelwinkel]]", "[[Wechselwinkel]]"],
        "richtig": 2,
        "falsch": ["Nebenwinkel ergänzen sich zu 180°. Hier sind zwei Winkel gleich groß.", "Scheitelwinkel liegen sich an einer Kreuzung gegenüber. Hier geht es um zwei Parallelen.", ""],
        "gut": "Wechselwinkel an Parallelen sind gleich groß."
      }
    },
    {
      "nur": ["E"],
      "szene": {"typ": "figur", "punkte": [[80, 200], [300, 200], [245.4, 50], [80, 50]], "zeige": ["figur", "winkel", "ecken", "griechisch"]},
      "saetze": [
        "Wie groß ist die Winkelsumme im Viereck? Ein Viereck hat vier Winkel.",
        {"t": "Zeichne eine Diagonale von A nach C. Sie teilt das Viereck in zwei Dreiecke.", "do": ["diagonale"]},
        {"t": "Jedes Dreieck hat die Winkelsumme 180°. Zusammen: 2 · 180° = 360°.", "do": ["tafel:2 · 180° = 360°"]},
        {"t": "Im Viereck sind alle vier Winkel zusammen 360°.", "do": ["tafel:α + β + γ + δ = 360°"]}
      ]
    },
    {
      "nur": ["E"],
      "szene": {"typ": "figur", "punkte": [[80, 200], [300, 200], [245.4, 50], [80, 50]], "zeige": ["figur", "winkel", "ecken", "werte", "griechisch"], "frage": "C"},
      "saetze": ["Jetzt du: ein Viereck mit zwei rechten Winkeln."],
      "mitmach": {
        "typ": "zahl",
        "frage": "Berechne γ.",
        "loesung": 110, "einheit": "°",
        "hilfen": ["Alle vier Winkel sind zusammen 360°.", "90° + 70° + 90° = 250°. Rechne 360° − 250°."],
        "typisch": [{"wert": 250, "text": "250° sind die drei bekannten Winkel. Was fehlt bis 360°?"}, {"wert": 70, "text": "Achtung: Im Viereck ist die Summe 360°, nicht 180°."}],
        "weg": "360° − 90° − 70° − 90° = 110°."
      }
    }
  ],

  "zusammenfassung": {
    "L": ["Die 3 Winkel im Dreieck sind zusammen 180°.", "Die 3 Winkel legen sich zu einer geraden Linie zusammen.", "Ein Winkel ist *spitz*, *recht* oder *stumpf*."],
    "B": ["In jedem Dreieck sind die drei Winkel zusammen 180°.", "Fehlt ein Winkel: 1. Die zwei Winkel zusammenrechnen. 2. 180° minus das Ergebnis."],
    "S": ["In jedem Dreieck gilt: α + β + γ = 180°.", "Fehlender Winkel: γ = 180° − α − β.", "Beweis: Parallele durch C, dann Wechselwinkel."],
    "E": ["Im Dreieck gilt α + β + γ = 180° (Beweis mit Wechselwinkeln an der Parallelen).", "Im Viereck sind die Winkel zusammen 360° (zwei Dreiecke).", "Im gleichschenkligen Dreieck sind die Basiswinkel gleich groß."]
  }
};
