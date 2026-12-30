# Aktualisierung
Dies sind die Schritte, um Exment auf eine neue Version zu bringen.  
Was sich in welcher Version geändert hat, steht in den [Versionshinweisen](/release_note) (Englisch).

<!-- mv:update -->
**Als Video ansehen (69 Sekunden)**  
Der Ablauf eines Updates: zuerst sichern, am Ende Version und Datensätze prüfen.

<video class="mv" muted playsinline controls preload="none" poster="/media/howto/update_en.webp" width="1280" height="720" aria-label="Aktualisierung" style="max-width:100%;height:auto"><source src="/media/howto/update_x.mp4?v=b1" type="video/mp4"><track kind="captions" srclang="de" label="Deutsch" src="/docs/media/howto/update_de.vtt?v=b1" default></video>

<small>Sprache: Englisch, Kokoro (synthetische Stimme), mit deutschen Untertiteln. Daten und Namen sind fiktiv.</small>
<!-- /mv:update -->

## Ablauf der Aktualisierung
1. **Die aktuelle Version prüfen**
2. **Eine Sicherung erstellen**
3. **Aktualisieren** (die Schritte hängen von der aktuellen Version ab)
4. **Nach der Aktualisierung prüfen** (auch die neuen Versionen der mitgelieferten offiziellen Plugins)

## 1. Die aktuelle Version prüfen
- Am Bildschirm: „Systemeinstellungen“ → „Informationen zur Systemversion“ → „Aktuelle Version“
- In der Datei: `version` von `exceedone/exment` in `composer.lock`

## 2. Eine Sicherung erstellen
Erstellen Sie vor der Aktualisierung eine Sicherung der Daten. Einzelheiten stehen unter [Sicherung](/de/backup).

- Melden Sie sich als Administrator bei Exment an und öffnen Sie im linken Menü „Administratoreinstellungen“ → „Sicherung“.
- Klicken Sie oben rechts auf die Schaltfläche [Sicherung]. Es entsteht eine Sicherung der Daten und der Anhänge.
- Klicken Sie auf die entstandene Sicherungsdatei und laden Sie sie herunter.
- Öffnen Sie die heruntergeladene zip-Datei und sehen Sie sich die Größe der Dateien an, deren Name auf `.sql` endet. Hat eine davon 0 Byte, ist die Sicherung nicht vollständig: Erstellen Sie eine neue, bevor Sie aktualisieren. Einzelheiten: [Prüfen, ob eine Sicherung die Datenbank enthält](/de/backup?id=check_backup_db).
- Notieren Sie die Anzahl der Datensätze Ihrer wichtigsten Tabellen, um sie nach der Aktualisierung zu vergleichen.
- Kopieren Sie auch `composer.json` und `composer.lock` an einen Ort außerhalb des Exment-Ordners. Sie brauchen sie, um [zur Version vor der Aktualisierung zurückzukehren](/de/update?id=go-back).

※ Wenn Sie das „Update-Skript“ unten nutzen, erstellt das Skript die Sicherung automatisch.

※ Wenn Sie einen MySQL-Server selbst mit `mysqldump` sichern, lesen Sie zuerst [Wenn Sie mysqldump selbst verwenden](/de/backup?id=mysqldump-mysql).

## 3. Aktualisieren
### Welche Schritte Sie nutzen
Das hängt von der aktuellen Version und von der Zielversion ab.

| Aktuelle Version | Was zu tun ist |
|---|---|
| **v7.x** (innerhalb von v7 auf eine neuere Version) | Die „[Normale Aktualisierung](/de/update?id=Normale-Aktualisierung)“ unten genügt. <span class="red bold">Aber v7.2.x → v7.3.0 oder höher: siehe [Aktualisierung auf v7.3](/de/update/v7_3_0)</span> (je nach composer.json bleibt die Website mit `composer update` allein auf v7.2) |
| **v6.x oder niedriger** | Zuerst sind die Schritte unter „[Aktualisierung von einer alten Version](/de/update?id=Aktualisierung-von-einer-alten-Version)“ unten nötig |

- Bei einer Aktualisierung von v7.0.x auf v7.1.0 oder höher <span class="red bold">wechselt das Bildschirmdesign auf „Modern“.</span> Um zum früheren Aussehen zurückzukehren, wählen Sie in den „Systemeinstellungen“ unter Bildschirmdesign „Klassisch“ ([Systemeinstellungen](/de/system_setting)).

### Normale Aktualisierung
Es gibt 3 Wege. Bei allen geschieht dasselbe (Sicherung → neues Programm holen → Datenbank aktualisieren).

| Weg | Für wen |
|---|---|
| **A. Update-Skript (empfohlen)** | Sie möchten auf dem Server nur 1 Datei ausführen |
| **B. Mit Befehlen** | Sie möchten jeden Schritt selbst ausführen |
| **C. Automatische Aktualisierung** | Sie möchten jeden Tag automatisch die neue Version haben ([Automatische Aktualisierung](/de/update_auto)) |

**Websites mit v7.3.10 / v7.2.14 oder älter**: Beim ersten Mal kann ein eigener Schritt nötig sein (mit dem üblichen Ablauf bleibt die Website sonst ohne Fehlermeldung auf der alten Version, oder `composer update` bricht ab Composer 2.9 ab). Siehe [Updating Exment](/update_vs_upgrade) (Englisch).

#### A. Update-Skript (empfohlen)
**(1) Das Skript herunterladen (nur beim ersten Mal)**

Legen Sie es in den Ordner, in dem Exment installiert ist (das Stammverzeichnis des Projekts).

| Server | Was zu tun ist |
|---|---|
| Windows | [ExmentUpdateWindows.bat](https://exment.net/downloads/cmd/ExmentUpdateWindows.bat) herunterladen und in den Ordner legen |
| Linux | Die Befehle unten (`ExmentUpdateLinux.sh`) |
| Xserver | Die Befehle unten (`ExmentUpdateLinuxXserver.sh`) |
| Sakura Internet | Die Befehle unten (`ExmentUpdateLinuxSakura.sh`) |
| Mac | [ExmentUpdateLinux.sh](https://exment.net/downloads/cmd/ExmentUpdateLinux.sh) herunterladen, in den Ordner legen und `chmod 775 ExmentUpdateLinux.sh` ausführen |

Bei Linux, Xserver und Sakura Internet führen Sie im Ordner die folgenden Befehle aus (nur die 2 Zeilen für Ihren Server).

~~~
# Linux
wget https://exment.net/downloads/cmd/ExmentUpdateLinux.sh
chmod 775 ExmentUpdateLinux.sh

# Xserver
wget https://exment.net/downloads/cmd/ExmentUpdateLinuxXserver.sh
chmod 775 ExmentUpdateLinuxXserver.sh

# Sakura Internet
wget https://exment.net/downloads/cmd/ExmentUpdateLinuxSakura.sh
chmod 775 ExmentUpdateLinuxSakura.sh
~~~

※ Wenn Sie ein Skript nutzen, das vor dem 13. April 2021 heruntergeladen wurde, ersetzen Sie es durch das neue.

**(2) Das Skript ausführen**

Führen Sie es im Ordner aus.

~~~
# Linux, Mac
sh ExmentUpdateLinux.sh

# Xserver
sh ExmentUpdateLinuxXserver.sh

# Sakura Internet
sh ExmentUpdateLinuxSakura.sh

# Windows
ExmentUpdateWindows.bat
~~~

Das Skript erledigt der Reihe nach Folgendes.

- Sicherung der Daten
- Das neue Programm holen und austauschen
- Die Datenbank aktualisieren

**Prüfung der Sicherung (Skripte mit `v1.4.2` oder höher in Zeile 2):** Vor der Aktualisierung sieht das Skript in die gerade erstellte Sicherung. Sind die Dateien der Datenbank leer oder abgeschnitten oder fehlen benötigte Tabellen, hält es an, bevor etwas geändert wird. Die Website bleibt, wie sie war. Es liest nicht jede Datei bis zum Ende und bemerkt daher möglicherweise nicht, dass eine andere `.sql`-Datei als die der fünf Haupttabellen abgeschnitten ist. Auch die folgenden Punkte gelten für Skripte ab `v1.4.2`.

- Verwenden Sie unter Windows nur eine Datei, deren Zeile 2 `v1.4.2` oder höher angibt. Haben Sie noch die Datei `v1.4.0`, ersetzen Sie sie durch die neue.
- Hat das Skript angehalten, stellen Sie diese Sicherung nicht wieder her. Beheben Sie den angezeigten Grund (bei automatischer Ausführung steht er im Protokoll) und führen Sie das Skript noch einmal aus.
- Häufig fehlt dem Datenbankbenutzer ein Recht: siehe [die benötigten Rechte und den Befehl, der sie vergibt](/de/backup?id=backup-db-rights).
- Können Sie keine Rechte vergeben (zum Beispiel bei einem Hoster), sichern Sie die Datenbank auf einem anderen Weg, etwa mit phpMyAdmin, und aktualisieren Sie mit „B. Mit Befehlen“ weiter unten.
- Liegen die Sicherungen auf S3, FTP oder SFTP, kann das Skript nicht hineinsehen: Es zeigt eine Zeile dazu an und aktualisiert weiter. Prüfen Sie die Sicherung selbst, wie unter [Prüfen, ob eine Sicherung die Datenbank enthält](/de/backup?id=check_backup_db) beschrieben.
- Es aktualisiert Exment 6.2, 7.0, 7.1, 7.2 und 7.3, jeweils innerhalb der Versionslinie. Bei einer anderen Version (z. B. einer Entwicklungsversion) oder wenn die Version nicht bekannt ist, hält es vor der Aktualisierung an.
- Zwei Läufe gleichzeitig im selben Ordner sind nicht möglich (Skripte für Linux, Mac, Xserver und Sakura). Während eines Laufs liegt im Exment-Ordner ein Ordner `exment-update.lock`, der am Ende entfernt wird. Wurde ein Lauf gewaltsam beendet (zum Beispiel durch einen Ausfall des Servers), bleibt er liegen. Ist er älter als 12 Stunden, weist der nächste Lauf in einer Zeile darauf hin und aktualisiert weiter. Bis dahin meldet ein Lauf nur „Another run of this script is going on …“. Um das Skript sofort auszuführen, vergewissern Sie sich, dass kein Lauf aktiv ist, führen Sie im Exment-Ordner `rm -r exment-update.lock` aus und starten Sie das Skript erneut. Auch das Skript für Windows läuft nicht zweimal gleichzeitig; nach einem gewaltsamen Ende bleibt nichts liegen, das Sie löschen müssten.
- Wurde eine Aktualisierung unterbrochen und startet Exment nicht mehr, führen Sie das Skript erneut aus: Es zeigt, was zu tun ist (die Skripte für Linux, Xserver und Sakura kehren zu den früheren Paketen zurück, das für Windows installiert die neuen Pakete noch einmal). Tun Sie das und starten Sie das Skript danach noch einmal. Eine Website ohne `composer.lock` kehrt nicht zur früheren Version zurück; der nächste Lauf schließt die Aktualisierung ab.
- Wurde ein früheres `composer update` unterbrochen und gehört die Version in `composer.lock` zu einer anderen Versionslinie als das installierte Exment, hält das Skript vor der Aktualisierung an und zeigt, wie es weitergeht. Führen Sie dies aus und starten Sie das Skript danach erneut.
- Auf Websites mit SQL Server ist es nicht verwendbar: Die Sicherung von Exment funktioniert dort nicht, daher hält das Skript immer vor der Aktualisierung an. Erstellen Sie eine [Sicherung für SQL Server](/de/backup_sqlserver) und aktualisieren Sie mit „B. Mit Befehlen“ weiter unten.
- v1.4.2 wurde auf echten Servern von Xserver und Sakura Internet noch nicht geprüft.
- Hält die Aktualisierung der Datenbank an und können Sie die Ursache nicht beheben, siehe [Zur Version vor der Aktualisierung zurückkehren](/de/update?id=go-back).

#### B. Mit Befehlen
Führen Sie zuerst „2. Eine Sicherung erstellen“ oben aus.  
Führen Sie danach im Ordner die folgenden Befehle aus.

~~~
cd (Stammverzeichnis des Projekts)
composer update
php artisan exment:update
~~~

**Wenn Sie bei 7.2, 7.1 oder 7.0 bleiben oder von 7.0 oder 7.1 auf 7.2 aktualisieren möchten**, führen Sie statt der obigen Befehle diese vier Zeilen aus (für 7.2 unverändert `~7.2.0`; um bei 7.1 zu bleiben `~7.1.0`, um bei 7.0 zu bleiben `~7.0.0`). Je nach composer.json bringt `composer update` allein die Website auf eine neuere Linie wie 7.3.

~~~
composer require --no-update "exceedone/exment:~7.2.0"
composer config audit.ignore PKSA-2q83-1815-s24b
composer update
php artisan exment:update
~~~

- Die zweite Zeile schreibt die Liste neu: Nummern, die Sie selbst unter config → audit → ignore eingetragen haben, verschwinden. Schreiben Sie in diesem Fall alle Nummern, durch Leerzeichen getrennt, in einen Befehl.
- Websites, deren composer.json noch `aacotroneo/laravel-saml2` enthält: Verwenden Sie die Befehle in den [Versionshinweisen](/release_note) (7.1 und 7.0, Englisch) oder in [Updating Exment](/update_vs_upgrade) (7.2, Englisch).
- Auf einer produktiven Website (APP_ENV=production) mit Exment 7.1 oder 7.0 fragt `php artisan exment:update` „Are you sure you want to run this command?“. „No“ ist vorausgewählt: Drücken Sie y, prüfen Sie, dass „● Yes“ angezeigt wird, und drücken Sie dann die Eingabetaste. Nur mit der Eingabetaste erscheint „Command cancelled.“, und die Datenbank wird nicht aktualisiert: Führen Sie den Befehl dann noch einmal aus. Ohne Terminal (zum Beispiel cron) wird nicht gefragt: Es erscheint „Command cancelled.“, und die Datenbank wird nicht aktualisiert (der Exit-Code ist 0). Führen Sie in diesem Fall direkt danach `php artisan migrate --force` aus.

**Websites mit 6.2** führen diese drei Zeilen aus. Fügen Sie kein `-W` hinzu und verwenden Sie kein `composer update` ohne Paketnamen.

~~~
composer require --no-update "exceedone/exment:~6.2.24"
composer update exceedone/exment exceedone/laravel-admin
php artisan exment:update
~~~

- Websites, deren composer.json noch `aacotroneo/laravel-saml2` enthält: Verwenden Sie die Schritte dafür in den [Versionshinweisen](/release_note) der neuesten Version von 6.2 (Englisch).
- Auf einer produktiven Website (APP_ENV=production) mit Exment 6.2 fragt `php artisan exment:update` „Are you sure you want to run this command?“. „No“ ist vorausgewählt: Drücken Sie y, prüfen Sie, dass „● Yes“ angezeigt wird, und drücken Sie dann die Eingabetaste. Nur mit der Eingabetaste erscheint „Command cancelled.“, und die Datenbank wird nicht aktualisiert: Führen Sie den Befehl dann noch einmal aus. Ohne Terminal (zum Beispiel cron) wird nicht gefragt: Es erscheint „Command cancelled.“, und die Datenbank wird nicht aktualisiert (der Exit-Code ist 0). Führen Sie in diesem Fall direkt danach `php artisan migrate --force` aus.

Prüfen Sie zum Schluss immer zweierlei: `php artisan migrate:status` zeigt keine Einträge mit „Pending“ (die Version allein zeigt nicht, ob die Datenbank aktualisiert wurde), und `composer show exceedone/exment` zeigt die Version. Ist es nicht die neueste Ihrer Linie, sehen Sie in den [Versionshinweisen](/release_note) (Englisch) nach.

- Kurz nach dem Erscheinen einer neuen Version wird sie manchmal noch nicht gefunden. Warten Sie dann 10 bis 20 Minuten und führen Sie die Befehle noch einmal aus.
- (Websites mit 7.0 bis 7.3) Hält `composer update` mit „security advisories“ an, sehen Sie in der composer.json unter config → audit → ignore nach. Steht dort nichts, führen Sie `composer config audit.ignore PKSA-2q83-1815-s24b` aus und starten das Update erneut. Stehen dort schon Nummern, ergänzen Sie diese Liste, damit sie erhalten bleiben (der Hinweis betrifft tcpdf; Websites aus dem offiziellen zip haben den Eintrag von Anfang an). Hält es an, bleibt die Website auf ihrer bisherigen Version. Websites ab 7.3.12 können stattdessen `php artisan exment:update` ausführen; das korrigiert es und aktualisiert.
- (Websites mit 7.2 oder 7.3) Hält der Befehl mit „security advisories“ an und nennt `robrichards/xmlseclibs`, führen Sie `composer update exceedone/exment -o` und danach `php artisan exment:update --no-composer` aus. Nur Exment wird aktualisiert, die anderen Pakete behalten ihre Version. Hält es an, bleibt die Website auf ihrer bisherigen Version. Nehmen Sie diesen Hinweis nicht in die Liste der ignorierten auf. Mit `--no-composer` zeigt der Bildschirm, was zu korrigieren ist, und Befehle zum Ausführen von Hand (`composer require …`, `composer update -W`); führen Sie diese vorerst nicht aus.
- Auf einer Produktivseite (`APP_ENV=production`) erscheint eine Rückfrage, bevor die Datenbank geändert wird. Wenn Sie ohne Bildschirm arbeiten (Skript, cron, CI), nutzen Sie `php artisan exment:update --force`. In 6.2, 7.0 und 7.1 gibt es `--force` nicht: Führen Sie dort `php artisan exment:update` und danach `php artisan migrate --force` aus.

**Auf einem Mietserver (Xserver usw.)**

- Auf Xserver führen Sie statt `composer update` den Befehl `composer update --ignore-platform-reqs` aus. Denn auf Xserver ist die PHP-Erweiterung Sodium nicht von Anfang an installiert (wenn Sie sie unbedingt installieren möchten, fragen Sie den Support von Xserver).
- Bei Sakura Internet führen Sie statt `composer update` den Befehl `nice -n 20 composer update --ignore-platform-req=ext-sodium` aus, denn dem PHP des Mietservers von Sakura fehlt die Erweiterung sodium. Auch das Update-Skript und die automatische Aktualisierung können aus demselben Grund anhalten. Aktualisieren Sie dann mit den Befehlen dieses Abschnitts (B).
- Das `php`, das über SSH läuft, kann eine andere Version sein als das PHP, das im Verwaltungsbildschirm des Servers gewählt ist. Prüfen Sie mit `php --version`, ob es dieselbe Version ist. Wenn nicht, verlinken Sie `~/bin/php` auf diese Version oder schreiben Sie den Pfad ganz aus, zum Beispiel `/usr/bin/php8.3 artisan exment:update` ([Mietserver](/de/install_rental)).

#### C. Automatische Aktualisierung
Jeden Tag wird geprüft, ob es eine neue Version gibt. Wenn ja, läuft das Update-Skript. Wie Sie das einrichten, steht unter [Automatische Aktualisierung](/de/update_auto).

- Die automatische Aktualisierung reicht nur so weit wie die „Normale Aktualisierung“. **Große Versionswechsel wie von v6 auf v7 macht sie nicht**. Einzelheiten stehen unten unter „[Versionsnummern und Reichweite einer Aktualisierung](/de/update?id=Versionsnummern-und-Reichweite-einer-Aktualisierung)“.

#### D. Dateien mit dem Zip ersetzen (wenn Composer-Befehle nicht nutzbar sind)
Mit dem Zip installierte Sites: erst eine Sicherung anlegen, dann so vorgehen (das Zip der Reihe Ihrer jetzigen Version, bei 6.2 also das neueste Zip von 6.2; wählen Sie die Datei unter [Download](https://exment.net/download/) in der Zeile Ihrer Reihe).

<span class="red bold">Weder über noch neben dem jetzigen Ordner entpacken (die `.env` im Zip würde die Datenbankeinstellungen und den `APP_KEY` ersetzen; der Ordner im Zip heißt `exment`, daneben entpackt überschreibt er den jetzigen ebenso).</span>

1. Das Zip in einem anderen Ordner entpacken, etwa `/tmp`.
2. Die jetzige Site in den Wartungsmodus setzen:

    ```
    php artisan down --render="errors::503"
    ```

3. Im neuen Ordner `storage` löschen und die jetzigen `storage`, `.env`, `app/Exment`, `app/Admin` (falls vorhanden) sowie selbst hinzugefügte oder geänderte Dateien in `public` und `config` hineinkopieren (gleicher Besitzer, gleiche Rechte). `bootstrap/cache/*.php` im neuen Ordner leeren (den Ordner behalten).
4. Die Ordnernamen tauschen (z. B. den jetzigen Ordner in `exment_old`, den neuen in `exment` umbenennen; den alten Ordner behalten).
5. Im neuen Ordner ausführen; `up` erst, wenn `migrate:status` keine Einträge mit „Pending“ mehr zeigt:

    ```
    php artisan exment:update
    php artisan migrate:status
    php artisan up
    ```

- Wenn Sie zum alten Ordner zurückkehren, dort ebenfalls `php artisan up` ausführen.
- Sites mit per Composer hinzugefügten Paketen (SAML, LDAP, S3 ...) mit den Composer-Schritten aktualisieren.

### Aktualisierung von einer alten Version
Bei den folgenden Versionswechseln gibt es Schritte von Hand. Mit dem Update-Skript und der automatischen Aktualisierung gelingen sie nicht.  
Bitte lesen Sie die Seiten aller Versionswechsel, die zwischen Ihrer aktuellen Version und der neuesten Version liegen.

| Versionswechsel | Seite mit den Schritten |
|---|---|
| v3.x oder niedriger → v4.0.x | [Aktualisierung auf v4.0](/update/v4_0) (Englisch) |
| v4.3.x oder niedriger → v4.4.x oder höher | [Aktualisierung auf v4.4](/update/v4_4) (Englisch) |
| v4.4.x oder niedriger → v5.0.0 oder höher | [Aktualisierung auf v5.0](/update/v5_0_php8) (Englisch) |
| v5.0.x oder niedriger → v6.0.0 oder höher | [Aktualisierung auf v6.0](/update/v6_0_php8) (Englisch) |
| <span class="red bold">v6.x oder niedriger → v7.0.0 oder höher</span> | <span class="red bold">[Aktualisierung auf v7.0](/update/v7_0_0)</span> (Englisch) (die Laravel-Version und der Namensraum der Bibliothek für die Verwaltungsbildschirme ändern sich) |
| <span class="red bold">v7.2.x oder niedriger → v7.3.0 oder höher</span> | <span class="red bold">[Aktualisierung auf v7.3](/de/update/v7_3_0)</span> (die Bibliothek der Verwaltungsbildschirme wird 2.x: je nach composer.json bleibt die Website mit `composer update` allein auf v7.2) |

- Wie lange welche Version Korrekturen bekommt, steht unter [Supportzeitraum](/de/support_policy).

## 4. Nach der Aktualisierung prüfen
- Drücken Sie im Browser **Ctrl+F5** (vollständiges Neuladen) und laden Sie den Bildschirm neu.
- Prüfen Sie unter „Systemeinstellungen“ → „Informationen zur Systemversion“, ob die neue Version da ist.
- Prüfen Sie, ob Ihre wichtigsten Tabellen dieselbe Anzahl von Datensätzen haben wie vor der Aktualisierung.
- Öffnen Sie einige Daten und prüfen Sie, ob die Werte und die angehängten Dateien angezeigt werden. Probieren Sie auch die Seiten, die Sie täglich benutzen, je einmal aus (Listen, Anlegen, Speichern, Drucken von Dokumenten usw.).
- Führen Sie auf dem Server `php artisan migrate:status` aus und prüfen Sie, dass nichts „Pending“ ist. Ist noch etwas offen, führen Sie `php artisan exment:update` noch einmal aus.
- Bei einem Fehler lesen Sie [Fehlerbehebung](/de/troubleshooting).
- Prüfen Sie nach der Aktualisierung in der „Funktionsverwaltung“ die neuen Versionen der mitgelieferten offiziellen Plugins (siehe unten „[Aktualisierungen und die mitgelieferten offiziellen Plugins](/de/update?id=aktualisierungen-und-die-mitgelieferten-offiziellen-plugins)“).

<a id="go-back"></a>

### Zur Version vor der Aktualisierung zurückkehren
Beheben Sie zuerst den Grund, der auf dem Bildschirm oder im Protokoll steht, und aktualisieren Sie erneut. Nur wenn das nicht möglich ist, kehren Sie wie folgt zur Version vor der Aktualisierung zurück (Beispiel für eine mit composer installierte Website; unter Windows tun Sie dasselbe etwa mit dem Explorer).

<span class="red bold">Daten, die nach der Sicherung eingegeben oder geändert wurden, gehen verloren.</span> Exportieren Sie vorher, was Sie brauchen.

**Sehen Sie vor dem Zurückkehren nach, von wann die Sicherung ist.** Wenn der Aktualisierungs-Batch zweimal hintereinander angehalten hat, verwenden die angezeigten Schritte die Sicherung von vor der ersten Aktualisierung. Wurde die Website danach weiter benutzt, gehen die dazwischen eingegebenen Daten verloren. Löschen Sie die neuere Sicherung vom Beginn des zweiten Laufs (in `storage/app/backup/list`) nicht. Wurden nach dem ersten Lauf Daten eingegeben, fragen Sie vor dem Zurückkehren den Administrator der Website oder die Firma, die sie eingerichtet hat.

Sie brauchen `composer.json` und `composer.lock` von vor der Aktualisierung und das Zip der Sicherung von vor der Aktualisierung (in `storage/app/backup/list`). [Sehen Sie zuerst in das Zip](/de/backup?id=check_backup_db). Hat ein Update-Skript ab `v1.4.2` bei der Aktualisierung der Datenbank angehalten, liegen die beiden früheren Dateien im Exment-Ordner unter den Namen `composer.json.before-update` und `composer.lock.before-update`.

1. Halten Sie cron, die Queue-Worker und die automatische Aktualisierung an.
2. Führen Sie im Exment-Ordner diese Befehle aus. **Zuerst die Programme, danach die Datenbank** (umgekehrt wird die Datenbank wieder in die neue Form gebracht). Schreiben Sie den Namen der Zip-Datei ohne `.zip`.

~~~
mv vendor vendor.failed
cp (Ordner mit den Kopien)/composer.json composer.json
cp (Ordner mit den Kopien)/composer.lock composer.lock
composer install --no-plugins
php artisan exment:restore (Name der Zip-Datei) --yes
php artisan exment:update
~~~

- Fügen Sie auf Xserver bei `composer install` auch `--ignore-platform-reqs` hinzu.
- Fügen Sie bei Sakura Internet bei `composer install` auch `--ignore-platform-req=ext-sodium` hinzu.
- **Wenn Sie zu einer Version von 6.2 zurückkehren:** Führen Sie nach `composer install` und vor der Wiederherstellung die Zeile unter [Vor dem Wiederherstellen auf 6.2](/de/backup?id=restore-emoji-62) aus.
- Die letzte Zeile `php artisan exment:update`: Antworten Sie auf einer produktiven Website (APP_ENV=production) mit yes, wenn gefragt wird. Lassen Sie sie nicht weg: Sonst bleiben Bildschirmdateien der neueren Version liegen, und Seiten nach der Anmeldung können einen Fehler (500) zeigen.
- Während der Rückkehr (von `composer install` bis zum letzten `exment:update`) können Seiten einen Fehler (500) zeigen. Nach der letzten Zeile öffnen sie sich wieder.
- Zeigt die Anmeldeseite nach der Rückkehr weiterhin einen Fehler (500), sind vielleicht Bildschirmdateien der neueren Version übrig. `php artisan view:clear` meldet „cleared successfully“ auch dann, wenn es sie nicht löschen konnte. Ist unter Linux der Benutzer, der die Befehle eingibt, nicht der Benutzer des Webservers, führen Sie im Exment-Ordner `sudo -u www-data find storage/framework/views -maxdepth 1 -type f -name '*.php' -delete` aus (setzen Sie für `www-data` den Benutzer Ihres Webservers ein, zum Beispiel `apache` oder `nginx`). Gelöscht werden nur die Bildschirmdateien; sie werden beim Öffnen der Website neu erstellt.
- Steht in den Zeilen, die das Update-Skript für die Rückkehr anzeigt, auch `php artisan view:clear`, geben Sie diese Zeile ebenfalls ein, selbst wenn `composer install` davor mit einem Fehler geendet hat. Beheben Sie danach die Ursache des Fehlers, und geben Sie die angezeigte Zeile mit `composer install` noch einmal ein.
- Mit einem alten Composer (zum Beispiel 2.5) kann `composer install` mit „TypeError“ abbrechen. Führen Sie dieselbe Zeile noch einmal aus und machen Sie dann mit den nächsten Zeilen weiter.
- Ist die Version, zu der Sie zurückkehren, 7.2.16 oder neuer (7.2) bzw. 7.3.12 oder neuer (7.3), schreiben Sie die letzte Zeile als `php artisan exment:update --no-composer`. Ohne die Option aktualisiert composer wieder auf die neuere Version. Dies wurde mit der Versionslinie 7.2 unter Linux und Windows geprüft.
- Kehren Sie unter MySQL 8 zu 6.2, 7.0, 7.1 oder einer Version bis 7.2.8 zurück, schalten Sie vor der Wiederherstellung `local_infile` auf dem MySQL-Server ein ([Sicherung](/de/backup)). Ist es ausgeschaltet, können Tabellen leer bleiben.
- Websites mit einem Queue-Worker und `QUEUE_CONNECTION=database` in `.env`: Halten Sie den Worker vor `exment:restore` an, und führen Sie nach der Wiederherstellung, vor dem erneuten Start des Workers, `php artisan queue:clear database --queue=default --force` aus. So werden E-Mails und Webhooks, die bei der Sicherung noch warteten, nicht ein zweites Mal gesendet. Auch die anderen wartenden Aufgaben und alles noch nicht Gesendete werden gelöscht.
- Prüfen Sie die Anmeldung und mit `composer show exceedone/exment` die Version und starten Sie dann, was Sie angehalten haben. Den Ordner `vendor.failed` können Sie danach löschen.
- Ohne Kopie von `composer.lock` kann `composer require` mit der Versionsnummer bei einer älteren Version mit Sicherheitshinweisen abgelehnt werden. Haben Sie eine Sicherung des ganzen Ordners, kehren Sie zu dieser zurück.
- Nach dem Wechsel auf eine andere Versionslinie (zum Beispiel 7.2 → 7.3) lesen Sie auf der Seite dieser Version, wie Sie zurückkehren. Verwenden Sie `php artisan migrate:rollback` nicht.

## Aktualisierungen und die mitgelieferten offiziellen Plugins
Ab Exment v7.2.1 werden die kostenlosen offiziellen Plugins (Projektverwaltung, Support-Desk, Groupware) mit Exment ausgeliefert (das Paket exceedone/exment-plugins-release).

`composer update` und `php artisan exment:update` (ebenso der Aktualisierungs-Batch und die automatische Aktualisierung) bringen mit dem neuen Exment auch die neuen mitgelieferten Plugins. **Die Plugins, die die Website verwendet, werden aber nicht von selbst gewechselt.** Ein Plugin hat Daten und Einstellungen, daher entscheidet ein Systemadministrator, wann gewechselt wird.

Nach einer Aktualisierung hat eine Website deshalb zwei Arten:

| | Wo | Wann es sich ändert |
| --- | --- | --- |
| Das verwendete Plugin | Der Plugin-Ordner der Website und die Datenbank | Wenn ein Systemadministrator es in der „Funktionsverwaltung“ wechselt |
| Das mitgelieferte Plugin | Im Exment-Paket (exceedone/exment-plugins-release) | Wenn Exment aktualisiert wird |

### So wechseln Sie
1. Öffnen Sie die „[Funktionsverwaltung](/de/feature?id=kostenlose-offizielle-plugins-in-exment-enthalten)“. Die mitgelieferten Plugins stehen unter „Kostenlose offizielle Plugins (in Exment enthalten)“.
2. Gibt es eine neue Version, steht dort „Version ○○ ist verfügbar.“ Mit „Auf diese Version aktualisieren“ wechseln Sie. Einstellungen, Menüs und Berechtigungen bleiben erhalten.
3. Die Version vor dem Wechsel bleibt erhalten. Funktioniert etwas nicht, kehren Sie mit „Zurück zur vorherigen Version (○○)“ zurück.

- Es erscheinen nur offizielle Plugins, deren Signatur von Exceed One geprüft werden konnte.
- Enthält eine neue Version eine Sicherheitskorrektur, werden die Systemadministratoren einmal informiert: mit einem Hinweis auf ihrer Startseite und an der Glocke (auf Websites mit E-Mail-Versand auch per E-Mail). Siehe [Hinweis auf Sicherheitskorrekturen](/de/feature?id=hinweis-auf-sicherheitskorrekturen).
- Ein Plugin, für das nie „Verwenden“ gedrückt wurde, wird durch eine Aktualisierung nicht installiert.
- Auf Websites, auf denen der Betreiber die Versionen wechselt (z. B. Exment SaaS), erscheinen keine Schaltflächen; der Betreiber wechselt sie.

### Wenn neue mitgelieferte Versionen ankommen
- Exment 7.2.x verwendet das Paket exceedone/exment-plugins-release im Bereich `~7.2.0`. Daher bringt `composer update` die neuesten mitgelieferten Plugins von 7.2.x, **auch wenn es keine neue Version von Exment selbst gibt** (z. B. kommt ExmentPM 1.7.24 mit dem Paket 7.2.22).
- Beim Ankommen ändern sich die verwendeten Plugins nicht. Sie wechseln nur, wenn ein Systemadministrator in der „Funktionsverwaltung“ auf „Auf diese Version aktualisieren“ klickt.
- Das ZIP von exment.net enthält die mitgelieferten Plugins vom Tag, an dem das ZIP erstellt wurde. Das ZIP wird nur für eine neue Version von Exment neu erstellt. Auch eine aus dem ZIP installierte Website erhält die neueren mitgelieferten Plugins beim nächsten `composer update`.
- Exment 7.3 erhält dieselben mitgelieferten Plugins wie 7.2 (die offiziellen Plugins laufen auf beiden; Exment 7.3 verwendet das Paket im Bereich `^7.2`).

## Versionsnummern und Reichweite einer Aktualisierung
Die Versionsnummer von Exment hat die Form „Major . Minor . Patch“ (Beispiel: v7.1.0). Je nachdem, welche Zahl steigt, läuft die Aktualisierung anders.

| Art | Beispiel | Inhalt | Wie aktualisiert wird |
|---|---|---|---|
| Patch | v7.0.2 → v7.0.3 | Nur Korrekturen von Fehlern und Schwachstellen | Mit der normalen Aktualisierung |
| Minor | v7.0.x → v7.1.0 | Neue Funktionen kommen dazu. Die Bildschirme können sich etwas ändern | Mit der normalen Aktualisierung. Lesen Sie vorher die [Versionshinweise](/release_note) (Englisch) |
| Major | v6.x → v7.0 | Die Anforderungen an Laravel und PHP und der Aufbau des Programms ändern sich stark | **Nicht mit der normalen Aktualisierung**. Aktualisieren Sie nach den Schritten unter „Aktualisierung von einer alten Version“ |

### Warum Major-Versionen nicht automatisch kommen
- Das Update-Skript und die automatische Aktualisierung nutzen `composer update`. `composer update` holt die neueste Version innerhalb des Bereichs, der in `composer.json` steht.
- Steht dort zum Beispiel `"exceedone/exment": "^7.0"`, geht es bis zur neuesten v7.x. Es wird nicht v8. Bei `"^6.2"` geht es nur bis zur neuesten v6.x, auch wenn v7 erschienen ist.
- Wenn Sie v6 nutzen und die automatische Aktualisierung laufen lassen, stellt sie fest, dass es „eine neuere Version (v7) gibt“, und startet jeden Tag das Update-Skript (die Version bleibt die neueste v6.x). Bitte überlegen Sie, ob Sie auf v7 aktualisieren oder die automatische Aktualisierung so lange anhalten.

## Sonstiges
- Eine Entwicklungsversion installieren, zu einer früheren Version zurückkehren, das Programm vorübergehend austauschen: [Entwicklungsversionen und frühere Versionen installieren](/de/update_tmp)
