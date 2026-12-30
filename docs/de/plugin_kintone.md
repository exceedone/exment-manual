# kintone-Anbindung (ExmentKintone, offizielles Plugin)
Dieses Plugin übernimmt die Datensätze einer kintone-App zu festen Zeiten in eine Tabelle von Exment (ein Konnektor der [Datensynchronisierung](/de/sync)). Sie können es auch für den Umstieg von kintone auf Exment verwenden. Es ist kostenlos.

※Die Veröffentlichung wird vorbereitet (0.1.0). Danach können Sie es wie die anderen offiziellen Plugins unter „Kostenlose offizielle Plugins“ in der „Funktionsverwaltung“ und aus den [Releases auf GitHub](https://github.com/exceedone/exment-plugins/releases) installieren ([Offizielle Plugins und Pakete](/de/plugin_official)).

- Name: Exment Plugin kintone 連携 (kintone-Anbindung). Der interne Name ist `ExmentKintone`.
- Quellcode: [exceedone/exment-plugins (kintone)](https://github.com/exceedone/exment-plugins/tree/main/kintone)
- In Entwicklung (0.1.0).

## Was es kann
- Übernimmt die Datensätze einer App in eine Tabelle von Exment. Übernommen wird nur, was sich seit dem letzten Mal geändert hat (nach Änderungszeit und Datensatznummer).
- Anhänge werden zu Anhängen der Daten. Benutzer werden über den Anmeldenamen (E-Mail-Adresse) zugeordnet.
- Auf der Seite des Plugins können Sie aus der Definition einer App eine Tabelle in Exment (Spalten je Feld, Auswahlwerte, Pflichtfelder) und eine Zuordnung mit allen Feldern anlegen.

Was noch nicht geht: Tabellen innerhalb eines Datensatzes (Untertabellen), verknüpfte Datensätze, Prozessverwaltung, Übernahme von Listen und Berechtigungen, Senden von Exment an kintone.

## Für welche Unternehmen
- Unternehmen, die die Daten aus kintone zusammen mit anderen Daten in Exment auswerten oder anzeigen möchten.
- Unternehmen, die von kintone auf Exment umsteigen und ihre Daten übertragen möchten.

## Was in welche Richtung synchronisiert wird
| kintone | Richtung | Exment |
| --- | --- | --- |
| Datensätze der App | → | Zeilen der gewählten Tabelle |
| Anhänge | → | Anhänge der Zeile |
| Benutzer (Anmeldename) | → | Benutzerspalte (Zuordnung über die E-Mail-Adresse; ohne Treffer leer) |

Von Exment nach kintone wird nichts geschrieben.

## Voraussetzungen
- Exment 7.3.0 oder neuer. In der Funktionsverwaltung ist die „Datensynchronisierung“ eingeschaltet.
- Der Server muss die Subdomain von kintone über https erreichen.

## Einstellungen
1. Installieren Sie das Plugin und schalten Sie unter „Administratoreinstellungen“ → „Funktionsverwaltung“ die „Datensynchronisierung“ ein.
2. Legen Sie unter „Datensynchronisierung“ → „kintone“ eine Verbindung an. Geben Sie Subdomain, ID der App und entweder API-Token (je App, durch Kommas getrennt) oder Anmeldename und Passwort eines Benutzers ein und klicken Sie auf [Verbindungstest].
3. Legen Sie auf der Seite dieses Plugins (`/plugins/exment_kintone`) aus einer App eine Tabelle an, oder fügen Sie in der „Datensynchronisierung“ einer vorhandenen Tabelle eine Zuordnung hinzu. Bei Zuordnungen, die das Plugin anlegt, ist die automatische Synchronisierung ausgeschaltet.
4. [Probelauf] → [Jetzt synchronisieren] → schalten Sie die automatische Synchronisierung der Zuordnung ein.

## Abstand, Konflikte, Löschungen und Anhalten
Es gelten die Regeln der Datensynchronisierung ([Datensynchronisierung](/de/sync)).
- Der Abstand ist „Alle ○ Minuten“ der Zuordnung. Für einen sofortigen Lauf klicken Sie auf [Jetzt synchronisieren].
- Datensätze, die in kintone gelöscht wurden, werden je nach Einstellung der Zuordnung nur markiert, oder die Daten in Exment werden ebenfalls gelöscht (in den Papierkorb).
- Zum Anhalten schalten Sie die automatische Synchronisierung der Zuordnung aus. Ergebnisse und Fehler sehen Sie auf der Seite der Datensynchronisierung.

## Schlüssel und Berechtigungen
- Das API-Token braucht für die App die Berechtigung „Datensätze anzeigen“.
- Die Werte der Schlüssel speichert Exment verschlüsselt. Sie erscheinen weder auf Seiten noch in Protokollen.

## Häufige Fragen
| Problem | Was Sie prüfen |
| --- | --- |
| Keine Verbindung | Subdomain, ID der App, API-Token. Ob der Server kintone über https erreicht |
| Die Benutzerspalte bleibt leer | Ob es in Exment einen Benutzer mit demselben Anmeldenamen (E-Mail-Adresse) wie in kintone gibt |
| Untertabellen werden nicht übernommen | Das geht noch nicht |

## Verwandte Themen
- [Datensynchronisierung](/de/sync)
- [Liste der offiziellen Plugins und Pakete](/de/plugin_official)
