/*
  Erklärseite: Proportionale Zuordnungen erkennen (Mathe 7, Reihe Zuordnungen)
  Aufbau und Niveaus wie in daten/winkelsumme.js (dort ausführlich erklärt).
  Bild-Befehle der Szene "zuordnung" (Spalten zählen ab 1):
    dinge:🥤,2,8 € · gruppen:🍓,12,3[,Text] · tabelle · spalte:1,2|alle · frage:3 (Wert als ?) · markiere:2
    pfeil:1,2,· 2[,unten] (von Spalte, nach Spalte, Text oben, Text unten) · pfeil-weg · quotient · produkt · zeile-weg
    satz:3 Eis,6 € · satzpfeil:1,: 3[,rechts] · satzwert:2,2 € · saetze-weg (Dreisatz-Treppe)
    graph · punkte:1,2|alle · gerade:4[,Anfangswert,Name,Farbe] · kurve:24 · ablesen:3,12 · linien-weg · tafel:Text · tafel-leer
  Mitmach-Typ dazu: "setze" (Punkt x | y in den Graphen setzen)
*/
window.ERK = {
  "id": "proportional",
  "titel": "Proportionale Zuordnungen",
  "fach": "Mathe 7 · Zuordnungen",
  "kompetenzen": ["M78-FU-01.1", "M78-FU-04.1"],
  "lernzeit": "F1",
  "info": "Doppelt so viel, doppelt so teuer? Mit Tabelle und Graph.",
  "dauer": {"L": 5, "B": 8, "S": 10, "E": 11},
  "ziel": {
    "L": "sagen, was 2, 3 oder 4 Sachen kosten, wenn du den Preis für 1 Sache kennst.",
    "B": "mit dem Verdoppeln prüfen, ob eine Zuordnung [[proportional]] ist.",
    "S": "[[proportionale|proportional]] Zuordnungen in der Tabelle und am [[Graphen|Graph]] erkennen.",
    "E": "mit Tabelle, [[Quotient]] und [[Graph]] begründen, ob eine Zuordnung [[proportional]] ist."
  },
  "ueben": {"link": "../index.html?t=F1", "text": "Jetzt üben (Lernzeit F1)"},
  "weiter": {"id": "dreisatz", "text": "Weiter: Dreisatz"},

  "schritte": [
    {
      "szene": {"typ": "zuordnung", "x": "Anzahl", "y": "Preis in €", "werte": [[1, 4], [2, 8], [3, 12], [6, 24]]},
      "saetze": {
        "L": [{"t": "Ein Becher Saft kostet 4 €.", "do": ["dinge:🥤,1,4 €"]}, {"t": "Jetzt kaufst du 2 Becher.", "do": ["dinge:🥤,2,?"]}],
        "B": [{"t": "Ein Becher Saft kostet 4 €.", "do": ["dinge:🥤,1,4 €"]}, "Jeder Becher kostet gleich viel.", {"t": "Jetzt kaufst du 2 Becher.", "do": ["dinge:🥤,2,?"]}]
      },
      "mitmach": {
        "typ": "zahl",
        "frage": "Wie viel Euro kosten 2 Becher?",
        "loesung": 8, "einheit": "€",
        "hilfen": ["Rechne 4 + 4."],
        "typisch": [{"wert": 4, "text": "4 € kostet nur ein Becher. Du kaufst aber 2."}, {"wert": 6, "text": "Du hast 4 plus 2 gerechnet. Jeder Becher kostet aber 4 €."}],
        "weg": "4 + 4 = 8. Zwei Becher kosten 8 €.",
        "ende": ["dinge:🥤,2,8 €"],
        "gut": "Doppelt so viele Becher kosten doppelt so viel."
      }
    },
    {
      "nur": ["L"],
      "saetze": [{"t": "Jetzt sind es 3 Becher.", "do": ["dinge:🥤,3,?"]}],
      "mitmach": {
        "typ": "zahl",
        "frage": "Wie viel Euro kosten 3 Becher?",
        "loesung": 12, "einheit": "€",
        "hilfen": ["Rechne 4 + 4 + 4."],
        "typisch": [{"wert": 7, "text": "Du hast 4 plus 3 gerechnet. Jeder Becher kostet aber 4 €."}],
        "weg": "4 + 4 + 4 = 12. Drei Becher kosten 12 €.",
        "ende": ["dinge:🥤,3,12 €"],
        "gut": "3 mal 4 € sind 12 €."
      }
    },
    {
      "saetze": {
        "L": [
          {"t": "Wir schreiben alles in eine Tabelle.", "do": ["dinge:weg", "tabelle"]},
          {"t": "Oben steht: Wie viele Becher? Unten steht: Wie viel Euro?", "do": ["spalte:1,2,3"]}
        ],
        "B": [
          {"t": "Wir schreiben alles in eine Tabelle.", "do": ["dinge:weg", "tabelle"]},
          {"t": "Oben steht die Anzahl, unten der Preis.", "do": ["spalte:1,2,3"]},
          "So eine Tabelle heißt [[Wertetabelle]]. Zu jeder Anzahl gehört genau ein Preis."
        ]
      },
      "mitmach": {
        "L": {
          "typ": "wahl",
          "frage": "Du kaufst mehr Becher. Was passiert mit dem Preis?",
          "optionen": ["Es kostet mehr.", "Es kostet weniger.", "Es kostet gleich viel."],
          "richtig": 0,
          "falsch": ["", "Schau in die Tabelle: 1 Becher kostet 4 €, 2 Becher kosten 8 €.", "Schau in die Tabelle: 1 Becher kostet 4 €, 2 Becher kosten 8 €."],
          "hilfen": ["Schau in die untere Zeile. Werden die Zahlen größer oder kleiner?"],
          "gut": "Je mehr Becher, desto mehr Geld."
        }
      }
    },
    {
      "saetze": {
        "L": [
          {"t": "Schau: 1 Becher, dann doppelt so viele: 2 Becher.", "do": ["pfeil:1,2,· 2"]},
          "Der Preis ist auch doppelt so groß: erst 4 €, dann 8 €."
        ],
        "B": [
          {"t": "Schau auf die Pfeile: Doppelt so viele Becher, doppelter Preis.", "do": ["pfeil:1,2,· 2"]},
          {"t": "Dreimal so viele Becher, dreifacher Preis.", "do": ["pfeil-weg", "pfeil:1,3,· 3"]},
          {"t": "Jetzt springen wir von 3 auf 6 Becher.", "do": ["pfeil-weg", "spalte:4", "frage:4", "pfeil:3,4,· 2"]}
        ]
      },
      "mitmach": {
        "L": null,
        "B": {
          "typ": "zahl",
          "frage": "Wie viel Euro kosten 6 Becher?",
          "loesung": 24, "einheit": "€",
          "hilfen": ["6 ist das Doppelte von 3. Was ist das Doppelte von 12?"],
          "typisch": [{"wert": 15, "text": "Du hast 3 dazugezählt. Die Anzahl wird verdoppelt, also verdoppelst du auch den Preis."}, {"wert": 14, "text": "Du hast 12 plus 2 gerechnet. Verdoppeln heißt mal 2."}],
          "weg": "Oben mal 2, unten mal 2: 12 · 2 = 24.",
          "gut": "Oben mal 2, unten mal 2."
        }
      }
    },
    {
      "nur": ["L"],
      "szene": {"typ": "zuordnung"},
      "saetze": [{"t": "Neue Aufgabe: Ein Heft kostet 2 €. Du kaufst 5 Hefte.", "do": ["dinge:📘,5,?"]}],
      "mitmach": {
        "typ": "zahl",
        "frage": "Wie viel Euro kosten 5 Hefte?",
        "loesung": 10, "einheit": "€",
        "hilfen": ["Rechne 2 + 2 + 2 + 2 + 2."],
        "typisch": [{"wert": 7, "text": "Du hast 5 plus 2 gerechnet. Jedes Heft kostet aber 2 €."}],
        "weg": "2 + 2 + 2 + 2 + 2 = 10. Fünf Hefte kosten 10 €.",
        "ende": ["dinge:📘,5,10 €"],
        "gut": "5 mal 2 € sind 10 €."
      }
    },
    {
      "art": "merke",
      "szene": {"typ": "zuordnung", "x": "Anzahl", "y": "Preis in €", "werte": [[1, 4], [2, 8], [3, 12], [6, 24]], "zeige": ["tabelle", "spalte:alle"]},
      "saetze": {
        "L": [{"t": "Doppelt so viele Sachen kosten doppelt so viel Geld.", "do": ["pfeil:1,2,· 2"]}],
        "B": [
          {"t": "Oben mal 2, dann auch unten mal 2. Oben mal 3, dann auch unten mal 3.", "do": ["pfeil:1,2,· 2"]},
          "Wenn das immer klappt, heißt die Zuordnung [[proportional]]."
        ]
      }
    },
    {
      "nur": ["S", "E"],
      "szene": {"typ": "zuordnung", "x": "Anzahl", "y": "Preis in €", "werte": [[1, 4], [2, 8], [3, 12], [6, 24]], "zeige": ["tabelle", "spalte:alle"]},
      "saetze": [
        "Es gibt noch eine schnelle Probe: Teile jeden Preis durch die Anzahl.",
        {"t": "4 : 1 = 4. 8 : 2 = 4. 12 : 3 = 4. 24 : 6 = 4.", "do": ["quotient"]},
        "Der [[Quotient]] ist immer gleich. Also ist die Zuordnung proportional.",
        "Diese feste Zahl heißt [[Proportionalitätsfaktor]]. Hier ist sie der Preis für einen Becher."
      ]
    },
    {
      "nur": ["B", "S", "E"],
      "szene": {"typ": "zuordnung", "x": "Stunden", "y": "Preis in €", "werte": [[1, 8], [2, 10], [3, 12], [6, 18]]},
      "saetze": [
        {"t": "Jetzt fahren wir Tretboot. Schwimmwesten leihen kostet einmal 6 €.", "do": ["dinge:🦺,1,6 €"]},
        {"t": "Dazu kostet jede Stunde 2 €. Eine Stunde kostet also zusammen 8 €.", "do": ["dinge:weg", "tabelle", "spalte:1"]},
        {"t": "Zwei Stunden kosten 10 €, drei Stunden 12 €.", "do": ["spalte:2,3,4"]}
      ],
      "mitmach": {
        "typ": "wahl",
        "frage": "Ist diese Zuordnung proportional?",
        "optionen": ["Ja, denn je mehr Stunden, desto teurer.", "Nein, denn doppelt so viele Stunden kosten nicht doppelt so viel."],
        "richtig": 1,
        "falsch": ["Es wird zwar teurer. Aber prüfe das Verdoppeln: Ist 10 das Doppelte von 8?", ""],
        "hilfen": ["Schau auf 1 Stunde und 2 Stunden. Ist 10 das Doppelte von 8?"],
        "ende": ["pfeil:1,2,· 2,nicht · 2"],
        "gut": "Das Doppelte von 8 € wären 16 €. Zwei Stunden kosten aber nur 10 €."
      },
      "danach": {
        "B": ["Die Schwimmwesten bezahlst du nur einmal. Darum klappt das Verdoppeln nicht."],
        "S": [
          "Die Schwimmwesten bezahlst du nur einmal. Darum klappt das Verdoppeln nicht.",
          {"t": "Auch der Quotient ist nicht gleich: 8 €, dann 5 €, dann 4 € und dann 3 €.", "do": ["pfeil-weg", "quotient"]}
        ]
      }
    },
    {
      "nur": ["B", "S", "E"],
      "szene": {"typ": "zuordnung", "x": "Anzahl", "y": "Preis in €", "werte": [[1, 4], [2, 8], [3, 12], [6, 24]], "achsen": {"x": 7, "y": 28, "dx": 1, "dy": 4, "xt": "Anzahl", "yt": "Preis in €"}, "zeige": ["tabelle", "spalte:alle"]},
      "saetze": [
        {"t": "Zurück zum Saft. Jetzt zeichnen wir ein Bild zur Tabelle, den [[Graphen|Graph]].", "do": ["graph"]},
        {"t": "1 Becher kostet 4 €: 1 nach rechts, 4 nach oben. Dort kommt ein Punkt hin.", "do": ["markiere:1", "ablesen:1,4", "punkte:1"]},
        {"t": "2 Becher kosten 8 €: 2 nach rechts, 8 nach oben.", "do": ["markiere:2", "ablesen:2,8", "punkte:2"]},
        {"t": "Den nächsten Punkt setzt du.", "do": ["markiere:3", "ablesen:"]}
      ],
      "mitmach": {
        "typ": "setze",
        "frage": "3 Becher kosten 12 €. Ziehe den blauen Punkt an die richtige Stelle.",
        "x": 3, "y": 12,
        "hilfen": ["Gehe zuerst 3 nach rechts. Gehe dann nach oben bis zur 12."],
        "weg": "3 nach rechts, dann 12 nach oben.",
        "ende": ["punkte:3,4", "markiere:"],
        "gut": "3 nach rechts und 12 nach oben."
      }
    },
    {
      "nur": ["B", "S", "E"],
      "szene": {"typ": "zuordnung", "werte": [[1, 4], [2, 8], [3, 12], [6, 24]], "achsen": {"x": 7, "y": 28, "dx": 1, "dy": 4, "xt": "Anzahl", "yt": "Preis in €"}, "zeige": ["graph", "punkte:alle"]},
      "saetze": [
        "Lege in Gedanken ein Lineal an die Punkte. Was fällt dir auf?",
        {"t": "Alle Punkte liegen auf einer geraden Linie.", "do": ["gerade:4"]},
        "Die Linie fängt im Nullpunkt an. Das passt: 0 Becher kosten 0 €."
      ]
    },
    {
      "nur": ["B", "S", "E"],
      "szene": {"typ": "zuordnung", "achsen": {"x": 7, "y": 28, "dx": 1, "dy": 4, "xt": "Anzahl", "yt": "Preis in €"}, "zeige": ["graph", "gerade:4,0,A,1", "gerade:2,6,B,3"]},
      "mitmach": {
        "typ": "wahl",
        "frage": "Hier siehst du zwei Graphen. Welcher gehört zu einer proportionalen Zuordnung?",
        "optionen": ["Graph A", "Graph B", "beide"],
        "richtig": 0,
        "falsch": ["", "Graph B fängt bei 6 € an, nicht im Nullpunkt. Das ist das Tretboot mit den Schwimmwesten.", "Schau genau hin, wo die beiden Linien anfangen."],
        "hilfen": ["Welche Linie geht durch den Nullpunkt?"],
        "gut": "Graph A ist gerade und geht durch den Nullpunkt."
      }
    },
    {
      "nur": ["B", "S", "E"],
      "art": "merke",
      "szene": {"typ": "zuordnung", "achsen": {"x": 7, "y": 28, "dx": 1, "dy": 4, "xt": "Anzahl", "yt": "Preis in €"}, "zeige": ["graph", "gerade:4"]},
      "saetze": ["Der Graph einer proportionalen Zuordnung ist eine gerade Linie durch den Nullpunkt."]
    },
    {
      "nur": ["B"],
      "szene": {"typ": "zuordnung", "x": "Anzahl Hefte", "y": "Preis in €", "werte": [[2, 5], [4, 10], [6, 15]], "zeige": ["tabelle", "spalte:1,2", "frage:2", "pfeil:1,2,· 2,?"]},
      "saetze": ["Jetzt du: 2 Hefte kosten 5 €. Die Zuordnung ist proportional."],
      "mitmach": {
        "typ": "zahl",
        "frage": "Wie viel Euro kosten 4 Hefte?",
        "loesung": 10, "einheit": "€",
        "hilfen": ["4 ist das Doppelte von 2. Rechne unten auch mal 2."],
        "typisch": [{"wert": 7, "text": "Du hast 2 dazugezählt. Verdopple den Preis."}, {"wert": 20, "text": "5 € ist der Preis für 2 Hefte zusammen, nicht für ein Heft."}],
        "weg": "Oben mal 2, unten mal 2: 5 · 2 = 10.",
        "ende": ["pfeil-weg", "pfeil:1,2,· 2"],
        "gut": "Oben mal 2, unten mal 2."
      }
    },
    {
      "nur": ["S", "E"],
      "szene": {"typ": "zuordnung", "x": "Gewicht in kg", "y": "Preis in €", "werte": [[2, 5], [4, 10], [7, 17.5]], "zeige": ["tabelle", "spalte:alle", "frage:3"]},
      "saetze": ["Jetzt du: Äpfel werden nach Gewicht verkauft. Die Zuordnung ist proportional."],
      "mitmach": {
        "typ": "zahl",
        "frage": "Wie viel Euro kosten 7 kg?",
        "loesung": 17.5, "einheit": "€",
        "hilfen": ["Berechne zuerst den Preis für 1 kg: 5 € : 2.", "1 kg kostet 2,50 €. Rechne 2,50 € · 7."],
        "typisch": [{"wert": 13, "text": "Du hast 3 dazugezählt. Rechne mit dem Preis für 1 kg."}, {"wert": 35, "text": "5 € ist der Preis für 2 kg, nicht für 1 kg."}],
        "weg": "5 € : 2 = 2,50 €. Das ist der Preis für 1 kg. 2,50 € · 7 = 17,50 €.",
        "ende": ["quotient"],
        "gut": "Der Proportionalitätsfaktor ist 2,50 € je Kilogramm."
      }
    },
    {
      "nur": ["E"],
      "szene": {"typ": "zuordnung", "x": "Anzahl T-Shirts", "y": "Preis in €", "werte": [[1, 12], [2, 24], [3, 30]], "zeige": ["tabelle", "spalte:alle"]},
      "saetze": ["Angebot im Laden: Ein T-Shirt kostet 12 €, zwei kosten 24 €, drei kosten nur 30 €."],
      "mitmach": {
        "typ": "wahl",
        "frage": "Ist die Zuordnung proportional?",
        "optionen": ["Ja, denn 2 T-Shirts kosten doppelt so viel wie eins.", "Nein, denn beim dritten T-Shirt passt der Quotient nicht mehr."],
        "richtig": 1,
        "falsch": ["Ein Beispiel reicht nicht. Prüfe auch die dritte Spalte: 30 : 3.", ""],
        "hilfen": ["Berechne für jede Spalte den Preis für ein T-Shirt."],
        "ende": ["quotient"],
        "gut": "30 : 3 = 10. Der Quotient muss in *allen* Spalten gleich sein."
      }
    }
  ],

  "zusammenfassung": {
    "L": ["Je mehr Sachen, desto mehr Geld.", "Doppelt so viele Sachen kosten doppelt so viel Geld."],
    "B": ["Proportional heißt: Oben mal 2, dann auch unten mal 2.", "Kostet etwas einmal extra, ist es nicht proportional.", "Der Graph ist eine gerade Linie durch den Nullpunkt."],
    "S": ["Proportional heißt: Oben mal 2, dann auch unten mal 2.", "Der Quotient ist immer gleich. Er heißt Proportionalitätsfaktor.", "Der Graph ist eine gerade Linie durch den Nullpunkt."]
  }
};
