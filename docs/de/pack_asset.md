# Anlagenpaket
Ein Paket zur Verwaltung der Anlagen des Unternehmens wie PCs, Tische und Maschinen sowie ihrer Ausleihe, Inventur, Anträge und Wartung (das Hinzufügen über die „Funktionsverwaltung“ ist ab 8.0 verfügbar). Es wird hinzugefügt, wenn Sie unter „Administratoreinstellungen“ → „Funktionsverwaltung“ „Anlagen“ auf „Verwenden“ stellen. Wie Sie es hinzufügen, aktualisieren und rückgängig machen, steht unter [Pakete](/de/pack).

> **Mit dem aktuellen Exment 7.3 wählen Sie zum Hinzufügen bitte „Asset-Paket“ im [Bildschirm „Vorlagen“](/de/template).** Das Hinzufügen über die „Funktionsverwaltung“ und die Seite „Anlagenübersicht“ sind ab 8.0 verfügbar. Das Paket von 7.3 kann weniger Spalten enthalten als die Tabelle auf dieser Seite.

## Was hinzugefügt wird
| Tabelle | Inhalt |
| --- | --- |
| Inventar (asset_item) | Inventarnummer, Name, Kategorie, Standort, verantwortliche Abteilung, Benutzer, Kaufdatum, Kaufpreis, Status, Foto, Notiz, Garantieende, nächste Wartung |
| Inventaranträge (asset_request) | Betreff, Art, Inventarobjekt, Betrag, Wunschtermin, Begründung |
| Inventur (asset_stocktake) | Name der Inventur, Datum, Mitarbeiter, Notiz |
| Inventurpositionen (asset_stocktake_detail) | Inventarobjekt, Ergebnis, gefunden in, Notiz |
| Ausleihe (asset_lending) | Inventarobjekt, Entleiher, ausgeliehen am, fällig am, zurückgegeben am, Notiz |

Benachrichtigungen:
- Ausleihen, deren Rückgabedatum überschritten ist, werden am Tag danach gemeldet.
- Anträge für Inventar werden beim Einreichen, Genehmigen und Zurückgeben gemeldet.

## Für wen es passt
- Unternehmen, die ihr Anlagenverzeichnis in Excel führen und jederzeit sehen möchten, wer was nutzt und wo es sich befindet.
- Unternehmen, die vergessene Rückgaben bei Ausleihen (PCs, Projektoren, Firmenwagen usw.) verringern möchten.
- Unternehmen, die die Inventur ein- bis zweimal im Jahr nicht auf Papier, sondern am Bildschirm (QR) durchführen möchten.

## Ablauf
```
Anlage erfassen (auch Foto, Garantieende, nächste Wartung)
  → verleihen (Entleiher, Rückgabedatum) → zurückgeben (Rückgabetag) / bei Überschreitung Meldung am Tag danach
  → wird eine neue Anlage gebraucht: „Inventaranträge“ → Genehmigung
  → Inventur anlegen → in den Positionen je Anlage „vorhanden / fehlt / anderer Standort“ eintragen
```

## Erste Einstellungen
1. Nehmen Sie die Benutzer in die Rollengruppen des Pakets auf („Administratoreinstellungen“ → „Rollengruppe“).
2. Passen Sie die Auswahlwerte für Kategorie, Standort und verantwortliche Abteilung an Ihr Unternehmen an (in den Einstellungen der Spalten der Tabelle).
3. Wenn Sie ein bestehendes Verzeichnis haben, [importieren](/de/data_import_export) Sie es in die Tabelle der Anlagen.

## Übersichtsseite und Geschäftsanwendungen

![Anlagenübersicht](../ja/img/pack/asset_board.png)
- **Anlagenübersicht** (Exment selbst, „Anlagenübersicht“ in der Funktionsverwaltung): Anlagen und ihr Status, verliehene und überfällige Ausleihen, bald ablaufende Garantien und Wartungen sowie Anzahl und Betrag je Kategorie auf einer Seite. Gezählt werden nur die Zeilen, die die Person sehen darf.
- **[Anlagenverwaltung](/de/plugin_assets)** (offizielles Plugin): Seiten für Verleih und Rückgabe, Inventur (QR) und Wartungstermine.
- **[Verwaltung](/de/plugin_ga)** (offizielles Plugin): zeigt die Wartungstermine zusammen mit Verträgen und Prüfungen auf der Startseite.

## Häufige Fragen
| Problem | Was Sie prüfen |
| --- | --- |
| Die Meldung über überfällige Rückgaben kommt nicht | Ob die [Aufgabenplanung](/de/additional_task_schedule) läuft (die Meldungen werden von der täglichen Verarbeitung gesendet) |
| Werden selbst hinzugefügte Spalten bei einer Aktualisierung gelöscht? | Die Aktualisierung des Pakets fügt nur fehlende Tabellen und Spalten hinzu. Vorhandenes wird nicht geändert |

## Verwandte Themen
- [Pakete](/de/pack)
- [Offizielle Plugins und Pakete](/de/plugin_official)
