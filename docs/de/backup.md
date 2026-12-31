# Sicherung/Wiederherstellung
So legen Sie eine „Sicherung“ der Daten von Exment an und stellen mit den gesicherten Daten den früheren Zustand wieder her („Wiederherstellung“).

| Was Sie tun möchten | Wo es steht |
|---|---|
| Jetzt sofort eine Sicherung anlegen | Manuelle Sicherung ausführen |
| Zu einer festen Zeit, zum Beispiel täglich, automatisch sichern | Automatische Sicherung ausführen |
| Aus einer Sicherung wiederherstellen | Wiederherstellen |
| Per Befehl ausführen | (Für Fortgeschrittene) Sicherung per Befehl, (Für Fortgeschrittene) Wiederherstellung per Befehl |

<!-- mv:backup -->
**Als Video ansehen (59 Sekunden)**  
So erstellen und prüfen Sie eine Sicherung und lassen sie automatisch laufen.

<video class="mv" muted playsinline controls preload="none" poster="/media/howto/backup_en.webp" width="1280" height="720" aria-label="Sicherung/Wiederherstellung" style="max-width:100%;height:auto"><source src="/media/howto/backup_x.mp4?v=b1" type="video/mp4"><track kind="captions" srclang="de" label="Deutsch" src="/docs/media/howto/backup_de.vtt?v=b1" default></video>

<small>Sprache: Englisch, Kokoro (synthetische Stimme), mit deutschen Untertiteln. Daten und Namen sind fiktiv.</small>
<!-- /mv:backup -->

## Überblick
Sicherung und Wiederherstellung verwenden Sie zum Beispiel in diesen Fällen.

- Vor einer großen Datenänderung eine Sicherung anlegen und den früheren Zustand wiederherstellen, wenn etwas nicht gelingt.
- Täglich sichern, um auf unerwartete Störungen vorbereitet zu sein.
- Alle Daten aus der jetzigen Umgebung in eine andere Umgebung übertragen. (Bitte prüfen Sie vorher unbedingt, ob es funktioniert.)

Gesichert wird Folgendes.
- Datenbank
- Plugin-Dateien
- Anhänge
- Protokolldateien
- Konfigurationsdateien

![Datenbank und Dateien kommen in eine zip-Datei. Laden Sie sie herunter und bewahren Sie sie auch an einem anderen Ort auf. Wiederhergestellt wird aus der zip-Datei](img/backup/fig-backup.webp)

Die zip-Datei der Sicherung liegt auf dem Server unter `storage/app/backup/list`. Laden Sie sie herunter und bewahren Sie sie auch an einem anderen Ort auf, falls der Server ausfällt. Beim Wiederherstellen wählen Sie die zip-Datei aus der Liste oder laden sie hoch.

## Achtung
- Bei der Übertragung in eine andere Umgebung kann es je nach Umgebung vorkommen, dass der Vorgang nicht richtig abgeschlossen wird.  
Vor allem bei einem anderen Betriebssystem (Windows oder Linux), einer anderen Art von Datenbank (MySQL oder MariaDB) oder einer anderen Datenbankversion kann der Vorgang aus vielen Gründen scheitern.  
Prüfen Sie das unbedingt vorher.

- Als Prüfung vorab empfehlen wir vor allem Folgendes.
    - Das Ziel der Übertragung zuerst in einer Entwicklungsumgebung o. Ä. ausprobieren.
    - Die Übertragung in dem Stadium testen, in dem nur die Tabellendefinitionen angelegt sind.
    - Art und Version der Datenbank angleichen.

- <span class="red">Zurzeit werden die automatische Sicherung und Wiederherstellung mit SQLServer nicht unterstützt.  </span>
Bitte sichern und wiederherstellen Sie von Hand nach den Schritten unter [Sicherung/Wiederherstellung (SQL Server)](/de/backup_sqlserver).

- Wenn Sie das [Datenarchiv] verwenden: Die Archivdateien (Ordner `storage/app/data_archive`) sind in dieser Sicherung nicht enthalten. Kopieren Sie den ganzen Ordner gesondert. Liegen sie am "Ort der Sicherungen (S3 usw.)", ist es dort der Ordner `data_archive`.

## Seite
- Wählen Sie im linken Menü „Administratoreinstellungen > Sicherung“.  
Oder rufen Sie die folgende URL auf.  
http(s)://(URL von Exment)/backup  
Damit erscheint die Seite der Sicherung.
![Seite der Sicherung](../img/backup/backup1.png)

> ※ Die URL gilt für die Standardeinstellung ohne „/admin“ (Websites, die ab v7.2.1 neu installiert wurden). Wenn `ADMIN_ROUTE_PREFIX` in der `.env` einen Wert hat (bei Websites aus früheren Versionen „admin“), fügen Sie diesen Wert hinter der URL der Website ein (Beispiel: `http(s)://(URL von Exment)/admin/backup`). Einzelheiten finden Sie unter [„admin“ in der URL ändern oder entfernen](/de/additional_prefix).

## Sicherung
Es gibt 2 Arten der Sicherung: „manuell“ und „automatisch“.

### Manuelle Sicherung ausführen
So legen Sie zu einem beliebigen Zeitpunkt von Hand eine Sicherung an.

- Klicken Sie oben rechts auf der Seite auf die Schaltfläche [Sicherung].  
![Seite der Sicherung](../img/backup/backup2.png)  

- Ein Bestätigungsdialog erscheint. Klicken Sie auf [Bestätigen] und warten Sie.  
**※ Die Sicherung dauert sehr lange. Bitte warten Sie, ohne etwas zu bedienen.**
![Seite der Sicherung](../img/backup/backup3.png)  

- Nach dem Abschluss erscheint eine Meldung.  
In der Sicherungsliste gibt es eine Datei, deren Erstellungszeit der Zeitpunkt der Ausführung ist.
![Seite der Sicherung](../img/backup/backup4.png)  
![Seite der Sicherung](../img/backup/backup5.png)  

- Die erstellte Sicherungsdatei können Sie herunterladen.  
Klicken Sie in der Zeile der Sicherung auf den Link [Herunterladen].  
![Seite der Sicherung](../img/backup/backup6.png)  

- Den Dateinamen der erstellten Sicherung können Sie ändern.  
Klicken Sie in der Zeile der Sicherung auf den Link [Dateiname bearbeiten].  
※ Namen mit Katakana halber Breite oder Sonderzeichen sind nicht möglich.
![Seite der Sicherung](../img/backup/backup9.png)  
- Geben Sie den Dateinamen ein und klicken Sie auf die Schaltfläche [Absenden].
![Seite der Sicherung](../img/backup/backup10.png)  

- Nach dem Abschluss erscheint eine Meldung, und der Dateiname in der Sicherungsliste ist geändert.
![Seite der Sicherung](../img/backup/backup11.png)  

![Seite der Sicherung](../img/backup/backup12.png)  

### Automatische Sicherung ausführen
Sie können zu einer festen Zeit automatisch sichern.  
Mit regelmäßigen Sicherungen können Sie die Daten auch dann wiederherstellen, wenn sie zum Beispiel versehentlich in großem Umfang falsch geändert wurden.  
**※ Vorher muss der [Aufgabenplan](/de/additional_task_schedule) eingerichtet sein.**

Als Beispiel folgt die Einstellung für eine Sicherung „nachts um 3 Uhr“, „jeden Tag“, mit „7 Generationen von Sicherungen“.  

- Stellen Sie unter „Sicherungseinstellungen“ die Auswahl „Automatische Sicherung“ auf „YES“.
![Seite der Sicherung](../img/backup/backup7.png)  

- Ändern Sie die Einstellungen der Optionen.
![Seite der Sicherung](../img/backup/backup8.png)  

- Klicken Sie danach unten auf der Seite auf die Schaltfläche [Speichern].  

<h3 id="backup_command"><a href="#/de/backup?id=backup_command" data-id="backup_command" class="anchor"><span>(Für Fortgeschrittene) Sicherung per Befehl</span></a></h3>

Sie können auch per Befehl sichern. Führen Sie im Stammverzeichnis des Projekts den folgenden Befehl aus.

~~~
php artisan exment:backup
~~~

- Ohne „--target=“ wird alles gesichert (Datenbank, Plugin-Dateien, Anhänge, Protokolldateien, Konfigurationsdateien).
- Um den Umfang einzuschränken, geben Sie bei „--target=“ die folgenden Schlüssel durch Kommas getrennt an.
    - database : Datenbank
    - plugin : Plugin-Dateien
    - attachment : Anhänge
    - log : Protokolldateien
    - config : Konfigurationsdateien

~~~
# Beispiel: nur Datenbank und Anhänge sichern
php artisan exment:backup --target=database,attachment
~~~


<a id="check-backup-db"></a>

<h3 id="check_backup_db"><a href="#/de/backup?id=check_backup_db" data-id="check_backup_db" class="anchor"><span>Prüfen, ob eine Sicherung die Datenbank enthält</span></a></h3>

In den Versionen bis 6.2.19, in 7.0 und 7.1 sowie bis 7.2.8 konnte bei manchen Kombinationen aus mysqldump-Client und Datenbankserver eine Sicherung ohne die Datenbank gespeichert werden, obwohl sie als erfolgreich angezeigt wurde (die `.sql`-Dateien haben 0 Byte). Zum Beispiel: die MariaDB-Client-Tools ab 11.4 mit einem MySQL-8-Server mit selbstsigniertem Zertifikat oder mit einem MariaDB-Server ohne TLS. Dasselbe geschieht immer, wenn mysqldump fehlschlägt. **Wird eine solche Sicherung wiederhergestellt, sind bei 6.2, 7.0, 7.1 und bis 7.2.8 Tabellen wie die der Benutzer und der Einstellungen danach leer, ohne Fehlermeldung.**

- Öffnen Sie die ZIP-Datei der Sicherung und sehen Sie sich die Größe der `.sql`-Dateien auf der obersten Ebene an. **Hat eine davon 0 Byte oder weniger als 1 KB (nur der Kopf), ist die Datenbank nicht vollständig in dieser Sicherung. Stellen Sie sie nicht wieder her.**
- Öffnen Sie außerdem `table_definition.sql` in einem Texteditor und prüfen Sie, ob die letzte Zeile mit `-- Dump completed` beginnt. Wenn nicht, wurde der Dump unterwegs abgebrochen: Stellen Sie diese Sicherung nicht wieder her.
- Aktualisieren Sie bei 6.2 auf 6.2.20 oder höher, bei 7.2 auf 7.2.9 oder höher, erstellen Sie eine neue Sicherung und prüfen Sie sie auf dieselbe Weise. Prüfen Sie bei 7.0 und 7.1 jede Sicherung.
- Ab v7.2.9 schlägt eine Sicherung mit dem Grund und einem Hinweis fehl, wenn mysqldump fehlschlägt oder eine leere Datei schreibt. Eine Wiederherstellung prüft vor jeder Änderung an der Datenbank alle Dateien und die Verbindung; schlägt eine Prüfung fehl, bricht sie mit der Meldung ab, dass nichts wiederhergestellt und die Datenbank nicht geändert wurde. Eine fehlgeschlagene automatische Sicherung wird protokolliert. Die Wiederherstellung aus einer leeren ZIP-Datei (0 Byte) bricht ebenso ab (früher wurde Erfolg gemeldet, aber nichts wiederhergestellt). Eine Datei, die nicht 0 Byte hat, aber abgeschnitten ist, wird jedoch auch ab v7.2.9 nicht immer abgelehnt. Prüfen Sie Sicherungen aus älteren Versionen wie oben beschrieben, bevor Sie sie wiederherstellen.
- Auch ab 6.2.24, 7.0.10 und 7.1.7 hält eine Wiederherstellung an, bevor sie die Datenbank ändert, wenn eine `.sql`-Datei leer ist oder wenn sie feststellt, dass eine `.sql`-Datei mit den Daten der Tabellen abgeschnitten ist. Eine abgeschnittene `table_definition.sql` wird möglicherweise nicht erkannt: Prüfen Sie wie oben beschrieben die letzte Zeile.
- Bei automatischen Sicherungen zählt in den Versionen bis 6.2.19, in 7.0 und 7.1 sowie bis 7.2.8 auch ein fehlgeschlagener Lauf zu den aufbewahrten Sicherungen. Schlagen mehrere Läufe hintereinander fehl, werden die guten Sicherungen gelöscht, die ältesten zuerst. Prüfen Sie von Zeit zu Zeit auch die zip-Dateien der automatischen Sicherungen.
- Achten Sie darauf, dass am Speicherort der Sicherungen genug Platz frei ist, und vergleichen Sie die Größe der zip-Datei mit der vom Vortag. Ist sie plötzlich kleiner, sehen Sie hinein.
- Ab 6.2.21, 7.2.10 und 7.3.0 sind die Views der Datenbank nicht in der Sicherung enthalten. Die Views von Exment werden beim Wiederherstellen neu erstellt. Wenn Sie selbst Views angelegt haben, bewahren Sie davon gesondert eine Kopie auf.

<a id="backup-db-rights"></a>

#### Rechte, die der Datenbankbenutzer für eine Sicherung braucht
Ein Benutzer, der wie unter [Server](/de/server) mit `GRANT ALL PRIVILEGES` angelegt wurde, hat genug Rechte. Wenn Sie die Rechte einschränken, ist neben `SELECT` auch `LOCK TABLES` nötig; die Versionen bis 6.2.20, 7.0.9, 7.1.6 und 7.2.9 sichern auch die Views und brauchen zusätzlich `SHOW VIEW`. Ohne sie schlägt `mysqldump` fehl.

Vergeben Sie sie als Administrator der Datenbank wie folgt. Ersetzen Sie die Namen von Datenbank, Benutzer und Host (nach dem `@`: `localhost`, `%` usw.) durch die, die Ihre Website verwendet. `SELECT CURRENT_USER();`, als Benutzer der Website ausgeführt, zeigt Benutzer und Host. `Can't find any matching row in the user table` oder `You are not allowed to create a user with GRANT` bedeutet, dass dieser Name nicht stimmt.

~~~sql
GRANT SELECT, LOCK TABLES, SHOW VIEW ON exment_database.* TO 'exment_user'@'localhost';
~~~

<a id="mysqldump-mysql"></a>

#### Wenn Sie mysqldump selbst verwenden (MySQL-Server)
Wird das `mysqldump` von MariaDB für einen MySQL-Server verwendet, endet der Dump ohne Fehler, lässt sich aber **nicht in MySQL einspielen**: Gibt es eine Spalte mit Suchindex, bricht das Einspielen mit `ERROR 3105` ab.

- Verwenden Sie für einen MySQL-Server das **`mysqldump` von MySQL** oder die **Sicherung von Exment** (`php artisan exment:backup`). Eine Sicherung von Exment ab v7.2.9 lässt sich mit beiden Clients wiederherstellen.
- Zeigt `mysqldump --version` „MariaDB“ an, ist es das von MariaDB. Auf manchen Systemen, etwa Debian, wird als `mysqldump` das von MariaDB installiert.
- Auch das `mysqldump` im PHP-Image von docker-exment ist das von MariaDB. Erstellen Sie den Dump eines MySQL-Servers mit dem `mysqldump` im MySQL-Container.
- Websites mit MariaDB als Datenbankserver sind nicht betroffen.

Einen vorhandenen Dump erkennen Sie an den ersten beiden Zeilen: Steht in der ersten oder zweiten Zeile „MariaDB dump“, stammt er von MariaDB; lautet die erste Zeile „-- MySQL dump …“, stammt er von MySQL. Prüfen Sie auch, ob die letzte Zeile „-- Dump completed on …“ lautet.

~~~
head -2 exment.sql
~~~

Verwendet die Website MySQL mit docker-exment, erstellen Sie den Dump im Ordner von docker-exment so. Führen Sie den Befehl in einem Linux-Terminal aus (unter Windows: in WSL).

~~~
# Dump erstellen
docker compose -f docker-compose.mysql.yml exec -T mysql sh -c 'MYSQL_PWD="$MYSQL_ROOT_PASSWORD" mysqldump -uroot --single-transaction --routines --triggers --hex-blob --default-character-set=utf8mb4 "$MYSQL_DATABASE"' > exment.sql

# zurückspielen (die jetzigen Daten werden überschrieben und gehen verloren)
docker compose -f docker-compose.mysql.yml exec -T mysql sh -c 'MYSQL_PWD="$MYSQL_ROOT_PASSWORD" mysql -uroot --default-character-set=utf8mb4 "$MYSQL_DATABASE"' < exment.sql
~~~

Tabellen, die nach dem Dump hinzugekommen sind, bleiben beim Zurückspielen erhalten.

<a id="mysqldump-mariadb"></a>

#### Wenn Sie mysqldump selbst verwenden (MariaDB-Server)
Wird der Dump einer Tabelle mit vielen Zeilen in einen MariaDB-Server eingespielt, kann die CPU-Auslastung der Datenbank auch nach dem Ende des Einspielens hoch bleiben. Unter MariaDB 10.6 kann die Datenbank außerdem ihren Speicher aufbrauchen und anhalten. Das betrifft Tabellen, die eine Spalte mit Suchindex haben. Es ist ein Verhalten von MariaDB, kein Fehler von Exment.

- **Ergänzen Sie `--skip-add-locks`**, wenn Sie den Dump erstellen. Bei unseren Prüfungen mit MariaDB 10.6, 10.11 und 11.4 trat es mit dieser Option nicht auf.
- Gibt es kein `mysqldump`, verwenden Sie `mariadb-dump`. Die Optionen sind dieselben.
- Bei der Sicherung und Wiederherstellung von Exment trat es nicht auf (geprüft mit MariaDB 10.6 und 10.11).
- Für einen MySQL-Server ist die Option nicht nötig.

~~~
mysqldump -h (Server) -u root -p --single-transaction --routines --triggers --hex-blob --default-character-set=utf8mb4 --skip-add-locks --result-file=exment.sql exment_database
~~~

Haben Sie schon einen Dump, lassen Sie beim Einspielen die Zeilen weg, die die Tabellen sperren. Führen Sie den Befehl in einem Linux-Terminal aus. Die Datei selbst wird nicht geändert, und die eingespielten Daten sind dieselben (geprüft mit MariaDB 10.6, 10.11 und 11.4).

~~~
# zurückspielen (die jetzigen Daten werden überschrieben und gehen verloren)
sed -e '/^LOCK TABLES `.*` WRITE;$/d' -e '/^UNLOCK TABLES;$/d' exment.sql | mariadb -h (Server) -u root -p --default-character-set=utf8mb4 exment_database
~~~

<a id="mariadb-dump-memory"></a>

**Unter MariaDB 10.11.17 bis 10.11.19 und 11.4.11 bis 11.4.13 kann der Speicherbedarf der Datenbank beim Einspielen eines Dumps immer weiter wachsen, bis die Datenbank anhält.** Er wächst auch nach dem Ende des Einspielens weiter.

- Wir empfehlen **10.11.20 oder neuer für 10.11 und 11.4.14 oder neuer für 11.4**. Bei unseren Prüfungen mit 10.11.20 und 11.4.14 trat es nicht auf.
- Wenn Sie einen Dump in eine der oben genannten Versionen einspielen müssen, erstellen Sie ihn neu mit `--skip-add-locks` und `--skip-disable-keys`. Bei unserer Prüfung mit 11.4.12 trat es so nicht auf (in einem Linux-Terminal ausführen).

~~~
mariadb-dump --single-transaction --skip-add-locks --skip-disable-keys (Datenbankname) > exment.sql
~~~

- Ist es schon aufgetreten, half ein Neustart der Datenbank (geprüft mit 11.4.12). Führen Sie einen der beiden Punkte oben aus, bevor Sie denselben Dump noch einmal einspielen.
- Bei der Wiederherstellung mit `php artisan exment:restore` trat es nicht auf (geprüft mit 11.4.12).

#### Optionen für mysqldump und mysql
Passen die TLS-Einstellungen von Client und Server nicht zusammen, können Sie Optionen in der `.env` ergänzen (ab v7.2.9).

~~~
# Optionen für mysqldump (Sicherung)
EXMENT_DB_DUMP_OPTIONS=--skip-ssl-verify-server-cert
# Optionen für mysql (Wiederherstellung und die Verbindungsprüfung davor)
EXMENT_DB_RESTORE_OPTIONS=--skip-ssl-verify-server-cert
~~~

- MariaDB-Client: `--skip-ssl-verify-server-cert` (oder `skip-ssl-verify-server-cert` unter `[client]` in der my.cnf)
- MySQL-Client: `--ssl-mode=DISABLED` oder `--ssl-mode=VERIFY_CA --ssl-ca=...` mit der CA-Datei
- Führen Sie danach `php artisan config:cache` aus ([Änderung übernehmen](/de/config?id=Änderung-übernehmen)).

#### MySQL 8 mit local_infile OFF
Bei MySQL 8 ist `local_infile` standardmäßig OFF. Dort konnte eine Wiederherstellung bis v7.2.8 Tabellen mittendrin leeren: `LOAD DATA LOCAL INFILE` schlug fehl, nachdem die Tabellen ersetzt worden waren. **Stellen Sie auf einem solchen Server nicht mit v7.2.8 oder älter wieder her, sondern aktualisieren Sie zuerst auf v7.2.9.**

Ab 6.2.24, 7.0.10, 7.1.7 und 7.2.9 wird dies geprüft, bevor die Datenbank geändert wird; die Wiederherstellung bricht bei einem Fehler mit einem Hinweis ab. Schalten Sie vor der Wiederherstellung `local_infile` auf dem MySQL-Server ein (wie unten in der my.cnf des Servers eintragen und neu starten, oder `SET GLOBAL local_infile=1;` ausführen).

~~~
[mysqld]
local_infile=1
~~~

- `LOAD DATA LOCAL INFILE` sendet Exment (PHP) an die Datenbank, für die Daten der benutzerdefinierten Tabellen. Nötig sind `local_infile=ON` auf dem Datenbankserver und die Option `PDO::MYSQL_ATTR_LOCAL_INFILE` der PHP-Verbindung. Die PHP-Seite schaltet Exment selbst ein; dort ist nichts einzustellen. Der mysql-Befehl (für die Tabellendefinitionen) braucht kein `--local-infile`.

#### Wenn Sie docker-exment verwenden
Im PHP-Image von docker-exment sind `mysql` und `mysqldump` der MariaDB-Client. Das neueste docker-exment legt eine Einstellungsdatei in das Image, damit sich dieser Client mit MySQL und MariaDB des Stacks verbindet. Holen Sie das neueste docker-exment (`git pull`) und bauen Sie das PHP-Image neu (zum Beispiel `docker compose build php`, dann `docker compose up -d`). Siehe die [README von docker-exment](https://github.com/exceedone/docker-exment#the-mysql-and-mysqldump-clients-in-the-php-container).

## Wiederherstellen
Es gibt 2 Wege, Daten wiederherzustellen: „Aus der Sicherungsliste wählen“ und „Hochladen“.  

<span class="red bold">Bei der Wiederherstellung werden die aktuellen Daten durch die Daten zum Zeitpunkt der Sicherung ersetzt. Daten, die nach dieser Sicherung eingegeben oder geändert wurden, gehen verloren.</span>

Gehen Sie vor der Wiederherstellung wie folgt vor.

1. **Sichern Sie den aktuellen Stand.** Wenn etwas nicht klappt, können Sie diese Sicherung wiederherstellen und so zum aktuellen Stand zurückkehren.  
Ab v7.3.0: Lassen Sie „Die aktuellen Daten sichern (empfohlen)“ auf der Seite der Wiederherstellung auf YES. Dann wird vor der Wiederherstellung automatisch eine Sicherung angelegt (der Dateiname ist „beforerestore“ mit Datum und Uhrzeit). In älteren Versionen führen Sie zuerst eine [manuelle Sicherung](/de/backup?id=Manuelle-Sicherung-ausführen) aus.
2. **Prüfen Sie Name und Datum der Datei, die Sie wiederherstellen.**

### Hinweise zur Wiederherstellung
- Wenn sich die Exment-Version zum Zeitpunkt der Sicherung von der jetzt installierten Exment-Version unterscheidet, muss die Datenbank nach der Wiederherstellung auf den neuesten Stand gebracht werden.  
Beispiel: 
    - Version zum Zeitpunkt der Sicherung: v1.1.6 
    - Jetzige Version: v1.2.0  
    → Die Datenbank muss auf den neuesten Stand gebracht werden  
    
Führen Sie in diesem Fall nach der Wiederherstellung den folgenden Befehl aus.  

~~~
php artisan exment:update
~~~

- **Wartende Benachrichtigungen (Website mit Queue-Worker):** Halten Sie vor dem Zurückgehen den Worker an und leeren Sie die Tabelle `jobs`. Sehen Sie vorher nach, ob darin noch Benachrichtigungen stehen, die gesendet werden sollen. Bleiben sie stehen, führt der Worker sie nach dem Zurückgehen aus, und wartende E-Mails werden gesendet.

    ~~~sql
    -- MySQL / MariaDB
    SELECT id, queue, FROM_UNIXTIME(created_at), LEFT(payload, 3000) FROM jobs;
    DELETE FROM jobs;
    ~~~

    `DELETE FROM jobs;` löscht nicht nur Benachrichtigungen, sondern auch andere wartende Aufgaben (eine Sicherung, Aktualisierungen des Suchindex usw.).

    Auch die Sicherung kann Benachrichtigungen enthalten, die damals warteten: Sehen Sie nach dem Zurückgehen noch einmal nach, bevor Sie den Worker starten.

- Nach der Wiederherstellung werden Sie automatisch abgemeldet. Melden Sie sich mit der ID und dem Passwort eines gesicherten Benutzers an.  
- Prüfen Sie nach der Wiederherstellung, ob die Anzahl der Datensätze Ihrer wichtigsten Tabellen und der Benutzer der zum Zeitpunkt der Sicherung entspricht. Ist die Datendatei (`.tsv`) einer selbst angelegten Tabelle oder der Benutzer abgeschnitten, können Datensätze fehlen und einzelne Benutzer sich nicht anmelden, obwohl die Wiederherstellung als erfolgreich gemeldet wird.  

- Ab v4.1.0 ist Exment während der Wiederherstellung im Wartungsmodus.  
Nach der Wiederherstellung wird der Wartungsmodus automatisch beendet. Sollte der Wartungsmodus aus irgendeinem Grund nicht beendet werden, beenden Sie ihn nach den Schritten unter [Wartungsmodus beenden](/de/troubleshooting).


### Aus der Sicherungsliste wählen
Bei diesem Weg wählen Sie die Datei aus der Liste der früheren Sicherungen und stellen die Daten daraus wieder her.  

- Prüfen Sie in der Sicherungsliste Name und Datum der Datei, die Sie wiederherstellen, und klicken Sie dann in dieser Zeile auf [Wiederherstellen].  
![Seite der Sicherung](../img/backup/restore1.png)  

- Eine Bestätigung erscheint. Vergewissern Sie sich, dass die aktuellen Daten ersetzt werden dürfen, und folgen Sie den Anweisungen auf dem Bildschirm.  
Ab v7.3.0 werden „Was ersetzt wird“ und „Die aktuellen Daten sichern (empfohlen)“ angezeigt. Prüfen Sie den Inhalt, geben Sie bei „Stichwort“ `restore me` ein und senden Sie das Formular ab.
- Wenn die Wiederherstellung begonnen hat, warten Sie bitte.  
**※ Die Wiederherstellung dauert sehr lange. Bitte warten Sie, ohne etwas zu bedienen.**
![Seite der Sicherung](../img/backup/restore2.png)  

- Wenn die Abschlussmeldung erscheint, ist die Umgebung wieder im Zustand zum Zeitpunkt der Sicherung.  
Sie gelangen automatisch zur Anmeldeseite.  
![Seite der Sicherung](../img/backup/restore3.png)  

### Hochladen
Bei diesem Weg laden Sie eine Sicherung, die bei Ihnen (lokal) gespeichert ist, zu Exment hoch und stellen die Daten daraus wieder her.  
**※ Wenn die hochgeladene Datei zu groß ist, wird der Vorgang möglicherweise nicht richtig abgeschlossen.** Lesen Sie dann unten [Wenn die Datei zum Hochladen zu groß ist](/de/backup?id=Wenn-die-Datei-zum-Hochladen-zu-groß-ist).  

- Klicken Sie oben rechts auf der Seite auf die Schaltfläche [Wiederherstellen].  
![Seite der Sicherung](../img/backup/restore4.png)  

- Der Dialog zum Hochladen der Datei erscheint. Wählen Sie die lokal heruntergeladene Sicherungsdatei. Prüfen Sie Name und Datum der Datei und klicken Sie auf „Absenden“.  
Ab v7.3.0: Prüfen Sie vor dem Klick auf „Absenden“, dass „Die aktuellen Daten sichern (empfohlen)“ auf YES steht, und geben Sie bei „Stichwort“ `restore me` ein.  
![Seite der Sicherung](../img/backup/restore5.png)  

- Warten Sie nach dem Klick auf die Schaltfläche „Absenden“.  
**※ Die Wiederherstellung dauert sehr lange. Bitte warten Sie, ohne etwas zu bedienen.**

- Wenn die Abschlussmeldung erscheint, ist die Umgebung wieder im Zustand zum Zeitpunkt der Sicherung.
![Seite der Sicherung](../img/backup/restore6.png)  



### Wenn die Datei zum Hochladen zu groß ist
Wenn Sie über „Hochladen“ wiederherstellen und die Sicherungsdatei zu groß ist, kann die Wiederherstellung scheitern.  
Stellen Sie dann auf einem der folgenden Wege wieder her.  


#### (1) Obergrenze für das Hochladen ändern

- Ändern Sie die maximale Upload-Dateigröße nach den Schritten unter [PHP-Einstellwerte ändern](/de/additional_php_ini).

#### (2) Sicherungsdatei direkt auf dem Server ablegen

- Legen Sie die heruntergeladene Sicherungsdatei auf dem Server unter dem folgenden Pfad ab.  

~~~
(Stammverzeichnis des Projekts)/storage/app/backup/list
~~~

- Laden Sie die Seite der Sicherung neu.  

- Die abgelegte Sicherungsdatei steht jetzt in der Sicherungsliste. Stellen Sie nach den Schritten oben unter „Aus der Sicherungsliste wählen“ wieder her.


### Wenn auf der Seite der Sicherung oder beim Befehl ein Fehler erscheint
Auf der Seite der Sicherung oder beim Befehl kann eine Meldung wie die folgende erscheinen.

![Seite der Sicherung](../img/backup/backup_error.png)  

Wenn dieser Fehler erscheint, fehlen auf dem Server möglicherweise Einstellungen, die für Sicherung und Wiederherstellung nötig sind.  
Lesen Sie die [Fehlerbehebung](/de/troubleshooting) und ändern Sie die Einstellungen des Servers.


### Wenn nach der Wiederherstellung benutzerdefinierte Daten usw. zurückgesetzt werden sollen
Nach der Wiederherstellung können Sie die gespeicherten benutzerdefinierten Daten von Exment usw. auffrischen und die Daten von Grund auf neu anlegen.  
Einzelheiten finden Sie unter [Benutzerdefinierte Daten auffrischen](/de/refresh_data).


### Wenn Sie SQL Server verwenden
Mit SQLServer unterstützt Exment zurzeit keine Sicherung und Wiederherstellung über die Seite. Sie müssen die Arbeit von Hand ausführen.  
Einzelheiten finden Sie unter [Sicherung/Wiederherstellung (SQL Server)](/de/backup_sqlserver).

<a id="restore-emoji-62"></a>

### Vor dem Wiederherstellen auf 6.2 (Emoji und Schriftzeichen wie 𠮷)
Bis 6.2.23 werden die Daten der benutzerdefinierten Tabellen bei einer Wiederherstellung möglicherweise nicht richtig übernommen, wenn sie Emoji oder Schriftzeichen wie 𠮷 enthalten. Unter MySQL 8 hält die Wiederherstellung mit dem Fehler 1300 an, und die benutzerdefinierten Tabellen sind leer. Unter MariaDB können diese Zeichen ohne Fehlermeldung zu „????“ werden. Die Daten der benutzerdefinierten Tabellen in der Sicherung selbst sind richtig. Ab 7.0 tritt es nicht auf.

In 6.2.24 behoben: Mit 6.2.24 ist die folgende Zeile nicht nötig.

Wenn Sie auf 6.2.23 oder älter wiederherstellen, führen Sie vorher einmal diese Zeile im Exment-Ordner aus.

Linux, Mac

~~~
sed -i.bak "s/CHARACTER SET 'UTF8'/CHARACTER SET 'utf8mb4'/" vendor/exceedone/exment/src/Database/MySqlConnection.php
~~~

Windows (in der **Eingabeaufforderung**; in PowerShell funktioniert sie nicht)

~~~
php -r "$f='vendor/exceedone/exment/src/Database/MySqlConnection.php';$q=chr(39);file_put_contents($f,str_replace('CHARACTER SET '.$q.'UTF8'.$q,'CHARACTER SET '.$q.'utf8mb4'.$q,file_get_contents($f)));"
~~~

- Hat die Wiederherstellung mit dem Fehler 1300 angehalten und sind die benutzerdefinierten Tabellen leer, ist die Sicherung (Zip) noch vorhanden. Führen Sie die Zeile oben aus und stellen Sie dasselbe Zip erneut wieder her: Die Daten der benutzerdefinierten Tabellen kommen zurück (geprüft mit 6.2 auf MySQL 8.4).
- Daten, die bereits zu „????“ geworden sind, kommen nicht zurück. Haben Sie das Zip der Sicherung noch, führen Sie die Zeile oben aus und stellen Sie es erneut wieder her. Die heutigen Daten werden durch die Daten der Sicherung ersetzt.
- In den anderen Tabellen (Einstellungen usw.) können diese Zeichen schon beim Erstellen der Sicherung verloren gegangen sein.



<h3 id="restore_command"><a href="#/de/backup?id=restore_command" data-id="restore_command" class="anchor"><span>(Für Fortgeschrittene) Wiederherstellung per Befehl</span></a></h3>

Sie können auch per Befehl wiederherstellen.

- Legen Sie die heruntergeladene Sicherungsdatei auf dem Server unter dem folgenden Pfad ab.  

~~~
(Stammverzeichnis des Projekts)/storage/app/backup/list
~~~

- Führen Sie im Stammverzeichnis des Projekts den folgenden Befehl aus.

~~~
php artisan exment:restore (Name der zip-Datei)
~~~

- Wenn Sie den Namen der zip-Datei weglassen, erscheint die Sicherungsliste. Wählen Sie die Datei, die wiederhergestellt wird.
- Vor der Ausführung erscheint eine Rückfrage. Um ohne Rückfrage auszuführen, geben Sie „--yes“ an.

~~~
# Beispiel: ohne Rückfrage wiederherstellen
php artisan exment:restore (Name der zip-Datei) --yes
~~~

<h3 id="change_backup_target"><a href="#/de/backup?id=change_backup_target" data-id="change_backup_target" class="anchor"><span>(Für Fortgeschrittene) Sicherungsziel ändern</span></a></h3>

Normalerweise liegen die Sicherungsdateien auf dem Webserver.  
Sie können die Sicherungsdateien auch an einem anderen Ort ablegen. Dann können Sie die Sicherungsdatei von dort herunterladen und Exment wiederherstellen, auch wenn der Webserver ausfällt und nicht mehr startet.

※ Die Schritte der Einstellung stehen jetzt unter [Speicherort für Dateien ändern](/de/additional_file_saveplace).


### Hinweise
- Je nach Server lässt sich das Sicherungsziel nicht ändern.  
Vor allem bei gemieteten Servern **kann der Anbieter FTP usw. durch seine Einstellungen einschränken**. Bitte beachten Sie das.
