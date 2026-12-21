# Preisquellen

Stand der Tarife: Winter 2026/27, geprüft am 21.12.2026 (US-6 und US-7). Die Werte stehen im Code in [`src/lib/server/katalog.js`](../src/lib/server/katalog.js). Die App verwendet sie nur für Daten vom 01.11.2026 bis 30.04.2027. Ausserhalb dieser Zeit zeigt sie keinen bestätigten Preis an.

## Belegte Anbieterpreise (pro Tag, CHF)

| Gebiet            | Skitageskarte                                                                        | Bergbahn (Wandern)                                                                | Miete Ski + Schuhe                      | Parkplatz               | Quellen                                                                                                                                                                                                                                                                                                                                                                                        |
| ----------------- | ------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------- | --------------------------------------- | ----------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Flumserberg       | Werktag: Jugend 57.50, Erwachsene 72 · Wochenende/Feiertag: Jugend 61, Erwachsene 76 | Tannenboden–Maschgenkamm retour: Jugend 31, Erwachsene 39 (mit Abo 15.50 / 19.50) | bis 14 J. 38, ab 15 J. 68               | 8                       | [Skitickets](https://www.flumserberg.ch/de/informationen/Tarife-Tickets/Ein-Mehrtages-Skitickets) · [Bergbahn](https://www.flumserberg.ch/de/informationen/Tarife-Tickets/Skitouren-Winterwandern-Schneeschuhlaufen) · [Miete](https://dok.intersportflumserberg.ch/intersport_flumserberg_rent.pdf) · [Parkplatz](https://www.flumserberg.ch/parkplatz)                                       |
| Hoch-Ybrig        | Erwachsene 62, Lernende/Studierende mit Ausweis 56, Senioren 56, Kinder 35           | 3S-Bahn retour: 30 (Kinder 19)                                                    | 55                                      | gratis für Bahnbenutzer | [Tageskarten](https://www.hoch-ybrig.ch/winter/tarife/tages-nachmittagskarten/) · [Einzeltickets](https://www.hoch-ybrig.ch/winter/tarife/einzeltickets/) · [Miete](https://www.holdener-sport.ch/vermietung/tagesmiete/) · [Anreise](https://www.hoch-ybrig.ch/winter/gebiet/anreise/)                                                                                                        |
| LAAX              | dynamisch, kein Festpreis                                                            | Fussgänger-Tageskarte: Jugend 30, Erwachsene 60                                   | 79.97 (inkl. 10 % Schutzgebühr)         | 13.60                   | [Skitickets](https://shop.laax.com/products/ski-daytickets) · [Tickets](https://www.laax.com/de/tickets) · [Miete](https://laaxrental.com/angebot/ski-oder-snowboard) · [Parkieren](https://www.laax.com/de/transportation)                                                                                                                                                                    |
| Engelberg–TITLIS  | dynamisch, kein Festpreis                                                            | Engelberg–TITLIS retour online: Kinder 51, Jugend/Erwachsene 102 (mit Abo 51)     | ab 30 (bis 15 J.), ab 55                | 10                      | [Skitickets](https://shop.titlis.ch/ski-and-snowboard) · [Preise](https://www.titlis.ch/de/informationen/preise) · [Miete](https://achermannsport.ch/mieten/engelberg/) · [Parkplätze](https://www.titlis.ch/de/informationen/zusatzangebote)                                                                                                                                                  |
| Stoos             | dynamisch, kein Festpreis                                                            | Stoos–Fronalpstock retour: 36 (Kinder 13.20)                                      | 60 (Kinder 40)                          | 13                      | [Skitickets](https://www.stoos.ch/de/pages/wintersportticket-tages-mehrtageskarte) · [Bergbahn](https://stoos.axess.shop/de/Products/Tickets/Quantity/357/205/2896) · [Miete](https://www.stoos.ch/de/pages/miete-skidepot-und-wintersportausruestung) · [Parkieren](https://www.stoos.ch/en/pages/prices-parking)                                                                             |
| Arosa Lenzerheide | Kinder 29, Jugend 59, Junge Erwachsene (18–26) 75, Erwachsene 89                     | Winterwander-Tageskarte: Jugend 37, Junge Erwachsene 48, Erwachsene 56            | bis 12 J. 22, bis 15 J. 33, ab 16 J. 62 | 8                       | [Ticket-Flyer](https://arosalenzerheide.swiss/2-pdf/03_bergbahnen/unternehmen/B2B/tarife/winter/de/ABB-LBB_Ticket-Flyer-Individualtarif_Winter_DE.pdf) · [Tarife](https://arosalenzerheide.swiss/de/Skigebiet/Bergbahnen/Tickets-Tarife-Winter) · [Miete](https://www.intersport-arosa.ch/mieten/) · [Parkplatz](https://arosalenzerheide.zendesk.com/hc/de/articles/45531065415441-Parkplatz) |

## Altersgrenzen (Tarifgruppen)

Die App fragt das Alter am Reisetag und wählt daraus die Tarifgruppe des Anbieters (Funktion `tarifgruppe()` in [`src/lib/preis.js`](../src/lib/preis.js)). Das Ergebnis zeigt die verwendete Gruppe an.

| Gebiet            | Kinder | Jugend | Weitere Gruppen                                               |
| ----------------- | ------ | ------ | ------------------------------------------------------------- |
| Flumserberg       | 6–15   | 16–19  | Erwachsene ab 20                                              |
| Hoch-Ybrig        | 6–15   | –      | Lernende/Studierende unter 25 nur mit Ausweis; Senioren ab 60 |
| LAAX              | 6–15   | 16–17  | Senioren ab 64                                                |
| Stoos             | 6–15   | 16–19  | Senioren ab 64                                                |
| Arosa Lenzerheide | 6–12   | 13–17  | Junge Erwachsene 18–26                                        |
| Engelberg–TITLIS  | 6–15   | 16–19  | –                                                             |

## Dynamische oder fehlende Preise

Bei LAAX, Engelberg–TITLIS und Stoos hängt der Skipass vom Datum und vom Kaufzeitpunkt ab. Die App erfindet dafür keinen Betrag:

- Das Formular zeigt einen Link zum Anbieter und ein Feld, in das man den Preis selbst eintragen kann.
- Ohne diesen Preis zeigt das Ergebnis einen **Teilbetrag** und nennt, welcher Preis fehlt.
- Selbst eingetragene Preise werden im Ergebnis als «manuell eingetragen» markiert.

## Modellwerte (nicht beim Anbieter belegt)

| Wert                             | Annahme                                                               | Grundlage                                                                                                          |
| -------------------------------- | --------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| Zugpreis ab Zürich               | fester Betrag pro Gebiet, Halbtax × 0.5, GA = 0                       | vereinfachtes Modell, keine echte Verbindung                                                                       |
| Startort Winterthur / St. Gallen | Faktor 1.1 / 0.9 gegenüber Zürich                                     | grobe Schätzung                                                                                                    |
| Autokosten                       | Strecke × 2 × CHF 0.74 pro km + Parkplatz, geteilt durch die Personen | [TCS Kilometerkosten 2026](https://www.tcs.ch/assets/docs/presse/2026/250106-medienmitteilung-kilometerkosten.pdf) |
| Essen                            | Picknick CHF 10, Restaurant je Gebiet geschätzt                       | eigene Schätzung                                                                                                   |

## Prüfung

Die Tarife wurden am 21.12.2026 mit einem KI-Agenten auf den Anbieterseiten recherchiert (siehe [KI-Protokoll](ki-einsatz.md)). Als Stichprobe stimmen die Hoch-Ybrig-Werte (Erwachsene 62, Senioren 56, Kinder 35) mit [bergfex](https://www.bergfex.com/ybrig/preise/) überein. Preise können sich während der Saison ändern. Vor einem echten Ausflug sollte man sie beim Anbieter prüfen.
