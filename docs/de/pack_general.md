# Paket Verwaltung
> **Dieses Paket ist noch nicht veröffentlicht.** Mit dem aktuellen Exment 7.3 kann es nicht verwendet werden.

Ein Paket zur Verwaltung der Buchungen von Besprechungsräumen, Firmenwagen und Geräten, der Fristen für Meldungen und Verlängerungen sowie der Prüftermine für Gebäude und Anlagen. Es wird hinzugefügt, wenn Sie unter „Administratoreinstellungen“ → „Funktionsverwaltung“ „Verwaltung“ auf „Verwenden“ stellen. Wie Sie es hinzufügen, aktualisieren und rückgängig machen, steht unter [Pakete](/de/pack).

## Was hinzugefügt wird
| Tabelle | Inhalt |
| --- | --- |
| Räume & Geräte (general_resource) | Name, Art, Ort, Plätze / Anzahl, buchbar, Notiz |
| Buchungen (general_booking) | Raum / Gerät, Zweck, Beginn, Ende, gebucht von, Notiz |
| Meldungen & Verlängerungen (general_filing) | Titel, Art, einreichen bei, Gegenüber, Frist, Status, Verantwortlicher, Dokumente, Notiz |
| Prüftermine (general_inspection) | Betreff, Gegenstand (Einrichtung, Anlage), Zuständiger, Turnus, nächste Prüfung, letzte Prüfung, Dienstleister, Notiz |

Benachrichtigungen:
- 30 Tage vor der Frist einer Meldung oder Verlängerung wird gemeldet.
- 7 Tage vor einer Prüfung wird gemeldet.

## Für wen es passt
- Unternehmen, die die Buchung von Besprechungsräumen und Firmenwagen auf Papier oder am Whiteboard verwalten.
- Unternehmen, die Fristen, die einige Male im Jahr anfallen, wie Meldungen an Behörden, Verlängerungen von Genehmigungen und Prüfungen von Brandschutz- und Elektroanlagen, auch bei einem Wechsel der Zuständigen nicht verpassen möchten.

## Ablauf
```
Verwaltung: Räume und Geräte erfassen → Mitarbeiter: buchen (Beginn, Ende)
Verwaltung: Meldung oder Verlängerung erfassen (Frist, einreichen bei, Dokumente) → Meldung 30 Tage vorher → nach dem Einreichen den Status auf „erledigt“ setzen
Verwaltung: Prüftermin erfassen (Turnus, nächste Prüfung) → Meldung 7 Tage vorher → danach letzte und nächste Prüfung eintragen
```

## Erste Einstellungen
1. Nehmen Sie die Personen der Verwaltung in die Rollengruppe „Verwaltung“ und die Mitarbeiter in „Mitarbeiter“ auf. Die Verwaltung sieht alles, Mitarbeiter sehen nur die Buchungen und das, wofür sie zuständig sind.
2. Erfassen Sie die Räume und Geräte. Bei allem, was nicht gebucht werden soll, entfernen Sie „Buchbar“.
3. Erfassen Sie die Meldungen und Verlängerungen sowie die Prüftermine.

## Übersichtsseite und Geschäftsanwendungen

![Verwaltungsübersicht](../ja/img/pack/general_board.png)
- **Verwaltungsübersicht** (Exment selbst, gleicher Name in der Funktionsverwaltung): die Buchungen von heute und den nächsten Tagen, gerade genutzte Räume und Geräte, bald fällige oder überschrittene Meldungen und Verlängerungen sowie bald fällige oder überschrittene Prüfungen auf einer Seite. Mitarbeiter sehen nur die Buchungen, die Verwaltung sieht auch die Meldungen.
- **[Verwaltung](/de/plugin_ga)** (offizielles Plugin): zeigt die Fristen von Verträgen, Prüfungen und der Wartung von Anlagen auf einer Startseite.

## Häufige Fragen
| Problem | Was Sie prüfen |
| --- | --- |
| Die Meldung über die Frist kommt nicht | Ob die [Aufgabenplanung](/de/additional_task_schedule) läuft. Ob Frist und nächste Prüfung eingetragen sind |
| Mitarbeiter sehen die Meldungen nicht | Mitarbeiter sehen nur das, wofür sie zuständig sind. Wer alles sehen soll, kommt in „Verwaltung“ |

## Verwandte Themen
- [Pakete](/de/pack)
- [Verwaltung (offizielles Plugin)](/de/plugin_ga)
