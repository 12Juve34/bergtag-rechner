# KI-Einsatz

## Bisher

Laut meiner bisherigen README habe ich Claude für Recherche, Formulierungen, Skizzenvorlagen und den README-Entwurf eingesetzt. Themenwahl, Handskizzen und Figma-Mockup sind dort als meine eigene Leistung beschrieben.

## 30.11.2026: Übung 11

Ich habe Codex für die technische Umsetzung meines Bergtag-Rechners eingesetzt. Grundlage waren meine Projektidee, die bestehende README, der dort beschriebene Figma-Ablauf sowie Übung und Vorlesung 11. Ich habe den Umfang auf diese Übung begrenzt und verlangt, dass die README mitgeführt wird.

**Unterstützung:** Anwendungscode, MongoDB-Anbindung, Tests und technische Dokumentation wurden wesentlich mit Codex erstellt. Die genaue Modellkennung der Sitzung ist nicht verifiziert. Werkzeuge waren VS Code, Codex, npm, Git und Browserprüfung; veröffentlicht wurde über das bestehende Netlify-Projekt.

**Was funktioniert hat:** Das Mockup-Beispiel war konkret prüfbar: 130 Franken, mit Modell-Spartipp 118 Franken und ohne Mietausrüstung 83 Franken. Die ersten sechs Berechnungstests und der lokale Browserablauf bestanden. Speichern, Neuladen, Bearbeiten und Löschen wurden lokal mit MongoDB geprüft.

**Was korrigiert werden musste:** Der erste Anlauf blieb zu lange bei der Bestandsaufnahme. Ich habe einen Neustart verlangt. Die erste Codeprüfung zeigte ausserdem falsche bzw. veraltete Imports für Umgebungsvariablen in SvelteKit 3. Nach Abgleich mit der installierten Version wurde die Konfiguration korrigiert. Anschliessend meldete die Codeprüfung keine Fehler oder Warnungen.

**Meine Prüfung und offene Punkte:** Ich muss den entstandenen Code selbst verstehen und die finale Dokumentation prüfen. Atlas ist verbunden; ich habe Anmeldung und Passworteingaben selbst übernommen. Der vollständige Online-Durchlauf und der automatische Server-Test gegen Netlify bestanden. Es wurde keine Usability-Evaluation mit Personen durchgeführt und keine solche Beobachtung erfunden. Preise sind ausdrücklich Beispielwerte. Die Resultate stehen in `pruefprotokoll-uebung11.md`.

## Abschluss der Online-Prüfung

Die Online-App wurde mit Atlas verbunden. Ich habe das neue Datenbankpasswort selbst in Atlas festgelegt und danach ausschliesslich in das vorbereitete geheime Production-Feld in Netlify eingetragen. Es wurde nicht im Chat geteilt oder ins Repository geschrieben.

Beim ersten Deploy mit den Variablen blockierte die Geheimnisprüfung, weil auch der bereits öffentliche Datenbankname und Benutzername als Secret markiert waren. Die Ausnahme ist auf diese beiden Bezeichner begrenzt; für Passwort und Verbindungsadresse bleibt die Prüfung aktiv. Danach bestanden der tatsächliche Browserablauf und `TEST_BASE_URL=https://bergtag-rechner.netlify.app npm run test:workflow`. Es wurde ausschliesslich Übung 11 umgesetzt, keine späteren Produkt-Erweiterungen oder Nutzerevaluation.
