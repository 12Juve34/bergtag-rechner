# KI-Einsatz

Stand: 30.11.2026. Diese Übersicht ergänzt Kapitel 6 der [Projektdokumentation](../README.md#6-ki-deklaration).

## Eigene Grundlagen

Meine Projektidee, die Themenwahl und die Entscheidungen nach dem Feedback bilden die Grundlage des Bergtag-Rechners. Die Handskizzen und das Figma-Mockup stammen von mir. Der gewünschte Ablauf mit zwei Eingabeschritten, Ergebnis und gespeicherten Bergtagen war bereits in meiner Planung beschrieben.

> **Übung 10:** Das Mockup wurde selbst in Figma erstellt. Figma Make und andere KI-Funktionen von Figma wurden dafür nicht verwendet. Frühere KI-Hilfe bei Skizzenvorlagen und Formulierungen ist davon getrennt zu betrachten.

## Wofür ich KI eingesetzt habe

| Bereich                 | Unterstützung                                                                                                              | Abgrenzung                                                                                                |
| ----------------------- | -------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| Recherche und Texte     | Claude für Recherche, Struktur, Formulierungsentwürfe und Skizzenvorlagen                                                  | Produktidee, Themenwahl, Handskizzen und Mockup stammen von mir.                                          |
| Technische Umsetzung    | Codex für Erklärungen und wesentliche direkte Codeänderungen an Seiten, Komponenten, Preisberechnung und MongoDB-Anbindung | Meine Planung und Vorgaben bestimmten die benötigten Funktionen und den Ablauf.                           |
| Fehlersuche und Prüfung | Codex für Diagnose, Korrekturen, automatisierte Tests und technische Browserprüfungen                                      | Die dokumentierten Ergebnisse sind Funktionsprüfungen, keine Evaluation mit Nutzenden.                    |
| Dokumentation           | KI-Entwürfe für technische Beschreibungen, Prüfprotokoll und README                                                        | Die Dokumentation muss dem tatsächlichen Projektstand entsprechen; die Verantwortung dafür liegt bei mir. |

Eine belastbare prozentuale Aufteilung wurde nicht erfasst. Die technische Unterstützung ging über einzelne Beispiele hinaus. Die genaue Modellversion der Codex-Sitzung ist nicht dokumentiert.

## Konkrete technische Fragen und Lösungen

### Passt die Rechnung zum geplanten Ablauf?

Das vorbereitete Flumserberg-Beispiel ergab 130 Franken. Der Modell-Spartipp reduzierte den Skipass und damit den Gesamtpreis auf 118 Franken. Mit eigener Ausrüstung entfielen die Mietkosten, das Ergebnis betrug 83 Franken. Diese Werte wurden in automatisierten Tests sowie lokal und online im Browser geprüft.

### Warum funktioniert eine Konfiguration nicht sofort?

Bei den Umgebungsvariablen passte die erste Lösung nicht zur installierten SvelteKit-Version. Nach dem Abgleich mit Version und Dokumentation wurde die Schnittstelle angepasst. Die anschliessende Codeprüfung meldete keine Fehler oder Warnungen. Daraus ergibt sich für mich, Versionsangaben und Fehlermeldungen bei technischen Fragen immer mitzuliefern.

### Warum klappt der lokale Build, die Veröffentlichung aber noch nicht?

Netlify fehlten zunächst Datenbankvariablen. Danach blockierte die Geheimnisprüfung wegen bereits öffentlicher Datenbankbezeichner. Die konkreten Deploymeldungen zeigten die jeweilige Ursache. Nach gezielten Korrekturen gelang die Veröffentlichung. Die Prüfung für tatsächliche Geheimnisse blieb aktiv.

## Prüfung und Grenzen

- Sechs automatisierte Berechnungs- und Validierungstests bestanden.
- Codeprüfung und Produktionsbuild waren erfolgreich.
- Berechnen, Speichern, Neuladen, Bearbeiten und bestätigtes Löschen wurden lokal und online geprüft.
- Ein zusätzlicher Online-Test bestätigte, dass ein anderer Browser fremde Pläne weder lesen noch verändern kann.
- Die Preise sind Beispielwerte. Aktuelle Tarife und eine Evaluation mit Nutzenden sind damit nicht nachgewiesen.

Die vollständigen technischen Nachweise stehen im [Prüfprotokoll für Übung 11](pruefprotokoll-uebung11.md). Meine eigene abschliessende Prüfung des Codes und der Dokumentation gehört weiterhin zur Vorbereitung der Endabgabe.
