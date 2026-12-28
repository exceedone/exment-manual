# Vertrieb (CRM / SFA)
Eine Funktion, die auf einmal die Tabellen, Ansichten, das Dashboard, das Menü und mehr hinzufügt, um Kunden, Verkaufschancen, Angebote, Verträge und Aktivitäten zu verwalten. Sie ist eine Zeile der [Funktionsverwaltung](/de/feature).

※Diese Funktion gibt es ab Exment v7.3.0.  
※Am Anfang steht sie auf „Nicht verwenden“. Wenn Sie sie auf „Verwenden“ stellen, wird das unter „Was hinzugefügt wird“ Genannte auf der Website angelegt.

## Auf „Verwenden“ stellen
Auf eine der beiden Arten:

- **In der Funktionsverwaltung**: Melden Sie sich als Systemadministrator an und öffnen Sie „Administratoreinstellungen“ → „[Funktionsverwaltung](/de/feature)“. Stellen Sie „Vertrieb (CRM / SFA)“ unter „Funktionen von Exment“ auf „Verwenden“ und speichern Sie.
- **Im Bildschirm der Ersteinrichtung**: Setzen Sie im [Bildschirm der Ersteinrichtung](/de/first_setting) einer neuen Installation unter „Funktionen“ bei „Von Anfang an verwenden“ das Häkchen bei „Vertrieb (CRM / SFA) verwenden?“. Es wird nach dem Speichern der Ersteinrichtung hinzugefügt. Sie können es auch später in der Funktionsverwaltung einschalten.

Danach erscheint eine Meldung, dass die Tabellen, Ansichten, das Dashboard, das Menü usw. hinzugefügt wurden.  
Fügen Sie dann im Bildschirm der [Rollengruppen](/de/role_group) die Benutzer der Rollengruppe „Vertrieb“ hinzu.

※Wer die Funktion nutzen darf, wird nicht in der Funktionsverwaltung festgelegt, sondern durch die Rollengruppe „Vertrieb“ (die Berechtigungen der Tabellen).  
※Das hinzugefügte Menü können Sie im Bildschirm des Menüs verschieben oder entfernen.

## Was hinzugefügt wird

### Tabellen
| Tabelle | Tabellenname | Wichtige Spalten |
| --- | --- | --- |
| Kunden | `sales_customer` | Kunde, Art (Interessent, Kunde, ehemaliger Kunde), Adresse, Telefon, E-Mail, Website, Verantwortlicher |
| Ansprechpartner | `sales_customer_contact` | Name, Abteilung, Position, Telefon, E-Mail (Zeilen eines Kunden) |
| Verkaufschancen | `sales_deal` | Verkaufschance, Kunde, Phase, erwarteter Betrag, erwartetes Abschlussdatum, Wahrscheinlichkeit, Verantwortlicher |
| Angebote | `sales_quote` | Betreff, Kunde, Verkaufschance, Angebotsdatum, gültig bis, Summe |
| Angebotspositionen | `sales_quote_detail` | Artikel, Menge, Einheit, Einzelpreis, Betrag (Zeilen eines Angebots) |
| Verträge | `sales_contract` | Vertrag, Kunde, Verkaufschance, Vertragsdatum, Beginn, Ende, automatische Verlängerung, Betrag, Vertragsdokument |
| Aktivitäten | `sales_activity` | Art (Besuch, Anruf, E-Mail, nächster Schritt), Betreff, Datum und Uhrzeit, Kunde, Verkaufschance, Verantwortlicher (am Anfang der angemeldete Benutzer), Notizen |

### Ansichten
- **Kanban nach Phase** (Verkaufschancen): eine [Kanban-Ansicht](/de/view_kanban) der Verkaufschancen nach Phase, mit der Summe der erwarteten Beträge je Phase. Wenn Sie eine Karte verschieben, ändert sich ihre Phase.
- Die Ansichten, die das Dashboard nutzt (seine 5 Boxen, siehe unten)

### Vertriebs-Dashboard
Als erster Eintrag des Menüs „Vertrieb & Kunden“ wird das „Vertriebs-Dashboard“ hinzugefügt. Es zeigt:

- Erwartete Aufträge je Monat (Balkendiagramm)
- Offene Verkaufschancen je Verantwortlichem: Anzahl und erwartete Beträge
- Aktivitäten in diesem Monat
- Bald ablaufende Angebote (14 Tage)
- Bald endende Verträge (30 Tage)

### Menü
Das Menü „Vertrieb & Kunden“ mit dem Vertriebs-Dashboard, Kunden, Verkaufschancen, Angeboten, Verträgen und Aktivitäten. Das Vertriebs-Dashboard steht an erster Stelle. Sie können es im Bildschirm des [Menüs](/de/menu) verschieben oder entfernen.  
※Der interne Name des Dashboards ist `exment_sales_dashboard`; es wird getrennt von einem eigenen Dashboard der Website mit dem Namen `sales_dashboard` angelegt.  
※Hat die Website den Menüeintrag „Vertriebs-Dashboard“ auf ein anderes Dashboard gerichtet, zeigt er nach einer erneuten Installation wieder auf das Vertriebs-Dashboard (ein Link, der auf etwas anderes als ein Dashboard geändert wurde, bleibt).

### Benachrichtigung
„Vertrag endet bald (30 Tage vorher)“: 30 Tage vor dem Enddatum eines Vertrags um 9 Uhr erhalten der Benutzer, der den Vertrag angelegt hat, und die Benutzer, die ihn sehen dürfen, eine Benachrichtigung in Exment. Die Tage usw. ändern Sie im Bildschirm der [Benachrichtigungen](/de/notify).

### Rollengruppe „Vertrieb“
Eine Rollengruppe, die alle Daten der 7 Tabellen oben sehen, anlegen und bearbeiten darf. Fügen Sie ihr die Benutzer hinzu.

## Hinweise
- **Wenn es unterwegs fehlschlägt**: Was schon angelegt wurde, bleibt. Es erscheint eine Meldung, und die Zeile steht wieder auf „Nicht verwenden“. Wenn Sie wieder „Verwenden“ wählen und speichern, wird nur das Fehlende angelegt (auch fehlende Teile einer halb angelegten Ansicht oder des Dashboards). Schlägt es im Bildschirm der Ersteinrichtung fehl, wird die Ersteinrichtung trotzdem abgeschlossen; schalten Sie die Funktion später in der Funktionsverwaltung ein.
- **Wenn es bei „Verwenden“ unterwegs angehalten hat** (z. B. durch eine Zeitüberschreitung): Solange eine Tabelle oder das Dashboard fehlt, zeigt die Zeile in der Funktionsverwaltung „Ein Teil davon (eine Tabelle oder das Dashboard) fehlt. Beim Speichern wird das Fehlende hinzugefügt.“ Beim Speichern wird das Fehlende hinzugefügt. Schlägt das fehl, bleibt die Zeile auf „Verwenden“; das nächste Speichern versucht es erneut.
- **Egal wie oft Sie „Verwenden“ wählen**, nichts wird doppelt angelegt. Was die Website geändert hat (Namen der Tabellen und Ansichten, Bezeichnungen, die Tage der Benachrichtigung, die Rollengruppe, das Menü), bleibt.
- **Gelöschtes kommt durch Speichern nicht zurück**: Nach einer vollständigen Installation werden Tabellen, Ansichten, Dashboards und Menüs, die die Website absichtlich gelöscht hat, beim Speichern der Funktionsverwaltung nicht wieder angelegt. Wenn Sie die Zeile auf „Nicht verwenden“ stellen (speichern) und danach wieder auf „Verwenden“ (speichern), wird das Fehlende wieder angelegt, auch das Gelöschte.
- **„Nicht verwenden“ löscht nichts und verbirgt nichts**: Tabellen, Daten, Ansichten, Dashboard, Menü, Benachrichtigung und Rollengruppe bleiben, und das Menü wird weiter angezeigt. Wenn Sie es nicht mehr nutzen, entfernen Sie es aus dem [Menü](/de/menu) oder die Benutzer aus der Rollengruppe.
- **Wenn die Website Tabellen mit denselben Namen hat**: Hat die Website schon eigene Tabellen mit denselben Namen wie die Vertriebstabellen (`sales_customer`, `sales_deal` und die anderen mit `sales_`), wird keine neue Tabelle angelegt; die fehlenden Spalten werden diesen Tabellen hinzugefügt. Ihre Spalten und Daten bleiben.
- **Websites mit der alten Vertriebsvorlage**: Auf einer Website, die die alte [Vorlage](/de/template) „Sales pack“ (営業パック) installiert hat, wird wie oben nur das Fehlende hinzugefügt. Die Spalte der Phase der Verkaufschancen behält ihren alten Namen (auf Japanisch 「状態」; bei einer neuen Installation 「段階」). Ändern Sie ihn bei Bedarf im Bildschirm der [benutzerdefinierten Spalten](/de/column).

## Positionen eines Rechnungsplans eingeben
Die Seite „Rechnungspläne“ zeigt kein Feld für die Positionen. Geben Sie sie so ein:

1. Öffnen Sie im Menü „Vertrieb & Kunden“ > „Rechnungspläne“, und klicken Sie auf „Neu“. Geben Sie „Name des Plans“, „Kunde“ und „Startdatum“ ein, prüfen Sie „Rechnungstag“ und „Alle wie viele Monate“, und speichern Sie.
2. Öffnen Sie in der Liste die Details dieses Plans. Klicken Sie oben rechts auf „Verknüpfte Daten suchen“.
3. Klicken Sie rechts neben „Positionen der Rechnungspläne“ auf das blaue „+“.
4. Wählen Sie ganz oben unter „Rechnungspläne“ den Namen des Plans aus Schritt 1.
5. Geben Sie „Bezeichnung“, „Menge“ und „Einzelpreis“ ein. „Betrag“ wird automatisch ausgefüllt. Prüfen Sie den „Steuersatz“ und klicken Sie auf „Speichern“.
6. Bei mehreren Positionen wiederholen Sie die Schritte 3 bis 5.

**Geben Sie die Positionen gleich nach dem Speichern des Plans ein.** Ohne Positionen wird an dem Tag, an dem die Rechnung erstellt wird, eine Rechnung über 0 als Entwurf erstellt, und sie verbraucht eine Rechnungsnummer (sie wird nicht automatisch gesendet). Die Rechnung wird so viele Tage vor dem Rechnungsdatum erstellt, wie unter „Wie viele Tage vorher erstellen“ steht (bei 0 am Rechnungsdatum). Prüfen Sie die Positionen vor diesem Tag.

Personen in der Rollengruppe „Vertrieb“ können alle diese Schritte ausführen. Wenn Sie die Berechtigungen selbst vergeben, sind die Berechtigung zum Bearbeiten von „Rechnungspläne“ und „Positionen der Rechnungspläne“ und zum Anzeigen von „Kunden“ nötig. Wer keine Berechtigung für die Positionen hat, sieht „Verknüpfte Daten suchen“ nicht. Darf die Person, die den Plan angelegt hat, keine Rechnungen erstellen, wird keine Rechnung erstellt, und diese Person erhält eine Benachrichtigung.

Die eingegebenen Positionen sehen Sie auf der Seite „Verknüpfte Daten suchen“ aus Schritt 2. Das Feld in Schritt 4 ist beim Öffnen leer: Ein eindeutiger „Name des Plans“ hilft, den richtigen zu wählen.

## Auf dem Server sperren
Mit `sales` in `EXMENT_FEATURES_LOCKED` der `.env` des Servers bleibt diese Funktion auf „Nicht verwenden“ und erscheint auch nicht im Bildschirm der Ersteinrichtung. Siehe [In der Einstellung des Servers festlegen](/de/feature?id=In-der-Einstellung-des-Servers-festlegen).

## Summen und Nummern: worauf zu achten ist
Dies betrifft die Versionen bis v7.3.22. Bis die korrigierte Version erscheint, gehen Sie bitte wie folgt vor.

- **Angebote, Aufträge, Lieferscheine und Rechnungen, bei denen nur die Summe von Hand eingegeben wurde und die keine Positionen (oder nur Positionen mit leeren oder 0 betragenden Beträgen) haben (seit v7.3.0):** Beim nächsten Speichern wird die Summe 0 (auch wenn nur die Bemerkung geändert wurde). Geben Sie zuerst eine Position ein: eine beliebige Bezeichnung (zum Beispiel „Pauschale“), Menge 1, die frühere Zwischensumme (ohne Steuer) als Einzelpreis und den früheren Steuersatz. Prüfen Sie dann die Summe (sie kann um 1 Yen abweichen). Die Summe als Einzelpreis mit dem Steuersatz „0 % (steuerfrei)“ geben Sie nur ein, wenn keine Steuer anfällt (sonst ist die Steuer auf dem gedruckten Dokument 0 und die Rechnung falsch).
- **Dokumente mit Positionen, bei denen die Summe von Hand geändert wurde (seit v7.3.0):** Beim nächsten Speichern wird die Summe wieder auf den aus den Positionen berechneten Betrag gesetzt. Auf dem gedruckten Dokument und in der E-Mail steht schon vorher der berechnete Betrag. Geben Sie einen Rabatt oder Ähnliches als Position ein.
- **Websites, die von 7.2 oder älter kommen und die Angebote der Vertriebsvorlage verwenden:** Weicht die von Hand eingegebene Summe von der Summe der Positionen ab, ersetzt das nächste Speichern sie durch den aus den Positionen berechneten Betrag (mit Steuer, wenn es einen Steuersatz gibt; ein leerer Steuersatz zählt als 0 %). Das Update allein ändert nichts. Notieren Sie Beträge, die Sie behalten möchten, bevor Sie speichern.
- **Die frühere Summe ansehen:** Öffnen Sie das Dokument und klicken Sie unten im „Änderungsverlauf“ auf ein früheres Datum. Manchmal ist sie dort zu sehen. Korrigieren Sie die Positionen so, dass sie diesen Betrag ergeben. Verwenden Sie nicht „Diese Revision wiederherstellen“ (auch alle späteren Änderungen werden dabei rückgängig gemacht).
- **Aus dem Papierkorb wiederhergestellte Angebote, Aufträge, Lieferscheine und Rechnungen:** Haben die Positionen Beträge, wird die Summe 0. Öffnen Sie das Dokument und speichern Sie es einmal: Die Summe wird dann neu aus den Positionen berechnet (eine von Hand geänderte Summe kommt nicht zurück). Gibt es keine Positionen, ist die Summe noch da, wird aber beim nächsten Speichern 0: Geben Sie vor dem Speichern eine Position ein. Sind die Beträge aller Positionen leer oder 0, wird die Summe 0 und kommt auch durch Speichern nicht zurück.
- **Dokumente mit automatischer Nummer, wie Angebote und Rechnungen:** Speichern mehrere Personen gleichzeitig, kann ein Dokument ohne Nummer bleiben (meist am Monatsanfang). Sehen Sie in der Liste nach, ob es Dokumente ohne Nummer gibt (bei Rechnungen: „Filter“ öffnen, bei „Rechnungsnr.“ das Kästchen „Leer“ ankreuzen und auf „Suche“ klicken). Öffnen Sie ein solches Dokument und speichern Sie es: Es erhält die nächste Nummer des Monats seines Datums (die Reihenfolge der Nummern weicht dann von der Reihenfolge der Erstellung ab).
- **Websites, auf denen die Spalte für den Einzelpreis in den Positionen Dezimalzahlen zulässt:** Der Einzelpreis wird auf ganze Yen gerundet, bevor er mit der Menge multipliziert wird. Der Betrag kann deshalb falsch sein (zum Beispiel werden aus 10,5 Yen × 100 1.100 Yen). Prüfen Sie bitte die Beträge der Positionen (auch in Rechnungen aus „Rechnungsplänen“). Auf Websites, deren Einzelpreise nur ganze Zahlen sind (Anfangseinstellung), geschieht das nicht. Wir planen, das in einer späteren Version zu korrigieren.

## Rechnungen mit „Brutto“ prüfen
Von v7.3.0 bis v7.3.21 wurde, wenn „Steuer“ einer Rechnung auf „Brutto“ stand, die Steuer in den Beträgen auf dem gedruckten Dokument und in der E-Mail ein zweites Mal hinzugerechnet (die Summe auf dem Bildschirm stimmt). **Das ist in v7.3.22 korrigiert. Nach dem Update können Sie „Brutto“ unverändert verwenden.** Prüfen Sie bei bereits versandten Rechnungen mit „Brutto“ die Beträge wie unten beschrieben (auch bei denen, die „Rechnungspläne“ monatlich angelegt haben). Steht in einem Dokumentlayout von Hand „netto“ (`exclusive`), gilt diese Einstellung auch nach dem Update.

Beispiele: 11.000 auf dem Bildschirm und 12.100 auf dem Papier (10 %), 10.800 und 11.664 (8 %), 16.000 und 17.100 (Positionen mit 10 % und 0 %).

### Rechnungen mit „Netto“ erstellen
Dies gilt für Versionen bis v7.3.21, solange Sie noch nicht aktualisieren können. Ab v7.3.22 ist es nicht nötig.

- Stellen Sie „Steuer“ auf „Netto“ und **korrigieren Sie auch die Einzelpreise auf die Preise ohne Steuer** (Beispiel: Einzelpreis 11.000 → 10.000). Stellen Sie nur auf „Netto“ um, wird auch die Summe auf dem Bildschirm zu groß.
- Die Einzelpreise von Positionen mit „0 % (steuerfrei)“ bleiben unverändert.
- Bei manchen Beträgen weicht „Netto“ um 1 Yen ab, und dieselbe Summe ist nicht möglich (zum Beispiel 1.000 Yen inklusive 10 % Steuer). Warten Sie dann, bis die korrigierte Version installiert ist, oder erstellen Sie die Rechnung auf andere Weise.

### Rechnungen mit „Brutto“ finden
Mit dem „Filter“ der Liste geht das nicht. (Auch der Steuerbetrag heißt „Steuer“. Suchen Sie die Spalte mit den Werten „Brutto“ und „Netto“.)

- **Bei wenigen Rechnungen:** Zeigen Sie die Spalte in einer Ansicht an (Sie brauchen das Recht, Ansichten anzulegen).
    1. Öffnen Sie in der Liste der Rechnungen oben rechts das Menü der Ansicht → „Einstellungen öffnen“ → „Aktuelle Ansicht duplizieren“.
    2. Geben Sie bei „Anzeigename der Ansicht“ einen Namen ein. Klicken Sie bei „Anzeigespalten auswählen“ auf „Neu“, wählen Sie „Steuer“ und klicken Sie auf „Speichern“.
    3. Die Liste zeigt dann bei jeder Rechnung „Brutto“ oder „Netto“.
- **Bei vielen Rechnungen:** „Import/Export“ → „Export (alle System-/benutzerdefinierten Spalten)“ → „Alle“. Suchen Sie in der Datei in der Spalte `value.price_mode` (in der zweiten Zeile „Steuer“) den Wert `inclusive`. Bei CSV öffnen Sie die Datei `sales_invoice.csv` in der Zip-Datei.

### Prüfen, ob der Betrag falsch war
- Öffnen Sie eine Rechnung mit „Brutto“ und vergleichen Sie „Summe (inkl. Steuer)“ auf dem Bildschirm mit der Summe im versandten PDF (bei den Anhängen der Rechnung). Weichen sie voneinander ab, war der versandte Betrag falsch.
- Vergleichen Sie nicht mit einer neuen Vorschau oder einem neuen Ausdruck, sondern mit dem versandten PDF.
- Auch bei einer Rechnung, die nach der Ausstellung geändert wurde, weichen die Beträge ab. Sehen Sie im „Änderungsverlauf“ die Summe bei der Ausstellung nach.
- Bei Rechnungen, die nur Positionen mit „0 % (steuerfrei)“ haben, und bei Rechnungen, deren Dokumentlayout auf Brutto eingestellt ist, stimmen die Beträge (Bildschirm und PDF sind gleich).

War der versandte Betrag falsch, teilen Sie dem Empfänger bitte den richtigen Betrag mit. Wenn Sie die Rechnung korrigieren, ändert sich das versandte PDF nicht. Korrigieren Sie die Rechnung wie oben beschrieben, stellen Sie sie mit „Belege“ → „Ausstellen und als Anhang speichern“ erneut aus und senden Sie das neue PDF. Früher erstellte Links zum Abrufen des Dokuments zeigen weiter den alten Betrag, auch wenn Sie die Rechnung korrigieren oder erneut ausstellen. Stoppen Sie sie auf der Seite „Per E-Mail senden“ mit „Link stoppen“ und senden Sie einen neuen Link. Ab v7.3.22 lassen Sie die Rechnung auf „Brutto“ und stellen sie neu aus, ohne sie auf „Netto“ umzustellen.

## Verwandte Themen
- [Funktionsverwaltung](/de/feature)
- [Rollengruppen und Berechtigungen](/de/role_group)
- [Kanban-Ansicht](/de/view_kanban)
- [Dashboard](/de/dashboard)
- [Menü](/de/menu)
- [Benachrichtigungen](/de/notify)
