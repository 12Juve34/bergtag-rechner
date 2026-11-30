# Bergtag-Rechner

Prototyp für die ZHAW: Kosten eines Bergtags pro Person schätzen, speichern, ändern und löschen. Zielgruppe sind Studierende und junge Erwachsene. Projektidee, Skizzen und Figma-Mockup stehen in README.md; dessen Kapitelstruktur bleibt erhalten.

## Technik

- SvelteKit 3, Svelte 5 Runes, JavaScript, npm. Konfiguration in vite.config.js.
- Wiederverwendbare UI in src/lib/components, Preislogik in src/lib/preis.js, Datenbankzugriff nur in src/lib/server.
- MongoDB: skigebiete für ausdrücklich als Schätzwerte bezeichnete Beispieldaten, bergtage für gespeicherte Pläne. Keine Zugangsdaten im Browser oder Repository.
- Ohne Login: Pläne gehören zu einer anonymen Browser-Kennung. Keine personenbezogenen Angaben erfassen.
- UI und kurze erklärende Kommentare auf Deutsch. Verständlichen Code einer unnötig komplexen Lösung vorziehen.

## Arbeitsweise

- Hauptworkflow zuerst, danach Validierung und Gestaltung; Erweiterungen erst nach stabilem Mindestumfang.
- README nach grösseren Schritten aktualisieren; KI-Anteil ehrlich in docs/ki-einsatz.md dokumentieren. Keine erfundenen Tests, Nutzerbeobachtungen oder Preisquellen.
- .env niemals committen. Nur .env.example mit Platzhaltern veröffentlichen.
- Vor einem Commit Preisberechnung testen und Produktionsbuild prüfen. Kleine, sprechende deutsche Commit-Messages verwenden. Bestehende Arbeit erhalten.
- Netzwerkfehler sichtbar melden; keine lokale Ersatzspeicherung als vermeintlich erfolgreiche MongoDB-Speicherung ausgeben.
- Keine echten Buchungen oder Live-Preise. Kostenansätze und Grenzen in docs/preismodell.md erläutern.

## Befehle

- npm run dev: lokale Vorschau
- npm test: Berechnung und Eingabevalidierung prüfen
- npm run check: Svelte und JavaScript prüfen
- npm run build: Veröffentlichung vorbereiten
