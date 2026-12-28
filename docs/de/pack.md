# Pakete
Ein Paket ist eine Funktion von Exment selbst, die die Tabellen, Spalten, Formulare, Ansichten, Dashboards, Menüs, Benachrichtigungen und Rollengruppen für eine Geschäftsaufgabe auf einmal hinzufügt (das Vertriebspaket ab Exment 7.3, die anderen Pakete ab 8.0). Es wird hinzugefügt, wenn Sie es unter „Administratoreinstellungen“ → „[Funktionsverwaltung](/de/feature)“ auf „Verwenden“ stellen.  
Diese Seite richtet sich an Systemadministratoren, die Pakete hinzufügen, aktualisieren und rückgängig machen. Die Geschäftsanwendungen (offizielle Plugins), die auf den Paketen laufen, finden Sie unter [Offizielle Plugins und Pakete](/de/plugin_official).

> **Mit dem aktuellen Exment 7.3 können Sie über die „Funktionsverwaltung“ nur das Vertriebspaket hinzufügen.** Die Pakete für Anlagen, Personal und Anträge fügen Sie bitte über den [Bildschirm „Vorlagen“](/de/template) hinzu (wählen Sie „Asset-Paket“, „Personal-Paket“ oder „Antrags-Paket“). Das Hinzufügen über die „Funktionsverwaltung“, [Paket aktualisieren], das Rückgängigmachen der letzten Aktualisierung und die Auswertungsseiten wie „Anlagenübersicht“ sind ab 8.0 verfügbar.

## Liste der Pakete
| Name in der Funktionsverwaltung | Was hinzugefügt wird | Geschäftsanwendung darauf |
| --- | --- | --- |
| [Vertrieb (CRM / SFA)](/de/feature_sales) | Kunden, Ansprechpartner, Verkaufschancen, Angebote, Aufträge, Lieferungen, Rechnungen, Zahlungseingänge, Aktivitäten, Vertriebs-Dashboard | [Vertrieb (ExmentCRM)](/de/plugin_crm), [Dokumente (ExmentSales)](/de/plugin_sales) |
| [Anlagen](/de/pack_asset) | Anlagen, Ausleihen, Inventur, Anträge, Wartung | [Anlagenverwaltung](/de/plugin_assets), [Verwaltung](/de/plugin_ga) |
| [Personal](/de/pack_hr) | Mitarbeiterliste, Ein- und Austrittsverfahren, Aufgaben | [Personal](/de/plugin_hr) |
| [Anträge und Genehmigungen](/de/pack_request) | Genehmigungsanträge (Ringi), Spesenabrechnungen, Dienstreisen, Zahlungen, Urlaub | [Anträge und Genehmigungen](/de/plugin_requests) |

Neben den Paketen hat Exment Seiten, die die Tabellen der Pakete zusammenfassen und zeigen („Vertriebsausblick“, „Anlagenübersicht“, „Personalübersicht“, „Spesenübersicht“, „Verwaltungsübersicht“, „Vertragsfristen und Summen“). Auch diese stellen Sie in der Funktionsverwaltung auf „Verwenden“.

## Ablauf
```
Systemadministrator: Paket in der Funktionsverwaltung auf „Verwenden“ stellen und speichern
  → nur das Fehlende wird hinzugefügt (Tabellen, Ansichten, Dashboard, Menü, Benachrichtigungen, Rollengruppen)
  → die Benutzer in die Rollengruppe des Pakets aufnehmen (Beispiel: „Vertrieb“)
  → bei Bedarf die Geschäftsanwendung darauf (offizielles Plugin) hinzufügen
Nach einer Aktualisierung von Exment: Wenn in der Funktionsverwaltung „Paket aktualisieren“ erscheint, prüfen, was hinzukommt, und klicken
  → wenn es nicht passt: „Letzte Aktualisierung rückgängig“
```

## Hinzufügen
1. Öffnen Sie „Administratoreinstellungen“ → „Funktionsverwaltung“.
2. Stellen Sie die Zeile des gewünschten Pakets auf „Verwenden“ und speichern Sie.
3. Wenn „… wurden hinzugefügt. Fügen Sie die Benutzer ihrer Rollengruppe hinzu.“ erscheint, nehmen Sie unter „Administratoreinstellungen“ → „Rollengruppe“ die Benutzer in die Rollengruppe des Pakets auf.

- Egal wie oft Sie es hinzufügen: Es wird nur das Fehlende hinzugefügt. Gibt es schon Tabellen, Spalten, Formulare, Ansichten, Dashboards, Menüs oder Rollengruppen mit demselben Namen, bleiben sie unverändert (auch Ihre Änderungen auf der Website bleiben).
- Bestehenden Rollengruppen werden nur die Berechtigungen für die gerade angelegten Tabellen hinzugefügt. Andere Berechtigungen ändern sich nicht.
- Daten (Beispieldaten) werden nicht hinzugefügt.
- Bei einer neuen Einrichtung können Sie auch im Bildschirm der [Ersteinrichtung](/de/quickstart) unter „Von Anfang an verwenden“ die Funktionen wählen.

## Nicht mehr verwenden
Wenn Sie ein Paket in der Funktionsverwaltung auf „Nicht verwenden“ stellen, wird nichts gelöscht. Die Tabellen und Daten bleiben. Um es aus dem Menü zu nehmen, verwenden Sie „Administratoreinstellungen“ → „Menü“; um es nicht anzuzeigen, legen Sie es über die Berechtigungen der Rollengruppen fest.

## Aktualisieren
Wenn Sie Exment aktualisieren, kann ein Paket neue Tabellen oder Spalten bekommen haben.

1. In der Zeile des Pakets in der Funktionsverwaltung erscheint „Dem Paket fehlen Tabellen oder Spalten“ und was hinzukommt (die Tabelle „○○“, die Spalten ○○ von „○○“). Auch die Version des Pakets (die auf dieser Website installierte Version) wird angezeigt.
2. Prüfen Sie, was hinzukommt, und klicken Sie auf [Paket aktualisieren].
3. Nur die fehlenden Tabellen und Spalten werden hinzugefügt. Vorhandene Tabellen, Spalten, Formulare und Ansichten ändern sich nicht. Hinzugefügte Spalten kommen ans Ende des Formulars ihrer Tabelle.

## Rückgängig machen

![Zeile eines Pakets in der Funktionsverwaltung](../ja/img/pack/pack_feature.png)
Wenn nach einer Aktualisierung Probleme auftreten, klicken Sie in der Zeile des Pakets auf [Letzte Aktualisierung rückgängig].

- Von dem, was die letzte Aktualisierung hinzugefügt hat, werden die Spalten und Tabellen ohne Daten gelöscht. Was Daten enthält, bleibt, und sein Name wird mit „Behalten, da sie Daten enthalten“ angezeigt.
- Was rückgängig gemacht wurde, wird bei der nächsten Aktualisierung von Exment nicht von selbst neu angelegt. Wenn Sie es wieder brauchen, klicken Sie auf [Paket aktualisieren].
- Auch die Version des Pakets geht um eine zurück.

## Häufige Fragen
| Problem | Was Sie prüfen |
| --- | --- |
| „… konnte nicht hinzugefügt werden“ erscheint | Stellen Sie es erneut auf „Verwenden“ und speichern Sie. Wenn es bleibt, sehen Sie im Protokoll nach („Administratoreinstellungen“ → „Protokollverwaltung“) |
| „Ein Teil davon (eine Tabelle oder das Dashboard) fehlt“ erscheint | Beim Speichern wird das Fehlende (Tabelle oder Dashboard) hinzugefügt |
| Die Tabellen des Pakets erscheinen nicht im Menü | Ob die Benutzer in der Rollengruppe des Pakets sind |
| Sorge, dass selbst geänderte Spalten oder Ansichten zurückgesetzt werden | Hinzufügen und Aktualisieren fügen nur das Fehlende hinzu. Vorhandenes wird nicht geändert |
| Das Paket nicht mehr nutzen | Stellen Sie es auf „Nicht verwenden“. Die Daten bleiben. Wenn Sie auch die Daten löschen wollen, löschen Sie die Tabellen (das lässt sich nicht rückgängig machen) |

## Verwandte Themen
- [Funktionsverwaltung](/de/feature)
- [Offizielle Plugins und Pakete](/de/plugin_official)
- [Vorlage](/de/template)
