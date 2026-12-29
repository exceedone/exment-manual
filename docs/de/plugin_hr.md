# Personal (Exment Plugin HR)
Ein offizielles Plugin, mit dem Sie auf den Tabellen des Personalpakets (Mitarbeiterliste, Ein- und Austrittsverfahren, Aufgaben) das Verzeichnis, die Seite eines Mitarbeiters, Ihre eigenen Aufgaben sowie die Zahlen und Verfahren der Personalabteilung in einer Anwendung bearbeiten. Da die Mitarbeiterliste personenbezogene Daten enthält, legen die Regeln der Anwendung fest, wer was sieht.

- Quellcode und Beschreibung: [exceedone/exment-plugins (hr)](https://github.com/exceedone/exment-plugins/tree/main/hr)
- Name: Exment Plugin HR（人事）. Der interne Name ist `ExmentHR`.

## Was es kann
| Seite | Was es kann |
| --- | --- |
| Startseite | Ihre Karte, Ihre Mitarbeitenden, das Verzeichnis und Ihre Aufgaben. Für die Personalabteilung die Anzahl der aktiven, beurlaubten und ausgeschiedenen Personen, die Ein- und Austritte dieses Monats und die offenen Verfahren |
| Verzeichnis | Mitarbeiter nach Name, Abteilung, Position, Durchwahl und Arbeitsort suchen (nur wenn ein Suchwort eingegeben oder eine Abteilung gewählt ist, bis zu 50 Personen) |
| Seite eines Mitarbeiters | Zeigt Berechtigten die persönlichen Felder wie Personalnummer, Beschäftigungsart, Eintrittsdatum und Status (das Öffnen wird im Vorgangsprotokoll festgehalten) |

## Für wen es passt
- Unternehmen, die den Mitarbeitern das Verzeichnis (Durchwahl, Abteilung) zeigen möchten, persönliche Felder wie Eintrittsdatum und Beschäftigungsart aber nur der Personalabteilung und den Führungskräften.
- Unternehmen, die die Aufgaben der Ein- und Austrittsverfahren je Zuständigem abarbeiten möchten.

## Ablauf
```
Personal: in der Mitarbeiterliste des Personalpakets erfassen → in der Spalte Führungskraft die Führungskraft eintragen
Mitarbeiter: im Verzeichnis der Startseite Personen suchen → eigene Aufgaben (Verfahren) auf erledigt setzen
Führungskraft: persönliche Felder und Verfahren der eigenen Mitarbeitenden ansehen
Personal: auf der Startseite Anzahl, Ein- und Austritte und den Fortschritt der Verfahren ansehen
```

## Voraussetzungen
- Exment 7.3.0 oder neuer (PHP 8.2 oder neuer)
- [Personalpaket](/de/pack_hr) („Personal“ in der Funktionsverwaltung)

## Installation
※Die Veröffentlichung wird vorbereitet (0.1.0). Danach können Sie es wie die anderen offiziellen Plugins unter „Kostenlose offizielle Plugins“ in der „Funktionsverwaltung“ und aus den [Releases auf GitHub](https://github.com/exceedone/exment-plugins/releases) installieren ([Offizielle Plugins und Pakete](/de/plugin_official)).

1. Stellen Sie unter „Administratoreinstellungen“ → „Funktionsverwaltung“ „Personal“ auf „Verwenden“ und fügen Sie das [Personalpaket](/de/pack_hr) hinzu. Nehmen Sie die Personen der Personalabteilung in die Rollengruppe „Personal & Verwaltung“ und die Mitarbeiter in „Mitarbeiter“ auf. Mit dem aktuellen Exment 7.3 fügen Sie es hinzu, indem Sie im [Bildschirm „Vorlagen“](/de/template) „Personal-Paket“ wählen (über die „Funktionsverwaltung“ ab 8.0 verfügbar).
2. Installieren Sie das Plugin und schalten Sie unter Administratoreinstellungen → „Funktionsverwaltung“ „Personal-App“ ein (am Anfang ist sie aus).
3. Wenn ein Administrator die Startseite der Anwendung öffnet, erscheinen die Rollengruppen des Pakets, die noch keine Berechtigung haben, und die Schaltfläche „Diesen Rollengruppen die Berechtigung geben“ (nur für Administratoren). Wenn Sie darauf klicken und bestätigen, können die Personen dieser Rollengruppen die Anwendung nutzen, und es wird im Vorgangsprotokoll festgehalten. Spätere Änderungen nehmen Sie auf der Seite der Rollengruppen vor. Nur durch das Öffnen ändern sich keine Berechtigungen.

![Schaltfläche für die Berechtigung](../img/plugin_apps/requests_r5-access-button.png)

## Was wer sehen darf
| Wer | Was sichtbar ist |
| --- | --- |
| Mitarbeiter | Verzeichnis: nur Name, Abteilung, Position, Durchwahl und Arbeitsort. Die persönlichen Felder von sich selbst und den eigenen Mitarbeitenden |
| Führungskraft (Spalte „Führungskraft“ der Mitarbeiterliste) | Die persönlichen Felder der eigenen Mitarbeitenden (Personalnummer, Beschäftigungsart, Eintrittsdatum, Status, Notiz) und ihre Verfahren |
| Personal („Personal & Verwaltung“, Systemadministratoren) | Die persönlichen Felder aller, die Anzahl der aktiven, beurlaubten und ausgeschiedenen Personen, die Ein- und Austritte dieses Monats und die offenen Verfahren |
| Personen ohne Rolle im Personalpaket | Nichts |

- Das Verzeichnis zeigt nur dann bis zu 50 Personen, wenn ein Suchwort eingegeben oder eine Abteilung gewählt ist. Es gibt keine Liste aller, kein Sortieren, kein Blättern und keinen Export.
- Wenn Sie die Seite eines Mitarbeiters mit persönlichen Feldern öffnen, wird das im Vorgangsprotokoll von Exment festgehalten (wer wen angesehen hat).
- Die angezeigten Felder sind in der Anwendung festgelegt und lassen sich weder über Einstellungen noch über die URL erweitern.

**Zu den Berechtigungen des Personalpakets**: Bis Exment 7.3.3 gab das Personalpaket der Rolle „Mitarbeiter“ die Berechtigung „Alle Daten anzeigen“ für die Mitarbeiterliste, sodass Mitarbeiter auf der Datenseite von Exment alle Felder anderer Personen sehen können. Entfernen Sie unter Administratoreinstellungen → Rollengruppe → „Mitarbeiter“ die Berechtigung „Alle Daten anzeigen“ für die Mitarbeiterliste (mit Exment 7.3.4 sollen die anfänglichen Berechtigungen des Pakets korrigiert werden). Das Verzeichnis dieser Anwendung zeigt trotzdem Name, Abteilung, Position, Durchwahl und Arbeitsort.

![Verzeichnis (Mitarbeiter)](../img/plugin_apps/hr_h1-directory-staff.png)

Die Seite eines Mitarbeiters, geöffnet von einem Mitarbeiter einer anderen Abteilung (nur die Felder des Verzeichnisses):

![Seite eines Mitarbeiters](../img/plugin_apps/hr_h2-employee-directory-only.png)

## Startseite der Personalabteilung
Die Personalabteilung sieht die Anzahl der aktiven, beurlaubten und ausgeschiedenen Personen, die Ein- und Austritte dieses Monats sowie die offenen Verfahren und den Fortschritt ihrer Aufgaben.

![Startseite der Personalabteilung](../img/plugin_apps/hr_h4-home-hr.png)

## Spalte Führungskraft
Damit Führungskräfte die persönlichen Felder ihrer Mitarbeitenden sehen, klickt ein Administrator auf der Startseite auf „Spalte „Führungskraft“ hinzufügen“, und die Personalabteilung trägt für jeden Mitarbeiter die Führungskraft ein. Mitarbeiter können die Mitarbeiterliste nicht bearbeiten und sich daher nicht selbst als Führungskraft eintragen.

## Aktualisierung und Rückgängigmachen
- Neue Versionen aktualisieren Sie über den Hinweis in der Funktionsverwaltung ([Offizielle Plugins und Pakete](/de/plugin_official)).
- Wenn Sie auf eine Version von Exment aktualisieren, die dem Personalpaket Tabellen oder Spalten hinzufügt, fügen Sie sie in der Funktionsverwaltung mit [Paket aktualisieren] hinzu ([Pakete](/de/pack)). [Paket aktualisieren] ist ab 8.0 verfügbar.

## Häufige Fragen
| Problem | Was Sie prüfen |
| --- | --- |
| Beim Öffnen der Anwendung erscheint 403 | Ob die Person in einer Rollengruppe des Personalpakets („Personal & Verwaltung“ oder „Mitarbeiter“) ist. Ob auf der Startseite [Diesen Rollengruppen die Berechtigung geben] geklickt wurde |
| Im Verzeichnis erscheinen nicht alle | Das Verzeichnis zeigt nur dann bis zu 50 Personen, wenn ein Suchwort eingegeben oder eine Abteilung gewählt ist. Ausgeschiedene Personen erscheinen nicht |
| Führungskräfte sehen die Felder ihrer Mitarbeitenden nicht | Ob auf der Startseite „Spalte „Führungskraft“ hinzufügen“ geklickt wurde und die Personalabteilung für jeden Mitarbeiter die Führungskraft eingetragen hat |
| Mitarbeiter sehen auf der Datenseite die Felder anderer Personen | Ob die Berechtigung „Alle Daten anzeigen“ für die Mitarbeiterliste aus der Rollengruppe „Mitarbeiter“ entfernt wurde ([Personalpaket](/de/pack_hr)) |

## Verwandte Themen
- [Personalpaket](/de/pack_hr)
- [Pakete](/de/pack)
