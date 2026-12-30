# Aufbau mit Docker
Hier steht, wie Sie Exment mit Docker betreiben (einer Technik, die Anwendungen in Behältern laufen lässt, den „Containern“).  
※Genauere Angaben finden Sie auf [GitHub](https://github.com/exceedone/docker-exment).

Der grobe Ablauf ist der folgende.

1. (Nur auf einem Windows-Computer) WSL2 und Docker installieren
2. Die Definitionsdateien holen
3. Mit den Befehlen für Ihre Datenbank die Umgebung aufbauen und einrichten
4. Im Browser die Ersteinrichtung von Exment ausführen

<figure class="dg" data-dg="docker_shape" role="group" aria-label="Der fertige Aufbau mit Docker">
<div class="dg-row">
<div class="dg-node c-teal h"><i class="dg-i i-globe"></i><div class="dg-t"><b>Browser</b><small>PC oder Smartphone der Nutzer</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-group wide2 c-blue"><div class="dg-title"><i class="dg-i i-box"></i>Computer oder Server mit Docker</div>
<div class="dg-node c-blue"><i class="dg-i i-globe"></i><div class="dg-t"><b>nginx</b><small>Nimmt die Zugriffe entgegen</small></div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-node c-violet main"><i class="dg-i i-code"></i><div class="dg-t"><b>PHP und Exment</b><small>Erzeugt die Seiten und verarbeitet die Daten</small></div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-node c-green"><i class="dg-i i-data"></i><div class="dg-t"><b>Datenbank</b><small>Eine von drei Arten wählen</small></div></div>
</div>
</div>
<figcaption>Auf einem Rechner laufen „Container“, je einer pro Aufgabe. Der Hostname in der Ersteinrichtung ist der Name des Datenbank-Containers</figcaption>
</figure>

<!-- mv:server_docker -->
**Als Video ansehen (77 Sekunden)**  
Der ganze Ablauf vom Einrichten von Docker bis zur ersten Anmeldung.

<video class="mv" muted playsinline controls preload="none" poster="/media/howto/server_docker_en.webp" width="1280" height="720" aria-label="Aufbau mit Docker" style="max-width:100%;height:auto"><source src="/media/howto/server_docker_x.mp4?v=b1" type="video/mp4"><track kind="captions" srclang="de" label="Deutsch" src="/docs/media/howto/server_docker_de.vtt?v=b1" default></video>

<small>Sprache: Englisch, Kokoro (synthetische Stimme), mit deutschen Untertiteln. Daten und Namen sind fiktiv.</small>
<!-- /mv:server_docker -->

## Special thanks!
Das Docker-Image beruht auf dem [docker-Repository von oreno4649](https://github.com/oreno4649/docker-exment). Vielen herzlichen Dank!

## Umgebung
Die Schritte dieser Seite wurden in der folgenden Umgebung erstellt.  
- nginx 1.30
- PHP 8.3 (Standard; für PHP 8.4 `EXMENT_DOCKER_PHP_VERSION=8.4` in `.env` setzen)
- Debian 13 (trixie)
- MySQL 8.4 / MariaDB 10.11 / SQL Server 2022

## Hinweise

- Je nach Umgebung und Version lassen sich die Einstellungen möglicherweise nicht genau nach dieser Anleitung vornehmen. Wir bitten um Verständnis.

- Auf dieser Seite stehen nur die Schritte, um Exment mit Docker zu betreiben.  
Allgemeines IT-Wissen wie SSH, das Anlegen einer Datenbank und Docker-Befehle wird nicht erklärt. Wir bitten um Verständnis.  

## Verwendung auf einem Windows-Computer (WSL2)
Unter Windows installieren Sie Docker in Ubuntu unter WSL2 (einer Technik, die Linux innerhalb von Windows laufen lässt) und betreiben es dort. Diese Schritte sind für Entwicklung und Tests gedacht.

### 1. WSL2 und Ubuntu installieren
- Öffnen Sie PowerShell mit „Als Administrator ausführen“, führen Sie Folgendes aus und starten Sie danach den Computer neu.

```
wsl --install -d Ubuntu
```

- Öffnen Sie nach dem Neustart „Ubuntu“ im Startmenü und legen Sie den Benutzernamen und das Passwort für Linux fest.
- Führen Sie in PowerShell `wsl -l -v` aus und prüfen Sie, dass bei Ubuntu unter „VERSION“ der Wert „2“ steht.

> Wenn ein Fehler meldet, dass die Virtualisierung ausgeschaltet ist, prüfen Sie, ob die Virtualisierung im BIOS (UEFI) eingeschaltet ist (Intel VT-x, AMD-V).

### 2. Docker in Ubuntu installieren
- Führen Sie im Fenster von Ubuntu Folgendes aus.

```bash
sudo apt-get update
sudo apt-get install -y docker.io docker-compose-v2 git make
sudo usermod -aG docker $USER
```

- Führen Sie in PowerShell `wsl --shutdown` aus und öffnen Sie danach Ubuntu neu.
- Führen Sie `docker run --rm hello-world` aus. Wenn „Hello from Docker!“ angezeigt wird, ist die Installation abgeschlossen.

> Wenn Docker nicht startet, schreiben Sie Folgendes in `/etc/wsl.conf`, öffnen Sie nach `wsl --shutdown` Ubuntu neu und führen Sie dann `sudo systemctl enable --now docker` aus.
> ```
> [boot]
> systemd=true
> ```

> Es läuft auch mit Docker Desktop for Windows. Docker Desktop ist für Unternehmen ab einer bestimmten Größe kostenpflichtig (bitte prüfen Sie die Nutzungsbedingungen der Firma Docker).

### 3. Exment betreiben
- Legen Sie die Dateien in Ubuntu ab (Beispiel: `~/exment`) und führen Sie die „Installationsschritte mit Docker“ unten im Fenster von Ubuntu aus. Wenn Sie die Dateien auf Laufwerk C (`/mnt/c/...`) ablegen, läuft alles sehr langsam.
- Öffnen Sie im Browser von Windows http://localhost .

### Hinweis
- WSL2 stoppt automatisch, wenn Sie es eine Weile nicht verwenden. Dann stoppen auch die Container von Docker. Wenn Sie es verwenden möchten, öffnen Sie Ubuntu und führen Sie `make mysql-up` aus (passend zu Ihrer Datenbank).
- Wenn eine andere Software den Port 80 von Windows verwendet, ändern Sie `EXMENT_DOCKER_HTTP_PORTS` in der `.env` von docker-exment zum Beispiel auf `8080`. Dann öffnen Sie Exment unter http://localhost:8080 .

## Installationsschritte mit Docker

> ※Hier stehen die Schritte für den einfachsten Aufbau aus „Webserver“ und „MySQL“.  
Es sind auch feinere Angaben möglich, zum Beispiel „redundanter Aufbau und Load Balancer hinzufügen“ oder „https hinzufügen“.  
Einzelheiten stehen in der Readme von [docker-exment](https://github.com/exceedone/docker-exment).


### Definitionsdateien holen
- Holen Sie [docker-exment](https://github.com/exceedone/docker-exment) und darin [exment-boilerplate](https://github.com/exceedone/exment-boilerplate). Lassen Sie den Ordnernamen bei „exment-boilerplate“.

```bash
git clone https://github.com/exceedone/docker-exment.git
cd docker-exment
git clone https://github.com/exceedone/exment-boilerplate.git
```

- Wenn Sie git nicht verwenden, laden Sie beide als zip herunter und entpacken Sie sie. Ändern Sie den Namen des Ordners von exment-boilerplate auf „exment-boilerplate“ (nach dem Entpacken heißt er „exment-boilerplate-master“) und legen Sie ihn in den Ordner von docker-exment.
- Die Befehle unten führen Sie im Ordner von docker-exment aus. Führen Sie die für Ihre Datenbank aus.

### Die Container erstellen und starten
Führen Sie die Befehle in der Zeile Ihrer Datenbank in der Reihenfolge „1. Erstellen“, „2. Starten“ aus. Führen Sie den zweiten Befehl erst aus, wenn der erste fertig ist.

| Datenbank | 1. Erstellen | 2. Starten |
| ---- | ---- | ---- |
| MySQL | `make mysql-init` | `make mysql-up` |
| MariaDB | `make mariadb-init` | `make mariadb-up` |
| SQL Server | `make sqlsrv-init` | `make sqlsrv-up` |

Beispiel für MySQL:

```bash
make mysql-init
make mysql-up
```

- Das Erstellen dauert beim ersten Mal etwa 5 bis 10 Minuten (je nach Verbindung). Wenn am Ende „Encryption keys generated successfully.“ erscheint, ist es fertig.
- Direkt nach dem Erstellen laufen die Container bereits. Der Startbefehl zeigt dann „Running“.
- Prüfen Sie, dass sie gestartet sind. Wenn der „STATUS“ der Container, deren Name mit `docker-exment` beginnt, „Up …“ ist, ist alles in Ordnung.

```bash
docker ps
```

- **Nach einem Neustart des Computers oder Servers startet Exment nicht von selbst.** Führen Sie im Ordner docker-exment den Befehl aus „2. Starten“ aus (zum Beispiel `make mysql-up`). Die Daten bleiben erhalten.

### Installation von Exment
- Öffnen Sie die folgende URL und installieren Sie Exment. (※Wenn Sie den Port des Webservers geändert haben, öffnen Sie sie mit diesem Port.)  
http://localhost


- Die Angaben zur Datenbank sind die folgenden. (※Als Port wird die Portnummer innerhalb des Containers verwendet. Auch wenn Sie den Port in der env geändert haben, bleibt es bei 3306.)

| Feld | Einstellungswert |
| ---- | ---- |
| Datenbanktyp | MySQL |
| Hostname | mysql |
| Port | 3306 |
| Datenbank | exment_database |
| Benutzername | exment_user |
| Passwort | secret |

Der Hostname ist `mysql` (der Name des Datenbank-Containers), nicht `127.0.0.1` oder `localhost`.

- Zum Bearbeiten von `exment-boilerplate/.env` brauchen Sie `sudo` (zum Beispiel `sudo vi exment-boilerplate/.env`), weil der Befehl zum Erstellen den Eigentümer der Dateien ändert.
- Mit den ersten Einstellungen kommen keine E-Mails an. Richten Sie den Versand nach der Seite [Einstellungen für den E-Mail-Versand](/de/mailsend_setting) ein.
- In dieser Docker-Umgebung läuft cron (führt Aufgaben zu festgelegten Zeiten aus) nicht. Wenn Sie Benachrichtigungen und automatische Sicherungen nutzen, richten Sie cron getrennt ein ([Aufgabenplan](/de/additional_task_schedule)).


## Mit dem Server verbinden
- Mit dem folgenden Befehl zeigen Sie die Liste der Container an.

```
docker ps
# Beispiel für das Ergebnis
123412341234        docker-exment-php   "docker-php-entrypoi…"   8 minutes ago       Up 8 minutes        9000/tcp                             docker-exment-php-1
```

- Kopieren Sie im Ergebnis den Wert von „CONTAINER ID“ des Images, das „docker-exment-php“ heißt. Im Beispiel oben ist das „123412341234“.  

- Führen Sie den folgenden Befehl aus.

```
docker exec -it (CONTAINER ID) /bin/bash
#Beispiel
docker exec -it 123412341234 /bin/bash
```

- Damit sind Sie mit dem Webserver verbunden, auf dem Exment läuft.


## Wenn es nicht funktioniert

| Was Sie sehen | Was Sie prüfen |
| ---- | ---- |
| „permission denied“ wird angezeigt und die docker-Befehle laufen nicht | Ob Sie sich nach `sudo usermod -aG docker $USER` von Ubuntu (Linux) abgemeldet und es neu geöffnet haben |
| „Cannot connect to the Docker daemon“ wird angezeigt | Ob Docker läuft. Führen Sie `sudo systemctl start docker` aus |
| „failed to bind host port 0.0.0.0:80/tcp“ wird angezeigt | Eine andere Software verwendet Port 80. Tragen Sie `EXMENT_DOCKER_HTTP_PORTS=8080` in die `.env` von docker-exment ein, starten Sie noch einmal und öffnen Sie http://localhost:8080 |
| Es läuft sehr langsam (Windows) | Ob die Dateien auf dem Laufwerk C liegen (`/mnt/c/...`). Legen Sie sie in Ubuntu ab (`~/`) |
| Keine Verbindung zur Datenbank | Ob der Hostname der Name des Containers ist, zum Beispiel `mysql`, und ob der Port die Nummer im Container ist |


## Sonstiges
Dieses Docker-Image wird weiterhin geprüft und um Funktionen erweitert.  
Auf GitHub finden Sie es unter [docker-exment](https://github.com/exceedone/docker-exment).
