# Aufbau unter Linux (ausführliche Anleitung)
Hier steht, wie Sie Exment auf einem Linux-Server installieren. Sie gehen Schritt für Schritt vor und prüfen dabei jeden Schritt.  
Wenn Sie mit Linux-Befehlen vertraut sind, können Sie auch die [Kurzanleitung](/de/install_linux) verwenden.  
Die Schritte beginnen mit der Installation des Webservers und bauen alles von Grund auf.

Der grobe Ablauf ist der folgende.

1. (Bei Bedarf) MySQL und Redis bereitstellen
2. Auf dem Webserver PHP, Apache und composer installieren
3. Die Dateien von Exment ablegen und die Berechtigungen einstellen
4. Im Browser die Erstinstallation von Exment ausführen
5. Den Aufgabenplan (cron) einrichten

<figure class="dg" data-dg="linux_shape" role="group" aria-label="Der fertige Aufbau unter Linux">
<div class="dg-row">
<div class="dg-node c-teal h"><i class="dg-i i-globe"></i><div class="dg-t"><b>Browser</b><small>PC oder Smartphone der Nutzer</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-group wide2 c-blue"><div class="dg-title"><i class="dg-i i-server"></i>Linux-Server</div>
<div class="dg-node c-blue main"><i class="dg-i i-globe"></i><div class="dg-t"><b>Apache und PHP</b><small>Von außen ist nur „public“ sichtbar</small></div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-node c-violet"><i class="dg-i i-folder"></i><div class="dg-t"><b>Exment</b><small>/var/www/exment</small><small>Auch die Anhänge liegen hier</small></div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-node c-green"><i class="dg-i i-data"></i><div class="dg-t"><b>Datenbank</b><small>MySQL. Auch auf einem anderen Server möglich</small></div></div>
</div>
</div>
<figcaption>Exment wird im Browser über den Webserver genutzt. Daten liegen in der Datenbank, Dateien im Exment-Ordner</figcaption>
</figure>

<!-- mv:server_linux -->
**Als Video ansehen (82 Sekunden)**  
Der ganze Ablauf vom leeren Linux-Server bis zur ersten Anmeldung.

<video class="mv" muted playsinline controls preload="none" poster="/media/howto/server_linux_en.webp" width="1280" height="720" aria-label="Aufbau unter Linux" style="max-width:100%;height:auto"><source src="/media/howto/server_linux_x.mp4" type="video/mp4"><track kind="captions" srclang="de" label="Deutsch" src="/docs/media/howto/server_linux_de.vtt" default></video>

<small>Sprache: Englisch, Kokoro (synthetische Stimme), mit deutschen Untertiteln. Daten und Namen sind fiktiv.</small>
<!-- /mv:server_linux -->

## Umgebung
Die Schritte dieser Seite wurden in der folgenden Umgebung erstellt.  
- CentOS Stream
- Apache 2.4
- PHP 8.3.x
- MySQL 8

## Hinweise

- Je nach Umgebung und Version lassen sich die Einstellungen möglicherweise nicht genau nach dieser Anleitung vornehmen. Wir bitten um Verständnis.

- Auf dieser Seite stehen nur die Schritte, um Exment unter Linux zu betreiben.  
Allgemeines IT-Wissen wie SSH, das Anlegen einer Datenbank und Linux-Befehle wird nicht erklärt. Wir bitten um Verständnis.  

- **Diese Anleitung setzt voraus, dass Sie sie mit einem Administratorkonto ausführen. Wenn ein Benutzer ohne Administratorkonto sie ausführt, setzen Sie "sudo" vor die Befehle**.

- Wenn bei der Installation ein Fehler auftritt, lesen Sie [Häufige Fragen und Fehlerbehebung](/de/troubleshooting).


## Installationsschritte unter Linux

### MySQL (optional)
Führen Sie dies nur aus, wenn Sie es brauchen. Es sind die Schritte zur Installation von MySQL, wenn Sie einen eigenen MySQL-Server anlegen.  
※Wenn Sie einen externen Dienst wie AWS RDS verwenden, sind die Schritte auf der Seite des MySQL-Servers nicht nötig.  
※Die Schritte stehen jetzt auf der Seite [MySQL-Installation](/de/install_mysql).

### Redis (optional)
※Die Schritte stehen jetzt auf der Seite [Treiber für Sitzung und Cache ändern](/de/additional_session_cache_driver).

### Webserver
Gehen Sie in dieser Reihenfolge vor. Prüfen Sie nach jedem Schritt, dass kein Fehler angezeigt wird.

#### 1. Pakete aktualisieren und die nötigen Werkzeuge installieren

~~~ bash
dnf -y upgrade
dnf install -y wget firewalld unzip git
~~~

#### 2. PHP 8.3 installieren

- Fügen Sie das Remi-Repository hinzu, das PHP 8.3 bereitstellt, und das dafür nötige EPEL.

~~~ bash
dnf install epel-release -y
dnf install https://rpms.remirepo.net/enterprise/remi-release-9.rpm -y
dnf install dnf-utils -y
~~~

- Wechseln Sie zu PHP 8.3.

~~~ bash
dnf module reset php -y
dnf module enable php:remi-8.3 -y
~~~

- Prüfen Sie den Wechsel. Wenn in der Liste bei remi-8.3 ein [e] steht, ist alles in Ordnung.

~~~ bash
dnf module list php
~~~

- Installieren Sie PHP und die zugehörigen Bibliotheken.

~~~ bash
dnf install php php-cli php-common php-mbstring php-mysqli php-dom php-gd php-zip php-sodium php-process -y
~~~

- Prüfen Sie die Version. Wenn „PHP 8.3.…“ angezeigt wird, ist dieser Schritt fertig.

~~~ bash
php -v
~~~

#### 3. Apache installieren und starten
Mit der zweiten Zeile startet Apache auch nach einem Neustart des Servers automatisch.

~~~ bash
dnf install httpd -y
systemctl enable httpd.service
systemctl start httpd.service
~~~

#### 4. Webzugriffe in der Firewall erlauben
※Passen Sie die Einstellungen an die Sicherheit an, die Sie brauchen.

~~~ bash
systemctl start firewalld
systemctl enable firewalld
firewall-cmd --add-service=http --zone=public --permanent
firewall-cmd --add-service=https --zone=public --permanent
systemctl reload firewalld
~~~

#### 5. composer installieren

~~~ bash
cd ~
php -r "copy('https://getcomposer.org/installer', 'composer-setup.php');"
php composer-setup.php
php -r "unlink('composer-setup.php');"
mv composer.phar /usr/local/bin/composer
~~~

- Setzen Sie das SELinux-Label neu, damit auch Apache composer ausführen kann.

~~~ bash
restorecon /usr/local/bin/composer
~~~

- Sorgen Sie dafür, dass PHP (php-fpm) composer findet. Öffnen Sie die Einstellungsdatei, löschen Sie das `;` am Anfang der Zeile `;env[PATH] = /usr/local/bin:/usr/bin:/bin` und speichern Sie.

~~~ bash
vi /etc/php-fpm.d/www.conf
~~~

- Prüfen Sie das Ergebnis. Wenn die Version angezeigt wird, zum Beispiel „Composer version 2.…“, ist dieser Schritt fertig.

~~~ bash
sudo -u apache /usr/local/bin/composer --version
~~~

※Führen Sie composer als normaler Benutzer oder als apache aus, nicht als root. Als root erscheint die Frage „Continue as root/super user [yes]?“, und composer wartet auf eine Antwort.

#### 6. PHP-Einstellungen ändern
Legen Sie eine Einstellungsdatei mit den für Exment empfohlenen Werten an (siehe „Empfohlene Einstellungen“ unter [Servereinstellungen](/de/server?id=Empfohlene-Einstellungen)).  
Ändern Sie diese Datei auch, wenn Sie die unter [PHP-Einstellungswerte ändern](/de/additional_php_ini) beschriebenen Werte wie Speichermenge oder Timeout ändern.

~~~ bash
tee /etc/php.d/99-exment.ini <<'EOF'
memory_limit = 512M
max_input_vars = 10000
upload_max_filesize = 10M
post_max_size = 10M
max_file_uploads = 100
max_execution_time = 180
EOF
~~~

#### 7. Nur den Ordner „public“ von Exment veröffentlichen
Legen Sie eine Einstellungsdatei für Apache an. <span class="red bold">Im Web wird nur der Ordner `public` von Exment veröffentlicht.</span> Wenn Sie den Ordner `exment` veröffentlichen, kann die Einstellungsdatei mit den Passwörtern (.env) von außen gelesen werden.

~~~ bash
tee /etc/httpd/conf.d/exment.conf <<'EOF'
<VirtualHost *:80>
  DocumentRoot /var/www/exment/public
  <Directory /var/www/exment/public>
    AllowOverride All
    Require all granted
  </Directory>
</VirtualHost>
EOF
~~~

#### 8. (Empfohlen) Den Anmeldebenutzer zur Gruppe apache hinzufügen
Danach kann der Anmeldebenutzer die Dateien im Ordner exment bearbeiten. Die Gruppe gilt erst, wenn Sie sich erneut per SSH verbinden.  
※Ersetzen Sie `(Anmeldebenutzer)` durch Ihren Benutzernamen.

~~~ bash
usermod -aG apache (Anmeldebenutzer)
~~~

#### 9. (Nur wenn die Datenbank auf einem anderen Server liegt) Den Befehl mysql installieren
Exment verwendet die Befehle `mysql` und `mysqldump`, zum Beispiel für Sicherungen. Wenn Sie MySQL auf demselben Server installieren, ist dieser Schritt nicht nötig.

- Fügen Sie das MySQL-Repository hinzu.

~~~ bash
rpm -ivh https://dev.mysql.com/get/mysql84-community-release-el9-2.noarch.rpm
rpm --import https://repo.mysql.com/RPM-GPG-KEY-mysql-2023
dnf clean packages
dnf update -y
~~~

- Prüfen Sie, dass `mysql-community-client` gefunden wird.

~~~ bash
dnf search mysql-community-client
~~~

- Installieren Sie es.

~~~ bash
dnf -y install mysql-community-client
~~~

Wenn „Error: Unable to find a match: mysql-community-client“ angezeigt wird, führen Sie den folgenden Befehl aus und installieren Sie danach noch einmal.

~~~ bash
dnf -y module disable mysql
~~~

#### 10. Die Dateien von Exment ablegen
Laden Sie das neueste Exment herunter und entpacken Sie es.  
※Dies sind die Schritte der einfachen Installation. Bei der manuellen Installation legen Sie die Dateien nach der Seite [Manuelle Installation](/de/quickstart_manual) ab.

~~~ bash
cd /var/www
wget https://exment.net/downloads/en/exment.zip
unzip exment.zip
rm exment.zip -f
cd exment
~~~

#### 11. Dateiberechtigungen einstellen

- Ändern Sie den Eigentümer des Ordners auf den Benutzer, der Apache ausführt (apache).

~~~ bash
chmod 0775 /var/www/exment
chown -R apache:apache /var/www/exment
~~~

- Vergeben Sie Berechtigungen für die Ordner, in die Exment schreibt. Führen Sie je nach Installationsart **nur einen** der beiden Befehle aus.  
Sie werden nach dem Benutzernamen und dem Gruppennamen gefragt. `[apache]` wird bereits angezeigt, drücken Sie also einfach zweimal die Eingabetaste.

~~~ bash
# Bei der einfachen Installation
php artisan exment:setup-dir --easy=1
~~~

~~~ bash
# Bei der manuellen Installation
php artisan exment:setup-dir
~~~

- Starten Sie Apache und PHP (php-fpm) neu.

~~~ bash
systemctl restart php-fpm httpd
~~~

#### 12. SELinux-Einstellungen hinzufügen
SELinux ist eine Sicherheitsfunktion von Linux. Sie begrenzt, wohin Apache schreiben und sich verbinden darf. <span class="red bold">Sie müssen SELinux nicht abschalten.</span> Fügen Sie nur die Erlaubnisse hinzu, die Exment braucht.  
※Wenn `getenforce` „Disabled“ ausgibt, ist dieser Schritt nicht nötig.

- Installieren Sie die Befehle für diese Einstellungen.

~~~ bash
dnf install -y policycoreutils-python-utils
~~~

- Erlauben Sie das Schreiben in die zwei Ordner, in die Exment immer schreibt. Das ist nötig, um Protokolle, Anhänge, Plugins usw. zu speichern.

~~~ bash
semanage fcontext -a -t httpd_sys_rw_content_t "/var/www/exment/storage(/.*)?"
semanage fcontext -a -t httpd_sys_rw_content_t "/var/www/exment/bootstrap/cache(/.*)?"
~~~

- (Nur bei der einfachen Installation) Erlauben Sie das Schreiben an den Orten, die nur während der Installation beschrieben werden. In Schritt 14 nehmen Sie das zurück.

~~~ bash
semanage fcontext -a -t httpd_sys_rw_content_t "/var/www/exment/(app|config|public|resources)(/.*)?"
semanage fcontext -a -t httpd_sys_rw_content_t "/var/www/exment/\.env"
~~~

- Wenden Sie die bisherigen Einstellungen auf die Dateien an.

~~~ bash
restorecon -R /var/www/exment
~~~

- Erlauben Sie die Verbindung zur Datenbank. Das ist auch nötig, wenn die Datenbank auf demselben Server liegt.

~~~ bash
setsebool -P httpd_can_network_connect_db on
~~~

- (Nur bei Bedarf) Wenn Sie Funktionen nutzen, die sich per https nach außen verbinden, zum Beispiel Webhooks oder die Exment-Neuigkeiten auf der Startseite, erlauben Sie auch Verbindungen nach außen.

~~~ bash
setsebool -P httpd_can_network_connect on
~~~

#### 13. Die Erstinstallation im Browser ausführen
Öffnen Sie im Browser Ihres PCs `http://(IP-Adresse des Servers)/admin`. Wenn der Installationsbildschirm erscheint, folgen Sie den Schritten der [einfachen Installation](/de/quickstart_easy). Öffnet sich die Seite mit `/admin` nicht, lassen Sie `/admin` weg.

#### 14. (Nur bei der einfachen Installation) Berechtigungen zurücknehmen
Führen Sie nach der Erstinstallation die folgenden Befehle aus. Sie nehmen die Berechtigungen zurück, die nur bei der Installation nötig sind.  
Auch hier werden Sie nach dem Benutzernamen und dem Gruppennamen gefragt. Drücken Sie zweimal die Eingabetaste.

~~~ bash
cd /var/www/exment
php artisan exment:setup-dir --easy_clear=1
~~~

Entfernen Sie auch die SELinux-Erlaubnisse, die nur während der Installation nötig sind.

~~~ bash
semanage fcontext -d "/var/www/exment/(app|config|public|resources)(/.*)?"
semanage fcontext -d "/var/www/exment/\.env"
restorecon -R /var/www/exment
~~~

※Bevor Sie eine Sicherung über den Bildschirm wiederherstellen, fügen Sie die Erlaubnisse für „die Orte, die nur während der Installation beschrieben werden“ aus Schritt 12 noch einmal hinzu.

#### 15. Die Berechtigung der Einstellungsdatei einstellen
Stellen Sie die Einstellungsdatei (`.env`) so ein, dass andere sie nicht lesen können.

~~~ bash
chmod 640 /var/www/exment/.env
~~~

#### 16. Den Aufgabenplan (cron) einrichten
Benachrichtigungen und automatische Sicherungen laufen nur, wenn cron eingerichtet ist. Richten Sie es nach der Seite [Aufgabenplan](/de/additional_task_schedule) ein.

## Wenn es nicht funktioniert

| Was Sie sehen | Was Sie prüfen |
| --- | --- |
| Im Browser kommt keine Antwort | Die Firewall-Einstellungen in Schritt 4. Bei einem Cloud-Server erlauben Sie Port 80 auch in den Einstellungen der Cloud (zum Beispiel in der Sicherheitsgruppe von AWS) |
| Statt Exment erscheint die Testseite von Apache | Den Inhalt der Einstellungsdatei aus Schritt 7, und ob Sie danach `systemctl restart httpd` ausgeführt haben |
| „Permission denied“ oder ein Fehler, dass .env nicht geschrieben werden kann | Die Berechtigungen aus Schritt 11 und die SELinux-Einstellungen aus Schritt 12 |
| „Die Installation von Composer konnte nicht bestätigt werden.“ wird angezeigt | `restorecon` in Schritt 5 und die Einstellung `env[PATH]` in www.conf. Führen Sie nach der Korrektur `systemctl restart php-fpm` aus |
| `php -v` zeigt nicht Version 8.3 | Beginnen Sie noch einmal in Schritt 2 ab „Wechseln Sie zu PHP 8.3“ |
| Keine Verbindung zur Datenbank | Hostname, Port und Berechtigungen des Benutzers sowie die Einstellung `setsebool` aus Schritt 12. Wenn die Datenbank MariaDB ist, wählen Sie als Typ „MariaDB“ |

Zu anderen Fehlern lesen Sie [Häufige Fragen und Fehlerbehebung](/de/troubleshooting).
