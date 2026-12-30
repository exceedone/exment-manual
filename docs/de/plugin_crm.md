# Vertrieb (ExmentCRM, offizielles Plugin)
„Vertrieb“ ist eine Vertriebsanwendung, die auf dem Vertriebspaket von Exment läuft. Auf der Startseite, der Pipeline und der Seite einer Verkaufschance arbeiten Sie, während Sie den Fortschritt der Verkaufschancen und die Zahlen im Blick haben. Die Daten bleiben normale Tabellen von Exment, daher können Sie Felder, Ansichten, Berechtigungen und die API wie gewohnt nutzen. Das Plugin ist kostenlos.  
Diese Seite richtet sich an Systemadministratoren, die die Vertriebsanwendung installieren und einrichten, und an die Vertriebsmitarbeiter, die sie täglich nutzen.

※Die Veröffentlichung wird vorbereitet (0.1.0). Danach können Sie es wie die anderen offiziellen Plugins unter „Kostenlose offizielle Plugins“ in der „Funktionsverwaltung“ und aus den [Releases auf GitHub](https://github.com/exceedone/exment-plugins/releases) installieren ([Offizielle Plugins und Pakete](/de/plugin_official)).

- Quellcode und Beschreibung: [exceedone/exment-plugins (crm)](https://github.com/exceedone/exment-plugins/tree/main/crm)
- Name: Exment Plugin CRM（営業）. Der interne Name ist `ExmentCRM`, die URL `/plugins/exment_crm`.
- Das Plugin ist in Entwicklung. Derzeit gibt es die Startseite, die Pipeline und die Seite einer Verkaufschance. Die Seiten für die Besuche und Nachfassaktionen des Tages sowie für Soll und Ist kommen mit den nächsten Versionen.

## Was es kann
| Seite | Was es kann |
| --- | --- |
| Startseite | Zeigt als Kacheln mit Zahlen: gewonnene Aufträge, Prognose (auch den mit der Wahrscheinlichkeit gewichteten Betrag), Soll und Ist, laufende Verkaufschancen, Aktivitäten von heute, überfällige Nachfassaktionen, Angebote, deren Gültigkeit innerhalb von 14 Tagen endet, und Verträge, die innerhalb von 60 Tagen enden. Sie wechseln zwischen „Ich / Team / Alle“ und „dieser Monat / dieses Quartal / dieses Jahr“. Dazu ein Diagramm der gewonnenen Aufträge und der Prognose je Monat und „今日やること“ (Heute zu tun) |
| Pipeline | Ordnet die Karten der Verkaufschancen in Spalten je Phase an (Lead, Vorschlag, Angebot, Gewonnen, Verloren). Wenn Sie eine Karte in eine andere Spalte ziehen, ändert sich die Phase |
| Seite einer Verkaufschance | Das Wichtigste der Verkaufschance und eine Zeitleiste mit Aktivitäten, Kommentaren, Phasenänderungen, Angeboten und Verträgen, die neuesten zuerst. Aktivitäten hinzufügen, Angebote und Verträge anlegen |
| Kasten im Dashboard | Sie können im Dashboard von Exment einen Kasten mit Ihren Zahlen dieses Monats platzieren |

## Für wen es passt
- Unternehmen, in denen Vertriebsmitarbeiter und Manager den Fortschritt der Verkaufschancen und die Zahlen dieses Monats und Quartals auf derselben Seite sehen möchten.
- Unternehmen, die Kunden, Verkaufschancen, Angebote und Verträge aus Excel und der Visitenkartenverwaltung an einem Ort zusammenführen möchten.
- Unternehmen, die den Vertrieb mit ihrem eigenen Exment betreiben möchten, ohne die Kosten eines spezialisierten Dienstes wie Salesforce.

## Ablauf
```
Anfrage → Verkaufschance anlegen (Phase: Lead)
  → Vorschlag und Angebot (das Angebot wird auf der Seite der Verkaufschance angelegt) → Phase auf „Angebot“
  → Gewonnen (Gewinndatum und Betrag prüfen) / Verloren (Verlustgrund wählen)
  → Vertrag anlegen → Aktivitäten und Nachfassaktionen ergänzen
Manager: auf der Startseite Soll und Ist, Prognose und überfällige Nachfassaktionen ansehen
```

## Voraussetzungen
- Exment 7.3.0 oder neuer (PHP 8.2 oder neuer)
- [Vertriebspaket](/de/feature_sales) („Vertrieb (CRM / SFA)“ in der Funktionsverwaltung)

## Installation
1. Stellen Sie unter „Administratoreinstellungen“ → „Funktionsverwaltung“ „Vertrieb (CRM / SFA)“ auf „Verwenden“ (die Tabellen des Vertriebspakets werden angelegt).
2. Stellen Sie auf derselben Seite „営業のアプリ“ (Vertriebs-App) auf „Verwenden“ (am Anfang steht sie auf „Nicht verwenden“).
3. Öffnen Sie im linken Menü „Vertrieb & Kunden“ → „営業のアプリ“. Ein Systemadministrator klickt auf [セットアップ] (Einrichtung).

Bei Exment SaaS ist das Vorgehen dasselbe. Einzelheiten zur Installation von Plugins stehen unter [Offizielle Plugins und Pakete](/de/plugin_official).

### Was die Einrichtung tut
- Sie legt die Tabelle „営業の目標“ (Vertriebsziele; `crm_target`: Monat, Verantwortlicher, Organisation, Zielbetrag) an.
- Sie fügt den Tabellen des Vertriebspakets die folgenden Spalten hinzu, **nur wenn sie fehlen**. Gibt es schon eine Spalte mit demselben Namen, wird sie nicht geändert. Das Ergebnis ist dasselbe, egal wie oft Sie klicken.

| Tabelle | Spalte | Typ |
| --- | --- | --- |
| Verkaufschancen (sales_deal) | Gewonnen am (`won_date`), Nächste Aktion am (`next_action_date`) | Datum |
| Verkaufschancen (sales_deal) | Verlustgrund (`lost_reason`), Quelle (`source`) | Auswahl |
| Kunden (sales_customer) | Quelle (`source`) | Auswahl |
| Aktivitäten (sales_activity) | Status (Geplant / Erledigt) (`status`), Ansprechpartner (`contact`) | Auswahl, Tabellenauswahl |
| Angebotspositionen (sales_quote_detail) | Steuersatz (10 / 8 / 0) (`tax_rate`) | Auswahl |

- Hinzugefügte Spalten kommen ans Ende des Formulars ihrer Tabelle.
- Die Rollengruppe „Vertrieb“ erhält die Berechtigung, diese Anwendung und die Tabelle der Ziele (nur ansehen) zu nutzen.
- Die Kopiereinstellungen „案件 → 見積“ (Verkaufschance → Angebot) und „案件 → 契約“ (Verkaufschance → Vertrag) werden einmalig angelegt (damit die Seite zum Anlegen mit Verkaufschance, Kunde und Betreff ausgefüllt geöffnet wird).

## Erste Einstellungen
1. Nehmen Sie die Benutzer in die Rollengruppe „Vertrieb“ auf. Wer die Anwendung nutzen kann, hängt von den Berechtigungen für die Vertriebstabellen ab.
2. Wenn Sie Ziele eintragen, geben Sie in der Tabelle „営業の目標“ die Zielbeträge je Monat ein. Nur mit einem Verantwortlichen ist es ein persönliches Ziel, nur mit einer Organisation ein Ziel der Organisation, und wenn beides leer ist, ein Ziel des Unternehmens.
3. Wenn Sie über Phasenänderungen benachrichtigt werden möchten, fügen Sie der Tabelle der Verkaufschancen eine Benachrichtigung bei Kommentaren hinzu (am Anfang gibt es keine Benachrichtigung).

## Bedienung
### Die Zahlen auf der Startseite ansehen

![Startseite der Vertriebsanwendung](../ja/img/plugin_crm/crm_home.png)
1. Wenn Sie „営業のアプリ“ öffnen, erscheint die Startseite.
2. Wählen Sie oben „Ich / Team / Alle“ und „dieser Monat / dieses Quartal / dieses Jahr“. Das Team sind die Personen in derselben Organisation wie Sie.
3. Lesen Sie die Zahlen auf den Kacheln. Gezählt werden nur die Zeilen, die die Person sehen darf (nach den Berechtigungen von Exment).

Regeln für die Zahlen:
- **Gewonnen (Ist)**: die Summe der Beträge der Verkaufschancen in der Phase „Gewonnen“, deren Gewinndatum im Zeitraum liegt. Verkaufschancen ohne Gewinndatum werden nicht gezählt.
- **Prognose**: die noch nicht abgeschlossenen Verkaufschancen, deren erwartetes Abschlussdatum im Zeitraum liegt. Die Gewichtung der Wahrscheinlichkeit ist A 80 %, B 50 %, C 20 %.
- **Ziel**: wird nicht doppelt gezählt. Bei „Ich“ das eigene Ziel, beim Team das Ziel der Organisation (sonst die Summe der Ziele der Mitglieder), bei „Alle“ das Ziel des Unternehmens (sonst die Summe der Ziele der Organisationen, und wenn es auch die nicht gibt, die Summe der Ziele der Verantwortlichen).
- Angebote und Verträge werden bei „Ich“ und „Team“ nach dem Verantwortlichen der verknüpften Verkaufschance gezählt (ohne Verkaufschance nach dem Verantwortlichen des Kunden). Angebote und Verträge, die mit keinem von beiden verknüpft sind, werden nur bei „Alle“ gezählt.

### Die Phase in der Pipeline ändern

![Pipeline](../ja/img/plugin_crm/crm_pipeline.png)
1. Öffnen Sie „Pipeline“. Alle noch nicht abgeschlossenen Verkaufschancen erscheinen. Die Spalten „Gewonnen“ und „Verloren“ zeigen nur die des gewählten Zeitraums.
2. Sie können nach „Ich / Team / Alle“, Zeitraum und Wahrscheinlichkeit filtern.
3. Wenn Sie eine Karte in eine andere Spalte ziehen, ändert sich die Phase. Auf dem Smartphone oder mit der Tastatur verwenden Sie „段階を変える“ (Phase ändern) auf der Karte.
   - Beim Wechsel auf „Gewonnen“ erscheint ein kleines Fenster, in dem Sie Gewinndatum (am Anfang heute) und Betrag prüfen.
   - Beim Wechsel auf „Verloren“ erscheint ein Fenster, in dem Sie den Verlustgrund wählen.

- Ändern können nur Personen mit der Berechtigung, die Verkaufschance zu ändern. Verkaufschancen, die ein Workflow festhält, lassen sich nicht verschieben.
- Egal, wo gespeichert wird (auch auf den Seiten von Exment, beim Import und über die API): Bei einer Phasenänderung wird an der Verkaufschance ein Kommentar „段階：提案 → 受注“ (Phase: Vorschlag → Gewonnen) hinterlassen. Wird eine Verkaufschance ohne Gewinndatum gewonnen, wird als Gewinndatum heute eingetragen.

### Auf der Seite der Verkaufschance Aktivitäten und Angebote hinzufügen

![Seite einer Verkaufschance](../ja/img/plugin_crm/crm_deal.png)
1. Klicken Sie in der Pipeline oder auf der Startseite auf eine Verkaufschance.
2. Oben erscheint das Wichtigste (Phase, Betrag, Wahrscheinlichkeit, erwartetes Abschlussdatum oder Gewinndatum, nächste Aktion, Kunde, Verantwortlicher). Auch hier können Sie die Phase ändern.
3. Geben Sie mit „活動を足す“ (Aktivität hinzufügen) Art, Datum und Uhrzeit, Status, Betreff und Notiz ein. Wenn Sie keinen Status wählen, wird er „Geplant“, wenn der Zeitpunkt in der Zukunft liegt, und „Erledigt“, wenn er vorbei ist. Kunde und Verantwortlicher (Sie selbst) werden automatisch eingetragen.
4. Wenn Sie rechts auf „見積を作る“ (Angebot anlegen) oder „契約を作る“ (Vertrag anlegen) klicken, öffnet sich die Seite zum Anlegen mit Verkaufschance, Kunde und Betreff (beim Vertrag auch dem Betrag). Bis Sie speichern, wird nichts angelegt.

## Aktualisierung und Rückgängigmachen
- Neue Versionen aktualisieren Sie über den Hinweis in der Funktionsverwaltung ([Offizielle Plugins und Pakete](/de/plugin_official)).
- Wenn Sie auf eine Version von Exment aktualisieren, die dem Vertriebspaket Tabellen oder Spalten hinzufügt, fügen Sie sie in der Funktionsverwaltung mit [Paket aktualisieren] hinzu. Bei Problemen machen Sie es mit [Letzte Aktualisierung rückgängig] rückgängig ([Pakete](/de/pack)).

## Häufige Fragen
| Problem | Was Sie prüfen |
| --- | --- |
| „営業のアプリ“ erscheint nicht im Menü | Ob in der Funktionsverwaltung sowohl „Vertrieb (CRM / SFA)“ als auch „営業のアプリ“ auf „Verwenden“ stehen. Ob die Benutzer in der Rollengruppe „Vertrieb“ sind |
| Die Zahl der gewonnenen Aufträge ist kleiner als erwartet | Gewonnene Verkaufschancen ohne Gewinndatum werden nicht gezählt. Tragen Sie das Gewinndatum ein |
| Karten lassen sich nicht verschieben | Ob Sie die Berechtigung haben, die Verkaufschance zu ändern. Ob ein Workflow sie festhält |
| Nach einer Phasenänderung kommt keine Benachrichtigung | Kommentare zu Phasenänderungen werden am Anfang nicht gemeldet. Fügen Sie der Tabelle der Verkaufschancen eine Benachrichtigung bei Kommentaren hinzu |
| „見積を作る“ öffnet eine leere Seite | Ob die Kopiereinstellung „案件 → 見積“ gelöscht wurde. Wenn Sie die Einrichtung erneut ausführen, wird sie angelegt |

## Verwandte Themen
- [Vertrieb (CRM / SFA)](/de/feature_sales)
- [Dokumente (ExmentSales)](/de/plugin_sales)
- [Pakete](/de/pack)
