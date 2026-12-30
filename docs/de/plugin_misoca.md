# Misoca-Import (ExmentMisoca, offizielles Plugin)
Dieses Plugin übernimmt Kunden, Artikel, Angebote, Rechnungen und Lieferscheine von Misoca in die Tabellen des [Vertriebspakets](/de/feature_sales) von Exment (ein Konnektor der [Datensynchronisierung](/de/sync)). Ab Exment 7.3.1 können Sie auch Kunden, Artikel und Belege von Exment an Misoca senden. Es ist kostenlos.

※Die Veröffentlichung wird vorbereitet (0.1.0). Danach können Sie es wie die anderen offiziellen Plugins unter „Kostenlose offizielle Plugins“ in der „Funktionsverwaltung“ und aus den [Releases auf GitHub](https://github.com/exceedone/exment-plugins/releases) installieren ([Offizielle Plugins und Pakete](/de/plugin_official)).

- Name: Exment Plugin Misoca 取りこみ (Misoca-Import). Der interne Name ist `ExmentMisoca`.
- Quellcode: [exceedone/exment-plugins (misoca)](https://github.com/exceedone/exment-plugins/tree/main/misoca)
- In Entwicklung (0.1.0). Die Prüfung mit einem echten Misoca steht noch aus.

## Was in welche Richtung synchronisiert wird
| Misoca | Richtung | Exment (Vertriebspaket) |
| --- | --- | --- |
| Kunden | ⇄ | Kunden |
| Artikel | ⇄ | Artikel |
| Angebote | ⇄ | Angebote + Angebotspositionen |
| Rechnungen (außer denen im Papierkorb, auch erledigte) | ⇄ | Rechnungen + Rechnungspositionen |
| Lieferscheine | ⇄ | Lieferscheine + Lieferscheinpositionen |
| Quittungen | — | Können nicht übernommen werden (Misoca hat dafür keine API) |

- Die Übernahme (Misoca → Exment) läuft in festen Abständen oder mit [Jetzt synchronisieren]. Gesendet wird (Exment → Misoca) nur, wenn eine Person prüft und auf [Senden] klickt.
- Nummer, Datum, Betreff und Bemerkungen bleiben wie in Misoca. Da die Nummer mitgespeichert wird, vergibt Exment keine eigene Nummer.
- Der Steuersatz ergibt sich aus der Steuerkategorie von Misoca (10 %, ermäßigt 8 %, 8 %, 5 %, nicht steuerbar).
- Die Beträge der Positionen sowie Zwischensumme, Verbrauchsteuer und Summe des Belegs berechnet Exment beim Speichern. Weicht das von der Summe in Misoca ab, wird es im Protokoll vermerkt (die Übernahme wird nicht angehalten).
- Das ursprüngliche PDF bleibt als Anhang des Belegs mit dem Namen „Misoca_番号.pdf“ (番号 ist die Nummer) erhalten.

## Für welche Unternehmen
- Unternehmen, die Angebote und Rechnungen in Misoca erstellen und Kunden und Verkaufschancen in Exment verwalten möchten.

## Voraussetzungen
- Exment 7.3.1 oder neuer (Datensynchronisierung und die Tabellen der Belege im Vertriebspaket). In der Funktionsverwaltung sind „Datensynchronisierung“ und „Vertrieb (CRM / SFA)“ eingeschaltet.

## Einstellungen
1. Registrieren Sie in Misoca (Anwendungen) eine App. Die Callback-URL ist die „Callback-URL“, die auf der Seite der Verbindung in der Datensynchronisierung steht (Beispiel: `https://(Website)/sync/oauth/callback/misoca`, mit der Adresse Ihrer Website).
2. Legen Sie in der „Datensynchronisierung“ eine Verbindung mit dem Ziel „Misoca“ an und tragen Sie Anwendungs-ID und Secret ein.
3. Klicken Sie auf der Seite der Verbindung auf [Verbinden] und erlauben Sie den Zugriff in Misoca. Nur für die Übernahme reicht Lesen (`read`), wenn Sie auch senden, wählen Sie `read write`.
4. Klicken Sie auf der Seite des Plugins (`/plugins/exment_misoca`) auf [Import-Zuordnungen erstellen]. Es entstehen 5 Zuordnungen für Kunden, Artikel, Angebote, Rechnungen und Lieferscheine (automatische Synchronisierung ausgeschaltet).
5. Sehen Sie zuerst mit [Probelauf] die Zahlen und übernehmen Sie dann in der Reihenfolge Kunden → Artikel → Belege.

## Bei Konflikten
- Kunden aus Misoca und Kunden in Exment werden zuerst über die verknüpfte ID von Misoca zugeordnet.
- Wenn es keine Verknüpfung gibt, aber schon einen Kunden mit demselben Namen (oder derselben Registrierungsnummer), wird **nicht automatisch zusammengeführt**. Der Eintrag erscheint auf der Seite des Plugins unter „Zu prüfende Kontakte“. Wählen Sie dort „diesen Kunden verwenden“ (die vorhandenen Werte des Kunden bleiben, nur leere Felder werden gefüllt) oder „Neuer Kunde“.
- Belege, deren Kunde noch nicht feststeht, werden übersprungen und im Protokoll vermerkt. Wenn Sie den Kunden festgelegt haben und erneut synchronisieren, werden sie übernommen.
- Auch bei wiederholten Läufen entstehen keine Doppelungen. Nur was sich in Misoca geändert hat, wird neu geschrieben.

## Abstand, Löschungen, Anhalten und Protokolle
Es gelten die Regeln der Datensynchronisierung ([Datensynchronisierung](/de/sync)). Für Misoca sind höchstens 30 Aufrufe pro Minute eingestellt. Bei zu vielen Aufrufen (429) wird so viele Sekunden gewartet, wie Misoca angibt.

## Schlüssel und Berechtigungen
- Anwendungs-ID, Secret und Token speichert die Datensynchronisierung verschlüsselt. Sie erscheinen weder auf Seiten noch in Protokollen.
- Den Callback können nur angemeldete Systemadministratoren nutzen.

## Häufige Fragen
| Problem | Was Sie prüfen |
| --- | --- |
| Belege werden nicht übernommen | Ob der Kunde unter „Zu prüfende Kontakte“ festgelegt ist |
| Die Summe weicht von Misoca ab | Gespeichert wird mit der Berechnung von Exment (Rundung je Steuersatz). Da es im Protokoll vermerkt ist, vergleichen Sie mit dem ursprünglichen PDF |
| Es gibt keine Quittungen | Misoca hat dafür keine API, deshalb lassen sie sich nicht übernehmen |

## Verwandte Themen
- [Datensynchronisierung](/de/sync)
- [Vertrieb (CRM / SFA)](/de/feature_sales)
- [Belege (Sales)](/de/plugin_sales)
