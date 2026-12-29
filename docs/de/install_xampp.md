# Einrichtung mit XAMPP (Windows)
So bauen Sie mit XAMPP auf einem Windows-PC eine Umgebung auf, in der Exment läuft.  
XAMPP ist eine Software, mit der Sie PHP, Apache und MySQL zusammen installieren. Wir empfehlen sie, wenn Sie eine Entwicklungsumgebung von Grund auf aufbauen.

## Hinweise
- **Nutzen Sie die Installation mit XAMPP nur für Entwicklung und Tests. Wir empfehlen, sie nicht als Produktivumgebung zu verwenden.** 

## Installation
Gehen Sie in der folgenden Reihenfolge vor.

1. XAMPP installieren und Apache und MySQL starten
2. Den Befehl mysql nutzbar machen (Umgebungsvariable)
3. Eine Datenbank anlegen
4. Eine URL für Exment anlegen (Subdomain einrichten)
5. Exment installieren

<figure class="dg" data-dg="xw_flow" role="group" aria-label="Reihenfolge der Einrichtung mit XAMPP">
<div class="dg-row">
<div class="dg-node c-blue h"><i class="dg-n corner">1</i><i class="dg-i i-download"></i><div class="dg-t"><b>XAMPP installieren</b><small>Apache und MySQL starten</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue h"><i class="dg-n corner">2</i><i class="dg-i i-terminal"></i><div class="dg-t"><b>Befehl mysql einrichten</b><small>In der Umgebungs&shy;variable Path ergänzen</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue h"><i class="dg-n corner">3</i><i class="dg-i i-data"></i><div class="dg-t"><b>Datenbank anlegen</b><small>In phpMyAdmin</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-amber h main"><i class="dg-n corner">4</i><i class="dg-i i-link"></i><div class="dg-t"><b>URL für Exment einrichten</b><small>Subdomain einrichten</small><small>Öffnen mit http://exment.localapp</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-violet h"><i class="dg-n corner">5</i><i class="dg-i i-box"></i><div class="dg-t"><b>Exment installieren</b><small>Datenbanktyp: MariaDB</small></div></div>
</div>
<figcaption>XAMPP dient zum Ausprobieren auf einem Windows-PC. Verwenden Sie es nicht im Produktivbetrieb</figcaption>
</figure>

### XAMPP installieren
1. Laden Sie XAMPP von der folgenden Website herunter.  
[XAMPP herunterladen](https://www.apachefriends.org/jp/download.html)

2. Wählen Sie eine Version mit „PHP8.3“ oder „PHP8.4“ und laden Sie sie herunter. **Wählen Sie nicht „PHP8.5“ oder höher: Exment 7.3 lässt sich darauf nicht installieren** (es läuft mit PHP 8.2 bis 8.4).  
![XAMPP-Installationsbildschirm](../img/xampp/xampp_win.png)

3. Setzen Sie die Installation von XAMPP fort.  
![XAMPP-Installationsbildschirm](../img/xampp/xampp1.png)

4. Unterwegs erscheint der Bildschirm zur Auswahl der XAMPP-Komponenten. Wählen Sie Apache und MySQL.  
Setzen Sie auch bei „phpMyAdmin“ ein Häkchen.  
※Alle anderen Häkchen können Sie nach Wunsch setzen.  
Klicken Sie danach auf „Next“.  
![XAMPP-Installationsbildschirm](../img/xampp/xampp2.png)

5. Folgen Sie danach dem Bildschirm und schließen Sie die Installation ab.

6. Starten Sie nach der Installation das XAMPP Control Panel.  
![XAMPP-Installationsbildschirm](../img/xampp/xampp3.png)

7. Klicken Sie ganz oben in den Zeilen „Apache“ und „MySQL“ auf „Start“.  
![XAMPP-Installationsbildschirm](../img/xampp/xampp4.png)

8. Wenn die Einstellung der Firewall erscheint, klicken Sie auf „Zulassen“.  
![XAMPP-Installationsbildschirm](../img/xampp/xampp5.png)

9. Jetzt läuft Apache.  
![XAMPP-Installationsbildschirm](../img/xampp/xampp6.png)

#### 【Hinweis】
- Nach einem Neustart des Betriebssystems müssen Sie das XAMPP Control Panel noch einmal starten und Apache erneut starten.


### Umgebungsvariable hinzufügen
Um mysql in der Eingabeaufforderung auszuführen, müssen Sie den Pfad in die „Umgebungsvariablen“ aufnehmen.

1. Klicken Sie im Explorer mit der rechten Maustaste auf „Dieser PC“ und dann auf „Eigenschaften“.  
![MySQL-Umgebungsvariable](../img/xampp/mysql_command1.png)

2. Klicken Sie auf „Erweiterte Systemeinstellungen“.  
![MySQL-Umgebungsvariable](../img/xampp/mysql_command2.png)

3. Klicken Sie auf „Umgebungsvariablen“.  
![MySQL-Umgebungsvariable](../img/xampp/mysql_command3.png)

4. Klicken Sie unter „Benutzervariablen“ auf „Path“ und dann auf „Bearbeiten“.  
![MySQL-Umgebungsvariable](../img/xampp/mysql_command4.png)

5. Klicken Sie auf „Neu“ und fügen Sie die folgende Zeile hinzu.

~~~
C:\xampp\mysql\bin  
~~~

![MySQL-Umgebungsvariable](../img/xampp/mysql_command5.png)

6. Schließen Sie nach der Eingabe alle offenen Dialoge mit „OK“.

##### Wenn Sie das MySQL von XAMPP ausführen
- Wenn Sie das MySQL in XAMPP ausführen, tragen Sie beim Schritt [Exment installieren](/de/install_xampp?id=Exment-installieren) den Pfad zum Ordner mit der ausführbaren Datei in die .env im Stammverzeichnis von Exment ein.

~~~
#Beispiel  
EXMENT_MYSQL_BIN_DIR="C:/xampp/mysql/bin"
~~~

#### Datenbank anlegen
1. Starten Sie das XAMPP Control Panel und klicken Sie in der Zeile „MySQL“ auf „Admin“.  
![MySQL-Umgebungsvariable](../img/xampp/phpmyadmin0.png)

2. Klicken Sie im linken Menü auf „Neu“.  
![MySQL-Umgebungsvariable](../img/xampp/phpmyadmin1.png)

3. Geben Sie in der Zeile „Datenbank erstellen“ einen beliebigen Datenbanknamen aus Buchstaben und Ziffern ein und klicken Sie auf „Anlegen“.  
![MySQL-Umgebungsvariable](../img/xampp/phpmyadmin2.png)

Damit ist die Datenbank angelegt.


### Subdomain einrichten
Mit den üblichen Einstellungen können Sie Exment nutzen, wenn Sie die Projektdateien von Exment in den Ordner "C:\xampp\htdocs" legen.  
So gibt es aber ein großes Problem: Wenn Sie zum Beispiel die URL [http://localhost/exment/.env](http://localhost/exment/.env) öffnen, wird die Einstellungsdatei mit den Angaben zur Datenbank auf dem Bildschirm angezeigt.  
Wir empfehlen deshalb dringend eine Einstellung, die dieses Problem verhindert. Richten Sie sie mit den folgenden Schritten ein.

<figure class="dg" data-dg="xw_folder" role="group" aria-label="Ablageort des Exment-Ordners">
<div class="dg-row">
<div class="dg-group c-green"><div class="dg-title"><i class="dg-i i-check"></i>Richtig</div>
<div class="dg-node c-green main"><i class="dg-i i-folder"></i><div class="dg-t"><b>C:\xampp\local\<wbr>exment</b><small>Nur der Ordner public darin ist erreichbar</small></div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-node c-green"><i class="dg-i i-lock"></i><div class="dg-t"><b>Die Einstellungsdatei ist im Browser nicht sichtbar</b><small>Öffnen mit http://exment.localapp</small></div></div>
</div>
<div class="dg-group c-red"><div class="dg-title"><i class="dg-i i-warn"></i>Vermeiden</div>
<div class="dg-node c-red"><i class="dg-i i-folder"></i><div class="dg-t"><b>C:\xampp\htdocs\<wbr>exment</b><small>Der ganze Inhalt des Ordners ist erreichbar</small></div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-node c-red"><i class="dg-i i-warn"></i><div class="dg-t"><b>Die Einstellungsdatei ist im Browser sichtbar</b><small>Sie enthält die Angaben zur Datenbank (.env)</small></div></div>
</div>
</div>
<figcaption>Legen Sie Exment außerhalb von htdocs ab und geben Sie nur den Ordner public frei</figcaption>
</figure>

1. Legen Sie im Ordner „C:\xampp“ den Ordner „local“ an.  
![Subdomain einrichten](../img/xampp/subdomain1.png)

2. Öffnen Sie "C:\xampp\apache\conf\extra\httpd-vhosts.conf".

3. Fügen Sie am Ende der Datei die folgenden Zeilen hinzu. **※Am Ende von DocumentRoot muss „/public“ stehen**  

~~~
<VirtualHost *:80>
    DocumentRoot "C:/xampp/htdocs"
    ServerName localhost
</VirtualHost>

<VirtualHost *:80>
  DocumentRoot "C:/xampp/local/exment/public"
  ServerName exment.localapp
</VirtualHost>

<Directory "C:\xampp\local\exment\public">
  Allow from all
  AllowOverride All
  Require all granted
</Directory>
~~~

4. Öffnen Sie "C:\WINDOWS\system32\drivers\etc\hosts" und bearbeiten Sie die Datei wie folgt.  
※Diese Datei lässt sich nicht direkt bearbeiten. Kopieren Sie sie zum Beispiel auf den Desktop, bearbeiten Sie sie dort und überschreiben Sie danach die Datei am ursprünglichen Ort.  

~~~
127.0.0.1       localhost
127.0.0.1       exment.localapp
~~~

5. Starten Sie Apache im XAMPP Control Panel neu. Klicken Sie in der Zeile „Apache“ auf die Schaltfläche „Stop“ und danach wieder auf „Start“.  
![XAMPP-Installationsbildschirm](../img/xampp/xampp7.png)

6. Jetzt können Sie Exment unter der folgenden URL öffnen.  
`http://exment.localapp`

### Exment installieren
Installieren Sie Exment nach der [Installationsanleitung](/de/quickstart) von Exment.  
Exment wird normalerweise im Ordner "C:\xampp\local" installiert.  
Hier gehen wir davon aus, dass es im Ordner "C:\xampp\local\exment" installiert wurde.  

- Während der Installation gibt es einen Bildschirm für die Einstellungen der Datenbank. Geben Sie dort Folgendes ein.
    - Datenbanktyp: MariaDB
    - Hostname: 127.0.0.1
    - Port: 3306
    - Datenbank: (der Name der oben angelegten Datenbank)
    - Benutzername: root
    - Passwort: (leer)

### Den Konfigurations-Cache erstellen (empfohlen)
Unter XAMPP für Windows kann ohne Konfigurations-Cache gelegentlich ein Fehler (500) erscheinen, wenn viele Anfragen gleichzeitig kommen: Läuft PHP in Threads (Apache unter Windows), kann das Lesen der Einstellungen selten durcheinandergeraten. Mit dem Cache passiert das nicht. Wir empfehlen, den Cache nach der Installation und nach jeder Aktualisierung von Exment zu erstellen.

1. Klicken Sie im XAMPP Control Panel auf „Shell“, um die Eingabeaufforderung zu öffnen.
2. Führen Sie die folgenden Befehle aus.

~~~
cd C:\xampp\local\exment
php artisan config:cache
~~~

- Nach einer Änderung der `.env` führen Sie `php artisan config:cache` erneut aus. Bis dahin wirkt die Änderung nicht.
- Um ihn wieder zu löschen, führen Sie im selben Ordner `php artisan config:clear` aus.
- Verwendet ein eigenes Plugin `env()` direkt, funktioniert es nach dem Erstellen des Caches möglicherweise nicht mehr. Machen Sie es dann mit `php artisan config:clear` rückgängig (in einem Plugin [verwenden Sie `config()`](/de/plugin_quickstart?id=plugin-env)).
- <span class="red bold">Die Cache-Datei (`bootstrap/cache/config.php`) enthält die Werte der `.env` (Passwörter und Schlüssel). Legen Sie sie nicht an einem öffentlichen Ort ab und geben Sie sie nicht weiter.</span>

## Vorgehen beim Wechsel der PHP-Version
Wenn Sie die PHP-Version ändern, gehen Sie nach den folgenden Schritten vor.

- Während der Arbeit am Versionswechsel ist Exment nicht erreichbar.
- Das Beispiel unten zeigt die Aktualisierung von PHP 8.2 auf PHP 8.3. Bei diesem Verfahren wird nicht das ganze XAMPP aktualisiert, sondern nur PHP ersetzt.
- Je nach Umgebung, Zeitpunkt der Einführung, Version und Art der Installation können die Schritte anders sein.

1. Halten Sie zur Vorbereitung Apache und MySQL an und beenden Sie das XAMPP Control Panel.

2. Sichern Sie den PHP-Ordner (Standard: C:\xampp\php) und den Apache-Ordner (Standard: C:\xampp\apache) des jetzt verwendeten XAMPP. Sie können die Ordner umbenennen, an einen anderen Ort kopieren oder eine andere Methode Ihrer Wahl verwenden.

3. Laden Sie das neue XAMPP im ZIP-Format herunter.  

   1. Öffnen Sie [XAMPP herunterladen](https://www.apachefriends.org/jp/download.html).
   2. Laden Sie die Datei herunter, die zu Ihrem Betriebssystem und zur gewünschten PHP-Version passt.  
      > Wählen Sie dabei nicht installer.exe, sondern die zip-Datei. (Wenn Sie sie entpacken können, geht auch die 7z-Datei.)
      ![XAMPP-Downloadbildschirm](../img/xampp/xampp8.png)

   3. Entpacken Sie die ZIP-Datei und kopieren Sie den PHP-Ordner und den Apache-Ordner, die direkt im entpackten Ordner liegen, in den XAMPP-Ordner.  

4. Ändern Sie bei Bedarf die Datei php.ini.  
※Wenn Sie die ursprüngliche ini-Datei geändert hatten, braucht auch die neue ini-Datei dieselben Änderungen. Vergleichen Sie die gesicherte php.ini mit der neuen php.ini und ergänzen Sie die Einstellungswerte usw.  

5. Starten Sie das XAMPP Control Panel.

6. Drücken Sie die Schaltfläche config von Apache und wählen Sie im Pulldown-Menü „Apache(httpd-xampp.conf)“.  
   ※Die Schritte 6 und 7 sind nur nötig, wenn Sie von PHP 7 auf PHP 8 wechseln. Bei einem Wechsel innerhalb von PHP 8, zum Beispiel von PHP 8.2 auf PHP 8.3, gehen Sie weiter zu Schritt 8.  
   ![XAMPP-Auswahlbildschirm](../img/xampp/xampp9.png)

7. Bearbeiten Sie httpd-xampp.conf. 
   1. Ersetzen Sie zuerst jedes "php7_module" durch "php_module".
   2. Ersetzen Sie jedes verbliebene "php7" durch "php8".
   ![Bearbeitung von httpd-xampp.conf](../img/xampp/xampp10.png)

8. Drücken Sie die Schaltfläche Shell, um das Befehlsfenster zu öffnen, und prüfen Sie, ob die PHP-Version neu ist.

~~~
php -v
~~~

9. Klicken Sie in den Zeilen „Apache“ und „MySQL“ auf „Start“.  

   > Beim „Start“ von „Apache“ kann ein Fehler auftreten.  
   Öffnen Sie dann rechts in derselben Zeile „Logs“ → „Apache(error.log)“.  
   Wenn in der neuesten Zeile des Logs „PHP Warning: 'vcruntime140.dll'...“ steht, müssen Sie das „Visual C++ Redistributable“ installieren.  
   Öffnen Sie die [Downloadseite von Microsoft](https://visualstudio.microsoft.com/downloads/), scrollen Sie ganz nach unten und öffnen Sie „Other Tools, Frameworks, and Redistributables“.	  
   Klicken Sie auf die Download-Schaltfläche von „Microsoft Visual C++ Redistributable for Visual Studio 2022“, um das Installationsprogramm zu erhalten, und führen Sie es aus.  
