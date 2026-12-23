/*
  Erklärseite: Dreiecke konstruieren, Teil 1 – drei Seiten (SSS) (Mathe 7, Reihe Dreiecke)
  Aufbau und Niveaus wie in daten/winkelsumme.js (dort ausführlich erklärt).
  Bild-Befehle der Szene "konstruktion" (Maße in cm):
    planfigur:gross|klein|weg · plan:b (Angabe hervorheben) · lineal:A,B|weg · strecke:A,B · masz:A,B,7 cm · punkt:A
    messen:6 (Zirkel auf dem Lineal) · bogen:A,6[,von°,bis°] · zirkel:A,6|weg · puls:C · flaeche
    geodreieck:A|weg · strahl:A,50[,Länge] · winkel:A,50° · loesche:bogen,strahl,winkel · tafel:Text · tafel-leer
  Mitmach-Typen dazu: "zirkel" (auf soll cm einstellen), "winkel" (ecke, soll°), "punkt" (punkte, richtig), "ordne" (schritte in richtiger Reihenfolge)
  Maße der Klassenarbeit nicht verwenden.
*/
window.ERK = {
  "id": "dreieck-sss",
  "titel": "Dreieck aus drei Seiten zeichnen (SSS)",
  "fach": "Mathe 7 · Dreiecke",
  "kompetenzen": ["M78-GE-05.1", "M78-GE-09.1"],
  "lernzeit": "D3",
  "info": "Mit Zirkel und Lineal, Schritt für Schritt. Teil 1 von 2.",
  "dauer": {"L": 6, "B": 8, "S": 9, "E": 10},
  "ziel": {
    "L": "mit Lineal und [[Zirkel]] ein Dreieck zeichnen, wenn du alle 3 Seiten kennst.",
    "B": "ein Dreieck aus drei Seiten mit Lineal und [[Zirkel]] genau zeichnen.",
    "S": "ein Dreieck aus drei Seiten (SSS) konstruieren und vorher prüfen, ob es überhaupt geht.",
    "E": "Dreiecke nach SSS konstruieren und begründen, wann es genau eine Lösung oder keine Lösung gibt."
  },
  "ueben": {"link": "../index.html?t=D3", "text": "Jetzt üben (Lernzeit D3)"},
  "weiter": {"id": "dreieck-winkel", "text": "Teil 2: mit Winkeln"},

  "schritte": [
    {
      "szene": {"typ": "konstruktion", "dreieck": {"a": 5, "b": 6, "c": 7}, "plan": {"a": "5 cm", "b": "6 cm", "c": "7 cm"}},
      "saetze": {
        "L": [
          {"t": "Das ist eine Skizze von einem [[Dreieck]].", "do": ["planfigur:gross"]},
          {"t": "Seite c ist 7 cm lang.", "do": ["plan:c"]},
          {"t": "Seite b ist 6 cm lang.", "do": ["plan:b"]},
          {"t": "Seite a ist 5 cm lang.", "do": ["plan:a"]},
          {"t": "Jetzt zeichnen wir das Dreieck ganz genau.", "do": ["plan:"]}
        ],
        "B": [
          {"t": "Von diesem [[Dreieck]] kennst du alle drei Seiten.", "do": ["planfigur:gross"]},
          {"t": "Die Skizze heißt [[Planfigur]]. Sie muss nicht genau sein.", "do": []},
          "Aber wie zeichnest du das Dreieck ganz genau?",
          "Du brauchst ein Lineal und einen [[Zirkel]]."
        ],
        "S": [
          {"t": "Von diesem [[Dreieck]] sind alle drei Seiten gegeben.", "do": ["planfigur:gross"]},
          "Die Skizze heißt [[Planfigur]]. Sie zeigt, was du schon weißt.",
          "Drei Seiten sind gegeben: Seite, Seite, Seite. Darum heißt diese Konstruktion kurz SSS."
        ]
      }
    },
    {
      "szene": {"typ": "konstruktion", "dreieck": {"c": 7}, "punkte": {"M": [3, 1]}},
      "nur": ["L", "B"],
      "saetze": [
        {"t": "Das ist ein [[Zirkel]]. Er hat eine Spitze und eine Mine.", "do": ["zirkel:M,3,0"]},
        {"t": "Die Spitze bleibt stehen. Die Mine zeichnet einen Bogen.", "do": ["bogen:M,3,0,180"]},
        "Alle Punkte auf dem Bogen sind gleich weit von der Spitze weg. Das hilft uns gleich."
      ]
    },
    {
      "szene": {"typ": "konstruktion", "dreieck": {"a": 5, "b": 6, "c": 7}, "plan": {"a": "5 cm", "b": "6 cm", "c": "7 cm"}, "zeige": ["planfigur:gross"]},
      "saetze": {
        "L": [
          {"t": "Schritt 1: Zeichne die Seite c mit dem Lineal. Sie ist 7 cm lang.", "do": ["planfigur:klein", "plan:c", "lineal:A,B", "strecke:A,B"]},
          {"t": "An die Enden schreibst du A und B.", "do": ["punkt:A", "punkt:B", "lineal:weg", "masz:A,B,7 cm"]}
        ],
        "S": [
          {"t": "Schritt 1: Zeichne die Seite c mit dem Lineal. Sie ist 7 cm lang.", "do": ["planfigur:klein", "plan:c", "lineal:A,B", "strecke:A,B"]},
          {"t": "An die Enden schreibst du A und B.", "do": ["punkt:A", "punkt:B", "lineal:weg", "masz:A,B,7 cm"]},
          "Du kannst auch mit einer anderen Seite anfangen. Mit der längsten Seite geht es oft am besten."
        ]
      }
    },
    {
      "saetze": {
        "L": [{"t": "Schritt 2: Jetzt kommt die Seite b. Sie ist 6 cm lang.", "do": ["plan:b"]}],
        "S": [{"t": "Schritt 2: Jetzt kommt die Seite b. Sie geht von A nach C.", "do": ["plan:b"]}, "Wo C liegt, wissen wir noch nicht. Aber der Abstand von A ist bekannt."]
      },
      "mitmach": {
        "typ": "zirkel",
        "frage": {"L": "Stelle den Zirkel auf 6 cm ein.", "S": "Stelle den Zirkel auf die Länge von Seite b ein."},
        "soll": 6,
        "hilfen": ["Die Spitze steht bei 0. Ziehe die Mine bis zur 6.", "Die richtige Länge steht in der Skizze an der Seite b."],
        "typisch": [{"wert": 7, "text": "7 cm ist die Seite c. Die hast du schon gezeichnet."}, {"wert": 5, "text": "5 cm ist die Seite a. Wir brauchen jetzt die Seite b."}],
        "weg": "Seite b ist 6 cm lang. Also kommt die Mine auf die 6.",
        "gut": "Der Zirkel ist jetzt 6 cm weit offen."
      }
    },
    {
      "mitmach": {
        "typ": "punkt",
        "frage": {"L": "Seite b fängt bei A an. Wo stichst du den Zirkel ein?", "B": "Seite b geht von A nach C. Wo stichst du den Zirkel ein?"},
        "punkte": ["A", "B"], "richtig": "A",
        "falsch": ["", "Bei B fängt die Seite a an. Die Seite b fängt bei A an."],
        "hilfen": ["Schau in die Skizze: An welcher Ecke fängt die Seite b an?"],
        "gut": "Du stichst bei A ein."
      },
      "danach": {
        "L": [{"t": "Jetzt zeichnest du einen Bogen.", "do": ["bogen:A,6"]}, {"t": "Alle Punkte auf dem Bogen sind 6 cm von A weg.", "do": ["zirkel:weg"]}],
        "B": [{"t": "Jetzt zeichnest du einen Bogen.", "do": ["bogen:A,6"]}, {"t": "Alle Punkte auf dem Bogen sind 6 cm von A weg.", "do": ["zirkel:weg"]}, "Irgendwo auf diesem Bogen liegt C."]
      }
    },
    {
      "saetze": {
        "L": [{"t": "Schritt 3: Jetzt kommt die Seite a. Sie ist 5 cm lang.", "do": ["plan:a"]}],
        "S": [{"t": "Schritt 3: Jetzt kommt die Seite a. Sie geht von B nach C.", "do": ["plan:a"]}]
      },
      "mitmach": {
        "typ": "zirkel",
        "frage": {"L": "Stelle den Zirkel auf 5 cm ein.", "S": "Stelle den Zirkel auf die Länge von Seite a ein."},
        "soll": 5,
        "hilfen": ["Die Spitze steht bei 0. Ziehe die Mine bis zur 5.", "Die richtige Länge steht in der Skizze an der Seite a."],
        "typisch": [{"wert": 6, "text": "6 cm ist die Seite b. Wir brauchen jetzt die Seite a."}],
        "weg": "Seite a ist 5 cm lang. Also kommt die Mine auf die 5.",
        "gut": "Der Zirkel ist jetzt 5 cm weit offen."
      },
      "danach": [
        {"t": "Jetzt stichst du bei B ein und zeichnest wieder einen Bogen.", "do": ["bogen:B,5"]},
        {"t": "Alle Punkte auf diesem Bogen sind 5 cm von B weg.", "do": ["zirkel:weg"]}
      ]
    },
    {
      "szene": {"typ": "konstruktion", "dreieck": {"a": 5, "b": 6, "c": 7}, "plan": {"a": "5 cm", "b": "6 cm", "c": "7 cm"}, "punkte": {"P": [3.07, 5.15], "Q": [5.41, 4.74]},
        "zeige": ["planfigur:klein", "strecke:A,B", "punkt:A,B", "masz:A,B,7 cm", "bogen:A,6", "bogen:B,5"]},
      "mitmach": {
        "typ": "punkt",
        "frage": {"L": "C ist 6 cm von A weg und 5 cm von B weg. Wo ist C?", "S": "C ist 6 cm von A und 5 cm von B entfernt. Wo liegt C?"},
        "punkte": ["P", "C", "Q"], "richtig": "C",
        "falsch": ["Dieser Punkt liegt nur auf dem Bogen um A. Von B ist er zu weit weg.", "", "Dieser Punkt liegt nur auf dem Bogen um B. Von A ist er zu weit weg."],
        "hilfen": ["C muss auf beiden Bögen liegen."],
        "ende": ["punkt:C", "puls:C"],
        "gut": "Wo sich die Bögen schneiden, liegt C."
      },
      "danach": {
        "L": ["Dieser Punkt heißt *Schnittpunkt*."],
        "S": ["Nur am *Schnittpunkt* stimmen beide Abstände."]
      }
    },
    {
      "saetze": {
        "L": [
          {"t": "Schritt 4: Verbinde A mit C und B mit C.", "do": ["lineal:A,C", "strecke:A,C", "lineal:B,C", "strecke:B,C", "lineal:weg"]},
          {"t": "Dein Dreieck ist fertig!", "do": ["masz:A,C,6 cm", "masz:B,C,5 cm", "flaeche"]},
          "Radiere die Bögen nicht weg. Sie zeigen, wie du gezeichnet hast."
        ],
        "S": [
          {"t": "Schritt 4: Verbinde A mit C und B mit C.", "do": ["lineal:A,C", "strecke:A,C", "lineal:B,C", "strecke:B,C", "lineal:weg"]},
          {"t": "Dein Dreieck ist fertig!", "do": ["masz:A,C,6 cm", "masz:B,C,5 cm", "flaeche"]},
          "Radiere die Bögen nicht weg. Sie zeigen, wie du gezeichnet hast.",
          "Miss zur Kontrolle alle drei Seiten nach. 1 mm Unterschied ist in Ordnung."
        ]
      }
    },
    {
      "mitmach": {
        "typ": "ordne",
        "frage": {"L": "Was kommt zuerst? Tippe die Schritte der Reihe nach an.", "B": "Bringe die Schritte in die richtige Reihenfolge. Tippe sie nacheinander an."},
        "schritte": {
          "L": ["Seite c zeichnen", "Bogen um A zeichnen", "Bogen um B zeichnen", "C mit A und B verbinden"],
          "S": ["Seite c zeichnen, Ecken A und B beschriften", "Kreisbogen um A mit der Länge von b", "Kreisbogen um B mit der Länge von a", "Schnittpunkt C markieren", "C mit A und B verbinden"]
        },
        "hilfen": ["Am Anfang brauchst du eine gerade Linie mit den Ecken A und B.", "Erst wenn beide Bögen da sind, findest du C."],
        "gut": "So geht es bei jedem Dreieck aus drei Seiten."
      }
    },
    {
      "nur": ["B", "S", "E"],
      "szene": {"typ": "konstruktion", "dreieck": {"a": 4, "b": 3, "c": 8}, "plan": {"a": "4 cm", "b": "3 cm", "c": "8 cm"}, "zeige": ["planfigur:klein"]},
      "saetze": [
        "Klappt das immer? Wir testen andere Längen: 8 cm, 3 cm und 4 cm.",
        {"t": "Zuerst zeichnen wir wieder die längste Seite.", "do": ["strecke:A,B", "punkt:A,B", "masz:A,B,8 cm"]},
        {"t": "Zirkel auf 3 cm: ein Bogen um A. Zirkel auf 4 cm: ein Bogen um B.", "do": ["bogen:A,3,85,0", "bogen:B,4,95,180", "zirkel:weg"]}
      ],
      "mitmach": {
        "typ": "wahl",
        "frage": "Was siehst du?",
        "optionen": ["Die Bögen treffen sich nicht. Es gibt kein Dreieck.", "Die Bögen treffen sich. C liegt in der Mitte."],
        "richtig": 0,
        "falsch": ["", "Schau auf die Lücke zwischen den Bögen. Sie treffen sich nicht."],
        "hilfen": ["Schau auf die Strecke. Berühren sich die Bögen irgendwo?"],
        "gut": "3 cm und 4 cm sind zusammen nur 7 cm. Das ist kürzer als 8 cm."
      }
    },
    {
      "art": "merke",
      "saetze": {
        "B": ["Die zwei kürzeren Seiten müssen zusammen länger sein als die längste Seite.", "Sonst gibt es kein Dreieck."],
        "S": ["Die zwei kürzeren Seiten müssen zusammen länger sein als die längste Seite.", "Sonst gibt es kein Dreieck.", "Diese Regel heißt [[Dreiecksungleichung]]."]
      },
      "nur": ["B", "S", "E"]
    },
    {
      "nur": ["B", "S"],
      "ohneBild": true,
      "mitmach": {
        "typ": "wahl",
        "frage": "Aus welchen drei Seiten kannst du ein Dreieck zeichnen?",
        "optionen": ["9 cm, 4 cm und 3 cm", "9 cm, 6 cm und 5 cm", "9 cm, 5 cm und 4 cm"],
        "richtig": 1,
        "falsch": ["4 plus 3 ist 7. Das ist kürzer als 9.", "", "5 plus 4 ist genau 9. Dann liegen die Seiten flach auf der langen Seite."],
        "hilfen": ["Rechne die zwei kürzeren Seiten zusammen. Vergleiche das Ergebnis mit 9."],
        "gut": "6 plus 5 ist 11. Das ist länger als 9."
      }
    },
    {
      "nur": ["E"],
      "ohneBild": true,
      "mitmach": {
        "typ": "zahl",
        "frage": "Zwei Seiten sind 5 cm und 9 cm lang. Wie viele ganze Zentimeter darf die dritte Seite höchstens lang sein?",
        "loesung": 13, "einheit": "cm",
        "hilfen": ["Die dritte Seite muss kürzer sein als 5 cm und 9 cm zusammen.", "5 + 9 = 14. Die dritte Seite muss kürzer sein als 14 cm."],
        "typisch": [{"wert": 14, "text": "Ist sie 14 cm lang, liegen die beiden anderen Seiten flach auf der langen Seite. Das ist kein Dreieck."}],
        "weg": "5 + 9 = 14. Die dritte Seite muss kürzer sein, also höchstens 13 cm.",
        "gut": "13 ist kleiner als 14. Das passt gerade noch."
      }
    },
    {
      "nur": ["E"],
      "szene": {"typ": "konstruktion", "dreieck": {"a": 5, "b": 6, "c": 7}, "massstab": 23, "ursprung": [120, 150], "punkte": {"D": [4.286, -4.199]},
        "zeige": ["strecke:A,B", "punkt:A,B", "bogen:A,6", "bogen:B,5", "punkt:C", "strecke:A,C", "strecke:B,C"]},
      "saetze": [
        "Gibt es bei drei Seiten nur *ein* Dreieck? Die Kreise schneiden sich doch zweimal.",
        {"t": "Der zweite Schnittpunkt liegt unter der Seite c.", "do": ["bogen:A,6,-20,-70", "bogen:B,5,200,260", "zirkel:weg", "strecke:A,D", "strecke:B,D", "puls:D"]},
        "Klappst du das Blatt an der Seite c um, liegen beide Dreiecke genau aufeinander. Sie sind [[deckungsgleich|kongruent / deckungsgleich]].",
        "Darum ist ein Dreieck aus drei Seiten [[eindeutig]] festgelegt."
      ]
    },
    {
      "nur": ["B", "S", "E"],
      "szene": {"typ": "konstruktion", "dreieck": {"a": 7, "b": 5, "c": 8}, "plan": {"a": "7 cm", "b": "5 cm", "c": "8 cm"}, "zeige": ["planfigur:klein", "strecke:A,B", "punkt:A,B", "masz:A,B,8 cm"]},
      "saetze": ["Zum Schluss ein neues Dreieck. Die Seite c ist schon da."],
      "mitmach": {
        "typ": "zahl",
        "frage": "Du stichst bei B ein. Auf wie viel cm stellst du den Zirkel?",
        "loesung": 7, "einheit": "cm",
        "hilfen": ["Welche Seite geht von B nach C? Schau in die Skizze."],
        "typisch": [{"wert": 5, "text": "5 cm ist die Seite b. Sie fängt bei A an, nicht bei B."}, {"wert": 8, "text": "8 cm ist die Seite c. Die ist schon gezeichnet."}],
        "weg": "Von B nach C geht die Seite a. Sie ist 7 cm lang.",
        "ende": ["bogen:B,7", "bogen:A,5", "zirkel:weg", "punkt:C", "strecke:A,C", "strecke:B,C", "flaeche"],
        "gut": "Von B nach C geht die Seite a."
      }
    }
  ],

  "zusammenfassung": {
    "L": ["Zeichne zuerst die Seite c.", "Dann kommt ein Bogen um A und ein Bogen um B.", "Wo sich die Bögen schneiden, liegt C.", "Verbinde C mit A und B."],
    "B": ["1. Seite c zeichnen.", "2. Bogen um A mit der Länge von b.", "3. Bogen um B mit der Länge von a.", "4. Am Schnittpunkt liegt C. Verbinde C mit A und B."],
    "S": ["1. Seite c zeichnen.", "2. Bogen um A mit der Länge von b.", "3. Bogen um B mit der Länge von a.", "4. Am Schnittpunkt liegt C. Verbinde C mit A und B.", "Es geht nur, wenn die zwei kürzeren Seiten zusammen länger sind als die längste Seite."]
  }
};
