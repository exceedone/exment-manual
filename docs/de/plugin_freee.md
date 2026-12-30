# freee (ExmentFreee, offizielles Plugin)
Dieses Plugin verbindet freee Accounting mit dem [Vertriebspaket](/de/feature_sales) von Exment über die [Datensynchronisierung](/de/sync) (ab Exment 7.3.1). Es tauscht Kunden und Artikel aus, sendet Rechnungen als Umsatzbuchungen und übernimmt den Status der Zahlungseingänge. Es ist kostenlos.

※Die Veröffentlichung wird vorbereitet (0.1.0). Danach können Sie es wie die anderen offiziellen Plugins unter „Kostenlose offizielle Plugins“ in der „Funktionsverwaltung“ und aus den [Releases auf GitHub](https://github.com/exceedone/exment-plugins/releases) installieren ([Offizielle Plugins und Pakete](/de/plugin_official)).

- Der interne Name ist `ExmentFreee`.
- Quellcode: [exceedone/exment-plugins (freee)](https://github.com/exceedone/exment-plugins/tree/main/freee)
- In Entwicklung (0.1.0).

## Was in welche Richtung synchronisiert wird
| freee Accounting | Exment (Vertriebspaket) | Übernahme (freee → Exment) | Senden (Exment → freee) |
| --- | --- | --- | --- |
| Kunden | Kunden | Ja (Kunden, die vielleicht schon existieren, kommen in „Prüfung ausstehend“) | Anlegen, danach aktualisieren |
| Artikel | Artikel | Ja (freee kennt nur den Namen) | Anlegen, danach aktualisieren |
| Buchungen (Einnahmen) | Rechnungen | Status der Zahlungseingänge für Buchungen, die von Exment gesendet wurden (beglichen → bezahlt, teilweise → teilweise bezahlt) | Rechnung als Umsatzbuchung senden. Bis zur Begleichung wird aktualisiert |

- Gesendet wird nur, wenn eine Person testet und auf [Senden] klickt.
- In freee wird nur etwas geändert, wenn Kunden, Artikel und Buchungen angelegt oder aktualisiert werden. Zahlungseingänge werden weder erfasst noch gelöscht.
- Das Konto der Buchung ist „売上高“ (Umsatzerlöse). Die Steuerkategorie ergibt sich aus den Steuerkategorien des Unternehmens (steuerpflichtiger Umsatz 10 %, ermäßigt 8 %).

## Für welche Unternehmen
- Unternehmen, die Angebote und Rechnungen im Vertriebspaket von Exment erstellen und die Buchhaltung in freee führen. Unternehmen, die die doppelte Eingabe von Rechnungen vermeiden möchten.

## Voraussetzungen
- Exment 7.3.1 oder neuer. In der Funktionsverwaltung sind „Datensynchronisierung“ und „Vertrieb (CRM / SFA)“ eingeschaltet.

## Einstellungen
1. Legen Sie im Entwicklerbereich des freee App Store eine App an (Berechtigung: Lesen und Schreiben). Die Callback-URL ist die „Callback-URL“, die auf der Seite der Verbindung in der Datensynchronisierung steht (Beispiel: `https://(Website)/sync/oauth/callback/freee`, mit der Adresse Ihrer Website).
2. Legen Sie in der „Datensynchronisierung“ eine Verbindung mit dem Ziel „freee 会計“ (freee Accounting) an und tragen Sie Client ID und Client Secret ein.
3. Klicken Sie auf [Verbinden] und wählen Sie in freee das Unternehmen. Die ID des Unternehmens wird automatisch eingetragen.
4. Klicken Sie auf der Seite des Plugins auf [Zuordnungen erstellen].

## Bei Konflikten und Löschungen
- Kunden, die vielleicht schon existieren (gleicher Name usw.), werden nicht automatisch zusammengeführt, sondern kommen in „Prüfung ausstehend“. Wenn eine Person wählt und speichert, schreibt die nächste Synchronisierung sie.
- Daten in freee werden nicht gelöscht.

## Abstand, Anhalten und Protokolle
Es gelten die Regeln der Datensynchronisierung ([Datensynchronisierung](/de/sync)).

## Schlüssel und Berechtigungen
- Token werden verschlüsselt in der Verbindung gespeichert. Auch das Refresh-Token, das freee jedes Mal erneuert, wird dabei jedes Mal neu gespeichert.

## Häufige Fragen
| Problem | Was Sie prüfen |
| --- | --- |
| Der Status der Zahlungseingänge ändert sich nicht | Betroffen sind nur Rechnungen (Buchungen), die von Exment gesendet wurden |
| Kunden werden nicht übernommen | Ob sie in „Prüfung ausstehend“ warten |

## Verwandte Themen
- [Datensynchronisierung](/de/sync)
- [Vertrieb (CRM / SFA)](/de/feature_sales)
