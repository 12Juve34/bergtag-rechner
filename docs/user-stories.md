# User Stories

Alle User Stories sind nach demselben Schema aufgebaut (Vorlage: [.github/ISSUE_TEMPLATE/user-story.md](../.github/ISSUE_TEMPLATE/user-story.md)): Rolle aus meinen Personas, Funktion, Nutzen, testbare Akzeptanzkriterien mit mindestens einem Randfall, Priorität und Bezug zum Mockup. Jede Story ist zusätzlich als GitHub Issue erfasst.

US-1 bis US-5 beschreiben den Mindestumfang. Sie wurden am 02.12.2026 nachträglich aus meinem Mockup und den Kernfunktionen (README Kap. 2) festgehalten; umgesetzt sind sie seit Übung 11. Neue Stories lege ich ab jetzt vor der Umsetzung an.

## US-1: Bergtag berechnen

**Als** Jonas (Student, kleines Budget)
**möchte ich** nach wenigen Fragen sehen, was mein Bergtag pro Person kostet,
**damit** ich vorher weiss, ob der Ausflug drinliegt.

- [x] Die Fragen sind auf 2 Schritte mit Schrittanzeige verteilt.
- [x] Das Ergebnis zeigt den Preis pro Person und die Aufteilung (Anreise, Skipass, Miete, Essen).
- [x] Das Mockup-Beispiel ergibt CHF 130.
- [x] Fehlt eine Pflichtangabe oder ist sie ungültig, erscheint eine Fehlermeldung beim Feld.

**Priorität:** Muss · **Bezug:** Workflow 1 (Berechnen)

## US-2: Zug und Auto vergleichen

**Als** Marco (kann das Familienauto nehmen)
**möchte ich** sehen, ob Zug oder Auto pro Person günstiger ist,
**damit** ich entscheiden kann, ob ich fahre.

- [x] Das Ergebnis zeigt beide Varianten nebeneinander.
- [x] Die Autokosten werden auf die angegebene Personenzahl verteilt.
- [x] Ohne Auto entfallen der Vergleich und die Frage nach der Personenzahl.

**Priorität:** Soll · **Bezug:** Ergebnis-Screen

## US-3: Bergtag speichern

**Als** Lena (organisiert die Ausflüge)
**möchte ich** einen berechneten Bergtag speichern,
**damit** ich ihn später wieder anschauen kann.

- [x] Nach «Speichern» erscheint eine Erfolgsmeldung.
- [x] Der Plan erscheint in «Meine Bergtage».
- [x] Nach dem Neuladen der Seite ist der Plan noch da.

**Priorität:** Muss · **Bezug:** Workflow 1 (Speichern)

## US-4: Bergtag bearbeiten

**Als** Jonas
**möchte ich** meine Angaben nachträglich ändern,
**damit** der Preis zu meiner neuen Situation passt.

- [x] Das Formular ist mit den gespeicherten Angaben vorausgefüllt.
- [x] Mit «eigene Ausrüstung» sinkt der Preis im Mockup-Beispiel auf CHF 83.
- [x] «Abbrechen» ändert nichts am gespeicherten Plan.

**Priorität:** Muss · **Bezug:** Workflow 2 (Ändern)

## US-5: Bergtag löschen

**Als** Lena
**möchte ich** einen Plan löschen,
**damit** meine Liste übersichtlich bleibt.

- [x] Vor dem Löschen kommt eine Bestätigung.
- [x] «Abbrechen» behält den Plan.
- [x] Nach dem Löschen des letzten Plans zeigt die Liste einen freundlichen Hinweis.

**Priorität:** Muss · **Bezug:** Workflow 3 (Löschen)
