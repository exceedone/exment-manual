# Paket Verwaltung und Verwaltungsübersicht
Das Paket Verwaltung ist ein Satz von Tabellen zur Verwaltung der Buchung von Räumen und Geräten sowie von Fristen wie der Verlängerung von Genehmigungen und Versicherungen und Meldungen an Behörden. Auf der Seite „Verwaltungsübersicht“ sehen Sie die Buchungen von heute und bald fällige Meldungen auf einer Seite.

※Diese Funktion ist ab Exment v8.0.0 verfügbar. Beide sind zuerst aus. Stellen Sie in der „[Funktionsverwaltung](/de/feature)“ „Verwaltung“ (das Paket) und „Verwaltungsübersicht“ (die Seite) auf „Verwenden“.

## Paket Verwaltung
Wenn Sie in der Funktionsverwaltung „Verwaltung“ auf „Verwenden“ stellen, kommt Folgendes hinzu. Wenn Sie es wieder abschalten, werden Tabellen und Daten nicht gelöscht.

| Element | Inhalt |
|---|---|
| Räume & Geräte | Buchbare Besprechungsräume, Firmenwagen und Geräte. Art, Ort, Kapazität und ob sie buchbar sind |
| Buchungen | Raum oder Gerät, Zweck, Beginn und Ende (Datum und Uhrzeit), wer gebucht hat |
| Meldungen & Verlängerungen | Verlängerung von Genehmigungen, Verlängerung von Versicherungen, Meldungen an Behörden, Prüfungen, Verlängerung von Verträgen usw. Einreichen bei, Frist, Status, Verantwortlich, Unterlagen |
| Prüfplan | Prüfungen von Gebäuden, Anlagen, Fahrzeugen usw. Gegenstand, Verantwortlich, Turnus (monatlich, alle 3 Monate, halbjährlich, jährlich, einmalig), nächster Prüftermin, letzter Prüftermin, Anbieter. Wird mit der verantwortlichen Person geteilt |
| Menü | „Verwaltung“ |
| Benachrichtigungen | 30 Tage vor der Frist einer Meldung oder Verlängerung an die verantwortliche und die erstellende Person. 7 Tage vor dem Prüftermin an die verantwortliche Person |
| Rollengruppen | „Verwaltung“: sieht, erstellt und ändert alles. „Mitarbeiter“: sieht Räume und Geräte und alle Buchungen, erstellt Buchungen und ändert die eigenen. Sieht nur die Prüfungen, für die er verantwortlich ist. Sieht keine Meldungen und Verlängerungen |

## Verwaltungsübersicht
Drücken Sie auf der Listenseite der Buchungen, der Meldungen und Verlängerungen oder der Räume [Verwaltungsübersicht] (die URL ist `/general_board`).

![Die Seite Verwaltungsübersicht](../ja/img/general_app/general_app1.png)

| Bereich | Inhalt |
|---|---|
| Zahlen | Buchungen heute, jetzt belegt (mit der Zahl der buchbaren Räume und Geräte), Meldungen und Verlängerungen in 30 Tagen fällig, überfällige Meldungen und Verlängerungen |
| Meldungen und Verlängerungen | Von denen, die nicht eingereicht oder erledigt sind: die in 60 Tagen fälligen und die überfälligen (rot) |
| Prüfungen | Die, deren nächster Prüftermin in 60 Tagen liegt, und die überfälligen (rot). Gegenstand, Turnus, Verantwortlich und Anbieter werden auch gezeigt |
| Buchungen | Die Buchungen von heute bis 7 Tage voraus in zeitlicher Reihenfolge. Jetzt belegte werden markiert |

- Gezeigt werden nur die Daten, die die betrachtende Person lesen darf. Personen in „Mitarbeiter“ sehen die Buchungen und die Prüfungen, für die sie verantwortlich sind; der Bereich der Meldungen und Verlängerungen wird nicht gezeigt.
