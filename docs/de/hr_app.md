# Personalübersicht
Die Mitarbeiterliste und die Ein- und Austrittsverfahren des Personalpakets auf einer Seite sehen: Mitarbeiterzahl, geplante Ein- und Austritte, Personen mit bald fälligem Vertrag oder bald ablaufender Qualifikation sowie die Mitarbeiterzahl nach Abteilung und nach Beschäftigungsart.

※Diese Funktion ist ab Exment v8.0.0 verfügbar. Sie ist zuerst aus. Stellen Sie in der „[Funktionsverwaltung](/de/feature)“ die „Personalübersicht“ auf „Verwenden“.  
※Sie funktioniert auf Sites, auf denen das Personalpaket (Vorlage) installiert ist.

## Öffnen
Drücken Sie auf der Listenseite der Mitarbeiterliste oder der Ein- und Austrittsverfahren [Personalübersicht] (die URL ist `/hr_board`).

## Die Seite
![Die Seite Personalübersicht](../ja/img/hr_app/hr_app1.png)

| Bereich | Inhalt |
|---|---|
| Zahlen | Beschäftigte (mit beurlaubten), Ein- und Austritte in 30 Tagen, Verträge und Qualifikationen in 60 Tagen fällig |
| Ein- und Austritte | Von den nicht abgeschlossenen Verfahren: die in 30 Tagen geplanten und die vergangenen (rot) |
| Verträge und Qualifikationen | Personen, deren „Vertragsende“ oder „Qualifikation läuft ab“ in 60 Tagen liegt, und die vergangenen. Bei einer Qualifikation wird auch ihr Name gezeigt |
| Mitarbeiter nach Abteilung / Mitarbeiter nach Beschäftigungsart | Die Zahl der Beschäftigten und Beurlaubten |

- Ausgeschiedene werden nicht gezählt.

## Personenbezogene Daten und Berechtigungen
Diese Seite zählt und zeigt **nur die Daten, die die betrachtende Person lesen darf**.

- Wer die Tabelle der Mitarbeiterliste nicht lesen darf, sieht weder Mitarbeiterzahl noch Namen.
- Wer auf der Tabelle nur „Anzeigen“ hat (nicht „Alle Daten anzeigen“), zählt nur die mit ihm geteilten Daten.
- Wer die Tabelle der Ein- und Austrittsverfahren nicht lesen darf, sieht den Bereich der Ein- und Austritte nicht.

Die Berechtigungen legen Sie unter „[Rollengruppen](/de/role_group)“ fest. Im Personalpaket darf die Rollengruppe „Personal & Verwaltung“ die Mitarbeiterliste und die Verfahren lesen.

## Sites, die das Personalpaket früher installiert haben
Die Spalten „Vertragsende“, „Qualifikation“ und „Qualifikation läuft ab“ der Mitarbeiterliste kamen mit dem Personalpaket von v8.0.0 hinzu. Sites, die das Personalpaket früher installiert haben, haben diese Spalten nicht; dort erscheint der Bereich der Verträge und Qualifikationen nicht. Um ihn zu nutzen, fügen Sie der Tabelle der Mitarbeiterliste Spalten mit denselben Spaltennamen (`contract_end`, `qualification` und `qualification_expiry`) hinzu (die Fristen als Datum, die Qualifikation als einzeiliger Text).
