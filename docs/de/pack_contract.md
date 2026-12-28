# Vertragspaket
> **Dieses Paket ist noch nicht veröffentlicht.** Mit dem aktuellen Exment 7.3 kann es nicht verwendet werden.

Ein Paket zur Verwaltung der Verträge des Unternehmens (Verträge mit Geschäftspartnern, Leasing, Wartung, Softwarelizenzen usw.) sowie ihrer Änderungen und Zusatzvereinbarungen. Es wird hinzugefügt, wenn Sie unter „Administratoreinstellungen“ → „Funktionsverwaltung“ „Verträge“ auf „Verwenden“ stellen. Wie Sie es hinzufügen, aktualisieren und rückgängig machen, steht unter [Pakete](/de/pack).

## Was hinzugefügt wird
| Tabelle | Inhalt |
| --- | --- |
| Verträge (legal_contract) | Vertragsnummer, Titel, Vertragspartner, Art, Beginn, Ende, automatische Verlängerung, Kündigungsfrist (Tage vor dem Ende), Betrag, Verantwortlicher, Abteilung, Status, Vertragsdokument, Notiz |
| Vertragsänderungen (legal_contract_revision) | Art, Datum, Inhalt, Dokument |

Ansichten: Liste, bald endende Verträge (90 Tage), Kanban nach Status.

Benachrichtigungen:
- 90 Tage und 30 Tage vor dem Ende eines Vertrags wird gemeldet, dass er bald endet.
- Die Genehmigung eines Vertrags (Antrag, Prüfung, Entscheidung, Rückgabe) wird gemeldet.

## Für wen es passt
- Unternehmen, deren Verträge auf Papier, in gemeinsamen Ordnern und in E-Mails verstreut sind, sodass niemand weiß, welcher wann endet.
- Unternehmen, die bei automatisch verlängerten Verträgen die Kündigungsfrist nicht verpassen möchten.

## Ablauf
```
Vertrag erfassen (Ende, automatische Verlängerung, Kündigungsfrist, PDF des Vertrags)
  → Genehmigung (Antrag → Prüfung → Entscheidung)
  → Meldung 90 Tage und 30 Tage vor dem Ende → entscheiden: fortsetzen / beenden
  → Änderungen und Zusatzvereinbarungen unter „Vertragsänderungen“ ergänzen
```

## Erste Einstellungen
1. Nehmen Sie die Benutzer in die Rollengruppen des Pakets auf.
2. Passen Sie die Auswahlwerte für Art und Status des Vertrags an Ihr Unternehmen an.
3. Wenn Sie eine bestehende Liste der Verträge haben, [importieren](/de/data_import_export) Sie sie in die Tabelle der Verträge. Die PDFs der Verträge hängen Sie später an die einzelnen Verträge an.

## Übersichtsseite und Geschäftsanwendungen

![Vertragsfristen und Summen](../ja/img/pack/contract_board.png)
- **Vertragsfristen und Summen** (Exment selbst, gleicher Name in der Funktionsverwaltung): aktuell gültige Verträge, bald endende Verträge, Verträge mit bald fälliger Kündigungsfrist und ihre Beträge auf einer Seite. Gezählt werden nur die Zeilen, die die Person sehen darf.
- **[Verwaltung](/de/plugin_ga)** (offizielles Plugin): zeigt die Vertragsfristen zusammen mit Prüfungen und der Wartung von Anlagen auf der Startseite.

## Häufige Fragen
| Problem | Was Sie prüfen |
| --- | --- |
| Die Meldung über die Frist kommt nicht | Ob die [Aufgabenplanung](/de/additional_task_schedule) läuft. Ob das Ende eingetragen ist |
| Sorge, die Kündigung eines automatisch verlängerten Vertrags zu vergessen | Wenn Sie „Kündigungsfrist (Tage vor dem Ende)“ eintragen, erscheint der Vertrag auf der Übersichtsseite unter den bald fälligen Fristen |

## Verwandte Themen
- [Pakete](/de/pack)
- [Offizielle Plugins und Pakete](/de/plugin_official)
