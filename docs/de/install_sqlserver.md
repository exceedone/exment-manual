# Installation mit SQL Server
So verwenden Sie SQL Server als Datenbank von Exment.

- <span class="red bold">※Die Funktionen Sicherung und Wiederherstellung werden derzeit nicht unterstützt.</span>
- Die Schritte können je nach Betriebssystem, Version, Zeitpunkt der Installation usw. anders sein.

## Ablauf
1. **SQL Server vorbereiten** (Installation, Datenbank und Benutzer anlegen) … „SQL Server einrichten“
2. **Prüfen, ob die Verbindung klappt** … „Verbindung prüfen“
3. **Von Exment aus verbinden** (den PHP-Treiber installieren und Exment installieren) … „Exment einrichten“

<figure class="dg" data-dg="sql_flow" role="group" aria-label="Reihenfolge bis zur Nutzung von SQL Server">
<div class="dg-row">
<div class="dg-node c-blue h"><i class="dg-n corner">1</i><i class="dg-i i-download"></i><div class="dg-t"><b>SQL Server installieren</b><small>Auch das Werkzeug zur Bedienung (SSMS) installieren</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue h"><i class="dg-n corner">2</i><i class="dg-i i-gear"></i><div class="dg-t"><b>TCP/IP aktivieren</b><small>Unter Windows</small><small>Dienst neu starten</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue h"><i class="dg-n corner">3</i><i class="dg-i i-data"></i><div class="dg-t"><b>Datenbank und Benutzer anlegen</b><small>Auch die SQL Server-Authenti&shy;fizierung zulassen</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-green h main"><i class="dg-n corner">4</i><i class="dg-i i-check"></i><div class="dg-t"><b>Verbindung prüfen</b><small>Mit dem angelegten Benutzer in SSMS anmelden</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-amber h"><i class="dg-n corner">5</i><i class="dg-i i-puzzle"></i><div class="dg-t"><b>PHP-Treiber einrichten</b><small>Auch den ODBC Driver installieren</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-violet h"><i class="dg-n corner">6</i><i class="dg-i i-box"></i><div class="dg-t"><b>Exment installieren</b><small>Datenbanktyp: SQL Server</small></div></div>
</div>
<figcaption>Prüfen Sie in Schritt 4, ob die Verbindung klappt, und richten Sie erst danach Exment ein</figcaption>
</figure>

## SQL Server einrichten

### SQL Server installieren
1. Laden Sie SQL Server von der folgenden Website herunter.  
※Wählen Sie die Edition passend zum Zweck, zur Größe des Unternehmens usw.  
[SQL Server herunterladen](https://www.microsoft.com/en-us/sql-server/sql-server-downloads)  

2. Führen Sie die heruntergeladene Datei aus und setzen Sie die Installation fort.  
![SQL Server-Installation](../img/database/sqlserver1.png)  

3. Die Installation ist abgeschlossen.

### SQL Server Management Studio (GUI-Werkzeug) installieren
SQL Server Management Studio ist ein Werkzeug, mit dem Sie SQL Server über eine Oberfläche bedienen.

- Öffnen Sie die folgende Website.  
Klicken Sie unter „Available languages“ (Verfügbare Sprachen) auf die Sprache, die Sie verwenden möchten. Laden Sie dann das Werkzeug herunter und installieren Sie es.  
https://docs.microsoft.com/en-us/sql/ssms/download-sql-server-management-studio-ssms?view=sql-server-ver15#available-languages



### Zusätzliche Einstellungen (Windows)
※Wir haben festgestellt, dass derzeit die folgenden Einstellungen nötig sind, wenn SQL Server unter Windows installiert wurde.

1. Öffnen Sie im Startmenü von Windows den „SQL Server-Konfigurations-Manager“.  
![SQL Server-Installation](../img/database/sqlserver5.png)  

2. Klicken Sie im linken Menü auf „SQL Server-Netzwerkkonfiguration“ → „Protokolle für (Name der Edition)“. Klicken Sie danach mit der rechten Maustaste auf „TCP/IP“ und dann auf „Aktivieren“.  
![SQL Server-Installation](../img/database/sqlserver6.png)  
![SQL Server-Installation](../img/database/sqlserver7.png)  
![SQL Server-Installation](../img/database/sqlserver8.png)  

3. Klicken Sie auf die Schaltfläche des Startmenüs, geben Sie „Dienste“ ein und starten Sie die angezeigte App „Dienste“.  
![SQL Server-Installation](../img/database/sqlserver11.png)  

4. Wählen Sie in der Liste der Dienste „SQL Server (Name der Edition)“ und klicken Sie auf „Dienst neu starten“.  
![SQL Server-Installation](../img/database/sqlserver12.png)  


### Datenbank anlegen, Benutzer hinzufügen
1. Starten Sie „SQL Server Management Studio“.  
![SQL Server-Installation](../img/database/sqlserver13.png)  

2. Melden Sie sich an.  
![SQL Server-Installation](../img/database/sqlserver14.png)  

#### Datenbank anlegen
1. Klicken Sie im linken Menü mit der rechten Maustaste auf den Ordner „Datenbanken“ und dann auf „Neue Datenbank“.  
![SQL Server-Installation](../img/database/sqlserver15.png)  

2. Geben Sie einen beliebigen Datenbanknamen ein und klicken Sie auf OK.  
![SQL Server-Installation](../img/database/sqlserver16.png)  

#### Benutzer hinzufügen
1. Klicken Sie im linken Menü mit der rechten Maustaste auf „Sicherheit“ → „Anmeldungen“ und wählen Sie „Neue Anmeldung“.  
![SQL Server-Installation](../img/database/sqlserver17.png)  

2. Geben Sie den Anmeldenamen und das Kennwort ein und wählen Sie „SQL Server-Authentifizierung“. Wir empfehlen, das Häkchen bei „Kennwortrichtlinie erzwingen“ zu entfernen. (Halten Sie sich an die Richtlinien Ihres Unternehmens, Ihrer Organisation usw.)  
![SQL Server-Installation](../img/database/sqlserver18.png)    

3. Wählen Sie oben links „Benutzerzuordnung“.  
Wählen Sie in der Datenbankliste unter „Benutzer, die dieser Anmeldung zugeordnet sind“ die eben angelegte Datenbank.  
Wählen Sie unter „Mitgliedschaft in Datenbankrolle“ Folgendes.
   - db_backupoperator
   - db_ddladmin
   - db_datawriter
   - db_datareader
   - public
   - dbcreator (※Wird für das manuelle Sichern und Wiederherstellen der Daten verwendet. Setzen Sie das Häkchen, wenn Sie Daten manuell sichern und wiederherstellen.)

   ![SQL Server-Installation](../img/database/sqlserver19.png)    

4. Wenn alles fertig ist, klicken Sie auf OK.

#### Anmeldung am Server einstellen
1. Klicken Sie im linken Menü mit der rechten Maustaste auf den Server oben links und wählen Sie „Eigenschaften“.  
![SQL Server-Installation](../img/database/sqlserver20.png) 

2. Wählen Sie im Menü „Sicherheit“ unter „Serverauthentifizierung“ den Eintrag „SQL Server- und Windows-Authentifizierungsmodus“ und klicken Sie auf OK.

3. Klicken Sie auf die Schaltfläche des Startmenüs, geben Sie „Dienste“ ein und starten Sie die angezeigte App „Dienste“.  
![SQL Server-Installation](../img/database/sqlserver11.png)  

4. Wählen Sie in der App „Dienste“ noch einmal „SQL Server (Name der Edition)“ und klicken Sie auf „Dienst neu starten“.  
![SQL Server-Installation](../img/database/sqlserver12.png)  

#### Port prüfen
- Klicken Sie im „SQL Server-Konfigurations-Manager“ mit der rechten Maustaste auf „TCP/IP“ und dann auf „Eigenschaften“.  
Öffnen Sie danach die Registerkarte „IP-Adressen“ und prüfen Sie ganz unten den Wert von „Dynamische TCP-Ports“. (Sie brauchen ihn später in den Datenbankeinstellungen von Exment.)  
![SQL Server-Installation](../img/database/sqlserver9.png)  
![SQL Server-Installation](../img/database/sqlserver_tcpip.png)  


## Verbindung prüfen
Prüfen Sie, ob die Verbindung zu SQL Server klappt.

1. Starten Sie „SQL Server Management Studio“.  
![SQL Server-Installation](../img/database/sqlserver13.png)  

2. Melden Sie sich mit den folgenden Angaben an.
    - Servername: der vorgegebene Servername
    - Authentifizierung: SQL Server-Authentifizierung
    - Benutzername: der Benutzername des angelegten Benutzers
    - Kennwort: das Kennwort des angelegten Benutzers

    ![SQL Server-Installation](../img/database/sqlserver22.png)  

3. Prüfen Sie, ob die Anmeldung normal klappt.  
Wenn die Einstellungen nicht richtig abgeschlossen sind, erscheint ein Fehler.


## Exment einrichten
Hier bereiten Sie die Umgebung vor und nehmen die Einstellungen vor, damit Exment sich mit SQL Server verbinden kann.

### Treiber installieren
Installieren Sie den Treiber (das Bauteil, mit dem PHP sich mit SQL Server verbindet). Die Schritte hängen vom Betriebssystem des Servers ab, auf dem Exment installiert ist.

#### Windows

<figure class="dg" data-dg="sql_driver" role="group" aria-label="So lesen Sie den Dateinamen des Treibers">
<div class="dg-row">
<div class="dg-node c-violet h main"><i class="dg-i i-file"></i><div class="dg-t"><b>php_pdo_sqlsrv_<wbr>83_ts_x64.dll</b><small>Drei Teile richten sich nach Ihrem PHP</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-blue"><i class="dg-i i-code"></i><div class="dg-t"><b>83</b><span class="dg-chips"><span>php -v</span></span><small>PHP-Version</small><small>84 bei 8.4</small></div></div>
<div class="dg-node c-blue"><i class="dg-i i-code"></i><div class="dg-t"><b>ts</b><span class="dg-chips"><span>php -i</span></span><small>Wert von Thread Safety ansehen</small><small>enabled: ts</small><small>disabled: nts</small></div></div>
<div class="dg-node c-blue"><i class="dg-i i-code"></i><div class="dg-t"><b>x64</b><span class="dg-chips"><span>php -v</span></span><small>x64, wenn in der ersten Zeile x64 steht</small><small>Sonst x86</small></div></div>
</div>
<figcaption>Verwenden Sie in den Schritten 3 und 5 unten dieselbe Datei</figcaption>
</figure>

1. Führen Sie den folgenden Befehl aus.  
Im Ergebnis steht ein Dateipfad. Notieren Sie ihn.

```
php -i | find "extension_dir"
# Beispiel für das Ergebnis
extension_dir => C:\xampp\php\ext => C:\xampp\php\ext
```


2. Laden Sie von der folgenden Website den Treiber herunter, mit dem PHP sich mit Microsoft SQL Server verbindet.  
https://docs.microsoft.com/en-us/sql/connect/php/download-drivers-php-sql-server?view=sql-server-ver15  
Wenn Sie PHP 8.3 verwenden, laden Sie „Windows_5.13.3RTW.zip“ der [Version 5.13.3](https://github.com/microsoft/msphpsql/releases/tag/v5.13.3) herunter. Ab Version 5.14 ist PHP 8.4 oder höher erforderlich.

3. Entpacken Sie die heruntergeladene ZIP-Datei und kopieren Sie die dll-Datei, die zu Ihrem PHP passt, in den in Schritt 1 notierten Ordner.  
Die dll-Datei heißt zum Beispiel `php_pdo_sqlsrv_83_ts_x64.dll`. Welche Datei Sie brauchen, steht in Schritt 5.

4. Installieren Sie den [Microsoft ODBC Driver for SQL Server](https://learn.microsoft.com/de-de/sql/connect/odbc/download-odbc-driver-for-sql-server). Der PHP-Treiber verbindet sich darüber mit SQL Server.

5. Öffnen Sie die Datei php.ini und schreiben Sie den folgenden Inhalt an das Ende der Datei.  
※Passen Sie den Dateinamen nach den Erklärungen unter dem Rahmen an.

```
extension=php_pdo_sqlsrv_83_ts_x64.dll
```

- Teil „83“: die verwendete PHP-Version. Bei PHP 8.4 ist es 84
- Teil „ts“: Führen Sie den Befehl `php -i | find "Thread Safety"` aus. Steht dort „enabled“, tragen Sie „ts“ ein, bei „disabled“ tragen Sie „nts“ ein
- Teil „x64“: Wenn die erste Zeile der Ausgabe des Befehls `php -v` „x64“ enthält, tragen Sie „x64“ ein, sonst „x86“

6. Starten Sie PHP neu. Damit sind die Einstellungen unter Windows abgeschlossen.


#### Linux

Installieren Sie nach der Anleitung [hier](https://docs.microsoft.com/en-us/sql/connect/php/installation-tutorial-linux-mac?view=sql-server-ver15) den ODBC-Treiber und den PHP-Treiber für Ihr Betriebssystem.


### Exment einrichten
- Installieren Sie Exment, indem Sie der Reihe nach ab [„zip herunterladen und entpacken“ der einfachen Installation](/de/quickstart_easy?id=zip-herunterladen-und-entpacken) vorgehen.

- Geben Sie im Bildschirm der Datenbankeinstellungen die folgenden Werte ein.
    - Datenbanktyp : SQL Server
    - Hostname : Servername
    - Port : die im TCP/IP-Bildschirm geprüfte Portnummer
    - Datenbank : der Name der angelegten Datenbank
    - Benutzername : der Name des angelegten Benutzers
    - Passwort : das Passwort des angelegten Benutzers
