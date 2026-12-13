# Übernahme aus Backlog (ExmentPMBacklog, offizielles Plugin)
Dieses Plugin übernimmt Aufgaben, Kommentare, Anhänge, Wiki, freigegebene Dateien und Pull Requests eines Backlog-Projekts in festen Abständen in ein Projekt der [Projektverwaltung](/de/plugin_pm) (ExmentPM). Backlog ist maßgeblich, und die Richtung geht nur von Backlog zu Exment. Sie können es auch für den Umstieg von Backlog auf Exment verwenden. Es ist kostenlos.

- Name: Exment Plugin PM Backlog 連携 (Backlog-Anbindung). Der interne Name ist `ExmentPMBacklog` (0.2.2).
- Quellcode: [exceedone/exment-plugins (project-management/ExmentPMBacklog)](https://github.com/exceedone/exment-plugins/tree/main/project-management/ExmentPMBacklog)

## Für welche Unternehmen
- Unternehmen, die von Backlog auf die Projektverwaltung von Exment umsteigen möchten. Unternehmen, die eine Zeit lang beides nutzen und nach und nach zu Exment wechseln möchten.

## Was in welche Richtung synchronisiert wird
| Backlog | Richtung | Exment (Projektverwaltung) | Bedingung |
| --- | --- | --- | --- |
| Aufgaben (Betreff, Einzelheiten, Status, Typ, Priorität, Kategorie, Meilenstein, Zuständiger, Startdatum, Fälligkeitsdatum, geplante und tatsächliche Stunden, Abschlussgrund, übergeordnete Aufgabe) | → | Aufgaben | |
| Benutzerdefinierte Attribute | → | Benutzerdefinierte Attribute der Aufgabe (Felder mit demselben Namen) | Schema 31 oder neuer von ExmentPM |
| Kommentare | → | Kommentare | |
| Anhänge (bis 20MB) | → | Anhänge der Aufgabe. `![image][名前]` im Text wird so umgeschrieben, dass es auf diesen Anhang zeigt | |
| Wiki | → | Wiki des Projekts (Namen der Form „Eltern/Kind“ werden zu über- und untergeordneten Seiten) | „Wiki“ des Projekts ist eingeschaltet |
| Freigegebene Dateien (bis 20MB) | → | Ordner „Backlog“ in den Dateien des Projekts (geänderte Dateien als neue Version) | „Dateien“ des Projekts ist eingeschaltet |
| Pull Requests von Git | → | Seiten im Wiki unter „Git: Repository-Name“ (ohne Diffs) | „Wiki“ des Projekts ist eingeschaltet |

- Von Exment nach Backlog wird nichts geschrieben. Was Sie in Exment ändern, wird bei der nächsten Übernahme durch den Inhalt aus Backlog überschrieben.
- Erstellungszeit, Änderungszeit und Ersteller kommen aus Backlog. Der Ersteller aus Backlog und Ähnliches bleiben auch unter „Migriert von“ der Aufgabe erhalten.
- Bei der Übernahme werden keine Benachrichtigungen gesendet (auch nicht für @ in Kommentaren).
- Git-Repositorys (Code) werden nicht übernommen. Auf der Seite der Verbindung stehen die Befehle, um sie zu einem anderen Git-Dienst zu übertragen (`git clone --mirror`, `git push --mirror`), und ein Feld, in das Sie das Ziel eintragen.

## Voraussetzungen
- Projektverwaltung (ExmentPM) 1.7.7 oder neuer
- Für den Lauf zu festen Zeiten brauchen Sie die [Aufgabenplanung](/de/additional_task_schedule) (`php artisan schedule:run` jede Minute). Auch ohne sie funktionieren [Jetzt synchronisieren] und der Befehl.
- Der Server muss den Backlog-Bereich über https erreichen.

## Einstellungen
1. Installieren Sie das Plugin ([Liste der offiziellen Plugins und Pakete](/de/plugin_official)). Die Tabellen des Plugins `pmbl_connections`, `pmbl_links` und `pmbl_runs` werden angelegt.
2. Öffnen Sie „Backlog 連携“ (Backlog-Anbindung, `/plugins/exment_pm_backlog`) und klicken Sie auf [Verbindung hinzufügen]. Tragen Sie die URL des Backlog-Bereichs, den API-Schlüssel, den Projektschlüssel, das Projekt in Exment als Ziel und den Abstand ein (am Anfang 30 Minuten, mindestens 5 Minuten).
3. Ordnen Sie unter „Zuordnung“ Status, Typen, Prioritäten, Kategorien, Meilensteine, Abschlussgründe und Benutzer von Backlog denen von Exment zu. Sie können auch [Neu laden und fehlende Status, Typen, Kategorien und Meilensteine anlegen] verwenden. Benutzer werden über die E-Mail-Adresse zugeordnet. Wer nicht passt, wählen Sie auf der Seite.
4. Testen Sie mit [Jetzt synchronisieren] (bis zu 100 auf einmal). Wenn alles stimmt, schalten Sie „In festen Abständen automatisch übernehmen“ ein.

Ab Exment 7.3.0 können Sie eine Verbindung mit [In die Datensynchronisierung übertragen] in der Liste der Verbindungen in die [Datensynchronisierung](/de/sync) von Exment übertragen (nur einmal). Übertragene Verbindungen startet dann die Datensynchronisierung zu festen Zeiten.

Wenn Sie früher das Synchronisierungswerkzeug (backlog_sync) verwendet haben, können Sie state.json und mapping.json auf der Einstellungsseite übernehmen. Bereits übernommene Aufgaben, Kommentare und Anhänge werden nicht doppelt angelegt.

## Abstände und Start von Hand
- Es werden nur Aufgaben geholt, die sich seit dem letzten Lauf geändert haben. Pro Lauf bis zu 300 (mit [Jetzt synchronisieren] bis zu 100). Der Rest folgt beim nächsten Lauf.
- Dieselbe Verbindung läuft nie zweimal gleichzeitig (die Sperre wird nach 60 Minuten aufgehoben). Wenn Fehler sich wiederholen, wird der Abstand größer (höchstens 1 Tag).
- Sie können es auch mit einem Befehl starten.

```
php artisan exment:batch --name=ExmentPMBacklog                                  # Verbindungen, deren Zeit gekommen ist
php artisan exment:batch --name=ExmentPMBacklog --param1=<つながりの id> --param2=<件数>   # diese Verbindung jetzt (ID der Verbindung, Anzahl)
```

## Bei Konflikten und Löschungen
- Backlog ist maßgeblich. Aufgaben, Wiki und Dateien, die Sie in Exment geändert haben, werden durch den Inhalt aus Backlog überschrieben, wenn sie sich in Backlog ändern.
- Zuständige, die es in Exment nicht gibt oder die nicht Mitglied des Projekts sind, bleiben leer. Der Name bleibt unter „Bearbeiter in der Quelle“ erhalten.
- Wenn die übergeordnete Aufgabe nicht verknüpft werden kann (etwa in einem Projekt ohne untergeordnete Aufgaben), wird die Aufgabe ohne übergeordnete übernommen und das im Protokoll vermerkt.
- Einmal am Tag wird mit allen Aufgabennummern in Backlog verglichen.
  - Aufgaben, die in Backlog gelöscht wurden, werden in Exment nicht gelöscht, sondern markiert und mit einem Kommentar versehen.
  - Wenn eine Aufgabe in ein anderes Projekt verschoben wurde und es auch für dieses Projekt eine Verbindung gibt, wird die Aufgabe in Exment bei der nächsten Synchronisierung ebenfalls verschoben. Ohne Verbindung gibt es nur die Markierung und den Kommentar.
- Freigegebene Dateien und Pull Requests, die in Backlog verschwunden sind, bleiben in Exment erhalten.

## Anhalten und Protokolle
- Zum Anhalten schalten Sie bei der Verbindung „In festen Abständen automatisch übernehmen“ aus. Die übernommenen Aufgaben bleiben erhalten.
- Die Aufzeichnungen der letzten 200 Läufe bleiben erhalten und erscheinen auf der Einstellungsseite. Ein Fehler betrifft nur diese eine Aufgabe; sie wird beim nächsten Lauf erneut geholt.
- Wenn die Synchronisierung anfängt fehlzuschlagen und wenn sie wieder funktioniert, erhalten die Systemadministratoren einen Hinweis über die Glocke (nicht bei jedem einzelnen Fehler).

## Schlüssel und Berechtigungen
- Die Seite „Backlog 連携“ können nur Systemadministratoren nutzen.
- Sie brauchen einen API-Schlüssel von Backlog (die Person muss das Projekt sehen können). Der Schlüssel wird verschlüsselt gespeichert und erscheint weder auf Seiten noch in Aufzeichnungen, Protokollen oder Hinweisen.

## Häufige Fragen
| Problem | Was Sie prüfen |
| --- | --- |
| Es wird nicht automatisch übernommen | Ob „In festen Abständen automatisch übernehmen“ eingeschaltet ist. Ob die [Aufgabenplanung](/de/additional_task_schedule) läuft |
| Der Zuständige bleibt leer | Ob es in Exment einen Benutzer mit derselben E-Mail-Adresse wie der Backlog-Benutzer gibt. Ob er Mitglied des Projekts ist. Der Name steht unter „Bearbeiter in der Quelle“ |
| Wiki oder freigegebene Dateien kommen nicht an | Ob in den Einstellungen des Projekts in Exment „Wiki“ und „Dateien“ eingeschaltet sind |
| Was Sie in Exment ändern, wird zurückgesetzt | Weil Backlog maßgeblich ist. Ändern Sie in Exment erst, wenn der Umstieg fertig ist und die Übernahme angehalten wurde |

## Verwandte Themen
- [Projektverwaltung](/de/plugin_pm)
- [Datensynchronisierung](/de/sync)
