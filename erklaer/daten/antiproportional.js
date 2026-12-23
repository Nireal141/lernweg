/*
  Erklärseite: Antiproportionale Zuordnungen mit Dreisatz (Mathe 7, Reihe Zuordnungen)
  Aufbau und Niveaus wie in daten/winkelsumme.js, Bild-Befehle der Szene "zuordnung" wie in daten/proportional.js.
*/
window.ERK = {
  "id": "antiproportional",
  "titel": "Antiproportionale Zuordnungen",
  "fach": "Mathe 7 · Zuordnungen",
  "kompetenzen": ["M78-FU-01.1", "M78-FU-06.2"],
  "lernzeit": "F5",
  "info": "Doppelt so viele teilen, jeder zahlt die Hälfte. Mit Dreisatz.",
  "dauer": {"L": 4, "B": 7, "S": 9, "E": 10},
  "ziel": {
    "L": "Sachen gerecht verteilen und sagen, was passiert, wenn mehr Kinder kommen.",
    "B": "erkennen, wann eine Zuordnung [[antiproportional]] ist, und einfache Aufgaben dazu lösen.",
    "S": "[[antiproportionale|antiproportional]] Zuordnungen am [[Produkt]] erkennen und mit dem [[Dreisatz]] rechnen.",
    "E": "[[antiproportionale|antiproportional]] Zuordnungen sicher von anderen unterscheiden und mit dem [[Dreisatz]] rechnen."
  },
  "ueben": {"link": "../index.html?t=F5", "text": "Jetzt üben (Lernzeit F5)"},
  "weiter": {"id": "proportional", "text": "Nochmal: proportional"},

  "schritte": [
    {
      "nur": ["L"],
      "szene": {"typ": "zuordnung"},
      "saetze": [{"t": "Hier sind 12 Erdbeeren. 2 Kinder teilen gerecht.", "do": ["gruppen:🍓,12,2"]}],
      "mitmach": {
        "typ": "zahl",
        "frage": "Wie viele Erdbeeren bekommt jedes Kind?",
        "loesung": 6, "einheit": "",
        "hilfen": ["Zähle die Erdbeeren auf einem Teller."],
        "typisch": [{"wert": 12, "text": "12 sind alle Erdbeeren zusammen. Zähle nur einen Teller."}],
        "weg": "Auf jedem Teller liegen 6 Erdbeeren.",
        "gut": "Jedes Kind bekommt 6 Erdbeeren."
      }
    },
    {
      "nur": ["L"],
      "saetze": ["Jetzt kommen noch 2 Kinder dazu.", {"t": "4 Kinder teilen die 12 Erdbeeren gerecht.", "do": ["gruppen:🍓,12,4"]}],
      "mitmach": {
        "typ": "zahl",
        "frage": "Wie viele Erdbeeren bekommt jetzt jedes Kind?",
        "loesung": 3, "einheit": "",
        "hilfen": ["Zähle die Erdbeeren auf einem Teller."],
        "typisch": [{"wert": 12, "text": "12 sind alle Erdbeeren zusammen. Zähle nur einen Teller."}, {"wert": 4, "text": "4 ist die Zahl der Kinder. Zähle die Erdbeeren auf einem Teller."}],
        "weg": "Auf jedem Teller liegen 3 Erdbeeren.",
        "gut": "Jedes Kind bekommt 3 Erdbeeren."
      }
    },
    {
      "nur": ["L"],
      "mitmach": {
        "typ": "wahl",
        "frage": "Es kommen mehr Kinder. Was passiert?",
        "optionen": ["Jedes Kind bekommt mehr.", "Jedes Kind bekommt weniger.", "Jedes Kind bekommt gleich viel wie vorher."],
        "richtig": 1,
        "falsch": ["Es sind immer noch 12 Erdbeeren. Mehr Kinder müssen sie teilen.", "", "Erst waren es 6 für jedes Kind, dann 3."],
        "hilfen": ["Erst waren es 6 für jedes Kind, dann 3."],
        "gut": "Je mehr Kinder, desto weniger bekommt jedes."
      }
    },
    {
      "nur": ["L"],
      "szene": {"typ": "zuordnung"},
      "saetze": [{"t": "Jetzt sind es 10 Kekse. 5 Kinder teilen gerecht.", "do": ["gruppen:🍪,10,5"]}],
      "mitmach": {
        "typ": "zahl",
        "frage": "Wie viele Kekse bekommt jedes Kind?",
        "loesung": 2, "einheit": "",
        "hilfen": ["Zähle die Kekse auf einem Teller."],
        "typisch": [{"wert": 5, "text": "5 ist die Zahl der Kinder. Zähle die Kekse auf einem Teller."}],
        "weg": "Auf jedem Teller liegen 2 Kekse.",
        "gut": "Jedes Kind bekommt 2 Kekse."
      }
    },
    {
      "nur": ["L"],
      "art": "merke",
      "szene": {"typ": "zuordnung", "zeige": ["gruppen:🍓,12,4"]},
      "saetze": ["Doppelt so viele Kinder: Jedes Kind bekommt nur die Hälfte."]
    },

    {
      "nur": ["B", "S", "E"],
      "szene": {"typ": "zuordnung", "x": "Anzahl Personen", "y": "€ pro Person", "werte": [[1, 60], [2, 30], [3, 20], [6, 10]]},
      "saetze": [
        "Ein Partyraum kostet 60 € Miete. Alle teilen sich den Preis gerecht.",
        {"t": "Feiert nur eine Person, zahlt sie die ganzen 60 €.", "do": ["tabelle", "spalte:1"]},
        {"t": "Jetzt sind es 2 Personen, also doppelt so viele.", "do": ["spalte:2", "frage:2"]}
      ],
      "mitmach": {
        "typ": "zahl",
        "frage": "Wie viel Euro zahlt jetzt jede Person?",
        "loesung": 30, "einheit": "€",
        "hilfen": ["2 Personen teilen sich 60 €."],
        "typisch": [{"wert": 120, "text": "Der Raum kostet immer noch 60 €. Sie teilen sich den Preis."}, {"wert": 60, "text": "60 € kostet der ganze Raum. Zwei Personen teilen sich das."}],
        "weg": "60 : 2 = 30. Jede Person zahlt 30 €.",
        "gut": "Jede Person zahlt nur noch die Hälfte."
      }
    },
    {
      "nur": ["B", "S", "E"],
      "saetze": [
        {"t": "Oben mal 2, aber unten geteilt durch 2.", "do": ["pfeil:1,2,· 2,: 2"]},
        {"t": "Bei 3 Personen: oben mal 3, unten geteilt durch 3.", "do": ["pfeil-weg", "spalte:3", "pfeil:1,3,· 3,: 3"]},
        {"t": "Jetzt springen wir von 3 auf 6 Personen.", "do": ["pfeil-weg", "spalte:4", "frage:4", "pfeil:3,4,· 2,?"]}
      ],
      "mitmach": {
        "typ": "zahl",
        "frage": "Wie viel Euro zahlt jede Person, wenn 6 mitfeiern?",
        "loesung": 10, "einheit": "€",
        "hilfen": ["Von 3 auf 6 ist es das Doppelte. Also halbierst du 20 €."],
        "typisch": [{"wert": 40, "text": "Mehr Personen zahlen weniger, nicht mehr. Halbiere 20 €."}, {"wert": 17, "text": "Du hast 3 abgezogen. Oben wird verdoppelt, also wird unten halbiert."}],
        "weg": "Oben mal 2, unten geteilt durch 2: 20 : 2 = 10.",
        "ende": ["pfeil-weg", "pfeil:3,4,· 2,: 2"],
        "gut": "Oben mal 2, unten geteilt durch 2."
      }
    },
    {
      "nur": ["B", "S", "E"],
      "art": "merke",
      "saetze": [
        {"t": "Oben mal 2, dann unten geteilt durch 2. Oben mal 3, dann unten geteilt durch 3.", "do": ["pfeil-weg", "pfeil:1,2,· 2,: 2"]},
        "Wenn das immer klappt, heißt die Zuordnung [[antiproportional]]."
      ]
    },
    {
      "nur": ["S", "E"],
      "szene": {"typ": "zuordnung", "x": "Anzahl Personen", "y": "€ pro Person", "werte": [[1, 60], [2, 30], [3, 20], [6, 10]], "zeige": ["tabelle", "spalte:alle"]},
      "saetze": [
        "Auch hier gibt es eine schnelle Probe: Nimm in jeder Spalte die beiden Zahlen mal.",
        {"t": "1 · 60 = 60. 2 · 30 = 60. 3 · 20 = 60. 6 · 10 = 60.", "do": ["produkt"]},
        "Das [[Produkt]] ist immer gleich. Hier ist es die Miete für den ganzen Raum."
      ]
    },
    {
      "nur": ["S", "E"],
      "szene": {"typ": "zuordnung", "werte": [[1, 60], [2, 30], [3, 20], [6, 10]], "achsen": {"x": 8, "y": 60, "dx": 1, "dy": 5, "xt": "Personen", "yt": "€ pro Person"}, "zeige": ["graph"]},
      "saetze": [
        {"t": "So sieht der [[Graph]] aus. Zuerst die Punkte aus der Tabelle.", "do": ["punkte:alle"]},
        {"t": "Die Punkte liegen nicht auf einer geraden Linie, sondern auf einer Kurve.", "do": ["kurve:60"]},
        "Die Kurve fällt erst steil und dann immer flacher. Sie berührt die Achsen nie."
      ],
      "mitmach": {
        "typ": "setze",
        "frage": "Wie viel zahlt jede Person bei 4 Personen? Rechne und setze den Punkt.",
        "x": 4, "y": 15,
        "hilfen": ["Rechne 60 : 4. Gehe dann 4 nach rechts und so weit nach oben."],
        "weg": "60 : 4 = 15. Also 4 nach rechts und 15 nach oben.",
        "gut": "60 : 4 = 15. Der Punkt liegt genau auf der Kurve."
      }
    },
    {
      "nur": ["B", "S", "E"],
      "szene": {"typ": "zuordnung"},
      "saetze": [
        "Auch hier hilft der [[Dreisatz]]: 4 Kinder brauchen 6 Stunden, um Flyer zu verteilen. Wie lange brauchen 3 Kinder?",
        {"t": "Satz 1: Was wissen wir? 4 Kinder brauchen 6 Stunden.", "do": ["satz:4 Kinder,6 Stunden"]},
        {"t": "Satz 2: Wir gehen auf 1 Kind. Links rechnen wir geteilt durch 4.", "do": ["satz:1 Kind,?", "satzpfeil:1,: 4,?"]}
      ],
      "mitmach": {
        "typ": "wahl",
        "frage": "Ein Kind verteilt alle Flyer allein. Was rechnest du rechts?",
        "optionen": ["6 Stunden geteilt durch 4", "6 Stunden mal 4"],
        "richtig": 1,
        "falsch": ["Dann wäre ein Kind allein schneller als vier Kinder. Das kann nicht stimmen.", ""],
        "hilfen": ["Braucht ein Kind allein länger oder kürzer als vier Kinder zusammen?"],
        "ende": ["satzpfeil:1,: 4,· 4", "satzwert:2,24 Stunden"],
        "gut": "Ein Kind allein braucht viel länger: 6 · 4 = 24 Stunden."
      }
    },
    {
      "nur": ["B", "S", "E"],
      "szene": {"typ": "zuordnung", "zeige": ["satz:4 Kinder,6 Stunden", "satz:1 Kind,24 Stunden", "satzpfeil:1,: 4,· 4"]},
      "saetze": [{"t": "Satz 3: Jetzt gehen wir auf 3 Kinder. Links rechnen wir mal 3.", "do": ["satz:3 Kinder,?", "satzpfeil:2,· 3,: 3"]}],
      "mitmach": {
        "typ": "zahl",
        "frage": "Rechts rechnest du geteilt durch 3. Wie viele Stunden brauchen 3 Kinder?",
        "loesung": 8, "einheit": "Stunden",
        "hilfen": ["Rechne 24 : 3."],
        "typisch": [{"wert": 72, "text": "Drei Kinder sind schneller als eins. Hier musst du teilen."}, {"wert": 4.5, "text": "Weniger Kinder brauchen länger als 6 Stunden, nicht kürzer."}],
        "weg": "24 : 3 = 8. Drei Kinder brauchen 8 Stunden.",
        "ende": ["satzwert:3,8 Stunden"],
        "gut": "Weniger Kinder brauchen länger. Das passt."
      },
      "danach": ["Links und rechts stehen hier immer die umgekehrten Rechenzeichen."]
    },
    {
      "nur": ["B"],
      "szene": {"typ": "zuordnung", "zeige": ["satz:2 Pumpen,10 Stunden", "satz:4 Pumpen,?", "satzpfeil:1,· 2,?"]},
      "saetze": ["Jetzt du: 2 Pumpen brauchen 10 Stunden, um ein Becken zu leeren."],
      "mitmach": {
        "typ": "zahl",
        "frage": "Wie viele Stunden brauchen 4 Pumpen?",
        "loesung": 5, "einheit": "Stunden",
        "hilfen": ["Doppelt so viele Pumpen brauchen nur halb so lange."],
        "typisch": [{"wert": 20, "text": "Mehr Pumpen sind schneller fertig. Halbiere die Zeit."}, {"wert": 8, "text": "Du hast 2 abgezogen. Oben wird verdoppelt, also wird die Zeit halbiert."}],
        "weg": "Doppelt so viele Pumpen, halbe Zeit: 10 : 2 = 5.",
        "ende": ["satzwert:2,5 Stunden", "satzpfeil:1,· 2,: 2"],
        "gut": "Doppelt so viele Pumpen brauchen nur halb so lange."
      }
    },
    {
      "nur": ["S", "E"],
      "szene": {"typ": "zuordnung", "zeige": ["satz:6 Hasen,10 Tage"]},
      "saetze": ["Jetzt du: Ein Sack Futter reicht für 6 Hasen 10 Tage."],
      "mitmach": {
        "typ": "zahl",
        "frage": "Wie viele Tage reicht das Futter für 4 Hasen?",
        "loesung": 15, "einheit": "Tage",
        "hilfen": ["Wie lange reicht das Futter für einen Hasen? Rechne 10 · 6.", "Für einen Hasen reicht es 60 Tage. Rechne jetzt 60 : 4."],
        "typisch": [{"wert": 12, "text": "Du hast 2 dazugezählt. Geh zuerst auf 1 Hasen."}, {"wert": 60, "text": "60 Tage reicht es für einen Hasen. Jetzt noch geteilt durch 4."}],
        "weg": "10 · 6 = 60. Für einen Hasen reicht es 60 Tage. 60 : 4 = 15.",
        "ende": ["satz:1 Hase,60 Tage", "satzpfeil:1,: 6,· 6", "satz:4 Hasen,15 Tage", "satzpfeil:2,· 4,: 4"],
        "gut": "Weniger Hasen, also reicht das Futter länger."
      }
    },
    {
      "nur": ["E"],
      "szene": {"typ": "zuordnung", "x": "Stunden", "y": "Länge in cm", "werte": [[1, 18], [2, 16], [3, 14], [6, 8]], "zeige": ["tabelle", "spalte:alle"]},
      "saetze": ["Eine Kerze ist 20 cm lang. In jeder Stunde brennt sie 2 cm ab. Je mehr Stunden, desto kürzer die Kerze."],
      "mitmach": {
        "typ": "wahl",
        "frage": "Ist die Zuordnung antiproportional?",
        "optionen": ["Ja, denn je mehr Stunden, desto kürzer.", "Nein, denn das Produkt ist nicht gleich."],
        "richtig": 1,
        "falsch": ["Das reicht nicht. Nach 2 Stunden müsste sie halb so lang sein wie nach 1 Stunde.", ""],
        "hilfen": ["Rechne in jeder Spalte Stunden mal Länge."],
        "ende": ["produkt"],
        "gut": "1 · 18 = 18, aber 2 · 16 = 32. Je mehr, desto weniger reicht allein nicht aus."
      }
    },
    {
      "nur": ["B", "S", "E"],
      "ohneBild": true,
      "saetze": ["Zum Schluss die wichtigste Frage: Welche Zuordnung passt?"],
      "mitmach": {
        "typ": "wahl",
        "frage": "Welche Zuordnung ist antiproportional?",
        "optionen": ["Anzahl der Brötchen und der Preis", "Anzahl der Helfer und die Zeit zum Aufräumen", "Alter und Schuhgröße"],
        "richtig": 1,
        "falsch": ["Doppelt so viele Brötchen kosten doppelt so viel. Das ist proportional.", "", "Mit 20 Jahren hast du keine halb so großen Füße wie mit 10. Hier passt keine Regel."],
        "hilfen": ["Bei welcher Zuordnung halbiert sich das eine, wenn sich das andere verdoppelt?"],
        "gut": "Doppelt so viele Helfer brauchen nur halb so lange, wenn alle gleich schnell arbeiten."
      }
    }
  ],

  "zusammenfassung": {
    "L": ["Je mehr Kinder teilen, desto weniger bekommt jedes.", "Doppelt so viele Kinder: Jedes bekommt die Hälfte."],
    "B": ["Antiproportional heißt: Oben mal 2, dann unten geteilt durch 2.", "Beim Dreisatz stehen links und rechts die umgekehrten Rechenzeichen.", "Prüfe immer: Muss mehr oder weniger herauskommen?"],
    "S": ["Antiproportional heißt: Oben mal 2, dann unten geteilt durch 2.", "Das Produkt ist immer gleich.", "Der Graph ist eine fallende Kurve.", "Beim Dreisatz stehen links und rechts die umgekehrten Rechenzeichen."]
  }
};
