# Projektdokumentation - Bergtag-Rechner

## Projektübersicht & Zugänge

| Angabe | Inhalt |
|---|---|
| Projekttitel | Bergtag-Rechner |
| Verfasser/in | Paolo Taiana, WIN-03-25HS-VZBISA |
| GitHub-Repository | [12Juve34/bergtag-rechner](https://github.com/12Juve34/bergtag-rechner) |
| Aktuelle App | [Bergtag-Rechner auf Netlify](https://bergtag-rechner.netlify.app) |
| Getestete Version | _[Link; Commit/Tag folgt nach der Usability-Evaluation in Woche 14]_ |
| Testzugänge | Nicht erforderlich (die App funktioniert ohne Login) |
| Figma / Referenz-Mockup | [Klickbarer Prototyp in Figma](https://www.figma.com/proto/5dO7p9EdqDCotWwNMXm2er/Bergtag-Rechner?node-id=12-296&page-id=9%3A2&starting-point-node-id=12%3A296&scaling=scale-down) |
| Weitere Artefakte [Optional] | User Journey Map und Skizzen siehe [Kap. 3.2](#32-sketch) und [Kap. 3.3](#33-decide) |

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
- **Problem:** Wenn ich mit Kollegen in die Berge gehe, zum Wandern oder zum Skifahren, weiss ich vorher nie genau, was mich der Tag am Schluss kostet. Anreise, Skipass oder Bergbahn, Mietausrüstung und Essen kommen schnell zusammen. Dazu kommt die Frage, ob Zug oder Auto günstiger ist. Das hängt davon ab, wie viele mitkommen und ob man ein Halbtax hat. Sparangebote wie die Friends-Tageskarte der SBB gibt es zwar, aber man kennt sie nur, wenn man zufällig davon hört. Die Infos sind auf viele Apps und Websites verteilt (SBB, Skigebiete, Google Maps, Splitwise), und keine rechnet den ganzen Tag pro Person aus.
- **Ziele:**
  - Vor dem Ausflug wissen, was der Tag ungefähr pro Person kostet
  - Sehen, woraus sich der Preis zusammensetzt und ob Zug oder Auto günstiger ist
  - Konkrete Spartipps bekommen
  - Geplante Bergtage speichern und später anpassen
- **Primäre Zielgruppe:** Studierende und junge Erwachsene (ca. 18–25) mit kleinem Budget, die meistens ab Zürich Tagesausflüge in die Berge machen.
- **Weitere Stakeholder [Optional]:** Freunde, die mitkommen (der Preis pro Person hängt von der Gruppe ab).

## 2. Lösungsidee
Der Bergtag-Rechner fragt mich ein paar persönliche Sachen und rechnet dann aus, was mein Bergtag realistisch kostet.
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
  - Keine Live-Preise von SBB oder Skigebieten. Die Preise sind Schätzwerte für den Winter 2026/27, die in der Datenbank hinterlegt sind.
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
  - Es gibt gute Tools für Fahrplan, Route und Abrechnung, aber keines rechnet die Gesamtkosten eines Bergtags pro Person aus und vergleicht dabei Zug und Auto. Wanderlog kann Budget und Abrechnung für Gruppen, kennt aber keine Schweizer ÖV-Angebote.
  - Je nachdem, wie man rechnet, ist mal der Zug und mal das Auto günstiger. Beispiel mit 4 Personen unter 25 und 200 km: Zug mit Friends-Tageskarte 20.– pro Person, Auto mit vollen Kosten nach TCS (74 Rp./km) 37.– pro Person, Auto nur mit Benzin ca. 4.30 pro Person.
  - Laut SRF fahren 70 % am Wochenende mit dem Auto in die Berge, nur etwa ein Drittel mit dem ÖV.
  - Wandern (56.9 %) und Skifahren (34.9 %) gehören zu den beliebtesten Sportarten in der Schweiz (Sport Schweiz 2020). Die Zielgruppe ist also gross.
  - Im Laufe des Projekts hat sich mein Fokus verschoben: Am Anfang ging es vor allem um die Gruppe und um Zug oder Auto. Beim Skizzieren habe ich gemerkt, dass der eigentliche Kern der persönliche Preis ist.

### 3.2 Sketch
- **Variantenüberblick:** Ich habe mit Crazy 8s acht Varianten gezeichnet, wie die Webseite mich abfragen könnte, und danach die Anzeige vom Preis genauer skizziert.
- **Skizzen:**

**Crazy 8s – Abfrage**

![Crazy 8s Abfrage](docs/crazy8s-abfrage.jpg)

Oben von links: 1 Frage mit Bild, Text und «Weiter» · 2 Liste mit Auswahlpunkten · 3 grosses Textfeld · 4 Karte mit Text und zwei Symbolen (✗ / ✓). Unten von links: 5 Auswahlliste mit Optionen zum Antippen · 6 Profil mit Feldern und Buttons · 7 vier Kacheln · 8 Schieberegler.

Feedback aus der Kleingruppe im Unterricht:

| Nr. | Kommentar |
|---|---|
| 1 | Die Kombination aus Bild und Text ist hilfreich. Der «Weiter»-Button könnte grösser sein. |
| 2 | Die Liste wirkt übersichtlich. Eine Überschrift würde die Orientierung erleichtern. |
| 3 | Das grosse Textfeld bietet viel Platz. Eine kurze Erklärung zur Eingabe fehlt. |
| 4 | Der Textbereich ist klar abgegrenzt. Die Symbole unten könnten beschriftet werden. |
| 5 | Die Auswahlmöglichkeiten sind gut angeordnet. Die gewählte Option sollte deutlich markiert sein. |
| 6 | Die Aufteilung wirkt übersichtlich. Die Funktion der Felder und Buttons könnte klarer sein. |
| 7 | Die vier Kacheln sind übersichtlich angeordnet. Kurze Beschriftungen würden helfen. |
| 8 | Der Schieberegler ist einfach aufgebaut. Der eingestellte Wert sollte sichtbar sein. |

**Ausgearbeitete Skizze – Ergebnis**

![Skizze Ergebnis](docs/skizze-ergebnis.jpg)

Oben von links: 1 Zug und Auto nebeneinander · 2 Schieberegler für die Anzahl Personen · 3 Preis pro Person je nach Anzahl Personen · 4 Aufteilung als Balken. Unten von links: 5 Aufteilung als Kreis · 6 Preis mit Spartipps und «Speichern» · 7 zwei Skigebiete vergleichen · 8 Budget-Check.

### 3.3 Decide
- **Gewählte Variante & Begründung:**
  - **Abfrage:** Ich habe Idee 1 als Grundlage genommen: wenig Text, klare Auswahl und ein «Weiter»-Button, damit es sich nicht wie ein langes Formular anfühlt. Das Feedback habe ich umgesetzt: Überschriften, beschriftete Auswahl, markierte Optionen und ein grösserer «Weiter»-Button. Im Mockup habe ich die Fragen dann in zwei Schritte aufgeteilt, zuerst die Reise und dann die persönlichen Angaben. So bleibt der Ablauf kurz, und eine Schrittanzeige hilft bei der Orientierung.
  - **Ergebnis:** Oben steht der geschätzte Preis pro Person. Darunter kommen die Aufteilung (Anreise, Skipass, Miete, Essen), der Vergleich Zug vs. Auto und die Spartipps. Das Liniendiagramm habe ich weggelassen, weil es zu wenig klar war.
  - **Entscheidkriterien:** passt aufs Handy, kurz und verständlich, man sieht, woher der Preis kommt, und es ist im Rahmen des Projekts umsetzbar.
- **End-to-End-Ablauf:** Jonas will am Samstag mit Kollegen in den Flumserberg zum Skifahren und vorher wissen, was ihn das ungefähr kostet.

  | | 1) Starten | 2) Fragen beantworten | 3) Preis anschauen | 4) Sparen | 5) Speichern |
  |---|---|---|---|---|---|
  | **Ziel** | Schnell anfangen | Nur das Nötige angeben | Sehen, was der Tag kostet | Günstiger machen | Plan behalten |
  | **Aktionen** | «Bergtag berechnen» klicken, Ziel und Datum wählen | Aktivität, Abo, unter 25, Ausrüstung, Essen, Auto angeben | Preis, Aufteilung, Zug vs. Auto anschauen | Spartipp übernehmen, neuer Preis | Bergtag speichern, später ändern |
  | **Touchpoints** | Startseite | Eingabe-Screens | Ergebnisseite | Ergebnisseite | Meine Bergtage |
  | **Emotion** | «Geht schnell» | «Passt zu mir» | «Ok, das liegt drin» | «Nice, gespart» | Plan steht |
  | **Risiko** | Muss sich zuerst anmelden | Zu viele Fragen | Preis wirkt ungenau | Tipps passen nicht | Angaben ändern sich |
  | **Mitigation** | Ohne Login nutzbar | Wenige, kurze Schritte mit Schrittanzeige | «Geschätzt» dazuschreiben | Nur passende Tipps zeigen | Bergtag bearbeiten, Preis rechnet neu |

  Im Mockup lassen sich drei Abläufe durchklicken:
  1. **Bergtag berechnen:** Start → Reise → persönliche Angaben → Ergebnis (130.–) → Spartipp (118.–) → speichern
  2. **Plan ändern:** Meine Bergtage → Bearbeiten → eigene Ausrüstung wählen → Änderungen speichern (83.–)
  3. **Plan löschen:** Meine Bergtage → Plan löschen → Bestätigung → leere Liste

  _[Flowchart der drei Abläufe einfügen]_
- **Mockup:** Link siehe «Figma / Referenz-Mockup» in der [Projektübersicht](#projektübersicht--zugänge). Das Mockup ist für das Handy gemacht (390 × 800 px) und hat elf Screens. Die wichtigste Aktion ist jeweils blau, Nebenaktionen sind zurückhaltender. Es gibt überall Zurück- und Abbrechen-Buttons, und vor dem Löschen wird nachgefragt. _[Screenshots mit kurzen Beschreibungen einfügen]_

### 3.4 Prototype

**Stand 30.11.2026:** Ich setze gerade Übung 11 mit Unterstützung von Codex um. Das Repository und Netlify sind verbunden. Die neue Anwendung und die Online-Speicherung sind noch nicht als fertig geprüft. Den Ablauf und die Prüfkriterien halte ich im [Umsetzungsplan](docs/umsetzungsplan.md) fest.

#### 3.4.1. Entwurf (Design)
Beschreibt die Gestaltung und Interaktion.
> **Hinweis:** Hier wird der **Prototyp** beschrieben, nicht das **Mockup**.
- **Informationsarchitektur:** _[folgt]_
- **User Interface Design:** _[folgt]_
- **Designentscheidungen:** _[folgt]_

#### 3.4.2. Umsetzung (Technik)
Fasst die technische Realisierung zusammen.
- **Technologie-Stack:** SvelteKit 3 (verbindliche Vorgabe). _[Verwendete Bibliotheken ergänzen]_
- **Tooling:** _[folgt]_
- **Vorgehen bei der Implementierung:** _[folgt]_
- **Struktur & Komponenten:** _[folgt]_
- **Daten & Schnittstellen:** _[folgt]_
- **Deployment:** Link siehe «Aktuelle App» in der [Projektübersicht](#projektübersicht--zugänge).
- **Besondere Entscheidungen:** _[folgt]_

### 3.5 Validate

> **Hinweis:** Die Evaluation muss nachvollziehbar dokumentiert sein. Belegt die beschriebenen Beobachtungen und Resultate durch geeignete Nachweise und verlinkt diese im Feld «Nachweise». Die Materialien können im Repository abgelegt oder im Anhang aufgeführt werden. Personenbezogene Angaben sind zu anonymisieren.

- **Getestete Version:** Separat deployt; Link und Commit/Tag siehe «Getestete Version» in der [Projektübersicht](#projektübersicht--zugänge).
- **Ziele der Prüfung:** _[folgt]_
- **Vorgehen:** _[folgt]_
- **Stichprobe:** _[folgt]_
- **Aufgaben/Szenarien:** _[folgt]_
- **Kennzahlen & Beobachtungen:** _[folgt]_
- **Nachweise:** _[folgt]_
- **Zusammenfassung der Resultate:** _[folgt]_
- **Abgeleitete Verbesserungen:** _[folgt]_

## 4. Erweiterungen [Optional]
Dokumentiert hier Erweiterungen über den Mindestumfang hinaus. Ordnet jede Erweiterung einem der beiden Unterkapitel zu und beschreibt sie einzeln.

### 4.1 Software-Erweiterungen

#### 4.1.1 [Titel der Erweiterung]
- **Beschreibung & Nutzen:** _[folgt]_
- **Abgrenzung zum Mindestumfang:** _[folgt]_
- **Umsetzung:** _[folgt]_
- **Nachweise:** _[folgt]_
- **Bezug zur Evaluation:** _[folgt]_

### 4.2 Weitere Erweiterungen

#### 4.2.1 [Titel der Erweiterung]
- **Beschreibung & Nutzen:** _[folgt]_
- **Abgrenzung zum Mindestumfang:** _[folgt]_
- **Umsetzung:** _[folgt]_
- **Nachweise:** _[folgt]_
- **Bezug zur Evaluation:** _[folgt]_

## 5. Projektorganisation [Optional]
- **Repository & Struktur:** Repository-Link siehe [Projektübersicht](#projektübersicht--zugänge). _[folgt]_
- **Issue-Management:** _[folgt]_
- **Commit-Praxis:** _[folgt]_

## 6. KI-Deklaration
Die folgende Deklaration ist verpflichtend und beschreibt den Einsatz von KI im Projekt.

### 6.1 KI-Tools
- **Eingesetzte Tools**: Claude (Anthropic) _[weitere ergänzen, z. B. ChatGPT, GitHub Copilot]_
- **Zweck & Umfang**: Bis jetzt habe ich Claude für die Recherche zu Preisen und bestehenden Lösungen, für das Strukturieren und Formulieren der Übungsdokumente, für Vorlagen zum Abzeichnen meiner Skizzen und für einen Entwurf dieser README eingesetzt. _[ergänzen: Einsatz bei der Implementierung]_
- **Eigene Leistung (Abgrenzung):** Themenwahl, Interessen und Erfahrungen, die Entscheide nach dem Feedback, alle Handskizzen und das Figma-Mockup (ohne Figma Make oder andere KI-Funktionen von Figma) stammen von mir. Die KI-Texte habe ich geprüft und angepasst. _[ergänzen]_

### 6.2 Vorgehen mit KI
- **Arbeitsablauf & Aufgabenverteilung:** _[folgt]_
- **Prompt-Vorgehen & Kontext:** _[folgt]_
- **Konfiguration & Werkzeuge:** _[folgt]_
- **Prüfung & Überarbeitung:** _[folgt]_

### 6.3 Reflexion
_[folgt]_

## 7. Anhang [Optional]
- **Quellen:**
  - SRF: Freizeitverkehr am Limit. https://www.srf.ch/news/wirtschaft/freizeitverkehr-am-limit-vom-auto-in-den-oev-wie-lassen-sich-schweizer-strassen-entlasten
  - TCS: Kilometerkosten 2026. https://www.tcs.ch/de/der-tcs/presse/medienmitteilungen-2026/kilometerkosten-2026.php
  - SBB: Friends-Tageskarte Jugend. https://sbb.ch/friends
  - SBB: Sparbillette. https://www.sbb.ch/de/abos-billette/billette-schweiz/sparbillette.html
  - Blick (2025): Skipass-Preise 2025/26. https://www.blick.ch/wirtschaft/blick-vergleich-wo-steigen-jetzt-die-preise-so-teuer-wird-das-skifahren-in-den-groessten-schweizer-berggebieten-id21270831.html
  - BASPO, Sport Schweiz 2020, zitiert nach plattformj.ch. https://www.plattformj.ch/artikel/197359/
  - Wanderlog: Travel budget & expense splitting. https://wanderlog.com/travel-budget-expense-splitting-app
  - _[Startbild im Mockup: Quelle und Lizenz ergänzen, sobald es durch ein frei lizenziertes Bild ersetzt ist]_
- **Testskript & Materialien:** _[folgt]_
- **Rohdaten/Auswertung:** _[folgt]_
