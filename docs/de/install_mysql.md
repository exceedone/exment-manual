# MySQL-Installation
Hier steht, wie Sie MySQL installieren und einstellen, um es mit Exment zu verwenden.  
※Die Schritte können je nach Betriebssystem, Version und Zeitpunkt der Installation anders sein.  

Lesen Sie passend zu Ihrem Server einen der beiden folgenden Abschnitte.

| Server | Wo Sie nachlesen |
| ---- | ---- |
| Windows | Unten „MySQL-Einstellungen (Windows)“ |
| Linux | Unten „MySQL-Einstellungen (Linux)“ (die Schritte unterscheiden sich danach, ob MySQL5.7 schon vorhanden ist) |


## MySQL-Einstellungen (Windows)


- Empfohlen: Erstellen Sie vor dem Upgrade eine [Datenbanksicherung](https://dev.mysql.com/doc/refman/8.4/en/mysqldump-sql-format.html).

- Wenn Sie die Daten von MySQL 5.7 weiterverwenden möchten, lesen Sie vor dem Anhalten von MySQL unten in „MySQL-Einstellungen (Linux)“ den Abschnitt „Wenn MySQL5.7 vorhanden ist“. Ein neu installiertes 8.4 enthält die Daten von 5.7 nicht.

- (Wenn MySQL läuft) Öffnen Sie die Eingabeaufforderung als Administrator und halten Sie MySQL an.  
Geben Sie in die „Suchleiste“ rechts neben der Start-Schaltfläche „Eingabeaufforderung“ ein.  
Klicken Sie mit der rechten Maustaste auf „Eingabeaufforderung“, das oben unter „Höchste Übereinstimmung“ erscheint.  
Wählen Sie im angezeigten Menü „Als Administrator ausführen“.
![MySQL-Installationsbildschirm](../img/xampp/mysql_cmd1.png)   

~~~
net stop mysql57
net stop mysql80
~~~

- Öffnen Sie die folgende Website und laden Sie MySQL herunter.  
※Den MySQL Installer gibt es nur für die Reihe MySQL 8.0. Laden Sie für MySQL 8.1 und höher (auch 8.4) den MySQL Server als MSI oder ZIP herunter.  
[MySQL Community Server Downloads](https://downloads.mysql.com/archives/community/)  

- Wählen Sie bei Select Version „8.4.X“ und als Betriebssystem Windows (x86, 64-bit).  
![MySQL-Installationsbildschirm](../img/xampp/mysql18.png)

- Laden Sie eines der folgenden herunter.
	- MSI Installer
![MySQL-Installationsbildschirm](../img/xampp/mysql19.png)

- Führen Sie die heruntergeladene MSI-Datei aus und installieren Sie nach den Anweisungen auf dem Bildschirm (Assistent).
	- Klicken Sie im Bildschirm Welcome auf „Next“.

	- Stimmen Sie dem License Agreement zu und klicken Sie auf „Next“.

	- Wählen Sie als Setup Type „Complete“.

		![MySQL-Installationsbildschirm](../img/xampp/mysql21.png)
	- Klicken Sie auf „Install“.

	- Prüfen Sie nach dem Ende der Installation, ob „Run MySQL Configurator“ angehakt ist, und klicken Sie auf „Finish“.

- Wenn die Installation der MSI-Datei fertig ist, öffnet sich der MySQL Server Configurator von selbst.
	- Klicken Sie bei „Welcome to the MySQL Server Configurator“ auf „Next“.

- Lassen Sie bei Data Directory den Anfangswert und klicken Sie auf „Next“.

- Type and Networking:
	- Config Type: Development Computer
	- Connectivity: TCP/IP (der Standardport ist 3306)
	- Klicken Sie auf „Next“.

		![MySQL-Installationsbildschirm](../img/xampp/mysql33.png)

- Accounts and Roles: Legen Sie das Passwort des Benutzers root fest und klicken Sie auf „Next“.

	![MySQL-Installationsbildschirm](../img/xampp/mysql34.png)

- Windows Service: Legen Sie den Dienstnamen fest (Beispiel: MySQL84) und klicken Sie auf „Next“.

	![MySQL-Installationsbildschirm](../img/xampp/mysql35.png)

- Lassen Sie bei Server File Permissions den Anfangswert und klicken Sie auf „Next“.

- Überspringen Sie Sample Databases und klicken Sie auf „Next“.

- Klicken Sie bei Apply Configuration auf „Execute“ und danach auf „Next“ und „Finish“.

	![MySQL-Installationsbildschirm](../img/xampp/mysql38.png)

- Ändern Sie my.ini. (C:\ProgramData\MySQL\MySQL Server 8.4\my.ini)

~~~
# Die folgenden Zeilen am Ende hinzufügen

local-infile=1
~~~

- Starten Sie MySQL neu. (Der Dienstname hängt von der Umgebung ab)

~~~
net stop MySQL84
net start MySQL84
~~~

### Umgebungsvariable hinzufügen 

- Klicken Sie im Explorer mit der rechten Maustaste auf „Dieser PC“ und dann auf „Eigenschaften“.
![MySQL-Umgebungsvariable](../img/xampp/mysql_command1.png)

- Klicken Sie auf „Erweiterte Systemeinstellungen“.
![MySQL-Umgebungsvariable](../img/xampp/mysql_command2.png)

- Klicken Sie auf „Umgebungsvariablen“.  
![MySQL-Umgebungsvariable](../img/xampp/mysql_command3.png)

- Klicken Sie unter „Benutzervariablen“ auf „Path“ und dann auf „Bearbeiten“.  
![MySQL-Umgebungsvariable](../img/xampp/mysql_command4.png)


- Wenn es die Zeile „C:\Program Files\MySQL\MySQL Server 5.7\bin“ gibt, löschen Sie sie.
![MySQL-Umgebungsvariable](../img/xampp/mysql_command_env1.png)

- Klicken Sie auf „Neu“ und fügen Sie die folgende Zeile hinzu.  
 „C:\Program Files\MySQL\MySQL Server 8.4\bin“   
![MySQL-Umgebungsvariable](../img/xampp/mysql_command_env4.png)

- Schließen Sie nach der Eingabe alle geöffneten Dialoge mit „OK“.  


## MySQL-Einstellungen (Linux)
Hier steht, wie Sie MySQL unter Linux installieren.  
※Setzen Sie bei Bedarf sudo vor die Befehle.  
※Wenn das Ziel der Installation CentOS8, RHEL8 oder Ähnliches ist, verwenden Sie statt yum den Befehl dnf.

Die Schritte unterscheiden sich danach, ob MySQL5.7 schon installiert ist.

| Aktueller Zustand | Wo Sie nachlesen |
| ---- | ---- |
| MySQL5.7 ist installiert | „Wenn MySQL5.7 vorhanden ist (Aktualisierung von MySQL5.7 auf MySQL8.4)“ |
| MySQL5.7 ist nicht installiert | „Wenn MySQL5.7 nicht vorhanden ist (Neuinstallation von MySQL8.4)“ |

<figure class="dg" data-dg="mysql_choose" role="group" aria-label="So wählen Sie den Weg zur MySQL-Installation (Linux)">
<div class="dg-row">
<div class="dg-group wide c-gray"><div class="dg-title"><i class="dg-i i-data"></i>MySQL 5.7 ist installiert</div>
<div class="dg-node c-green main"><i class="dg-i i-share"></i><div class="dg-t"><b>Sie können einen neuen Server vorbereiten</b><span class="dg-chips"><span>Empfohlen</span></span><small>Weg A: Daten übertragen</small><small>Der alte Server bleibt unverändert</small></div></div>
<div class="dg-node c-amber"><i class="dg-i i-update"></i><div class="dg-t"><b>Sie haben nur einen Server</b><small>Weg B: den jetzigen Server aktualisieren</small><small>In der Reihenfolge 5.7 → 8.0 → 8.4. 8.0 lässt sich nicht überspringen</small></div></div>
</div>
<div class="dg-group c-gray"><div class="dg-title"><i class="dg-i i-server"></i>MySQL 5.7 ist nicht installiert</div>
<div class="dg-node c-blue main"><i class="dg-i i-download"></i><div class="dg-t"><b>Neu installieren</b><small>Weiter zur Neuinstallation von MySQL 8.4</small></div></div>
</div>
</div>
<div class="dg-row">
<div class="dg-node c-green h"><i class="dg-i i-check"></i><div class="dg-t"><b>Zuerst eine Sicherung erstellen</b><span class="dg-chips"><span>Richtig</span></span><small>Dump der Datenbank und der ganze Exment-Ordner</small><small>Prüfen, dass die Dateien nicht leer sind</small></div></div>
<div class="dg-node c-red h"><i class="dg-i i-warn"></i><div class="dg-t"><b>8.4 direkt installieren, während die Daten von 5.7 bestehen bleiben</b><span class="dg-chips"><span>Vermeiden</span></span><small>MySQL startet dann nicht</small></div></div>
</div>
<figcaption>Wählen Sie nach dem jetzigen Stand und der Zahl Ihrer Server. Gibt es Daten von 5.7, erstellen Sie zuerst eine Sicherung</figcaption>
</figure>

### Wenn MySQL5.7 vorhanden ist (Aktualisierung von MySQL5.7 auf MySQL8.4)
**Installieren Sie 8.4 nicht direkt, während die Daten von MySQL 5.7 bestehen bleiben. MySQL startet dann nicht.** Wenn Sie die Daten von 5.7 weiterverwenden, übertragen Sie sie auf einem der beiden Wege unten.

- <span class="red bold">Erstellen Sie vor dem Beginn einen Dump der Datenbank und eine Sicherung des ganzen Exment-Ordners.</span> Prüfen Sie selbst, dass die Dateien vorhanden und nicht leer sind.
- **Zurückgehen:** Bei Weg A unten setzen Sie nur `DB_HOST` in der `.env` wieder auf den alten Server. Behalten Sie den alten Server eine Zeit lang. Was nach dem Umschalten eingegeben wurde, ist auf dem alten Server nicht vorhanden.
- <span class="red bold">Gehen Sie davon aus, dass Daten, die mit der neuen Version benutzt wurden, nicht in die alte zurückkönnen.</span> Der Hersteller unterstützt den Schritt von MySQL 8.x zurück auf 5.7 nicht ([MySQL-Handbuch](https://dev.mysql.com/doc/refman/8.4/en/downgrading.html), Englisch). Wurde der Server selbst aktualisiert (Weg B), bleibt nur der Neuaufbau aus der Sicherung.

#### Weg A (empfohlen): neuen Server vorbereiten und Daten übertragen
Der alte Server bleibt unberührt, deshalb ist dies der sicherste Weg. Der neue kann ein anderer Port auf demselben Rechner oder ein anderer Server sein. In den Beispielen heißt die Datenbank `exment_database` und der Benutzer `exment_user`; ersetzen Sie sie durch die Angaben in Ihrer `.env`.

<figure class="dg" data-dg="mysql_move" role="group" aria-label="Überblick über Weg A">
<div class="dg-row">
<div class="dg-node c-gray"><i class="dg-i i-data"></i><div class="dg-t"><b>Alter Server</b><small>MySQL 5.7</small><small>Eine Zeit lang behalten</small></div></div>
<div class="dg-arrow"><span>Dump erstellen<em>mysqldump</em></span></div>
<div class="dg-node c-teal"><i class="dg-i i-file"></i><div class="dg-t"><b>exment.sql</b><small>Prüfen, dass die letzte Zeile „Dump completed on …“ lautet</small></div></div>
<div class="dg-arrow"><span>Dump laden<em>mysql</em></span></div>
<div class="dg-node c-blue main"><i class="dg-i i-data"></i><div class="dg-t"><b>Neuer Server</b><small>MySQL 8.4</small><small>Zuerst leere Datenbank und Benutzer anlegen</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-violet h main"><i class="dg-i i-gear"></i><div class="dg-t"><b>.env von Exment</b><small>DB_HOST auf den neuen Server ändern</small></div></div>
</div>
<div class="dg-foot box">Zum Zurückgehen setzen Sie DB_HOST wieder auf den alten Server. Was nach dem Umschalten eingegeben wurde, ist auf dem alten Server nicht vorhanden.</div>
<figcaption>Der alte Server bleibt unberührt, die Daten werden kopiert. Zum Schluss stellen Sie die Verbindung von Exment um</figcaption>
</figure>

1. **Bereiten Sie den neuen Server vor.** Wie Sie den neuen Server installieren, steht unten in „Wenn MySQL5.7 nicht vorhanden ist (Neuinstallation von MySQL8.4)“. Führen Sie dies auf beiden Servern aus und prüfen Sie, dass **die Zeitzone gleich ist**. Sonst werden Erstellungs- und Änderungszeiten nach dem Umzug verschoben angezeigt.

   ~~~
   SELECT @@system_time_zone, @@global.time_zone, NOW();
   ~~~

2. Schalten Sie Exment in den Wartungsmodus und halten Sie cron und die Queue-Worker an.

   ~~~
   php artisan down --render="errors::503"
   ~~~

3. Erstellen Sie den Dump vom alten Server. **Lassen Sie `--default-character-set=utf8mb4` nicht weg.** Ohne diese Angabe macht MySQL 5.7 aus Emojis und Ähnlichem „?“.

   **Verwenden Sie für einen MySQL-Server das `mysqldump` von MySQL.** Zeigt `mysqldump --version` „MariaDB“ an, lässt sich der Dump nicht in MySQL einspielen ([Einzelheiten](/de/backup?id=mysqldump-mysql)).

   ~~~
   mysqldump -h (alter Server) -u root -p --single-transaction --routines --triggers --hex-blob --default-character-set=utf8mb4 --result-file=exment.sql exment_database
   ~~~

   **Wenn Sie den Dump eines MariaDB-Servers erstellen**, ergänzen Sie auch `--skip-add-locks`. Bei 10.11.17 bis 10.11.19 und 11.4.11 bis 11.4.13 ergänzen Sie zusätzlich `--skip-disable-keys` ([Einzelheiten](/de/backup?id=mysqldump-mariadb)).

   <span class="red bold">Läuft der neue Server auf demselben Computer an einem anderen Port, ergänzen Sie bei allen Befehlen `-h 127.0.0.1 -P (Port)`.</span> Ohne diese Angabe laden Sie den Dump womöglich in den alten Server.

4. Legen Sie auf dem neuen Server eine leere Datenbank und den Benutzer an.

   ~~~
   CREATE DATABASE exment_database CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
   CREATE USER 'exment_user'@'%' IDENTIFIED BY '(Passwort)';
   GRANT ALL ON exment_database.* TO 'exment_user'@'%';
   ~~~

5. Laden Sie den Dump. Verwenden Sie das `mysql` des neuen Servers.

   ~~~
   mysql -h (neuer Server) -u root -p --default-character-set=utf8mb4 exment_database < exment.sql
   ~~~

6. Ändern Sie `DB_HOST` in der `.env` (bei anderem Port auch `DB_PORT`) auf den neuen Server.

   ~~~
   DB_HOST=(neuer Server)
   ~~~

7. „Connected“ bedeutet, dass die Verbindung steht. Beenden Sie den Wartungsmodus und prüfen Sie gleich danach: Die Anmeldung geht, die Listen zeigen dieselbe Anzahl und dieselben Zeiten wie vorher, und ein Datensatz lässt sich speichern. Ist alles in Ordnung, starten Sie cron und die Worker.

   ~~~
   php artisan config:clear
   php artisan exment:check-connection
   php artisan up
   ~~~

- Prüfen Sie, dass die letzte Zeile des Dumps „-- Dump completed on ...“ lautet.
- Erscheint „you need (at least one of) the PROCESS privilege(s)“, ergänzen Sie `--no-tablespaces` bei `mysqldump`.
- Setzen Sie auf dem neuen Server `local_infile=1`, damit die Wiederherstellung von Exment funktioniert.
- Der Dump enthält auch Passwörter und andere Geheimnisse. Legen Sie ihn danach an einen sicheren Ort oder löschen Sie ihn.

#### Weg B: den jetzigen Server selbst aktualisieren
Für den Fall, dass Sie nur einen Server haben. <span class="red bold">Bricht es unterwegs ab, bleibt nur der Neuaufbau aus der Sicherung.</span> Die Schritte finden Sie im Handbuch des Herstellers.

- **Von MySQL 5.7 gehen Sie zuerst auf 8.0 und dann auf 8.4.** 8.0 kann nicht übersprungen werden ([MySQL-Handbuch](https://dev.mysql.com/doc/refman/8.4/en/upgrade-paths.html), Englisch). Als wir 8.4 auf den Datenordner von 5.7 setzten, startete MySQL nicht. Die Schritte von 5.7 auf 8.0 stehen [hier](https://dev.mysql.com/doc/refman/8.0/en/upgrading.html) (Englisch).
- **Ändern Sie vor dem Schritt auf 8.4 unter 8.0 die Passwortmethode der Benutzer.** Unter 5.7 angelegte Benutzer behalten die alte Methode (`mysql_native_password`), die 8.4 zunächst nicht lädt. Ohne die Änderung können sich weder Exment noch root anmelden. Ändern Sie jeden Benutzer, dessen `plugin` in `mysql.user` `mysql_native_password` ist, auch `root` (`mysql.session` und `mysql.sys` bleiben, wie sie sind).

  ~~~
  SELECT user, host, plugin FROM mysql.user;
  ALTER USER 'exment_user'@'%' IDENTIFIED WITH caching_sha2_password BY '(Passwort)';
  ALTER USER 'root'@'localhost' IDENTIFIED WITH caching_sha2_password BY '(Passwort)';
  ~~~

### Wenn MySQL5.7 nicht vorhanden ist (Neuinstallation von MySQL8.4)
- Installieren und starten Sie MySQL8.4.
<div style="margin-left: 2em;">※Je nach Version des Betriebssystems ist das rpm ein anderes.</div>
<div style="margin-left: 2em;">Zum Beispiel unter AlmaLinux9.5, wenn die Ausgabe so aussieht:</div><br>

~~~
[root@localhost ~]# uname -a
Linux localhost.localdomain 5.14.0-503.11.1.el9_5.x86_64 #1 SMP PREEMPT_DYNAMIC Tue Nov 12 09:26:13 EST 2024 x86_64 x86_64 x86_64 GNU/Linux
~~~
<div style="margin-left: 2em;">ist es dieses rpm:</div><br>

~~~
sudo rpm -ivh https://dev.mysql.com/get/mysql84-community-release-el9-2.noarch.rpm
~~~
<div style="margin-left: 2em;">So lautet der Befehl in diesem Fall.</div><br>

~~~
# Bei CENTOSSTREAM

rpm -ivh https://dev.mysql.com/get/mysql84-community-release-el9-2.noarch.rpm
rpm --import https://repo.mysql.com/RPM-GPG-KEY-mysql-2023
dnf clean packages
dnf update -y

# mysql-community-server installieren und starten
dnf install mysql-community-server -y
systemctl start mysqld
systemctl enable mysqld
~~~


~~~
# Bei CENTOS 8
sudo rpm -ivh https://dev.mysql.com/get/mysql84-community-release-el8-2.noarch.rpm
sudo rpm --import https://repo.mysql.com/RPM-GPG-KEY-mysql-2023

# Hiermit prüfen, ob es mysql-community-server gibt
sudo yum search mysql-community-server

# Wenn der Befehl oben eine Meldung wie „Error: Unable to find a match: mysql-community-server“ ausgibt (nicht vorhanden), zuerst den folgenden Befehl ausführen
sudo yum -y module disable mysql

# mysql-community-server installieren und starten
sudo yum -y install mysql-community-server
sudo systemctl enable mysqld.service
sudo systemctl start mysqld
~~~



- Prüfen Sie das Anfangspasswort von MySQL.

~~~
cat /var/log/mysqld.log | grep -i 'temporary password'

#Es wird ein Protokoll wie das folgende ausgegeben. Dort das Passwort ablesen
2025-03-25T04:35:28.567119Z 6 [Note] [MY-010454] [Server] A temporary password is generated for root@localhost: et5k>Y.b0eJ.
~~~

- (Optional) Schalten Sie die Passwortrichtlinie aus.

~~~
vi /etc/my.cnf

#Das folgende validate_password hinzufügen
[mysqld]
validate_password=OFF
~~~


- Starten Sie MySQL neu.

~~~
sudo systemctl restart mysqld
~~~

- Nehmen Sie die Anfangseinstellungen von MySQL vor. Führen Sie den folgenden Befehl aus.

~~~
mysql_secure_installation

Enter password for user root: (das eben kopierte Passwort eingeben)

New password: (neues Passwort eingeben)
Re-enter new password: (neues Passwort eingeben)

Change the password for root? : n

Remove anonymous users? : y #Anonyme Benutzerkonten entfernen
Disallow root login remotely? : y # root-Konten entfernen, die von außerhalb von localhost erreichbar sind
Remove test database and access to it? : y # Datenbank test entfernen
Reload privilege tables now? : y #privilege-Tabellen neu laden
~~~

- Melden Sie sich bei MySQL an. Geben Sie bei der Passwortabfrage das oben festgelegte Passwort ein.

~~~
mysql -u root -p
~~~
- Ändern Sie my.cnf.

~~~
vi /etc/my.cnf

# Die folgenden Zeilen am Ende hinzufügen

local-infile=1
~~~

- Starten Sie MySQL neu.

~~~
sudo systemctl restart mysqld
~~~

- Legen Sie die Datenbank und den Benutzer für Exment an. Führen Sie eine der beiden folgenden Varianten aus, passend zu dem Server, auf dem Exment installiert wird.  
※Hier heißt die Datenbank „exment_database“ und der Benutzer „exment_user“.

**Wenn Exment und MySQL auf demselben Server laufen**

~~~
CREATE DATABASE exment_database;
CREATE USER 'exment_user'@'localhost' IDENTIFIED BY '(Passwort für exment_user)';
GRANT ALL ON exment_database.* TO 'exment_user'@'localhost';
FLUSH PRIVILEGES;
~~~

Damit ist MySQL bereit. Die folgenden Firewall-Einstellungen sind nicht nötig.

**Wenn Exment auf einem anderen Server läuft**  
※Hier ist die IP-Adresse, von der die Verbindung kommt (der Exment-Server), „192.168.137.%“.

~~~
CREATE DATABASE exment_database;
CREATE USER 'exment_user'@'192.168.137.%' IDENTIFIED BY '(Passwort für exment_user)';
GRANT ALL ON exment_database.* TO 'exment_user'@'192.168.137.%';
FLUSH PRIVILEGES;
~~~

- **(Nur wenn Exment auf einem anderen Server läuft)** Erlauben Sie in den Einstellungen der Firewall nur den Zugriff auf MySQL von der IP-Adresse, von der die Verbindung kommt.  
※Hier ist die IP-Adresse, von der die Verbindung kommt, „192.168.137.%“.

~~~
firewall-cmd --permanent --new-zone=from_webserver
firewall-cmd --reload
firewall-cmd --permanent --zone=from_webserver --add-source="192.168.137.0/24"
firewall-cmd --permanent --zone=from_webserver --add-port=3306/tcp
firewall-cmd --zone=from_webserver --add-service=mysql
firewall-cmd --reload
~~~
