# Antragspaket
Ein Paket zur Verwaltung von Genehmigungsanträgen (Ringi), Spesenabrechnungen, Dienstreisen, Zahlungen und Urlaub sowie ihrer Genehmigung (das Hinzufügen über die „Funktionsverwaltung“ ist ab 8.0 verfügbar). Es wird hinzugefügt, wenn Sie unter „Administratoreinstellungen“ → „Funktionsverwaltung“ „Anträge und Genehmigungen“ auf „Verwenden“ stellen. Wie Sie es hinzufügen, aktualisieren und rückgängig machen, steht unter [Pakete](/de/pack).

> **Mit dem aktuellen Exment 7.3 wählen Sie zum Hinzufügen bitte „Antrags-Paket“ im [Bildschirm „Vorlagen“](/de/template).** Das Hinzufügen über die „Funktionsverwaltung“ und die Seite „Spesenübersicht“ sind ab 8.0 verfügbar. Das Paket von 7.3 kann weniger Spalten enthalten als die Tabelle auf dieser Seite.

## Was hinzugefügt wird
| Tabelle | Inhalt |
| --- | --- |
| Genehmigungsantrag (Ringi) (request_ringi) | Betreff, Betrag, Wunschtermin, Details und Begründung, Anhänge |
| Spesenabrechnung (request_expense) | Betreff, Abrechnungsdatum, Summe, Notiz, Abteilung |
| Spesenposition (request_expense_detail) | Datum, Konto, Empfänger, Betrag, Beleg (untergeordnet zur Spesenabrechnung) |
| Dienstreiseantrag (request_trip) | Reiseziel, Zweck, Startdatum, Enddatum, Verkehrsmittel, geschätzte Kosten, Notiz |
| Zahlungsantrag (request_payment) | Zahlungsempfänger, Betrag, Fälligkeitsdatum, Rechnung, Details |
| Urlaubsantrag (request_leave) | Urlaubsart, Startdatum, Enddatum, Tage, Begründung |

Rollengruppen: „Antragsteller“, „Genehmiger“.  
Workflow: „Anträge und Genehmigungen (Standard)“ (beantragt → genehmigt / zurückgegeben).  
Benachrichtigungen: Antrag, Genehmigung und Rückgabe werden gemeldet.

## Für wen es passt
- Unternehmen, die Genehmigungsanträge, Spesenabrechnungen und Urlaubsanträge auf Papier oder in Excel herumreichen und nicht wissen, wo sie gerade hängen.
- Unternehmen, die die Genehmigungen und die angehängten Belege und Rechnungen so aufbewahren möchten, dass sie später zu finden sind.

## Ablauf
```
Antragsteller: Antrag anlegen (Genehmigungsantrag, Spesenabrechnung mit Positionen, Dienstreise, Zahlung, Urlaub) → einreichen (beantragt)
Genehmiger: Meldung erhalten → Inhalt prüfen und genehmigen / zurückgeben
  → bei Rückgabe korrigiert der Antragsteller und reicht erneut ein
Buchhaltung und Verwaltung: genehmigte Spesenabrechnungen und Zahlungsanträge ansehen und bearbeiten
```

## Erste Einstellungen
1. Nehmen Sie die Antragstellenden in die Rollengruppe „Antragsteller“ und die Genehmigenden in „Genehmiger“ auf.
2. Um Genehmiger oder Stufen an Ihr Unternehmen anzupassen, ändern Sie unter „Administratoreinstellungen“ → „[Workflow](/de/workflow_setting)“ den Workflow „Anträge und Genehmigungen (Standard)“.
3. Passen Sie die Auswahlwerte für Spesenkonten und Urlaubsarten an Ihr Unternehmen an.

## Übersichtsseite und Geschäftsanwendungen
- **Spesenübersicht** (Exment selbst, „Spesenübersicht“ in der Funktionsverwaltung): die Spesenabrechnungen dieses Monats und ihre Beträge, offene Genehmigungen sowie die Beträge dieses Monats je Abteilung und Konto auf einer Seite. Antragsteller sehen ihre eigenen, Genehmiger alle.
- **[Anträge und Genehmigungen](/de/plugin_requests)** (offizielles Plugin): der Status der eigenen Anträge, der Genehmigungseingang und die Zusammenfassung der Spesen auf einer Startseite.

## Häufige Fragen
| Problem | Was Sie prüfen |
| --- | --- |
| Genehmiger erhalten keine Meldung | Ob die Genehmiger in der Rollengruppe „Genehmiger“ sind. Die Einstellung der Genehmiger im Workflow |
| Die Schaltfläche für den Antrag erscheint nicht | Ob die Antragstellenden in der Rollengruppe „Antragsteller“ sind |

## Verwandte Themen
- [Pakete](/de/pack)
- [Anträge und Genehmigungen (offizielles Plugin)](/de/plugin_requests)
- [Workflow](/de/workflow_setting)
