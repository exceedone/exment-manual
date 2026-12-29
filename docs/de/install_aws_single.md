# Aufbau auf AWS – Einzelserver
Hier steht, wie Sie Exment auf Amazon Linux 2023 von AWS installieren.  
Die Schritte beginnen mit der Installation des Webservers und bauen alles von Grund auf.  
Diese Anleitung beschreibt einen **einfachen Aufbau mit 1 Webserver**.  
※Den redundanten Aufbau auf AWS (mit mehreren Webservern) finden Sie unter [Aufbau auf AWS – redundant](/de/install_aws).

<figure class="dg" data-dg="aws_single_shape" role="group" aria-label="Der fertige Aufbau auf AWS mit einem Server">
<div class="dg-row">
<div class="dg-node c-teal h"><i class="dg-i i-globe"></i><div class="dg-t"><b>Browser</b><small>PC oder Smartphone der Nutzer</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-group wide2 c-amber"><div class="dg-title"><i class="dg-i i-cloud"></i>AWS</div>
<div class="dg-node c-blue main"><i class="dg-i i-server"></i><div class="dg-t"><b>Ein Webserver (EC2)</b><small>Apache, PHP, Exment</small><small>Auch die Anhänge liegen auf diesem Server</small></div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-node c-green"><i class="dg-i i-data"></i><div class="dg-t"><b>Datenbank</b><small>Ein eigener Server, z. B. Amazon RDS</small></div></div>
</div>
</div>
<figcaption>Es gibt einen Webserver. Fällt er aus, steht auch Exment. Für mehr Ausfallsicherheit siehe die Seite zum redundanten Aufbau</figcaption>
</figure>

<figure class="dg" data-dg="aws_single_flow" role="group" aria-label="Ablauf der Installation von Exment auf AWS">
<div class="dg-row">
<div class="dg-node c-amber h"><i class="dg-n corner">1</i><i class="dg-i i-cloud"></i><div class="dg-t"><b>Server anlegen</b><small>Webserver (EC2)</small><small>Datenbank (z. B. Amazon RDS)</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue h main"><i class="dg-n corner">2</i><i class="dg-i i-terminal"></i><div class="dg-t"><b>Benötigte Software installieren</b><small>Apache, PHP, Composer</small><small>Exment-Dateien auf dem Server ablegen</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-violet"><i class="dg-n corner">3</i><i class="dg-i i-window"></i><div class="dg-t"><b>Ersteinrichtung durchführen</b><small>/admin im Browser öffnen</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-green"><i class="dg-n corner">4</i><i class="dg-i i-check"></i><div class="dg-t"><b>Das Dashboard öffnet sich</b><small>Auf dem Server die Dateirechte zurücksetzen</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-teal"><i class="dg-n corner">5</i><i class="dg-i i-shield"></i><div class="dg-t"><b>Sicherung und Prüfung</b><small>Eine Sicherung erstellen</small><small>Die Seiten „Sicherheitsprüfung“ und „Optimierung“ ansehen</small></div></div>
</div>
<div class="dg-foot box">Die Einstellungen für HTTPS, E-Mail und regelmäßige Aufgaben (cron) gehören nicht zu diesem Ablauf.</div>
<figcaption>Die Schritte 1 und 2 erfolgen in der AWS-Oberfläche und mit Befehlen. Ab Schritt 3 arbeiten Sie hauptsächlich im Browser</figcaption>
</figure>

## Umgebung
Die Schritte dieser Seite wurden in der folgenden Umgebung geprüft.
- Amazon Linux 2023
    - Das neueste AMI von Amazon Linux 2023 (64 Bit (x86))
    - Instance-Typ: beliebig (Beispiel: t3.micro)
- Apache 2.4.x
- PHP 8.3.x (php-fpm)
- MySQL 8.4.x (auf einem anderen Server, zum Beispiel Amazon RDS)


## Hinweise

- Je nach Umgebung und Version lassen sich die Einstellungen möglicherweise nicht genau nach dieser Anleitung vornehmen. Wir bitten um Verständnis.

- Auf dieser Seite stehen nur die Schritte, um Exment unter Linux zu betreiben.  
Allgemeines IT-Wissen wie SSH, das Anlegen einer Datenbank und Linux-Befehle wird nicht erklärt. Wir bitten um Verständnis.

- Wenn bei der Installation ein Fehler auftritt, lesen Sie [Häufige Fragen und Fehlerbehebung](/de/troubleshooting).

- Diese Schritte beruhen auf der [Anleitung von AWS](https://docs.aws.amazon.com/linux/al2023/ug/ec2-lamp-amazon-linux-2023.html).


## Installationsschritte unter Linux

### MySQL (optional)
Führen Sie dies nur aus, wenn Sie es brauchen. Es sind die Schritte zur Installation von MySQL, wenn Sie einen eigenen MySQL-Server anlegen.  
※Wenn Sie einen externen Dienst wie AWS RDS verwenden, sind die Schritte auf der Seite des MySQL-Servers nicht nötig.  
※Die Schritte stehen jetzt auf der Seite [MySQL-Installation](/de/install_mysql).

### Redis (optional)
※Die Schritte stehen jetzt auf der Seite [Treiber für Sitzung und Cache ändern](/de/additional_session_cache_driver).


### Webserver

- Führen Sie die folgenden Befehle aus. Sie aktualisieren die Pakete und installieren die nötige Software.

~~~
sudo dnf -y update
sudo dnf -y install httpd wget unzip mariadb1011-client-utils
sudo dnf -y install php8.3 php8.3-fpm php8.3-mysqlnd php8.3-pdo php8.3-gd php8.3-mbstring php8.3-xml php8.3-intl php8.3-zip php8.3-bcmath php8.3-opcache php8.3-sodium
~~~

※PHP 8.3 wird passend zur [Betriebsumgebung](/de/server?id=betriebsumgebung) von Exment 7.3 installiert. `mariadb1011-client-utils` liefert die Befehle `mysql` und `mysqldump` (Exment verwendet sie für die Sicherung). Diese Befehle sind auch dann nötig, wenn MySQL nicht auf demselben Server installiert wird.

- Führen Sie die folgenden Befehle aus. Sie starten php-fpm und Apache und stellen ein, dass beide automatisch starten.  
Unter Amazon Linux 2023 führt Apache PHP über php-fpm aus.

~~~
sudo systemctl start php-fpm httpd
sudo systemctl enable php-fpm httpd
~~~

- Legen Sie einen Swap-Bereich an (einen Bereich der Festplatte, der verwendet wird, wenn der Speicher nicht reicht).

~~~
sudo dd if=/dev/zero of=/swapfile bs=1M count=1024
sudo chmod 600 /swapfile
sudo mkswap /swapfile
sudo swapon /swapfile
~~~

- Stellen Sie ein, dass der Swap-Bereich auch nach einem Neustart des Servers verwendet wird.

~~~
echo '/swapfile none swap sw 0 0' | sudo tee -a /etc/fstab
~~~

- Installieren Sie Composer.

~~~
cd ~
php -r "copy('https://getcomposer.org/installer', 'composer-setup.php');"
php composer-setup.php
php -r "unlink('composer-setup.php');"
sudo mv composer.phar /usr/local/bin/composer
~~~

- Sorgen Sie dafür, dass PHP (php-fpm) Composer findet. Öffnen Sie die Einstellungsdatei, löschen Sie das `;` am Anfang der Zeile `;env[PATH] = /usr/local/bin:/usr/bin:/bin`, speichern Sie und starten Sie php-fpm neu.

~~~
sudo vi /etc/php-fpm.d/www.conf
~~~

~~~
sudo systemctl restart php-fpm
~~~

- Ändern Sie die Einstellungswerte von PHP auf die für Exment empfohlenen Werte (siehe [Empfohlene Einstellungen](/de/server?id=empfohlene-einstellungen)). Auch die Werte von OPcache (macht PHP schneller) werden so gesetzt, wie es die Seite [Optimierung](/de/tuning) empfiehlt. Die folgenden Befehle legen eine Einstellungsdatei an und starten php-fpm neu.  
Ändern Sie diese Datei auch dann, wenn Sie die unter [PHP-Einstellungswerte ändern](/de/additional_php_ini) beschriebenen Werte anpassen, zum Beispiel die Speichermenge oder die Timeout-Zeit.

~~~
sudo tee /etc/php.d/99-exment.ini <<'EOF'
memory_limit = 512M
max_input_vars = 10000
upload_max_filesize = 10M
post_max_size = 10M
max_file_uploads = 100
max_execution_time = 180
opcache.memory_consumption = 256
opcache.interned_strings_buffer = 16
opcache.max_accelerated_files = 20000
EOF
sudo systemctl restart php-fpm
~~~

- Ändern Sie httpd.conf.

~~~
sudo vi /etc/httpd/conf/httpd.conf

# Die folgenden Zeilen am Ende hinzufügen

<VirtualHost *:80>
  DocumentRoot /var/www/exment/public
  <Directory /var/www/exment/public>
    AllowOverride All
    Require all granted
  </Directory>
</VirtualHost>
~~~

- Starten Sie Apache neu.

~~~
sudo systemctl restart httpd
~~~

- Stellen Sie die Dateiberechtigungen ein. Führen Sie den folgenden Befehl aus.

~~~
# Den Benutzer ec2-user zur Gruppe apache hinzufügen
sudo usermod -a -G apache ec2-user
~~~

- Legen Sie Exment auf den Server. Laden Sie die Dateien des neuesten Exment herunter und entpacken Sie sie.  
※Dies sind die Schritte der einfachen Installation. Bei der manuellen Installation legen Sie die Dateien nach der Seite [Manuelle Installation](/de/quickstart_manual) ab.

~~~
cd /var/www
sudo wget https://exment.net/downloads/en/exment.zip
sudo unzip exment.zip
sudo rm exment.zip -f
cd exment
~~~

- Stellen Sie die Dateiberechtigungen ein. Führen Sie die folgenden Befehle aus.

~~~
# Die mindestens nötigen Berechtigungen hinzufügen
sudo chmod 0775 /var/www/exment
sudo chown -R ec2-user:apache /var/www/exment

# Den folgenden Befehl ausführen und die Berechtigungen der Ordner vergeben. 1 oder 2 ausführen
# 1. Bei der einfachen Installation
sudo php artisan exment:setup-dir --easy=1
# 2. Bei der manuellen Installation
sudo php artisan exment:setup-dir
~~~

※`exment:setup-dir` fragt nach dem Benutzernamen und dem Gruppennamen. Wenn in `[ ]` `ec2-user` und `apache` stehen, drücken Sie zweimal die Eingabetaste, ohne etwas einzugeben.

- Öffnen Sie im Browser Ihres eigenen PCs die IP-Adresse des angelegten Webservers und schließen Sie die Erstinstallation von Exment ab. Die Adresse lautet `http://(IP-Adresse des Servers)/admin`. Wenn sie sich mit `/admin` nicht öffnen lässt, öffnen Sie sie ohne diesen Zusatz.  
※Wenn die Prüfung der Systemanforderungen nur Warnungen zeigt, erscheint beim Weitergehen „Einige Punkte weisen Warnungen auf. Möchten Sie die Installation wirklich fortsetzen?“. Lesen Sie die Warnungen. Wenn nichts dagegen spricht, drücken Sie OK und fahren Sie fort.

- ※Wenn Sie die einfache Installation verwendet haben, führen Sie nach der Erstinstallation den folgenden Befehl aus. Er nimmt die Berechtigungen zurück, die nur während der Installation nötig sind.

~~~
cd /var/www/exment
sudo php artisan exment:setup-dir --easy_clear=1
~~~

- Stellen Sie nach der Erstinstallation ein, dass andere die Einstellungsdatei (`.env`) nicht lesen können.

~~~
cd /var/www/exment
sudo chmod 640 .env
~~~


#### Webserver: bei geänderten Einstellungen
- Führen Sie den folgenden Befehl aus, wenn Sie Exment aktualisiert, PHP-Dateien aktualisiert oder Einstellungswerte geändert haben. PHP läuft über php-fpm, deshalb wird php-fpm neu gestartet.

~~~
sudo systemctl restart php-fpm
~~~



## Vorgehen bei einem Versions-Upgrade von PHP
Wenn Sie die Version von PHP ändern, führen Sie das Upgrade mit den folgenden Schritten aus.  
※Während des Upgrades ist Exment nicht erreichbar.  
※Das Beispiel unten zeigt die Aktualisierung von PHP 8.2 auf PHP 8.3 unter Amazon Linux 2023. Bei anderen Versionen sind die Schritte gleich: Ersetzen Sie „8.2“ und „8.3“ in den Befehlen durch Ihre Versionen.  
※Unter Amazon Linux 2023 hat jede PHP-Version eigene Pakete (php8.2, php8.3 usw.). Es lässt sich immer nur eine Version installieren. Entfernen Sie deshalb zuerst die alte Version und installieren Sie dann die neue.  
※Ein Server mit Amazon Linux 2 lässt sich nicht direkt auf Amazon Linux 2023 umstellen. Legen Sie einen neuen Server mit Amazon Linux 2023 an, installieren Sie Exment nach dieser Seite und übertragen Sie dann die Daten mit der [Sicherung](/de/backup).  
※Je nach Umgebung, Zeitpunkt der Einführung, Version und Installationsweise kann das Upgrade anders ablaufen.  

- Prüfen Sie die jetzige PHP-Version und die installierten PHP-Pakete.

~~~
php -v
rpm -qa 'php*'
~~~

- Entfernen Sie die installierten Pakete von PHP 8.2.  
※Die Einstellungswerte in `/etc/php.d/99-exment.ini` bleiben dabei erhalten.

~~~
sudo dnf -y remove 'php8.2*'
~~~

- Installieren Sie PHP 8.3 und die nötigen Erweiterungen.

~~~
sudo dnf -y install php8.3 php8.3-fpm php8.3-mysqlnd php8.3-pdo php8.3-gd php8.3-mbstring php8.3-xml php8.3-intl php8.3-zip php8.3-bcmath php8.3-opcache php8.3-sodium
~~~

- Prüfen Sie, dass die Version von PHP 8.3.X ist.

~~~
php -v
~~~

- Führen Sie die folgenden Befehle aus. Beim Entfernen von php-fpm wird auch der automatische Start ausgeschaltet. Schalten Sie ihn deshalb wieder ein.

~~~
sudo systemctl enable php-fpm
sudo systemctl restart php-fpm
sudo systemctl restart httpd
~~~
