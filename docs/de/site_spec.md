# Entwurfsdokument
Den Aufbau der aktuellen Site als Entwurfsdokument in Excel, PDF oder Markdown exportieren. Nutzen Sie es für Übergaben, Prüfungen, die Lieferung an Kunden und die Kontrolle vor einem Umbau.

※Diese Funktion ist ab Exment v8.0.0 verfügbar. Sie ist zuerst aus. Stellen Sie in der „[Funktionsverwaltung](/de/feature)“ das „Entwurfsdokument“ auf „Verwenden“.  
※Nur Systemadministratoren können sie nutzen.

## Öffnen
Drücken Sie in der Funktionsverwaltung in der Zeile „Entwurfsdokument“ [Entwurfsdokument exportieren] (die URL ist `/site_spec`).

## Was Sie wählen können
| Element | Inhalt |
|---|---|
| Umfang | Die ganze Site oder nur gewählte Tabellen |
| Teile | Wählen Sie aus Tabellen und Spalten, Relationen, Formularen, Ansichten, Workflows, Benachrichtigungen, Berechtigungen, Menüs, Plugins, Funktionsverwaltung und Systemeinstellungen |
| Format | Excel (ein Deckblatt und ein Blatt je Teil), PDF (zum Drucken; dieselben Tabellen wie Excel, ohne Diagramme) oder Markdown (Tabellen und Diagramme) |

## Inhalt
| Teil | Was er enthält |
|---|---|
| Deckblatt | Name der Site, Version von Exment, Datum und Uhrzeit des Exports, wer exportiert hat, Anzahl der Tabellen |
| Tabellen und Spalten | Spaltenname, Anzeigename, Typ, Pflicht, eindeutig, Suchindex, mehrfach, verschlüsselt, Auswahlwerte und Referenzziele, Formeln, Beschreibung |
| Relationen | 1:n und n:m sowie Spalten, die auf eine andere Tabelle verweisen (in Markdown als Diagramm) |
| Formulare | Blöcke und Reihenfolge der Elemente |
| Ansichten | Art, angezeigte Spalten, Filter, Sortierung |
| Workflows | Die Übergänge von Status zu Status (in Markdown als Diagramm) |
| Benachrichtigungen | Wann, welche Tabelle, ob aktiv, Weg und Empfänger |
| Berechtigungen | Mitgliederzahl jeder Rollengruppe, systemweite Berechtigungen, Berechtigungen je Tabelle |
| Menüs, Plugins, Funktionsverwaltung, Systemeinstellungen | Reihenfolge des Menüs, Version jedes Plugins und ob aktiv, ob jede Funktion verwendet wird, Werte der Einstellungen |

Systemtabellen wie Benutzer und Organisationen sind nicht enthalten. Die Diagramme in Markdown sind in Mermaid geschrieben und lassen sich auf GitHub und in vielen Editoren als Diagramme ansehen. Hat ein Teil im PDF mehr als 2.000 Zeilen, werden nur die ersten 2.000 Zeilen exportiert (Excel enthält alle).

## Geheimnisse werden nicht exportiert
- Geheime Einstellungen wie Passwörter, Schlüssel und Token werden nicht gelesen; es wird nur „(set)“ gezeigt. Sind sie leer, wird nichts gezeigt.
- Bei einer Webhook-URL wird nur der Host gezeigt.
- Der Export (wer, was, in welchem Format) wird im [Betriebsprotokoll](/log_management) festgehalten.
