# Technische Prüfung für Übung 11

Datum: 30.11.2026. Technische Funktionsprüfung; keine Usability-Evaluation. Angaben zur KI-Unterstützung stehen in [KI-Einsatz](ki-einsatz.md).

## Automatisierte Prüfung

- `npm test`: 6 Tests bestanden. Mockup-Rechnung 130/118/83, Halbtax/GA, Vollkosten für ein Auto, Wandern, ungültige Angaben und Kombinationen über sechs Gebiete.
- `npm run check`: nach Korrektur 0 Fehler und 0 Warnungen.
- `npm run build`: Netlify-Build erstellt. Auch mit der korrigierten Umgebungsvariablen-Konfiguration erfolgreich, ohne Buildwarnungen.

## Tatsächlicher lokaler Browserdurchlauf

Lokaler Entwicklungsserver mit MongoDB auf 127.0.0.1. Flumserberg, 12.12.2026, Zürich, Ski, unter 25, kein Abo, Miete, Picknick, Zug:

| Schritt                         | Beobachtetes Ergebnis                                     |
| ------------------------------- | --------------------------------------------------------- |
| Reise eingeben, weiter          | Zweiter Eingabeschritt mit vorbelegten Optionen angezeigt |
| Berechnen                       | CHF 130, Aufteilung 25 + 60 + 35 + 10                     |
| Online-Modelltipp übernehmen    | CHF 118, Skipass neu CHF 48                               |
| Speichern                       | Detailseite mit Erfolgsmeldung und gespeicherten CHF 118  |
| Seite neu laden                 | Plan weiterhin vorhanden                                  |
| Bearbeiten, eigene Ausrüstung   | Neues Ergebnis CHF 83, Mietkosten CHF 0                   |
| Änderungen speichern            | Erfolgsmeldung und gespeicherte CHF 83                    |
| Löschen abbrechen               | Plan bleibt erhalten                                      |
| Meine Bergtage                  | Gespeicherter Plan mit CHF 83 sichtbar                    |
| Löschen ausdrücklich bestätigen | Erfolgsmeldung, Plan entfernt, freundlicher Leerzustand   |

Die lokale Ansicht wurde auch in schmaler Browserdarstellung angesehen. Eine vollständige Prüfung aller Bildschirmgrössen und eine Evaluation mit Nutzenden sind damit nicht behauptet.

## Automatisierter Datenbankdurchlauf

`node --test tests/workflow.test.js`: bestanden gegen den lokalen Server. Geprüft wurden ungültige Personenanzahl (400), Speichern (303), Lesen nach Speicherung (200), Zugriff und Änderung aus einem anderen Browser (404), Bearbeiten auf CHF 83, Löschen ohne Bestätigung (400, Plan bleibt), bestätigtes Löschen (303) und anschliessend nicht mehr zugänglicher Plan (404). Der Test nutzt eine eigene Browser-Kennung und markiert seinen Plan am Ende als gelöscht.

Beim ersten Testlauf wurde ein HTML-Redirect erwartet, ohne das HTML-Antwortformat anzufordern. Nach Ergänzen von `Accept: text/html` bestand der Test. Das war eine Korrektur am Test, kein behaupteter Fehler der bereits im Browser geprüften Speicherung. Für wiederholte Tests empfiehlt sich eine separate Testdatenbank.

## Noch offen

- Eigene Prüfung durch Paolo und spätere Usability-Evaluation.
- Preisansätze recherchieren und mit konkreten Quellen prüfen; die jetzigen Werte sind Modellwerte.

## Erster Netlify-Deploy

Der automatische Deploy von `0be3f91` wurde gestartet, scheiterte aber mit `env_invalid`: Auf Netlify waren MONGODB_URI und MONGODB_DB noch nicht gesetzt. Lokal waren diese Werte vorhanden, weshalb der lokale Build diesen Fall nicht abdeckte. Die Variablendefinition wurde mit einem leeren URI-Standard und dem Datenbanknamen als Standard ergänzt. Die App meldet eine fehlende Datenbank erst beim Abruf; der Build benötigt keine Verbindung. Der korrigierte Build wurde zusätzlich ohne .env erfolgreich geprüft.

## Datenbankvariablen und Netlify-Geheimnisprüfung

Nach dem Eintragen des Passworts wurde neu deployt. Der Build selbst gelang, die anschliessende Geheimnisprüfung meldete aber den Datenbanknamen und Benutzernamen: Beide waren als Secret importiert worden, obwohl sie als normale Bezeichner bereits im Repository vorkommen. Netlify lässt die Secret-Kennzeichnung nachträglich nicht im Bearbeitungsformular ändern. Deshalb wurden ausschliesslich `MONGODB_DB` und `MONGODB_USER` von diesem Wertvergleich ausgenommen. Passwort und Verbindungsadresse bleiben geschützt, die Geheimnisprüfung bleibt aktiv. Der Online-Durchlauf bestand nach dem korrigierten Deploy; siehe unten.

## Abschliessender Online-Durchlauf

Am 30.11.2026 auf `https://bergtag-rechner.netlify.app` mit MongoDB Atlas. Der Ablauf wurde in der tatsächlichen Browseroberfläche durchgeführt:

| Schritt                                                                        | Ergebnis                                       |
| ------------------------------------------------------------------------------ | ---------------------------------------------- |
| Ziele laden                                                                    | Sechs Ziele aus Atlas verfügbar                |
| Flumserberg, 12.12.2026, Zürich, Ski, kein Abo, unter 25, Miete, Picknick, Zug | CHF 130                                        |
| Modell-Spartipp                                                                | CHF 118, Skipass CHF 48                        |
| Speichern                                                                      | Erfolgsmeldung und gespeicherter Plan          |
| Browser neu laden                                                              | Gespeicherter Plan mit CHF 118 bleibt erhalten |
| Eigene Ausrüstung wählen, neu berechnen, speichern                             | CHF 83 und Erfolgsmeldung                      |
| Löschen abbrechen                                                              | Plan bleibt erhalten                           |
| Meine Bergtage                                                                 | Geänderter Plan mit CHF 83 aus Atlas sichtbar  |
| Löschen bestätigen                                                             | Erfolgsmeldung und leere Liste                 |

Der Testplan wurde nach dem Durchlauf als gelöscht markiert und bleibt nicht als sichtbarer Nutzerplan stehen. Die folgenden Online-Tests wurden zusätzlich ausgeführt:

`TEST_BASE_URL=https://bergtag-rechner.netlify.app npm run test:workflow` — **bestanden**. Enthalten: serverseitig ungültige Angaben ablehnen, Speichern, Lesen, Änderungen und Zugriff aus einem zweiten Browser verhindern, Neuberechnung speichern, Löschen ohne Bestätigung verhindern, bestätigtes Löschen und anschliessend 404. Die eigene Test-Browserkennung trennt diese Daten von normalen Nutzerplänen.

Die geheimen Passwortwerte wurden für diese Prüfung nicht gelesen oder ausgegeben. Der erfolgreiche Abruf und die Schreiboperationen belegen die tatsächliche Verbindung. Die Testresultate sind technische Funktionsprüfungen, keine Evaluation mit echten Nutzenden.

## Abschlusskontrolle der Zwischenabgabe

Die Dokumentation wurde auf den Stand von Übung 11 gebracht: Ablaufdiagramm ergänzt, veraltete Atlas-Aufgabe im Umsetzungsplan korrigiert und Abgabeübersicht mit App-/Repository-Link erstellt. Die Reflexion ist gekürzt; eigene Entwurfsarbeit und technische Unterstützung bleiben getrennt beschrieben. Die Kapitelstruktur der README und lokale Dokumentationslinks wurden geprüft.

Nach der kleinen Textkorrektur an der Ladeanzeige bestanden erneut alle sechs Berechnungstests, die Codeprüfung (0 Fehler, 0 Warnungen) und der Produktionsbuild. Die bisherige Anzeige beim Übernehmen eines Spartipps konnte fälschlich «Wird gespeichert» anzeigen. Sie lautet jetzt allgemein «Wird verarbeitet», da erst die spätere Speicheraktion einen Plan anlegt.

## Nacharbeit an Bedienung und Nachvollziehbarkeit, 30.11.2026

- Formular im lokalen Browser geprüft: Bei Wandern fehlen Ski- und Jugendpreisfragen. Ohne Auto fehlen Personenzahl und Verkehrsmittelwahl. Nach Auto → kein Auto wird mit dem Zug gerechnet; die Wanderrechnung ergibt CHF 67 (25 Anreise + 32 Bergbahn + 10 Picknick).
- Datumsfeld erklärt die fehlende Preisabhängigkeit. Ergebnis bezeichnet die Zahlen vor der Kostenaufteilung als Modellrechnung. TCS-Quelle für den Kilometeransatz direkt im Vergleich verlinkt.
- Quellen bei TCS und SBB geprüft; offizielle Flumserberg-Tarifseite gegengeprüft. Abweichende Alterskategorien und Tagespreise ausdrücklich dokumentiert. Keine Modellwerte als recherchierte Gebietstarife ausgegeben.
- README sprachlich überarbeitet, nicht ausreichend belegte statistische Aussagen entfernt, Entwurfsvergleich und Quellenprüfung ergänzt. Vorläufige Evaluationsziele und Aufgaben sind als Planung bezeichnet, nicht als Durchführung.
- Sechs Berechnungstests bestanden, Svelte-Prüfung ohne Fehler/Warnungen, Produktionsbuild erfolgreich. Browseransicht visuell geprüft; der Dateiexport der Screenshots war durch die Browsersteuerung nicht erfolgreich. Deshalb keine nicht vorhandenen Bildnachweise verlinkt.
