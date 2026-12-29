# Einrichtung mit XAMPP (Mac)
So bauen Sie mit XAMPP auf einem Mac eine Umgebung auf, in der Exment läuft.  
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

<figure class="dg" data-dg="xm_flow" role="group" aria-label="Reihenfolge der Einrichtung mit XAMPP">
<div class="dg-row">
<div class="dg-node c-blue h"><i class="dg-n corner">1</i><i class="dg-i i-download"></i><div class="dg-t"><b>XAMPP installieren</b><small>Apache und MySQL starten</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue h"><i class="dg-n corner">2</i><i class="dg-i i-terminal"></i><div class="dg-t"><b>Befehl mysql einrichten</b><small>In ~/.zprofile ergänzen</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue h"><i class="dg-n corner">3</i><i class="dg-i i-data"></i><div class="dg-t"><b>Datenbank anlegen</b><small>In phpMyAdmin</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-amber h main"><i class="dg-n corner">4</i><i class="dg-i i-link"></i><div class="dg-t"><b>URL für Exment einrichten</b><small>Subdomain einrichten</small><small>Öffnen mit http://exment.localapp</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-violet h"><i class="dg-n corner">5</i><i class="dg-i i-box"></i><div class="dg-t"><b>Exment installieren</b><small>Datenbanktyp: MariaDB</small></div></div>
</div>
<figcaption>XAMPP dient zum Ausprobieren auf einem Mac. Verwenden Sie es nicht im Produktivbetrieb</figcaption>
</figure>

### XAMPP installieren
1. Laden Sie XAMPP von der folgenden Website herunter.  
[XAMPP herunterladen](https://www.apachefriends.org/jp/download.html)  

2. Wählen Sie unter „XAMPP für OS X“ eine Version mit „PHP8.3“ oder „PHP8.4“ und laden Sie sie herunter. **Wählen Sie nicht „PHP8.5“ oder höher: Exment 7.3 lässt sich darauf nicht installieren** (es läuft mit PHP 8.2 bis 8.4).  

![XAMPP-Installationsbildschirm](../img/xampp_mac/xampp_mac1.png)

3. Setzen Sie die Installation von XAMPP fort.  
![XAMPP-Installationsbildschirm](../img/xampp_mac/xampp_mac2.png)

4. Setzen Sie im Bildschirm zur Auswahl der XAMPP-Komponenten beide Häkchen und drücken Sie Next.  
![XAMPP-Installationsbildschirm](../img/xampp_mac/xampp_mac3.png)

5. Drücken Sie danach nach den Angaben auf dem Bildschirm Next und schließen Sie die Installation ab.

6. Nach der Installation finden Sie im LaunchPad unter XAMPP (Andere) die App manager-osx. Damit starten Sie XAMPP.  
![XAMPP-Installationsbildschirm](../img/xampp_mac/xampp_mac4.png)

7. Klicken Sie nach dem Start von XAMPP auf Manage Servers.  
![XAMPP-Installationsbildschirm](../img/xampp_mac/xampp_mac5.png)

8. Klicken Sie bei MySQL und Apache auf die Schaltfläche Start, sodass Status auf Running steht.  
![XAMPP-Installationsbildschirm](../img/xampp_mac/xampp_mac6.png)


#### 【Hinweis】
- Nach einem Neustart des Betriebssystems müssen Sie das XAMPP Control Panel noch einmal starten und Apache erneut starten.  
![XAMPP-Installationsbildschirm](../img/xampp_mac/xampp_mac8.png)

### Umgebungsvariable hinzufügen
Um mysql im Terminal auszuführen, ergänzen Sie den Path in der Einstellungsdatei des Terminals.  
Ab macOS Catalina (10.15) ist zsh die Standard-Shell, die Einstellungsdatei ist daher ~/.zprofile. Wenn Sie bash verwenden, ergänzen Sie dieselbe Zeile in ~/.bash_profile.

1. Öffnen Sie ~/.zprofile mit dem folgenden Befehl.

~~~
vi ~/.zprofile
~~~

2. Drücken Sie im geöffneten Bildschirm die Taste i, um in den Eingabemodus zu wechseln (unten links steht INSERT). Geben Sie dann den Path wie folgt ein.

~~~
export PATH="/Applications/XAMPP/xamppfiles/bin:$PATH"
~~~
![XAMPP-Installationsbildschirm](../img/xampp_mac/mysql_mac1.png)

3. Zum Speichern und Schließen drücken Sie die Taste Esc und geben dann :wq ein.  
![XAMPP-Installationsbildschirm](../img/xampp_mac/mysql_mac2.png)

4. Lesen Sie zum Schluss ~/.zprofile mit dem folgenden Befehl ein. Damit ist der Path gesetzt.

~~~
source ~/.zprofile
~~~

#### Datenbank anlegen
1. Starten Sie das XAMPP Control Panel. Öffnen Sie danach im Webbrowser die folgende URL, um phpMyadmin aufzurufen.

http://localhost/phpmyadmin/index.php  


2. Klicken Sie im linken Menü auf „Neu“.  
![MySQL-Umgebungsvariable](../img/xampp_mac/phpmyadmin1.png)

3. Geben Sie in der Zeile „Datenbank erstellen“ einen beliebigen Datenbanknamen aus Buchstaben und Ziffern ein und klicken Sie auf „Anlegen“.  
![MySQL-Umgebungsvariable](../img/xampp_mac/phpmyadmin2.png)

Damit ist die Datenbank angelegt.

### Subdomain einrichten
Mit den üblichen Einstellungen können Sie Exment nutzen, wenn Sie die Projektdateien von Exment in den Ordner "/Applications/XAMPP/htdocs" legen.  
So gibt es aber ein großes Problem: Wenn Sie zum Beispiel die URL [http://localhost/exment/.env](http://localhost/exment/.env) öffnen, wird die Einstellungsdatei mit den Angaben zur Datenbank auf dem Bildschirm angezeigt.  
Wir empfehlen deshalb dringend eine Einstellung, die dieses Problem verhindert. Richten Sie sie mit den folgenden Schritten ein.

<figure class="dg" data-dg="xm_folder" role="group" aria-label="Ablageort des Exment-Ordners">
<div class="dg-row">
<div class="dg-group c-green"><div class="dg-title"><i class="dg-i i-check"></i>Richtig</div>
<div class="dg-node c-green main"><i class="dg-i i-folder"></i><div class="dg-t"><b>/Applications/XAMPP/<wbr>local/exment</b><small>Nur der Ordner public darin ist erreichbar</small></div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-node c-green"><i class="dg-i i-lock"></i><div class="dg-t"><b>Die Einstellungsdatei ist im Browser nicht sichtbar</b><small>Öffnen mit http://exment.localapp</small></div></div>
</div>
<div class="dg-group c-red"><div class="dg-title"><i class="dg-i i-warn"></i>Vermeiden</div>
<div class="dg-node c-red"><i class="dg-i i-folder"></i><div class="dg-t"><b>/Applications/XAMPP/<wbr>htdocs/exment</b><small>Der ganze Inhalt des Ordners ist erreichbar</small></div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-node c-red"><i class="dg-i i-warn"></i><div class="dg-t"><b>Die Einstellungsdatei ist im Browser sichtbar</b><small>Sie enthält die Angaben zur Datenbank (.env)</small></div></div>
</div>
</div>
<figcaption>Legen Sie Exment außerhalb von htdocs ab und geben Sie nur den Ordner public frei</figcaption>
</figure>

1. Legen Sie im Ordner „/Applications/XAMPP“ den Ordner „local“ an.  
![XAMPP-Installationsbildschirm](../img/xampp_mac/xampp_mac9.png)

2. Öffnen Sie "/Applications/XAMPP/xamppfiles/etc/extra/httpd-xampp.conf".

3. Fügen Sie am Ende der Datei die folgenden Zeilen hinzu. **※Am Ende von DocumentRoot muss „/public“ stehen**  

~~~
<VirtualHost *:80>
    DocumentRoot "/Applications/XAMPP/xamppfiles/htdocs"
    ServerName localhost
</VirtualHost>

<VirtualHost *:80>
  DocumentRoot "/Applications/XAMPP/local/exment/public"
  ServerName exment.localapp
</VirtualHost>

<Directory "/Applications/XAMPP/local/exment/public">
  Allow from all
  AllowOverride All
  Require all granted
</Directory>  
~~~

4. Öffnen Sie "/Applications/XAMPP/xamppfiles/etc/httpd.conf" und suchen Sie mit der Textsuche nach den folgenden Zeilen.

~~~
User daemon
Group daemon
</IfModule>
~~~

Ändern Sie diese Zeilen wie folgt.

~~~
User (Anmeldename des Mac-Benutzers)
Group daemon
</IfModule>
~~~


5. Bearbeiten Sie "/etc/hosts".  
Geben Sie im Terminal den folgenden Befehl ein.  
※Sie werden nach dem Passwort gefragt. Geben Sie das Passwort des angemeldeten Benutzers ein.

~~~
sudo vi /etc/hosts
~~~

Fügen Sie der Datei hosts die folgenden Einträge hinzu.

~~~
127.0.0.1       localhost
127.0.0.1       exment.localapp
~~~

6. Starten Sie Apache im XAMPP Control Panel neu.  
![XAMPP-Installationsbildschirm](../img/xampp_mac/xampp_mac8.png)

### Exment installieren
Installieren Sie Exment nach der [Installationsanleitung](/de/quickstart) von Exment.  
Exment wird normalerweise im Ordner "/Applications/XAMPP/local" installiert.  
Hier gehen wir davon aus, dass es im Ordner "/Applications/XAMPP/local/exment" installiert wurde.  

- Während der Installation gibt es einen Bildschirm für die Einstellungen der Datenbank. Geben Sie dort Folgendes ein.
    - Datenbanktyp: MariaDB
    - Hostname: 127.0.0.1
    - Port: 3306
    - Datenbank: (der Name der oben angelegten Datenbank)
    - Benutzername: root
    - Passwort: (leer)

