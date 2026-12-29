# (Für Fortgeschrittene, Beta) Aufbau auf AWS – redundant
Hier steht, wie Sie Exment auf Amazon Linux 2023 von AWS installieren.  
Die Schritte beginnen mit der Installation des Webservers und bauen alles von Grund auf.  
Diese Anleitung beschreibt einen **Aufbau mit redundantem Webserver (mehrere Server)**.  
※Den einfachen Aufbau mit 1 Server finden Sie unter [Aufbau auf AWS – Einzelserver](/de/install_aws_single).

Der grobe Ablauf ist der folgende.

1. Netzwerk anlegen (VPC, Subnetze, Internet-Gateway, Routing-Tabelle, Sicherheitsgruppen)
2. Speicherorte anlegen (AWS S3, MySQL, Redis)
3. EC2 anlegen und Exment auf Webserver A installieren
4. Aus dem AMI von Webserver A den Webserver B anlegen
5. Load Balancer anlegen (Amazon Elastic Load Balancing)
6. Auf beiden Webservern A und B die Einstellungen für den Load Balancer vornehmen

<figure class="dg" data-dg="aws_shape" role="group" aria-label="Der fertige redundante Aufbau auf AWS">
<div class="dg-row">
<div class="dg-node c-teal h"><i class="dg-i i-globe"></i><div class="dg-t"><b>Browser</b><small>PC oder Smartphone der Nutzer</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-gray h"><i class="dg-i i-share"></i><div class="dg-t"><b>Load Balancer</b><small>Verteilt die Zugriffe auf zwei Server</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-blue main"><i class="dg-i i-server"></i><div class="dg-t"><b>Webserver A</b><small>Exment</small></div></div>
<div class="dg-node c-blue main"><i class="dg-i i-server"></i><div class="dg-t"><b>Webserver B</b><small>Kopie von A, mit demselben Exment</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-green"><i class="dg-i i-data"></i><div class="dg-t"><b>Datenbank</b><small>Amazon RDS</small></div></div>
<div class="dg-node c-green"><i class="dg-i i-file"></i><div class="dg-t"><b>Dateien</b><small>Amazon S3</small></div></div>
<div class="dg-node c-green"><i class="dg-i i-clock"></i><div class="dg-t"><b>Anmeldestatus</b><small>Amazon ElastiCache (Redis)</small></div></div>
</div>
<div class="dg-foot box">Für Arbeiten gelangen Sie über einen Bastion-Server auf die Webserver.</div>
<figcaption>Beide Webserver nutzen dieselbe Datenbank, dieselben Dateien und denselben Anmeldestatus, damit bei einem Ausfall der andere weiterläuft</figcaption>
</figure>

<figure class="dg" data-dg="aws_order" role="group" aria-label="Reihenfolge beim redundanten Aufbau auf AWS und die Stellen, an denen .env bearbeitet wird">
<div class="dg-row">
<div class="dg-node c-blue h"><i class="dg-n corner">1</i><i class="dg-i i-share"></i><div class="dg-t"><b>Netzwerk anlegen</b><small>VPC, Subnetze, Routing-Tabellen, Sicherheitsgruppen</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-green h"><i class="dg-n corner">2</i><i class="dg-i i-data"></i><div class="dg-t"><b>Speicherorte anlegen</b><small>Dateien: Amazon S3</small><small>Datenbank: Amazon RDS</small><small>Anmeldestatus: ElastiCache (Redis)</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-amber h main"><i class="dg-n corner">3</i><i class="dg-i i-server"></i><div class="dg-t"><b>Webserver A anlegen</b><small>Werte für S3 und Redis in .env eintragen</small><small>Exment im Browser installieren</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue h"><i class="dg-n corner">4</i><i class="dg-i i-box"></i><div class="dg-t"><b>A kopieren und B anlegen</b><small>Aus dem AMI (Image) von A</small><small>.env ist gleich wie auf A</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-gray h"><i class="dg-n corner">5</i><i class="dg-i i-share"></i><div class="dg-t"><b>Load Balancer anlegen</b><small>A und B beide registrieren</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-amber h main"><i class="dg-n corner">6</i><i class="dg-i i-gear"></i><div class="dg-t"><b>Werte für den Load Balancer in .env ergänzen</b><small>Auf A und B dieselben Werte</small></div></div>
</div>
<figcaption>.env bearbeiten Sie in Schritt 3 und 6: in Schritt 3 nur auf A, in Schritt 6 auf A und B</figcaption>
</figure>

## Umgebung
Die Schritte dieser Seite wurden mit dem folgenden Aufbau erstellt.
- VPC
- Subnetze
    - Öffentlich A
    - Öffentlich B
- Routing-Tabelle
- Internet-Gateway
- Sicherheitsgruppen
- Amazon S3
- Amazon RDS
    - MySQL 8.4.x
- Amazon ElastiCache
    - Redis OSS 7.1
- Amazon Linux 2023-A
    - Das neueste AMI von Amazon Linux 2023
    - Apache 2.4.x
    - PHP 8.3.x (php-fpm)
- Amazon Linux 2023-B
    - Das neueste AMI von Amazon Linux 2023
    - Apache 2.4.x
    - PHP 8.3.x (php-fpm)
- Amazon Linux 2023-Sprungserver
    - Das neueste AMI von Amazon Linux 2023
- Amazon Elastic Load Balancing
    - Application Load Balancer


## Hinweise

- Je nach Umgebung und Version lassen sich die Einstellungen möglicherweise nicht genau nach dieser Anleitung vornehmen. Wir bitten um Verständnis.

- Auf dieser Seite stehen nur die Schritte, um Exment unter Linux zu betreiben.  
Allgemeines IT-Wissen wie AWS, SSH, das Anlegen einer Datenbank und Linux-Befehle wird nicht erklärt. Wir bitten um Verständnis.

- **Diese Anleitung setzt voraus, dass Sie sie mit einem Administratorkonto ausführen. Wenn ein Benutzer ohne Administratorkonto sie ausführt, setzen Sie "sudo" vor die Befehle**.

- Wenn bei der Installation ein Fehler auftritt, lesen Sie [Häufige Fragen und Fehlerbehebung](/de/troubleshooting).

- Diese Anleitung beruht auf dem [AWS-Tutorial](https://docs.aws.amazon.com/linux/al2023/ug/ec2-lamp-amazon-linux-2023.html).

## Schritte

### VPC
Legen Sie die VPC mit den folgenden Einstellungen an.

- Name : beliebig (Beispiel : exment-vpc)
- IPv4-CIDR-Block : XXX.XXX.0.0/16 (Beispiel : 172.31.0.0/16)
- IPv6-CIDR-Block : keiner
- Tenancy : Standard
- Wenn DNS-Auflösung und DNS-Hostnamen ausgeschaltet sind, ändern Sie beide auf „Aktiviert“

### Subnetze
Legen Sie die Subnetze mit den folgenden Einstellungen an.

#### Öffentliches Subnetz A
- Name : beliebig (Beispiel : exment-subnet-public1)
- VPC : die oben angelegte VPC
- Availability Zone : ap-northeast-1a
- IPv4-CIDR-Block : XXX.XXX.1.0/24 (Beispiel : 172.31.1.0/24)

#### Öffentliches Subnetz B
- Name : beliebig (Beispiel : exment-subnet-public2)
- VPC : die oben angelegte VPC
- Availability Zone : ap-northeast-1c
- IPv4-CIDR-Block : XXX.XXX.2.0/24 (Beispiel : 172.31.2.0/24)


### Internet-Gateway
- Name : beliebig (Beispiel : exment-igw)
- Nach dem Anlegen an die vorhin angelegte VPC anfügen

### Routing-Tabelle
- In der vorhin angelegten VPC ist automatisch eine Routing-Tabelle entstanden.  
Den Wert bei Name können Sie bearbeiten. (Beispiel : exment-rt)

- Wählen Sie diese Routing-Tabelle und fügen Sie auf der Registerkarte „Routen“ unten auf der Seite den folgenden Inhalt hinzu.
    - Ziel : 0.0.0.0/0
    - Target : Internet Gateway (das oben angelegte Internet-Gateway)

- Fügen Sie auf der Registerkarte „Subnetzzuordnungen“ unten auf der Seite das öffentliche Subnetz A und das öffentliche Subnetz B hinzu.


### Sicherheitsgruppen
Legen Sie die Sicherheitsgruppen mit den folgenden Einstellungen an.

#### Sicherheitsgruppe-SSH
- Name : beliebig (Beispiel : exment-sg-ssh)
- Beschreibung : beliebig (Beispiel : exment-sg-ssh)
- VPC : die oben angelegte VPC

■Nach dem Anlegen eine Regel für eingehenden Datenverkehr hinzufügen
- Typ : SSH
- Port : 22
- Quelle : die IP-Adresse, von der die SSH-Verbindung kommt
- VPC : die oben angelegte VPC

#### Sicherheitsgruppe-SSH privat
- Name : beliebig (Beispiel : exment-sg-ssh-private)
- Beschreibung : beliebig (Beispiel : exment-sg-ssh-private)
- VPC : die oben angelegte VPC

■Nach dem Anlegen eine Regel für eingehenden Datenverkehr hinzufügen
- Typ : SSH
- Port : 22
- Quelle :  (Gruppen-ID von „Sicherheitsgruppe-SSH“)
- VPC : die oben angelegte VPC

#### Sicherheitsgruppe-Web
- Name : beliebig (Beispiel : exment-sg-web)
- Beschreibung : beliebig (Beispiel : exment-sg-web)

■Nach dem Anlegen eine Regel für eingehenden Datenverkehr hinzufügen
- Typ : HTTP
- Port : 80
- Quelle : 0.0.0.0/0, ::/0

Wenn der Listener des Load Balancers HTTPS ist, fügen Sie auch diese Regel hinzu.
- Typ : HTTPS
- Port : 443
- Quelle : 0.0.0.0/0, ::/0

#### Sicherheitsgruppe-MySQL
- Name : beliebig (Beispiel : exment-sg-mysql)
- Beschreibung : beliebig (Beispiel : exment-sg-mysql)

■Nach dem Anlegen eine Regel für eingehenden Datenverkehr hinzufügen
- Typ : MYSQL/Aurora
- Port : 3306
- Quelle : (Gruppen-ID von „Sicherheitsgruppe-Web“)

#### Sicherheitsgruppe-Redis
- Name : beliebig (Beispiel : exment-sg-redis)
- Beschreibung : beliebig (Beispiel : exment-sg-redis)

■Nach dem Anlegen eine Regel für eingehenden Datenverkehr hinzufügen
- Typ : Benutzerdefinierte TCP-Regel
- Port : 6379
- Quelle : (Gruppen-ID von „Sicherheitsgruppe-Web“)


### AWS S3
- Legen Sie die Buckets von AWS S3 und das IAM an.  
※Referenz: [Ganz einfach! So verwenden Sie S3 mit Laravel](https://qiita.com/tiwu_official/items/ecb115a92ebfebf6a92f) (Japanisch)  
Führen Sie „IAM für S3 anlegen“ und „Bucket anlegen“ aus der URL oben aus.  
※Legen Sie 4 Arten von Buckets an: „für Anhänge“, „für Sicherungsdateien“, „für Plugins“ und „für Vorlagen“.


### MySQL
> Hier stehen die Einstellungen, wenn Sie MySQL mit Amazon RDS anlegen. Sie können auch eine eigene Instanz anlegen, dort MySQL installieren und von jedem Webserver aus verbinden.  
Wie Sie MySQL auf einem Server installieren, steht unter [MySQL-Installation](/de/install_mysql).

- Engine : MySQL
- Version : 8.4.x
- Instance-Kennung : beliebig (Beispiel : exment-db)
- DB-Instance-Klasse : beliebig (Beispiel : db.t4g.micro)
- Benutzername, Passwort : jeweils selbst festlegen
- Virtual Private Cloud : die vorhin angelegte VPC
- Zusätzliche Verbindungseinstellungen
    - VPC-Sicherheitsgruppe : Sicherheitsgruppe-MySQL
    - Availability Zone : keine Angabe


### Redis
> Hier stehen die Einstellungen, wenn Sie Redis mit ElastiCache anlegen. Sie können auch eine eigene Instanz anlegen, dort Redis installieren und von jedem Webserver aus verbinden.  
※Wie Sie Redis auf einem Server installieren, steht jetzt auf der Seite [Treiber für Sitzung und Cache ändern](/de/additional_session_cache_driver).

- Cluster-Engine : Redis OSS
- Name : beliebig (Beispiel : exment-redis)
- Kompatibilität der Engine-Version : 7.1
- Port : 6379
- Knotentyp : beliebig (Beispiel : cache.t4g.micro)
- Subnetzgruppe : neu anlegen
    - Name : beliebig (Beispiel : exment-redis-subnet)
    - VPC : die vorhin angelegte VPC
    - Subnetze : alle Angaben eintragen
- Sicherheitsgruppe : Sicherheitsgruppe-Redis


### EC2
Sie legen 2 Arten von EC2-Instanzen an. (Den Sprungserver und 1 Webserver. Den 2. Webserver kopieren Sie später.)  
Der Sprungserver ist der Server, mit dem Sie sich zuerst verbinden, wenn Sie per SSH auf einen Webserver gehen.

#### Sprungserver
- AMI : Amazon Linux 2023 AMI (64 Bit (x86), das neueste)
- Instance-Größe : beliebig (Beispiel : t3.nano)
- Anzahl der Instances : 1
- Netzwerk : die vorhin angelegte VPC
- Subnetz : beliebig
- Öffentliche IP automatisch zuweisen : Aktiviert
- Tag : Schlüssel-Name, Wert-beliebig (Beispiel : exment-step)
- Sicherheitsgruppe : Sicherheitsgruppe-SSH

#### Webserver
- AMI : Amazon Linux 2023 AMI (64 Bit (x86), das neueste)
- Instance-Größe : beliebig (Beispiel : t3.micro)
- Anzahl der Instances : 1
- Netzwerk : die vorhin angelegte VPC
- Subnetz : Öffentliches Subnetz A
- Öffentliche IP automatisch zuweisen : Aktiviert
- Tag : Schlüssel-Name, Wert-beliebig (Beispiel : exment-web1)
- Sicherheitsgruppe : Sicherheitsgruppe-SSH privat, Sicherheitsgruppe-Web


### Webserver-A

#### Mit Webserver-A verbinden
- Verbinden Sie sich per SSH mit dem **Sprungserver**.

- Senden Sie den Schlüssel, der für die Verbindung zur EC2-Instanz nötig ist (hier „exment_key.pem“), auf den Sprungserver.

- Führen Sie den folgenden Befehl aus und ändern Sie die Berechtigung des SSH-Schlüssels.

~~~
chmod 700 exment_key.pem
~~~

- Führen Sie den folgenden Befehl aus und verbinden Sie sich per SSH mit Webserver A.

~~~
ssh -i ~/exment_key.pem ec2-user@(private IP-Adresse von Webserver A)
~~~

#### Webserver einrichten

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

- Führen Sie für die Verbindung zu Redis und AWS S3 die folgenden Befehle aus.

~~~
cd /var/www/exment
composer require league/flysystem-aws-s3-v3 ~3.0
composer require predis/predis
~~~

- Ändern Sie die Datei .env.

~~~

# Vorhandene Einstellungswerte ändern
CACHE_STORE=redis #Speicherort des Caches. Verwendet wird nur der Name, den config/cache.php der Site liest. Tragen Sie deshalb beide ein
CACHE_DRIVER=redis
SESSION_DRIVER=redis #Wenn Sie den Speicherort der Sitzung ändern. Auf redis ändern
REDIS_CLIENT=predis #Mit dem oben installierten „predis“ zu Redis verbinden
REDIS_HOST=127.0.0.1 #Hostname von redis
REDIS_PASSWORD=XXXXXX #Passwort von redis, nur eintragen, wenn eines gesetzt ist
REDIS_PORT=6379 #Portnummer von redis, nur eintragen, wenn sie nicht 6379 ist


# Neue Einstellungswerte hinzufügen
EXMENT_DRIVER_EXMENT=s3
EXMENT_DRIVER_BACKUP=s3
EXMENT_DRIVER_TEMPLATE=s3
EXMENT_DRIVER_PLUGIN=s3
AWS_ACCESS_KEY_ID=(S3-Zugriffsschlüssel)
AWS_SECRET_ACCESS_KEY=(Geheimer S3-Zugriffsschlüssel)
AWS_DEFAULT_REGION=(S3-Region. Beispiel: ap-northeast-1)
AWS_BUCKET_EXMENT=(Bucket von AWS S3 für die Anhänge)
AWS_BUCKET_BACKUP=(Bucket von AWS S3 für die Sicherung)
AWS_BUCKET_TEMPLATE=(Bucket von AWS S3 für die Vorlagen)
AWS_BUCKET_PLUGIN=(Bucket von AWS S3 für die Plugins)
~~~

※Fügen Sie die Werte für den Load Balancer hier noch nicht hinzu. Sie kommen nach dem Anlegen des Load Balancers unter „[Sonstiges](/de/install_aws?id=Sonstiges)“ hinzu.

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
- Führen Sie den folgenden Befehl aus, wenn Sie Exment aktualisiert, PHP-Dateien aktualisiert oder Einstellungswerte geändert haben.

~~~
sudo systemctl restart php-fpm
~~~


#### AMI des Webservers einrichten

Für die Redundanz des Webservers und ähnliche Fälle erstellen Sie ein AMI (ein Abbild des Servers) des Webservers.

- Klicken Sie im Menü EC2 der AWS Console auf „Aktionen“ → „Image“ → „Image erstellen“.

- Geben Sie den Namen des Images usw. ein (Beispiel : exment-ami) und erstellen Sie das Image.

- Nach einigen Minuten steht das gerade erstellte Image unter „AMI“ im linken Menü.


#### Webserver B aus dem AMI anlegen
- Wählen Sie unter „AMI“ im linken Menü das oben erstellte Image und klicken Sie auf die Schaltfläche „Starten“.

Legen Sie den Webserver mit den folgenden Einstellungen an.
  - Instance-Größe : beliebig (Beispiel : t3.micro)
  - Anzahl der Instances : 1
  - Netzwerk : die vorhin angelegte VPC
  - Subnetz : Öffentliches Subnetz B
  - Öffentliche IP automatisch zuweisen : Aktiviert
  - Tag : Schlüssel-Name, Wert-beliebig (Beispiel : exment-web2)
  - Sicherheitsgruppe : Sicherheitsgruppe-SSH privat, Sicherheitsgruppe-Web


### Amazon Elastic Load Balancing
- Art des Load Balancers : Application Load Balancer
- Name : beliebig (Beispiel : exment-alb)
- Listener : HTTP oder HTTPS
- VPC : die angelegte VPC
- Availability Zones : alle auswählen
- Sicherheitsgruppe : Sicherheitsgruppe-Web
- Zielgruppe : beliebig (Beispiel : exment-alb-tg)
- Instances der Zielgruppe : die 2 angelegten Webserver auswählen und zu „Registriert“ hinzufügen

Wenn die Einstellungen fertig sind, können Sie über den DNS-Namen des Load Balancers auf die Webserver zugreifen.


### Sonstiges
Nehmen Sie nach dem Anlegen des Load Balancers **auf beiden Webservern A und B** die Einstellungen für den Load Balancer vor.

- Fügen Sie der Datei `.env` die Werte aus [Einstellungen bei Verwendung eines Reverse Proxys](/de/additional_reverse_proxy) hinzu. Verwenden Sie auf beiden Servern dieselben Werte.  
Wenn der Listener des Load Balancers HTTPS und die Verbindung zu den Webservern HTTP verwendet, fügen Sie auch `ADMIN_HTTPS=true` hinzu.
- Erstellen Sie den Konfigurations-Cache neu. Erst danach gelten die Änderungen in `.env`.

~~~
cd /var/www/exment
sudo -u apache php artisan config:cache
~~~

- Starten Sie php-fpm neu.

~~~
sudo systemctl restart php-fpm
~~~


## Vorgehen bei einem Versions-Upgrade von PHP
Dieser Abschnitt steht jetzt unter „Vorgehen bei einem Versions-Upgrade von PHP“ auf der Seite [Aufbau auf AWS – Einzelserver](/de/install_aws_single).
