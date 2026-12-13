# Anlagenübersicht
Die Anlagen und Ausleihen des Anlagenpakets auf einer Seite sehen: Anzahl und Zustand der Anlagen, was ausgeliehen ist und verspätete Rückgaben, bald fällige Garantien und Wartungen sowie Anzahl und Kaufpreise nach Kategorie.

※Diese Funktion ist ab Exment v8.0.0 verfügbar. Sie ist zuerst aus. Stellen Sie in der „[Funktionsverwaltung](/de/feature)“ die „Anlagenübersicht“ auf „Verwenden“.  
※Sie funktioniert auf Sites, auf denen das Anlagenpaket (Vorlage) installiert ist.

## Öffnen
Drücken Sie auf der Listenseite der Anlagen oder der Ausleihen [Anlagenübersicht] (die URL ist `/asset_board`).

## Die Seite
![Die Seite Anlagenübersicht](../ja/img/asset_app/asset_app1.png)

| Bereich | Inhalt |
|---|---|
| Zahlen | Anlagen (ohne entsorgte) und die Summe ihrer Kaufpreise, ausgeliehen, verspätete Rückgaben, Garantien und Wartungen in 60 Tagen |
| Zustände der Anlagen | Anzahl in Gebrauch, im Lager, ausgeliehen und in Reparatur |
| Garantien und Wartung | Anlagen, deren „Garantieende“ oder „Nächste Wartung“ in 60 Tagen liegt, und solche, deren Datum vorbei ist. Die nächsten zuerst; vergangene Daten sind rot |
| Ausleihen nach dem Rückgabedatum | Das älteste Rückgabedatum zuerst. Entleiher, Ausleihdatum und Tage überfällig werden auch gezeigt |
| Anzahl und Kaufpreise nach Kategorie | Anzahl und Kaufpreis jeder Kategorie und ihre Summe |

- „Ausgeliehen“ sind Ausleihen ohne Rückgabedatum.
- Gezählt werden nur die Daten, die die betrachtende Person lesen darf (nach den Berechtigungen jeder Tabelle). Bereiche von Tabellen, die sie nicht lesen darf, werden nicht gezeigt.
- Die Spalten „Garantieende“ und „Nächste Wartung“ der Anlagen kamen mit dem Anlagenpaket von v8.0.0 hinzu. Sites, die das Anlagenpaket früher installiert haben, haben diese Spalten nicht; dort erscheint der Bereich Garantien und Wartung nicht. Um ihn zu nutzen, fügen Sie der Tabelle der Anlagen Datumsspalten mit denselben Spaltennamen (`warranty_end` und `next_maintenance`) hinzu.
