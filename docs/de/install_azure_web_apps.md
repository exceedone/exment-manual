# (Für Fortgeschrittene, Beta) Aufbau mit Azure Web Apps
Auf dieser Seite steht, wie Sie Exment auf Azure App Service (Web Apps) unter Linux mit Azure Database for MySQL installieren.

> **Wir haben diese Schritte auf einem echten Azure-Abonnement bis zum Ende ausprobiert.**
> - Datum und Größe: 30. Dezember 2026; Exment 7.3.23; App Service (Linux, PHP 8.3) im Tarif Basic B1; Azure Database for MySQL Flexible Server 8.4 als B1ms
> - Das hat funktioniert: Installation, Anzeige der Seiten, Aufgabenplan, Sicherung und Wiederherstellung, Aktualisierung
> - Nicht ausprobiert: größere Tarife als B1, mehrere Instanzen der Web-App, Azure Blob Storage, Redis, ein virtuelles Netzwerk (VNet)
>
> Im Tarif Basic B1 dauert es eine Weile, bis Befehle starten (Schritt 7). Prüfen Sie für den Produktivbetrieb auch die Installation auf einer virtuellen Maschine (Linux) nach [Aufbau unter Linux](/de/install_linux) oder den Einsatz von [Docker](/de/install_docker).

Der gesamte Ablauf ist wie folgt.

1. MySQL anlegen
2. Web-App anlegen
3. `public` als Dokumentenstamm festlegen
4. PHP einrichten
5. Exment auf die Web-App bringen
6. Installieren
7. Aufgabenplan (WebJobs) einrichten
8. Speicherort für Dateien und Sitzungen festlegen (beim Skalieren auf mehrere Instanzen)

<figure class="dg" data-dg="azure_shape" role="group" aria-label="Der fertige Aufbau auf Azure">
<div class="dg-row">
<div class="dg-node c-teal h"><i class="dg-i i-globe"></i><div class="dg-t"><b>Browser</b><small>PC oder Smartphone der Nutzer</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-group wide2 c-amber"><div class="dg-title"><i class="dg-i i-cloud"></i>Azure</div>
<div class="dg-group c-blue"><div class="dg-title"><i class="dg-i i-server"></i>App Service (Web-App)</div>
<div class="dg-node c-blue h main"><i class="dg-i i-window"></i><div class="dg-t"><b>Exment</b><small>Läuft mit nginx und PHP</small></div></div>
<div class="dg-row">
<div class="dg-node c-blue"><i class="dg-i i-file"></i><div class="dg-t"><b>Ordner /home</b><small>Enthält Exment und Anhänge</small><small>Bleibt nach einem Neustart erhalten</small></div></div>
<div class="dg-node c-violet"><i class="dg-i i-clock"></i><div class="dg-t"><b>Aufgabenplan</b><small>WebJobs so einstellen, dass er jede Minute aufgerufen wird</small></div></div>
</div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-node c-green h"><i class="dg-i i-data"></i><div class="dg-t"><b>Datenbank</b><small>Azure Database for MySQL</small></div></div>
</div>
</div>
<figcaption style="word-break:keep-all;overflow-wrap:anywhere">Exment läuft in der Web-App, die Daten liegen in MySQL auf Azure. Änderungen außerhalb von /home gehen bei einem Neustart verloren</figcaption>
</figure>

※Die Bezeichnungen des Azure-Portals stehen hier auf Englisch. Ist Ihr Portal auf Deutsch eingestellt, heißen die Menüpunkte dort anders.

## Aufbau
Auf dieser Seite wird der folgende Aufbau erstellt.

- Azure App Service (Linux)
    - Laufzeit: PHP 8.3 (die [Betriebsumgebung](/de/server?id=Betriebsumgebung) von Exment 7.3 ist PHP 8.2 oder höher, empfohlen wird 8.3)
    - Webserver: nginx (in der PHP-Umgebung von App Service enthalten)
    - Tarif: Basic oder höher (um „Always on“ zu nutzen)
- Azure Database for MySQL – Flexible Server
    - MySQL 8.4 (8.0 ist auch möglich, der Standardsupport von Azure dafür endet aber am 31.01.2027)
- Nur bei Bedarf
    - Azure Blob Storage (Speicherort für Anhänge und andere Dateien)
    - Azure Managed Redis (Speicherort für Sitzungen und Cache, wenn die Web-App auf mehreren Instanzen läuft)

In App Service bleiben nur die Ordner unter `/home` erhalten (sie gehen beim Neustart nicht verloren und werden von allen Instanzen gemeinsam genutzt). Legen Sie Exment in `/home/site/wwwroot` ab. Änderungen an anderen Stellen gehen beim Neustart verloren.

## Hinweise

- Je nach Umgebung und Version lässt sich möglicherweise nicht alles genau so einrichten, wie es hier steht. Wir bitten um Verständnis.
- Diese Seite beschreibt nur die Schritte, um Exment auf Azure App Service zu betreiben. Allgemeines IT-Wissen wie die Bedienung von Azure, SSH oder Datenbanken wird nicht erklärt. Wir bitten um Verständnis.
- Ersetzen Sie in den Befehlen `<resource-group-name>` und `<app-name>` durch die Namen Ihrer Ressourcengruppe und Ihrer Web-App. Die `az`-Befehle führen Sie zum Beispiel in [Azure Cloud Shell](https://shell.azure.com) aus.
- Tritt bei der Installation ein Fehler auf, lesen Sie [Fehlerbehebung](/de/troubleshooting) und auf dieser Seite „[Bei Problemen](/de/install_azure_web_apps?id=Bei-Problemen)“.
- Die Schritte beruhen auf den Microsoft-Seiten [Tutorial: PHP app with MySQL and Redis](https://learn.microsoft.com/en-us/azure/app-service/tutorial-php-mysql-app) und [Configure a PHP app](https://learn.microsoft.com/en-us/azure/app-service/configure-language-php?pivots=platform-linux).

## Schritte

### 1. MySQL anlegen
Legen Sie im Azure-Portal einen „Azure Database for MySQL flexible server“ an.

- Version: 8.4
- Compute + storage: beliebig (für einen kleinen Anfang zum Beispiel Burstable B1ms)
- Benutzername und Passwort des Administrators: frei wählbar
- Netzwerk: eine der beiden Möglichkeiten
    - **Public access**: Schalten Sie „Allow public access from any Azure service within Azure to this server“ ein. ※Diese Einstellung erlaubt alle Verbindungen aus Azure, auch aus den Abonnements anderer Kunden. Legen Sie unbedingt ein schwer zu erratendes Passwort fest. Wenn Sie die Verbindungen weiter einschränken möchten, schalten Sie diese Einstellung aus und tragen Sie nach dem Anlegen der Web-App nur deren ausgehende IP-Adressen in die Firewallregeln ein.
    - **Private access (VNet integration)**: MySQL liegt in einem virtuellen Netzwerk. Auch die Web-App braucht dann die „VNet integration“ mit demselben virtuellen Netzwerk.

※Wenn Sie beim Anlegen der Web-App auf der Registerkarte „Database“ den Eintrag „MySQL - Flexible Server“ wählen, können Sie Web-App, virtuelles Netzwerk und MySQL (privat) auch zusammen anlegen (so macht es das Tutorial von Microsoft).

Azure Database for MySQL nimmt in der Voreinstellung nur verschlüsselte Verbindungen (TLS 1.2) an (`require_secure_transport = ON`). Lassen Sie diese Einstellung so.

#### Datenbank und Benutzer für Exment
Verbinden Sie sich mit MySQL und legen Sie eine **leere** Datenbank für Exment und einen Benutzer an, der diese Datenbank verwenden darf. Wenn Sie sich von Ihrem eigenen PC aus verbinden, tragen Sie zuerst dessen IP-Adresse in die Firewallregeln ein und verbinden Sie sich dann wie folgt (die Zertifikatsdatei ist [DigiCert Global Root G2](https://cacerts.digicert.com/DigiCertGlobalRootG2.crt.pem)).

~~~
mysql -h (Servername).mysql.database.azure.com -u (Benutzername des Administrators) -p --ssl-mode=REQUIRED --ssl-ca=DigiCertGlobalRootG2.crt.pem
~~~

~~~sql
CREATE DATABASE exment_database CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'exment_user'@'%' IDENTIFIED BY '(Passwort)';
GRANT ALL PRIVILEGES ON exment_database.* TO 'exment_user'@'%';
~~~

※Ist MySQL nur aus dem virtuellen Netzwerk der Web-App erreichbar, können Sie sich auch aus der SSH-Sitzung in Schritt 6 verbinden.

### 2. Web-App anlegen
Wählen Sie im Azure-Portal „App Service“ → „Create“ → „Web App“ und legen Sie die App mit den folgenden Einstellungen an.

- Publish: Code
- Runtime stack: PHP 8.3
- Operating system: Linux
- Region: beliebig (dieselbe Region wie MySQL)
- Pricing plan (Tarif): Basic oder höher  
※In unserem Test mit Basic B1 öffnete sich eine Seite meist in 2 bis 3 Sekunden, manchmal in 4 bis 8 Sekunden, und ein `php artisan`-Befehl brauchte allein zum Starten etwa 30 Sekunden. Die Zeiten hängen von der jeweiligen Auslastung ab. Wie schnell größere Tarife als B1 sind, haben wir nicht geprüft.  
※Bei einem neuen Abonnement ist die Auswahl der Tarife manchmal eingeschränkt (siehe „[Bei Problemen](/de/install_azure_web_apps?id=Bei-Problemen)“).

Öffnen Sie nach dem Anlegen in der Web-App „Settings“ → „Configuration“ → „General settings“ und stellen Sie Folgendes ein.

- Always on: On  
※Bleibt es auf Off (Voreinstellung), hält die App nach 20 Minuten ohne Zugriff an, und der Aufgabenplan aus Schritt 7 läuft nicht. „Always on“ gibt es ab dem Tarif Basic.
- HTTPS Only: On

Mit der Azure CLI geht es mit dem folgenden Befehl.

~~~
az webapp config set --resource-group <resource-group-name> --name <app-name> --always-on true
~~~

### 3. `public` als Dokumentenstamm festlegen
Exment (Laravel) verwendet den Ordner `public` als Einstiegspunkt der Website. Die PHP-Umgebung von App Service läuft mit nginx, und in der Voreinstellung ist `/home/site/wwwroot` der Einstiegspunkt.  
Ändern Sie die Konfigurationsdatei von nginx (`/etc/nginx/sites-available/default`) direkt, ist die Änderung nach einem Neustart wieder weg. Legen Sie die Datei deshalb im Ordner von Exment ab und lassen Sie sie bei jedem Start kopieren.

**(1) Legen Sie im Stammordner von Exment eine Datei mit dem Namen `default` an.**  
Der folgende Inhalt ist das Beispiel von Microsoft ([default von laravel-tasks](https://github.com/Azure-Samples/laravel-tasks/blob/main/default)), ergänzt um die Größe der Dateien, die hochgeladen werden können (`client_max_body_size`). nginx nimmt in der Voreinstellung keine Dateien über 1 MB an. Damit sich Dateien bis zum empfohlenen Wert von Exment (10 MB) hochladen lassen, muss der Wert etwas größer als die Datei sein, weil auch die übrigen Eingaben mitgesendet werden. In unserem Test wurde eine Datei von genau 10 MB (10.485.760 Byte) mit `10M` mit „413“ abgelehnt, mit `20M` wurde sie angenommen. Stellen Sie `post_max_size` in Schritt 4 auf denselben Wert.

~~~
server {
    listen 8080;
    listen [::]:8080;
    root /home/site/wwwroot/public;
    index  index.php index.html index.htm;
    server_name  example.com www.example.com;
    port_in_redirect off;
    client_max_body_size 20M;

    location / {
        index  index.php index.html index.htm hostingstart.html;
        try_files $uri $uri/ /index.php?$args;
    }

    location = /50x.html {
        root   /html/;
    }

    # Disable .git directory
    location ~ /\.git {
        deny all;
        access_log off;
        log_not_found off;
    }

    location ~ [^/]\.php(/|$) {
        fastcgi_split_path_info ^(.+?\.php)(|/.*)$;
        fastcgi_pass 127.0.0.1:9000;
        include fastcgi_params;
        fastcgi_param HTTP_PROXY "";
        fastcgi_param SCRIPT_FILENAME $document_root$fastcgi_script_name;
        fastcgi_param PATH_INFO $fastcgi_path_info;
        fastcgi_param QUERY_STRING $query_string;
        fastcgi_intercept_errors on;
        fastcgi_connect_timeout         300;
        fastcgi_send_timeout           3600;
        fastcgi_read_timeout           3600;
        fastcgi_buffer_size 128k;
        fastcgi_buffers 4 256k;
        fastcgi_busy_buffers_size 256k;
        fastcgi_temp_file_write_size 256k;
    }
}
~~~

※Speichern Sie diese Datei mit LF als Zeilenende (mit CRLF von Windows funktioniert sie eventuell nicht richtig).

**(2) Legen Sie den Startbefehl fest.**  
Tragen Sie in der Web-App unter „Settings“ → „Configuration“ → „Stack settings“ bei „Startup command“ den folgenden Befehl ein und speichern Sie.

~~~
cp /home/site/wwwroot/default /etc/nginx/sites-available/default && service nginx reload
~~~

Mit der Azure CLI geht es mit dem folgenden Befehl.

~~~
az webapp config set --resource-group <resource-group-name> --name <app-name> --startup-file "cp /home/site/wwwroot/default /etc/nginx/sites-available/default && service nginx reload"
~~~

Die Datei `default` legen Sie in Schritt 5 zusammen mit Exment ab.

### 4. PHP einrichten

#### Erweiterungen
Die PHP-8.3-Umgebung von App Service enthält bereits die Erweiterungen, die Exment braucht (gd (mit FreeType), mbstring, intl, zip, bcmath, pdo_mysql, sodium, opcache und andere).  
Welche Erweiterungen vorhanden sind, sehen Sie, wenn Sie in der SSH-Sitzung aus Schritt 6 `php -m` ausführen.

#### Werte in php.ini
Passen Sie die Werte von php.ini an die [empfohlenen Einstellungen](/de/server?id=Empfohlene-Einstellungen) von Exment an. Legen Sie dafür eine .ini-Datei in `/home/site/ini` ab und lassen Sie PHP diesen Ordner lesen.

**(1) Fügen Sie die App-Einstellung `PHP_INI_SCAN_DIR` hinzu.**  
Führen Sie den folgenden Befehl aus (Sie können sie auch im Portal unter „Settings“ → „Environment variables“ → „App settings“ hinzufügen).

~~~
az webapp config appsettings set --resource-group <resource-group-name> --name <app-name> --settings PHP_INI_SCAN_DIR="/usr/local/etc/php/conf.d:/home/site/ini"
~~~

※`/usr/local/etc/php/conf.d` ist der ursprüngliche Konfigurationsordner. Entfernen Sie ihn nicht, sondern hängen Sie `/home/site/ini` mit `:` getrennt an. Ohne den ursprünglichen Ordner liefert nginx nur noch 404.

**(2) Legen Sie die .ini-Datei per SSH an.**  
Öffnen Sie SSH in der Web-App über „Development Tools“ → „SSH“ → „Go“ und führen Sie die folgenden Befehle aus. Die Datei wird mit `echo` geschrieben.

~~~
cd /home/site
mkdir ini
echo "memory_limit = 512M" >> ini/exment.ini
echo "max_input_vars = 10000" >> ini/exment.ini
echo "upload_max_filesize = 10M" >> ini/exment.ini
echo "post_max_size = 20M" >> ini/exment.ini
echo "max_file_uploads = 100" >> ini/exment.ini
echo "max_execution_time = 180" >> ini/exment.ini
~~~

**(3) Starten Sie die Web-App neu** („Restart“ unter „Overview“).

### 5. Exment auf die Web-App bringen
Jetzt kommen die Dateien von Exment auf App Service. Hier erstellen Sie den Ordner von Exment auf Ihrem PC, packen ihn als ZIP und stellen ihn bereit.

#### (1) Ordner von Exment auf dem PC erstellen
Installieren Sie auf Ihrem PC PHP 8.3 und composer und erstellen Sie den Ordner von Exment nach den Schritten der [manuellen Installation](/de/quickstart_manual).  
※Verwenden Sie dieselbe PHP-Version wie in App Service (8.3).

~~~
composer create-project "laravel/laravel=12.*" exment
cd exment
composer config audit.ignore PKSA-2q83-1815-s24b
~~~

- `composer config audit.ignore PKSA-2q83-1815-s24b` ist ab Composer 2.9 nötig. Ab Composer 2.9 verhindert die Sicherheitsprüfung der Abhängigkeiten (`PKSA-2q83-1815-s24b`) die Installation der alten PDF-Bibliothek, die Exment verwendet (tecnickcom/tcpdf 6), und das spätere `composer require exceedone/exment` bricht mit einem Fehler ab. Die Meldung betrifft das Laden von Dateien aus dem Internet in ein PDF. Diese Funktion verwendet Exment nicht. Der Befehl nimmt nur diese eine Meldung von der Prüfung aus. Sobald Exment auf die neue PDF-Bibliothek umgestellt ist, wird er nicht mehr gebraucht.

Öffnen Sie dann `.env` und ändern Sie die folgenden Werte. Die übrigen Werte (Sprache, Zeitzone usw.) sind dieselben wie unter „.env ändern“ in der [manuellen Installation](/de/quickstart_manual). **Ändern Sie `.env` vor dem folgenden `composer require`.**

~~~
APP_URL=https://(Name der Web-App).azurewebsites.net

DB_CONNECTION=mysql
DB_HOST=(Servername).mysql.database.azure.com
DB_PORT=3306
DB_DATABASE=exment_database
DB_USERNAME=exment_user
DB_PASSWORD=(Passwort)
# Zertifikat für die verschlüsselte Verbindung zu Azure Database for MySQL (in App Service enthalten)
MYSQL_ATTR_SSL_CA=/etc/ssl/certs/ca-certificates.crt

APP_TIMEZONE=Asia/Tokyo
APP_LOCALE=ja

SESSION_DRIVER=file
CACHE_STORE=file
QUEUE_CONNECTION=sync

# In App Service nimmt der Load Balancer HTTPS an, bei der Web-App kommen die Anfragen per HTTP an
ADMIN_HTTPS=true
ADMIN_USE_APP_URL=true
ADMIN_TRUST_PROXY_IPS=*
~~~

- Was `ADMIN_HTTPS` und die anderen Werte bedeuten, steht unter [Einstellungen bei Verwendung eines Reverse Proxys](/de/additional_reverse_proxy).
- `MYSQL_ATTR_SSL_CA` wird von `config/database.php` in Laravel 12 gelesen. Auf Ihrem PC gibt es diese Datei möglicherweise nicht. Führen Sie dort deshalb keine Datenbankvorgänge von Exment aus.

Installieren Sie anschließend Exment.

~~~
composer config --no-plugins allow-plugins.kylekatarnls/update-helper true
composer require exceedone/exment=^7.0 -W
php artisan vendor:publish --provider="Exceedone\Exment\ExmentServiceProvider"
php artisan passport:keys
~~~

※In unserem Test blieben `php artisan`-Befehle auf dem PC (etwa `package:discover` am Ende von `composer require`) manchmal einige Minuten stehen, wenn der PC das MySQL in Azure nicht erreichen konnte. Setzen Sie dann `DB_HOST=127.0.0.1` vor den Befehl (Beispiel: `DB_HOST=127.0.0.1 php artisan passport:keys`). Der Wert gilt nur für diesen einen Befehl, `.env` ändert sich nicht.

Legen Sie zum Schluss die Datei `default` aus Schritt 3 in diesen Ordner (an dieselbe Stelle wie `artisan`).

#### (2) Werte aus .env als App-Einstellungen hinterlegen (optional)
Wenn Passwörter und andere Geheimnisse nicht in der ZIP-Datei stehen sollen, können Sie die Werte aus `.env` auch in den „App settings“ der Web-App hinterlegen. Sie werden PHP als Umgebungsvariablen übergeben und verschlüsselt gespeichert. Gibt es eine Umgebungsvariable mit demselben Namen, verwendet Laravel diese statt des Werts in `.env`.

~~~
az webapp config appsettings set --resource-group <resource-group-name> --name <app-name> --settings DB_PASSWORD="(Passwort)"
~~~

- Wenn Sie App-Einstellungen ändern, startet die Web-App neu.
- **APP_KEY** ist der Schlüssel, mit dem Daten verschlüsselt werden. Er wird bei `composer create-project` in `.env` eingetragen. Wenn Sie ihn als App-Einstellung hinterlegen, übernehmen Sie den Wert aus `.env` unverändert. Ist er leer, verwenden Sie einen Wert, den Sie auf dem PC mit `php artisan key:generate --show` erzeugt haben. **Wenn Sie APP_KEY nach der Installation ändern, lassen sich verschlüsselte Daten nicht mehr lesen.**
- Ob der Aufgabenplan aus Schritt 7 die Werte der App-Einstellungen lesen kann, haben wir nicht geprüft. Wir empfehlen, die Werte zunächst in `.env` zu schreiben.

#### (3) Als ZIP packen und bereitstellen
Packen Sie den **Inhalt** des Ordners von Exment als ZIP (nicht den Ordner selbst: Beim Öffnen der ZIP-Datei müssen `artisan` und `public` auf der obersten Ebene liegen). Führen Sie die folgenden Befehle unter Windows zum Beispiel in WSL oder Git Bash aus.

~~~
cd exment
zip -r ../exment.zip .
~~~

Stellen Sie die Datei mit dem folgenden Befehl in App Service bereit. Der Inhalt wird nach `/home/site/wwwroot` entpackt, und die Web-App startet neu.

~~~
az webapp deploy --resource-group <resource-group-name> --name <app-name> --src-path ../exment.zip
~~~

- Bei der Bereitstellung per ZIP läuft in der Voreinstellung kein Build (`composer install`). Nach den Schritten oben ist `vendor` schon in der ZIP-Datei enthalten, Sie brauchen also nichts zu ändern (mit der App-Einstellung `SCM_DO_BUILD_DURING_DEPLOYMENT=true` läuft `composer install` bei der Bereitstellung).
- Die ZIP-Datei darf höchstens 2.048 MB groß sein.
- **Warten Sie nach einer Änderung der Einstellungen oder einem Neustart 2 bis 3 Minuten mit der Bereitstellung.** Während eines Neustarts kann sie mit dem Fehler 502 fehlschlagen.
- **Erscheint „504“ oder „GatewayTimeout“, starten Sie die Bereitstellung nicht sofort noch einmal.** Bei Basic B1 lief der Befehl nach etwa 4 Minuten in eine Zeitüberschreitung, die Bereitstellung lief aber weiter und war nach etwa 6 Minuten erfolgreich. Prüfen Sie mit dem folgenden Befehl oder im Portal unter „Deployment Center“ → „Logs“, ob sie fertig ist.

~~~
az webapp log deployment list --resource-group <resource-group-name> --name <app-name>
~~~

- Andere Wege der Bereitstellung, zum Beispiel GitHub Actions, sind ebenfalls möglich.

※Sie können auch die ZIP-Datei der [einfachen Installation](/de/quickstart_easy) verwenden (`https://exment.net/downloads/en/exment.zip`). Beim Entpacken entsteht der Ordner `exment`. Gehen Sie dann so vor.

1. Legen Sie die Datei `default` aus Schritt 3 in den Ordner `exment`.
2. Öffnen Sie `.env` im Ordner `exment` mit einem Editor und stellen Sie dieselben Werte ein wie oben unter „(1) Ordner von Exment auf dem PC erstellen“ (`APP_URL`, `DB_…`, `MYSQL_ATTR_SSL_CA`, `ADMIN_…`). Gibt es schon eine Zeile mit demselben Namen, ändern Sie diese Zeile. Fehlt sie, fügen Sie am Ende der Datei zuerst einen Zeilenumbruch ein und schreiben Sie sie in eine neue Zeile.
3. Packen Sie den **Inhalt** des Ordners `exment` als ZIP und stellen Sie ihn bereit.

Wenn Sie `.env` nicht ändern, beginnen die URLs der Seiten mit `http`, und das Design der Seiten kann fehlerhaft aussehen.

### 6. Installieren
Öffnen Sie SSH in der Web-App über „Development Tools“ → „SSH“ → „Go“ und führen Sie die folgenden Befehle aus.

~~~
cd /home/site/wwwroot
php artisan exment:install
~~~

Öffnen Sie nach der Installation im Browser `https://(Name der Web-App).azurewebsites.net/admin` und führen Sie die [Ersteinrichtung](/de/first_setting) durch. Öffnet sich die Seite mit `/admin` nicht, rufen Sie sie ohne diesen Zusatz auf.

![Die Seite der Ersteinrichtung nach der Installation (auf Englisch)](../img/install/azure_initialize.webp)

Nach der Ersteinrichtung und dem Login öffnet sich das Dashboard. Die Bilder auf dieser Seite zeigen die englische Anzeige.

![Das Dashboard nach dem Login (auf Englisch)](../img/install/azure_home.webp)

- Mit der ZIP-Datei der einfachen Installation können Sie statt der SSH-Befehle oben auch die URL der Web-App (mit `/admin` am Ende) im Browser öffnen und nach den Anweisungen auf dem Bildschirm installieren ([einfache Installation](/de/quickstart_easy)).
- „Speichern“ in der Ersteinrichtung dauerte bei Basic B1 etwa 40 Sekunden. Warten Sie, bis es fertig ist, und schließen Sie die Seite nicht.
- Von den Dateien, die Sie per SSH ändern, bleiben nur die unter `/home` erhalten.
- Erscheint ein Berechtigungsfehler (Permission denied), führen Sie per SSH `php artisan exment:setup-dir` aus ([Einstellung der Dateiberechtigungen](/de/server?id=Einstellung-der-Dateiberechtigungen)).
- Unter `/home` lassen sich in App Service die Berechtigungen der Dateien nicht ändern. Deshalb bleiben „Berechtigungen der wichtigen Dateien“ und „Protokolle und personenbezogene Daten“ in der [Sicherheitsprüfung](/de/security_check) auf „Bitte beheben“. Geben Sie nur den Personen Zugang zu SSH und „Advanced Tools (Kudu)“, die ihn wirklich brauchen.

„Berechtigungen der wichtigen Dateien“ wird wie folgt angezeigt (Bild aus unserem Test am 30. Dezember).

![„Berechtigungen der wichtigen Dateien“ in der Sicherheitsprüfung (auf Englisch)](../img/install/azure_security.webp)

### 7. Aufgabenplan (WebJobs) einrichten
Für Benachrichtigungen, automatische Sicherungen und andere Funktionen von Exment muss `php artisan schedule:run` jede Minute laufen ([Aufgabenplan](/de/additional_task_schedule)).  
App Service (Linux) hat kein cron. Verwenden Sie deshalb die **WebJobs** von App Service (Skripte, die zu festgelegten Zeiten laufen).

**(1) Fügen Sie eine App-Einstellung hinzu.** Um WebJobs unter Linux zu nutzen, setzen Sie `WEBSITE_SKIP_RUNNING_KUDUAGENT` auf `false`.

~~~
az webapp config appsettings set --resource-group <resource-group-name> --name <app-name> --settings WEBSITE_SKIP_RUNNING_KUDUAGENT=false
~~~

**(2) Erstellen Sie auf dem PC die folgenden 2 Dateien.** Verwenden Sie bei beiden LF als Zeilenende.

`run.sh`

~~~
#!/bin/bash
cd /home/site/wwwroot
php artisan schedule:run
~~~

`settings.job` (läuft jede Minute bei Sekunde 0. Der CRON-Ausdruck von WebJobs beginnt mit den „Sekunden“)

~~~
{
    "schedule": "0 * * * * *"
}
~~~

**(3) Packen Sie die 2 Dateien als ZIP.** `run.sh` und `settings.job` müssen in der ZIP-Datei auf der obersten Ebene liegen. Geben Sie `run.sh` das Recht zur Ausführung.

~~~
chmod +x run.sh
zip exment-schedule.zip run.sh settings.job
~~~

**(4) Fügen Sie den WebJob hinzu.** Tragen Sie in der Web-App unter „Settings“ → „WebJobs“ → „Add“ Folgendes ein.

- Name: beliebig (Beispiel: exment-schedule)
- File Upload: die erstellte ZIP-Datei
- Type: Triggered
- Triggers: Scheduled
- CRON Expression: `0 * * * * *`

**(5) Prüfen Sie, ob er läuft.** Sehen Sie in den „Logs“ des WebJobs nach, ob er jede Minute läuft. Auf der Seite von Exment fügen Sie in `.env` die Zeile `EXMENT_DEBUG_MODE_SCHEDULE=true` hinzu, setzen `LOG_LEVEL` auf `debug` und führen `php artisan config:clear` aus. Dann wird jede Minute ein Eintrag in `storage/logs/laravel.log` geschrieben („Log-Ausgabe“ unter [Aufgabenplan](/de/additional_task_schedule)). Löschen Sie nach der Prüfung die hinzugefügte Zeile, setzen Sie `LOG_LEVEL` auf den vorherigen Wert zurück und führen Sie `php artisan config:clear` noch einmal aus (wenn Sie den Einstellungs-Cache verwenden: `php artisan config:cache`). Wenn Sie die Zeile per SSH mit `echo` anfügen, prüfen Sie vorher, ob die letzte Zeile von `.env` mit einem Zeilenumbruch endet (nach der Installation fehlt er manchmal, und die neue Zeile würde an die letzte angehängt).

Hinweise zu diesem Weg:

- **„Always on“ ist erforderlich** (Schritt 2). Steht es auf Off, hält die App nach 20 Minuten ohne Zugriff an, und auch der WebJob läuft nicht. „Always on“ gibt es ab dem Tarif Basic.
- Ein zeitgesteuerter WebJob läuft nur auf einer der Instanzen, auch wenn die Web-App auf mehreren Instanzen läuft (dieselbe Verarbeitung läuft nicht doppelt).
- Ist die Bereitstellung mit einer Quellcodeverwaltung wie GitHub verbunden, können Sie im Portal keinen WebJob hinzufügen. Legen Sie dann `run.sh` und `settings.job` im Ordner von Exment unter `App_Data/jobs/triggered/exment-schedule/` ab und stellen Sie sie mit bereit.
- Ergebnis unseres Tests (Basic B1): Die meisten Durchläufe waren in 30 Sekunden bis 1 Minute fertig, und fast die ganze Zeit lief der Plan jede Minute. Während aufwendiger Vorgänge wie einer Bereitstellung oder Wiederherstellung dauerte ein Durchlauf etwa 4 Minuten oder wurde abgebrochen. Je nach Auslastung kann der Abstand auch 3 bis 4 Minuten betragen. Prüfen Sie den Abstand in Ihrem Tarif mit (5) oben. **Muss der Plan unbedingt jede Minute laufen, starten Sie `php artisan schedule:run` per cron auf einer kleinen virtuellen Linux-Maschine oder mit Docker.** Anhänge und andere Dateien unter `/home` in App Service kann ein anderer Server dann nicht lesen. Legen Sie sie in diesem Fall in Azure Blob Storage ab (Schritt 8).

### 8. Dateien und Sitzungen (beim Skalieren auf mehrere Instanzen)

#### Dateien
Anhänge, Sicherungen, Vorlagen und Plugins werden in der Voreinstellung unter `storage` im Ordner von Exment gespeichert (`/home/site/wwwroot/storage`). `/home` bleibt beim Neustart erhalten und wird von allen Instanzen gemeinsam genutzt, Sie können es also so lassen.  
Wenn Sie die Dateien in Azure Blob Storage ablegen möchten, folgen Sie den Schritten unter „Azure Blob“ in [Speicherort der Dateien ändern](/de/additional_file_saveplace).

#### Sitzungen und Cache
Läuft die Web-App auf einer Instanz, können `SESSION_DRIVER=file` und `CACHE_STORE=file` so bleiben.  
Läuft sie auf mehreren Instanzen, empfehlen wir, Sitzungen und Cache in Redis abzulegen. In Azure verwenden Sie dafür Azure Managed Redis. Die Einstellungen stehen unter „Seite des Webservers“ in [Treiber für Sitzung und Cache ändern](/de/additional_session_cache_driver).

- Die PHP-Umgebung von App Service enthält die Redis-Erweiterung (phpredis).
- Azure Managed Redis wird verschlüsselt (TLS) verbunden. Im Tutorial von Microsoft ist der Port 10000, und in `config/database.php` steht bei der Redis-Verbindung zusätzlich `'scheme' => 'tls',`. Tragen Sie es bei Exment sowohl bei `default` (für Sitzungen) als auch bei `cache` (für den Cache) ein.

~~~php
        'default' => [
            'scheme' => 'tls',
            'url' => env('REDIS_URL'),
            'host' => env('REDIS_HOST', '127.0.0.1'),
            // (der Rest bleibt unverändert)
~~~

### Sicherung
Die PHP-Umgebung von App Service enthält die Befehle `mysql` und `mysqldump` (Client von MariaDB 10.11, Stand Dezember 2026). In unserem Test mit MySQL 8.4 liefen die Sicherung mit `php artisan exment:backup` und die Wiederherstellung mit `php artisan exment:restore` beide ohne Fehler (fast ohne Daten: Sicherung etwa 2 Minuten, Wiederherstellung etwa 4 Minuten). Siehe [Sicherung](/de/backup).  
Nutzen Sie für die Datenbank zusätzlich die automatischen Sicherungen von Azure Database for MySQL (in der Voreinstellung täglich und 7 Tage aufbewahrt, einstellbar von 1 bis 35 Tagen; eine Wiederherstellung auf einen beliebigen Zeitpunkt ist möglich). Anhänge und andere Dateien sichern Sie, indem Sie `/home/site/wwwroot/storage` gesondert speichern oder die Dateien in Azure Blob Storage ablegen.

### Aktualisierung

<figure class="dg" data-dg="azure_update" role="group" aria-label="Ablauf der Aktualisierung von Exment auf Azure">
<div class="dg-row">
<div class="dg-node c-teal h"><i class="dg-n corner">1</i><i class="dg-i i-zip"></i><div class="dg-t"><b>Sicherung erstellen</b><small>Auch .env und storage auf dem Server sichern</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue h"><i class="dg-n corner">2</i><i class="dg-i i-box"></i><div class="dg-t"><b>ZIP-Datei mit dem neuen Exment vorbereiten</b><small>.env und storage nicht in die ZIP-Datei aufnehmen</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-amber h main"><i class="dg-n corner">3</i><i class="dg-i i-upload"></i><div class="dg-t"><b>ZIP-Datei auf Azure bereitstellen</b><small>Bei „504“ nicht sofort wiederholen, sondern prüfen, ob der Vorgang beendet ist</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-violet h"><i class="dg-n corner">4</i><i class="dg-i i-terminal"></i><div class="dg-t"><b>Befehl über SSH ausführen</b><small>php artisan exment:update --force</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-green h"><i class="dg-n corner">5</i><i class="dg-i i-check"></i><div class="dg-t"><b>Prüfen</b><small>Ist die neue Version aktiv?</small><small>Öffnen sich die Seiten?</small></div></div>
</div>
<div class="dg-foot box" style="word-break:keep-all;overflow-wrap:anywhere">Sind .env und storage nicht in der ZIP-Datei, bleiben beide auf dem Server unverändert.</div>
<figcaption style="word-break:keep-all;overflow-wrap:anywhere">Erst die Sicherung erstellen, dann die ZIP-Datei bereitstellen und zuletzt den Befehl ausführen</figcaption>
</figure>

Gehen Sie beim Aktualisieren von Exment in dieser Reihenfolge vor. Einzelheiten finden Sie auch unter [Aktualisierung](/de/update).

1. Erstellen Sie auf dem Server eine [Sicherung](/de/backup). Speichern Sie auch `.env` und den Ordner `storage` des Servers auf Ihrem PC.
2. Führen Sie im Ordner auf dem PC `composer update` aus.
3. Packen Sie den Inhalt des Ordners auf dem PC als ZIP. **Nehmen Sie dabei `.env` und den Ordner `storage` nicht in die ZIP-Datei auf.** Dann bleiben `.env` und die Anhänge auf dem Server unverändert.

~~~
zip -r ../exment-update.zip . -x ".env" "storage/*"
~~~

4. Stellen Sie diese ZIP-Datei mit demselben Befehl wie in Schritt 5 (3) bereit.
5. Führen Sie per SSH die folgenden Befehle aus.

~~~
cd /home/site/wwwroot
php artisan exment:update --force
~~~

※Dateien, die es nur in der vorherigen Version gab, bleiben auf dem Server.

## Bei Problemen
Die Protokolle sehen Sie im „Log stream“, wenn Sie in der Web-App unter „Monitoring“ → „App Service logs“ das „Application logging“ auf File System stellen. Das Protokoll von Exment wird auch in `/home/site/wwwroot/storage/logs/laravel.log` geschrieben.

| Symptom | Was Sie prüfen |
| --- | --- |
| Statt Exment erscheint die Standardseite von App Service oder 404 | Ob der Startbefehl aus Schritt 3 gespeichert ist, ob es `/home/site/wwwroot/default` gibt und ob `default` LF als Zeilenende hat. Die Startprotokolle stehen im Log stream |
| „413 Request Entity Too Large“ erscheint | `client_max_body_size` in `default` sowie `upload_max_filesize` und `post_max_size` aus Schritt 4 |
| Nach dem Hinzufügen von `PHP_INI_SCAN_DIR` liefert alles 404 | Ob der Wert den ursprünglichen Ordner mit `:` getrennt enthält, wie in `/usr/local/etc/php/conf.d:/home/site/ini` |
| Die Werte von php.ini ändern sich nicht | Ob die .ini-Datei in `/home/site/ini` liegt und die Web-App neu gestartet wurde. SSH bekommt die App-Einstellungen nicht, `php -i` liest dort `/home/site/ini` also nicht. Prüfen Sie mit `PHP_INI_SCAN_DIR=/usr/local/etc/php/conf.d:/home/site/ini php -i` |
| „Connections using insecure transport are prohibited“ erscheint | Ob `MYSQL_ATTR_SSL_CA=/etc/ssl/certs/ca-certificates.crt` in `.env` oder in den App-Einstellungen steht |
| Bei der Wahl des Tarifs erscheint ein Fehler mit „additional quota“ (Kontingent reicht nicht) | Die nutzbare Anzahl (Kontingent) des Abonnements ist 0. Beantragen Sie im Portal unter „Quotas“ eine Erhöhung für App Service oder wählen Sie einen anderen Tarif oder eine andere Region |
| Der Befehl zur Bereitstellung endet mit „502“ oder „504“ | Schritt 5 (3). Starten Sie ihn nicht sofort noch einmal, sondern prüfen Sie das Ergebnis in den Protokollen der Bereitstellung |
| Keine Verbindung zur Datenbank (Zeitüberschreitung) | Die Netzwerkeinstellungen von MySQL (Zugriff aus Azure-Diensten erlaubt oder VNet integration). Bis eine Änderung der Firewall wirkt, kann es etwa 5 Minuten dauern |
| Die URLs der Seiten beginnen mit http, das Design sieht fehlerhaft aus, oder Sie landen nach dem Login wieder auf der Loginseite | Ob `APP_URL` mit https beginnt, sowie `ADMIN_HTTPS`, `ADMIN_USE_APP_URL`, `ADMIN_TRUST_PROXY_IPS` ([Reverse Proxy](/de/additional_reverse_proxy)) |
| Ein Fehler wie „No application encryption key has been specified.“ | Ob `APP_KEY` in `.env` oder in den App-Einstellungen steht |
| Benachrichtigungen oder automatische Sicherungen laufen nicht | Ob „Always on“ eingeschaltet ist, ob `WEBSITE_SKIP_RUNNING_KUDUAGENT=false` gesetzt ist, die Protokolle des WebJobs und das Protokoll mit `EXMENT_DEBUG_MODE_SCHEDULE=true` und `LOG_LEVEL=debug` (Schritt 7) |
| Die Sicherung schlägt fehl | Das Protokoll in `storage/app/backup-runs`. Für die Datenbank können Sie auch die automatischen Sicherungen von Azure Database for MySQL nutzen („Sicherung“ oben) |
| Per SSH geänderte Dateien sind nach dem Neustart wieder wie vorher | Dateien außerhalb von `/home` bleiben nicht erhalten. Legen Sie Einstellungen unter `/home` ab und kopieren Sie, was bei jedem Start gebraucht wird, mit dem Startbefehl |
| Im Protokoll steht 404 für `GET /robots933456.txt` | Damit prüft App Service, ob die App läuft. Das ist kein Problem |
