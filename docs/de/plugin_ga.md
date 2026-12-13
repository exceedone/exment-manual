# Verwaltung (Exment Plugin GA)
Ein offizielles Plugin, mit dem Sie die Fristen von Verträgen und Dokumenten, die Prüftermine und die Wartungstermine der Anlagen auf einer Startseite sehen. Wenn Anlagenverwaltung, Support-Desk oder Groupware installiert sind, zeigt es auch Einstiege dorthin. Die Daten bleiben normale Tabellen von Exment. Das Plugin ist kostenlos.

- Quellcode und Beschreibung: [exceedone/exment-plugins (ga)](https://github.com/exceedone/exment-plugins/tree/main/ga)
- Name: Exment Plugin GA（総務）. Der interne Name ist `ExmentGA`.
- Das Plugin ist in Entwicklung (0.1.0).

## Was es kann
| Seite | Was es kann |
| --- | --- |
| Startseite | Verträge und Dokumente, die innerhalb von 90 Tagen enden (ohne beendete), Prüftermine innerhalb von 30 Tagen und Wartungstermine von Anlagen innerhalb von 30 Tagen. Überschrittene zuerst, jeweils mit „in … Tagen“ oder „… Tage überfällig“ |
| Kacheln mit Zahlen | Die Anzahl der bald fälligen und der überschrittenen Fristen |
| Einstiege | Zu den einzelnen Tabellen sowie zu Anlagenverwaltung, Support-Desk und Groupware |

Jede Tabelle zeigt nur die Zeilen, die die Person sehen darf.

## Für wen es passt
- Unternehmen, in denen die Verwaltung jeden Morgen auf einer Seite die Fristen von Verträgen, Meldungen, Prüfungen und der Wartung von Anlagen prüfen möchte.

## Ablauf
```
Jeden Morgen: Startseite der Verwaltung öffnen → Überschrittenes und bald Fälliges von oben abarbeiten
  → Verträge auf den Seiten des Vertragspakets, Prüfungen und Meldungen im Paket Verwaltung, Wartung im Anlagenpaket aktualisieren
```

## Voraussetzungen
- Exment 7.3.0 oder neuer (PHP 8.2 oder neuer)
- Verträge und Dokumente sind Tabellen des [Vertragspakets](/de/pack_contract), Prüftermine des [Pakets Verwaltung](/de/pack_general) (beide Exment 7.4), die Wartung der Anlagen des [Anlagenpakets](/de/pack_asset). Unter Exment 7.3 werden nur die vorhandenen Tabellen gezeigt (zum Beispiel die Wartung der Anlagen).

## Installation und erste Einstellungen
※Die Veröffentlichung wird vorbereitet. Danach können Sie es wie die anderen offiziellen Plugins unter „Kostenlose offizielle Plugins“ in der „Funktionsverwaltung“ und aus den [Releases auf GitHub](https://github.com/exceedone/exment-plugins/releases) installieren ([Offizielle Plugins und Pakete](/de/plugin_official)).

1. Stellen Sie in der Funktionsverwaltung die Pakete, die Sie nutzen (Verträge, Verwaltung, Anlagen), auf „Verwenden“ ([Pakete](/de/pack)). Nehmen Sie die Personen der Verwaltung in die Rollengruppe „Verwaltung“ und die Mitarbeiter in „Mitarbeiter“ auf. Die Verwaltung sieht alles, Mitarbeiter sehen nur das, wofür sie zuständig sind.
2. Installieren Sie das Plugin und schalten Sie unter „Administratoreinstellungen“ → „Funktionsverwaltung“ „Verwaltungs-App“ ein (am Anfang ist sie aus).
3. Wenn ein Administrator die Startseite der Anwendung öffnet, erscheinen die Rollengruppen des Pakets, die noch keine Berechtigung haben, und die Schaltfläche [Diesen Rollengruppen die Berechtigung geben] (nur für Administratoren). Wenn Sie darauf klicken und bestätigen, können die Personen dieser Rollengruppen die Anwendung nutzen, und es wird im Vorgangsprotokoll festgehalten. Spätere Änderungen nehmen Sie auf der Seite der Rollengruppen vor. Nur durch das Öffnen ändern sich keine Berechtigungen.

![Schaltfläche für die Berechtigung](../img/plugin_apps/requests_r5-access-button.png)

## Bedienung
1. Öffnen Sie im linken Menü „Verwaltung“.
2. Lesen Sie auf den Kacheln oben auf der Startseite die Anzahl der überschrittenen und bald fälligen Fristen.
3. Wenn Sie auf eine Zeile der Liste klicken, öffnet sich die Seite des Vertrags, der Prüfung oder der Anlage. Wenn erledigt, aktualisieren Sie dort den Status oder das nächste Datum.

![Startseite](../img/plugin_apps/ga_home-ga.png)

## Aktualisierung und Rückgängigmachen
- Neue Versionen aktualisieren Sie über den Hinweis in der Funktionsverwaltung ([Offizielle Plugins und Pakete](/de/plugin_official)).
- Wenn Sie auf eine Version von Exment aktualisieren, die einem Paket Tabellen oder Spalten hinzufügt, fügen Sie sie in der Funktionsverwaltung mit [Paket aktualisieren] hinzu ([Pakete](/de/pack)).

## Häufige Fragen
| Problem | Was Sie prüfen |
| --- | --- |
| Verträge und Prüfungen erscheinen nicht | Ob unter Exment 7.4 das Vertragspaket und das Paket Verwaltung hinzugefügt wurden. Unter Exment 7.3 erscheint nur die Wartung der Anlagen |
| Die Wartung der Anlagen erscheint nicht | Ob die Tabelle der Anlagen die Spalte „Nächste Wartung“ hat |
| Mitarbeiter können die Anwendung nicht öffnen | Ob auf der Startseite [Diesen Rollengruppen die Berechtigung geben] geklickt wurde |

## Verwandte Themen
- [Vertragspaket](/de/pack_contract)
- [Paket Verwaltung](/de/pack_general)
- [Anlagenpaket](/de/pack_asset)
