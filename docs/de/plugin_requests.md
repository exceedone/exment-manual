# Anträge und Genehmigungen (Exment Plugin Requests)
Ein offizielles Plugin, mit dem Sie auf den Tabellen des Antragspakets (Genehmigungsanträge, Spesenabrechnungen, Dienstreisen, Zahlungen, Urlaub) den Status Ihrer Anträge, den Genehmigungseingang und die Zusammenfassung der Spesen in einer Anwendung sehen. Die Genehmigung bleibt der Workflow von Exment; die Anwendung hat keinen eigenen Genehmigungsablauf.

- Quellcode und Beschreibung: [exceedone/exment-plugins (requests)](https://github.com/exceedone/exment-plugins/tree/main/requests)
- Name: Exment Plugin Requests（申請と承認）. Der interne Name ist `ExmentRequests`.

## Was es kann
| Seite | Was es kann |
| --- | --- |
| Startseite | Schaltflächen für neue Anträge, die Anzahl der Anträge, die auf Genehmigung warten, und der eigenen Anträge je Status, die Summen der eigenen Spesenabrechnungen dieses und des letzten Monats, der Genehmigungseingang (die ersten 10) und die eigenen Anträge |
| Genehmigungseingang | Die Liste der Anträge, die Sie jetzt genehmigen oder zurückgeben können |

## Für wen es passt
- Unternehmen, in denen Antragstellende und Genehmigende auf einer Seite sehen möchten, was sie selbst zu tun haben.
- Unternehmen, in denen Antragstellende ihre eigenen und Genehmigende alle Spesensummen dieses und des letzten Monats sehen möchten.

## Ablauf
```
Antragsteller: auf der Startseite [Neue Anträge] → auf der Seite des Antrags eingeben und einreichen → auf der Startseite den Status ansehen (beantragt, zurückgegeben, genehmigt)
Genehmiger: Genehmigungseingang auf der Startseite → [Öffnen] → auf der Datenseite mit der Workflow-Schaltfläche genehmigen / zurückgeben
```

## Voraussetzungen
- Exment 7.3.0 oder neuer (PHP 8.2 oder neuer)
- [Antragspaket](/de/pack_request) („Anträge und Genehmigungen“ in der Funktionsverwaltung)

## Installation
※Die Veröffentlichung wird vorbereitet (0.1.0). Danach können Sie es wie die anderen offiziellen Plugins unter „Kostenlose offizielle Plugins“ in der „Funktionsverwaltung“ und aus den [Releases auf GitHub](https://github.com/exceedone/exment-plugins/releases) installieren ([Offizielle Plugins und Pakete](/de/plugin_official)).

1. Stellen Sie unter „Administratoreinstellungen“ → „Funktionsverwaltung“ „Anträge und Genehmigungen“ auf „Verwenden“ und fügen Sie das [Antragspaket](/de/pack_request) hinzu. Nehmen Sie die Antragstellenden in die Rollengruppe „Antragsteller“ und die Genehmigenden in „Genehmiger“ auf. Mit dem aktuellen Exment 7.3 fügen Sie es hinzu, indem Sie im [Bildschirm „Vorlagen“](/de/template) „Antrags-Paket“ wählen (über die „Funktionsverwaltung“ ab 8.0 verfügbar).
2. Installieren Sie das Plugin und schalten Sie unter Administratoreinstellungen → „Funktionsverwaltung“ „Antrags-App“ ein (am Anfang ist sie aus).
3. Wenn ein Administrator die Startseite der Anwendung öffnet, erscheinen die Rollengruppen des Pakets, die noch keine Berechtigung haben, und die Schaltfläche „Diesen Rollengruppen die Berechtigung geben“ (nur für Administratoren). Wenn Sie darauf klicken und bestätigen, können die Personen dieser Rollengruppen die Anwendung nutzen, und es wird im Vorgangsprotokoll festgehalten. Spätere Änderungen nehmen Sie auf der Seite der Rollengruppen vor. Nur durch das Öffnen ändern sich keine Berechtigungen.

![Schaltfläche für die Berechtigung](../img/plugin_apps/requests_r5-access-button.png)

## Startseite
Zeigt die Schaltflächen für neue Anträge, die Anzahl der Anträge, die auf Ihre Genehmigung warten, die Anzahl Ihrer Anträge im Status beantragt, zurückgegeben und genehmigt sowie die Summen Ihrer Spesenabrechnungen dieses und des letzten Monats. Wer mehr Spesenabrechnungen als die eigenen sehen darf (zum Beispiel Genehmiger), sieht auch die Summe aller sichtbaren Spesenabrechnungen. Alle Zahlen zählen nur die Zeilen, die die Person sehen darf.

![Startseite](../img/plugin_apps/requests_r1-home-approver.png)

## Genehmigungseingang
Die Liste der Anträge, die Sie jetzt genehmigen oder zurückgeben können. Es ist dieselbe Liste wie beim Workflow-Symbol im Kopf von Exment, beschränkt auf die Tabellen des Antragspakets. Anträge, die Sie nicht sehen dürfen, erscheinen nicht.

![Genehmigungseingang](../img/plugin_apps/requests_r2-inbox.png)

Mit „Öffnen“ öffnet sich die Datenseite von Exment. Genehmigen und Zurückgeben erfolgen dort mit der Workflow-Schaltfläche.

![Workflow-Schaltfläche](../img/plugin_apps/requests_r3-core-workflow.png)

## Aktualisierung und Rückgängigmachen
- Neue Versionen aktualisieren Sie über den Hinweis in der Funktionsverwaltung ([Offizielle Plugins und Pakete](/de/plugin_official)).
- Wenn Sie auf eine Version von Exment aktualisieren, die dem Antragspaket Tabellen oder Spalten hinzufügt, fügen Sie sie in der Funktionsverwaltung mit [Paket aktualisieren] hinzu ([Pakete](/de/pack)). [Paket aktualisieren] ist ab 8.0 verfügbar.

## Häufige Fragen
| Problem | Was Sie prüfen |
| --- | --- |
| Der Genehmigungseingang ist leer | Es erscheinen nur Anträge, die Sie jetzt genehmigen oder zurückgeben können. Prüfen Sie die Einstellung der Genehmiger im Workflow und den Status der Anträge |
| Die Summe der Spesen ist kleiner als erwartet | Alle Zahlen zählen nur die Zeilen, die die Person sehen darf |
| In der Anwendung gibt es keine Schaltflächen zum Genehmigen und Zurückgeben | Genehmigen und Zurückgeben erfolgen auf der mit [Öffnen] geöffneten Datenseite mit der Workflow-Schaltfläche |

## Verwandte Themen
- [Antragspaket](/de/pack_request)
- [Pakete](/de/pack)
- [Workflow-Einstellungen](/de/workflow_setting)
