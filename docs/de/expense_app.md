# Spesenübersicht
Die Spesenabrechnungen des Antragspakets auf einer Seite sehen: den in diesem Monat beantragten Betrag, die Anträge, die auf Genehmigung warten, und die Beträge dieses Monats nach Abteilung und nach Konto.

※Diese Funktion ist ab Exment v8.0.0 verfügbar. Sie ist zuerst aus. Stellen Sie in der „[Funktionsverwaltung](/de/feature)“ die „Spesenübersicht“ auf „Verwenden“.  
※Sie funktioniert auf Sites, auf denen das Antragspaket (Vorlage) installiert ist.

## Öffnen
Drücken Sie auf der Listenseite der Spesenabrechnungen [Spesenübersicht] (die URL ist `/expense_board`).

## Die Seite
![Die Seite Spesenübersicht](../ja/img/expense_app/expense_app1.png)

| Bereich | Inhalt |
|---|---|
| Zahlen | Betrag und Anzahl der Anträge dieses Monats, Anzahl und Betrag der Anträge, die auf Genehmigung warten |
| Spesenabrechnungen, die auf Genehmigung warten | Das älteste Antragsdatum zuerst. Antragsteller, Abteilung, Tage seit dem Antrag und Betrag werden auch gezeigt |
| Beträge nach Abteilung | Die Summen der Spesenabrechnungen dieses Monats je Abteilung |
| Beträge nach Konto | Die Summen der Positionen der Spesenabrechnungen dieses Monats je Konto |

- Der Betrag dieses Monats ist die Summe der Spesenabrechnungen, deren Antragsdatum in diesem Monat liegt.
- Auf Genehmigung warten die Anträge, die im Workflow „beantragt“ sind (die Daten sind gesperrt und noch nicht abgeschlossen). Zurückgewiesene und genehmigte Anträge zählen nicht dazu.

## Berechtigungen
Diese Seite zählt und zeigt **nur die Daten, die die betrachtende Person lesen darf**.

- Antragstellende (Rollengruppe „Antragsteller“) zählen nur ihre eigenen Anträge.
- Genehmigende (Rollengruppe „Genehmiger“) zählen alle Anträge.
- Wer die Spesenabrechnungen nicht lesen darf, sieht weder Beträge noch Titel.
- Wer die Tabelle der Spesenpositionen nicht lesen darf, sieht den Bereich der Beträge nach Konto nicht.

## Sites, die das Antragspaket früher installiert haben
Die Spalte „Abteilung“ der Spesenabrechnungen kam mit dem Antragspaket von v8.0.0 hinzu. Sites, die das Antragspaket früher installiert haben, haben diese Spalte nicht; dort erscheint der Bereich der Beträge nach Abteilung nicht. Um ihn zu nutzen, fügen Sie der Tabelle der Spesenabrechnungen eine Organisationsspalte mit dem Spaltennamen `department` hinzu und setzen Sie sie auch ins Formular.
