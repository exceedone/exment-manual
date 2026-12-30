# Liste der offiziellen Plugins und Pakete
Offizielle Plugins sind kostenlose Plugins für Exment. Kajitori entwickelt, testet und unterstützt sie. Der Quellcode aller Plugins ist öffentlich ([exceedone/exment-plugins](https://github.com/exceedone/exment-plugins), GPL-3.0).  
Pakete sind Sammlungen von Tabellen, Ansichten und Dashboards für ein Arbeitsgebiet, die in Exment selbst enthalten sind. Sie werden angelegt, wenn Sie sie in der „Funktionsverwaltung“ verwenden. Viele offizielle Plugins sind Fachanwendungen, die auf einem Paket aufbauen.  
Diese Seite richtet sich an Systemadministratoren, die offizielle Plugins und Pakete auswählen, installieren und aktualisieren.

> **Mit dem aktuellen Exment 7.3 können Sie über die „Funktionsverwaltung“ nur das Vertriebspaket hinzufügen.** Zu den anderen Paketen siehe den Anfang der Seite [Pakete](/de/pack). Das Vertragspaket und das Verwaltungspaket sind ab 8.0 verfügbar.

## Auswahl
Wählen Sie nach der Arbeit, die Sie erledigen möchten. Für ein Plugin einer Fachanwendung installieren Sie zuerst das zugehörige Paket (das steht in der „Ersteinrichtung“ des Plugins).

```
Die gewünschte Arbeit festlegen
  → Das Paket installieren (in der „Funktionsverwaltung“ auf „Verwenden“: Tabellen, Ansichten, Dashboards)
  → Das Plugin der Fachanwendung installieren (die Arbeitsbildschirme auf dem Paket)
  → Für die Verbindung mit externen Diensten ein Plugin für Synchronisierung oder Anbindung installieren
```

## Fachanwendungen
| Plugin | Was es kann | Verwendetes Paket | Version | Preis |
| --- | --- | --- | --- | --- |
| [Projektverwaltung](/de/plugin_pm) (ExmentPM) | Projekte und Aufgaben (Tickets), Board, Gantt-Diagramm, Wiki, Dateien, Übernahme aus Backlog | Keines (Sie legen die Tabellen selbst an) | 1.15 | Kostenlos |
| [Support-Desk](/de/plugin_support_desk) (ExmentSupportDesk) | Anlaufstelle für IT-Support und Anfragen. Annahme per E-Mail, Fortschritt ohne Anmeldung teilen, Kundenportal, SLA, Wissensdatenbank, Annahme von Überwachungsalarmen | Keines (Sie legen die Tabellen selbst an) | 1.3 | Kostenlos |
| [Groupware](/de/plugin_groupware) (ExmentGroupware) | Webmail, Office-Dateien im Browser öffnen und bearbeiten, Chat (Anrufe), Kalenderanbindung (ICS, Google, Microsoft 365) | Keines | 0.6 | Kostenlos |
| [SNS-Werkzeug](/de/plugin_sns) (ExmentSns) | Nachrichten an Kunden über Ihre SNS-Konten (heute das offizielle LINE-Konto; Meta, X und Google folgen): Freunde, Tags, Nachrichtenvorlagen, eine Nachricht an einen Freund, nach Tags eingegrenzte Rundsendungen, Schritt-Nachrichten, Abmeldung, Protokolle, Dashboard | Keines (Sie legen die Tabellen selbst an) | Veröffentlichung in Vorbereitung (ab Exment 7.3.3) | Kostenlos |
| [Vertrieb](/de/plugin_crm) (ExmentCRM) | Startseite, Pipeline, Details der Verkaufschance, heutige Besuche und Nachfassaktionen, Plan und Ist | Vertriebspaket | Veröffentlichung in Vorbereitung | Kostenlos |
| [Belege](/de/plugin_sales) (ExmentSales) | Angebote, Auftragsbestätigungen, Lieferscheine, Rechnungen und Quittungen erstellen: links eingeben, rechts auf A4 ansehen | Vertriebspaket | Veröffentlichung in Vorbereitung | Kostenlos |
| [Anlagenverwaltung](/de/plugin_assets) | Anzahl der Anlagen, Ausleihe und Rückgabe, Inventur (QR), Wartungsfristen | Anlagenpaket | Veröffentlichung in Vorbereitung | Kostenlos |
| [Anträge und Genehmigungen](/de/plugin_requests) (ExmentRequests) | Status der eigenen Anträge, Eingang der Genehmigungen (Workflow von Exment), Zusammenfassung der Spesen | Antragspaket | Veröffentlichung in Vorbereitung (ab Exment 7.3.0) | Kostenlos |
| [Personal](/de/plugin_hr) (ExmentHR) | Verzeichnis mit wenigen Feldern, Mitarbeiterseite (persönliche Felder nur für die Person selbst, Vorgesetzte und die Personalabteilung), Kennzahlen und Abläufe der Personalabteilung | Personalpaket | Veröffentlichung in Vorbereitung (ab Exment 7.3.0) | Kostenlos |
| [Verwaltung](/de/plugin_ga) (ExmentGA) | Startseite mit Verträgen, Dokumenten, Prüfungen und Wartungsfristen der Anlagen | Vertragspaket, Verwaltungspaket, Anlagenpaket | Veröffentlichung in Vorbereitung (ab Exment 7.3.0) | Kostenlos |

## Pakete (Exment selbst)
| Paket | Was angelegt wird | Verwendende Fachanwendung | Seite |
| --- | --- | --- | --- |
| Vertriebspaket | Kunden, Verkaufschancen, Angebote, Aufträge, Lieferungen, Rechnungen, Zahlungseingänge, Aktivitäten | Vertrieb, Belege | [Vertrieb (CRM / SFA)](/de/feature_sales) |
| Anlagenpaket | Anlagen, Ausleihe, Inventur, Wartung | Anlagenverwaltung, Verwaltung | [Anlagenpaket](/de/pack_asset) |
| Personalpaket | Mitarbeiterverzeichnis, Abläufe bei Eintritt und Austritt, Aufgaben | Personal | [Personalpaket](/de/pack_hr) |
| Antragspaket | Genehmigungsanträge, Spesenabrechnung, Dienstreisen, Zahlungen, Urlaub | Anträge und Genehmigungen | [Antrags- und Genehmigungspaket](/de/pack_request) |

Wie Sie Pakete installieren, aktualisieren und zurücksetzen, steht unter [Pakete](/de/pack).

## Synchronisierung und Anbindung
| Plugin / Funktion | Richtung | Was es kann | Seite |
| --- | --- | --- | --- |
| Datensynchronisierung (in Exment 7.3 enthalten) | Beide | Gemeinsamer Mechanismus, der Tabellen über Konnektoren mit externen Diensten verbindet (alle 5 Minuten, Probelauf, Warteschlange zur Bestätigung) | [Datensynchronisierung](/de/sync) |
| kintone-Anbindung (ExmentKintone) | kintone → Exment | Übernimmt Datensätze einer kintone-App in eine Exment-Tabelle | [kintone-Anbindung](/de/plugin_kintone) |
| Misoca-Import (ExmentMisoca) | Beide | Kunden, Artikel, Angebote, Rechnungen und Lieferscheine von Misoca in das Vertriebspaket. Senden von Exment an Misoca | [Misoca-Import](/de/plugin_misoca) |
| freee (ExmentFreee) | Beide | Tauscht Kunden und Artikel mit freee Accounting aus, sendet Rechnungen als Umsatzbuchungen und übernimmt den Status der Zahlungseingänge | [freee](/de/plugin_freee) |
| Übernahme aus Backlog (ExmentPMBacklog der Projektverwaltung) | Backlog → Exment | Aufgaben, Kommentare, Anhänge, Wiki und freigegebene Dateien in die Projektverwaltung | [Übernahme aus Backlog](/de/plugin_pm_backlog) |
| Überwachungsalarme und Anlagensynchronisierung (Support-Desk) | Überwachung → Exment | Alarme aus Zabbix, Mackerel usw. als Tickets, Hosts als IT-Anlagen | [Support-Desk](/de/plugin_support_desk) |
| Benutzer und Organisationen (Exment selbst) | Extern → Exment | Legt Benutzer bei der Anmeldung über LDAP, Active Directory, OAuth (Microsoft 365 / Entra ID, Google) oder SAML an und aktualisiert sie (keine Organisationen und keine Synchronisierung zu festen Zeiten) | [SSO-Authentifizierung](/de/login_sso) |

## Aussehen und Werkzeuge
| Plugin | Was es kann | Version | Seite |
| --- | --- | --- | --- |
| Unternehmensdesign (ExmentThemeCorporate) | Aussehen für Firmenwebsites und interne Portale (tiefes Blau, dunkelblaues linkes Menü, zweispaltiger Anmeldebildschirm) | Veröffentlichung in Vorbereitung | [Unternehmensdesign](/de/plugin_theme_corporate) |
| Anhänge gesammelt herunterladen (ExmentAttachmentExport) | Fasst aus der Datenliste die Anhänge in einem Ordner pro Datensatz in einer ZIP-Datei zusammen | Veröffentlichung in Vorbereitung | [Anhänge gesammelt herunterladen](/de/plugin_attachment_export) |

Die Versionen sind die veröffentlichten Versionen zum Zeitpunkt, als diese Seite geschrieben wurde (Dezember 2026). Die installierte Version sehen Sie unter „Administratoreinstellungen“ → „[Plugin](/de/plugin)“.

## Installation
### Ab Exment v7.2.1
1. Öffnen Sie „Administratoreinstellungen“ → „Funktionsverwaltung“.
2. Klicken Sie im Bereich „Kostenlose offizielle Plugins (in Exment enthalten)“ beim gewünschten Plugin auf [Verwenden (installieren)].
3. Klicken Sie im Bestätigungsbildschirm auf OK. Das Plugin wird installiert. Bei manchen Plugins nehmen Sie danach die Einstellungen im Bildschirm der Ersteinrichtung vor (siehe die Seite des jeweiligen Plugins, z. B. [Projektverwaltung](/de/plugin_pm)).
4. Die Einstellungen nehmen Sie im Bildschirm „[Plugin](/de/plugin)“ vor (nach „Verwenden“ erscheint das Plugin auch im Plugin-Bildschirm).

Die offiziellen Plugins werden mit Exment ausgeliefert. Ein Systemadministrator klickt unter „Administratoreinstellungen“ → „Funktionsverwaltung“ im Bereich „[Kostenlose offizielle Plugins (in Exment enthalten)](/de/feature)“ auf „Verwenden (installieren)“. Dann wird das Plugin installiert. Vorher wird es weder installiert noch geladen.

- Mit Exment 7.2.1 werden ausgeliefert: Projektverwaltung (ExmentPM) 1.7.15, Support-Desk (ExmentITSupport) 1.0.9 und Groupware (ExmentGroupware) 0.4.7 (Paket exceedone/exment-plugins-release 7.2.14).
- Bei den mitgelieferten Plugins wird vor der Installation die Signatur von Exceed One geprüft.
- Wenn es eine neue Version gibt, wird nur darauf hingewiesen. Mit „Auf diese Version aktualisieren“ aktualisieren Sie, mit „Zurück zur vorherigen Version (○○)“ kehren Sie zurück.
- Wenn es eine neue Version mit einer Sicherheitskorrektur gibt, werden die Systemadministratoren benachrichtigt. Einzelheiten stehen unter [Funktionsverwaltung](/de/feature).
- Groupware legt bei der Installation im linken Menü den Punkt „E-Mail“ an.
- Wenn Sie eine neue Version verwenden möchten, ohne auf ein Update von Exment zu warten, laden Sie vom Veröffentlichungsort die ZIP-Datei und die gleichnamige .json-Datei (Versionsinformationen) herunter und klicken Sie im selben Bereich unter „Heruntergeladene Version installieren“ auf [Prüfen und installieren]. Die Signatur wird vor der Installation geprüft, und die vorherige Version bleibt erhalten. Wenn Sie das Plugin im Bildschirm „Plugin“ hochladen, wird die Signatur nicht geprüft, und die vorherige Version bleibt nicht erhalten.
- Eine Aktualisierung von Exment bringt die neuen mitgelieferten Versionen, wechselt die verwendeten Plugins aber nicht von selbst ([Aktualisierungen und die mitgelieferten offiziellen Plugins](/de/update)).

### Ältere Versionen von Exment
Laden Sie die ZIP-Datei von den [Releases](https://github.com/exceedone/exment-plugins/releases) auf GitHub herunter und laden Sie sie unter „Administratoreinstellungen“ → „[Plugin](/de/plugin)“ hoch. Entpacken Sie die Datei nicht (verwenden Sie nicht die grüne Schaltfläche „Code → Download ZIP“).

### Exment SaaS
Auch bei Exment SaaS (`*.exments.com`) klickt der Systemadministrator des Mandanten in der „Funktionsverwaltung“ auf „Verwenden“. Die Installation und die Ersteinrichtung laufen dann automatisch. Neue Versionen spielt der Betreiber ein. Dabei werden auch Aktualisierungen der Datenstruktur mit ausgeführt.

## Häufige Probleme
| Problem | Was Sie prüfen |
| --- | --- |
| Der Bereich „Kostenlose offizielle Plugins“ fehlt | Ob Exment v7.2.1 oder neuer ist. Bei älteren Versionen laden Sie die ZIP-Datei hoch |
| Es erscheint „Es ist mit einem nicht vertrauenswürdigen Schlüssel signiert“ oder „Die Signatur ist ungültig.“ | Laden Sie die ZIP-Datei und die .json-Datei vom Veröffentlichungsort erneut herunter, beide in derselben Version |
| Es erscheint „Sie ist nicht neuer als die installierte Version“ | Um zu einer älteren Version zurückzukehren, verwenden Sie „Zurück zur vorherigen Version (○○)“ |
| Nach der Installation erscheint das Plugin nicht im Menü oder lässt sich nicht öffnen | Ob die Benutzer einer Rollengruppe zugeordnet sind („Ersteinrichtung“ auf der Seite des jeweiligen Plugins) |
| Es erscheint „Es kann mit den Exment- oder PHP-Versionen dieser Website nicht verwendet werden.“ | [Aktualisieren](/de/update) Sie Exment und installieren Sie das Plugin danach |

## Verwandte Themen
- [Plugin](/de/plugin)
- [Funktionsverwaltung](/de/feature)

## Nächste Seite
[Projektverwaltung](/de/plugin_pm)
