# KI-Einsatz

Stand: 30.11.2026. Die vollständige Deklaration steht in [Kapitel 6 der README](../README.md#6-ki-deklaration).

## Meine Vorarbeiten

Die Idee für den Bergtag-Rechner kommt aus meinen eigenen Interessen und Erfahrungen. Ich habe das Thema gewählt, Zielgruppe und Ablauf festgelegt, Feedback aufgenommen, Handskizzen gezeichnet und das Figma-Mockup erstellt. Diese Vorarbeiten bildeten die Grundlage für die Anwendung.

> **Übung 10:** Das Mockup habe ich selbst in Figma erstellt. Figma Make und andere KI-Funktionen von Figma wurden dafür nicht verwendet. Frühere Unterstützung bei Skizzenvorlagen und Texten ist davon getrennt zu betrachten.

## Unterstützung im Projekt

| Phase              | Mein Beitrag                                                                          | KI-Unterstützung                                                                                      |
| ------------------ | ------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| Idee und Entwurf   | Thema, Erfahrungen, Zielgruppe, Entscheidungen, Handskizzen und Mockup                | Claude für Recherche, Skizzenvorlagen und Formulierungsentwürfe                                       |
| Umsetzung          | Gewünschte Funktionen und Ablauf vorgeben, Rückfragen und Änderungswünsche einbringen | Codex für wesentliche direkte Codeänderungen an Seiten, Komponenten, Berechnung und MongoDB-Anbindung |
| Technische Prüfung | Geplanten Ablauf und Beispielrechnung als Vergleich vorgeben                          | Codex für automatisierte Tests, Browserdurchläufe, Diagnose und Fehlerkorrekturen                     |
| Dokumentation      | Vorhandene Planung und Vorgaben zum Inhalt bereitstellen                              | Entwürfe und Überarbeitung technischer Beschreibungen, README und Prüfprotokoll                       |

Auch die Nacharbeit an Formular, Quellenprüfung und Dokumentation wurde mit Codex umgesetzt. Dabei wurden unpassende Fragen entfernt, Quellen gegengeprüft und der Entwurfsbezug genauer dokumentiert. Die Unterstützung ging über einzelne Codebeispiele hinaus. Eine prozentuale Aufteilung wurde nicht erfasst. Die genaue Modellversion der Codex-Sitzung ist nicht dokumentiert.

## Meine anschliessende Überarbeitung

Nach dem ersten, mit Codex erstellten technischen Stand habe ich fast die gesamte Anwendung selbst nochmals in Visual Studio Code umgesetzt. Bei Fehlern und Unklarheiten habe ich KI für Erklärungen und Korrekturvorschläge genutzt. Die oben beschriebene direkte Codeerstellung und die automatisierten Prüfungen betreffen den zuvor gemeinsam erarbeiteten Stand; sie gehören weiterhin zur Entstehung des Projekts.

## Erfahrungen aus Übung 11

- **Hilfreich:** Der Ablauf aus meinem Mockup war konkret überprüfbar. Die Rechnung mit 130 → 118 → 83 Franken liess sich sowohl in Tests als auch in der Anwendung nachvollziehen.
- **Schwierig:** Bei den Umgebungsvariablen musste die erste Lösung an die installierte SvelteKit-Version angepasst werden. Bei Netlify kamen fehlende Einstellungen und Fehlalarme der Geheimnisprüfung hinzu. Die konkreten Fehlermeldungen halfen bei der Korrektur.
- **Geprüft:** Berechnen, Speichern, Neuladen, Bearbeiten und bestätigtes Löschen funktionieren lokal und online. Automatisierte Tests prüfen zusätzlich ungültige Eingaben und verhindern den Zugriff eines anderen Browsers auf fremde Pläne. Einzelheiten stehen im [Prüfprotokoll](pruefprotokoll-uebung11.md).
- **Noch offen:** Aktuelle Preisansätze belegen, mit Nutzenden evaluieren und den verwendeten Code selbst weiter nachvollziehen. Technische Tests ersetzen diese Arbeiten nicht.
