# Auswertung Usability-Test

Grundlage: [Protokolle P1 und P2](protokolle.md) vom 16.12.2026, Version [`v1.0-evaluation`](https://github.com/12Juve34/bergtag-rechner/tree/v1.0-evaluation).

## Kennzahlen

| Aufgabe               | P1                | P2             | Ohne Hilfe gelöst           |
| --------------------- | ----------------- | -------------- | --------------------------- |
| 1 Kosten herausfinden | ja, schnell       | ja, schnell    | 2 von 2                     |
| 2 Sparen und behalten | ja, brauchte Zeit | mit Hilfe      | 1 von 2                     |
| 3 Plan anpassen       | ja, schnell       | ja, schnell    | 2 von 2                     |
| 4 Plan entfernen      | ja, kurz gesucht  | ja, 2. Versuch | 2 von 2                     |
| **Total**             |                   |                | **7 von 8 Aufgaben (88 %)** |

Probleme beim Finden einer Funktion gab es bei 4 von 8 Aufgaben, alle bei Aufgabe 2 (Sparen) und 4 (Löschen).

## Issue Map

Pro Arbeitsschritt die Fragestellung aus dem [Testplan](testplan.md) und darunter die beobachteten Issues.

| Arbeitsschritt | Fragestellung                                         | P1                                          | P2                                                                                                         |
| -------------- | ----------------------------------------------------- | ------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| 1 Berechnen    | Versteht man, wie sich der Preis zusammensetzt?       | ✓ keine Probleme                            | ✓ keine Probleme, Gestaltung gelobt                                                                        |
| 2 Sparen       | Findet man ohne Hilfe heraus, wie man günstiger wird? | I1 Spartipp erst nach einiger Zeit gefunden | I1 Spartipp nicht gefunden, Hilfe nötig · I3 Wie sind geschätzte Zahlen zu verstehen? · Idee: Anbieterlink |
| 2 Speichern    | Findet man den Plan später wieder?                    | ✓                                           | ✓                                                                                                          |
| 3 Anpassen     | Kann man den Plan ohne Hilfe ändern?                  | ✓ schnell                                   | ✓ schnell                                                                                                  |
| 4 Löschen      | Kann man den Plan ohne Hilfe löschen?                 | I2 Am Anfang kurz orientierungslos          | I2 Erst beim 2. Versuch gefunden                                                                           |
| Ganzer Tag     | Weitere Wünsche                                       | Idee: Löschen in der Übersicht              | Idee: Budget eingeben (I4)                                                                                 |

## Bewertung der Issues

Schweregrad: 0 kein Problem · 1 kosmetisch · 2 klein · 3 gross · 4 Katastrophe.

| Nr. | Issue                                                                                       | Betroffen            | Schweregrad          | Entscheid                         |
| --- | ------------------------------------------------------------------------------------------- | -------------------- | -------------------- | --------------------------------- |
| I1  | Spartipp ist schwer zu finden; er steht unter Aufteilung und Vergleich, weit weg vom Total. | P1, P2 (Hilfe nötig) | 3 gross              | ändern, hoch                      |
| I2  | Löschen ist nicht sofort auffindbar; es liegt nur auf der Detailseite eines Plans.          | P1, P2               | 2 klein              | ändern, mittel                    |
| I3  | Unklar, wie die geschätzten Preise einzuordnen sind.                                        | P2                   | 2 klein              | seit US-7 umgesetzt (siehe unten) |
| I4  | Wunsch: eigenes Budget eingeben und passende Möglichkeiten sehen.                           | P2                   | – (neue Anforderung) | als Erweiterung umsetzen          |

## Handlungsempfehlungen

1. **Spartipp direkt beim Preis (I1, hoch) → [US-9](https://github.com/12Juve34/bergtag-rechner/issues/10):** Den Spartipp als eigene, gut sichtbare Karte direkt unter dem Total zeigen, mit dem konkreten Nutzen in Franken, wo er belegbar ist (z. B. Flumserberg: Picknick CHF 10 statt Restaurant CHF 28, also CHF 18 günstiger; Modellwerte aus dem [Preismodell](../preismodell.md)). Keine erfundenen Rabatte.
2. **Löschen in der Übersicht (I2, mittel) → [US-10](https://github.com/12Juve34/bergtag-rechner/issues/11):** In «Meine Bergtage» auf jeder Karte einen Link «Löschen» anbieten, die Bestätigung bleibt.
3. **Budget-Check (I4) → [US-11](https://github.com/12Juve34/bergtag-rechner/issues/12):** Budget eingeben, Differenz zum Preis anzeigen und passende Sparmöglichkeiten nennen. Diese Idee stammt direkt aus dem Test und wird eine Erweiterung (README Kap. 4.1).

**Schon umgesetzt seit dem Test:** Mit US-6 und US-7 (21.12.2026) verlinkt das Ergebnis die Anbieter-Websites, die Preise stammen von den Anbietern mit Datum, und das Ergebnis zeigt «geschätzt» oder «Teilbetrag» mit Erklärung. Damit sind der Wunsch nach Anbieterlinks und Issue I3 aufgenommen. Ob das für Nutzende reicht, ist noch nicht getestet.

Die drei Verbesserungen sind als User Stories US-9 bis US-11 im gleichen Schema erfasst ([User Stories](../user-stories.md)) und als Issues #10 bis #12 im Backlog des [Projektboards](https://github.com/users/12Juve34/projects/1).

## Fazit

Das Konzept stimmt: Den Kern der App, also Kosten berechnen und einen Plan anpassen, haben beide Personen schnell und ohne Hilfe geschafft. Die Probleme liegen bei der Auffindbarkeit von zwei Funktionen (Spartipp, Löschen), nicht beim Ablauf an sich.

## Grenzen

- Nur zwei Testpersonen, beide aus der Kleinklasse. Die Ergebnisse zeigen Tendenzen, keine gesicherten Zahlen.
- Zeiten nicht gestoppt, nur grob notiert. Darum gibt es keine mittlere Zeit pro Aufgabe.
- Die Abschlussfragen und ein Fragebogen (z. B. SUS) wurden aus Zeitgründen nicht gemacht. Darum gibt es keinen SUS-Score.
- Getestet wurde die Version vor US-6 und US-7. Die neuen Tarife, die Altersabfrage und der Teilbetrag sind noch nicht mit Nutzenden geprüft.
