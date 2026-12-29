# Projektverwaltung (offizielles Plugin)

Die „Projektverwaltung“ ist ein **offizielles Plugin** für Exment. Kajitori entwickelt, testet und unterstützt es.  
Damit verwalten Sie Projekte und Tickets (Aufgaben) auf den Tabellen von Exment. Das Plugin ist kostenlos.  
Diese Seite richtet sich an Systemadministratoren, die die Projektverwaltung installieren und einrichten, und an alle, die Projekte voranbringen. Wenn Sie neu sind, lesen Sie in dieser Reihenfolge: [Installation](#installation) → [Erste Einstellungen](#erste-einstellungen) → [Bedienung](#bedienung).

- Quellcode und Beschreibung: [exceedone/exment-plugins (project-management)](https://github.com/exceedone/exment-plugins/tree/main/project-management)
- Lizenz: GPL-3.0 (wie Exment)
- Produktseite: [Projektverwaltung (exment.net)](https://exment.net/project-management/)
- Name in der Plugin-Liste: Exment Plugin PM (Projektverwaltung). Die ZIP-Datei und der interne Name heißen `ExmentPM` (bis 1.2.0 `PmPortal`, in 1.3.0 `ExmentPluginPM`).

![Dashboard der Projektverwaltung](../img/plugin_pm/pm_dashboard.png)

## Was es kann

| Funktion | Inhalt |
| --- | --- |
| Projekte | Jedes Projekt fasst Aufgaben, Board, Gantt-Diagramm, Wiki und Dateien zusammen. Es gibt drei Arten von Mitgliedern: Administratoren, Mitglieder und Betrachter (auf Basis der Rollengruppen von Exment). |
| Aufgaben | Liste (Filter und Schnellfilter), Baumanzeige von über- und untergeordneten Aufgaben, direktes Bearbeiten in der Liste, Massenaktualisierung, Anhänge. Der Text wird in Markdown geschrieben, und Bilder lassen sich einfügen. Nach dem Speichern werden Liste und Details an Ort und Stelle neu gezeichnet, ohne die ganze Seite neu zu laden (ab 1.6.5). Über- und untergeordnete Aufgaben können bis zu 5 Ebenen tief gehen (ab 1.7.18 / benötigt Exment 7.2.6). |
| Rollen an einer Aufgabe | Neben dem Zuständigen gibt es stellvertretende Zuständige, Verwalter und Reviewer sowie einen Schwierigkeitsgrad (leicht, normal, schwer). In den Details der Aufgabe steht auch, wer sie angelegt hat. Stellvertretende Zuständige, Verwalter und Reviewer erhalten wie der Zuständige die Hinweise auf Änderungen (ab 1.6.0). |
| Meilensteine | Verwaltung der Aufgaben je Meilenstein und ein Burndown-Diagramm. |
| Board und Gantt-Diagramm | Zeigt die Aufgaben auf einem Board nach Status oder in einem Gantt-Diagramm. |
| Wiki und Dateien | Die Unterlagen des Projekts werden über Wiki und Dateien geteilt. Der Tab „Dateien“ kann einen Arbeitsbereich des Dateiservers von Exment nutzen (ab 1.7.18 / benötigt Exment 7.2.6). |
| Word, Excel und PowerPoint | Mit „Anzeigen“ bei Dateien von Aufgaben, Kommentaren, Wiki und Projekt öffnen Sie die Datei auf der Seite, ohne sie herunterzuladen. Wer bearbeiten darf, kann sie dort auch bearbeiten und speichern (ab 1.7.0 und 1.7.1. Nötig sind [Groupware](https://github.com/exceedone/exment-plugins/tree/main/groupware) ab 0.4.0 und ein Browser mit WebGPU). Ohne Groupware werden die Dateien wie bisher heruntergeladen. |
| Kommentare | Zu einer Aufgabe lassen sich Kommentare schreiben. Sie können Benutzer nennen, die einen Hinweis bekommen sollen (Erwähnung), oder um eine Prüfung (Review) bitten. |
| Gelesen und ungelesen | Sie sehen, wer eine Aufgabe gelesen hat. Aufgaben, die Sie noch nicht angesehen haben, sind in der Liste farbig markiert. |
| Benachrichtigungen | Hinweise über die Glocke auf der Seite und E-Mails beim Anlegen einer Aufgabe, bei einem Kommentar und über die Schaltfläche „Per E-Mail benachrichtigen“. Die E-Mails werden mit den E-Mail-Einstellungen von Exment gesendet. Jede Person kann die Benachrichtigungen per E-Mail, per Teams oder beides erhalten (ab 1.7.18 / benötigt Exment 7.2.6). |
| Einstellungen | Unter ⚙ Einstellungen stehen die Einstellungen des Portals und die Aktualisierung der Datenstruktur. Systemadministratoren können die „Datenmigration“ nutzen: Projekte werden mit Kommentaren, Änderungsverlauf und Anhängen in eine ZIP-Datei exportiert und in ein anderes Exment importiert (zuerst nur prüfen, dann schreiben). Importierte Aufgaben zeigen auch Aufgabenschlüssel, URL und Ersteller der Quelle sowie die benutzerdefinierten Attribute (ab 1.5.0). |

## Für welche Unternehmen und Teams
- Teams, die Aufgaben (Tickets) auf mehrere Personen verteilen, etwa bei interner Systementwicklung, Webproduktion oder Einführungsprojekten.
- Unternehmen, die ihre Aufgabenlisten aus Backlog, Redmine oder Excel in Exment zusammenführen möchten (aus Backlog lassen sie sich übernehmen).
- Unternehmen, die die Daten der Aufgaben am selben Ort wie andere Tabellen von Exment (Kunden, Verkaufschancen, Anlagen usw.) sehen und auswerten möchten.

## Arbeitsablauf
```
Systemadministrator: in der Funktionsverwaltung installieren → Ersteinrichtung → Benutzer in Rollengruppen aufnehmen
Projektadministrator: Projekt anlegen → Mitglieder aufnehmen → Status, Typen und Meilensteine festlegen
Mitglieder: Aufgabe anlegen → übernehmen und auf dem Board voranbringen → Kommentar, um Prüfung bitten → abschließen
Alle: Hinweise über Glocke und E-Mail erhalten → Fortschritt im Gantt-Diagramm und Burndown ansehen
```

## Voraussetzungen
- Exment 7.0 oder neuer (PHP 8.2 oder neuer)
- Für die Benachrichtigung per E-Mail müssen die Einstellungen für den E-Mail-Versand von Exment eingerichtet sein ([Einstellungen für den E-Mail-Versand](/de/mailsend_setting)). Für die Hinweise über die Glocke ist keine Einstellung nötig.
- Die Seiten erscheinen in der Sprache des Exment-Benutzers (Japanisch, Englisch, Deutsch, Spanisch, Koreanisch, Vietnamesisch, Chinesisch (vereinfacht)).
- Skripte und Stile der Seiten liegen als Dateien unter `public/exment-pm/` und werden vom Browser ein Jahr lang zwischengespeichert (das Plugin schreibt eine `.htaccess` und eine `web.config`). Apache benötigt mod_headers oder mod_expires (Ubuntu: `sudo a2enmod headers && sudo systemctl reload apache2`). Bei nginx ergänzen Sie in der Serverkonfiguration `location /exment-pm/ { expires 1y; }`.

## Installation
※Ab Exment v7.2.1 wird die Projektverwaltung mit Exment ausgeliefert. Herunterladen und Hochladen sind nicht nötig. Klicken Sie unter „Administratoreinstellungen“ → „Funktionsverwaltung“ bei „Kostenlose offizielle Plugins“ auf „Verwenden (installieren)“. Machen Sie dann mit „[3. Ersteinrichtung](/de/plugin_pm?id=_3-ersteinrichtung)“ weiter. Direkt nach der Installation über die Funktionsverwaltung steht „Projektmanagement“ noch nicht im linken Menü (der Punkt erscheint nach der Ersteinrichtung). Einzelheiten stehen unter [Offizielle Plugins](/de/plugin_official).


### 1. Herunterladen
Laden Sie die neueste ZIP-Datei von den [Releases](https://github.com/exceedone/exment-plugins/releases) auf GitHub herunter. Entpacken Sie sie nicht.

- Die neueste Version ist `ExmentPM-(Version).zip` unter „ExmentPM-v(Version)“ in den [Releases](https://github.com/exceedone/exment-plugins/releases).

※Verwenden Sie nicht die grüne Schaltfläche „Code → Download ZIP“. Das ist die ZIP-Datei des ganzen Repositorys, und Exment kann sie nicht einlesen.

※Bei Exment SaaS (`*.exments.com`) müssen Sie nichts herunterladen. Lesen Sie [Bei Exment SaaS](/de/plugin_pm?id=bei-exment-saas).

### 2. Hochladen
- Melden Sie sich als Systemadministrator bei Exment an.
- Öffnen Sie „Administratoreinstellungen“ → „Plugin“, wählen Sie unter „Plugin hochladen“ die heruntergeladene ZIP-Datei und klicken Sie auf „Hochladen“. Einzelheiten stehen unter [Plugin](/de/plugin).

![Plugin hochladen](../img/plugin_pm/pm_upload.png)

- Wenn „ExmentPM“ in der Liste unten erscheint, ist das Hochladen fertig. Zu diesem Zeitpunkt gibt es noch keine Tabellen und kein Menü.

### 3. Ersteinrichtung
- Öffnen Sie als Systemadministrator `/plugins/exment_pm` (bei Websites mit „/admin“ in der URL: `/admin/plugins/exment_pm`).
- Die Seite „Ersteinrichtung“ erscheint. Prüfen Sie die Liste der Tabellen, die angelegt werden, und klicken Sie auf „Tabellen erstellen“.

![Ersteinrichtung](../img/plugin_pm/pm_setup.png)

- Wenn es schon eine Tabelle mit demselben Namen gibt, wird sie rot angezeigt. Mit „Präfix für Tabellennamen“ (Beispiel: `pm2_`) legen Sie die Tabellen unter anderen Namen an. Die Namen auf den Seiten ändern sich nicht.
- Am Ende öffnet sich das Dashboard der Projektverwaltung. Im linken Menü kommt ein Punkt „Projektmanagement“ dazu (ab 1.4.1). Normalerweise öffnen Sie das Plugin von dort.
- Die Ersteinrichtung legt auch Folgendes an.
    - Rollengruppen: Gruppe der Projektadministratoren, Gruppe der Projektmitglieder, Gruppe der Projektbetrachter
    - Benachrichtigung: Benachrichtigung bei Erstellung/Aktualisierung von Tickets (Glocke)
    - Prioritäten (Dringend, Hoch, Normal, Niedrig) und Abschlussgründe (Behoben, Wird nicht behoben, Ungültig, Duplikat, Nicht reproduzierbar, Zurückgestellt)

※Die Ersteinrichtung kann nur ein Systemadministrator ausführen.  
※Beispielprojekte und Beispielaufgaben werden nicht angelegt.

## Erste Einstellungen

Beim ersten Mal richten Sie das Plugin in dieser Reihenfolge ein.

1. Die Benutzer in Rollengruppen aufnehmen
2. Ein Projekt anlegen
3. Mitglieder in das Projekt aufnehmen
4. Status, Typen usw. an das Projekt anpassen (sie lassen sich auch unverändert verwenden)
5. Die Benachrichtigungen prüfen

### 1. Die Benutzer in Rollengruppen aufnehmen
Wer die Projektverwaltung nutzt, muss in einer der Rollengruppen sein. Wer in keiner ist, sieht „Projektmanagement“ nicht im Menü, und beim Öffnen erscheint „Sie haben keine Berechtigung.“. Systemadministratoren können das Plugin auch ohne Rollengruppe nutzen.

Nehmen Sie unter „Administratoreinstellungen“ → „Rollengruppe“ Benutzer oder Organisationen in die folgenden Gruppen auf, die die Ersteinrichtung angelegt hat. Einzelheiten stehen unter [Rollengruppe](/de/role_group).

| Rollengruppe | Name (alphanumerisch) | Was sie erlaubt |
| --- | --- | --- |
| Gruppe der Projektadministratoren | `pm_admin_group` | Alle Projekte und Aufgaben ansehen und ändern. Auch die Listen der Status, Typen, Prioritäten usw. lassen sich ändern. |
| Gruppe der Projektmitglieder | `pm_member_group` | In den Projekten, an denen sie teilnehmen, Aufgaben hinzufügen und bearbeiten. |
| Gruppe der Projektbetrachter | `pm_viewer_group` | Die Projekte, an denen sie teilnehmen, nur ansehen. |

![Rollengruppen](../img/plugin_pm/pm_role_group.png)

※Die Aufnahme in eine Rollengruppe allein macht noch kein Projekt sichtbar. Führen Sie auch „3. Mitglieder in das Projekt aufnehmen“ aus.

### 2. Ein Projekt anlegen
- Klicken Sie im Dashboard der Projektverwaltung auf „＋Projekt hinzufügen“. Der Punkt steht auch im Menü „Projekte“ oben auf der Seite.
- Geben Sie „Projektname“ und „Projektschlüssel“ ein und klicken Sie auf „Erstellen“.
    - Der Projektschlüssel steht vor den Nummern der Aufgaben (Beispiel: `WEB` ergibt `WEB-1`). Er beginnt mit einem Großbuchstaben, besteht nur aus Großbuchstaben, Ziffern und `_` und hat höchstens 32 Zeichen.
    - Mit „Übergeordnetes Projekt“ ordnen Sie Projekte in einer Hierarchie an.

![Projekt hinzufügen](../img/plugin_pm/pm_project_add.png)

- Nach dem Anlegen öffnet sich der Tab „Einstellungen“ des Projekts. Wer das Projekt angelegt hat, wird Projektleiter (Verantwortlicher).

※Ein Projekt kann anlegen, wer der Tabelle der Projekte Daten hinzufügen darf (Systemadministratoren, die Gruppe der Projektadministratoren usw.).

### 3. Mitglieder in das Projekt aufnehmen
Legen Sie im Tab „Einstellungen“ des Projekts → „Beteiligte“ fest, wer teilnimmt, und klicken Sie auf „Speichern“.

| Feld | Inhalt |
| --- | --- |
| Projektleiter | Der Verantwortliche des Projekts. Kann Aufgaben hinzufügen und bearbeiten und die Einstellungen des Projekts ändern. |
| Mitglieder (Bearbeiten) | Können Aufgaben hinzufügen und bearbeiten. |
| Leser (Anzeigen) | Können nur ansehen. |
| Mitgliedsorganisationen (bearbeiten), Betrachterorganisationen (ansehen) | Wenn Sie eine Organisation (ein Team) eintragen, nehmen alle Personen dieser Organisation mit denselben Rechten teil. |

![Beteiligte](../img/plugin_pm/pm_members.png)

- Wer aus der Liste entfernt wird, kann das Projekt (mit Aufgaben und Wiki) ab dem Speichern nicht mehr öffnen.
- Systemadministratoren und die Gruppe der Projektadministratoren können alle Projekte öffnen, auch wenn sie nicht in dieser Liste stehen.
- Die Einstellungen des Projekts können der Projektleiter und die Gruppe der Projektadministratoren ändern (und Systemadministratoren).

### 4. Listen für Status, Typen usw. (Stammdaten)
Die Listen der Felder, die in Aufgaben gewählt werden, lassen sich unverändert verwenden. Sie können Namen, Farben und Reihenfolge an das Projekt anpassen.

| Liste | Gilt für | Wo man sie ändert | Anfangswerte |
| --- | --- | --- | --- |
| Status | je Projekt | „Einstellungen“ → „Status“ des Projekts | Offen, In Bearbeitung, In Prüfung, Gelöst, Erledigt |
| Typ | je Projekt | „Einstellungen“ → „Tickettypen“ des Projekts | Aufgabe, Fehler, Anfrage, Verbesserung, Sonstiges |
| Kategorie | je Projekt | „Einstellungen“ → „Kategorien“ des Projekts | (keine) |
| Meilenstein | je Projekt | „Einstellungen“ → „Meilensteine“ des Projekts | (keine) |
| Priorität | für alle Projekte gemeinsam | ⚙ Einstellungen des Projektmanagements → „Ticketoptionen“ | Dringend, Hoch, Normal, Niedrig |
| Abschlussgrund | für alle Projekte gemeinsam | ⚙ Einstellungen des Projektmanagements → „Ticketoptionen“ | Behoben, Wird nicht behoben, Ungültig, Duplikat, Nicht reproduzierbar, Zurückgestellt |

- Wenn bei einem Status „Gilt als erledigt“ angekreuzt ist, zählen Aufgaben mit diesem Status im Burndown und bei der Prüfung auf Fristüberschreitung als „abgeschlossen“.
- Zeilen, die verwendet werden, lassen sich nicht löschen.

![Liste der Status](../img/plugin_pm/pm_status.png)

Die **⚙ Einstellungen des Projektmanagements** öffnen Sie über „⚙ Einstellungen“ oben rechts auf den Seiten der Projektverwaltung. Dort stehen die Einstellungen, die für alle Projekte gemeinsam gelten. Nur Systemadministratoren können die Seite öffnen (andere sehen „⚙ Einstellungen“ nicht).

![Einstellungen der Projektverwaltung](../img/plugin_pm/pm_settings.png)

### 5. Benachrichtigungen
Es gibt zwei Arten von Benachrichtigungen: die Glocke oben rechts auf der Seite und E-Mails.

**Glocke (kommt an, ohne dass Sie etwas tun)**
- Wenn eine Aufgabe angelegt oder aktualisiert wird oder einen Kommentar erhält, geht ein Hinweis an den Zuständigen, an die Personen unter „Zu benachrichtigende Benutzer“ und an die Person, die die Aufgabe angelegt hat. Wer die Änderung selbst gemacht hat, erhält keinen Hinweis.
- Einen Hinweis erhalten auch die Personen, die beim Schreiben eines Kommentars unter „Zu benachrichtigende Benutzer“ gewählt wurden, und alle, die die Aufgabe beobachten („Beobachten“).
- Wenn Sie in einem Kommentar `@` und den Namen eines Mitglieds schreiben, erhält diese Person einen Hinweis (Erwähnung).
- Wenn Sie „Prüfung anfordern“ ankreuzen, erhalten die gewählten Personen den Hinweis „[Prüfanfrage]“. Wenn die Person auf „Geprüft“ klickt, erhält der Verfasser des Kommentars einen Hinweis.
- Wer die Aufgabe nicht sehen darf, erhält nichts.

![Kommentar und zu benachrichtigende Personen](../img/plugin_pm/pm_comment.png)

![Hinweise der Glocke](../img/plugin_pm/pm_bell.png)

**E-Mail (wählen Sie beim Senden)**  
E-Mails werden nicht automatisch gesendet. Sie senden sie auf einem der folgenden Wege.
- Kreuzen Sie beim Anlegen einer Aufgabe oder eines Kommentars „Auch per E-Mail benachrichtigen“ an. Wer den Hinweis der Glocke erhält, bekommt denselben Inhalt auch per E-Mail.
- Wählen Sie auf der Seite der Aufgabe unter „…Mehr“ → „Per E-Mail benachrichtigen“ die Empfänger und klicken Sie auf „Senden“. Gesendet wird nur an Personen, die die Aufgabe sehen dürfen. Die E-Mail enthält einen Auszug des Textes und einen Link zur Aufgabe.

![Per E-Mail benachrichtigen](../img/plugin_pm/pm_mail.png)

- E-Mails werden mit den Einstellungen für den E-Mail-Versand von Exment gesendet. Richten Sie zuerst die [Einstellungen für den E-Mail-Versand](/de/mailsend_setting) ein.
- An Benutzer ohne E-Mail-Adresse wird nicht gesendet.
- Die Glocken-Benachrichtigung „Benachrichtigung bei Erstellung/Aktualisierung von Tickets“ sehen Sie auf der Seite der [Benachrichtigungseinstellungen](/de/notify) von Exment.

### 6. Anbindung von KI und Git (nur wenn Sie sie nutzen)
Beide sind am Anfang ausgeschaltet. Die Projektverwaltung lässt sich auch ohne sie ganz normal verwenden.

**Automatisches Ausfüllen mit KI**  
Auf der Seite der Aufgabe erscheint die Schaltfläche „Mit KI automatisch ausfüllen“. Ein Klick füllt die leeren Felder „Tickettyp“, „Kategorie“ und „Priorität“ mit KI aus. Vor dem Speichern kann ein Mensch die Werte prüfen und ändern.
- Als KI wird TypeSafe verwendet (ein externer Dienst). Betreff und Einzelheiten der Aufgabe werden an die Server von TypeSafe gesendet. E-Mail-Adressen und Telefonnummern werden vor dem Senden verdeckt.
- Ein Systemadministrator trägt den API-Schlüssel unter „Administratoreinstellungen“ → „Plugin“ → Einstellungsseite von „Exment Plugin PM“ im Bereich „KI-Autofill (TypeSafe)“ ein (wenn es die Umgebungsvariable `TYPESAFE_KEY` des Servers gibt, wird diese verwendet).
- Kreuzen Sie in „Einstellungen“ → „KI-Autofill“ des Projekts „KI-Autofill verwenden“ an und speichern Sie. Mit „Verbindung testen“ prüfen Sie, ob die Verbindung funktioniert.
- Wenn „Auch den Bearbeiter automatisch ausfüllen“ eingeschaltet ist, wird auch ein leerer Zuständiger eingetragen. Den Zuständigen wählt nicht die KI, sondern eine Regel (der Standardzuständige der Kategorie, sonst das Mitglied mit den wenigsten offenen Aufgaben).

![Automatisches Ausfüllen mit KI (Einstellungen des Projekts)](../img/plugin_pm/pm_ai.png)

![Automatisches Ausfüllen mit KI (Einstellungen des Plugins)](../img/plugin_pm/pm_ai_plugin.png)

**Git-Repository**  
Für jedes Projekt können Sie ein Git-Repository (Gitea oder Forgejo) anlegen lassen und nutzen.
- Der Administrator des Servers stellt die Verbindung zum Git-Server in den Umgebungsvariablen des Servers ein (`PMPORTAL_GIT_PROVIDER`, `PMPORTAL_GIT_API_URL`, `PMPORTAL_GIT_API_TOKEN` usw.). Auf den Seiten lässt sich das nicht einstellen.
- Klicken Sie in „Einstellungen“ → „Git-Repository“ des Projekts auf „Git aktivieren“. Der Projektleiter gibt „Repository-Name“ ein und klickt auf „Repository anfordern“. Wenn kein Git-Server eingestellt ist, bleibt die Anforderung bei „Ausstehend“.
- Wenn das Repository angelegt ist, klickt jede Person selbst auf „HTTP-Klonpasswort ausstellen“ und erhält ein Passwort. Das Passwort wird nur einmal angezeigt.

![Git-Repository](../img/plugin_pm/pm_git.png)

## Bedienung
Dieser Abschnitt beschreibt die Seiten von 1.7.18. Wenn Sie ein Projekt öffnen, erscheinen die Tabs „Start“, „Board“, „Tickets“, „Gantt-Diagramm“, „Burndown“, „Wiki“, „Dateien“ und „Einstellungen“. Wiki, Dateien, Diagramme (Gantt-Diagramm und Burndown) und über- und untergeordnete Aufgaben lassen sich im Projekt unter „Einstellungen“ → „Aktivierte Funktionen“ ausschalten. Dabei wird nur der Tab ausgeblendet. Es werden keine Daten gelöscht.

### Aufgaben
**Die Liste (Tab „Tickets“)**
- In der oberen Zeile filtern Sie nach Status („Alle“, „Nicht erledigt“ und die Status des Projekts, jeweils mit Anzahl).
- Mit den Schnellfiltern darunter grenzen Sie ein auf überfällig, heute, morgen, von mir angelegt, beobachtet, ungelesen und wartet auf Prüfung.
- Sie können auch nach Stichwort, Zuständigem, Typ, Meilenstein, Kategorie, gelesen oder ungelesen, Priorität und eigenen Aufgaben filtern. Mit „Filter speichern“ öffnet sich die Liste beim nächsten Mal mit denselben Bedingungen. Unter „Gespeicherte Filter“ können Sie Bedingungen auch mit einem Namen ablegen.
- „CSV“ lädt alle gefilterten Aufgaben herunter.
- Wenn Sie Zeilen wählen, ändern Sie sie gemeinsam („Massenaktualisierung“). Sie können auch direkt in der Liste bearbeiten.
- Aufgaben, die vor 30 Tagen oder länger abgeschlossen wurden, werden in der Liste ausgeblendet (Archiv). Mit „Anzeigen“ erscheinen sie wieder.

**Eine Aufgabe anlegen**
- Legen Sie Aufgaben über „Ticket hinzufügen“ oben an. Die Nummer einer Aufgabe besteht aus Projektschlüssel und Nummer (Beispiel: `WEB-1`).

**Text, Kommentare und Anhänge**
- Text und Kommentare schreiben Sie nach der „Formatierungsregel“ des Projekts (Markdown oder Backlog-Notation, am Anfang Markdown). Es gibt Schaltflächen für Überschriften, Fettdruck, Listen, Checklisten, Tabellen, Links und mehr sowie „Vorschau“.
- Ein Bild, das Sie mit `Ctrl+V` einfügen, wird direkt angehängt. Dateien hängen Sie per Ablegen oder mit „Datei anhängen“ an.
- Kommentare schreiben Sie unten auf der Seite der Aufgabe unter „Kommentar hinzufügen“. Zusammen mit dem Kommentar können Sie unter dem Kommentarfeld den „Status“ ändern. Wenn Sie „Auch andere Felder ändern“ öffnen, können Sie auch andere Felder ändern. Mit `Ctrl+Enter` speichern Sie.
- Mit `@` wählen Sie ein Mitglied, mit `#` eine Aufgabe und mit `~` einen Anhang und fügen ihn ein.
- „Kommentare und Änderungsverlauf“ lässt sich auf „Nur Kommentare“ umschalten.

**Gelesen und ungelesen**
- Aufgaben, die Sie noch nicht gelesen haben, erscheinen in der Liste als ungelesen (fett). Wenn Sie eine Aufgabe öffnen, gilt sie als gelesen. Mit einem Rechtsklick auf eine Zeile setzen Sie sie von Hand auf gelesen oder ungelesen. In der Aufgabe sehen Sie, wer sie gelesen hat.
- Ab 1.7.18: Eine Aufgabe, die Sie aus der Liste geöffnet haben, bleibt gelesen, wenn Sie zur Liste zurückgehen. Was Sie markiert haben (geöffnet oder von Hand gesetzt), bleibt eine Minute lang erhalten, auch wenn die Liste aktualisiert wird. Danach zählt wieder die Antwort des Servers.

### Über- und untergeordnete Aufgaben
- Klicken Sie beim Bearbeiten einer Aufgabe auf „Übergeordnetes Ticket festlegen“, suchen Sie nach Schlüssel oder Betreff und wählen Sie die Aufgabe. Über „Untergeordnetes Ticket hinzufügen“ auf der Seite der Aufgabe legen Sie auch welche an.
- Auf der Seite der übergeordneten Aufgabe erscheint der Bereich „Untergeordnete Tickets“. Dort sehen Sie, wie viele abgeschlossen sind. Auch der „Baum“ der Liste ordnet sie nach über- und untergeordnet.
- Übergeordnet kann nur eine Aufgabe desselben Projekts sein.
- Über- und untergeordnete Aufgaben können bis zu **5 Ebenen** tief gehen (eine Aufgabe, ihre untergeordnete Aufgabe, deren untergeordnete Aufgabe ...) (ab 1.7.18 / benötigt Exment 7.2.6). Vorher gab es nur eine Ebene.
- Die Zahl der Ebenen lässt sich in den Plugin-Einstellungen ändern: unter „Tickets“ → „Ebenen der Vorgänge“, von 2 bis 10. Der Anfangswert ist 5.
- Eine übergeordnete Aufgabe wird nur in zwei Fällen abgelehnt: wenn eine Schleife entstünde (eine Aufgabe unter ihrer eigenen untergeordneten Aufgabe) oder wenn die Aufgabe (oder die tiefste Aufgabe darunter) tiefer als die Zahl der Ebenen läge. Die Meldung sagt, welcher Fall es ist. Die Auswahl der übergeordneten Aufgabe zeigt nur Aufgaben, die gewählt werden können.
- Eine Aufgabe mit untergeordneten Aufgaben kann unter eine andere Aufgabe desselben Projekts verschoben werden. Ihre untergeordneten Aufgaben gehen mit (nur solange sie in die Zahl der Ebenen passen). In ein anderes Projekt kann sie wie bisher nicht verschoben werden.
- Wenn Sie die Zahl der Ebenen verringern, bleiben bereits tiefere Aufgaben, wie sie sind. Geprüft wird nur, wenn eine neue übergeordnete Aufgabe gesetzt wird.
- Der „Baum“ der Liste zeigt alle Ebenen (Einrücken, Auf- und Zuklappen). Eine Aufgabe mit untergeordneten Aufgaben zeigt neben ihrem eigenen Fortschritt „Fortschritt der Unteraufgaben“ N %. Das ist der Durchschnitt des Fortschritts der Aufgaben darunter, die selbst keine untergeordneten haben (abgeschlossen zählt 100 %). Das ist nur eine Anzeige und wird nicht gespeichert.
- Das Gantt-Diagramm zeigt die tieferen Ebenen mit Exment 7.2.6 eingerückt. Das Board bleibt unverändert (eine Karte zeigt ihre übergeordnete Aufgabe).
- Eine Aufgabe mit untergeordneten Aufgaben lässt sich weder löschen noch in ein anderes Projekt verschieben. Entfernen Sie zuerst bei den untergeordneten Aufgaben die übergeordnete.
- Wenn im Projekt „Über- und untergeordnete Tickets“ ausgeschaltet ist, lässt sich keine übergeordnete Aufgabe festlegen.

### Board, Gantt-Diagramm, Meilensteine und Burndown
- **Board**: Die Aufgaben stehen in einer Spalte je Status. Wenn Sie eine Karte ziehen, ändert sich der Status. Die Spalten entstehen aus der Liste der Status des Projekts. Verwendet wird die [Kanban-Ansicht](/de/view_kanban) von Exment.
- **Gantt-Diagramm**: Ein Balken reicht vom Startdatum bis zum Fälligkeitsdatum. Die Farbe zeigt den Status, der Fortschritt den Fortschrittsgrad. Gruppiert wird nach Meilenstein. Verwendet wird die [Gantt-Diagramm-Ansicht](/de/view_gantt) von Exment.
- Board und Gantt-Diagramm verwenden die Ansichten der Aufgaben, die die Ersteinrichtung anlegt („Kanban (nach Status)“ und „Gantt-Diagramm“). Wenn eine Ansicht gelöscht wird, zeigt der Tab, wie Sie sie anlegen.
- **Meilensteine**: Legen Sie sie im Projekt unter „Einstellungen“ → „Meilensteine“ an und setzen Sie sie bei Aufgaben. Unter „Start“ stehen die verbleibenden Tage je Meilenstein.
- **Burndown**: Wenn Sie einen Meilenstein wählen, sehen Sie die Zahl der offenen Aufgaben als Planlinie, Ist-Linie und Prognose. Sie sehen auch, ob das jetzige Tempo für die Frist reicht. Ohne Aufgaben mit Meilenstein erscheint nichts. Als abgeschlossen zählen Status mit „Gilt als erledigt“.

### Benachrichtigungen
- Zu Glocke und E-Mail lesen Sie oben „5. Benachrichtigungen“. Die Glocke kommt an, ohne dass Sie etwas tun. E-Mails senden Sie mit „Auch per E-Mail benachrichtigen“ oder „Per E-Mail benachrichtigen“.
- **Auch per E-Mail oder Teams (für jede Person)** (ab 1.7.18; Teams benötigt Exment 7.2.6): Unter „Benachrichtigungen“ in der oberen Leiste des Portals wählt jede Person selbst, ob sie die Hinweise zu Aufgaben (neue Aufgabe, Änderung, Kommentar) zusätzlich zur Glocke per E-Mail, per Teams oder beides erhält. Für Personen, die noch nichts gewählt haben, gilt die Plugin-Einstellung „Standard-Empfangsart“ (am Anfang nur die Glocke).
- E-Mail und Teams sehen gleich aus: der Titel mit dem Aufgabenschlüssel in Fett (Ein Vorgang wurde aktualisiert (KEY)), der Link zur Aufgabe, der Betreff und die Änderungen als nummerierte Liste. Die E-Mail ist je nach E-Mail-Einstellung von Exment HTML (mit Textteil) oder reiner Text. „Auch per E-Mail benachrichtigen“ sendet wie bisher an alle, die die Glocke erhalten, im selben Layout.
- Für Teams ist Exment 7.2.6 oder neuer nötig. Schalten Sie in der [Funktionsverwaltung](/de/feature) „Teams-Benachrichtigungen (persönlicher Chat)“ ein und tragen Sie in den Systemeinstellungen die Adresse des Teams-Workflows ein (siehe „[Benachrichtigung im persönlichen Teams-Chat](/de/notify_teams)“). Bei einem älteren Exment gibt es nur E-Mail.

### Dateien und Wiki
- **Dateien**: Die Anhänge von Aufgaben, Wiki und Projekt stehen in einer Liste (Name, geändert von, geändert am, Ort). Dateien, die Sie hier ablegen, werden als Anhänge des Projekts gespeichert.
- **Arbeitsbereich des Dateiservers** (ab 1.7.18 / benötigt Exment 7.2.6): Im Tab „Dateien“ können Sie statt der Anhangsliste den Arbeitsbereich des Projekts nutzen. Das ist der [Dateiserver](/de/file_server) von Exment (Ordner, Hochladen, Freigabelinks, Versionen, Suche, Link kopieren, in Office öffnen). Er wird erst genutzt, wenn ein Systemadministrator in der [Funktionsverwaltung](/de/feature) „Dateien der Projektverwaltung (Dateiserver)“ einschaltet. Voraussetzung ist, dass der Dateiserver verfügbar ist.
- Der Administrator des Projekts legt im Projekt unter „Einstellungen“ → „Dateiserver“ einen Arbeitsbereich an oder wählt einen, den er selbst verwaltet. Ein Projekt hat einen Arbeitsbereich. Auf Websites, auf denen nur Systemadministratoren Arbeitsbereiche anlegen dürfen, legt ein Systemadministrator ihn an und gibt dem Projektadministrator das Verwaltungsrecht. Der Projektadministrator wählt ihn dann aus.
- Die obersten Berechtigungen folgen dem Projekt: Administratoren verwalten, Mitglieder und Mitgliedsorganisationen bearbeiten, Betrachter und Betrachterorganisationen sehen nur. Sie werden bei jeder Änderung der Personen des Projekts neu gesetzt. Mit der Schaltfläche „Rechte erneut an das Projekt anpassen“ setzen Sie sie ebenfalls neu. Berechtigungen, die im Dateiserver einzeln an Ordnern gesetzt wurden, bleiben erhalten.
- Der Tab zeigt die Seite des Dateiservers direkt. Mit „Im Dateiserver öffnen“ öffnen Sie sie groß. Die Anhänge von Aufgaben, Wiki und Projekt stehen wie bisher darunter und werden nicht verschoben. Wenn Sie die Verknüpfung lösen, bleiben Arbeitsbereich und Dateien erhalten.
- Word, Excel und PowerPoint öffnen Sie mit „Anzeigen“, wenn [Groupware](https://github.com/exceedone/exment-plugins/tree/main/groupware) installiert ist (lesen Sie die Tabelle unter „Was es kann“).
- **Wiki**: Seiten des Projekts legen Sie mit „Hinzufügen“ an. Seiten mit einer übergeordneten Seite stehen in der Liste links als Baum unter dieser Seite. Es gibt „Bearbeiten“, „Verlauf“ und „Anhänge“, und Sie können Tags setzen.

### Aus Backlog übernehmen (ExmentPMBacklog)
Mit dem getrennten Plugin „Exment Plugin PM Backlog 連携“ (`ExmentPMBacklog`) werden Aufgaben, Kommentare, Anhänge, Wiki, freigegebene Dateien und Pull Requests eines Backlog-Projekts in festen Abständen in ein Projekt der Projektverwaltung übernommen. Backlog ist maßgeblich, und die Richtung geht nur von Backlog zu Exment. Einstellungen, Richtung, Abstand, Verhalten beim Löschen und das Anhalten stehen unter [Übernahme aus Backlog](/de/plugin_pm_backlog).

## Aktualisierung
- Laden Sie die ZIP-Datei der neuen Version herunter und laden Sie sie wie bei der Installation hoch. Das Plugin wird ersetzt, die Daten bleiben erhalten.
- Öffnen Sie als Systemadministrator „⚙ Einstellungen“ in der Projektverwaltung und sehen Sie unter „Aktualisierung der Datenstruktur“ nach. Wenn eine Aktualisierung nötig ist, sehen nur Administratoren oben auf der Seite „Aktualisierung der Datenstruktur verfügbar“ (ab 1.6.4). Ein Klick darauf öffnet die Einstellungsseite.
    - Bei „Die Struktur ist bereits auf dem neuesten Stand.“ müssen Sie nichts tun.
    - Bei „Eine Aktualisierung der Datenstruktur ist erforderlich.“ sichern Sie die Datenbank und klicken dann auf „Aktualisierung ausführen“. Diese Aktualisierung lässt sich nicht rückgängig machen.

![Aktualisierung der Datenstruktur](../img/plugin_pm/pm_upgrade.png)

- Wenn Sie das Plugin ab Exment v7.2.1 über die „Funktionsverwaltung“ installiert haben, erscheint dort ein Hinweis, sobald es eine neue Version gibt. Mit „Auf diese Version aktualisieren“ aktualisieren Sie. Wenn etwas nicht funktioniert, kehren Sie mit „Zurück zur vorherigen Version (○○)“ zurück ([Liste der offiziellen Plugins und Pakete](/de/plugin_official)). Nachdem die Aktualisierung der Datenstruktur ausgeführt wurde, lässt sich die Struktur nicht zurücksetzen.

※Bei Exment SaaS lesen Sie auch [Bei Exment SaaS](/de/plugin_pm?id=bei-exment-saas).

### Wechsel auf 1.4.0 (wenn PmPortal oder ExmentPluginPM installiert ist)
Mit 1.4.0 wurde der interne Name zu `ExmentPM` und die Adresse zu `/plugins/exment_pm`. In einem Exment, in dem schon PmPortal (bis 1.2.0) oder ExmentPluginPM (1.3.0) installiert ist, bricht das Hochladen der ZIP-Datei mit „Die UUID existiert, aber der Plugin-Name ist falsch“ ab. Führen Sie einmal die Schritte unter [„Moving to ExmentPM“ in der README](https://github.com/exceedone/exment-plugins/blob/main/project-management/README.md#moving-to-exmentpm-from-pmportal-or-exmentpluginpm--exmentpm-への移行) aus. Links und Lesezeichen zur alten Adresse (`/plugins/pm_portal/...`) lassen sich danach nicht mehr öffnen.

※Bei Exment SaaS erledigt das der Betreiber für alle. Die Nutzer müssen nichts tun.

※Seit v1.2.0 ist die Datenmigration Teil dieses Plugins. Wenn Sie mit einer älteren Version das Plugin für die Datenmigration getrennt installiert hatten, können Sie es nach der Aktualisierung unter „Administratoreinstellungen“ → „Plugin“ löschen.

## Umzug aus einem anderen Exment
Sie können Projekte mit Aufgaben, Wiki, Kommentaren, Änderungsverlauf und Anhängen in ein anderes Exment übertragen.  
Dazu nutzen Sie die „Datenmigration“ unter „⚙ Einstellungen des Projektmanagements“ sowohl in der Quelle als auch im Ziel. **Nur Systemadministratoren** können sie nutzen.

![Datenmigration](../img/plugin_pm/pm_migrate.png)

### Bevor Sie anfangen
- Installieren Sie dieses Plugin in der Quelle und im Ziel und schließen Sie die Ersteinrichtung ab. Verwenden Sie möglichst dieselbe Version.
- Im Ziel müssen die Tabellen für Projekte, Aufgaben, Wiki, Meilensteine, Kategorien usw. **leer** sein (weil die Nummern unverändert übernommen werden). Gedacht ist dies für den Umzug in ein neu vorbereitetes Exment.
- Legen Sie die Benutzer im Ziel vorher an.
- Als Datenbank werden nur MySQL und MariaDB unterstützt.
- Sichern Sie die Datenbank des Ziels.

### 1. Exportieren (in der Quelle ausführen)
- Kreuzen Sie die Projekte an, die Sie übertragen möchten. Bei über- und untergeordneten Projekten wählen Sie auch das übergeordnete Projekt.
- Ein Klick auf „ZIP exportieren“ lädt `pm-migrate-日付-時刻.zip` herunter (Datum und Uhrzeit).
- Git-Passwörter und die Aufzeichnungen der KI werden nicht exportiert.

### 2. Importieren (im Ziel ausführen)
1. Wählen Sie unter „Migrationsdatei (ZIP)“ die exportierte ZIP-Datei.
2. Schreiben Sie in „Benutzerzuordnung“, welcher Benutzer des Ziels jedem Benutzer der Quelle entspricht. Schreiben Sie eine Person pro Zeile in der Form `alter Benutzercode=neuer Benutzercode`. Eine Zeile `*=Benutzercode` gilt für alle, die nicht aufgeführt sind.
    ```
    yamada=t.yamada
    sato=h.sato
    *=admin
    ```
    Zuständige, Mitglieder, Verfasser von Kommentaren, Ausführende im Änderungsverlauf usw. werden damit ersetzt. Ein Benutzercode, den es im Ziel nicht gibt, führt zu einem Fehler.
3. Wählen Sie unter „Stammdaten (Status, Tickettypen, Prioritäten, Lösungen)“, was passiert, wenn es im Ziel Zeilen mit anderem Inhalt gibt.
    - Abbrechen, wenn das Ziel Zeilen mit abweichendem Inhalt enthält (Anfangswert)
    - Die Zeilen im Ziel löschen und durch den Inhalt der Quelle ersetzen
4. Klicken Sie auf „Nur prüfen (kein Schreiben)“. Es erscheinen die Zahl der Zeilen, die geschrieben würden, sowie Fehler und Warnungen.
5. Wenn alles in Ordnung ist, kreuzen Sie „Ich habe die Datenbank des Ziels gesichert und … bestätigt“ an und klicken auf „Ausführen (Daten schreiben)“.
    - Bei einem Fehler wird nichts geschrieben.
    - Wenn der Vorgang unterwegs fehlschlägt, wird alles zurückgenommen.

※Ein `@Benutzername` im Text von Kommentaren wird nicht umgeschrieben.  
※Berechtigungen von Organisationen werden nicht übertragen. Prüfen Sie im Ziel „Beteiligte“ des Projekts.

## Bei Exment SaaS
Bei Exment SaaS (`*.exments.com`) sind Herunterladen und Hochladen der ZIP-Datei nicht nötig.

1. Der Systemadministrator des Mandanten klickt unter „Administratoreinstellungen“ → „[Funktionsverwaltung](/de/feature)“ bei „Kostenlose offizielle Plugins“ für die Projektverwaltung auf „Verwenden (installieren)“. Installation und Ersteinrichtung (Anlegen der Tabellen) laufen automatisch.
2. Öffnen Sie im linken Menü „Projektmanagement“ (`/plugins/exment_pm`). Danach geht es weiter wie unter [Erste Einstellungen](/de/plugin_pm?id=erste-einstellungen).

- Die Adresse ist `https://(Mandantenname).exments.com/plugins/exment_pm` (ohne `/admin`).
- Neue Versionen spielt der Betreiber ein. Dabei führt der Betreiber auch die Aktualisierung der Datenstruktur aus. Der Administrator des Mandanten muss nicht auf „Aktualisierung ausführen“ klicken.

## Häufige Fragen und Stolperstellen

### „Projektmanagement“ steht nicht im Menü, oder es erscheint „Sie haben keine Berechtigung.“
Der Benutzer ist in keiner Rollengruppe der Projektverwaltung. Ein Systemadministrator nimmt ihn unter „Administratoreinstellungen“ → „Rollengruppe“ in eine der Gruppen Gruppe der Projektadministratoren, Gruppe der Projektmitglieder oder Gruppe der Projektbetrachter auf ([Die Benutzer in Rollengruppen aufnehmen](/de/plugin_pm?id=_1-die-benutzer-in-rollengruppen-aufnehmen)).

### Die Seite öffnet sich, aber das Projekt erscheint nicht
Der Benutzer steht nicht unter „Beteiligte“ des Projekts. Der Projektleiter oder ein Systemadministrator trägt ihn unter „Einstellungen“ → „Beteiligte“ ein und speichert.

### „Projektmanagement“ steht zweimal im Menü
Bei einer Neuinstallation bis 1.4.0 wurde auch ein Ordner „Projektmanagement“ angelegt, der die Tabellen dahinter öffnet (Projekte, Aufgaben, Meilensteine, Kategorien). Wenn Sie auf 1.4.1 aktualisieren und „Aktualisierung der Datenstruktur“ ausführen, werden dieser Ordner und die Menüpunkte entfernt, die das Plugin angelegt hat (Menüpunkte, die ein Administrator hinzugefügt hat, bleiben). Die Seiten der Tabellen und die Daten bleiben erhalten.

### „⚙ Einstellungen“ ist nicht zu finden
„⚙ Einstellungen“ (Einstellungen des Projektmanagements) sehen nur Systemadministratoren. Die Einstellungen eines einzelnen Projekts stehen im Tab „Einstellungen“ des Projekts.

### Nach der Aktualisierung sieht die Seite falsch aus oder neue Funktionen fehlen
Prüfen Sie „⚙ Einstellungen“ → „Aktualisierung der Datenstruktur“. Wenn dort „Eine Aktualisierung der Datenstruktur ist erforderlich.“ steht, sichern Sie die Datenbank und klicken dann auf „Aktualisierung ausführen“. Ab 1.6.4 sehen nur Administratoren oben auf der Seite „Aktualisierung der Datenstruktur verfügbar“, wenn eine Aktualisierung nötig ist.

### E-Mails kommen nicht an
- E-Mails werden nicht automatisch gesendet. Kreuzen Sie „Auch per E-Mail benachrichtigen“ an oder senden Sie mit „Per E-Mail benachrichtigen“.
- Prüfen Sie, ob die [Einstellungen für den E-Mail-Versand](/de/mailsend_setting) von Exment eingerichtet sind und ob der Benutzer eine E-Mail-Adresse hat.

### Bei der Ersteinrichtung werden Tabellen rot angezeigt
Es gibt schon Tabellen mit denselben Namen. Geben Sie „Präfix für Tabellennamen“ ein und legen Sie die Tabellen unter anderen Namen an.

### Nach dem Wechsel auf 1.4.0 lassen sich alte Links nicht öffnen
Mit 1.4.0 hat sich die Adresse von `/plugins/pm_portal` zu `/plugins/exment_pm` geändert (bei Websites mit „/admin“ in der URL von `/admin/plugins/pm_portal` zu `/admin/plugins/exment_pm`). Links und Lesezeichen zur alten Adresse führen zu „404 not found“. Menü, Glocke und neu gesendete E-Mails verwenden die neue Adresse. Links im Text von Aufgaben, in Kommentaren und im Wiki lassen sich mit `tools/rewrite-old-links.php` aus der [README](https://github.com/exceedone/exment-plugins/blob/main/project-management/README.md) umschreiben.

### Das Plugin hat einen anderen Namen (PmPortal, ExmentPluginPM)
Es ist dasselbe Plugin. Der Name hat sich geändert: PmPortal (bis 1.2.0) → ExmentPluginPM (1.3.0) → ExmentPM (ab 1.4.0). Wenn Sie ein Exment, in dem noch der alte Name installiert ist, auf 1.4.0 bringen, lesen Sie [Wechsel auf 1.4.0](/de/plugin_pm?id=wechsel-auf-1-4-0-wenn-pmportal-oder-exmentpluginpm-installiert-ist).

## Verwandte Themen
- [Plugin](/de/plugin)
- [Rollengruppe](/de/role_group)
- [Einstellungen für den E-Mail-Versand](/de/mailsend_setting)
- [Benachrichtigung](/de/notify)
- [README (GitHub)](https://github.com/exceedone/exment-plugins/blob/main/project-management/README.md)

## Nächste Seite
[Support-Desk](/de/plugin_support_desk)
