# Zwischenabgabe Übung 11

## Links für Moodle

- App: https://bergtag-rechner.netlify.app
- GitHub: https://github.com/12Juve34/bergtag-rechner

Das Repository ist öffentlich. Es wird kein Testkonto benötigt. Gespeicherte Pläne sind an den verwendeten Browser gebunden.

## Stand der Anforderungen

| Vorgabe aus Übung 11              | Umsetzung und Nachweis                                                                                 |
| --------------------------------- | ------------------------------------------------------------------------------------------------------ |
| Hauptworkflow von Anfang bis Ende | Reise und persönliche Angaben → Berechnung → Ergebnis → Speichern → gespeicherten Plan öffnen          |
| Übersicht mit Datenbankdaten      | «Meine Bergtage» lädt Pläne aus MongoDB Atlas                                                          |
| Daten erfassen und bearbeiten     | Neue Pläne speichern; vorhandene Pläne ändern und neu berechnen                                        |
| SvelteKit und Komponenten         | Seiten unter src/routes, gemeinsame Komponenten unter src/lib/components                               |
| MongoDB-Persistenz                | Collections skigebiete und bergtage; Pläne bleiben nach Neuladen vorhanden                             |
| Git und GitHub                    | Code, README und Nachweise sind gemeinsam versioniert                                                  |
| Online zugänglich                 | Veröffentlichung auf Netlify mit serverseitiger Atlas-Anbindung                                        |
| Verständliche Bedienung           | Zwei Schritte, markierte Auswahl, Rückwege, Erfolgs-/Fehlermeldungen, Leerzustand und Löschbestätigung |
| Bezug zum Mockup                  | Zwei Eingabeschritte und Kostenansicht aus der bestehenden Planung; Mockup in der README verlinkt      |
| Laufende Dokumentation            | README, Umsetzungsplan, Preismodell, technisches Prüfprotokoll und KI-Deklaration                      |

## Kurzer Kontrollablauf

1. App öffnen und «Bergtag berechnen» wählen.
2. Flumserberg, ein Datum und Zürich auswählen.
3. Ski, kein Abo, unter 25, Miete, Picknick und Zug verwenden: Modellrechnung CHF 130.
4. Spartipp übernehmen: CHF 118. Plan speichern und die Seite neu laden.
5. Eigene Ausrüstung wählen, neu berechnen und speichern: CHF 83.
6. «Meine Bergtage» öffnen. Löschen zuerst abbrechen, danach bestätigen.

Die Testresultate stehen im [Prüfprotokoll](pruefprotokoll-uebung11.md). Die Zahlen sind Beispielwerte, keine aktuellen Angebote. Die [Quellenprüfung](preisquellen.md) unterscheidet belegte Ansätze von offenen Annahmen; der [Entwurfsvergleich](entwurfsvergleich.md) zeigt den Bezug zum Mockup. Die [Preisannahmen](preismodell.md) sind offengelegt.

## Was nach dieser Zwischenabgabe weitergeht

Die Übung verlangt einen Zwischenstand, keine fertige Endabgabe. Die Evaluation mit Nutzenden, belastbare Preisbelege, die finale Dokumentation und das selbst gesprochene Video stehen noch aus. Dafür werden keine bereits erzielten Ergebnisse behauptet.

**Noch zu tun:** Die beiden Links oben auf Moodle eintragen und die Abgabe bestätigen. Eine erfolgte Moodle-Abgabe ist hier noch nicht dokumentiert.

## Zusätzliche Prüfung der Bedienung

- Wandern wählen: Fragen nach Skimiete und Modell-Jugendpreis entfallen.
- Kein Auto wählen: Personenzahl und Verkehrsmittelwahl entfallen; die Anreise ist per Zug.
- Von Auto zurück auf «kein Auto» wechseln: Es bleibt keine unsichtbare Auto-Auswahl aktiv.
- Datum: Der Hinweis am Feld erklärt, dass es den Plan bezeichnet und keinen tagesaktuellen Preis abruft.
