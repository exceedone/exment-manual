# Verknüpfte Ansichten

Diese schreibgeschützte Liste zeigt zum Beispiel die Bestellmenge je Kunde und Produkt.

## Zugriff einrichten

Die Funktion ist zunächst ausgeschaltet. Als Systemadministrator aktivieren Sie **Verknüpfte Ansichten** in der [Funktionsverwaltung](/de/feature), wählen alle Benutzer oder bestimmte Rollengruppen und speichern die Einstellung. Bleibt die Gruppenauswahl leer, haben nur Systemadministratoren Zugriff. Öffnen Sie für die Kundentabelle die Seite [Benutzerdefinierte Ansichten](/de/view) und wählen Sie **Verknüpfte Ansichten**.

Sie müssen in jeder Tabelle Daten lesen und Ansichten einrichten dürfen. Systemtabellen, verschlüsselte Felder, Dateien, Bilder und formatierter Text sind ausgeschlossen.

## Bestellmengen berechnen

1. Klicken Sie auf den Kundennamen. Die ID unterscheidet gleichnamige Kunden. Mit × entfernen Sie eine Spalte.
2. Folgen Sie unten auf den Karten den Verweisen zu Bestellungen, Bestellpositionen und Produkten. Klicken Sie auf Produktname und Menge.
3. Wählen Sie zwischen den Karten **Nur passende Zeilen** und für die Menge **Summe**. Bei einer Berechnung werden Zeilen mit gleichen Werten in den übrigen Feldern zusammengefasst.
4. Filtern Sie nach Bestelldatum und mit **Ergebnisse filtern** nach Summen ab 10. Sortieren Sie die erste Liste nach absteigender Summe und klicken Sie auf **Ausführen**.

## Zeilen kombinieren

Über **Tabelle hinzufügen** ergänzen Sie eine Tabelle. Ziehen Sie ein Feld auf ein anderes oder wählen Sie **Weitere Felder vergleichen**. Alle Feldpaare müssen übereinstimmen. Links steht das bisherige Ergebnis, rechts die neue Tabelle.

- **Nur passende Zeilen**
- **Alle Zeilen links behalten**
- **Alle Zeilen rechts behalten**
- **Alle Zeilen beider Seiten**
- **Alle Kombinationen**

Wenn Sie alle Zeilen links behalten, bleiben auch Bestellungen ohne Lieferung sichtbar. **Zeilen mit Wert** für die Lieferungs-ID zählt nur Lieferungen. **Zeilenanzahl** zählt auch Zeilen ohne Lieferung. Mehrere Lieferungen wiederholen den Bestellbetrag. Prüfen Sie ihn vor der Summenbildung. Bei allen Kombinationen ergeben 10 Bestellungen und 20 Lieferungen 200 Zeilen.

## Listen ergänzen und speichern

**Liste hinzufügen** kopiert die aktuelle Liste. Spaltenzahl und Reihenfolge müssen in allen Listen gleich sein. Es gelten die Überschriften der ersten Liste. Wählen Sie **Doppelte Zeilen entfernen** oder **Doppelte Zeilen behalten**. Geben Sie einen Namen ein und klicken Sie auf **Als persönliche Ansicht speichern**. Nur die Einstellungen werden gespeichert. Bei jedem Aufruf werden auch für Berechnungen nur aktuell sichtbare Daten verwendet.
