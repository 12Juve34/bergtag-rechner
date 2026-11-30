# Technische Prüfung für Übung 11

Datum: 30.11.2026. Durchführung mit Codex; keine Usability-Evaluation.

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

- MongoDB Atlas einrichten und die geheime Verbindung bei Netlify hinterlegen.
- Erfolgreichen Netlify-Deploy und den ganzen Ablauf online nachweisen.
- Eigene Prüfung durch Paolo und spätere Usability-Evaluation.
- Preisansätze recherchieren und mit konkreten Quellen prüfen; die jetzigen Werte sind Modellwerte.

## Erster Netlify-Deploy

Der automatische Deploy von `0be3f91` wurde gestartet, scheiterte aber mit `env_invalid`: Auf Netlify waren MONGODB_URI und MONGODB_DB noch nicht gesetzt. Lokal waren diese Werte vorhanden, weshalb der lokale Build diesen Fall nicht abdeckte. Die Variablendefinition wurde mit einem leeren URI-Standard und dem Datenbanknamen als Standard ergänzt. Die App meldet eine fehlende Datenbank erst beim Abruf; der Build benötigt keine Verbindung. Der korrigierte Build wird zusätzlich ohne .env geprüft.

## Datenbankvariablen und Netlify-Geheimnisprüfung

Nach dem Eintragen des Passworts wurde neu deployt. Der Build selbst gelang, die anschliessende Geheimnisprüfung meldete aber den Datenbanknamen und Benutzernamen: Beide waren als Secret importiert worden, obwohl sie als normale Bezeichner bereits im Repository vorkommen. Netlify lässt die Secret-Kennzeichnung nachträglich nicht im Bearbeitungsformular ändern. Deshalb wurden ausschliesslich `MONGODB_DB` und `MONGODB_USER` von diesem Wertvergleich ausgenommen. Passwort und Verbindungsadresse bleiben geschützt, die Geheimnisprüfung bleibt aktiv. Der Online-Durchlauf folgt nach dem korrigierten Deploy.
