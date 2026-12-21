# Projektplan nach ITPM

Erstellt am 21.12.2026. Diese Methode kommt aus dem Modul IT-Projektmanagement (ITPM) und war nicht Teil des Prototyping-Unterrichts. Meilensteine bis zum 21.12.2026 sind Ist-Daten, alles danach ist Plan.

**Warum ein Projektplan?** Bis Anfang Dezember habe ich Übung für Übung gearbeitet. Am 21.12. lag ich etwa anderthalb Phasen hinter meinem Plan, und bis zur Abgabe bleiben knapp drei Wochen über die Feiertage. Mit Projektstrukturplan, Meilensteinen und Risiken sehe ich, was wirklich noch fehlt, in welcher Reihenfolge ich es mache und was ich streiche, falls die Zeit nicht reicht.

## 1. Projektstrukturplan (PSP)

```mermaid
flowchart TD
  P[Bergtag-Rechner] --> A[1 Understand & Define]
  P --> B[2 Konzept]
  P --> C[3 Umsetzung]
  P --> D[4 Evaluation]
  P --> E[5 Projektmanagement & Doku]
  A --> A1[1.1 Problemräume & Recherche]
  A --> A2[1.2 HMW & Personas]
  B --> B1[2.1 Crazy 8s & Feedback]
  B --> B2[2.2 Ausgearbeitete Skizze]
  B --> B3[2.3 Journey Map]
  B --> B4[2.4 Figma-Mockup]
  C --> C1[3.1 Setup SvelteKit, GitHub, Netlify]
  C --> C2[3.2 Hauptworkflow mit MongoDB]
  C --> C3[3.3 Tarife & Alter US-6/US-7]
  C --> C4[3.4 Erweiterungen]
  D --> D1[4.1 Testplan & Aufgaben]
  D --> D2[4.2 Usability-Test]
  D --> D3[4.3 Auswertung US-8]
  D --> D4[4.4 Heuristische Evaluation]
  E --> E1[5.1 Issues & Project Board]
  E --> E2[5.2 README laufend]
  E --> E3[5.3 KI-Deklaration]
  E --> E4[5.4 Video]
  E --> E5[5.5 Abgabe]
```

## 2. Meilensteinplan

| Nr. | Meilenstein                                                             | Termin     | Status                              |
| --- | ----------------------------------------------------------------------- | ---------- | ----------------------------------- |
| M1  | Idee, Recherche, Personas (Übung 8)                                     | Woche 8    | erledigt                            |
| M2  | Crazy 8s und Skizze (Übung 9)                                           | Woche 9    | erledigt                            |
| M3  | Figma-Mockup mit 3 Abläufen (Übung 10)                                  | Woche 10   | erledigt                            |
| M4  | SvelteKit, GitHub und Netlify eingerichtet                              | 25.11.2026 | erledigt                            |
| M5  | Prototyp mit MongoDB online (Übung 11)                                  | 30.11.2026 | erledigt                            |
| M6  | User Stories US-1 bis US-5 als Issues                                   | 02.12.2026 | erledigt                            |
| M7  | Usability-Test in der Kleinklasse (Pflichttermin)                       | 16.12.2026 | Termin war 16.12., Auswertung offen |
| M8  | Project Board, Altersgruppen und echte Tarife (US-6, US-7), Projektplan | 21.12.2026 | erledigt                            |
| M9  | Usability-Test ausgewertet, README 3.5 (US-8)                           | 27.12.2026 | geplant                             |
| M10 | Erweiterungen und Methoden umgesetzt und in Kap. 4 dokumentiert         | 01.01.2027 | geplant                             |
| M11 | Dokumentation final                                                     | 06.01.2027 | geplant                             |
| M12 | Video aufgenommen                                                       | 08.01.2027 | geplant                             |
| M13 | Abgabe auf Moodle (Frist 10.01.2027, 23:59)                             | 09.01.2027 | geplant                             |

```mermaid
gantt
  title Bergtag-Rechner bis zur Abgabe
  dateFormat YYYY-MM-DD
  axisFormat %d.%m.
  section Erledigt
  Setup GitHub/Netlify         :done, 2026-11-25, 1d
  Prototyp Übung 11            :done, 2026-11-26, 5d
  User Stories US-1 bis US-5   :done, 2026-12-02, 1d
  Usability-Test (Kleinklasse) :milestone, done, 2026-12-16, 0d
  Board, US-6, US-7, Projektplan :done, 2026-12-21, 1d
  section Geplant
  Auswertung Usability-Test    :2026-12-22, 6d
  Erweiterungen & Methoden     :2026-12-27, 6d
  Dokumentation final          :2027-01-02, 5d
  Video                        :2027-01-07, 2d
  Abgabe                       :milestone, 2027-01-09, 0d
```

## 3. Risikoanalyse

Bewertung: Wahrscheinlichkeit (W) und Auswirkung (A) je 1 = tief, 2 = mittel, 3 = hoch. Risikowert = W × A.

| Nr. | Risiko                                                                      | W   | A   | Wert | Massnahme                                                                                                                                                       |
| --- | --------------------------------------------------------------------------- | --- | --- | ---- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| R1  | Zu wenig Zeit über die Feiertage                                            | 3   | 3   | 9    | Fester Plan mit Meilensteinen, 10.01. als Puffer. Streichliste: zuerst die optionale Filter-Funktion, dann den Agent-Skill, nie Evaluation, Methoden oder Doku. |
| R2  | KI-Einsatz ungenau oder widersprüchlich deklariert (Bestehensvoraussetzung) | 2   | 3   | 6    | Nach jeder Session ein Eintrag in `docs/ki-einsatz.md`. Kleine Commits, damit README und Git-Historie zusammenpassen.                                           |
| R3  | Ich kann den Code im Coaching nicht erklären                                | 2   | 3   | 6    | Jede Datei unter `src/` durchgehen und in eigenen Worten notieren, was sie macht.                                                                               |
| R4  | Evaluation unvollständig (zu wenige Testpersonen, keine Belege)             | 2   | 3   | 6    | Protokolle anonymisiert ablegen. Falls nötig zusätzliche Tests mit Kolleginnen und Kollegen aus der Zielgruppe.                                                 |
| R5  | Preise ändern sich oder sind dynamisch                                      | 3   | 2   | 6    | Quellen mit Datum dokumentiert, dynamische Preise nicht erfunden, Teilbetrag und manuelles Eingabefeld (US-7).                                                  |
| R6  | Urheberrecht: Foto im Figma-Mockup ungeklärt (Bestehensvoraussetzung)       | 2   | 3   | 6    | App nutzt eigene SVG-Illustration. Foto im Mockup ersetzen oder Quelle und Lizenz angeben.                                                                      |
| R7  | App oder Datenbank online nicht erreichbar                                  | 1   | 3   | 3    | MongoDB Atlas, automatisches Netlify-Deployment, Tag `v1.0-evaluation` für die getestete Version, verständliche Fehlermeldungen.                                |
| R8  | Lokale Arbeit geht verloren                                                 | 1   | 2   | 2    | Nach jedem funktionierenden Schritt committen und auf GitHub pushen.                                                                                            |

## 4. Was der Plan verändert hat

- **Reihenfolge:** Die Auswertung des Usability-Tests (M9) kommt vor den Erweiterungen, weil sie 10 Punkte bringt, eine Bestehensvoraussetzung ist und mindestens eine Erweiterung aus ihr abgeleitet werden soll.
- **Puffer:** Die Abgabe ist auf den 09.01. geplant, der 10.01. bleibt Reserve.
- **Streichliste:** Bei Zeitmangel ist festgelegt, was zuerst wegfällt (R1). So muss ich das nicht unter Druck entscheiden.
