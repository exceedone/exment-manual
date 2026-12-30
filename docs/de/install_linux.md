# Aufbau unter Linux (Kurzanleitung)
Hier steht, wie Sie Exment auf einem Linux-Server installieren. Es ist eine Kurzanleitung für alle, die mit Linux-Befehlen vertraut sind.  
Wenn Sie es zum ersten Mal machen oder jeden Schritt einzeln prüfen möchten, lesen Sie die [ausführliche Anleitung](/de/install_centos_stream).  
Die Schritte beginnen mit der Installation des Webservers und bauen alles von Grund auf.

Der grobe Ablauf ist der folgende.

1. (Bei Bedarf) MySQL und Redis bereitstellen
2. Auf dem Webserver PHP, Apache und composer installieren
3. Die Dateien von Exment ablegen und die Berechtigungen einstellen
4. Im Browser die Erstinstallation von Exment ausführen

## Umgebung
Die Schritte dieser Seite wurden in der folgenden Umgebung geprüft.  
- AlmaLinux 9.9, Rocky Linux 9.9 (kompatibel mit Red Hat Enterprise Linux 9)
- Apache 2.4.62
- PHP 8.3.x (Remi-Repository)
- MySQL 8.4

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
- Aktualisieren Sie zuerst die vorhandenen Pakete und installieren Sie die nötigen Bibliotheken.  

~~~
dnf -y upgrade
dnf install -y wget firewalld unzip git
~~~


- Installieren Sie das Konfigurationspaket des Remi-Repositorys und EPEL, das für dessen Verwendung nötig ist.

~~~
dnf install -y https://dl.fedoraproject.org/pub/epel/epel-release-latest-9.noarch.rpm  
dnf install -y https://rpms.remirepo.net/enterprise/remi-release-9.rpm
~~~

- Wechseln Sie das Repository, das für die php-Pakete verwendet wird.

~~~
dnf module reset php -y
dnf module enable php:remi-8.3 -y
~~~

- Prüfen Sie die Liste der PHP-Pakete, die gerade verwendet werden und die verfügbar sind.  
Wenn bei remi-8.3 ein [e] steht, ist alles in Ordnung.

~~~
dnf module list php
~~~

- Installieren Sie Apache, PHP und die zugehörigen Bibliotheken.

~~~
dnf install -y httpd php php-cli php-common php-fpm php-mbstring php-mysqlnd php-xml php-gd php-zip php-sodium php-intl php-bcmath php-opcache php-process
~~~

- Prüfen Sie, dass die Version von PHP 8.3 ist.  

~~~
php -v
~~~

- Starten Sie php-fpm und Apache und stellen Sie den automatischen Start ein.  
Unter RHEL 9 und kompatiblen Systemen führt Apache PHP über php-fpm aus.

~~~
systemctl enable php-fpm httpd
systemctl start php-fpm httpd
~~~

- Stellen Sie die Firewall ein.  
※Ändern Sie den Inhalt der Einstellungen passend zur nötigen Sicherheit.

~~~
systemctl start firewalld
systemctl enable firewalld
firewall-cmd --add-service=http --zone=public --permanent
firewall-cmd --add-service=https --zone=public --permanent
systemctl reload firewalld
~~~

- Installieren Sie composer.  

~~~
cd ~
php -r "copy('https://getcomposer.org/installer', 'composer-setup.php');"
php composer-setup.php
php -r "unlink('composer-setup.php');"
mv composer.phar /usr/local/bin/composer

# Das SELinux-Label neu setzen
restorecon /usr/local/bin/composer
~~~

- Ändern Sie php.ini nach Bedarf.  
Ändern Sie diese Datei vor allem dann, wenn Sie die unter [PHP-Einstellungswerte ändern](/de/additional_php_ini) beschriebenen Änderungen vornehmen, zum Beispiel die Speichermenge oder die Timeout-Zeit.

~~~
vi /etc/php.ini
~~~

- Ändern Sie httpd.conf.

~~~
vi /etc/httpd/conf/httpd.conf

# Die folgenden Zeilen am Ende hinzufügen

<VirtualHost *:80>
  DocumentRoot /var/www/exment/public
  <Directory /var/www/exment/public>
    AllowOverride All
    Require all granted
  </Directory>
</VirtualHost>
~~~

- Starten Sie php-fpm und Apache neu. Auch wenn Sie php.ini ändern, müssen Sie php-fpm neu starten.

~~~
systemctl restart php-fpm httpd
~~~

- (Empfohlen) Fügen Sie den Anmeldebenutzer zur Gruppe apache hinzu. Dann kann der Anmeldebenutzer die Dateien im Ordner exment frei bearbeiten. Die Gruppe gilt, nachdem Sie sich per SSH neu verbunden haben.  
※Ersetzen Sie `(Anmeldebenutzer)` durch Ihren Benutzernamen.

~~~
usermod -aG apache (Anmeldebenutzer)
~~~

- **(Nur wenn MySQL nicht auf demselben Server installiert wird)**  
Auch wenn Sie MySQL nicht auf demselben Server installieren, müssen Sie den mysql-Client installieren, damit sich der Befehl mysql ausführen lässt.  
※Wenn Sie MySQL auf demselben Server installieren, überspringen Sie diesen Schritt.

~~~
rpm -ivh https://dev.mysql.com/get/mysql84-community-release-el9-2.noarch.rpm
rpm --import https://repo.mysql.com/RPM-GPG-KEY-mysql-2023

# mysql-community-client installieren
dnf -y install mysql-community-client
~~~


- Legen Sie Exment auf den Server. Laden Sie die Dateien des neuesten Exment herunter und entpacken Sie sie.  
※Dies sind die Schritte der einfachen Installation. Bei der manuellen Installation legen Sie die Dateien nach der Seite [Manuelle Installation](/de/quickstart_manual) ab.

~~~
cd /var/www
wget https://exment.net/downloads/en/exment.zip
unzip exment.zip
rm exment.zip -f
cd exment
~~~

- Stellen Sie die Dateiberechtigungen ein. Führen Sie die folgenden Befehle aus.

~~~
# Die mindestens nötigen Berechtigungen hinzufügen
chmod 0775 /var/www/exment
chown -R apache:apache /var/www/exment

# Den folgenden Befehl ausführen und die Benutzer- und Gruppenberechtigungen der Ordner vergeben. 1 oder 2 ausführen  
# ※Wenn die Berechtigungen nicht reichen, mit stärkeren Berechtigungen ausführen, zum Beispiel mit sudo
# 1. Bei der einfachen Installation
php artisan exment:setup-dir --easy=1 --user=apache --group=apache
# 2. Bei der manuellen Installation
php artisan exment:setup-dir --user=apache --group=apache
~~~

- Lassen Sie SELinux (eine Sicherheitsfunktion von Linux, die begrenzt, wohin Apache schreiben und sich verbinden darf) eingeschaltet und fügen Sie die Erlaubnisse hinzu, die Exment braucht.  
※Wenn `getenforce` „Disabled“ ausgibt, ist dieser Schritt nicht nötig.

~~~
dnf install -y policycoreutils-python-utils

# Das Schreiben in die Ordner erlauben, in die Exment immer schreibt
semanage fcontext -a -t httpd_sys_rw_content_t "/var/www/exment/storage(/.*)?"
semanage fcontext -a -t httpd_sys_rw_content_t "/var/www/exment/bootstrap/cache(/.*)?"

# Nur bei der einfachen Installation: das Schreiben an den Orten erlauben, die nur während der Installation beschrieben werden
semanage fcontext -a -t httpd_sys_rw_content_t "/var/www/exment/(app|config|public|resources)(/.*)?"
semanage fcontext -a -t httpd_sys_rw_content_t "/var/www/exment/\.env"

# Die Einstellungen auf die Dateien anwenden
restorecon -R /var/www/exment

# Die Verbindung zur Datenbank erlauben (auch nötig, wenn sie auf demselben Server liegt)
setsebool -P httpd_can_network_connect_db on
~~~

- (Nur bei Bedarf) Wenn Sie Funktionen nutzen, die sich per https nach außen verbinden, zum Beispiel Webhooks oder die Exment-Neuigkeiten auf der Startseite, erlauben Sie auch Verbindungen nach außen.

~~~
setsebool -P httpd_can_network_connect on
~~~

- Öffnen Sie im Browser Ihres PCs die IP-Adresse des angelegten Webservers und schließen Sie die Erstinstallation von Exment ab. Die Adresse ist `http://(IP-Adresse des Servers)/admin`. Öffnet sie sich mit `/admin` nicht, lassen Sie `/admin` weg.

- ※Wenn Sie mit der einfachen Installation installiert haben, führen Sie nach der Erstinstallation den folgenden Befehl aus. Er nimmt die Berechtigungen zurück, die nur bei der Installation nötig sind.

~~~
cd /var/www/exment
php artisan exment:setup-dir --easy_clear=1 --user=apache --group=apache

# Die SELinux-Erlaubnisse entfernen, die nur während der Installation nötig sind
semanage fcontext -d "/var/www/exment/(app|config|public|resources)(/.*)?"
semanage fcontext -d "/var/www/exment/\.env"
restorecon -R /var/www/exment
~~~

※Wenn SELinux „Disabled“ ist, sind die Zeilen mit `semanage` und `restorecon` nicht nötig.
※Bevor Sie eine Sicherung über den Bildschirm wiederherstellen, fügen Sie die Erlaubnisse für „die Orte, die nur während der Installation beschrieben werden“ noch einmal hinzu.

- Stellen Sie die Einstellungsdatei (`.env`) so ein, dass andere sie nicht lesen können.

~~~
chmod 640 /var/www/exment/.env
~~~
