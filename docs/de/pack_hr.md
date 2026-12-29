# Personalpaket
Ein Paket zur Verwaltung der Mitarbeiterliste, der Ein- und Austrittsverfahren und der Aufgaben dieser Verfahren (das Hinzufügen über die „Funktionsverwaltung“ ist ab 8.0 verfügbar). Es wird hinzugefügt, wenn Sie unter „Administratoreinstellungen“ → „Funktionsverwaltung“ „Personal“ auf „Verwenden“ stellen. Wie Sie es hinzufügen, aktualisieren und rückgängig machen, steht unter [Pakete](/de/pack).

> **Mit dem aktuellen Exment 7.3 wählen Sie zum Hinzufügen bitte „Personal-Paket“ im [Bildschirm „Vorlagen“](/de/template).** Das Hinzufügen über die „Funktionsverwaltung“ und die Seite „Personalübersicht“ sind ab 8.0 verfügbar. Das Paket von 7.3 kann weniger Spalten enthalten als die Tabelle auf dieser Seite.

## Was hinzugefügt wird
| Tabelle | Inhalt |
| --- | --- |
| Mitarbeiter (hr_employee) | Personalnummer, Benutzer, Abteilung, Position, Beschäftigungsart, Eintritt am, Durchwahl, Arbeitsort, Status, Notiz, Vertragsende, Qualifikation, Ablauf der Qualifikation |
| Ein- und Austritte (hr_procedure) | Betreff, Art, betroffene Person, Mitarbeiter, Datum, Status, Verantwortlicher, Notiz |
| Aufgaben (hr_procedure_task) | Aufgabe, Zuständiger, fällig am, erledigt (untergeordnet zum Verfahren) |

Rollengruppen: „Personal & Verwaltung“, „Mitarbeiter“.  
Benachrichtigungen: 7 Tage vor dem Datum eines Verfahrens wird gemeldet.

> **Berechtigung für die Mitarbeiterliste**: Die Mitarbeiterliste enthält personenbezogene Daten. Bis Exment 7.3.3 gab das Personalpaket der Rollengruppe „Mitarbeiter“ die Berechtigung „Alle Daten anzeigen“ für die Mitarbeiterliste. Dadurch konnten Mitarbeiter auf der Datenseite alle Felder anderer Personen sehen. Auf Websites, auf denen das Paket schon installiert ist, entfernen Sie unter „Administratoreinstellungen“ → „Rollengruppe“ → „Mitarbeiter“ die Berechtigung „Alle Daten anzeigen“ für die Mitarbeiterliste. Für die Mitarbeiter nutzen Sie das Verzeichnis der [Personal-App](/de/plugin_hr) (nur Name, Abteilung, Position, Durchwahl und Arbeitsort).

## Für wen es passt
- Unternehmen, die die Mitarbeiterliste in Excel führen und Abteilung, Position und Durchwahl immer aktuell halten möchten.
- Unternehmen, die die Verfahren bei jedem Ein- und Austritt (PC vorbereiten, Konten, Versicherungen, Rückgaben usw.) lückenlos abarbeiten möchten: wer, bis wann, was.
- Unternehmen, die das Vertragsende von befristet Beschäftigten oder den Ablauf von Qualifikationen nicht verpassen möchten.

## Ablauf
```
Personal: in der Mitarbeiterliste erfassen (Eintritt am, Abteilung, Beschäftigungsart, Vertragsende und Ablauf der Qualifikation)
Steht ein Eintritt oder Austritt fest: Verfahren anlegen (Art, Datum, Verantwortlicher) → Aufgaben hinzufügen (Aufgabe, Zuständiger, fällig am)
  → Meldung 7 Tage vorher → Zuständige setzen ihre Aufgaben auf erledigt → Verfahren auf erledigt setzen
Mitarbeiter: im Verzeichnis der Personal-App nach Name, Abteilung und Durchwahl suchen
```

## Erste Einstellungen
1. Nehmen Sie die Personen der Personalabteilung in die Rollengruppe „Personal & Verwaltung“ und die Mitarbeiter in „Mitarbeiter“ auf.
2. Prüfen Sie den Hinweis „Berechtigung für die Mitarbeiterliste“ oben.
3. Passen Sie die Auswahlwerte für Beschäftigungsart, Status und Art des Verfahrens an Ihr Unternehmen an.
4. Wenn Sie eine bestehende Liste haben, [importieren](/de/data_import_export) Sie sie in die Mitarbeiterliste.

## Übersichtsseite und Geschäftsanwendungen
- **Personalübersicht** (Exment selbst, „Personalübersicht“ in der Funktionsverwaltung): die Anzahl der Personen nach Status, Beschäftigungsart und Abteilung, die kommenden Ein- und Austritte sowie bald endende Verträge und Qualifikationen auf einer Seite. Welche Zeilen gezählt und gezeigt werden, hängt von den Berechtigungen der betrachtenden Person ab.
- **[Personal](/de/plugin_hr)** (offizielles Plugin): Verzeichnis, Seite eines Mitarbeiters, eigene Aufgaben, Zahlen und Verfahren der Personalabteilung. Wer was sieht, legen die Regeln der App fest.

## Häufige Fragen
| Problem | Was Sie prüfen |
| --- | --- |
| Mitarbeiter sehen die persönlichen Felder anderer Personen | Ob die Berechtigung „Alle Daten anzeigen“ für die Mitarbeiterliste aus der Rollengruppe „Mitarbeiter“ entfernt wurde |
| Die Meldung über ein Verfahren kommt nicht | Ob die [Aufgabenplanung](/de/additional_task_schedule) läuft. Ob das Datum eingetragen ist |

## Verwandte Themen
- [Pakete](/de/pack)
- [Personal (offizielles Plugin)](/de/plugin_hr)
