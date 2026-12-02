# KI-Einsatz

Stand: 30.11.2026. Die vollständige Deklaration steht in [Kapitel 6 der README](../README.md#6-ki-deklaration).

## Meine Vorarbeiten

Die Idee für den Bergtag-Rechner kommt aus meinen eigenen Bergausflügen. Ich habe das Thema gewählt, Zielgruppe, Personas und Ablauf festgelegt, Feedback eingeholt, die Handskizzen gezeichnet und das Figma-Mockup mit elf Screens und drei Abläufen erstellt. Das SvelteKit-Projekt, das GitHub-Repository und das Netlify-Deployment habe ich vor dem Einsatz von Codex eingerichtet. Diese Vorarbeiten sind die Grundlage, nach der Codex die App gebaut hat.

> **Übung 10:** Das Mockup habe ich selbst in Figma erstellt. Figma Make und andere KI-Funktionen von Figma wurden dafür nicht verwendet. Frühere Unterstützung bei Skizzenvorlagen und Texten ist davon getrennt zu betrachten.

## Unterstützung im Projekt

| Phase              | Mein Beitrag                                                                          | KI-Unterstützung                                                                                                      |
| ------------------ | ------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| Idee und Entwurf   | Thema, Erfahrungen, Zielgruppe, Entscheidungen, Handskizzen und Mockup                | Claude für Recherche, Skizzenvorlagen, Formulierungsentwürfe, die Planung von Übung 11 und das Gegenprüfen der Abgabe |
| Umsetzung          | Gewünschte Funktionen und Ablauf vorgeben, Rückfragen und Änderungswünsche einbringen | Codex für wesentliche direkte Codeänderungen an Seiten, Komponenten, Berechnung und MongoDB-Anbindung                 |
| Technische Prüfung | Geplanten Ablauf und Beispielrechnung als Vergleich vorgeben                          | Codex für automatisierte Tests, Browserdurchläufe, Diagnose und Fehlerkorrekturen                                     |
| Dokumentation      | Vorhandene Planung und Vorgaben zum Inhalt bereitstellen                              | Entwürfe und Überarbeitung technischer Beschreibungen, README und Prüfprotokoll                                       |

Auch die Nacharbeit an Formular, Quellenprüfung und Dokumentation wurde mit Codex umgesetzt. Dabei wurden unpassende Fragen entfernt, Quellen gegengeprüft und der Entwurfsbezug genauer dokumentiert. Die Unterstützung ging über einzelne Codebeispiele hinaus. Eine prozentuale Aufteilung wurde nicht erfasst. Die genaue Modellversion der Codex-Sitzung ist nicht dokumentiert.

## Nach dem ersten Stand von Codex

Nach dem ersten Stand von Codex habe ich den Code in VS Code durchgearbeitet und mir von Codex die Teile erklären lassen, die ich nicht verstanden habe. Das Formular habe ich danach zusammen mit Codex überarbeitet. Den Code habe ich also nicht von Grund auf selbst geschrieben. Mein Anteil bei der Umsetzung war, Codex zu steuern, die Ergebnisse mit meinem Mockup zu prüfen und den Code zu verstehen.

## Erfahrungen aus Übung 11

- **Hilfreich:** Der Ablauf aus meinem Mockup war konkret überprüfbar. Die Rechnung mit 130 → 118 → 83 Franken liess sich sowohl in Tests als auch in der Anwendung nachvollziehen.
- **Schwierig:** Bei den Umgebungsvariablen musste die erste Lösung an die installierte SvelteKit-Version angepasst werden. Bei Netlify kamen fehlende Einstellungen und Fehlalarme der Geheimnisprüfung hinzu. Die konkreten Fehlermeldungen halfen bei der Korrektur.
- **Geprüft:** Berechnen, Speichern, Neuladen, Bearbeiten und bestätigtes Löschen funktionieren lokal und online. Automatisierte Tests prüfen zusätzlich ungültige Eingaben und verhindern den Zugriff eines anderen Browsers auf fremde Pläne. Einzelheiten stehen im [Prüfprotokoll](pruefprotokoll-uebung11.md).
- **Noch offen:** Aktuelle Preisansätze belegen, mit Nutzenden evaluieren und den verwendeten Code selbst weiter nachvollziehen. Technische Tests ersetzen diese Arbeiten nicht.

## 02.12.2026: User Stories und Issues

Mein Dozent hat gesagt, dass User Stories immer nach demselben Schema erstellt werden sollen. Claude hat mir dafür ein Schema vorgeschlagen, die Issue-Vorlage und `docs/user-stories.md` angelegt und die Stories US-1 bis US-5 aus meinen Personas und Kernfunktionen formuliert. Die Akzeptanzkriterien wurden mit dem bestehenden Code abgeglichen. Das Label und die Issues auf GitHub habe ich selbst angelegt.
