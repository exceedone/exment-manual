# (Für Fortgeschrittene) Automatisches Update
Mit dieser Einstellung wird Exment automatisch aktualisiert, wenn eine neue Version erscheint.  
Sie registrieren auf dem Server eine Verarbeitung, die jeden Tag zu einer festen Zeit läuft (eine regelmäßige Update-Verarbeitung).

- Wie das normale Update geht und bis zu welcher Version aktualisiert wird, lesen Sie unter [Update](/de/update).

## Funktionsweise des automatischen Updates
Die registrierte Verarbeitung macht jedes Mal Folgendes.

- Sie führt die Web-API aus und holt die Angaben zur neuesten Version von Exment (1)
- Sie holt die Version des installierten Exment (2)
- Wenn (1) neuer ist als (2), führt sie das Update-Skript aus
- Wenn (2) eine Version ist, die mit „dev“ beginnt, wird kein Update ausgeführt

## Einrichtung
Die Schritte sind bei Linux und Windows verschieden.

| Server | Wo Sie nachsehen | Was Sie verwenden |
|---|---|---|
| Linux (einschließlich Sakura Internet und XServer) | Einrichtung (Linux) | Update-Skript, ExmentAutoUpdate.bash, jq, cron |
| Windows | Einrichtung (Windows) | Update-Skript (von Hand starten) |

### Einrichtung (Linux)
**(1) Das Update-Skript ablegen**

Laden Sie das [Update-Skript](/de/update) herunter und legen Sie es in den Projektordner von Exment.  
Laden Sie je nach Umgebung die folgende Datei herunter.

- Bei Sakura Internet : ExmentUpdateLinuxSakura.sh
- Bei XServer : ExmentUpdateLinuxXserver.sh
- In allen anderen Fällen : ExmentUpdateLinux.sh

> Die Shell-Datei für das Update wurde aktualisiert. Bitte sehen Sie unter [Update](/de/update) nach und tauschen Sie die Datei aus.  
Prüfen Sie, ob in der 2. Zeile der Shell-Datei die Version „v1.4.0“ oder höher steht (ab v1.4.0 wird die Datenbank auch auf einer Produktivseite ohne Halt aktualisiert; siehe [If you update automatically](/update_auto_force), Englisch). Für Exment 6.2, 7.0 und 7.1 verwenden Sie „v1.4.1“ oder höher. Für Windows ist es `v1.4.2` oder höher.

**(2) Das Skript für die Update-Prüfung herunterladen**

Führen Sie die folgenden Befehle im Stammverzeichnis des Exment-Projekts aus.

~~~
wget https://exment.net/downloads/cmd/ExmentAutoUpdate.bash
chmod 775 ExmentAutoUpdate.bash
~~~

**(3) „jq“ installieren**

Es wird die Bibliothek „jq“ verwendet. Prüfen Sie mit dem folgenden Befehl, ob der Befehl „jq“ installiert ist.

```
jq --help
```

- Wenn eine Meldung wie „Befehl nicht gefunden“ erscheint, ist der Befehl jq nicht installiert.  
Installieren Sie den Befehl jq so, wie es in der [offiziellen Dokumentation](https://stedolan.github.io/jq/download/) steht.

**(4) Den Ort von composer in das Update-Skript schreiben**

Suchen Sie den Pfad von composer. Führen Sie den folgenden Befehl in einem beliebigen Pfad aus und kopieren Sie das Ergebnis.

```
which composer
# Beispiel für das Ergebnis
# /home/xxx/usr/local/bin/composer
```

Bearbeiten Sie die heruntergeladene Datei ExmentUpdateLinux.sh (oder ExmentUpdateLinuxSakura.sh, ExmentUpdateLinuxXserver.sh).  
Ändern Sie den Wert von composer_path in der Datei auf das Ergebnis von „which composer“.

```
# composer_path=''
# Wie folgt ändern
composer_path='/home/xxx/usr/local/bin/composer'
```

**(5) In cron registrieren**

Führen Sie den folgenden Befehl aus.

~~~
crontab -e
~~~

Der Bildschirm für die Cron-Einstellungen erscheint. Schreiben Sie den folgenden Inhalt hinein.

~~~

###Den folgenden Eintrag hinzufügen
(Minute der Ausführung) (Stunde der Ausführung) * * * cd /(Stammverzeichnis von Exment); bash ExmentAutoUpdate.bash >> storage/logs/ExmentAutoUpdate.log 2>&1
# Beispiel: Exment unter dem Pfad /var/www/exment jeden Tag um 3:00 ausführen
0 3 * * * cd /var/www/exment; bash ExmentAutoUpdate.bash >> storage/logs/ExmentAutoUpdate.log  2>&1
~~~


#### Bei XServer zusätzlich Folgendes ausführen

- Führen Sie den folgenden Befehl aus und suchen Sie den HOME-Pfad.

```
echo $HOME
# Beispiel für das Ergebnis
# /home/xxx
```

- Bearbeiten Sie danach die heruntergeladene Datei ExmentUpdateLinuxXserver.sh.  
Ändern Sie den Wert von home_path auf das Ergebnis von „echo $HOME“.

```
# home_path=''
# Wie folgt ändern. Am Ende kein „/“ anhängen
home_path='/home/xxx'
```


#### Einrichtung abgeschlossen
- Damit läuft ExmentAutoUpdate.bash jeden Tag zu einer festen Zeit. Wenn es eine neuere Version gibt, wird automatisch aktualisiert.
- Das Ausführungsprotokoll des automatischen Updates bleibt in storage/logs/ExmentAutoUpdate.log erhalten.
- Prüfen Sie am Morgen nach einem automatischen Update das Protokoll und die [Version von Exment](/de/update?id=1-die-aktuelle-version-prüfen). Falls etwas nicht geklappt hat, folgen Sie den Schritten unter [Zur Version vor der Aktualisierung zurückkehren](/de/update?id=zur-version-vor-der-aktualisierung-zurückkehren).




### Einrichtung (Windows)
Für Windows gibt es keine Datei für den automatischen Start. Führen Sie die Aktualisierung bitte wie folgt von Hand aus.

1. Laden Sie das [Update-Skript ExmentUpdateWindows.bat](https://exment.net/downloads/cmd/ExmentUpdateWindows.bat) herunter und legen Sie es in den Projektordner von Exment.

2. Wechseln Sie in der Eingabeaufforderung in den Projektordner von Exment und führen Sie `ExmentUpdateWindows.bat` aus. Einzelheiten finden Sie unter [Update](/de/update).

> Wenn Sie früher ExmentAutoUpdate.exe in der Aufgabenplanung registriert haben, stoppen Sie bitte diese Aufgabe. ExmentAutoUpdate.exe findet neue Versionen möglicherweise nicht (es prüft eine alte Adresse).
