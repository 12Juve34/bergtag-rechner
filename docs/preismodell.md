# Wie der Preis berechnet wird

Stand: 21.12.2026, Modell `2026-12-v2` (nach US-6 und US-7). Die Quellen stehen in [preisquellen.md](preisquellen.md).

Der Preis pro Person setzt sich aus vier Teilen zusammen. Die Berechnung läuft immer auf dem Server in [`src/lib/preis.js`](../src/lib/preis.js). Preise aus dem Browser werden nie übernommen.

1. **Tarifgruppe bestimmen:** aus Gebiet, Alter am Reisetag und (nur Hoch-Ybrig) Lernenden-/Studierendenausweis.
2. **Ticket:** Skitageskarte oder beim Wandern die Bergbahn. Beim Flumserberg gilt an Wochenenden und Feiertagen ein höherer Tarif. Mit Halbtax oder GA gilt bei der Bergbahn der Abo-Tarif, falls der Anbieter einen hat.
3. **Miete:** nur bei Ski mit Mietausrüstung, je nach Alter oder Tarifgruppe.
4. **Anreise:** Zug (Modellwert, Halbtax halbiert, GA gratis) oder Auto (TCS-Kilometerkosten plus Parkplatz, geteilt durch die Personen).
5. **Essen:** Picknick CHF 10 oder Restaurant je Gebiet.

Fehlt ein belegter Preis, wird er nie als 0 gerechnet. Das Ergebnis heisst dann «Teilbetrag» und nennt den fehlenden Teil. Für Daten ausserhalb der Saison 01.11.2026–30.04.2027 gibt es keinen bestätigten Preis.

## Referenzbeispiel

Flumserberg, Samstag 09.01.2027, ab Zürich, Ski, 19 Jahre, kein Abo, Mietausrüstung, Picknick, Zug:

| Teil                       | CHF        |
| -------------------------- | ---------- |
| Zug retour (Modell)        | 25.00      |
| Skipass Jugend, Wochenende | 61.00      |
| Miete Ski + Schuhe         | 68.00      |
| Picknick                   | 10.00      |
| **Total pro Person**       | **164.00** |

Mit 20 Jahren gilt der Erwachsenentarif (76.00), das Total steigt auf 179.00.

## Änderung gegenüber Übung 11

Bis zum 21.12.2026 rechnete die App mit frei gewählten Beispielpreisen, einer Kategorie «unter 25» und einem angenommenen Online-Rabatt von 20 %. Das Rechenbeispiel aus meinem Mockup (130 → 118 → 83) stammt aus dieser Zeit. Mit US-6 und US-7 habe ich diese Annahmen durch belegte Anbieterpreise ersetzt, weil der Rabatt nicht belegbar war und «unter 25» nicht den echten Altersgrenzen entspricht. Der Spartipp verweist jetzt auf das Ticketangebot des Anbieters statt einen erfundenen Rabatt abzuziehen.
