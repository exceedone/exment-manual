# Aktualisierung
Dies sind die Schritte, um Exment auf eine neue Version zu bringen.  
Was sich in welcher Version geändert hat, steht in den [Versionshinweisen](/release_note) (Englisch).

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

※ Wenn Sie das „Update-Skript“ unten nutzen, erstellt das Skript die Sicherung automatisch.

※ Wenn Sie einen MySQL-Server selbst mit `mysqldump` sichern, lesen Sie zuerst [Wenn Sie mysqldump selbst verwenden](/de/backup?id=mysqldump-mysql).

## 3. Aktualisieren
### Welche Schritte Sie nutzen
Das hängt von der aktuellen Version und von der Zielversion ab.

| Aktuelle Version | Was zu tun ist |
|---|---|
| **v7.x** (innerhalb von v7 auf eine neuere Version) | Die „[Normale Aktualisierung](/de/update?id=Normale-Aktualisierung)“ unten genügt. <span class="red bold">Aber v7.2.x → v7.3.0 oder höher: siehe [Aktualisierung auf v7.3](/de/update/v7_3_0)</span> (je nach composer.json bleibt die Website mit `composer update` allein auf v7.2) |
| <span class="red bold">**v7.3.x → v8.0.0 oder höher**</span> | <span class="red bold">Die 3 Schritte von [Aktualisierung auf v8.0](/de/update/v8_0_0)</span> (v8.0 braucht PHP 8.3 oder neuer und Laravel 13: `composer update` allein bleibt auf v7.3. Aus v7.4 wurde v8.0) |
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
| Windows | ExmentUpdateWindows.bat (in Vorbereitung) |
| Linux | Die Befehle unten (`ExmentUpdateLinux.sh`) |
| Xserver | Die Befehle unten (`ExmentUpdateLinuxXserver.sh`) |
| Sakura Internet | Die Befehle unten (`ExmentUpdateLinuxSakura.sh`) |
| Mac | [ExmentUpdateLinux.sh](https://exment.net/downloads/cmd/ExmentUpdateLinux.sh) herunterladen, in den Ordner legen und `chmod 775 ExmentUpdateLinux.sh` ausführen |

Die Datei für Windows (ExmentUpdateWindows.bat, `v1.4.0`) ist in Vorbereitung: Eine korrigierte Version wird veröffentlicht. Verwenden Sie sie bis dahin bitte nicht, und halten Sie automatische Ausführungen an (Aufgabenplanung usw.). Aktualisieren Sie unter Windows mit den Befehlen ([Aktualisierung](/de/update), „B. Mit Befehlen“).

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
~~~

Das Skript erledigt der Reihe nach Folgendes.

- Sicherung der Daten
- Das neue Programm holen und austauschen
- Die Datenbank aktualisieren

#### B. Mit Befehlen
Führen Sie zuerst „2. Eine Sicherung erstellen“ oben aus.  
Führen Sie danach im Ordner die folgenden Befehle aus.

~~~
cd (Stammverzeichnis des Projekts)
composer update
php artisan exment:update
~~~

**Wenn Sie bei 7.2, 7.1 oder 7.0 bleiben möchten**, führen Sie statt der obigen Befehle diese vier Zeilen aus (für 7.1 `~7.1.0`, für 7.0 `~7.0.0`). Je nach composer.json bringt `composer update` allein die Website auf eine neuere Linie wie 7.3.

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
composer require --no-update "exceedone/exment:~6.2.0"
composer update exceedone/exment exceedone/laravel-admin
php artisan exment:update
~~~

- Websites, deren composer.json noch `aacotroneo/laravel-saml2` enthält: Verwenden Sie die vier Zeilen dafür in den [Versionshinweisen](/release_note) von v6.2.23 (Englisch).
- Auf einer produktiven Website (APP_ENV=production) mit Exment 6.2 fragt `php artisan exment:update` „Are you sure you want to run this command?“. „No“ ist vorausgewählt: Drücken Sie y, prüfen Sie, dass „● Yes“ angezeigt wird, und drücken Sie dann die Eingabetaste. Nur mit der Eingabetaste erscheint „Command cancelled.“, und die Datenbank wird nicht aktualisiert: Führen Sie den Befehl dann noch einmal aus. Ohne Terminal (zum Beispiel cron) wird nicht gefragt: Es erscheint „Command cancelled.“, und die Datenbank wird nicht aktualisiert (der Exit-Code ist 0). Führen Sie in diesem Fall direkt danach `php artisan migrate --force` aus.

Prüfen Sie zum Schluss immer zweierlei: `php artisan migrate:status` zeigt keine Einträge mit „Pending“ (die Version allein zeigt nicht, ob die Datenbank aktualisiert wurde), und `composer show exceedone/exment` zeigt die Version. Ist es nicht die neueste Ihrer Linie, sehen Sie in den [Versionshinweisen](/release_note) (Englisch) nach.

- Kurz nach dem Erscheinen einer neuen Version wird sie manchmal noch nicht gefunden. Warten Sie dann 10 bis 20 Minuten und führen Sie die Befehle noch einmal aus.
- (Websites mit 7.0 bis 7.3) Hält `composer update` mit „security advisories“ an, sehen Sie in der composer.json unter config → audit → ignore nach. Steht dort nichts, führen Sie `composer config audit.ignore PKSA-2q83-1815-s24b` aus und starten das Update erneut. Stehen dort schon Nummern, ergänzen Sie diese Liste, damit sie erhalten bleiben (der Hinweis betrifft tcpdf; Websites aus dem offiziellen zip haben den Eintrag von Anfang an). Hält es an, bleibt die Website auf ihrer bisherigen Version. Websites ab 7.3.12 können stattdessen `php artisan exment:update` ausführen; das korrigiert es und aktualisiert.
- Auf einer Produktivseite (`APP_ENV=production`) erscheint eine Rückfrage, bevor die Datenbank geändert wird. Wenn Sie ohne Bildschirm arbeiten (Skript, cron, CI), nutzen Sie `php artisan exment:update --force`. In 6.2, 7.0 und 7.1 gibt es `--force` nicht: Führen Sie dort `php artisan exment:update` und danach `php artisan migrate --force` aus.

**Auf einem Mietserver (Xserver usw.)**

- Auf Xserver führen Sie statt `composer update` den Befehl `composer update --ignore-platform-reqs` aus. Denn auf Xserver ist die PHP-Erweiterung Sodium nicht von Anfang an installiert (wenn Sie sie unbedingt installieren möchten, fragen Sie den Support von Xserver).
- Das `php`, das über SSH läuft, kann eine andere Version sein als das PHP, das im Verwaltungsbildschirm des Servers gewählt ist. Prüfen Sie mit `php --version`, ob es dieselbe Version ist. Wenn nicht, verlinken Sie `~/bin/php` auf diese Version oder schreiben Sie den Pfad ganz aus, zum Beispiel `/usr/bin/php8.3 artisan exment:update` ([Mietserver](/de/install_rental)).

#### C. Automatische Aktualisierung
Jeden Tag wird geprüft, ob es eine neue Version gibt. Wenn ja, läuft das Update-Skript. Wie Sie das einrichten, steht unter [Automatische Aktualisierung](/de/update_auto).

- Die automatische Aktualisierung reicht nur so weit wie die „Normale Aktualisierung“. **Große Versionswechsel wie von v6 auf v7 macht sie nicht**. Einzelheiten stehen unten unter „[Versionsnummern und Reichweite einer Aktualisierung](/de/update?id=Versionsnummern-und-Reichweite-einer-Aktualisierung)“.

#### D. Dateien mit dem Zip ersetzen (wenn Composer-Befehle nicht nutzbar sind)
Mit dem Zip installierte Sites: erst eine Sicherung anlegen, dann so vorgehen (das Zip der Reihe Ihrer jetzigen Version, z. B. `exment_v6_2_23.zip` für 6.2; siehe [Download](https://exment.net/download/)).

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
| <span class="red bold">v7.3.x oder niedriger → v8.0.0 oder höher</span> | <span class="red bold">[Aktualisierung auf v8.0](/de/update/v8_0_0)</span> (PHP 8.3 oder neuer und Laravel 13: `composer update` allein bleibt auf v7.3) |

- Wie lange welche Version Korrekturen bekommt, steht unter [Supportzeitraum](/de/support_policy).

## 4. Nach der Aktualisierung prüfen
- Drücken Sie im Browser **Ctrl+F5** (vollständiges Neuladen) und laden Sie den Bildschirm neu.
- Prüfen Sie unter „Systemeinstellungen“ → „Informationen zur Systemversion“, ob die neue Version da ist.
- Bei einem Fehler lesen Sie [Fehlerbehebung](/de/troubleshooting).
- Prüfen Sie nach der Aktualisierung in der „Funktionsverwaltung“ die neuen Versionen der mitgelieferten offiziellen Plugins (siehe unten „[Aktualisierungen und die mitgelieferten offiziellen Plugins](/de/update?id=aktualisierungen-und-die-mitgelieferten-offiziellen-plugins)“).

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
