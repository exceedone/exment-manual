# Installationsschritte (manuelle Installation)
Hier steht, wie Sie Exment mit Befehlen Schritt für Schritt manuell installieren.  
※Wenn Sie unsicher sind, empfehlen wir die [einfache Installation](/de/quickstart_easy) aus der ZIP-Datei. Sie kommt ohne composer aus.  
※Diese Seite beschreibt die Installation ab Exment v7.0.0. Bei Exment v6.x oder älter (Laravel10.X, die Bibliothek für die Verwaltungsoberfläche ist laravel-admin) sind unter anderem die Laravel-Version und die zu installierenden Pakete anders. Die Unterschiede zwischen v6.x und v7.0.0 finden Sie in den [Update-Schritten v7.0.0](/update/v7_0_0) (Englisch).  

## Ablauf der Installation
1. **Den Server bereitstellen** (Webserver und Datenbank)
2. **Das Laravel-Projekt erstellen**
3. **Die `.env` ändern** (Datenbank, Sprache, Zeitzone usw.)
4. **Exment installieren**
5. **Die Befehle ausführen**
6. **Die Ersteinrichtung vornehmen**

<span class="red bold">Die Änderung der `.env` in Schritt 3 muss unbedingt vor Schritt 4 erfolgen.</span>

<figure class="dg" data-dg="manual_order" role="group" aria-label="Reihenfolge der manuellen Installation">
<div class="dg-row">
<div class="dg-node c-blue h"><i class="dg-n corner">1</i><i class="dg-i i-server"></i><div class="dg-t"><b>Server bereitstellen</b><small>Webserver und Datenbank</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue h"><i class="dg-n corner">2</i><i class="dg-i i-terminal"></i><div class="dg-t"><b>Laravel-Projekt erstellen</b><small>Mit dem Befehl composer</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-amber h main"><i class="dg-n corner">3</i><i class="dg-i i-pencil"></i><div class="dg-t"><b>.env ändern</b><small>Datenbank, Sprache, Zeitzone</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-violet h"><i class="dg-n corner">4</i><i class="dg-i i-download"></i><div class="dg-t"><b>Exment installieren</b><small>composer require</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-violet h"><i class="dg-n corner">5</i><i class="dg-i i-terminal"></i><div class="dg-t"><b>Befehle ausführen</b><small>php artisan exment:install und weitere</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-green h"><i class="dg-n corner">6</i><i class="dg-i i-check"></i><div class="dg-t"><b>Ersteinrichtung vornehmen</b><small>Im Browser</small></div></div>
</div>
<div class="dg-row">
<div class="dg-node c-green h"><i class="dg-i i-check"></i><div class="dg-t"><b>Schritt 4 nach Schritt 3</b><span class="dg-chips"><span>Richtig</span></span><small>Erst die Datenbank in der .env auf die verwendete umstellen, dann Exment installieren</small></div></div>
<div class="dg-node c-red h"><i class="dg-i i-warn"></i><div class="dg-t"><b>Schritt 4 vor Schritt 3</b><span class="dg-chips"><span>Vermeiden</span></span><small>Die Datenbank steht noch auf dem Anfangswert sqlite, daher erscheint ein Fehler</small></div></div>
</div>
<figcaption>Die Schritte 3 und 4 werden leicht verwechselt. Ändern Sie die .env immer vor der Installation von Exment</figcaption>
</figure>

## Hinweise
- Wenn bei der Installation ein Fehler auftritt, lesen Sie bitte unter [Fehlerbehebung](/de/troubleshooting) nach.
- ※Es tut uns sehr leid, aber derzeit nehmen wir keine einzelnen Anfragen zu den Installationsschritten oder zum Aufbau des Servers an. Wenn Sie eine individuelle Betreuung wünschen, nutzen Sie bitte den kostenpflichtigen Support.  

## Server aufbauen
Wenn Sie noch keinen Server haben, stellen Sie einen Webserver und einen Datenbankserver bereit.  
Wie das geht, lesen Sie bitte [hier](/de/server).


## Exment-Anwendung einrichten
Wenn der Server bereit ist, richten Sie die Anwendung Exment ein.

### Laravel installieren (Projekt erstellen)
- Führen Sie in der Befehlszeile die folgenden Befehle aus.  
※Den Ordner des erstellten Projekts nennen wir in diesem Handbuch „Stammverzeichnis“.  
※Exment unterstützt derzeit nur Laravel in der Version 12.X. Bitte installieren Sie nicht mit einer anderen Version.  

~~~
composer create-project "laravel/laravel=12.*" (Projektname)
cd (Projektname)
composer config audit.ignore PKSA-2q83-1815-s24b
~~~

- `composer config audit.ignore PKSA-2q83-1815-s24b` ist ab Composer 2.9 nötig. Die Sicherheitsprüfung der Abhängigkeiten in Composer 2.9 oder neuer sperrt wegen des Hinweises `PKSA-2q83-1815-s24b` die alte PDF-Bibliothek, die Exment nutzt (tecnickcom/tcpdf 6), und das spätere `composer require exceedone/exment` bricht mit einem Fehler ab. Der Hinweis betrifft das Laden von Dateien aus dem Internet in ein PDF; diese Funktion nutzt Exment nicht. Der Befehl nimmt nur diesen einen Hinweis von der Prüfung aus. Sobald Exment auf die neue PDF-Bibliothek umsteigt, wird er nicht mehr gebraucht.


### .env ändern

Öffnen Sie ".env" und ergänzen oder ändern Sie den Inhalt wie unten.

- <span class="red bold">Ändern Sie die .env vor dem nächsten Schritt „Exment installieren“.</span> In der Anfangseinstellung von Laravel12 ist die Datenbank „sqlite“. Wenn Sie Exment vor der Änderung installieren, wird ein Fehler angezeigt.
- <span class="red bold">Prüfen Sie besonders die folgenden Werte.</span>

| Eintrag | Beschreibung |
|---|---|
| DB_CONNECTION | Der Wert hängt davon ab, ob Ihre Datenbank MySQL, MariaDB oder SQL Server ist |
| Präfix der Tabellennamen (DB_PREFIX) | Kann nicht verwendet werden. Lassen Sie es leer, auch `prefix` in `config/database.php` |
| APP_TIMEZONE, APP_LOCALE | Sprache und Zeitzone. Tragen Sie die Werte vor der Installation ein |
| APP_ENV, APP_DEBUG | Für eine Website im echten Betrieb (Produktion) setzen Sie `APP_ENV=production` und `APP_DEBUG=false`. Mit `APP_DEBUG=true` werden bei einem Fehler die Einzelheiten auf dem Bildschirm angezeigt |
| SESSION_DRIVER, CACHE_STORE, QUEUE_CONNECTION | Einstellungen für Sitzung, Cache und Warteschlange. Ändern Sie sie auf die Werte unten (den Grund lesen Sie gleich darunter) |

- In Laravel12 ist der Anfangswert für Sitzung, Cache und Warteschlange „database“. Wenn das so bleibt, erscheint ein Fehler, sobald Sie vor der Installation den Bildschirm öffnen. Außerdem bleiben Benachrichtigungen wie der E-Mail-Versand in der Warteschlange liegen und werden nicht ausgeführt.
- Ändern Sie die Werte wie unten, damit das Verhalten gleich ist wie bei v6.x oder älter (Laravel10). Wenn Sie die Warteschlange verwenden, lesen Sie bitte unter [Verzögerte Ausführung der Benachrichtigungen](/de/additional_queue) nach.
- Das folgende Beispiel gilt für MySQL. Passen Sie `APP_URL` und die Werte, die mit `DB_` beginnen, an Ihre Umgebung an. Wenn `.env` schon eine Zeile mit demselben Namen enthält, ändern Sie diese Zeile (beginnt sie mit `#`, entfernen Sie das `#`).

~~~
# Ab hier: erforderliche Einträge --------------------
#Grundeinstellungen
APP_URL=http://XXXX.com #URL, unter der die Website aufgerufen wird. "admin" ist nicht nötig

# Einstellungen für die Produktion. Einzelheiten zu Fehlern werden nicht auf dem Bildschirm angezeigt
APP_ENV=production
APP_DEBUG=false

# Einstellungswerte der Datenbank ändern
# Schreiben Sie nur eine Zeile DB_CONNECTION.
# mysql für MySQL, mariadb für MariaDB, sqlsrv für SQL Server
DB_CONNECTION=mysql

DB_HOST=127.0.0.1 #Hostname der Datenbank
DB_PORT=3306 #Portnummer der Datenbank (Standardwert bei SQL Server: 1433)
DB_DATABASE=homestead #Name der Datenbank für Exment
DB_USERNAME=homestead #Benutzername der Datenbank für Exment
DB_PASSWORD=secret #Passwort der Datenbank für Exment

# Einstellung von Sprache und Zeitzone (das Beispiel ist Japanisch und japanische Zeit). Per Kopieren und Einfügen einstellen
APP_TIMEZONE=Asia/Tokyo
APP_LOCALE=ja

# Einstellungen für Sitzung, Cache und Warteschlange. Vom Anfangswert von Laravel12 (database) ändern
SESSION_DRIVER=file
CACHE_STORE=file
QUEUE_CONNECTION=sync


# Ab hier: optionale Einträge --------------------

# Bei https-Verbindung das "# " am Anfang der nächsten Zeile entfernen
# ADMIN_HTTPS=true

# Rechenaufwand (Anzahl der Runden) für das Hashen der Passwörter (bcrypt). Optional, der Standardwert ist 12.
# OWASP empfiehlt 10 oder mehr. Nur einstellen, wenn Sie den Standardwert ändern möchten.
# Passwörter, die mit einem anderen Aufwand gehasht wurden, werden bei der nächsten Anmeldung des Benutzers automatisch neu gehasht.
# https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html
BCRYPT_ROUNDS=12
~~~


### Exment installieren
- Führen Sie im Stammverzeichnis die folgenden Befehle aus.  
※Die Bibliothek für die Verwaltungsoberfläche „exceedone/exment-admin-core“ wird automatisch als abhängige Bibliothek von Exment installiert. Sie müssen sie nicht eigens installieren.

~~~
composer config --no-plugins allow-plugins.kylekatarnls/update-helper true
composer require exceedone/exment=^7.0 -W

# Wenn Sie die Version von Exment angeben möchten, führen Sie stattdessen Folgendes aus. Beispiel: v7.0.0
composer require exceedone/exment=7.0.0 -W
~~~


### Befehle ausführen
- Führen Sie die folgenden Befehle aus.

~~~
php artisan vendor:publish --provider="Exceedone\Exment\ExmentServiceProvider"
php artisan passport:keys
php artisan exment:install
~~~

## Einrichtung abgeschlossen
Wenn die Installation fertig ist, nehmen Sie anschließend die [Ersteinrichtung](/de/first_setting) vor.  


## Weitere zusätzliche Einstellungen
Mit den Arbeiten bis hierher können Sie Exment verwenden. Für einige Funktionen können aber zusätzliche Einstellungen nötig sein.  
Bitte sehen Sie unter dem folgenden Link nach.  
- [Zusätzliche Einstellungen](/de/quickstart_more)



[←Zurück zur Übersicht der Installation](/de/quickstart)
