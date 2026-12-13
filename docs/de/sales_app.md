# Vertriebsausblick
Chancen, Aufträge und Rechnungen des Vertriebspakets auf einer Seite sehen. Sie fasst zusammen, was Vertriebsleute jeden Tag ansehen: laufende Chancen, die Aufträge dieses Monats, unbezahlte Rechnungen und die nächsten Schritte.

※Diese Funktion ist ab Exment v8.0.0 verfügbar. Sie ist zuerst aus. Stellen Sie in der „[Funktionsverwaltung](/de/feature)“ den „Vertriebsausblick“ auf „Verwenden“.  
※Sie funktioniert auf Sites, die in der Funktionsverwaltung „Vertrieb (CRM / SFA)“ (das Vertriebspaket) verwenden.

## Öffnen
Drücken Sie auf der Listenseite der Aufträge oder der Rechnungen [Vertriebsausblick] (die URL ist `/sales_board`). Die Chancen öffnen sich zuerst im Kanban, öffnen Sie sie daher aus der Liste der Aufträge oder Rechnungen.

## Die Seite
![Die Seite Vertriebsausblick](../ja/img/sales_app/sales_app1.png)

| Bereich | Inhalt |
|---|---|
| Zahlen | Laufende Chancen (Anzahl und erwarteter Betrag), Summe der Aufträge dieses Monats, Summe der unbezahlten Rechnungen, überfällige Rechnungen (Anzahl und Betrag) |
| Phasen der Chancen | Anzahl und erwarteter Betrag je Phase (Anfrage, Vorschlag, Angebot) als Balken, und die diesen Monat gewonnenen Chancen |
| Chancen mit nächstem Schritt in 7 Tagen | Das nächste „Datum des nächsten Schritts“ zuerst. Vergangene Daten sind rot |
| Überfällige Rechnungen | Die älteste Zahlungsfrist zuerst. Die Tage überfällig werden auch gezeigt |
| Aufträge | Die Monatssummen der letzten 6 Monate (Balken) |

- Aufträge werden ohne stornierte summiert.
- Unbezahlte Rechnungen sind solche mit dem Status „Ausgestellt“, „Versendet“, „Teilweise bezahlt“ oder „Überfällig“.
- Gezählt werden nur die Daten, die die betrachtende Person lesen darf (nach den Berechtigungen jeder Tabelle). Bereiche von Tabellen, die sie nicht lesen darf, werden nicht gezeigt.
