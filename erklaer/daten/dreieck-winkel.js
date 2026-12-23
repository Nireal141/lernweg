/*
  Erklärseite: Dreiecke konstruieren, Teil 2 – mit Winkeln (SWS und WSW) (Mathe 7, Reihe Dreiecke)
  Aufbau und Niveaus wie in daten/winkelsumme.js, Bild-Befehle der Szene "konstruktion" wie in daten/dreieck-sss.js.
  Maße der Klassenarbeit nicht verwenden.
*/
window.ERK = {
  "id": "dreieck-winkel",
  "titel": "Dreieck mit Winkeln zeichnen (SWS und WSW)",
  "fach": "Mathe 7 · Dreiecke",
  "kompetenzen": ["M78-GE-05.1"],
  "lernzeit": "D3",
  "info": "Mit dem Geodreieck, Schritt für Schritt. Teil 2 von 2.",
  "dauer": {"L": 5, "B": 9, "S": 9, "E": 10},
  "ziel": {
    "L": "mit dem [[Geodreieck]] ein Dreieck mit einem [[rechten Winkel|rechte Winkel]] zeichnen.",
    "B": "ein Dreieck zeichnen, wenn du zwei Seiten und den Winkel dazwischen kennst oder eine Seite und zwei Winkel.",
    "S": "Dreiecke nach SWS und WSW konstruieren und erkennen, welche Konstruktion passt.",
    "E": "Dreiecke nach SWS und WSW konstruieren, die passende Grundseite wählen und prüfen, ob es eine Lösung gibt."
  },
  "ueben": {"link": "../index.html?t=D3", "text": "Jetzt üben (Lernzeit D3)"},
  "weiter": {"id": "dreieck-sss", "text": "Teil 1: drei Seiten"},

  "schritte": [
    {
      "nur": ["L"],
      "szene": {"typ": "konstruktion", "dreieck": {"b": 4, "c": 6, "alpha": 90}, "ursprung": [156, 236], "plan": {"b": "4 cm", "c": "6 cm", "α": "90°"}},
      "saetze": [
        {"t": "Das ist eine Skizze von einem Dreieck.", "do": ["planfigur:gross"]},
        {"t": "Bei A ist ein [[rechter Winkel|rechte Winkel]]. Er ist 90° groß, wie die Ecke von einem Blatt Papier.", "do": ["plan:α"]},
        {"t": "Jetzt zeichnen wir das Dreieck ganz genau.", "do": ["plan:"]}
      ]
    },
    {
      "nur": ["L"],
      "saetze": [
        {"t": "Schritt 1: Zeichne die Seite c mit dem Lineal. Sie ist 6 cm lang.", "do": ["planfigur:klein", "plan:c", "lineal:A,B", "strecke:A,B"]},
        {"t": "An die Enden schreibst du A und B.", "do": ["punkt:A", "punkt:B", "lineal:weg", "masz:A,B,6 cm"]}
      ]
    },
    {
      "nur": ["B", "S", "E"],
      "szene": {"typ": "konstruktion", "dreieck": {"b": 5, "c": 6, "alpha": 50}, "ursprung": [118, 236], "plan": {"b": "5 cm", "c": "6 cm", "α": "50°"}},
      "saetze": {
        "B": [
          {"t": "Hier kennst du zwei Seiten und einen Winkel.", "do": ["planfigur:gross"]},
          {"t": "Der Winkel α liegt genau zwischen den Seiten b und c.", "do": ["plan:b c α"]},
          "Dafür brauchst du das [[Geodreieck]]."
        ],
        "S": [
          {"t": "Hier kennst du zwei Seiten und einen Winkel.", "do": ["planfigur:gross"]},
          {"t": "Der Winkel α liegt genau zwischen den Seiten b und c.", "do": ["plan:b c α"]},
          "Seite, Winkel, Seite: Darum heißt diese Konstruktion SWS."
        ]
      }
    },
    {
      "nur": ["B", "S", "E"],
      "saetze": [
        {"t": "Schritt 1: Zeichne die Seite c mit dem Lineal. Sie ist 6 cm lang.", "do": ["planfigur:klein", "plan:c", "lineal:A,B", "strecke:A,B"]},
        {"t": "An die Enden schreibst du A und B.", "do": ["punkt:A", "punkt:B", "lineal:weg", "masz:A,B,6 cm"]}
      ]
    },
    {
      "saetze": {
        "L": [
          {"t": "Schritt 2: Lege das [[Geodreieck]] an. Die Null in der Mitte liegt auf A.", "do": ["plan:α", "geodreieck:A"]},
          "Die lange Kante liegt auf der Seite c."
        ],
        "B": [
          {"t": "Schritt 2: Lege das [[Geodreieck]] an. Die Null in der Mitte liegt auf A.", "do": ["plan:α", "geodreieck:A"]},
          "Die lange Kante liegt auf der Seite c.",
          "Zähle die Grad immer von der Seite c aus. Dort ist 0°."
        ]
      },
      "mitmach": {
        "L": {
          "typ": "winkel", "ecke": "A", "soll": 90,
          "frage": "Drehe die Linie auf 90°.",
          "hilfen": ["Ziehe am blauen Punkt. Die Linie soll gerade nach oben gehen."],
          "weg": "Bei 90° geht die Linie gerade nach oben.",
          "gut": "Das ist ein rechter Winkel.",
          "ende": ["strahl:A,90,4.2", "winkel:A", "geodreieck:weg"]
        },
        "B": {
          "typ": "winkel", "ecke": "A", "soll": 50,
          "frage": "Der Winkel α ist 50° groß. Drehe die Linie auf 50°.",
          "hilfen": ["Ziehe am blauen Punkt. Fange bei 0° an der Seite c an zu zählen."],
          "typisch": [{"wert": 130, "text": "Du hast von der falschen Seite gezählt. Fange bei 0° an der Seite c an."}],
          "weg": "Zähle von der Seite c aus: 10, 20, 30, 40, 50 Grad.",
          "gut": "Der Winkel ist 50° groß.",
          "ende": ["strahl:A,50,6.2", "winkel:A,50°", "geodreieck:weg"]
        }
      },
      "danach": {
        "L": ["Die Linie darf ruhig etwas länger sein."],
        "B": ["Diese Linie heißt *Schenkel*. Sie darf ruhig etwas länger sein."]
      }
    },
    {
      "nur": ["L"],
      "saetze": [
        {"t": "Schritt 3: Miss auf der Linie 4 cm ab. Fange bei A an.", "do": ["plan:b", "lineal:A,C", "strecke:A,C"]},
        {"t": "Dort ist die Ecke C.", "do": ["punkt:C", "puls:C", "lineal:weg", "masz:A,C,4 cm"]},
        {"t": "Schritt 4: Verbinde B mit C.", "do": ["plan:", "lineal:B,C", "strecke:B,C", "lineal:weg"]},
        {"t": "Dein Dreieck ist fertig!", "do": ["flaeche"]}
      ]
    },
    {
      "nur": ["B", "S", "E"],
      "saetze": [{"t": "Schritt 3: Jetzt kommt die Seite b. Sie liegt auf dem Schenkel und fängt bei A an.", "do": ["plan:b"]}],
      "mitmach": {
        "typ": "zahl",
        "frage": "Wie viel cm misst du von A aus auf dem Schenkel ab?",
        "loesung": 5, "einheit": "cm",
        "hilfen": ["Schau in die Skizze: Wie lang ist die Seite b?"],
        "typisch": [{"wert": 6, "text": "6 cm ist die Seite c. Die liegt schon da."}, {"wert": 50, "text": "50° ist der Winkel. Wir brauchen die Länge von b."}],
        "weg": "Die Seite b ist 5 cm lang.",
        "gut": "Die Seite b ist 5 cm lang.",
        "ende": ["lineal:A,C", "strecke:A,C", "punkt:C", "lineal:weg", "masz:A,C,5 cm"]
      },
      "danach": [
        {"t": "Dort ist die Ecke C.", "do": ["puls:C"]},
        {"t": "Schritt 4: Verbinde B mit C.", "do": ["plan:", "lineal:B,C", "strecke:B,C", "lineal:weg"]},
        {"t": "Dein Dreieck ist fertig!", "do": ["flaeche"]}
      ]
    },
    {
      "nur": ["L"],
      "mitmach": {
        "typ": "ordne",
        "frage": "Was kommt zuerst? Tippe die Schritte der Reihe nach an.",
        "schritte": ["Seite c zeichnen", "Mit dem Geodreieck den Winkel bei A zeichnen", "4 cm abmessen, dort ist C", "B mit C verbinden"],
        "hilfen": ["Am Anfang brauchst du eine gerade Linie mit den Ecken A und B."],
        "gut": "So zeichnest du ein Dreieck mit rechtem Winkel."
      }
    },
    {
      "nur": ["L"],
      "ohneBild": true,
      "mitmach": {
        "typ": "wahl",
        "frage": "Womit zeichnest du einen rechten Winkel?",
        "optionen": ["mit dem Zirkel", "mit dem Geodreieck", "mit dem Radiergummi"],
        "richtig": 1,
        "falsch": ["Mit dem Zirkel zeichnest du Bögen.", "", "Mit dem Radiergummi kannst du nur etwas wegmachen."],
        "hilfen": ["Auf diesem Werkzeug stehen die Grad."],
        "gut": "Auf dem Geodreieck stehen die Grad."
      }
    },
    {
      "nur": ["B"],
      "art": "merke",
      "saetze": ["Du kennst zwei Seiten und den Winkel dazwischen: Zeichne eine Seite, dann den Winkel, dann die andere Seite.", "Diese Konstruktion heißt SWS: Seite, Winkel, Seite."]
    },
    {
      "nur": ["S", "E"],
      "ohneBild": true,
      "saetze": ["Bei SWS muss der Winkel *zwischen* den beiden Seiten liegen."],
      "mitmach": {
        "typ": "wahl",
        "frage": "Du kennst die Seiten a und b. Welcher Winkel muss gegeben sein?",
        "optionen": ["α", "β", "γ"],
        "richtig": 2,
        "falsch": ["α liegt bei A. Dort treffen sich b und c.", "β liegt bei B. Dort treffen sich a und c.", ""],
        "hilfen": ["An welcher Ecke treffen sich die Seiten a und b?"],
        "gut": "a und b treffen sich bei C. Dort liegt γ."
      }
    },
    {
      "nur": ["B", "S", "E"],
      "szene": {"typ": "konstruktion", "dreieck": {"c": 6, "alpha": 65, "beta": 40}, "ursprung": [98, 236], "punkte": {"P": [2.198, 4.713], "Q": [3.702, 1.928]}, "plan": {"c": "6 cm", "α": "65°", "β": "40°"}},
      "saetze": {
        "B": [
          {"t": "Neue Aufgabe: Jetzt kennst du nur eine Seite, aber zwei Winkel.", "do": ["planfigur:gross"]},
          "Winkel, Seite, Winkel: Das heißt WSW.",
          {"t": "Wir fangen wieder mit der Seite c an.", "do": ["planfigur:klein", "strecke:A,B", "punkt:A,B", "masz:A,B,6 cm"]}
        ],
        "S": [
          {"t": "Neue Aufgabe: Jetzt kennst du nur eine Seite, aber zwei Winkel.", "do": ["planfigur:gross"]},
          "Winkel, Seite, Winkel: Das heißt WSW.",
          "Die Seite c liegt zwischen den beiden Winkeln.",
          {"t": "Wir fangen wieder mit der Seite c an.", "do": ["planfigur:klein", "strecke:A,B", "punkt:A,B", "masz:A,B,6 cm"]}
        ]
      }
    },
    {
      "nur": ["B", "S", "E"],
      "saetze": [{"t": "Zuerst der Winkel bei A.", "do": ["plan:α", "geodreieck:A"]}],
      "mitmach": {
        "typ": "winkel", "ecke": "A", "soll": 65,
        "frage": "Stelle den Winkel α ein. Die Größe steht in der Skizze.",
        "hilfen": ["α ist 65° groß. Das liegt genau zwischen 60° und 70°."],
        "typisch": [{"wert": 40, "text": "40° ist der Winkel β bei B. Wir sind jetzt bei A."}, {"wert": 115, "text": "Du hast von der falschen Seite gezählt. Fange bei 0° an der Seite c an."}],
        "weg": "Zähle von der Seite c aus bis 60°. Dann noch 5° weiter.",
        "gut": "Der Winkel α ist 65° groß.",
        "ende": ["strahl:A,65,5.4", "winkel:A,65°", "geodreieck:weg"]
      }
    },
    {
      "nur": ["B", "S", "E"],
      "saetze": [{"t": "Jetzt der Winkel bei B.", "do": ["plan:β", "geodreieck:B"]}, "Achtung: Von B aus liegt die Seite c links. Also fängst du links bei 0° an."],
      "mitmach": {
        "typ": "winkel", "ecke": "B", "soll": 40,
        "frage": "Stelle den Winkel β ein.",
        "hilfen": ["β ist 40° groß. Fange links bei 0° an."],
        "typisch": [{"wert": 65, "text": "65° ist der Winkel α bei A. Wir sind jetzt bei B."}, {"wert": 140, "text": "Du hast von der falschen Seite gezählt. Fange bei 0° an der Seite c an."}],
        "weg": "Zähle links von der Seite c aus: 10, 20, 30, 40 Grad.",
        "gut": "Der Winkel β ist 40° groß.",
        "ende": ["strahl:B,40,6.2", "winkel:B,40°", "geodreieck:weg", "plan:"]
      }
    },
    {
      "nur": ["B", "S", "E"],
      "mitmach": {
        "typ": "punkt",
        "frage": "Wo liegt die Ecke C?",
        "punkte": ["P", "C", "Q"], "richtig": "C",
        "falsch": ["Dieser Punkt liegt nur auf der Linie von A.", "", "Dieser Punkt liegt nur auf der Linie von B."],
        "hilfen": ["C muss auf beiden Linien liegen."],
        "gut": "Wo sich die beiden Schenkel schneiden, liegt C.",
        "ende": ["punkt:C", "strecke:A,C", "strecke:B,C", "flaeche"]
      },
      "danach": ["Das Dreieck ist fertig. Die Seiten a und b musst du nicht vorher kennen."]
    },
    {
      "nur": ["B", "S", "E"],
      "saetze": [{"t": "Kontrolle: Den dritten Winkel kannst du ausrechnen. Alle drei Winkel sind zusammen 180°.", "do": ["winkel:C,?"]}],
      "mitmach": {
        "typ": "zahl",
        "frage": "Wie groß ist γ?",
        "loesung": 75, "einheit": "°",
        "hilfen": ["Rechne zuerst: 65° + 40°.", "65° + 40° = 105°. Rechne jetzt: 180° − 105°."],
        "typisch": [{"wert": 105, "text": "105° sind die zwei Winkel zusammen. Jetzt noch: 180° − 105°."}],
        "weg": "65° + 40° = 105°. 180° − 105° = 75°.",
        "gut": "Miss γ zur Kontrolle nach. Kommt etwa 75° heraus, hast du genau gezeichnet.",
        "ende": ["winkel:C,75°"]
      }
    },
    {
      "nur": ["B", "S", "E"],
      "art": "merke",
      "ohneBild": true,
      "saetze": ["SSS: Drei Seiten sind gegeben. Du brauchst den Zirkel.", "SWS: Zwei Seiten und der Winkel dazwischen sind gegeben.", "WSW: Eine Seite und die zwei Winkel an dieser Seite sind gegeben."]
    },
    {
      "nur": ["B", "S", "E"],
      "szene": {"typ": "konstruktion", "dreieck": {"a": 5, "b": 4, "c": 6}, "plan": {"a": "5 cm", "b": "4 cm", "γ": "80°"}, "zeige": ["planfigur:gross"]},
      "mitmach": {
        "typ": "wahl",
        "frage": "Schau in die Skizze. Welche Konstruktion passt?",
        "optionen": ["SSS", "SWS", "WSW"],
        "richtig": 1,
        "falsch": ["Es sind nur zwei Seiten gegeben, nicht drei.", "", "Es ist nur ein Winkel gegeben, nicht zwei."],
        "hilfen": ["Zähle: Wie viele Seiten und wie viele Winkel sind gegeben?"],
        "gut": "Zwei Seiten und der Winkel dazwischen: SWS."
      },
      "danach": {
        "B": ["Hier fängst du mit der Seite a oder b an, weil γ zwischen a und b liegt."]
      }
    },
    {
      "nur": ["E"],
      "ohneBild": true,
      "saetze": ["Jetzt etwas zum Knobeln: Gegeben sind c = 6 cm, α = 110° und β = 75°."],
      "mitmach": {
        "typ": "wahl",
        "frage": "Was passiert beim Konstruieren?",
        "optionen": ["Es entsteht genau ein Dreieck.", "Es entstehen zwei Dreiecke.", "Die Schenkel treffen sich nicht. Es gibt kein Dreieck."],
        "richtig": 2,
        "falsch": ["Rechne α und β zusammen. Was bleibt für γ übrig?", "Rechne α und β zusammen. Was bleibt für γ übrig?", ""],
        "hilfen": ["Alle drei Winkel müssen zusammen 180° ergeben."],
        "gut": "110° + 75° = 185°. Das ist schon mehr als 180°."
      }
    },
    {
      "nur": ["E"],
      "szene": {"typ": "konstruktion", "dreieck": {"c": 7, "alpha": 40, "beta": 65}, "plan": {"c": "7 cm", "α": "40°", "γ": "75°"}, "zeige": ["planfigur:gross"]},
      "saetze": ["Hier liegt die Seite c *nicht* zwischen den beiden gegebenen Winkeln. Mit einer kleinen Rechnung geht es trotzdem."],
      "mitmach": {
        "typ": "zahl",
        "frage": "Berechne den Winkel, den du bei B brauchst.",
        "loesung": 65, "einheit": "°",
        "hilfen": ["Gesucht ist β. Nutze die Winkelsumme 180°.", "40° + 75° = 115°. Rechne jetzt: 180° − 115°."],
        "typisch": [{"wert": 115, "text": "115° sind die zwei Winkel zusammen. Jetzt noch: 180° − 115°."}],
        "weg": "40° + 75° = 115°. 180° − 115° = 65°.",
        "gut": "Mit α, c und β kannst du nach WSW konstruieren."
      }
    }
  ],

  "zusammenfassung": {
    "L": ["Zeichne zuerst die Seite c.", "Zeichne mit dem Geodreieck den Winkel bei A.", "Miss die Länge ab. Dort ist C.", "Verbinde B mit C."],
    "B": ["SWS: Seite zeichnen, Winkel zeichnen, zweite Seite abmessen, verbinden.", "WSW: Seite zeichnen, an beiden Enden den Winkel zeichnen. Am Schnittpunkt liegt C.", "Zähle die Grad immer von der Seite aus. Dort ist 0°."],
    "E": ["SWS: Der gegebene Winkel liegt zwischen den beiden Seiten.", "WSW: Die gegebene Seite liegt zwischen den beiden Winkeln. Fehlt einer davon, hilft die Winkelsumme.", "Sind zwei Winkel zusammen 180° oder mehr, gibt es kein Dreieck."]
  }
};
