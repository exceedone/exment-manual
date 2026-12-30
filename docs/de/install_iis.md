# Aufbau unter Windows Server
Hier steht, wie Sie Exment auf dem IIS (dem Webserver, der zu Windows gehört) von Windows Server installieren.  
Die Schritte beginnen mit der Installation des Webservers und bauen alles von Grund auf.

Der grobe Ablauf ist der folgende.

1. Den Webserver (IIS) installieren
2. PHP vorbereiten
3. MySQL installieren
4. IIS vorbereiten
5. Composer installieren
6. Exment herunterladen und die Ausführung vorbereiten

<figure class="dg" data-dg="iis_flow" role="group" aria-label="Reihenfolge der Installation unter Windows Server und die Prüfung">
<div class="dg-row">
<div class="dg-node c-blue h"><i class="dg-n corner">1</i><i class="dg-i i-server"></i><div class="dg-t"><b>IIS installieren</b><small>Prüfung: http://localhost öffnet sich</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue h"><i class="dg-n corner">2</i><i class="dg-i i-code"></i><div class="dg-t"><b>PHP vorbereiten</b><small>Prüfung: php -v zeigt die Version</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue h"><i class="dg-n corner">3</i><i class="dg-i i-data"></i><div class="dg-t"><b>MySQL installieren</b><small>Prüfung: Anmeldung bei MySQL gelingt</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-amber h"><i class="dg-n corner">4</i><i class="dg-i i-gear"></i><div class="dg-t"><b>IIS vorbereiten</b><small>URL Rewrite und die Handler&shy;zuordnung für PHP</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-amber h"><i class="dg-n corner">5</i><i class="dg-i i-puzzle"></i><div class="dg-t"><b>Composer installieren</b><small>Prüfung: Am Ende erscheint der Bildschirm mit Finish</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-violet h main"><i class="dg-n corner">6</i><i class="dg-i i-box"></i><div class="dg-t"><b>Exment installieren</b><small>Prüfung: Der Installations&shy;bildschirm öffnet sich</small></div></div>
</div>
<figcaption>Prüfen Sie jeden Schritt, bevor Sie weitergehen</figcaption>
</figure>

## Umgebung
Die Schritte dieser Seite wurden in der folgenden Umgebung erstellt.
- Windows Server 2019 Standard, japanische Version
- IIS 10
- PHP 8.3.X
- MySQL 8.4.X

Die Unterschiede bei der Verwendung von Windows 10 zu Testzwecken stehen jeweils an der passenden Stelle.

## Hinweise

- Je nach Umgebung und Version lassen sich die Einstellungen möglicherweise nicht genau nach dieser Anleitung vornehmen. Wir bitten um Verständnis.

- Auf dieser Seite stehen nur die Schritte, um Exment unter Windows Server zu betreiben.  
Allgemeines IT-Wissen wie die Verwaltung von Windows Server, das Anlegen einer Datenbank und Befehle wird nicht erklärt. Wir bitten um Verständnis.

- **Für diese Schritte brauchen Sie Administratorrechte. Starten Sie die Eingabeaufforderung, PowerShell und ausführbare Dateien bei Bedarf mit „Als Administrator ausführen“ (oder erhöhen Sie die Rechte über die Benutzerkontensteuerung)**.

## Installationsschritte unter Windows Server

> Wir empfehlen, vor Beginn der Arbeit im Explorer von Windows Server die Anzeige der „Dateinamenerweiterungen“ einzuschalten

### Den Webserver (IIS) installieren

<figure class="dg" data-dg="iis_step1" role="group" aria-label="Schritt 1 von 6" style="padding:12px 16px">
<div style="display:flex;gap:4px" aria-hidden="true"><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:1"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:0.2"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:0.2"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:0.2"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:0.2"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:0.2"></span></div>
<div style="margin-top:8px;font-size:14px;line-height:1.5"><b>1 / 6 IIS</b>　<span style="opacity:.75">Weiter mit: PHP</span></div>
</figure>

Wenn das Feature IIS auf dem Server nicht aktiviert ist, installieren Sie zuerst das Feature IIS.
1. Öffnen Sie im Server-Manager unter \[Verwalten\] den Assistenten \[Rollen und Features hinzufügen\]  
   ![Rollen und Features hinzufügen](../img/iis/iis_s01.png)
2. Wählen Sie bei \[Installationstyp\] „Rollenbasierte oder featurebasierte Installation“ und bei \[Serverauswahl\] den Server, auf dem IIS installiert wird (normalerweise der Server, auf dem Sie arbeiten), und gehen Sie weiter.
3. Wählen Sie bei \[Serverrollen\] „Webserver (IIS)“ und fügen Sie auch die angezeigten Features hinzu  
   ![Webserver hinzufügen](../img/iis/iis_s02.png)
4. Gehen Sie in den Bildschirmen \[Features\] und \[Rolle "Webserver" (IIS)\] ohne Änderung weiter
5. Klappen Sie bei \[Rollendienste\] den Punkt \[Anwendungsentwicklung\] auf, setzen Sie das Häkchen bei „CGI“ und gehen Sie weiter  
   ![CGI hinzufügen](../img/iis/iis_s03.png)  
   Fügen Sie andere Rollen (Authentifizierung, Komprimierung usw.) nach Bedarf hinzu (für den Betrieb von Exment selbst ist nichts weiter nötig)
6. Klicken Sie bei \[Bestätigung\] auf „Installieren“ und warten Sie, bis die Installation fertig ist
7. Starten Sie nach der Installation einen Browser (Microsoft Edge oder Ähnliches), öffnen Sie http://localhost und prüfen Sie, dass die Standardseite von IIS angezeigt wird

> Wenn Sie unter Windows 10 installieren, aktivieren Sie unter \[Systemsteuerung\] - \[Programme\] -\[Programme und Features\] - \[Windows-Features aktivieren oder deaktivieren] die „Internetinformationsdienste“ und unter \[Anwendungsentwicklungsfeatures\] „CGI“.

### PHP vorbereiten

<figure class="dg" data-dg="iis_step2" role="group" aria-label="Schritt 2 von 6" style="padding:12px 16px">
<div style="display:flex;gap:4px" aria-hidden="true"><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:1"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:1"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:0.2"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:0.2"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:0.2"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:0.2"></span></div>
<div style="margin-top:8px;font-size:14px;line-height:1.5"><b>2 / 6 PHP</b>　<span style="opacity:.75">Weiter mit: MySQL</span></div>
</figure>

Laden Sie PHP herunter und installieren Sie es
1. Öffnen Sie https://windows.php.net/downloads/releases/ (die Liste der ZIP-Dateien von PHP für Windows)
2. Laden Sie die ZIP-Datei `php-8.3.xx-nts-Win32-vs16-x64.zip` herunter (Non Thread Safe; „xx“ ist die neueste Nummer in der Liste). Wählen Sie nicht PHP 8.5 oder höher: Exment 7.3 lässt sich darauf nicht installieren  
   > Wenn Sie unter Windows 10 ein 32-Bit-Windows verwenden, laden Sie `php-8.3.xx-nts-Win32-vs16-x86.zip` herunter
3. Klicken Sie mit der rechten Maustaste auf die heruntergeladene ZIP-Datei und öffnen Sie die Eigenschaften. Setzen Sie auf der Registerkarte \[Allgemein\] unter \[Sicherheit\] das Häkchen bei „Zulassen“ und klicken Sie auf \[OK\]  
   ![Blockierung aufheben](../img/iis/iis_s04.png)
4. Entpacken Sie den Inhalt der ZIP-Datei in einen passenden Ordner (Beispiel: C:\PHP)
5. Stellen Sie die Umgebungsvariable ein, mit der PHP ausgeführt wird  
   Führen Sie unter \[Ausführen\] sysdm.cpl aus und öffnen Sie die \[Systemeigenschaften\]
6. Öffnen Sie auf der Registerkarte \[Erweitert\] die \[Umgebungsvariablen\]  
   ![Systemeigenschaften](../img/iis/iis_s05.png)
7. Suchen Sie in der Liste \[Systemvariablen\] den Eintrag mit dem Variablennamen "Path" und wählen Sie ihn aus  
   ![Umgebungsvariablen](../img/iis/iis_s06.png)
8. Klicken Sie auf \[Bearbeiten\] und dann auf \[Neu\]  
   ![Umgebungsvariable bearbeiten](../img/iis/iis_s07.png)
9.  Geben Sie den Pfad des Ordners ein, in den Sie PHP entpackt haben (Beispiel: C:\PHP), und klicken Sie dreimal auf \[OK\]  
    ![Umgebungsvariable eingeben](../img/iis/iis_s08.png)
10. Führen Sie in der Eingabeaufforderung  
    ```
    set path
    ```
    aus und prüfen Sie, dass der Pfad zum Ordner von PHP gesetzt ist
11. Erstellen Sie die Konfigurationsdatei von PHP  
    Kopieren Sie die Datei „php.ini-production“ im Ordner, in den Sie PHP entpackt haben, und erstellen Sie so die Datei php.ini
12. Bearbeiten Sie die Datei php.ini und speichern Sie sie
    1.  Ändern Sie im Abschnitt "Paths and Directories"  
        ```
        ;extension_dir = "ext"
        ```
        in
        ```
        extension_dir = "C:\PHP\ext"
        ```
        (entfernen Sie das ; am Zeilenanfang, damit die Zeile kein Kommentar mehr ist; "C:\PHP\ext" ist der Ordner, in den Sie PHP entpackt haben, mit \ext am Ende)
    2. Ändern Sie im Abschnitt "Dynamic Extension"
        ```
        ;extension=curl
        ;extension=gd
        ;extension=mbstring
        ;extension=openssl
        ;extension=pdo_mysql
        ;extension=sodium
        ;extension=zip
        ```
        in
        ```
        extension=curl
        extension=gd
        extension=mbstring
        extension=openssl
        extension=pdo_mysql
        extension=sodium
        extension=zip
        ```
        (entfernen Sie das ; am Zeilenanfang, damit die Zeile kein Kommentar mehr ist)
    3.  Ändern Sie im Abschnitt "File Uploads"  
        ```
        ;upload_tmp_dir=
        ```
        in
        ```
        upload_tmp_dir = "C:\Temp"
        ```
        (entfernen Sie das ; am Zeilenanfang, damit die Zeile kein Kommentar mehr ist)  
        ※Der angegebene Ordner ist der vorläufige Ablageort beim Hochladen von Dateien.
    4. Fügen Sie am Ende der Datei die folgende Zeile hinzu.
        ```
        extension=php_fileinfo.dll
        ```
    5. Fügen Sie danach die für Exment empfohlenen Werte hinzu („[Empfohlene Einstellungen](/de/server?id=Empfohlene-Einstellungen)“ auf der Seite der Servereinstellungen).
        ```
        memory_limit = 512M
        max_input_vars = 10000
        upload_max_filesize = 10M
        post_max_size = 10M
        max_file_uploads = 100
        max_execution_time = 180
        ```

13. Führen Sie in der Eingabeaufforderung den folgenden Befehl aus und prüfen Sie, dass PHP läuft  
    ```
    php -v
    ```
    Wenn eine Version wie „PHP 8.x.x (cli)“ angezeigt wird, lässt sich PHP ausführen

    Wenn ein Fehler erscheint, dass die Laufzeit Visual C++ 14.0 nicht gefunden wurde, laden Sie von [The latest supported Visual C++ downloads](https://learn.microsoft.com/de-de/cpp/windows/latest-supported-vc-redist) das Visual C++ Redistributable Package für Visual Studio 2015, 2017 und 2019 (vc_redist.x64.exe) herunter und installieren Sie es  
    ![vc_redist](../img/iis/VCredist_01.png)

### MySQL installieren

<figure class="dg" data-dg="iis_step3" role="group" aria-label="Schritt 3 von 6" style="padding:12px 16px">
<div style="display:flex;gap:4px" aria-hidden="true"><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:1"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:1"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:1"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:0.2"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:0.2"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:0.2"></span></div>
<div style="margin-top:8px;font-size:14px;line-height:1.5"><b>3 / 6 MySQL</b>　<span style="opacity:.75">Weiter mit: IIS vorbereiten</span></div>
</figure>

Installieren Sie das MySQL, das Exment verwendet, und nehmen Sie die Anfangskonfiguration vor  
Hier wird MySQL 8.4.X installiert

1. Öffnen Sie die Seite [MySQL Community Downloads](https://dev.mysql.com/downloads/mysql/)
2. Klicken Sie auf \[General Availability (GA) Releases\]  
   ![MySQL Community Downloads](../img/iis/iis_mysql01.png)
3. Wählen Sie bei \[Select Version\] "8.4.X", bei \[Select Operating System\] "Microsoft Windows" und bei \[Select OS Version\] "Windows (x86, 64bit)"
   ![Download auswählen](../img/iis/iis_mysql02.png)  
   > Wenn Sie unter Windows 10 ein 32-Bit-Windows verwenden, wählen Sie bei \[Select OS Version\] "Windows (x86, 32bit)"
4. Klicken Sie bei \[Other Downloads\] in der Zeile "ZIP Archive" auf die Schaltfläche \[Download\] und laden Sie die Datei mysql-8.4.xx-winx64.zip herunter
   ![Download](../img/iis/iis_mysql03.png)
5. Wenn \[Login Now or Sign Up for a free account.\] angezeigt wird, klicken Sie ganz unten auf \[No thanks, just start my download.\]. Der Download beginnt
6. Klicken Sie mit der rechten Maustaste auf die heruntergeladene ZIP-Datei und öffnen Sie die Eigenschaften. Setzen Sie auf der Registerkarte \[Allgemein\] unter \[Sicherheit\] das Häkchen bei „Zulassen“ und klicken Sie auf \[OK\]  
7. Entpacken Sie den Inhalt der ZIP-Datei in einen passenden Ordner (Beispiel: C:\MySQL)
8. Starten Sie die Eingabeaufforderung als Administrator und wechseln Sie in den Ordner mysql-8.4.xx-winx64\bin in dem Ordner, in den Sie die ZIP-Datei entpackt haben
   Beispiel: `cd C:\MySQL\mysql-8.4.xx-winx64\bin`
9.  Führen Sie den folgenden Befehl aus, um MySQL zu initialisieren
    ```
    mysqld --initialize
    ```
    Wenn nichts angezeigt wird und die Eingabeaufforderung wieder erscheint, ist die Initialisierung abgeschlossen

    Wenn ein Fehler erscheint, dass die Laufzeit Visual C++ 12.0 nicht gefunden wurde, lesen Sie [The latest supported Visual C++ downloads](https://learn.microsoft.com/de-de/cpp/windows/latest-supported-vc-redist). Laden Sie von \[Update for Visual C++ 2013 Redistributable Package\](https://support.microsoft.com/help/4032938/update-for-visual-c-2013-redistributable-package) das Microsoft Visual C++ Redistributable Package für Visual Studio 2013 (vc_redist.x64.exe) in der Sprache Ihres Windows herunter (in diesem Beispiel die japanische Version (Japanese)) und installieren Sie es  
    ![vc_redist](../img/iis/VCredist_02.png)
10. Führen Sie den folgenden Befehl aus und prüfen Sie, dass MySQL startet. Wenn "mysqld: ready for connections." angezeigt wird, ist MySQL richtig gestartet
    ```
    mysqld --console
    ```
11. Drücken Sie Ctrl + C, um MySQL vorerst anzuhalten
12. Installieren Sie MySQL als Windows-Dienst. Als Dienst installiert, wird MySQL beim Start von Windows automatisch ausgeführt
    ```
    mysqld --install
    ```
    Wenn „Service successfully installed.“ angezeigt wird, ist der Vorgang abgeschlossen
13. Führen Sie den folgenden Befehl aus, um MySQL sofort zu starten
    ```
    net start mysql
    ```
    Wenn die Meldung erscheint, dass der Dienst MySQL gestartet wurde, läuft MySQL
14. Prüfen Sie den Anfangswert des Passworts des Administrators (root) für MySQL  
    Wenn der Ordner, in den Sie MySQL entpackt haben, C:\MySQL ist, liegt in C:\MySQL\mysql-8.4.xx-winx64\data eine Datei mit der Erweiterung .err. Öffnen Sie sie mit einem Texteditor wie dem Editor  
    > In der Abbildung unten heißt die Datei ExmentServer2.err  
    ![err-Datei](../img/iis/iis_mysql10.png)
15. Nahe am Anfang der Datei steht eine Zeile mit "\[Note\] A temporary password is generated for root@localhost:". Die Zeichenfolge dahinter ist das Anfangspasswort. Notieren Sie dieses Passwort
16. Gehen Sie zurück zur Eingabeaufforderung des Administrators und führen Sie den folgenden Befehl aus, um die Anfangseinstellungen von MySQL vorzunehmen
    ```
    mysql_secure_installation
    ```
    1. Es wird "Enter password for user root:" gefragt. Geben Sie das notierte Anfangspasswort ein und drücken Sie Enter
    2. Es wird "The existing password for the user account root has expired. Please set a new password." angezeigt  
       Mit "New password:" wird nach dem neuen Passwort gefragt. Geben Sie das neue Passwort ein und drücken Sie Enter. Zur Bestätigung erscheint "Re-enter new password:. Geben Sie das neue Passwort noch einmal ein und drücken Sie Enter
       > Verwenden Sie ein starkes Passwort, das schwer zu erraten ist. Wir empfehlen, diese Anforderungen zu erfüllen: mindestens 8 Zeichen, mindestens 3 der Arten Großbuchstaben/Kleinbuchstaben/Ziffern/Sonderzeichen, keine Wörter, die so im Wörterbuch stehen
    3. Es wird gefragt, ob Sie das VALIDATE PASSWORD PLUGIN verwenden möchten  
       Wenn Sie ein starkes, schwer zu erratendes Passwort festgelegt haben, geben Sie eine andere Taste als "y" ein und drücken Sie Enter
    4. Es wird "Change the password for root ?" gefragt. Geben Sie eine andere Taste als "y" ein und drücken Sie Enter
    5. Geben Sie bei allen weiteren Fragen "y" ein und drücken Sie Enter
    6. Wenn "All done!" angezeigt wird, sind die Anfangseinstellungen fertig
17. Führen Sie den folgenden Befehl aus und melden Sie sich bei MySQL an
    ```
    mysql -u root -p
    ```
18. Mit "Enter password:" wird nach dem Passwort gefragt. Geben Sie das eben festgelegte Passwort ein und drücken Sie Enter
    ![MySQL login](../img/iis/iis_mysql12.png)
19. Wenn die Eingabeaufforderung "MySQL>" angezeigt wird, führen Sie die folgenden Befehle der Reihe nach aus
    > Hier heißt der MySQL-Benutzer, den Exment verwendet, "exment_user", und sein Passwort ist "M!p3~S$W7fLm"  
      Legen Sie den wirklichen Benutzernamen und das Passwort selbst fest (verwenden Sie ein starkes Passwort, das schwer zu erraten ist)  
      Diesen Benutzernamen und dieses Passwort verwenden Sie bei der Ersteinrichtung von Exment
    ```
    CREATE DATABASE exment_database;
    CREATE USER 'exment_user' IDENTIFIED BY 'M!p3~S$W7fLm';
    GRANT ALL ON exment_database.* TO 'exment_user';
    FLUSH PRIVILEGES;
    ```
20. Geben Sie Folgendes ein und drücken Sie Enter, um sich von MySQL abzumelden
    ```
    \q
    ```

### IIS vorbereiten

<figure class="dg" data-dg="iis_step4" role="group" aria-label="Schritt 4 von 6" style="padding:12px 16px">
<div style="display:flex;gap:4px" aria-hidden="true"><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:1"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:1"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:1"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:1"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:0.2"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:0.2"></span></div>
<div style="margin-top:8px;font-size:14px;line-height:1.5"><b>4 / 6 IIS vorbereiten</b>　<span style="opacity:.75">Weiter mit: Composer</span></div>
</figure>

Bereiten Sie IIS für die Ausführung von Exment vor
1. Richten Sie das Modul URL Rewrite ein.  
   Öffnen Sie https://www.iis.net/downloads/microsoft/url-rewrite und klicken Sie auf \[Install this extension\]
2. urlrewrite2.exe wird heruntergeladen. Führen Sie die Datei aus und installieren Sie nach den Anweisungen auf dem Bildschirm
   1. Klicken Sie auf \[Installieren\]  
      ![Installieren](../img/iis/IIS_WebPI01.png)
   2.  Klicken Sie auf \[Ich stimme zu\]  
      ![Installieren](../img/iis/IIS_WebPI02.png)
   3.  Die Installation beginnt  
      ![Installieren](../img/iis/IIS_WebPI03.png)
   4.  Klicken Sie auf \[Fertig stellen\]  
      ![Installieren](../img/iis/IIS_WebPI04.png)
   5.  Klicken Sie auf \[Beenden\]  
      ![Installieren](../img/iis/IIS_WebPI05.png)
3. Öffnen Sie im Server-Manager unter \[Tools\] den \[Internetinformationsdienste (IIS)-Manager\]  
   ![IIS-Manager](../img/iis/iis_s09.png)
4. Klappen Sie im Bereich „Verbindungen“ \[(Servername)\] - \[Sites\] auf und wählen Sie \[Default Web Site\]
5. Doppelklicken Sie in der Ansicht „Features“ auf \[Handlerzuordnungen\]
6. Klicken Sie im Bereich „Aktionen“ auf \[Modulzuordnung hinzufügen\]
7. Geben Sie bei \[Modulzuordnung hinzufügen\] Folgendes ein und klicken Sie auf \[OK\]  
   - Anforderungspfad: *.php  
   - Modul: FastCgiModule  
   - Ausführbare Datei: (Pfad des Ordners, in den PHP entpackt wurde)\php-cgi.exe (Beispiel: C:\PHP\php-cgi.exe)  
   - Name: beliebig (Beispiel: PHP)  
   ![Modulzuordnung hinzufügen](../img/iis/iis_s10.png)
8. Wenn eine Bestätigungsmeldung angezeigt wird, klicken Sie auf \[Ja\]

### Composer installieren

<figure class="dg" data-dg="iis_step5" role="group" aria-label="Schritt 5 von 6" style="padding:12px 16px">
<div style="display:flex;gap:4px" aria-hidden="true"><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:1"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:1"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:1"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:1"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:1"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:0.2"></span></div>
<div style="margin-top:8px;font-size:14px;line-height:1.5"><b>5 / 6 Composer</b>　<span style="opacity:.75">Weiter mit: Exment</span></div>
</figure>

Installieren Sie das Verwaltungswerkzeug für PHP-Bibliotheken (Composer), das Exment braucht
1. Öffnen Sie die [Downloadseite von Composer (https://getcomposer.org/download/)](https://getcomposer.org/download/) und laden Sie Composer-Setup.exe an der Stelle herunter, an der "Download and run Composer-Setup.exe - it will install the latest composer version whenever it is executed" steht  
   ![Downloadseite von Composer](../img/iis/iis_composer01.png)
2.  Führen Sie die heruntergeladene Composer-Setup.exe aus
3.  Wählen Sie "Install for all users"  
4.  Setzen Sie bei "Developer Mode" kein Häkchen und gehen Sie weiter  
   ![Composer installieren](../img/iis/iis_composer03.png)
5. Prüfen Sie, dass der bei "Setting Check" angezeigte Pfad von PHP richtig ist, und gehen Sie weiter  
   ![Composer installieren](../img/iis/iis_composer04.png)
6. Wenn "PHP Configuration Error" angezeigt wird, setzen Sie das Häkchen bei \[Create a php.ini file\] oder \[Update this php.ini\] und gehen Sie weiter  
   ![Composer installieren](../img/iis/iis_composer05.png)
7. Geben Sie bei "Proxy Settings" den Proxy an, den Sie für die Internetverbindung verwenden. Wenn Sie keinen Proxy verwenden, gehen Sie ohne Änderung weiter  
   ![Composer installieren](../img/iis/iis_composer06.png)
8. Ein Bestätigungsbildschirm wird angezeigt. Klicken Sie auf \[Install\]  
   ![Composer installieren](../img/iis/iis_composer07.png)
9. Wenn "Information" angezeigt wird, gehen Sie ohne Änderung weiter  
10. Klicken Sie auf \[Finish\], um abzuschließen  

### Exment herunterladen und die Ausführung vorbereiten

<figure class="dg" data-dg="iis_step6" role="group" aria-label="Schritt 6 von 6" style="padding:12px 16px">
<div style="display:flex;gap:4px" aria-hidden="true"><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:1"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:1"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:1"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:1"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:1"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:1"></span></div>
<div style="margin-top:8px;font-size:14px;line-height:1.5"><b>6 / 6 Exment</b>　<span style="opacity:.75">Das ist der letzte Schritt</span></div>
</figure>

<figure class="dg" data-dg="iis_place" role="group" aria-label="Ablageort des Exment-Ordners (IIS)">
<div class="dg-row">
<div class="dg-group c-green"><div class="dg-title"><i class="dg-i i-check"></i>Richtig</div>
<div class="dg-node c-green main"><i class="dg-i i-folder"></i><div class="dg-t"><b>C:\exment</b><small>Als virtuelles Verzeichnis in IIS nur den Ordner public darin angeben</small></div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-node c-green"><i class="dg-i i-lock"></i><div class="dg-t"><b>Die Einstellungsdatei ist von außen nicht sichtbar</b><small>Zuerst öffnen: http://localhost/<wbr>exment/admin</small></div></div>
</div>
<div class="dg-group c-red"><div class="dg-title"><i class="dg-i i-warn"></i>Vermeiden</div>
<div class="dg-node c-red"><i class="dg-i i-folder"></i><div class="dg-t"><b>Direkt unter inetpub\wwwroot</b><small>Der Inhalt des Ordners ist von außen sichtbar</small></div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-node c-red"><i class="dg-i i-warn"></i><div class="dg-t"><b>Die Einstellungsdatei ist von außen sichtbar</b><small>Datenbankeinstellungen, E-Mail-Passwort und weitere</small></div></div>
</div>
</div>
<figcaption>Legen Sie vorher fest, wohin Sie die ZIP-Datei entpacken</figcaption>
</figure>

<figure class="dg" data-dg="iis_perm" role="group" aria-label="Reihenfolge beim Ändern der Schreibberechtigung">
<div class="dg-row">
<div class="dg-node c-amber h"><i class="dg-n corner">1</i><i class="dg-i i-folder"></i><div class="dg-t"><b>Berechtigung für den Ordner exment setzen</b><small>IIS_IUSRS „Schreiben“ erlauben</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-violet h"><i class="dg-n corner">2</i><i class="dg-i i-window"></i><div class="dg-t"><b>Im Bildschirm installieren</b><small>Im Browser</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-amber h main"><i class="dg-n corner">3</i><i class="dg-i i-lock"></i><div class="dg-t"><b>Berechtigung vom Ordner exment entfernen</b><small>„Schreiben“ abwählen</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-green h"><i class="dg-n corner">4</i><i class="dg-i i-check"></i><div class="dg-t"><b>Berechtigung nur dort setzen, wo sie nötig ist</b><small>storage und bootstrap/cache</small><small>Temporärer Ordner für Uploads (Beispiel: C:\Temp)</small></div></div>
</div>
<figcaption>Nach der Installation schränken Sie die beschreibbaren Stellen ein. Die übrigen Stellen stehen in der Tabelle weiter unten</figcaption>
</figure>

1. Laden Sie von der Seite mit den Installationsschritten von Exment ([https://exment.net/docs/#/quickstart](https://exment.net/docs/#/quickstart)) die Exment-ZIP-Datei (exment.zip) herunter
2. Klicken Sie mit der rechten Maustaste auf die heruntergeladene ZIP-Datei und öffnen Sie die Eigenschaften. Setzen Sie auf der Registerkarte \[Allgemein\] unter \[Sicherheit\] das Häkchen bei „Zulassen“ und klicken Sie auf \[OK\]  
3. Entpacken Sie den Inhalt des Ordners exment in der ZIP-Datei in einen passenden Ordner (Beispiel: C:\exment)  
   Richtig entpackt ist es, wenn Ordner wie app, config, public, storage, vendor direkt unter C:\exment liegen  
   **Entpacken Sie die Dateien auf keinen Fall direkt unter dem Ordner „inetpub\wwwroot“. Sonst sind Konfigurationsdateien von außen sichtbar, in denen zum Beispiel die Einstellungswerte der Datenbank und das Passwort für E-Mails stehen. Das führt zu einem schweren Informationsabfluss**
4. Erstellen Sie ein virtuelles Verzeichnis  
   Öffnen Sie den Internetinformationsdienste (IIS)-Manager, klappen Sie im Bereich \[Verbindungen\] \[(Servername)\] - \[Sites\] auf, klicken Sie mit der rechten Maustaste auf \[Default Web Site\] und wählen Sie \[Virtuelles Verzeichnis hinzufügen\]  
   ![Default Web Site](../img/iis/iis_s11.png)
5. Konfigurieren Sie das virtuelle Verzeichnis wie folgt  
   Im Beispiel ist der Alias (der Pfad der URL, über die Exment erreicht wird) "exment"  
   Stellen Sie als physischen Pfad den Pfad des Ordners ein, in den Sie die ZIP-Datei von Exment entpackt haben (Beispiel: C:\exment)
   - Alias: exment  
   - Physischer Pfad: C:\Exment\public  
   ![Virtuelles Verzeichnis hinzufügen](../img/iis/iis_s12.png)
6. Fügen Sie "index.php" zu den Standarddokumenten hinzu  
   Wählen Sie \[Default Web Site\] und öffnen Sie \[Standarddokument\] mit einem Doppelklick  
   ![Standarddokument](../img/iis/iis_s13.png)
7. Klicken Sie im Bereich \[Aktionen\] auf \[Hinzufügen\]
8. Fügen Sie index.php hinzu  
   ![index.php hinzufügen](../img/iis/iis_s14.png)
9.  Fügen Sie in Web.config eine Regel zum Umschreiben der URL (Rewrite) hinzu  
   Wählen Sie im Bereich \[Verbindungen\] das oben hinzugefügte virtuelle Verzeichnis (im Beispiel exment) und öffnen Sie \[URL Rewrite\] mit einem Doppelklick  
   ![Startseite des virtuellen Verzeichnisses](../img/iis/iis_s15.png)
10. Klicken Sie im Bereich \[Aktionen\] auf \[Regel(n) hinzufügen\]  
   ![URL Rewrite](../img/iis/iis_s16.png)
11. Wählen Sie bei \[Regel(n) hinzufügen\] unter \[Eingehende Regeln\] die \[Leere Regel\] und klicken Sie auf \[OK\]  
   ![Regel(n) hinzufügen](../img/iis/iis_s17.png)
12. Erstellen Sie bei \[Eingehende Regel bearbeiten\] die Regel wie folgt  
    ![Eingehende Regel bearbeiten](../img/iis/iis_s18.png)
    - Name: beliebiger Name
    - \[Übereinstimmung mit URL\]
      - Angeforderte URL: Entspricht dem Muster
      - Unter Verwendung von: Reguläre Ausdrücke
      - Muster: (.*)$
    - Bedingungen
      - Logische Gruppierung: Übereinstimmung mit allen
      - Klicken Sie auf \[Hinzufügen\] und fügen Sie die folgenden 2 Bedingungen hinzu
        - Bedingungseingabe: {REQUEST_FILENAME}  
        Typ: Ist keine Datei
        - Bedingungseingabe: {REQUEST_FILENAME}  
        Typ: Ist kein Verzeichnis
    - Aktion
      - Aktionstyp: Umschreiben
      - Aktionseigenschaften
      - URL umschreiben: index.php/{R:1}
      - Abfragezeichenfolge anhängen: ON
      - Umgeschriebene URL protokollieren: OFF
    - Verarbeitung von nachfolgenden Regeln beenden: ON
13. Klicken Sie im Bereich \[Aktionen\] auf \[Übernehmen\]
14. Wenn „Die Änderungen wurden erfolgreich gespeichert“ angezeigt wird, klicken Sie auf \[Zurück zu Regeln\]

<!-- Die Schritte danach müssen geprüft werden -->

15. Stellen Sie die Zugriffsrechte des Ordners so ein, dass Laravel hineinschreiben kann
    Geben Sie dem Ausführungsbenutzer von IIS (IIS_IUSRS) Schreibrechte für den Ordner, in den Sie die ZIP-Datei von Exment entpackt und für den Sie das virtuelle Verzeichnis konfiguriert haben  
    > Im Beispiel C:\exment
    
16. Fügen Sie dem Ausführungsbenutzer von IIS (IIS_IUSRS) die Schreibberechtigung für den Ordner exment hinzu
    1. Klicken Sie mit der rechten Maustaste auf den Ordner exment und wählen Sie \[Eigenschaften\]
    2. Öffnen Sie die Registerkarte \[Sicherheit\] und klicken Sie auf \[Bearbeiten\]
    3. Klicken Sie bei \[Berechtigungen für "exment"\] auf die Schaltfläche \[Hinzufügen\], um \[Benutzer oder Gruppen auswählen\] anzuzeigen
    4. Geben Sie im Feld \[Geben Sie die zu verwendenden Objektnamen ein\] IIS_IUSRS ein und klicken Sie auf \[Namen überprüfen\]
    5. Wenn die Anzeige zu (Computername)\IIS_IUSRS wechselt, klicken Sie auf \[OK\]  
       ![Benutzer hinzufügen](../img/iis/iis_s20_1.png)
    6. Sie kommen zurück zu \[Berechtigungen für "exment"\]. Klicken Sie im Feld \[Gruppen- oder Benutzernamen\] auf IIS_IUSRS und setzen Sie im Feld \[Berechtigungen\] bei \[Schreiben\] das Häkchen unter \[Zulassen\]  
    ![Berechtigungen bearbeiten](../img/iis/iis_s20.png)
    1. Klicken Sie zweimal auf \[OK\], um die Eigenschaften zu schließen

<!--
Tatsächlich scheint IIS_IUSRS nicht nur für den Ordner storage, sondern auch für andere Dateien und Ordner im Ordner exment Schreibrechte zu brauchen.
Da nicht bekannt ist, welche Ressource mindestens welche Rechte braucht, wurde in der Testumgebung dem ganzen Ordner C:\exment die Schreibberechtigung für IIS_IUSRS gegeben und so geprüft, dass die Webanwendung Exment läuft.
Sobald die mindestens nötigen Zugriffsrechte bekannt sind, wird dieser Teil entsprechend überarbeitet.

14. Stellen Sie die Zugriffsrechte des Ordners so ein, dass Laravel hineinschreiben kann
    > Geben Sie dem Ausführungsbenutzer von IIS (IIS_IUSRS) Schreibrechte für den Ordner, in den Sie die ZIP-Datei von Exment entpackt und für den Sie das virtuelle Verzeichnis konfiguriert haben (Beispiel: C:\exment)
15. Konfigurieren Sie die Zugriffsrechte
    1. Klicken Sie mit der rechten Maustaste auf den Ordner exment und wählen Sie \[Eigenschaften\]
    2. Öffnen Sie die Registerkarte \[Sicherheit\] und klicken Sie auf \[Bearbeiten\]
    3. Klicken Sie bei \[Berechtigungen für "exment"\] auf die Schaltfläche \[Hinzufügen\], um \[Benutzer oder Gruppen auswählen\] anzuzeigen
    4. Geben Sie im Feld \[Geben Sie die zu verwendenden Objektnamen ein\] IIS_IUSRS ein und klicken Sie auf \[Namen überprüfen\]
    5. Wenn die Anzeige zu (Computername)\IIS_IUSRS wechselt, klicken Sie auf \[OK\]  
    6. Sie kommen zurück zu \[Berechtigungen für "exment"\]. Klicken Sie im Feld \[Gruppen- oder Benutzernamen\] auf IIS_IUSRS und setzen Sie im Feld \[Berechtigungen\] bei \[Schreiben\] das Häkchen unter \[Zulassen\]  
    7. Klicken Sie zweimal auf \[OK\], um die Eigenschaften zu schließen
-->

17.  Starten Sie einen Browser (Chrome oder Microsoft Edge) und öffnen Sie http://localhost/(Alias des virtuellen Verzeichnisses)/admin (Beispiel: `http://localhost/exment/admin`). Öffnet sich die Seite mit `/admin` nicht, lassen Sie `/admin` weg.  
    Die Installationsseite von Exment wird angezeigt.
> Exment unterstützt die Anzeige im Internet Explorer nicht. Verwenden Sie für den Zugriff auf Exment Chrome oder Microsoft Edge

   1. Prüfen Sie Language und Timezone (im Beispiel ist Language \[English\] und Timezone \[(GMT+09:00) 日本\]) und klicken Sie auf \[Next\] (je nach angezeigter Sprache \[Nächste\] oder \[次へ\])
   ![Installationsschritte](../img/iis/iis_s22.webp)

   2. Geben Sie die Einstellungen der angelegten Datenbank ein und klicken Sie auf \[Nächste\]
   > Im Beispiel: <br />Datenbank \[exment_database\] <br />Benutzername \[exment_user\] <br />Passwort \[M!p3~S$W7fLm\] 

   ![Installationsschritte](../img/iis/iis_s23.webp)

   3. Prüfen Sie im Bildschirm „Systemanforderungen prüfen“ die Ergebnisse und klicken Sie auf \[Nächste\]  
   Bei einem Fehler (✗) können Sie nicht zum nächsten Bildschirm weitergehen. Beheben Sie ihn und prüfen Sie erneut.  
   Wenn es nur Warnungen (⚠) gibt, erscheint „Einige Punkte weisen Warnungen auf. Möchten Sie die Installation wirklich fortsetzen?“. Lesen Sie die Warnungen. Wenn nichts dagegen spricht, klicken Sie auf \[OK\].  
   Eine Erklärung der einzelnen Punkte steht auf der Seite [Servereinstellungen](/de/server)

   4. Klicken Sie auf \[Installation ausführen\]  
   ![Installationsschritte](../img/iis/iis_s24.webp)
   Der Bildschirm wechselt zu „Installation läuft“ und zeigt den Fortschritt.  
   Wenn die Installation normal abgeschlossen ist, wird der Bildschirm der Ersteinrichtung von Exment angezeigt.  
   Zur Ersteinrichtung lesen Sie [diese Seite](/de/first_setting).

18.  Nehmen Sie nach dem Ende der Installation die Zugriffsrechte zurück, die Sie für den Ordner exment eingestellt hatten

   1. Klicken Sie mit der rechten Maustaste auf den Ordner exment und wählen Sie \[Eigenschaften\]
   > Im Beispiel C:\exment  
   2. Öffnen Sie die Registerkarte \[Sicherheit\] und klicken Sie auf \[Bearbeiten\]
   3. Wählen Sie im Feld \[Gruppen- oder Benutzernamen\] den Eintrag \[IIS_IUSRS\]
   4. Entfernen Sie im Feld \[Berechtigungen\] bei \[Schreiben\] das Häkchen unter \[Zulassen\]
   5. Klicken Sie zweimal auf \[OK\], um die Eigenschaften zu schließen   

19.  Fügen Sie für einige Ordner die Schreibberechtigung hinzu. Es sind die folgenden Ordner und Dateien.

| Art | Name der Datei oder des Ordners | Funktionen, die sie brauchen |
| ---- | ---- | ---- |
| Ordner | storage | Alle Funktionen |
| Ordner | bootstrap/cache | Alle Funktionen |
| Datei | .env | Einfache Installation, Wiederherstellung |
| Ordner | config | Einfache Installation, Wiederherstellung |
| Ordner | app | Einfache Installation |
| Ordner | public | Einfache Installation |
| Ordner | resources | Einfache Installation |

Hinweis: Fehlt der Ordner `bootstrap/cache` oder ist er nicht beschreibbar, bricht Laravel vor den Seiten von Exment ab, und IIS zeigt einen Fehler 500 mit leerer Seite. Fehlt der Ordner, legen Sie ihn an und geben Sie dann die Berechtigung.

Das folgende Beispiel zeigt die Schritte, um dem Ordner storage die Berechtigung hinzuzufügen.

   1. Klicken Sie mit der rechten Maustaste auf den Ordner storage und wählen Sie \[Eigenschaften\]
   > Im Beispiel C:\exment\storage
   2. Öffnen Sie die Registerkarte \[Sicherheit\] und klicken Sie auf \[Bearbeiten\]
   3. Klicken Sie bei \[Berechtigungen für "storage"\] auf die Schaltfläche \[Hinzufügen\], um \[Benutzer oder Gruppen auswählen\] anzuzeigen
   4. Geben Sie im Feld \[Geben Sie die zu verwendenden Objektnamen ein\] IIS_IUSRS ein und klicken Sie auf \[Namen überprüfen\]
   5. Wenn die Anzeige zu (Computername)\IIS_IUSRS wechselt, klicken Sie auf \[OK\]  
       ![Benutzer hinzufügen](../img/iis/iis_s20_1.png)
   6. Sie kommen zurück zu \[Berechtigungen für "storage"\]. Klicken Sie im Feld \[Gruppen- oder Benutzernamen\] auf IIS_IUSRS und setzen Sie im Feld \[Berechtigungen\] bei \[Schreiben\] das Häkchen unter \[Zulassen\]  
   7. Klicken Sie zweimal auf \[OK\], um die Eigenschaften zu schließen

20.  Fügen Sie die Schreibberechtigung für den Ordner hinzu, den Sie in php.ini bei upload_tmp_dir angegeben haben, damit hochgeladene Dateien vorläufig abgelegt werden können
   1. Klicken Sie mit der rechten Maustaste auf den betreffenden Ordner und wählen Sie \[Eigenschaften\]
   > Im Beispiel C:\Temp
   2. Öffnen Sie die Registerkarte \[Sicherheit\] und klicken Sie auf \[Bearbeiten\]
   3. Klicken Sie bei \[Berechtigungen für "Temp"\] auf die Schaltfläche \[Hinzufügen\], um \[Benutzer oder Gruppen auswählen\] anzuzeigen
   4. Geben Sie im Feld \[Geben Sie die zu verwendenden Objektnamen ein\] IIS_IUSRS ein und klicken Sie auf \[Namen überprüfen\]
   5. Wenn die Anzeige zu (Computername)\IIS_IUSRS wechselt, klicken Sie auf \[OK\]  
       ![Benutzer hinzufügen](../img/iis/iis_s20_1.png)
   6. Sie kommen zurück zu \[Berechtigungen für "Temp"\]. Klicken Sie im Feld \[Gruppen- oder Benutzernamen\] auf IIS_IUSRS und setzen Sie im Feld \[Berechtigungen\] bei \[Schreiben\] das Häkchen unter \[Zulassen\]  
   7. Klicken Sie zweimal auf \[OK\], um die Eigenschaften zu schließen

   > Zur Ersteinrichtung nach der Installation lesen Sie [diese Seite](/de/first_setting)

   
## Vorgehen beim Wechsel der PHP-Version
Wenn Sie die Version von PHP ändern, aktualisieren Sie mit den folgenden Schritten.  
※Während der Arbeit am Versionswechsel ist Exment nicht erreichbar.  
※Das Beispiel unten zeigt die Schritte für die Aktualisierung von PHP 8.2 auf PHP 8.3.  
※Je nach Umgebung, Zeitpunkt der Einführung, Version und Art der Installation können die Schritte anders sein.  

- Halten Sie zuerst IIS an.

- Sichern Sie den Ausführungsordner des PHP, das Sie gerade verwenden. Die Methode ist frei: Sie können den Ordner zum Beispiel umbenennen oder an einen anderen Ort kopieren.

- Laden Sie das neue PHP herunter.  

   1. Öffnen Sie https://windows.php.net/downloads/releases/ (die Liste der ZIP-Dateien von PHP für Windows)
   2. Laden Sie die ZIP-Datei `php-8.3.xx-nts-Win32-vs16-x64.zip` herunter (Non Thread Safe; „xx“ ist die neueste Nummer in der Liste). Wählen Sie nicht PHP 8.5 oder höher: Exment 7.3 lässt sich darauf nicht installieren  
      > Wenn Sie unter Windows 10 ein 32-Bit-Windows verwenden, laden Sie `php-8.3.xx-nts-Win32-vs16-x86.zip` herunter
   3. Entpacken Sie den Inhalt der ZIP-Datei in denselben Pfad wie das frühere PHP.  
   ※ Es wird vorausgesetzt, dass der PATH in den Umgebungsvariablen gesetzt ist.  

- Kopieren Sie die Datei php.ini aus dem gesicherten PHP-Ordner der früheren Version in den PHP-Ordner der neuen Version.

- Ändern Sie bei Bedarf die Datei php.ini.
   1. Wenn die GD-Bibliothek im Abschnitt "Dynamic Extension" auskommentiert ist, aktivieren Sie sie.
        ```
        ;extension=gd
        ```
        ändern in
        ```
        extension=gd
        ```
        (entfernen Sie das ; am Zeilenanfang, damit die Zeile kein Kommentar mehr ist)

   ※ Je nach ursprünglicher PHP-Version steht dort extension=gd2. Ändern Sie es in extension=gd.  

- Starten Sie IIS.  

- Prüfen Sie zum Beispiel in der Eingabeaufforderung, dass die Version von PHP 8.3.X ist.

~~~
php -v
~~~
