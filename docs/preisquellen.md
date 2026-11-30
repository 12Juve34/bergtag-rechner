# Preisquellen und offene Annahmen

Geprüft am 30.11.2026. Die Prüfung trennt belegte Rechenansätze von den Beispieldaten im Prototyp. Ein Quellenlink allein macht aus einer Beispielzahl noch keinen echten Tarif.

## Was durch eine Originalquelle gestützt ist

| Baustein   | Originalquelle und Stand                                                                                                        | Was daraus in die App eingeht                                                             | Grenze                                                                                                                                                            |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Autokosten | [TCS: Kilometerkosten 2026](https://www.tcs.ch/assets/docs/presse/2026/250106-medienmitteilung-kilometerkosten.pdf), 06.01.2026 | CHF 0.74 je Kilometer, auf Hin- und Rückfahrt angewandt und auf die Mitfahrenden verteilt | Durchschnitt für ein Musterauto inklusive fixer Kosten. Weder ein individuelles Auto noch eine reine Benzinabrechnung. Strecke und Parkplatz bleiben Modellwerte. |
| Halbtax    | [SBB: Halbtax](https://www.sbb.ch/de/angebote/halbtax?tracking-marketingurl=halbtax-jugend), abgerufen 30.11.2026               | Halbierung des angenommenen Zugpreises als vereinfachtes Modell                           | SBB nennt Ausnahmen mit weniger als 50 % Ermässigung. Die App prüft weder Strecke noch Tarifkombination. Der Grundpreis ist weiterhin ein Beispiel.               |

## Gegenprüfung am Beispiel Flumserberg

Die [offizielle Tarifseite der Bergbahnen Flumserberg](https://www.flumserberg.ch/de/informationen/Tarife-Tickets/Ein-Mehrtages-Skitickets) führt beim Abruf Winter 2026/27 an. Für eine Tageskarte stehen dort CHF 72 für Erwachsene unter der Woche und CHF 76 am Wochenende; der Jugendtarif gilt für 16 bis 19.99 Jahre. Die Seite enthält daneben noch Datumsangaben der Vorsaison. Vor einer Übernahme muss deshalb die Gültigkeit für den konkreten Ausflug bestätigt werden.

Das unterscheidet sich vom bisherigen Modell: Dort gibt es eine pauschale Kategorie «unter 25», feste Gebietspreise und einen angenommenen Online-Rabatt von 20 %. **Die Tarifseite belegt diese drei Modellannahmen nicht.** Sie werden deshalb nicht als recherchierte Angebote ausgegeben. Für Jonas mit 21 Jahren darf aus dem Modell-Jugendpreis kein tatsächlicher Anspruch auf einen Jugendtarif abgeleitet werden.

Die Zahlen 130 → 118 → 83 bleiben ein reproduzierbarer Vergleich mit dem Mockup. Sie bestätigen die Rechenlogik, nicht die Kosten eines echten Ausflugs.

## Was noch nicht belegt ist

| Modellwert                     | Aktueller Umgang                                       | Für belastbare Kosten nötig                                                |
| ------------------------------ | ------------------------------------------------------ | -------------------------------------------------------------------------- |
| Zugpreise und Startortfaktoren | Statische Beispielwerte für drei Startorte             | Konkrete Hin-/Rückverbindung, Datum und Tarif mit Quelle festhalten        |
| Skipass und Bergbahn           | Beispielpreise je Gebiet                               | Saison, Tagesart und tatsächliche Alterskategorie des Anbieters erfassen   |
| Online-Rabatt                  | Ausdrücklich als Modellannahme von 20 % gekennzeichnet | Nur anwenden, wenn ein konkretes Angebot und seine Bedingungen belegt sind |
| Skimiete, Essen, Parkplatz     | Angenommene Budgets                                    | Ausrüstungsumfang, Angebot und Standort mit Datum dokumentieren            |
| Datum                          | Wird im Plan gespeichert, ändert die Rechnung nicht    | Betrieb, Saison und datumsabhängige Preise getrennt prüfen                 |

Für Übung 11 lässt sich damit der gesamte Ablauf prüfen. Für eine echte Budgetentscheidung reichen die Beispielpreise nicht. Die Quellenprüfung ist ein dokumentierter Arbeitsschritt, keine abgeschlossene Tarifintegration.
