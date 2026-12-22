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

## US-6: Jugendtarife nach Gebiet berücksichtigen

**Als** Jonas (Student mit kleinem Budget)
**möchte ich** den zu meinem Alter passenden Tarif des Skigebiets sehen,
**damit** meine Kostenschätzung zur Reise passt.

- [x] Die Eingabe erfasst das Alter für die Tarifauswahl.
- [x] Die Berechnung verwendet die dokumentierten Altersgrenzen des gewählten Gebiets und der Saison.
- [x] Das Ergebnis zeigt die verwendete Tarifkategorie an.
- [x] Bei fehlendem oder ungültigem Alter erscheint eine verständliche Fehlermeldung.
- [x] Fehlt ein belegter Tarif, wird der Preis als Teilbetrag gekennzeichnet.

**Priorität:** Soll · **Bezug:** Workflow 1, persönliche Angaben und Ergebnis · [Issue #6](https://github.com/12Juve34/bergtag-rechner/issues/6)

## US-7: Preisannahmen mit Quellen belegen

**Als** Jonas (Student mit kleinem Budget)
**möchte ich** die Herkunft und Gültigkeit der verwendeten Preise sehen,
**damit** ich die Schätzung für meinen Ausflug einschätzen kann.

- [x] Für belegte Preise sind Quelle und Gültigkeitszeitraum einsehbar (Ergebnis → «Tarife und Annahmen», [Preisquellen](preisquellen.md)).
- [x] Die Berechnung nutzt nur Preise, deren Gebiet und Tarif zum gewählten Fall passen.
- [x] Nicht belegte Werte sind als Modellwerte oder Teilbetrag gekennzeichnet.
- [x] Ist für das gewählte Datum kein gültiger Tarif hinterlegt, wird kein bestätigter Preis angezeigt.

**Priorität:** Soll · **Bezug:** Workflow 1, Ergebnis und Kostenaufteilung · [Issue #7](https://github.com/12Juve34/bergtag-rechner/issues/7)

## US-8: Usability-Test auswerten

**Als** Lena (organisiert Ausflüge)
**möchte ich** nachvollziehen können, welche Schritte anderen Studierenden bei der Planung Schwierigkeiten bereiten,
**damit** die App bei der Planung besser unterstützt.

- [x] Mindestens zwei passende Testpersonen bearbeiten die Aufgaben aus dem Testplan (P1, P2 am 16.12.2026).
- [x] Aufgabenerfolg, Zeit, Fehlklicks und Rückfragen sind pro Person anonymisiert festgehalten ([Protokolle](evaluation/protokolle.md)).
- [x] Die Issues sind nach Schweregrad bewertet und daraus Verbesserungen abgeleitet ([Auswertung](evaluation/auswertung.md)).

**Priorität:** Muss · **Bezug:** alle drei Workflows · [Issue #8](https://github.com/12Juve34/bergtag-rechner/issues/8)

## US-9: Spartipp direkt beim Preis

**Als** Jonas (Student mit kleinem Budget)
**möchte ich** den Spartipp direkt beim Total sehen,
**damit** ich ohne Suchen weiss, wie mein Tag günstiger wird.

- [ ] Der Spartipp steht als eigene Karte direkt unter dem Total.
- [ ] Lässt sich die Ersparnis aus den hinterlegten Preisen berechnen, nennt die Karte sie in Franken (z. B. Picknick statt Restaurant).
- [ ] Ist keine Ersparnis belegt, nennt die Karte nur den Tipp, ohne Frankenbetrag.
- [ ] Gibt es keine Sparmöglichkeit, erscheint keine Karte.

**Priorität:** Soll · **Bezug:** Workflow 1, Usability-Test Issue I1 ([Auswertung](evaluation/auswertung.md)) · [Issue #10](https://github.com/12Juve34/bergtag-rechner/issues/10)

## US-10: Bergtag direkt in der Übersicht löschen

**Als** Lena (organisiert Ausflüge)
**möchte ich** einen Plan direkt in «Meine Bergtage» löschen,
**damit** ich nicht zuerst die Detailseite suchen muss.

- [ ] Jede Karte in «Meine Bergtage» hat einen Link «Löschen».
- [ ] Vor dem Löschen kommt dieselbe Bestätigung wie auf der Detailseite.
- [ ] «Abbrechen» behält den Plan.
- [ ] Nach dem Löschen bleibt man in der Übersicht und sieht eine Bestätigung.

**Priorität:** Soll · **Bezug:** Workflow 3, Usability-Test Issue I2 ([Auswertung](evaluation/auswertung.md)) · [Issue #11](https://github.com/12Juve34/bergtag-rechner/issues/11)

## US-11: Budget-Check

**Als** Jonas (Student mit kleinem Budget)
**möchte ich** mein Budget pro Person eingeben,
**damit** ich sofort sehe, ob der Tag drinliegt und wo ich sparen kann.

- [ ] Im Formular kann ich optional ein Budget pro Person in CHF eingeben.
- [ ] Das Ergebnis zeigt, ob der Preis im Budget liegt, und die Differenz in Franken.
- [ ] Liegt der Preis über dem Budget, nennt das Ergebnis passende Sparmöglichkeiten.
- [ ] Ohne Budget verhält sich die App wie bisher.
- [ ] Ein negatives oder ungültiges Budget führt zu einer verständlichen Fehlermeldung.

**Priorität:** Kann · **Bezug:** Workflow 1, Idee von P2 im Usability-Test (Issue I4), Erweiterung in Kap. 4 · [Issue #12](https://github.com/12Juve34/bergtag-rechner/issues/12)

