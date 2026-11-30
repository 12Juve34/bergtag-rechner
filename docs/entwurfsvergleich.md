# Vom Mockup zur Anwendung

Das Mockup legt den Ablauf fest. Die folgende Übersicht zeigt, was daraus in der Anwendung geworden ist und warum einzelne Details anders gelöst sind. Der [Figma-Prototyp](https://www.figma.com/proto/5dO7p9EdqDCotWwNMXm2er/Bergtag-Rechner?node-id=12-296&page-id=9%3A2&starting-point-node-id=12%3A296&scaling=scale-down) bleibt die Referenz für die ursprünglichen Entwürfe.

| Entscheidung aus dem Entwurf                       | Umsetzung                                                                | Begründung und Grenze                                                                                                                       |
| -------------------------------------------------- | ------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------- |
| Kurze Abfrage statt langem Formular                | Reise und persönliche Angaben in zwei Schritten; Rückweg behält Eingaben | Der Ablauf bleibt überschaubar. Beim Wandern entfallen Ski- und Jugendpreisfragen; ohne Auto entfallen Personenzahl und Verkehrsmittelwahl. |
| Persönlicher Tagespreis zuerst                     | Ergebnis zeigt CHF pro Person vor Aufteilung und Zug-/Auto-Vergleich     | Die Hauptfrage steht oben. Der Betrag ist ausdrücklich eine Modellrechnung.                                                                 |
| Sparmöglichkeit direkt prüfen                      | Spartipp lässt sich übernehmen und neu berechnen                         | Der Effekt wird sichtbar. Der Online-Rabatt bleibt ein angenommenes Rechenbeispiel.                                                         |
| Plan später ändern                                 | Datenbankübersicht, Detail und vorausgefülltes Bearbeiten                | Das Ergebnis bleibt nach Neuladen erhalten. Die Browserbindung wird beim Speichern und in der Übersicht erklärt.                            |
| Löschen mit Nachfrage                              | Eigene Bestätigungsseite mit Abbrechen                                   | Ein versehentlicher Klick entfernt keinen Plan. In der Datenbank wird er als gelöscht markiert.                                             |
| Blaue Hauptaktion und zurückhaltende Nebenaktionen | Gemeinsame Komponenten und gleichbleibende Aktionsfarben                 | Wiederkehrende Schritte sind erkennbar. Tastaturfokus und beschriftete Auswahlfelder ergänzen den visuellen Entwurf.                        |
| Bergmotiv zum Einstieg                             | Im Projekt erstellte SVG-Illustration statt des Fotos aus dem Mockup     | Die Anwendung benötigt kein fremdes Foto. Die Herkunft des alten Mockup-Fotos bleibt unabhängig davon zu klären.                            |

## Offene Frage für die Evaluation

Hilft die Aufteilung tatsächlich bei der Entscheidung, oder schauen Nutzende nur auf den Gesamtpreis? In der späteren Evaluation soll eine Person einen Plan anlegen, eine günstigere Variante finden und ihren Plan ändern. Zu beobachten sind unter anderem Rückfragen, falsche Abzweigungen und das Verständnis der Modellpreise. Das ist eine Vorbereitung; eine Durchführung oder Ergebnisse liegen noch nicht vor.
