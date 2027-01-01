# Servereinstellungen
Diese Seite fasst die Einstellungen des Webservers und der Datenbank zusammen, die Sie vor der Installation von Exment vorbereiten.  
Richten Sie alles nach der Anleitung ein, die zu Ihrer Umgebung passt.

Auf dieser Seite tun Sie die folgenden 4 Dinge.

1. Den Webserver vorbereiten („Webserver“ unten)
2. composer installieren („composer einrichten“ unten)
3. Die Datenbank vorbereiten („Datenbank“ unten)
4. Die Exment-Anwendung installieren („Installation der Anwendung“ unten)

**Wählen Sie zuerst unten in der Liste unter „[Webserver](/de/server?id=webserver)“ die Seite für Ihre Umgebung aus.** Die Seite der jeweiligen Umgebung enthält die Schritte bis zur Installation von Exment. Folgen Sie dieser Seite bis zum Ende.  
Die Abschnitte ab „composer einrichten“ auf dieser Seite lesen Sie bei Bedarf. Bei Linux und AWS lesen Sie zuerst „[Datenbank](/de/server?id=datenbank)“ und bereiten eine leere Datenbank vor.

<figure class="dg" data-dg="server_order" role="group" aria-label="Reihenfolge der Servervorbereitung">
<div class="dg-row">
<div class="dg-node c-blue h"><i class="dg-n corner">1</i><i class="dg-i i-server"></i><div class="dg-t"><b>Webserver</b><small>Apache, nginx oder IIS und PHP</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue h"><i class="dg-n corner">2</i><i class="dg-i i-box"></i><div class="dg-t"><b>composer</b><small>Werkzeug, das die Teile von Exment installiert</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue h"><i class="dg-n corner">3</i><i class="dg-i i-data"></i><div class="dg-t"><b>Datenbank</b><small>Leer anlegen, nur für Exment</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-violet h main"><i class="dg-n corner">4</i><i class="dg-i i-download"></i><div class="dg-t"><b>Exment installieren</b><small>Einfach oder manuell</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-green h"><i class="dg-n corner">5</i><i class="dg-i i-check"></i><div class="dg-t"><b>Prüfen</b><small>Siehe „Prüfung der Systemanforderungen“</small></div></div>
</div>
<div class="dg-foot box">Bei „Einfache Installation (Mietserver)“ entfällt Schritt 2.</div>
<figcaption>Webserver, composer und Datenbank in dieser Reihenfolge vorbereiten, Exment installieren und prüfen, ob es läuft</figcaption>
</figure>

Die nötigen Versionen von PHP und der Datenbank stehen unten unter „Betriebsumgebung“.

- <span class="red bold">※Individuelle Anfragen zu den Installationsschritten und zum Aufbau des Servers nehmen wir nicht an. Wenn Sie individuelle Hilfe brauchen, nutzen Sie bitte den kostenpflichtigen Support.</span>  
- Für Umgebungen, die in der Liste unten fehlen, gibt es kein Handbuch. Wir bitten um Ihr Verständnis.

<!-- mv:server_choice -->
**Als Video ansehen (71 Sekunden)**  
So wählen Sie den Ort für die Installation und bereiten alles der Reihe nach vor.

<video class="mv" muted playsinline controls preload="none" poster="/media/howto/server_choice_en.webp" width="1280" height="720" aria-label="Server wählen und vorbereiten" style="max-width:100%;height:auto"><source src="/media/howto/server_choice_x.mp4?v=b1" type="video/mp4"><track kind="captions" srclang="de" label="Deutsch" src="/docs/media/howto/server_choice_de.vtt?v=b1" default></video>

<small>Sprache: Englisch, Kokoro (synthetische Stimme), mit deutschen Untertiteln. Daten und Namen sind fiktiv.</small>
<!-- /mv:server_choice -->

## Webserver

<figure class="dg" data-dg="server_where" role="group" aria-label="Übersicht: Wo Exment installiert wird">
<div class="dg-row">
<div class="dg-group c-teal"><div class="dg-title"><i class="dg-i i-flag"></i>Erst einmal ausprobieren</div>
<div class="dg-node c-teal"><i class="dg-i i-window"></i><div class="dg-t"><b>Eigener Computer</b><span class="dg-chips"><span>Mit Befehlen</span></span><small>Für Entwicklung und Tests</small><small>Nötig: Windows oder Mac, XAMPP</small></div></div>
<div class="dg-node c-teal"><i class="dg-i i-box"></i><div class="dg-t"><b>Docker</b><span class="dg-chips"><span>Mit Befehlen</span></span><small>Für den Betrieb in Containern</small><small>Nötig: Docker</small></div></div>
</div>
<div class="dg-group c-blue"><div class="dg-title"><i class="dg-i i-globe"></i>Mit wenig Aufwand veröffentlichen</div>
<div class="dg-node c-blue"><i class="dg-i i-upload"></i><div class="dg-t"><b>Mietserver</b><span class="dg-chips"><span>Auch über den Bildschirm möglich</span></span><small>Gemeinsam nutzen, ohne einen Server aufzubauen</small><small>Nötig: ein Tarif mit passender PHP- und Datenbankversion</small></div></div>
</div>
</div>
<div class="dg-row">
<div class="dg-group c-violet"><div class="dg-title"><i class="dg-i i-server"></i>Auf eigenem Server</div>
<div class="dg-node c-violet"><i class="dg-i i-terminal"></i><div class="dg-t"><b>Linux</b><span class="dg-chips"><span>Mit Befehlen</span></span><small>Für alle, die Linux verwalten können</small><small>Nötig: Server, Administratorrechte</small></div></div>
<div class="dg-node c-violet"><i class="dg-i i-server"></i><div class="dg-t"><b>Windows Server</b><span class="dg-chips"><span>Mit Befehlen</span></span><small>Für alle, die Windows-Server kennen</small><small>Nötig: IIS, Administratorrechte</small></div></div>
</div>
<div class="dg-group c-amber"><div class="dg-title"><i class="dg-i i-cloud"></i>In der Cloud</div>
<div class="dg-node c-amber"><i class="dg-i i-server"></i><div class="dg-t"><b>AWS (ein Server)</b><span class="dg-chips"><span>Mit Befehlen</span></span><small>Für einen einfachen Anfang</small><small>Nötig: ein AWS-Konto</small></div></div>
<div class="dg-node c-amber"><i class="dg-i i-share"></i><div class="dg-t"><b>AWS (redundant)</b><span class="dg-chips"><span>Für Fortgeschrittene</span></span><small>Weiterarbeiten, auch wenn ein Server ausfällt</small><small>Nötig: AWS-Konto und Netzwerkkenntnisse</small></div></div>
<div class="dg-node c-amber"><i class="dg-i i-cloud"></i><div class="dg-t"><b>Azure</b><span class="dg-chips"><span>Für Fortgeschrittene</span></span><small>Für alle, die Azure nutzen</small><small>Nötig: ein Azure-Abonnement</small></div></div>
</div>
</div>
<figcaption>Wählen Sie nach Ihrem Ziel.<br>Die Anleitungen stehen direkt darunter</figcaption>
</figure>

Bereiten Sie den Webserver nach einer der folgenden Anleitungen vor.  
※Wenn Sie eine Umgebung mit PHP, Apache und MySQL für die Entwicklung ganz neu aufbauen, empfehlen wir XAMPP.  

- [Aufbau mit XAMPP (Entwicklungs- und Testumgebung) Windows](/de/install_xampp)  
→Wenn Sie Exment zuerst auf dem eigenen Computer ausprobieren möchten (Windows)

- [Aufbau mit XAMPP (Entwicklungs- und Testumgebung) Mac](/de/install_xampp_mac)  
→Wenn Sie Exment zuerst auf dem eigenen Computer ausprobieren möchten (Mac)

- [Aufbau auf einem Mietserver](/de/install_rental)  
→Wenn Sie Exment veröffentlichen und bequem auch mit anderen Mitgliedern und vom Smartphone aus nutzen möchten

- [Aufbau unter Linux (ausführliche Anleitung)](/de/install_centos_stream)  
→Wenn Sie Exment unter Linux installieren möchten  
 ※Wenn Sie mit Linux-Befehlen vertraut sind: [Kurzanleitung](/de/install_linux)

- [Aufbau unter IIS](/de/install_iis)  
→Die Schritte, um Exment unter IIS zu installieren

- [Aufbau auf AWS – Einzelserver](/de/install_aws_single)  
→Die Schritte, um Exment auf AWS mit einem einzelnen Server zu installieren

- [Aufbau auf AWS – redundant](/de/install_aws)  
→Die Schritte, um Exment auf AWS in einer redundanten Konfiguration zu installieren
- [Aufbau mit Azure Web Apps](/de/install_azure_web_apps)  
→Die Schritte, um Exment auf Azure zu installieren (für Fortgeschrittene)

- [Aufbau mit Docker](/de/install_docker)  
→Die Schritte, um Exment mit Docker zu betreiben



### Einstellung der Dateiberechtigungen

Im Projektordner von Exment braucht der Benutzer, unter dem der Webserver läuft (apache, www-data usw.), Schreibrechte für die folgenden Ordner und Dateien.  

| Art | Name der Datei / des Ordners | Funktion, die es braucht |
| ---- | ---- | ---- |
| Ordner | storage | Alle Funktionen |
| Ordner | bootstrap/cache | Alle Funktionen |
| Datei | .env | Einfache Installation, Wiederherstellung |
| Ordner | config | Einfache Installation, Wiederherstellung |
| Ordner | app | Einfache Installation |
| Ordner | public | Einfache Installation |
| Ordner | resources | Einfache Installation |

- Die Rechte für die einfache Installation sind nur während der Installation nötig. Wenn Sie die Rechte strenger setzen möchten, entfernen Sie nach der einfachen Installation die Schreibrechte der Ordner.

#### Automatisches Anlegen der Anfangsordner
- Die am Anfang nötige Ordnerstruktur können Sie auch mit dem folgenden Befehl automatisch anlegen.  
    - --user=(Benutzername. Ohne Angabe erscheint nach dem Start eine Eingabeaufforderung)
    - --group=(Gruppenname. Ohne Angabe erscheint nach dem Start eine Eingabeaufforderung)
    - --easy=(1, wenn Sie Exment mit der einfachen Installation installieren. Standard ist 0)
    - --easy_clear=(1, wenn Sie nach der einfachen Installation die Ordnerrechte auf die passenden Werte zurücksetzen möchten. Standard ist 0)

```
php artisan exment:setup-dir {--user=} {--group=} {--easy=0} {--easy_clear=0}

# Bei der manuellen Installation
php artisan exment:setup-dir --user=apache --group=apache
# Bei der einfachen Installation
php artisan exment:setup-dir --easy=1 --user=apache --group=apache
# Um nach der einfachen Installation die Ordnerrechte auf die eigentlichen Werte zurückzusetzen
php artisan exment:setup-dir --easy_clear=1 --user=apache --group=apache
```
※`apache` ist ein Beispiel. Ersetzen Sie es durch den Benutzernamen und den Gruppennamen, unter denen Ihr Webserver läuft.



## composer einrichten
Für Exment muss auf dem Webserver composer installiert sein. composer dient dazu, die Pakete zu installieren, die Exment braucht, und Exment zu aktualisieren.  
Wie Sie composer installieren, steht auf den folgenden Seiten.  
- [Offizielle Website](https://getcomposer.org/download/)
- [Erklärseite für Windows](https://weblabo.oscasierra.net/php-composer-windows-install/)
- [Erklärseite für Linux](https://weblabo.oscasierra.net/php-composer-centos-install/)
- [Erklärseite für Mac](https://weblabo.oscasierra.net/php-composer-macos-homebrew-install/)


## Datenbank
Als Datenbank für Exment brauchen Sie eine der folgenden.

- MySQL 8.0 oder höher
- MariaDB 10.11 oder höher
- SQL Server 13.0.0 oder höher (die automatische Sicherung und Wiederherstellung wird derzeit nicht unterstützt)

Bei MySQL und MariaDB muss `local_infile` auf dem Server ON sein (`local_infile=1` unter `[mysqld]` in my.cnf oder `SET GLOBAL local_infile=1;`). Die Wiederherstellung lädt die Daten der benutzerdefinierten Tabellen mit `LOAD DATA LOCAL INFILE`; bei MySQL 8 ist es standardmäßig OFF, und dann bricht die Wiederherstellung ab, bevor sie die Datenbank ändert. Die Client-Seite (PDO-Option `PDO::MYSQL_ATTR_LOCAL_INFILE`) schaltet Exment selbst ein. Siehe [MySQL](/de/install_mysql) und [Sicherung](/de/backup).

### Aufbau der Datenbankumgebung
- Wenn Sie noch keinen Datenbankserver haben, bereiten Sie ihn zuerst vor.  
Die Schritte stehen auf den folgenden Seiten.  
※Wenn er schon vorhanden ist, ist das nicht nötig.  

    - [MySQL](/de/install_mysql)
    - [SQL Server](/de/install_sqlserver)

### Datenbank anlegen

- Legen Sie in Ihrer Datenbank eine Datenbank für Exment an.  


## Installation der Anwendung
Wenn die Umgebung bereit ist, installieren Sie die Exment-Anwendung auf einem der beiden folgenden Wege.

1. **Einfache Installation**  
→Sie installieren nach den Hinweisen, die im Web-Bildschirm erscheinen. Die Schritte stehen unter [Einfache Installation](/de/quickstart_easy).

1. **Manuelle Installation**  
→Sie installieren von Hand mit Befehlen. Die Schritte stehen unter [Manuelle Installation](/de/quickstart_manual).


## Betriebsumgebung
### Server
- PHP 8.2 oder höher (`^8.2.0`). Ab Exment 7.0.0 ist PHP 8.2 oder höher nötig, passend zu den Anforderungen von Laravel 12.
    - <span class="red bold">Die Sicherheitsunterstützung von PHP 8.2 ist am 31. Dezember 2026 ausgelaufen.</span> Bitte aktualisieren Sie auf PHP 8.3 oder höher (8.4 empfohlen). Exment 7.3.x ist mit PHP 8.3 und 8.4 geprüft. Mit PHP 8.5 lässt sich 7.3.x nicht installieren.
    - Führen Sie nach dem Aktualisieren von PHP im Exment-Ordner `composer install` aus und prüfen Sie, ob die Bildschirme angezeigt werden.
    - Eine künftige Hauptversion wird voraussichtlich PHP 8.3 oder höher brauchen. Wählen Sie PHP 8.3 oder höher, wenn Sie einen neuen Server vorbereiten.
- Laravel12.X (ab Exment7.0.0 ist die Laravel-Version 12.X)
- ※Bei Exment v6.x: PHP 8.2 und Laravel10.X.
- Datenbank: eine der folgenden
    - MySQL 8.0 oder höher (der Support für MySQL 8.0 endete im April 2026; für einen neuen Server empfehlen wir MySQL 8.4)
    - MariaDB 10.11 oder höher
    - SQL Server 13.0.0 oder höher (SQL Server 2016 oder höher; der erweiterte Support für SQL Server 2016 endete am 14. Juli 2026, für einen neuen Server empfehlen wir eine neuere Version)
- Die PHP-Erweiterung gd (mit FreeType. `imagettftext` muss nutzbar sein): Sie wird für das PDF der Etiketten mit 2D-Barcode gebraucht. Ohne sie gibt es beim Erzeugen des Etiketten-PDF einen Fehler. Wie Sie das prüfen und installieren, steht unter [Einstellungen für 2D-Barcodes](/de/2d_barcode).

### Geprüfte Browser
- Google Chrome
- Microsoft Edge


### Empfohlene Einstellungen

| Einstellung | Empfohlener Wert | Name in php.ini |
| --- | --- | --- |
| Speicherlimit von PHP | 512MB oder mehr | `memory_limit` |
| Maximale Anzahl von POST-Parametern pro Anfrage | 10000 oder mehr | `max_input_vars` |
| Maximale Größe für Datei-Uploads | 10MB (mindestens 5MB) | `upload_max_filesize`, `post_max_size` |
| Zahl der Dateien, die beim Speichern auf einmal gesendet werden können | 100 (Standardwert von PHP: 20) | `max_file_uploads` |
| Zeitlimit | 180 Sekunden | `max_execution_time` |

Wie Sie die Werte ändern, steht unter [PHP-Einstellungen ändern](/de/additional_php_ini).


## Prüfung der Systemanforderungen

Ob der Server die Anforderungen von Exment erfüllt und ob die Einstellungswerte ausreichen, prüfen Sie am Bildschirm oder per Befehl.  

![Installationsbildschirm_Einstellungen](../img/quickstart/setting_windows4.png)  


### Wege der Prüfung
Sie können auf einem der folgenden Wege prüfen.

- Im Installationsbildschirm der [einfachen Installation](/de/quickstart_easy)
- Nach der Installation im [Bildschirm der Systemeinstellungen](/de/system_setting)
- Per Befehl („Per Befehl ausführen“ unten)

### Die Prüfpunkte im Einzelnen

#### Speicherlimit
Die Obergrenze des Speichers, den PHP beim Ausführen nutzen darf.    
Wie Sie den Wert ändern, steht unter [PHP-Einstellungen ändern](/de/additional_php_ini).

#### Maximale Anzahl von POST-Parametern pro Anfrage
Die Obergrenze für die Zahl der POST-Parameter, die PHP auf einmal annimmt. Einige Bildschirme senden beim Speichern viele Felder. Deshalb empfehlen wir, diese Obergrenze zu ändern.  
Wie Sie den Wert ändern, steht unter [PHP-Einstellungen ändern](/de/additional_php_ini).

#### Maximale Upload-Dateigröße
Die Obergrenze für die Größe der Dateien, die hochgeladen werden können. Die nötige Größe hängt von den Dateien ab, die Sie verwalten möchten.  
Wie Sie den Wert ändern, steht unter [PHP-Einstellungen ändern](/de/additional_php_ini).

#### Zeitlimit
Die Zahl der Sekunden, die auf eine Verarbeitung gewartet wird, bevor sie abgebrochen wird. Ist der Wert klein, können lange Verarbeitungen wie Sicherung und Import diese Zeit überschreiten.  
Wie Sie den Wert ändern, steht unter [PHP-Einstellungen ändern](/de/additional_php_ini).

#### Dateiberechtigungen
Es wird geprüft, ob die Dateiberechtigungen vorhanden sind, die Exment zum Betrieb braucht.  
Einzelheiten stehen oben unter [Einstellung der Dateiberechtigungen](/de/server?id=Einstellung-der-Dateiberechtigungen).


#### Composer-Installation
Es wird geprüft, ob Composer, das für die Aktualisierung von Exment gebraucht wird, auf dem Webserver installiert ist.  
※Manchmal erscheint eine Warnung, obwohl composer installiert ist. Gründe sind zum Beispiel: Für den Benutzer, unter dem der Webserver läuft, ist der Pfad zu composer nicht gesetzt, oder die Rechte reichen nicht.  
Wenn composer richtig installiert ist und der Benutzer, der tatsächlich aktualisiert, es ausführen kann, ignorieren Sie diese Warnung.  
※Um den Pfad zu composer zu setzen, versuchen Sie den Abschnitt zum Setzen des composer-Pfads unter [Fehlerbehebung](/de/troubleshooting).



#### Sicherung/Wiederherstellung
Es wird geprüft, ob der Server für Sicherung und Wiederherstellung eingerichtet ist.  
※Bei einem Fehler lesen Sie unter [Fehlerbehebung](/de/troubleshooting) den Abschnitt zu fehlgeschlagener Sicherung und Wiederherstellung.  
※Mit SQL Server erscheint immer eine Warnung. Sicherung und Wiederherstellung müssen von Hand erfolgen. Die Schritte stehen unter [Sicherung und Wiederherstellung mit SQL Server](/de/backup_sqlserver).


### Anzeige des Ergebnisses
#### Normal
Ein grünes Häkchen erscheint.

![Installationsbildschirm_Einstellungen](../img/quickstart/setting_require1.png)  

Wenn Sie auf die Zeile klicken, erscheinen die Einzelheiten.

![Installationsbildschirm_Einstellungen](../img/quickstart/setting_require2.png)  

#### Warnung
Ein gelbes Warnzeichen erscheint. Es ist ein Punkt, dessen Einstellung wir empfehlen, oder ein Punkt, bei dem Sie in der Nutzung etwas beachten müssen.

![Installationsbildschirm_Einstellungen](../img/quickstart/setting_require3.png)  

#### Fehler
Ein rotes Kreuz erscheint. Die Einstellung muss geändert werden.

![Installationsbildschirm_Einstellungen](../img/quickstart/setting_require4.png)  


### Per Befehl ausführen

Auch mit dem folgenden Befehl prüfen Sie die Systemanforderungen.

```
php artisan exment:checkrequire
```

[←Zurück zur Übersicht der Installation](/de/quickstart)
