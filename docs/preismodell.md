# Wie die Preise entstehen

Stand: 30.11.2026, Modell `2026-11-v1`.

Die Zahlen in diesem ersten Prototyp sind **frei gewählte Beispielwerte**, keine aktuellen Gebietstarife. Der Autokostenansatz von CHF 0.74/km wurde bei TCS geprüft; die vereinfachte Halbtax-Regel bei SBB gegengeprüft. Was diese Quellen tragen und was weiterhin angenommen ist, steht in den [Preisquellen](preisquellen.md). Das ist eine bewusste Grenze der ersten Umsetzung. Die vorhandenen Quellenlinks in der README sind Anlaufstellen zur späteren Prüfung, kein Beleg für diese Zahlen. Vor der Endabgabe müssen die Ansätze mit Datum und Quellen überprüft oder durch nachvollziehbare Werte ersetzt werden.

Die Beispielwerte stehen in `src/lib/server/katalog.js` und werden ohne Überschreiben vorhandener Daten in MongoDB `skigebiete` eingetragen. Die Rechnung liest diese Collection. Gespeicherte Pläne behalten ihren Preisstand; Bearbeiten berechnet mit dem aktuellen Katalog neu.

| Wert            | Annahme                                                                                                                                    |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| Zug             | Hin- und Rückfahrt, 2. Klasse, ab Zürich; Halbtax Faktor 0.5, bestehendes GA Faktor 0                                                      |
| Auto            | Einfache Distanz × 2 × CHF 0.74/km, plus Parkplatz, geteilt durch 1–5 Personen in einem Auto; Vollkostenmodell, keine reine Benzinrechnung |
| Startort        | Zürich Faktor 1, Winterthur 1.1, St. Gallen 0.9; grobe Modellfaktoren für Distanz und Zug, keine echten Routen                             |
| Skifahren       | Tageskarte Erwachsene bzw. Modell-Jugendpreis bei unter 25; Mietausrüstung optional                                                        |
| Wandern         | Bergbahnfahrt retour, keine Ausrüstungsmiete                                                                                               |
| Essen           | Picknick CHF 10; Restaurant je Gebiet                                                                                                      |
| Online-Spartipp | 20 % Modellrabatt auf den Skipass, nicht auf die übrigen Kosten; kein geprüftes Angebot                                                    |
| Datum           | Wird gespeichert, beeinflusst die Modellpreise nicht. Keine Saison-, Wetter- oder Verfügbarkeitsprüfung                                    |

Der Zugpreis und persönliche Rabatte gelten nur für die Person, die die App ausfüllt. Die Autokosten werden auf die angegebene Gruppe verteilt. Alle Ausgaben werden als Schätzung pro Person ausgewiesen. GA-Kaufpreis, Kleidung, Versicherung und weitere persönliche Ausgaben sind nicht enthalten.

Das vorbereitete Figma-Beispiel ist bewusst reproduzierbar: Flumserberg, Zürich, Ski, kein Abo, unter 25, Miete, Picknick, Zug ergibt 25 + 60 + 35 + 10 = CHF 130. Online-Tipp ergibt CHF 118. Eigene Ausrüstung bei beibehaltenem Tipp ergibt CHF 83. Diese Übereinstimmung ist ein Testbeispiel, keine Tarifbestätigung.

Prüfstellen vor einer realistischen Kalkulation: offizielle SBB-Tarifangebote und Websites der jeweiligen Bergbahnen (Flumserberg, Hoch-Ybrig, Laax, Engelberg, Stoos, Arosa Lenzerheide) für Tageskarten, Altersgrenzen, Mietpreise und Parkplätze. Keine Tarifdaten aus Nutzertests erfinden.
