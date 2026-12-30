# Dokumente (ExmentSales, offizielles Plugin)
„Dokumente“ ist eine Seite, auf der Sie Angebote, Auftragsbestätigungen, Lieferscheine, Rechnungen und Quittungen erstellen. Sie geben links ein und sehen rechts sofort die A4-Seite. Die Daten werden in den Tabellen des Vertriebspakets von Exment gespeichert, daher können Sie die normalen Listen, die API, die Suche, die Berechtigungen und Workflows wie gewohnt nutzen. Das Plugin ist kostenlos.  
Diese Seite richtet sich an Systemadministratoren, die die Seite der Dokumente installieren und einrichten, und an alle, die täglich Dokumente erstellen.

※Die Veröffentlichung wird vorbereitet (0.1.0). Danach können Sie es wie die anderen offiziellen Plugins unter „Kostenlose offizielle Plugins“ in der „Funktionsverwaltung“ und aus den [Releases auf GitHub](https://github.com/exceedone/exment-plugins/releases) installieren ([Offizielle Plugins und Pakete](/de/plugin_official)).

- Quellcode und Beschreibung: [exceedone/exment-plugins (sales)](https://github.com/exceedone/exment-plugins/tree/main/sales)
- Name: Exment Plugin Sales (Dokumente). Der interne Name ist `ExmentSales`, die URL `/plugins/exment_sales`.
- Das Plugin ist in Entwicklung. Derzeit gibt es die Seite zum Erstellen und Ändern und eine Liste der letzten Dokumente.

## Was es kann
| Funktion | Was es kann |
| --- | --- |
| Links eingeben, rechts A4 | Bei jeder Eingabe erscheint rechts die A4-Seite, gezeichnet mit dem Dokumentlayout von Exment (es wird nicht gespeichert). Auf dem Smartphone wechseln Sie mit den Tabs „Eingabe“ und „Vorschau“ |
| Positionen | Wenn Sie Artikelname, Menge, Einheit, Einzelpreis und Steuersatz eingeben, wird der Betrag (Menge × Einzelpreis, Beträge unter 1 Yen abgeschnitten) sofort berechnet. Mit „Aus den Artikeln“ werden Artikelnummer, Artikelname, Einheit, Einzelpreis und Steuersatz eingetragen |
| Zwischensumme, Steuer, Gesamt | Je Steuersatz wird nur einmal abgerundet. Es sind dieselben Zahlen, die Exment beim Speichern schreibt, daher ändern sie sich vor und nach dem Speichern nicht |
| Einfach / Mehr | Am Anfang steht „Einfach“. Mit „Mehr“ erscheinen Artikel, Artikelnummer, Art der Zeile, Notiz der Position, Verkaufschance, Status usw. |
| Nummer und Zahlungsfrist | Die Nummer vergibt Exment beim Speichern (zum Beispiel INV-202612-0001). Wenn Sie eine Rechnung ohne Zahlungsfrist speichern, wird sie aus dem Abrechnungstag und den Zahlungsbedingungen des Kunden eingetragen (sonst Ende des Folgemonats) |
| Prüfung der eigenen Angaben | Fehlen Angaben zu Ihrem Unternehmen, die das Dokument braucht (bei Rechnungen zum Beispiel die Registrierungsnummer und das Bankkonto), erscheint ▲ |
| Auch eine Rechnung erstellen | Aus einem Angebot, einer Auftragsbestätigung oder einem Lieferschein wird eine Rechnung mit demselben Kunden, Betreff, Notiz und denselben Positionen erstellt und geöffnet |
| PDF | Nach dem Speichern öffnen Sie oben mit „PDF“ das PDF des Dokuments |

## Für wen es passt
- Unternehmen, die Angebote und Rechnungen in Excel oder Word erstellen und Fehler bei Nummern und der Berechnung der Steuer vermeiden möchten.
- Unternehmen, die Rechnungen nach dem japanischen Rechnungssystem (Invoice-System: Registrierungsnummer, Steuer je Steuersatz) zusammen mit den Daten der Kunden und Verkaufschancen aufbewahren möchten.

## Ablauf
```
Angebot erstellen (Kunde und Positionen eingeben, rechts auf der A4-Seite prüfen) → speichern (die Nummer wird vergeben)
  → nach dem Auftrag Auftragsbestätigung und Lieferschein
  → mit „Speichern und Rechnung erstellen“ die Rechnung (Zahlungsfrist aus den Bedingungen des Kunden)
  → PDF prüfen → auf der Datenseite mit der Schaltfläche „Belege“ ausstellen und als Anhang aufbewahren
```

## Voraussetzungen
- Exment 7.3.1 oder neuer (die Dokumenttabellen des Vertriebspakets und [Dokumentlayouts](/document_layout))

## Installation und erste Einstellungen
1. Aktualisieren Sie Exment auf 7.3.1 oder neuer.
2. Stellen Sie unter „Administratoreinstellungen“ → „Funktionsverwaltung“ „Vertrieb (CRM / SFA)“ und „Dokumentlayouts“ auf „Verwenden“.
3. Klicken Sie auf der Seite „Dokumentlayouts“ auf [Belege des Vertriebspakets erstellen], prüfen Sie den Inhalt und klicken Sie dann auf [Aktivieren] (nötig für die A4-Seite rechts).
4. Geben Sie unter „Aussteller der Belege“ Name, Adresse, Registrierungsnummer, Bankkonto und Stempelabdruck des Unternehmens ein.
5. Installieren Sie dieses Plugin ([Offizielle Plugins und Pakete](/de/plugin_official)) und öffnen Sie `/plugins/exment_sales`.

Wer es nutzen kann, richtet sich nach den Berechtigungen von Exment. Dokumente erstellen können Personen mit der Berechtigung, in der Tabelle anzulegen; ändern können Personen, die die Daten ändern dürfen. Wählbar sind nur Kunden und Artikel, die die Person sehen darf.

## Bedienung
### Ein Angebot erstellen

![Bearbeiten eines Angebots (links Eingabe, rechts A4)](../ja/img/plugin_sales/sales_editor.png)
1. Wählen Sie auf der Seite der Dokumente die Art „Angebot“ und legen Sie es neu an.
2. Geben Sie links Kunde, Betreff und Positionen ein. Positionen geben Sie mit „Aus den Artikeln“ schneller ein.
3. Prüfen Sie rechts auf der A4-Seite Aussehen und Beträge.
4. Speichern Sie. Die Nummer wird vergeben.

### Eine Rechnung erstellen

![Rechnung (Hinweis zur Zahlungsfrist)](../ja/img/plugin_sales/sales_invoice.png)
1. Klicken Sie auf der Seite eines Angebots, einer Auftragsbestätigung oder eines Lieferscheins auf [Speichern und Rechnung erstellen].
2. Prüfen Sie auf der geöffneten Seite der Rechnung die Zahlungsfrist (wenn Sie leer speichern, wird sie aus den Bedingungen des Kunden eingetragen. Auf der Seite steht zum Beispiel „Nach den Bedingungen dieses Kunden: 2027-01-31.“).
3. Speichern Sie und prüfen Sie oben mit „PDF“.
4. Zum Ausstellen und Aufbewahren als Anhang verwenden Sie auf der Datenseite die Schaltfläche „Belege“.

## Aktualisierung und Rückgängigmachen
- Neue Versionen aktualisieren Sie über den Hinweis in der Funktionsverwaltung ([Offizielle Plugins und Pakete](/de/plugin_official)).
- Wenn Sie auf eine Version von Exment aktualisieren, die dem Vertriebspaket Tabellen oder Spalten hinzufügt, fügen Sie sie in der Funktionsverwaltung mit [Paket aktualisieren] hinzu ([Pakete](/de/pack)).

## Häufige Fragen
| Problem | Was Sie prüfen |
| --- | --- |
| Die A4-Seite rechts erscheint nicht | Ob Sie unter „Dokumentlayouts“ die Belege des Vertriebspakets erstellt und aktiviert haben |
| ▲ erscheint | Ob Sie unter „Aussteller der Belege“ die Angaben Ihres Unternehmens eingetragen haben, die das Dokument braucht (Registrierungsnummer, Bankkonto usw.) |
| Nach dem Speichern hat sich der Betrag geändert | Damit er sich nicht ändert, rechnen Seite und Speichern gleich. Wenn er sich ändert, prüfen Sie die Einstellung der Steuerberechnung (inklusive oder exklusive Steuer) |
| Kunden oder Artikel lassen sich nicht wählen | Ob die Person die Berechtigung hat, die Tabellen der Kunden und Artikel zu sehen |

## Verwandte Themen
- [Vertrieb (CRM / SFA)](/de/feature_sales)
- [Vertrieb (ExmentCRM)](/de/plugin_crm)
- [Dokumentlayouts](/document_layout)
- [Pakete](/de/pack)
