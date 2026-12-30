# Einrichtung auf einem Mietserver
So installieren Sie Exment auf einem Mietserver (Shared Hosting). Das ist eine Möglichkeit, wenn Sie eine Umgebung einfach aufbauen und betreiben möchten.  
Diese Seite erklärt die Schritte für Xserver und für Sakura Internet.

> Zur Installation ohne SSH, durch Hochladen einer Datei, siehe [Einfache Installation (Mietserver)](/de/install_rental_easy).

| Ihr Server | Wo Sie nachsehen |
|---|---|
| Xserver | [Bei Xserver](/de/install_rental?id=Bei-Xserver) |
| Sakura Internet | [Bei Sakura Internet](/de/install_rental?id=Bei-Sakura-Internet) |

Der grobe Ablauf ist bei beiden gleich.

1. Ein MySQL (eine Datenbank) für Exment anlegen
2. Per SSH mit dem Server verbinden und composer installieren
3. Exment in einem Ordner installieren, der nicht im Web veröffentlicht ist
4. Nur den Ordner „public“ von Exment im Web veröffentlichen
5. Im Browser die [Installation der Anfangsdaten](/de/quickstart_easy?id=installation-der-anfangsdaten) ausführen
6. Den Aufgabenplan (cron) einrichten

<figure class="dg" data-dg="rental_shape" role="group" aria-label="Der fertige Aufbau auf einem Mietserver">
<div class="dg-row">
<div class="dg-node c-teal h"><i class="dg-i i-globe"></i><div class="dg-t"><b>Browser</b><small>PC oder Smartphone der Nutzer</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-group wide2 c-blue"><div class="dg-title"><i class="dg-i i-server"></i>Mietserver</div>
<div class="dg-node c-green main"><i class="dg-i i-globe"></i><div class="dg-t"><b>Öffentlicher Ordner</b><small>public_html oder in www</small><small>Zeigt nur „public“ von Exment</small></div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-node c-red"><i class="dg-i i-lock"></i><div class="dg-t"><b>Nicht öffentlicher Ordner</b><small>Exment selbst, Einstellungen, Anhänge</small></div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-node c-green"><i class="dg-i i-data"></i><div class="dg-t"><b>Datenbank</b><small>Wird in der Serververwaltung angelegt</small></div></div>
</div>
</div>
<figcaption>Aus dem Internet ist nur der Ordner „public“ sichtbar. Einstellungen mit Passwörtern liegen in einem nicht öffentlichen Ordner</figcaption>
</figure>

## Hinweise zum Aufbau auf einem Mietserver
- Exment braucht die folgende Umgebung.
    1. PHP 8.2 bis 8.4
    1. MySQL 8.0 oder höher (empfohlen: 8.4)  
    oder MariaDB 10.11 oder höher  
  <span class="red">Besonders die MySQL-Version erfüllt bei manchen Mietservern die Bedingungen nicht.  
  Prüfen Sie bitte vorher, ob Ihr Mietserver die Bedingungen erfüllt.</span>

- Bei einem Mietserver ist der Ordner festgelegt, der im Web veröffentlicht wird (/home/username/www, /public_html usw.).  
<span class="red bold big">Legen Sie den Ordner, in dem Exment installiert ist, nicht direkt unter diesen Ordner. Dateien mit den Einstellungen der Datenbank, dem Mail-Passwort usw. wären sonst von außen sichtbar. Das führt zu einem schweren Datenleck.</span>  
Die Schritte auf dieser Seite veröffentlichen nur den Ordner, der im Web veröffentlicht werden soll. Veröffentlichen Sie ihn genau nach diesen Schritten.

- Auf einem Mietserver installieren Sie nach der Verbindung per SSH zuerst composer und danach Exment.

- Je nach Umgebung des Mietservers und den Versionen auf dem Server lassen sich die Schritte dieser Seite manchmal nicht richtig ausführen.

- Diese Seite beschreibt nur die Schritte, um Exment auf einem Mietserver zu betreiben.  
Allgemeines IT-Wissen wie SSH, das Anlegen einer Datenbank oder Linux-Befehle wird nicht erklärt. Wir bitten um Ihr Verständnis.

## Installation auf einem Mietserver

### Bei Xserver
※Der Betrieb wurde mit dem Tarif X10 geprüft.

**(1) MySQL anlegen**

Legen Sie vorher eine **leere** MySQL-Datenbank für Exment an. Legen Sie im Serverpanel unter „MySQL設定“ eine Datenbank und einen Benutzer an und geben Sie dem Benutzer Zugriff auf die Datenbank.

Notieren Sie diese vier Angaben. Sie geben sie in Schritt (6) auf der Installationsseite ein.

| Zu notieren | Beispiel |
|---|---|
| Hostname | Der in „MySQL設定“ angezeigte Name |
| Datenbankname | Der Name der angelegten Datenbank |
| Benutzername | Der Name des angelegten Benutzers |
| Passwort | Das beim Anlegen des Benutzers festgelegte Passwort |

**(2) Das PHP für Befehle auf die Version der Verwaltungsoberfläche einstellen**

Bei Xserver kann sich die PHP-Version, die in der Verwaltungsoberfläche eingestellt ist, von der PHP-Version unterscheiden, die Befehle nach der Verbindung per SSH verwenden.  
Stellen Sie deshalb die PHP-Version für Befehle ein.

1. Klicken Sie in der Verwaltungsoberfläche von Xserver auf „PHP Ver.切替“ (PHP-Version wechseln).  
Wählen Sie danach die Domain aus.  
![Xserver-Einstellungen](../img/install/install_xserver2.png)  
![Xserver-Einstellungen](../img/install/install_xserver3.png)  

2. Unter „PHPバージョン切替“ (PHP-Version wechseln) steht die aktuelle Version. Notieren Sie sie.  
![Xserver-Einstellungen](../img/install/install_xserver4.png)  

3. Verbinden Sie sich per SSH mit Xserver.

4. Sehen Sie mit dem folgenden Befehl nach, welche PHP-Versionen auf Xserver installiert sind.  
Kopieren Sie aus dem Ergebnis den Pfad des PHP mit der notierten Version. Ersetzen Sie im folgenden Beispiel `8.3.x` durch die tatsächlich angezeigte Nummer.

~~~ bash
find /opt/php-*/bin -type f -name 'php'

## /opt/php-8.3.x/bin/php ←in diesem Beispiel dieser Pfad
~~~

5. Legen Sie einen Ordner an und erstellen Sie einen symbolischen Link auf PHP (eine Art Abkürzung, die auf eine Datei an einem anderen Ort zeigt).

~~~
mkdir -p $HOME/bin
ln -s /opt/php-8.3.x/bin/php $HOME/bin/php
~~~

6. Fügen Sie der Datei .bashrc eine Zeile hinzu, um dieses PHP in den Pfad aufzunehmen.

~~~ bash
## Nur wenn die Datei nicht mit einem Zeilenumbruch endet: zuerst einen Zeilenumbruch einfügen
[ -z "$(tail -c1 ~/.bashrc)" ] || echo >> ~/.bashrc

## Eine Zeile am Ende der Datei hinzufügen
echo 'export PATH=$HOME/bin:$PATH' >> ~/.bashrc

## Die Änderung übernehmen
source ~/.bashrc
~~~

7. Prüfen Sie die PHP-Version. Wenn es die Version aus der Verwaltungsoberfläche ist, ist es geschafft.

~~~ bash
php --version
~~~

**(3) composer installieren**

~~~ bash
cd ~
curl -sS https://getcomposer.org/installer | php -- --install-dir=$HOME/bin/
## Umbenennen
mv $HOME/bin/composer.phar $HOME/bin/composer
## Prüfen
composer --version
# Wenn die Version angezeigt wird, etwa „Composer version 2.…“, ist es fertig
~~~

**(4) Exment installieren**

<span class="red bold big">Installieren Sie niemals direkt unter dem Ordner „$HOME/(Domainname)/public_html“. Dateien mit den Einstellungen der Datenbank, dem Mail-Passwort usw. wären sonst von außen sichtbar. Das führt zu einem schweren Datenleck.</span>  
Hier legen Sie den Ordner „$HOME/(Domainname)/laravel“ an und installieren Exment darin.

~~~ bash
cd ~/(Domainname)
mkdir laravel
cd laravel
wget https://exment.net/downloads/en/exment.zip
unzip exment.zip
rm exment.zip
~~~

**(5) Nur den Ordner public veröffentlichen**

Machen Sie „$HOME/(Domainname)/public_html“ zu einem symbolischen Link auf den eben angelegten Ordner „$HOME/(Domainname)/laravel/exment/public“.  
So bleiben Laravel selbst und die Einstellungen außerhalb des Ordners, der im Web veröffentlicht wird. Nur der Ordner public von laravel liegt in public_html.

<span class="red bold">Wenn unter dieser Domain bereits eine Website veröffentlicht ist, werden deren Seiten nicht mehr angezeigt.</span> Prüfen Sie zuerst den Inhalt von „public_html“ und sichern Sie die benötigten Dateien. Die folgenden Befehle löschen das bisherige „public_html“ nicht, sondern behalten es unter dem Namen „public_html_old“.

~~~ bash
## Das bisherige public_html unter anderem Namen behalten
mv $HOME/(Domainname)/public_html $HOME/(Domainname)/public_html_old
ln -s $HOME/(Domainname)/laravel/exment/public $HOME/(Domainname)/public_html
~~~

Um zu den früheren Seiten zurückzukehren, führen Sie die folgenden Befehle aus. Die erste Zeile entfernt nur den Link; die Dateien von Exment bleiben erhalten.

~~~ bash
unlink $HOME/(Domainname)/public_html
mv $HOME/(Domainname)/public_html_old $HOME/(Domainname)/public_html
~~~

**(6) Die Installation fortsetzen**

Jetzt ist alles bereit, um Exment zu öffnen.  
Öffnen Sie die Site im Browser und folgen Sie den Schritten unter [„Installation der Anfangsdaten“ der einfachen Installation](/de/quickstart_easy?id=installation-der-anfangsdaten).  
<span class="red bold">Wählen Sie als Datenbank „MariaDB“.</span> Die Datenbanken von Xserver sind MariaDB; mit „MySQL“ bricht die Installation mit „Ihre Datenbank ist MariaDB, aber MySQL ist ausgewählt…“ ab.  
※Öffnen Sie bei der ersten Installation die URL der Website mit „/admin“ am Ende. Öffnet sich die Seite mit „/admin“ nicht, lassen Sie es weg. Die URL nach der Installation bestimmt „Präfix vor den URLs“ im Installationsbildschirm (leer: ohne „/admin“).  


**(7) Den Aufgabenplan (cron) einrichten**

Ohne cron funktionieren Benachrichtigungen und automatische Backups nicht. Richten Sie ihn nach der Installation unbedingt ein.

Bei Xserver sind das PHP für das Web (das in der Verwaltungsoberfläche unter „PHP Ver.切替“ gewählte PHP) und das PHP, das bei der Eingabe von `php` per SSH oder in cron läuft, <span class="red bold">verschieden</span>.

- Wenn Sie per SSH `php` eingeben, läuft `~/bin/php` (das oben verlinkte PHP). Ohne diesen Link läuft das Standard-PHP des Servers (es kann eine alte Version sein).
- cron liest `~/.bashrc` nicht. Mit `php` allein läuft das Standard-PHP des Servers (zum Beispiel 8.0), und Exment läuft nicht.

Führen Sie deshalb die artisan-Befehle und cron **mit dem vollen Pfad des PHP aus, das dieselbe Version wie die Verwaltungsoberfläche hat**.

- Beispiel (bei PHP 8.3): `/usr/bin/php8.3` oder das oben mit `find` gefundene `/opt/php-8.3.x/bin/php`
- Wenn Sie die PHP-Version in der Verwaltungsoberfläche ändern, ändern Sie auch den Link `~/bin/php` und den Pfad in cron auf dieselbe Version.

Den [Aufgabenplan](/de/additional_task_schedule) stellen Sie in der Verwaltungsoberfläche von Xserver unter „Cron設定“ (Cron-Einstellungen) wie folgt ein (ersetzen Sie `(Server-ID)` und `(Domainname)` durch Ihre eigenen Werte).

~~~
* * * * * cd /home/(Server-ID)/(Domainname)/laravel/exment && nice -n 15 /usr/bin/php8.3 artisan schedule:run >> /dev/null 2>&1
~~~

Für die Warteschlange ([Verzögerte Ausführung von Benachrichtigungen](/de/additional_queue)) können Sie auf einem Mietserver keinen Worker einrichten, der ständig läuft. Lassen Sie `QUEUE_CONNECTION` in der `.env` auf `sync` (dem Wert bei der Installation). Wenn Sie doch `database` einstellen, lassen Sie cron jede Minute die angesammelten Jobs abarbeiten.

~~~
* * * * * cd /home/(Server-ID)/(Domainname)/laravel/exment && nice -n 15 /usr/bin/php8.3 artisan queue:work --stop-when-empty --max-time=50 >> /dev/null 2>&1
~~~


#### Vorgehen beim Wechsel der PHP-Version
Wenn Sie die PHP-Version ändern, gehen Sie nach den folgenden Schritten vor.

- Während der Arbeit am Versionswechsel ist Exment nicht erreichbar.
- Das Beispiel unten zeigt den Wechsel von PHP 8.2 auf PHP 8.3.
- Je nach Umgebung, Zeitpunkt der Einführung, Version und Art der Installation können die Schritte anders sein.

1. Klicken Sie in der Verwaltungsoberfläche von Xserver auf „PHP Ver.切替“ (PHP-Version wechseln).  
Wählen Sie danach die Domain aus.

2. Wechseln Sie unter „PHPバージョン切替“ (PHP-Version wechseln) auf die neue Version und klicken Sie auf „変更“ (Ändern).  
![Xserver-Einstellungen](../img/install/install_xserver6.png)  

3. Verbinden Sie sich per SSH mit Xserver.

4. Prüfen Sie mit dem folgenden Befehl die aktuelle PHP-Version.  
(Zu diesem Zeitpunkt wird noch die alte Version angezeigt.)

~~~ 
php --version
~~~

5. Sehen Sie nach, welchen Pfad die unter „PHPバージョン切替“ gewählte Version hat.

~~~ bash
find /opt/php-*/bin -type f -name 'php'

## /opt/php-8.3.x/bin/php  ←in diesem Beispiel dieser Pfad
~~~

6. Lassen Sie den symbolischen Link auf PHP auf den gefundenen Pfad zeigen.

~~~
ln -sfn /opt/php-8.3.x/bin/php $HOME/bin/php
~~~

7. Prüfen Sie die PHP-Version. Wenn die neue Version angezeigt wird, ist es fertig. Ändern Sie auch den PHP-Pfad in cron auf die neue Version.

~~~ 
php --version
~~~

### Bei Sakura Internet
※Der Betrieb wurde mit dem Tarif Standard geprüft.  
※Bei Sakura Internet kann die Ausführung von „composer“ mittendrin abbrechen.  
Führen Sie den Befehl deshalb mit „nice -n 20“ davor aus, also „nice -n 20 composer“.  
※Bis Exment 7.3 fügen Sie im Ordner von Exment bei `composer update`, `composer install` und `composer require` auch `--ignore-platform-req=ext-sodium` hinzu (Beispiel: `nice -n 20 composer update --ignore-platform-req=ext-sodium`), denn dem PHP des Mietservers von Sakura fehlt die Erweiterung sodium.  

**(1) MySQL anlegen**

Legen Sie vorher eine **leere** MySQL-Datenbank für Exment an. Öffnen Sie in der Systemsteuerung die Datenbanken und fügen Sie eine hinzu (Zeichensatz utf8mb4).

Notieren Sie diese vier Angaben. Sie geben sie in Schritt (7) auf der Installationsseite ein.

| Zu notieren | Beispiel |
|---|---|
| Hostname | Das in der Liste angezeigte `mysqlNNN.db.sakura.ne.jp` |
| Datenbankname | Der Name der angelegten Datenbank |
| Benutzername | Ihr Kontoname |
| Passwort | Das beim Anlegen der Datenbank festgelegte Passwort |

**(2) Den veröffentlichten Ordner ändern**

1. Wählen Sie im Verwaltungsmenü von Sakura Internet unter „ドメイン/SSL設定“ (Domain-/SSL-Einstellungen) die Domain aus, die Sie ändern möchten.  
![Einstellungen bei Sakura Internet](../img/install/install_rental1.png)  

2. Ändern Sie unter „マルチドメインの対象のフォルダ“ (Zielordner der Multidomain) den angegebenen Ordner. Hier verwenden wir „/exment“.  
![Einstellungen bei Sakura Internet](../img/install/install_rental2.png)  

**(3) Per SSH verbinden, Shell und Pfad einstellen**

1. Verbinden Sie sich mit Ihrer ID und Ihrem Passwort per SSH.

2. Ändern Sie die Shell.

~~~
which bash
#  /usr/local/bin/bash

chsh -s /usr/local/bin/bash
# Password:  ## Passwort eingeben
# chsh: user information updated
~~~

3. Fügen Sie .bash_profile eine Zeile hinzu.

~~~ bash
## Nur wenn .bash_profile noch nicht vorhanden ist: zuerst anlegen (damit .profile weiterhin gelesen wird)
[ -f ~/.bash_profile ] || echo '[ -f ~/.profile ] && . ~/.profile' > ~/.bash_profile

## Nur wenn die Datei nicht mit einem Zeilenumbruch endet: zuerst einen Zeilenumbruch einfügen
[ -z "$(tail -c1 ~/.bash_profile)" ] || echo >> ~/.bash_profile

## Eine Zeile am Ende der Datei hinzufügen
echo 'export PATH=$PATH:$HOME/bin:$HOME/usr/local/bin' >> ~/.bash_profile
~~~

4. Trennen Sie die SSH-Verbindung einmal und verbinden Sie sich erneut per SSH.

**(4) composer installieren**

~~~ bash
cd ~
mkdir -p usr/local/bin/
curl -sS https://getcomposer.org/installer | php -- --install-dir=usr/local/bin/
## Umbenennen
mv usr/local/bin/composer.phar usr/local/bin/composer
## Prüfen
nice -n 20 composer --version
# Wenn die Version angezeigt wird, etwa „Composer version 2.…“, ist es fertig
~~~

**(5) Exment installieren**

<span class="red bold big">Installieren Sie niemals direkt unter dem Ordner „$HOME/www/“. Dateien mit den Einstellungen der Datenbank, dem Mail-Passwort usw. wären sonst von außen sichtbar. Das führt zu einem schweren Datenleck.</span>  
Hier legen Sie den Ordner „$HOME/laravel“ an und installieren Exment darin.

~~~ bash
cd ~
mkdir laravel
cd laravel
wget https://exment.net/downloads/en/exment.zip
unzip exment.zip
rm exment.zip
~~~

**(6) Nur den Ordner public veröffentlichen**

Legen Sie „$HOME/www/exment“ als symbolischen Link auf den eben angelegten Ordner „$HOME/laravel/exment/public“ an.  
So bleiben Laravel selbst und die Einstellungen außerhalb des Ordners, der im Web veröffentlicht wird. Nur der Ordner public von laravel liegt im Ordner www.

~~~
ln -s $HOME/laravel/exment/public $HOME/www/exment
~~~

**(7) Die Installation fortsetzen**

Jetzt ist alles bereit, um Exment zu öffnen.  
Öffnen Sie die Site im Browser und folgen Sie den Schritten unter [„Installation der Anfangsdaten“ der einfachen Installation](/de/quickstart_easy?id=installation-der-anfangsdaten).  
※Öffnen Sie bei der ersten Installation die URL der Website mit „/admin“ am Ende. Öffnet sich die Seite mit „/admin“ nicht, lassen Sie es weg. Die URL nach der Installation bestimmt „Präfix vor den URLs“ im Installationsbildschirm (leer: ohne „/admin“).  



**(8) Den Aufgabenplan (cron) einrichten**

Ohne cron funktionieren Benachrichtigungen und automatische Backups nicht. Richten Sie ihn nach dem Beispiel für „Sakura Internet“ auf der Seite [Aufgabenplan](/de/additional_task_schedule) ein.  
Bei Sakura Internet kann der Befehl `crontab` nicht über SSH verwendet werden. Tragen Sie den Zeitplan in der Verwaltungsoberfläche unter „スクリプト“ (Skripte) → „CRON設定“ (CRON-Einstellungen) ein.

#### Vorgehen beim Wechsel der PHP-Version
Wenn Sie die PHP-Version ändern, gehen Sie nach den folgenden Schritten vor.

- Während der Arbeit am Versionswechsel ist Exment nicht erreichbar.
- Je nach Umgebung, Zeitpunkt der Einführung, Version und Art der Installation können die Schritte anders sein.

1. Klicken Sie in der Verwaltungsoberfläche von Sakura Internet auf „スクリプト設定“ (Skript-Einstellungen) → „言語のバージョン設定“ (Einstellung der Sprachversion).  
![Einstellungen bei Sakura Internet](../img/install/install_sakura1.png)  

2. Wechseln Sie unter „PHPのバージョン“ (PHP-Version) auf die neue Version und klicken Sie auf „保存“ (Speichern).  
![Einstellungen bei Sakura Internet](../img/install/install_sakura2.png)  

3. Verbinden Sie sich per SSH mit Sakura Internet.

4. Prüfen Sie die PHP-Version. Wenn die neue Version angezeigt wird, hat es geklappt.

~~~ bash
php --version
~~~
