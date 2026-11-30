# Übung 11: Umsetzung

Stand: 30.11.2026. Grundlage: Übung 11, Vorlesung 11 und vorhandene README mit dem Figma-Ablauf.

## Arbeitspakete und prüfbare Ziele

1. **Grundlage und Dokumentation:** AGENTS.md, Arbeitsplan und laufendes KI-Protokoll. Vorhandene README-Struktur und frühere Artefakte erhalten.
2. **Berechnung:** Zwei Eingabeschritte; Ergebnis mit geschätzten Kosten und Zug/Auto-Vergleich. Ungültige Eingaben werden abgefangen, Preise auf dem Server berechnet. Logik unabhängig von der Oberfläche testen.
3. **MongoDB und Pläne:** Speichern, Übersicht aus der Datenbank, Detailansicht, Bearbeiten mit Neuberechnung und Löschen nach Bestätigung. Nur eigene Browser-Pläne zugänglich. Verbindungsfehler verständlich anzeigen.
4. **Oberfläche:** Mobile zuerst, klare blaue Hauptaktion, Auswahlzustände, beschriftete Felder und Navigation. Gestaltung aus dem beschriebenen Mockup ableiten.
5. **Prüfung und Veröffentlichung:** Automatisierte Tests, Build und tatsächlicher Durchlauf im Browser. GitHub synchronisieren, Netlify-Build und Online-Speicherung prüfen. Offene Punkte ausdrücklich nennen.

## Routen

| Route                     | Aufgabe                                                 |
| ------------------------- | ------------------------------------------------------- |
| /                         | Einstieg und Erklärung                                  |
| /berechnen                | Reise, persönliche Angaben und ungespeichertes Ergebnis |
| /bergtage                 | Eigene gespeicherte Pläne aus MongoDB                   |
| /bergtage/[id]            | Gespeichertes Ergebnis                                  |
| /bergtage/[id]/bearbeiten | Vorbelegte Angaben ändern und neu berechnen             |
| /bergtage/[id]/loeschen   | Löschen ausdrücklich bestätigen                         |

## Abnahme

- Einen Plan berechnen und mit angezeigter Aufteilung speichern.
- Seite neu laden: Plan weiterhin vorhanden.
- Eigene Ausrüstung wählen: Mietkosten entfallen, neuer Preis gespeichert.
- Löschen abbrechen: Plan bleibt erhalten. Bestätigt löschen: Plan verschwindet.
- Leere Liste, falsche ID, ungültige Angaben und nicht erreichbare Datenbank abfangen.
- Separater Browser erhält keinen Zugriff auf fremde Pläne.

## Erreichter Stand

Die fünf Arbeitspakete sind für Übung 11 umgesetzt. MongoDB Atlas ist mit Netlify verbunden. Berechnen, Speichern, Neuladen, Bearbeiten und bestätigtes Löschen wurden online geprüft; die Resultate stehen im [Prüfprotokoll](pruefprotokoll-uebung11.md).

## Abgabe und nächste Schritte

Für die Zwischenabgabe werden der App-Link und die GitHub-URL auf Moodle benötigt; siehe [Abgabeübersicht](abgabe-uebung11.md). Die tatsächliche Moodle-Abgabe ist noch offen. Nutzerevaluation, aktuelle Preisbelege, spätere Erweiterungen und das selbst gesprochene Video gehören zur weiteren Projektarbeit.
