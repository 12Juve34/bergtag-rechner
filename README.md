# Projektdokumentation - Bergtag-Rechner

## Projektübersicht & Zugänge

| Angabe                       | Inhalt                                                                                                                                                                             |
| ---------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Projekttitel                 | Bergtag-Rechner                                                                                                                                                                    |
| Verfasser/in                 | Paolo Taiana, WIN-03-25HS-VZBISA                                                                                                                                                   |
| GitHub-Repository            | [12Juve34/bergtag-rechner](https://github.com/12Juve34/bergtag-rechner)                                                                                                            |
| Aktuelle App                 | [Bergtag-Rechner auf Netlify](https://bergtag-rechner.netlify.app)                                                                                                                 |
| Getestete Version            | [Tag `v1.0-evaluation`](https://github.com/12Juve34/bergtag-rechner/tree/v1.0-evaluation) (Commit `4b1c5ef`), Usability-Test am 16.12.2026                                         |
| Testzugänge                  | Nicht erforderlich (die App funktioniert ohne Login)                                                                                                                               |
| Figma / Referenz-Mockup      | [Klickbarer Prototyp in Figma](https://www.figma.com/proto/5dO7p9EdqDCotWwNMXm2er/Bergtag-Rechner?node-id=12-296&page-id=9%3A2&starting-point-node-id=12%3A296&scaling=scale-down) |
| Weitere Artefakte [Optional] | User Journey Map und Skizzen siehe [Kap. 3.2](#32-sketch) und [Kap. 3.3](#33-decide)                                                                                               |

## Inhaltsverzeichnis

[Projektübersicht & Zugänge](#projektübersicht--zugänge)

1. [Ausgangslage](#1-ausgangslage)
2. [Lösungsidee](#2-lösungsidee)
3. [Vorgehen & Artefakte](#3-vorgehen--artefakte)
   1. [Understand & Define](#31-understand--define)
   2. [Sketch](#32-sketch)
   3. [Decide](#33-decide)
   4. [Prototype](#34-prototype)
   5. [Validate](#35-validate)
4. [Erweiterungen [Optional]](#4-erweiterungen-optional)
5. [Projektorganisation [Optional]](#5-projektorganisation-optional)
6. [KI-Deklaration](#6-ki-deklaration)
7. [Anhang [Optional]](#7-anhang-optional)

## 1. Ausgangslage

- **Problem:** Wenn ich mit Kollegen in die Berge gehe, zum Wandern oder zum Skifahren, weiss ich vorher nie genau, was mich der Tag am Schluss kostet. Anreise, Skipass oder Bergbahn, Mietausrüstung und Essen kommen schnell zusammen. Dazu kommt die Frage, ob Zug oder Auto günstiger ist. Das hängt davon ab, wie viele mitkommen und ob man ein Halbtax hat. Sparangebote wie die Friends-Tageskarte der SBB gibt es zwar, aber man kennt sie nur, wenn man zufällig davon hört. Die Infos sind auf viele Apps und Websites verteilt (SBB, Skigebiete, Google Maps, Splitwise), und ich muss die einzelnen Beträge selbst zusammentragen.
- **Ziele:**
  - Vor dem Ausflug wissen, was der Tag ungefähr pro Person kostet
  - Sehen, woraus sich der Preis zusammensetzt und ob Zug oder Auto günstiger ist
  - Konkrete Spartipps bekommen
  - Geplante Bergtage speichern und später anpassen
- **Primäre Zielgruppe:** Studierende und junge Erwachsene (ca. 18–25) mit kleinem Budget, die meistens ab Zürich Tagesausflüge in die Berge machen.
- **Weitere Stakeholder [Optional]:** Freunde, die mitkommen (der Preis pro Person hängt von der Gruppe ab).

## 2. Lösungsidee

Der Bergtag-Rechner fragt die wichtigsten Angaben zu meinem Ausflug ab und zeigt eine erste Kostenschätzung pro Person.

- **Kernfunktionalität:**
  1. **Bergtag berechnen:** Ziel, Datum und Startort wählen → persönliche Angaben machen (Aktivität, Abo, unter 25, Ausrüstung eigene oder mieten, Essen, Auto, Anzahl Personen) → Ergebnis mit Preis pro Person, Aufteilung, Vergleich Zug vs. Auto und Spartipps
  2. **Bergtag speichern** und in «Meine Bergtage» wieder anschauen
  3. **Bergtag bearbeiten:** Angaben ändern, der Preis wird neu berechnet
  4. **Bergtag löschen** (mit Nachfrage)
- **Annahmen [Optional]:**
  - Wer die Kosten vorher kennt, plant entspannter und geht eher mit.
  - Viele kennen die Sparangebote (z. B. Friends-Tageskarte, Skipass online kaufen) nicht.
  - Eine kurze, persönliche Abfrage wird eher ausgefüllt als ein langes Formular.
- **Abgrenzung [Optional]:**
  - Keine Live-Preise von SBB oder Skigebieten. Der erste Prototyp verwendet frei gewählte Beispielwerte für den Winter 2026/27 in der Datenbank. Recherchierte, belegte Preisansätze sind noch zu ergänzen; siehe [Preismodell](docs/preismodell.md).
  - Keine Buchung von Billetten oder Skipässen.
  - Keine Gruppenfunktion (Freunde einladen, Abrechnung) im Mindestumfang. Das wäre eine mögliche Erweiterung.

## 3. Vorgehen & Artefakte

Ich bin in den Phasen aus dem Unterricht vorgegangen. Hier sind die wichtigsten Ergebnisse pro Phase.

### 3.1 Understand & Define

- **Zielgruppenverständnis:**
  - **Problemräume:** Zuerst habe ich gesammelt, was mich im Alltag nervt oder beschäftigt. Fast alles hatte mit Freizeit, Mobilität und Geld zu tun. Ich habe mich für Bergausflüge entschieden, weil ich selbst oft von Zürich aus in die Berge gehe.
  - **Recherche:** Ich habe angeschaut, wie man heute einen Bergtag plant (Gruppenchat, SBB-App, Website vom Skigebiet, Splitwise) und welche Lösungen es schon gibt (SBB Mobile, Snow'n'Rail, SchweizMobil, Komoot, Splitwise/Tricount, Wanderlog).
  - **How Might We:** «Wie könnten wir Studierenden helfen, schon vor dem Ausflug zu wissen, was ein Tag in den Bergen pro Person kostet?»
  - **Proto-Personas:**
    - **Jonas, 21, der Spontane** (Hauptpersona): Informatik-Student, wenig Geld, kein Halbtax, keine eigene Skiausrüstung. Will vorher wissen, ob der Tag finanziell drinliegt.
    - **Lena, 22, die Planerin:** organisiert in ihrem Freundeskreis meistens die Ausflüge und muss oft dem Geld hinterherrennen.
    - **Marco, 24, der Fahrer:** kann das Auto der Familie nehmen und weiss nicht, ob sich das gegenüber dem Zug lohnt.
- **Wesentliche Erkenntnisse:**
  - Die betrachteten Tools setzen unterschiedliche Schwerpunkte: Fahrplan, Route oder Abrechnung. Für meine Lösung steht die gemeinsame Sicht auf Tageskosten und Anreise im Mittelpunkt. Die Recherche ist keine vollständige Marktübersicht.
  - Je nachdem, wie man rechnet, ist mal der Zug und mal das Auto günstiger. Beispiel mit 4 Personen unter 25 und 200 km: Zug mit Friends-Tageskarte 20.– pro Person, Auto mit vollen Kosten nach TCS (74 Rp./km) 37.– pro Person, Auto nur mit Benzin ca. 4.30 pro Person.
  - Im Laufe des Projekts hat sich mein Fokus verschoben: Am Anfang ging es vor allem um die Gruppe und um Zug oder Auto. Beim Skizzieren habe ich gemerkt, dass der eigentliche Kern der persönliche Preis ist.

### 3.2 Sketch

- **Variantenüberblick:** Ich habe mit Crazy 8s acht Varianten gezeichnet, wie die Webseite mich abfragen könnte, und danach die Anzeige vom Preis genauer skizziert.
- **Skizzen:**

**Crazy 8s – Abfrage**

![Crazy 8s Abfrage](docs/crazy8s-abfrage.jpg)

Oben von links: 1 Frage mit Bild, Text und «Weiter» · 2 Liste mit Auswahlpunkten · 3 grosses Textfeld · 4 Karte mit Text und zwei Symbolen (✗ / ✓). Unten von links: 5 Auswahlliste mit Optionen zum Antippen · 6 Profil mit Feldern und Buttons · 7 vier Kacheln · 8 Schieberegler.

Feedback aus der Kleingruppe im Unterricht:

| Nr. | Kommentar                                                                                        |
| --- | ------------------------------------------------------------------------------------------------ |
| 1   | Die Kombination aus Bild und Text ist hilfreich. Der «Weiter»-Button könnte grösser sein.        |
| 2   | Die Liste wirkt übersichtlich. Eine Überschrift würde die Orientierung erleichtern.              |
| 3   | Das grosse Textfeld bietet viel Platz. Eine kurze Erklärung zur Eingabe fehlt.                   |
| 4   | Der Textbereich ist klar abgegrenzt. Die Symbole unten könnten beschriftet werden.               |
| 5   | Die Auswahlmöglichkeiten sind gut angeordnet. Die gewählte Option sollte deutlich markiert sein. |
| 6   | Die Aufteilung wirkt übersichtlich. Die Funktion der Felder und Buttons könnte klarer sein.      |
| 7   | Die vier Kacheln sind übersichtlich angeordnet. Kurze Beschriftungen würden helfen.              |
| 8   | Der Schieberegler ist einfach aufgebaut. Der eingestellte Wert sollte sichtbar sein.             |

**Ausgearbeitete Skizze – Ergebnis**

![Skizze Ergebnis](docs/skizze-ergebnis.jpg)

Oben von links: 1 Zug und Auto nebeneinander · 2 Schieberegler für die Anzahl Personen · 3 Preis pro Person je nach Anzahl Personen · 4 Aufteilung als Balken. Unten von links: 5 Aufteilung als Kreis · 6 Preis mit Spartipps und «Speichern» · 7 zwei Skigebiete vergleichen · 8 Budget-Check.

### 3.3 Decide

- **Gewählte Variante & Begründung:**
  - **Abfrage:** Ich habe Idee 1 als Grundlage genommen: wenig Text, klare Auswahl und ein «Weiter»-Button, damit es sich nicht wie ein langes Formular anfühlt. Das Feedback habe ich umgesetzt: Überschriften, beschriftete Auswahl, markierte Optionen und ein grösserer «Weiter»-Button. Im Mockup habe ich die Fragen dann in zwei Schritte aufgeteilt, zuerst die Reise und dann die persönlichen Angaben. So bleibt der Ablauf kurz, und eine Schrittanzeige hilft bei der Orientierung.
  - **Ergebnis:** Oben steht der geschätzte Preis pro Person. Darunter kommen die Aufteilung (Anreise, Skipass, Miete, Essen), der Vergleich Zug vs. Auto und die Spartipps. Das Liniendiagramm habe ich weggelassen, weil es zu wenig klar war.
  - **Entscheidkriterien:** passt aufs Handy, kurz und verständlich, man sieht, woher der Preis kommt, und es ist im Rahmen des Projekts umsetzbar.
- **End-to-End-Ablauf:** Jonas will am Samstag mit Kollegen in den Flumserberg zum Skifahren und vorher wissen, was ihn das ungefähr kostet.

  |                 | 1) Starten                                         | 2) Fragen beantworten                                     | 3) Preis anschauen                        | 4) Sparen                        | 5) Speichern                          |
  | --------------- | -------------------------------------------------- | --------------------------------------------------------- | ----------------------------------------- | -------------------------------- | ------------------------------------- |
  | **Ziel**        | Schnell anfangen                                   | Nur das Nötige angeben                                    | Sehen, was der Tag kostet                 | Günstiger machen                 | Plan behalten                         |
  | **Aktionen**    | «Bergtag berechnen» klicken, Ziel und Datum wählen | Aktivität, Abo, unter 25, Ausrüstung, Essen, Auto angeben | Preis, Aufteilung, Zug vs. Auto anschauen | Spartipp übernehmen, neuer Preis | Bergtag speichern, später ändern      |
  | **Touchpoints** | Startseite                                         | Eingabe-Screens                                           | Ergebnisseite                             | Ergebnisseite                    | Meine Bergtage                        |
  | **Emotion**     | «Geht schnell»                                     | «Passt zu mir»                                            | «Ok, das liegt drin»                      | «Nice, gespart»                  | Plan steht                            |
  | **Risiko**      | Muss sich zuerst anmelden                          | Zu viele Fragen                                           | Preis wirkt ungenau                       | Tipps passen nicht               | Angaben ändern sich                   |
  | **Mitigation**  | Ohne Login nutzbar                                 | Wenige, kurze Schritte mit Schrittanzeige                 | «Geschätzt» dazuschreiben                 | Nur passende Tipps zeigen        | Bergtag bearbeiten, Preis rechnet neu |

  Im Mockup lassen sich drei Abläufe durchklicken:
  1. **Bergtag berechnen:** Start → Reise → persönliche Angaben → Ergebnis (130.–) → Spartipp (118.–) → speichern
  2. **Plan ändern:** Meine Bergtage → Bearbeiten → eigene Ausrüstung wählen → Änderungen speichern (83.–)
  3. **Plan löschen:** Meine Bergtage → Plan löschen → Bestätigung → leere Liste

  Die drei umgesetzten Abläufe hängen so zusammen:

```mermaid
flowchart TD
    A[Startseite] --> B[Reise eingeben]
    B --> C[Persönliche Angaben]
    C --> D[Kosten berechnen]
    D --> E[Ergebnis und Spartipp]
    E -->|Spartipp übernehmen| D
    E -->|Speichern| G[Gespeicherter Plan]
    G --> F[Meine Bergtage]
    F --> G
    G -->|Bearbeiten| B
    G --> H[Löschen bestätigen]
    H -->|Abbrechen| G
    H -->|Bestätigen| F
```

- **Mockup:** Link siehe «Figma / Referenz-Mockup» in der [Projektübersicht](#projektübersicht--zugänge). Das Mockup ist für das Handy gemacht (390 × 800 px) und hat elf Screens. Die wichtigste Aktion ist jeweils blau, Nebenaktionen sind zurückhaltender. Es gibt überall Zurück- und Abbrechen-Buttons, und vor dem Löschen wird nachgefragt. Der verlinkte Figma-Prototyp zeigt die Entwürfe. Der [Vergleich zwischen Entwurf und Anwendung](docs/entwurfsvergleich.md) macht die übernommenen Entscheidungen und Anpassungen sichtbar.

### 3.4 Prototype

**Stand der Zwischenabgabe Übung 11, 30.11.2026:** Der Hauptworkflow ist lokal und auf Netlify umgesetzt und mit MongoDB Atlas geprüft. Berechnen, Speichern, Neuladen, Bearbeiten und Löschen funktionieren online. GitHub und Netlify sind verbunden; die README wird zusammen mit dem Code versioniert. Die Usability-Evaluation folgt in Woche 14. Die Anforderungen und Links für diese Zwischenabgabe sind in der [Abgabeübersicht](docs/abgabe-uebung11.md) zusammengefasst.

#### 3.4.1. Entwurf (Design)

- **Informationsarchitektur:** Die Startseite führt zur Berechnung. Auf `/berechnen` erfasse ich zuerst meine Reise, danach die persönlichen Angaben. Das Ergebnis zeigt die geschätzten Kosten und lässt sich speichern. Unter `/bergtage` finde ich meine gespeicherten Pläne. Jeder Plan hat eine Detailansicht und eigene Seiten zum Bearbeiten und Löschen. Den genauen Ablauf halte ich im [Umsetzungsplan](docs/umsetzungsplan.md) fest.
- **User Interface Design:** Ich habe die zwei Eingabeschritte, die Schrittanzeige und die blaue Hauptaktion aus meinem Mockup übernommen. Gewählte Antworten sind deutlich markiert. Auf der Ergebnisseite steht zuerst der geschätzte Preis pro Person, darunter die Aufteilung, der Vergleich Zug/Auto und ein passender Spartipp. Seit US-6 steht unter dem Preis auch die verwendete Tarifgruppe (z. B. «Tarif: Jugend (19 Jahre am Reisetag)»). Die Oberfläche passt sich an Handy und Desktop an. Statt eines fremden Fotos verwendet die Startseite eine eigens für das Projekt erstellte Bergillustration.
- **Designentscheidungen:** Ich zeige die Kosten erst nach den beiden Eingabeschritten, damit die Abfrage übersichtlich bleibt. «Zurück» behält die bisherigen Angaben. Vor dem Löschen muss ich den Plan ausdrücklich bestätigen; Abbrechen erhält ihn. Fehler, erfolgreiche Speicherung und eine leere Liste haben eigene verständliche Hinweise. Alle Felder haben Beschriftungen, Auswahlmöglichkeiten sind mit der Tastatur bedienbar. Statt «Bist du unter 25?» fragt das Formular seit US-6 nach dem Alter am Reisetag, weil jedes Skigebiet andere Altersgrenzen hat. Fehlt ein Preis, den der Anbieter nur dynamisch angibt, zeigt das Formular einen Link zum Anbieter und ein Feld für den Preis, und das Ergebnis heisst «Teilbetrag» statt einen falschen Total anzuzeigen.

#### 3.4.2. Umsetzung (Technik)

- **Technologie-Stack:** SvelteKit 3, Svelte 5 mit Runes, JavaScript und CSS. Für MongoDB verwende ich den offiziellen Node-Treiber. Für die Veröffentlichung ist `@sveltejs/adapter-netlify` eingerichtet. Damit enthält der Build auch die Serverfunktionen für Datenbankzugriffe und Formulare.
- **Tooling:** Visual Studio Code, npm, Git/GitHub und Netlify. `npm test` prüft die Preisberechnung und Eingaben, `npm run check` die Svelte-Dateien und `npm run build` den Produktionsbuild. Eine kurze [Startanleitung](docs/lokal-starten.md) erklärt die Datenbankkonfiguration.
- **Vorgehen bei der Implementierung:** Zuerst habe ich die Routen und den Hauptworkflow festgelegt. Danach folgten Preisberechnung, wiederverwendbare Komponenten und die MongoDB-Speicherung. Anschliessend habe ich Eingabeprüfung, Meldungen und die Oberfläche ergänzt. Der Stand wird in nachvollziehbaren Git-Versionen gesichert. Die Aufgabenverteilung und Unterstützung beschreibe ich in Kapitel 6.
- **Struktur & Komponenten:** Die Seiten liegen in `src/routes`. `BergtagFormular` enthält die zwei Eingabeschritte. `Auswahl` und `Schrittanzeige` werden darin wiederverwendet. `Ergebnis`, `Preisaufteilung` und `VergleichZugAuto` stellen die Rechnung dar; `BergtagKarte` zeigt einen gespeicherten Plan in der Übersicht. Die Berechnung steht unabhängig von der Oberfläche in `src/lib/preis.js`, Datenbankzugriffe ausschliesslich in `src/lib/server`.
- **Daten & Schnittstellen:** Die MongoDB-Collection `skigebiete` enthält sechs Ziele mit den Wintertarifen 2026/27 der Anbieter (Skipass, Bergbahn, Miete, Parkplatz, Altersgrenzen und Quellenlinks, Stand 21.12.2026). Der Katalog steht in `src/lib/server/katalog.js` und wird beim Laden in MongoDB nachgeführt. `bergtage` speichert die Eingaben, den berechneten Preis und Zeitpunkte. Erstellen und Ändern laufen über SvelteKit Form Actions. Preise werden auf dem Server neu berechnet und nicht aus dem Browser übernommen. Eine zufällige Browser-Kennung grenzt meine Pläne von anderen Browsern ab. Ohne Login gibt es keine geräteübergreifende Synchronisierung; beim Löschen der Cookies geht der Zugriff verloren.
- **Deployment:** Die [App auf Netlify](https://bergtag-rechner.netlify.app) ist online und mit MongoDB Atlas verbunden. Ein eigener Datenbanknutzer hat ausschliesslich Lese-/Schreibrechte für die Projektdatenbank. Die Zugangsdaten sind als private Serverwerte hinterlegt und werden nicht im Repository gespeichert. Benutzer und Passwort werden getrennt von der Verbindungsadresse gelesen. Nach einem Push auf `main` erstellt Netlify die neue Version automatisch. Zwei Einrichtungsprobleme (fehlende Variablen und falsch als geheim eingeordnete öffentliche Bezeichner) sind im [Prüfprotokoll](docs/pruefprotokoll-uebung11.md) festgehalten und behoben.
- **Besondere Entscheidungen:** Wie der Preis entsteht, steht in [docs/preismodell.md](docs/preismodell.md), alle Quellen mit Datum in [docs/preisquellen.md](docs/preisquellen.md). Seit US-6 und US-7 (21.12.2026) rechnet die App mit belegten Anbieterpreisen und den echten Altersgrenzen. Das Datum zählt: Beim Flumserberg gilt am Wochenende und an Feiertagen ein höherer Tarif, und ausserhalb der Saison 2026/27 gibt es keinen bestätigten Preis. Dynamische Skipässe (LAAX, Engelberg–TITLIS, Stoos) erfindet die App nicht. Den früheren Online-Rabatt von 20 % habe ich entfernt, weil er nicht belegbar war. Zug, Strecken und Restaurant bleiben Modellwerte und sind so beschriftet. Ein gelöschter Plan wird in der Datenbank als gelöscht markiert und aus den Ansichten ausgeschlossen. Bei einem Datenbankfehler wird nichts als erfolgreich gespeichert ausgegeben.
- **Technische Prüfung:** Stand 21.12.2026 (nach US-6 und US-7): 8 automatisierte Tests bestanden. Sie prüfen unter anderem die Altersgrenzen je Gebiet (z. B. 19 vs. 20 Jahre am Flumserberg), den Lernendentarif mit Ausweis, Wochenende und Feiertage, fehlende dynamische Preise und die Eingabevalidierung. `npm run check` meldet 0 Fehler und 0 Warnungen, der Build läuft. Referenzbeispiel mit echten Tarifen: Flumserberg, 09.01.2027, 19 Jahre, Miete, Picknick, Zug = CHF 164.00. Der Workflow-Test gegen die Datenbank wurde an die neuen Eingaben angepasst. Stand Übung 11: Sechs automatisierte Tests bestanden. `npm run check` meldete nach Korrekturen keine Fehler und keine Warnungen. Der Produktionsbuild wurde erstellt. Der vorbereitete Ablauf mit 130 → 118 → 83 Franken wurde lokal und anschliessend im Online-Browser geprüft: Speichern, Neuladen, Bearbeiten, Übersicht sowie abgebrochenes und bestätigtes Löschen. Auch der automatisierte Datenbanktest bestand gegen die Online-App, einschliesslich Zugriffsschutz gegenüber einem anderen Browser. Das ist eine Funktionsprüfung, keine Evaluation mit Nutzenden. Details stehen im [Prüfprotokoll](docs/pruefprotokoll-uebung11.md).

### 3.5 Validate

> **Hinweis:** Die Evaluation muss nachvollziehbar dokumentiert sein. Belegt die beschriebenen Beobachtungen und Resultate durch geeignete Nachweise und verlinkt diese im Feld «Nachweise». Die Materialien können im Repository abgelegt oder im Anhang aufgeführt werden. Personenbezogene Angaben sind zu anonymisieren.

- **Getestete Version:** [Tag `v1.0-evaluation`](https://github.com/12Juve34/bergtag-rechner/tree/v1.0-evaluation) (Commit `4b1c5ef`). Das ist der Stand vom Test am 16.12.2026, also vor US-6 und US-7: Die App fragte noch «unter 25?» und rechnete mit Beispielpreisen.
- **Ziele der Prüfung:** Ich wollte vier Fragen beantworten (siehe [Testplan](docs/evaluation/testplan.md)): 1. Verstehen die Testpersonen, wie sich der Preis pro Person zusammensetzt? 2. Finden sie ohne Hilfe heraus, wie sie den Tag günstiger machen können? 3. Finden sie einen gespeicherten Plan wieder und können ihn ändern und löschen? 4. Ist klar, dass die Preise Schätzwerte sind?
- **Vorgehen:** Moderierter Test vor Ort in der Kleinklasse am 16.12.2026, gegenseitig unter Mitstudierenden, die meinen Prototyp noch nicht kannten. Methode «Lautes Denken», ca. 10 Minuten pro Person. Ich war Testleiter: Aufgabe geben, beobachten, möglichst nicht eingreifen, Fragen erst am Schluss. Für jede Person habe ich ein neues privates Browserfenster geöffnet und mit dem [Protokoll und Feedback Grid](docs/evaluation/protokollvorlage.md) mitgeschrieben.
- **Stichprobe:** 2 Mitstudierende aus der Kleinklasse (P1, P2), beide Studierende und damit in meiner Zielgruppe. Sie kannten den Prototyp vorher nicht. Einen separaten Pilottest gab es nicht.
- **Aufgaben/Szenarien:** Ausgangslage: 21 Jahre, Student in Zürich, kein Halbtax, keine eigene Ski, Skitag in den Flumserbergen mit drei Kollegen. Vier Aufgaben ([Testaufgaben](docs/evaluation/testaufgaben.md)), bewusst ohne die Wörter aus der App: 1. herausfinden, was der Tag kostet (Zug, Picknick), 2. den Tag möglichst günstig machen und für später behalten, 3. den Plan anpassen, weil ein Kollege Ski leiht, 4. den Plan entfernen, weil der Ausflug ausfällt.
- **Kennzahlen & Beobachtungen:** 7 von 8 Aufgaben (88 %) wurden ohne Hilfe gelöst. Kosten berechnen (Aufgabe 1) und Plan anpassen (Aufgabe 3) gingen bei beiden schnell und ohne Probleme. Beim Sparen (Aufgabe 2) brauchte P1 Zeit, um den Spartipp zu finden, und P2 fand ihn nur mit Hilfe. Beim Löschen (Aufgabe 4) mussten beide zuerst suchen, P2 fand es erst beim zweiten Versuch. Zeiten habe ich nur grob notiert, und einen Fragebogen (z. B. SUS) gab es aus Zeitgründen nicht. Die Issues habe ich in einer Issue Map pro Arbeitsschritt gesammelt und nach Schweregrad bewertet:

  | Nr. | Issue                                               | Betroffen | Schweregrad (0–4) | Entscheid           |
  | --- | --------------------------------------------------- | --------- | ----------------- | ------------------- |
  | I1  | Spartipp schwer zu finden                           | P1, P2    | 3 gross           | ändern, hoch        |
  | I2  | Löschen nicht sofort auffindbar                     | P1, P2    | 2 klein           | ändern, mittel      |
  | I3  | Unklar, wie die geschätzten Preise einzuordnen sind | P2        | 2 klein           | seit US-7 umgesetzt |
  | I4  | Wunsch: Budget eingeben                             | P2        | neue Anforderung  | Erweiterung         |

- **Nachweise:** [Testplan](docs/evaluation/testplan.md), [Testaufgaben](docs/evaluation/testaufgaben.md), [Protokolle P1 und P2](docs/evaluation/protokolle.md) (aus meinen handschriftlichen Notizen, anonymisiert, auch als [PDF](docs/evaluation/usability-test-protokolle.pdf)) und [Auswertung mit Issue Map](docs/evaluation/auswertung.md).
- **Zusammenfassung der Resultate:** Das Konzept funktioniert: Den Kern der App, Kosten berechnen und einen Plan anpassen, haben beide Personen schnell und ohne Hilfe geschafft, und die Gestaltung kam gut an. Die Probleme liegen bei der Auffindbarkeit von zwei Funktionen, dem Spartipp und dem Löschen, nicht beim Ablauf selbst. Mit nur zwei Personen sind das Tendenzen, keine gesicherten Zahlen.
- **Abgeleitete Verbesserungen:**
  1. **Spartipp direkt beim Preis (I1, hoch, [US-9](https://github.com/12Juve34/bergtag-rechner/issues/10)):** als gut sichtbare Karte direkt unter dem Total, mit dem konkreten Nutzen in Franken, wo er belegbar ist.
  2. **Löschen in der Übersicht (I2, mittel, [US-10](https://github.com/12Juve34/bergtag-rechner/issues/11)):** Link «Löschen» auf jeder Karte in «Meine Bergtage», die Bestätigung bleibt.
  3. **Budget-Check (I4, [US-11](https://github.com/12Juve34/bergtag-rechner/issues/12)):** Budget eingeben, Differenz und passende Sparmöglichkeiten anzeigen. Wird als Erweiterung umgesetzt (Kap. 4.1).

  Schon seit dem Test umgesetzt: Mit US-6 und US-7 verlinkt das Ergebnis die Anbieter (Wunsch von P2), und die Preise sind mit Quelle, «geschätzt» oder «Teilbetrag» gekennzeichnet (I3). Ob das reicht, ist noch nicht mit Nutzenden geprüft.

## 4. Erweiterungen [Optional]

Software-Erweiterungen folgen nach der Auswertung des Usability-Tests, damit mindestens eine davon aus der Evaluation abgeleitet ist (siehe [Projektplan](docs/methoden/projektplan.md)).

### 4.1 Software-Erweiterungen

#### 4.1.1 [folgt]

- **Beschreibung & Nutzen:** _[folgt]_
- **Abgrenzung zum Mindestumfang:** _[folgt]_
- **Umsetzung:** _[folgt]_
- **Nachweise:** _[folgt]_
- **Bezug zur Evaluation:** _[folgt]_

### 4.2 Weitere Erweiterungen

#### 4.2.1 Projektplan nach ITPM (Projektstrukturplan, Meilensteine, Risikoanalyse)

- **Beschreibung & Nutzen:** Ich habe für das Projekt einen Projektplan mit den Methoden aus dem Modul IT-Projektmanagement erstellt: einen Projektstrukturplan mit allen Arbeitspaketen, einen Meilensteinplan mit Gantt-Diagramm bis zur Abgabe und eine Risikoanalyse mit acht Risiken, bewertet nach Wahrscheinlichkeit und Auswirkung, jeweils mit Massnahme. So sehe ich, was noch fehlt, in welcher Reihenfolge ich es mache und was ich bei Zeitmangel zuerst streiche.
- **Abgrenzung zum Mindestumfang:** Im Prototyping-Unterricht wurden Phasen, Skizzen, Mockups, User Stories und Evaluation behandelt, aber keine Projektplanung mit PSP, Meilensteinen und Risikoanalyse. Diese Methoden stammen aus dem Modul ITPM.
- **Umsetzung:** [docs/methoden/projektplan.md](docs/methoden/projektplan.md), erstellt am 21.12.2026. PSP und Gantt-Diagramm sind als Mermaid-Diagramme direkt in der Datei und werden auf GitHub als Grafik angezeigt. Meilensteine bis zum 21.12. sind Ist-Daten, danach Plan. Der Plan hat drei Entscheidungen verändert: Die Auswertung des Usability-Tests kommt vor den Erweiterungen, der 10.01. bleibt als Puffer frei, und es gibt eine feste Streichliste für den Fall, dass die Zeit nicht reicht.
- **Nachweise:** [Projektplan](docs/methoden/projektplan.md) (Abschnitte 1 bis 4), [Project Board](https://github.com/users/12Juve34/projects/1) mit den geplanten Issues.
- **Bezug zur Evaluation:** Kein direkter. Die Evaluation ist im Plan als Meilenstein M7/M9 und als Risiko R4 enthalten, und ihre Auswertung wurde wegen des Plans vorgezogen.

## 5. Projektorganisation [Optional]

- **Repository & Struktur:** Repository-Link siehe [Projektübersicht](#projektübersicht--zugänge). Die Seiten liegen unter `src/routes`, die Komponenten unter `src/lib/components` und die Preisberechnung in `src/lib/preis.js`. Skizzen, User Stories, Prüfprotokoll und weitere Nachweise liegen unter `docs`, die Unterlagen zum Usability-Test unter `docs/evaluation`, die Vorlage für Issues unter `.github/ISSUE_TEMPLATE`. Zugangsdaten bleiben ausserhalb des Repositories.
- **Issue-Management:** Anforderungen erfasse ich als [GitHub Issues](https://github.com/12Juve34/bergtag-rechner/issues?q=label%3Auser-story) mit dem Label `user-story`. Mein Dozent hat darauf hingewiesen, dass User Stories immer gleich aufgebaut sein sollen. Darum liegt im Repository eine [Vorlage](.github/ISSUE_TEMPLATE/user-story.md), die GitHub bei jedem neuen Issue anbietet: Persona, Funktion, Nutzen, testbare Akzeptanzkriterien mit mindestens einem Randfall, Priorität und Bezug zum Mockup. Alle Stories stehen zusätzlich in [docs/user-stories.md](docs/user-stories.md). US-1 bis US-5 (Mindestumfang) habe ich am 02.12.2026 nachträglich erfasst. Sie waren seit Übung 11 umgesetzt und sind mit Verweis auf die Commits geschlossen. Neue Stories lege ich vor der Umsetzung an.
- **Project Board:** Seit dem 21.12.2026 plane ich die Arbeit im öffentlichen [Bergtag-Rechner – Projektboard](https://github.com/users/12Juve34/projects/1), das mit dem Repository verbunden ist. Es hat drei Spalten: **Backlog** (geplant), **In Arbeit** und **Erledigt**. US-1 bis US-5 liegen unter «Erledigt». [US-6 Jugendtarife nach Gebiet](https://github.com/12Juve34/bergtag-rechner/issues/6) und [US-7 Preisannahmen mit Quellen belegen](https://github.com/12Juve34/bergtag-rechner/issues/7) habe ich am 21.12.2026 vor der Umsetzung angelegt und danach geschlossen. [US-8 Usability-Test auswerten](https://github.com/12Juve34/bergtag-rechner/issues/8) ist seit dem 22.12.2026 erledigt. Die drei Verbesserungen aus dem Test liegen als [US-9](https://github.com/12Juve34/bergtag-rechner/issues/10), [US-10](https://github.com/12Juve34/bergtag-rechner/issues/11) und [US-11](https://github.com/12Juve34/bergtag-rechner/issues/12) im Backlog. Wenn ich mit einer Story anfange, ziehe ich sie nach «In Arbeit». Mit dem Commit `closes #<Nr>` wird sie geschlossen und landet unter «Erledigt». So sieht man jederzeit, was geplant ist, was läuft und was fertig ist.
- **Commit-Praxis:** Ich committe zusammenhängende, geprüfte Schritte mit kurzen deutschen Beschreibungen. Setzt ein Commit eine Story um, steht die Issue-Nummer in der Message (z. B. `… (closes #6)`); GitHub schliesst das Issue dann automatisch und verlinkt beides. Grössere Änderungen laufen über einen eigenen Branch und einen Pull Request, zum Beispiel US-6 und US-7 über [Pull Request #9](https://github.com/12Juve34/bergtag-rechner/pull/9) (Branch `us6-us7-wintertarife`, vier Commits). Die getestete Version für die Evaluation ist mit dem Tag `v1.0-evaluation` markiert. Ein Push auf `main` aktualisiert das mit GitHub verbundene Netlify-Projekt.

## 6. KI-Deklaration

Die folgende Deklaration ist verpflichtend und beschreibt den Einsatz von KI im Projekt.

### 6.1 KI-Tools

- **Eingesetzte Tools:** Claude von Anthropic, Codex von OpenAI (Übung 11) und ein KI-Agent in ChatGPT von OpenAI (US-6 und US-7). Die genauen Modellversionen sind nicht dokumentiert.
- **Zweck & Umfang:** Claude habe ich in den ersten Phasen für Recherche, Textentwürfe und Skizzenvorlagen verwendet, später auch für die Planung von Übung 11, zum Gegenprüfen meiner Abgabe und für das einheitliche Schema der User Stories samt Issue-Vorlage. Für die Programmierung habe ich Codex eingesetzt. Codex hat den ersten Stand der App direkt im Projekt geschrieben (Seiten, Komponenten, Datenbankanbindung, Tests) und Entwürfe für die technische Dokumentation gemacht. Nach dem ersten Stand von Codex habe ich den Code in VS Code durchgearbeitet und mir von Codex die Teile erklären lassen, die ich nicht verstanden habe. Das Formular habe ich danach zusammen mit Codex überarbeitet. Für US-6 und US-7 (Altersgruppen und echte Tarife) habe ich einen KI-Agenten in ChatGPT eingesetzt, der die Tarife recherchiert und den Code dafür angepasst hat. Mit Claude habe ich das Ergebnis geprüft, kleine Fehler korrigiert, den Projektplan entworfen und die Doku nachgeführt.
- **Eigene Leistung (Abgrenzung):**
  - **Idee und Konzept:** Die Idee kommt aus meinen eigenen Bergausflügen. Ich habe das Problem, die Zielgruppe, die Personas und die Kernfunktionen festgelegt.
  - **Entwurf:** Crazy 8s und die ausgearbeitete Skizze habe ich von Hand gezeichnet, das Feedback der Kleingruppe eingeholt und die Variante ausgewählt.
  - **Mockup:** Das Figma-Mockup mit elf Screens, drei Abläufen und der Beispielrechnung habe ich selbst erstellt. Es ist die Vorlage, nach der die App gebaut ist. Die Beispielrechnung daraus ist heute der wichtigste Test der Preisberechnung.
  - **Projekt-Setup:** Das SvelteKit-Projekt, das GitHub-Repository und das Netlify-Deployment habe ich vor dem Einsatz von Codex eingerichtet und miteinander verbunden.
  - **Steuerung und Prüfung:** Ich habe Codex den Umfang und den Ablauf vorgegeben, einen hängenden Anlauf abgebrochen und neu gestartet, die Ergebnisse mit meinem Mockup verglichen und entschieden, was geändert wird.
  - **Code verstehen:** Den Code habe ich nicht von Grund auf selbst geschrieben. Ich habe ihn aber durchgearbeitet, bis ich den Aufbau der App verstanden habe.
  - **Planung:** Das Project Board, die Issues US-6 bis US-8 und den Auftrag für die Umsetzung habe ich selbst angelegt beziehungsweise vorgegeben.

> **Übung 10:** Mein Figma-Mockup habe ich selbst erstellt, ohne Figma Make und ohne andere KI-Funktionen von Figma. Frühere Hilfe bei Skizzenvorlagen und Formulierungen ist davon getrennt zu betrachten.

### 6.2 Vorgehen mit KI

- **Arbeitsablauf & Aufgabenverteilung:** Für Übung 11 hat Codex den ersten Stand der App direkt in meinem VS-Code-Projekt geschrieben: Seiten, Komponenten, Preisberechnung, MongoDB-Anbindung und Tests. Ich habe dabei den Umfang und den Ablauf vorgegeben und die Ergebnisse mit meinem Mockup verglichen. Nach dem ersten Stand von Codex habe ich den Code in VS Code durchgearbeitet und mir von Codex die Teile erklären lassen, die ich nicht verstanden habe. Das Formular habe ich danach zusammen mit Codex überarbeitet, zum Beispiel fallen beim Wandern jetzt die Fragen zur Skimiete weg und ohne Auto die Frage nach der Personenzahl.

- **Prompt-Vorgehen & Kontext:** Als Kontext hat Codex meine README mit Idee, Personas und dem Ablauf aus dem Mockup bekommen, dazu die Aufgabenstellung und die Folien von Übung 11. Ich habe den Auftrag auf Übung 11 begrenzt und verlangt, dass die README mitgeführt wird. Beim Durcharbeiten des Codes habe ich jeweils nach einer bestimmten Datei gefragt und so lange nachgefragt, bis ich verstanden habe, was dort passiert.

- **Konfiguration & Werkzeuge:** Codex mit der Datei [AGENTS.md](AGENTS.md). Dort stehen Tech-Stack, Ordnerstruktur und Regeln, z. B. keine `.env` committen, vor jedem Commit Tests und Build laufen lassen und keine Preise oder Testresultate erfinden. Dazu Visual Studio Code, Git/GitHub und Netlify. Claude habe ich ausserdem für die Planung der Übung und zum Gegenprüfen meiner Abgabe genutzt.

- **Prüfung & Überarbeitung:** Die Preisberechnung wird mit automatischen Tests geprüft. Bis US-6 musste das Beispiel aus meinem Mockup (130 → 118 → 83 Franken) genau herauskommen. Seit den echten Tarifen (21.12.2026) prüfen die Tests Altersgrenzen, Wochenendtarife und fehlende Preise, das neue Referenzbeispiel ergibt CHF 164.00. Dazu kommen `npm run check`, der Build und ein Durchlauf der ganzen App online mit der echten Datenbank. Alles ist im [Prüfprotokoll](docs/pruefprotokoll-uebung11.md) festgehalten. Wo Codex falsch lag, habe ich anhand der Fehlermeldungen korrigieren lassen (siehe Reflexion).

### 6.3 Reflexion

Der Einsatz von KI hat mir bei diesem Projekt sehr geholfen. Ohne Codex hätte ich in der kurzen Zeit keine App mit Datenbank, Bearbeiten und Löschen online gebracht. Mir ist aber bewusst, dass der Code deshalb zum grössten Teil nicht von mir geschrieben ist. Mein Teil war die Idee, der Ablauf, das Prüfen und das Verstehen.

**Was gut funktioniert hat:** Mein Mockup hatte eine konkrete Beispielrechnung (130 → 118 → 83 Franken). Daraus wurde ein Test, und so konnte ich jederzeit prüfen, ob die Rechnung noch stimmt. Ein klarer Ablauf aus dem Mockup war für Codex viel besser als eine allgemeine Beschreibung.

**Was nicht funktioniert hat:** Der erste Anlauf von Codex hat lange nur analysiert und angekündigt, ohne dass im Projekt etwas passiert ist. Ich habe abgebrochen und den Auftrag enger gefasst. Danach ging es. Bei den Umgebungsvariablen hat Codex zuerst eine Schreibweise verwendet, die nicht zur installierten SvelteKit-Version passt. Auf Netlify ist der erste Deploy gescheitert, weil die Datenbank-Variablen fehlten, und danach hat die Geheimnisprüfung von Netlify den Build blockiert. In allen Fällen haben die konkreten Fehlermeldungen geholfen, das Problem zu finden. Ein lokal funktionierender Build heisst also noch nicht, dass es online läuft.

**Grenzen:** Bis zum 21.12.2026 waren die Preise in der App Beispielwerte. Bei der Quellenprüfung mit der Tarifseite von Flumserberg hat sich gezeigt, dass der Jugendtarif dort nur bis 19 Jahre gilt. Meine Kategorie «unter 25» stimmte also nicht. Die KI hatte das beim ersten Programmieren nicht von selbst gemerkt. Mit US-6 und US-7 ist das korrigiert. Beim Prüfen gegen die Akzeptanzkriterien im Issue habe ich gemerkt, dass noch die Anzeige der Tarifgruppe fehlte. Klare Kriterien helfen mir also, Ergebnisse der KI gezielt zu prüfen.

Beim Durcharbeiten des Codes hat es mir geholfen, mir einzelne Dateien Schritt für Schritt erklären zu lassen, statt alles auf einmal anzuschauen.

**Was ich nächstes Mal anders mache:** Der erste Stand von Codex ist in einem einzigen grossen Commit gelandet. Man sieht darum im Repository schlecht, was in welchem Schritt entstanden ist. Ab jetzt arbeite ich mit GitHub Issues und kleinen Commits, damit nachvollziehbar ist, was Codex macht und was ich selbst ändere.

## 7. Anhang [Optional]

- **Quellen:**
  Die folgenden Quellen wurden im Rahmen der bisherigen Recherche gesammelt. Sie dienen als Hintergrund für die Problemstellung, bestehende Angebote und mögliche Kostenfaktoren. Die in der Anwendung verwendeten Modellpreise sind davon getrennt zu betrachten.

  - [SRF: Freizeitverkehr am Limit](https://www.srf.ch/news/wirtschaft/freizeitverkehr-am-limit-vom-auto-in-den-oev-wie-lassen-sich-schweizer-strassen-entlasten)
  - [TCS: Kilometerkosten 2026, Medienmitteilung vom 06.01.2026](https://www.tcs.ch/assets/docs/presse/2026/250106-medienmitteilung-kilometerkosten.pdf)
  - [SBB: Friends-Tageskarte Jugend](https://sbb.ch/friends)
  - [SBB: Sparbillette](https://www.sbb.ch/de/abos-billette/billette-schweiz/sparbillette.html)
  - [Blick: Skipass-Preise 2025/26](https://www.blick.ch/wirtschaft/blick-vergleich-wo-steigen-jetzt-die-preise-so-teuer-wird-das-skifahren-in-den-groessten-schweizer-berggebieten-id21270831.html)
  - [BASPO: Sport Schweiz 2020, zitiert nach plattformj.ch](https://www.plattformj.ch/artikel/197359/)
  - [Wanderlog: Travel budget & expense splitting](https://wanderlog.com/travel-budget-expense-splitting-app)

  **Bild im Figma-Mockup:** Quelle und Nutzungsrechte sind noch zu klären. Für die umgesetzte Webseite wurde eine eigene SVG-Bergillustration verwendet.

- **Quellen der Tarife in der App:** Alle Anbieterseiten für Skipass, Bergbahn, Miete und Parkplatz der sechs Gebiete, Stand 21.12.2026, stehen mit Preisen und Altersgrenzen in [docs/preisquellen.md](docs/preisquellen.md). Die älteren Recherchelinks oben sind Hintergrundmaterial zur Problemstellung.

- **Testskript & Materialien:** [Testplan](docs/evaluation/testplan.md), [Testaufgaben](docs/evaluation/testaufgaben.md) und [Protokollvorlage mit Feedback Grid](docs/evaluation/protokollvorlage.md) für den Usability-Test. Die technischen Prüfungen stehen im [Prüfprotokoll](docs/pruefprotokoll-uebung11.md).
- **Rohdaten/Auswertung:** [Protokolle P1 und P2](docs/evaluation/protokolle.md) ([PDF](docs/evaluation/usability-test-protokolle.pdf)) und [Auswertung](docs/evaluation/auswertung.md).
