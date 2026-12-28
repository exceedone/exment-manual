# Geheime Werte, die im Vorgangsprotokoll geblieben sind
Im „Vorgangsprotokoll“ älterer Versionen von Exment können noch geheime Werte stehen, die hätten maskiert werden sollen. Diese Seite erklärt, was dort stehen kann und was zu tun ist. Sie richtet sich an Systemadministratoren.

Sehen können diese Werte Systemadministratoren, die die Seite „Vorgangsprotokoll“ öffnen können, und Personen, die die Datenbank oder eine Sicherungsdatei öffnen können. **Auf einer Website, auf der „Rollenverwaltung verwenden“ ausgeschaltet ist, sehen alle angemeldeten Benutzer die Menüeinträge für Administratoren. Auch das Vorgangsprotokoll können alle sehen.** Nach dem Update werden geheime Werte in neuen Einträgen maskiert. Wer die Seite öffnen kann, ändert sich nicht. Ohne Rollenverwaltung bleiben die alten Einträge deshalb für alle sichtbar, bis Sie sie löschen. Wir empfehlen, „Rollenverwaltung verwenden“ einzuschalten.

## Welche Websites betroffen sind
| Version | Was dort stehen kann |
|---|---|
| 6.2 und älter | Alles unter „6.2 und älter“ weiter unten |
| 7.0, 7.1, 7.2 | „7.0 bis 7.2“ weiter unten |
| 7.3.0 bis 7.3.13 | Websites, auf denen „Eingaben in den Protokollen behalten“ eingeschaltet war: die Webhook-URL der Benachrichtigungseinstellungen (seit 7.3.14 maskiert) |
| 7.3 | Websites, die „Eingaben in den Protokollen behalten“ eingeschaltet und die Liste der maskierten Namen (`operation_log.mask_columns`) gekürzt haben: die aus der Liste entfernten geheimen Werte |
| Websites, die von einer älteren Version aktualisiert wurden | Die Einträge von vor dem Update enthalten, was die damalige Version gespeichert hat |

Nach dem Update auf v6.2.24, v7.0.10, v7.1.7, v7.2.19 oder v7.3.22 enthalten neue Einträge die oben genannten Werte nicht mehr.

### 6.2 und älter
- **Unverändert gespeichert**
    - Geheime Werte, die in den Systemeinstellungen, den Anmeldeeinstellungen, den Plugins, den API-Einstellungen und den Benachrichtigungseinstellungen gespeichert wurden: das E-Mail-Passwort, der private Schlüssel von SAML, die geheimen Werte von OAuth und reCAPTCHA, Passwörter und Schlüssel der Datenbank oder der API eines Plugins, der geheime Wert der API-Einstellungen, Webhook-URLs
    - Websites, die die API verwenden: der geheime Client-Wert (client_secret) und der API-Schlüssel, die andere Systeme bei jedem Abruf eines Tokens senden
- **Teilweise gespeichert**: ein Teil des Passworts von Personen, deren Passwort ein doppeltes Anführungszeichen (") enthält, beim Anmelden (auch bei Tippfehlern) oder beim Ändern des Passworts. Passwörter ohne doppeltes Anführungszeichen wurden nicht gespeichert.

### 7.0 bis 7.2
- Auch bei den Anfangseinstellungen: die Webhook-URL der Benachrichtigungseinstellungen
- Nur auf Websites, die `operation_log.mask_columns` oder `operation_log.mask_columns_by_uri` in `config/exment.php` gekürzt haben: die aus der Liste entfernten geheimen Werte (das E-Mail-Passwort, der Schlüssel der CRUD-API eines Plugins, der private Schlüssel von SAML, die geheimen Werte von OAuth und reCAPTCHA, die beim Abruf eines API-Tokens gesendeten geheimen Werte usw.)

## Was zu tun ist, in dieser Reihenfolge
### 1. Zuerst aktualisieren
Aktualisieren Sie auf die neueste Version Ihrer Versionsreihe ([Update](/de/update)). **Wenn Sie einen geheimen Wert vor dem Update ändern, gelangt der neue Wert wieder in das Protokoll.**

### 2. Geheime Werte erneuern
Erneuern Sie von den oben genannten Werten diejenigen, die Sie verwenden.

- Wenn Sie einen geheimen Wert oder einen Schlüssel der API ändern, ändern Sie ihn gleichzeitig in den Systemen, die ihn verwenden. Sonst können sie keine Verbindung mehr herstellen.
- Lassen Sie sich die Webhook-URL vom Dienst, der die Benachrichtigungen empfängt, neu ausstellen.
- Wenn Sie den Schlüssel von SAML ändern, ändert sich auch die Registrierung beim Identitätsanbieter (zum Beispiel Entra ID). Bis beide zusammenpassen, kann sich unter Umständen niemand anmelden. Vereinbaren Sie mit dem Administrator des Identitätsanbieters einen Zeitpunkt und ändern Sie beides gemeinsam.

### 3. Benutzer informieren (Websites, die 6.2 oder älter verwendet haben)
Senden Sie eine Mitteilung wie die folgende. Niemand muss jemandem sein Passwort nennen.

> Wenn Ihr Passwort ein doppeltes Anführungszeichen (") enthält, ändern Sie es bitte. Wenn Sie dasselbe Passwort für einen anderen Dienst verwenden, ändern Sie es bitte auch dort.

### 4. Das alte Vorgangsprotokoll löschen
**Websites, die v7.2.18, v7.1.6, v7.0.9, v6.2.23 oder älter mit ausgeschalteter Rollenverwaltung verwendet haben: Bevor Sie löschen**, sehen Sie nach, ob jemand Unerwartetes eine Sicherung heruntergeladen hat. Auf der Seite „Vorgangsprotokoll“ ([So öffnen Sie sie](/de/logs?id=so-sehen-sie-das-protokoll-an)) können noch Zeilen stehen, deren Pfad `backup/download` enthält. Eine solche Zeile ist ein Hinweis darauf, wer wann eine Sicherung heruntergeladen hat. **Fehlt eine solche Zeile, beweist das aber nicht, dass niemand eine Sicherung heruntergeladen hat.** Ohne Rollenverwaltung können alle Benutzer das Vorgangsprotokoll löschen, und automatisch gelöschte Zeilen fehlen ebenfalls. Wenn Sie Bedenken haben, führen Sie oben „2. Geheime Werte erneuern“ aus. Nach dem Löschen lässt es sich nicht mehr feststellen.

<span class="red bold">Das Vorgangsprotokoll zeigt, wer wann was getan hat. Wenn Ihr Unternehmen es braucht, zum Beispiel für eine Prüfung, fragen Sie vor dem Löschen die zuständige Person.</span> Wenn Sie es behalten möchten, exportieren Sie es vorher und bewahren Sie die Kopie an einem verschlossenen Ort auf (die Kopie enthält dieselben Werte).

**Mit dem Befehl (ab 6.2.10, ab 7.0.0)**

~~~
php artisan exment:log-clear --force
~~~

Der Befehl löscht **alle** Einträge des Vorgangsprotokolls, auch die des heutigen Tages. Einmal direkt nach dem Update genügt.

**Auf der Seite (wenn Sie keine Befehle verwenden können; ab 6.2.10, ab 7.0.0)**

Damit werden alle Vorgangsprotokolle bis einschließlich vorgestern gelöscht, nicht nur die Einträge mit geheimen Werten. Bewahrt Ihre Website sie lange auf, exportieren Sie sie vorher.

1. Notieren Sie auf der Seite „Vorgangsprotokoll“ unter „Vorgangsprotokolle automatisch löschen“ die jetzigen Einstellungen. Ist die Funktion ausgeschaltet, sind die anderen Felder nicht zu sehen: Notieren Sie, dass sie ausgeschaltet war, und schalten Sie sie ein. Die Felder erscheinen; notieren Sie „Aufbewahrungsdauer der Protokolle (Tage)“ und die übrigen (noch nicht speichern).
2. Schalten Sie „Vorgangsprotokolle automatisch löschen“ ein und stellen Sie die „Aufbewahrungsdauer der Protokolle (Tage)“ auf 1. Leeren Sie „Ausführungswochentag“, „Ausführungsmonat“, „Ausführungstag“, „Ausführungsstunde“ und „Ausführungsminute“, und speichern Sie (ist ein Feld ausgefüllt, läuft das Löschen nur zu einer passenden Zeit). Ein ausgefülltes Feld wird mit dem „×“ rechts geleert und zeigt dann „Alle“.
3. Prüfen Sie zwei Tage nach dem Update, ob die Einträge bis zum Tag des Updates verschwunden sind.
4. Stellen Sie die notierten Einstellungen wieder her. War die Funktion ausgeschaltet, speichern Sie in zwei Schritten: (1) Lassen Sie sie eingeschaltet, setzen Sie „Aufbewahrungsdauer der Protokolle (Tage)“ auf die notierte Zahl zurück, und speichern Sie. (2) Schalten Sie „Vorgangsprotokolle automatisch löschen“ aus, und speichern Sie. Schalten Sie sie nur aus, bleibt die Zahl der Tage bei 1, und beim nächsten Einschalten werden alte Einträge gelöscht.

Das automatische Löschen erfolgt, wenn `php artisan schedule:run` in cron zur Minute 0 einer Stunde läuft. Auf Websites, deren cron nicht zur Minute 0 läuft (zum Beispiel nur zur Minute 15), wird nichts gelöscht. Klicken Sie dann auf der Seite „Vorgangsprotokoll“ auf „Filter“, geben Sie bei „Erstellt am“ sowohl einen Anfangstag als auch den Tag des Updates ein, und klicken Sie auf „Suche“. Setzen Sie das Häkchen oben in der Tabelle, klicken Sie rechts neben „… Einträge ausgewählt“ auf „▼“, wählen Sie „Chargenlöschung“, und klicken Sie auf „Bestätigen“. Gelöscht werden jeweils nur die Einträge der angezeigten Seite. Wiederholen Sie das, bis keine mehr übrig sind.

Verwenden Sie auf einer 7.3-Website mit „Manipulationserkennung für Protokolle“ die „Chargenlöschung“ nicht. Die gelöschten Zeilen werden als „Gelöscht“ gefunden, und die Administratoren werden jede Nacht benachrichtigt. Verwenden Sie den Befehl oben, oder lassen Sie cron auch zur Minute 0 jeder Stunde laufen, und verwenden Sie „Vorgangsprotokolle automatisch löschen“. Kommen nach einer Chargenlöschung bereits Benachrichtigungen, hören sie auf, sobald einer dieser beiden Wege die Einträge bis zum Datum der gelöschten Zeilen gelöscht hat.

**Nur einen Teil der Einträge (wenn Sie direkt in MySQL arbeiten können)**

Damit löschen Sie nur die Einträge der Seiten, die geheime Werte enthalten können. Geben Sie den Zeitpunkt des Updates so an, wie die Seite „Vorgangsprotokoll“ Zeiten anzeigt. Lassen Sie auf Websites, deren URLs kein `admin` enthalten, `admin/` weg.

~~~sql
-- 1. Zuerst eine Sicherung erstellen (und sie danach sicher löschen)
-- 2. Zählen
SELECT COUNT(*) FROM admin_operation_log
WHERE method <> 'GET' AND created_at < '(Zeitpunkt des Updates)'
AND (path LIKE 'admin/system%' OR path LIKE 'admin/login_setting%' OR path LIKE 'admin/plugin%' OR path LIKE 'admin/api_setting%' OR path LIKE 'admin/notify%' OR path LIKE 'admin/workflow/%/notify%' OR path LIKE 'admin/formpublic/%' OR path LIKE 'admin/oauth/%' OR path LIKE 'admin/meili_setting%');
-- 3. Mit derselben Bedingung löschen
DELETE FROM admin_operation_log
WHERE method <> 'GET' AND created_at < '(Zeitpunkt des Updates)'
AND (path LIKE 'admin/system%' OR path LIKE 'admin/login_setting%' OR path LIKE 'admin/plugin%' OR path LIKE 'admin/api_setting%' OR path LIKE 'admin/notify%' OR path LIKE 'admin/workflow/%/notify%' OR path LIKE 'admin/formpublic/%' OR path LIKE 'admin/oauth/%' OR path LIKE 'admin/meili_setting%');
~~~

- In den Einträgen von 6.2 und älter steht ein Teil der Passwörter mit doppeltem Anführungszeichen auch in den Zeilen der Anmeldeseite und der Benutzerseiten. Um auch diese zu löschen, führen Sie den Befehl ohne `AND (path LIKE ...)` aus: Dann werden alle Zeilen außer GET gelöscht.
- Auf einer 7.3-Website mit „Manipulationserkennung für Protokolle“ führt das Löschen von Zeilen mit SQL jede Nacht zu einer Benachrichtigung der Administratoren. Verwenden Sie stattdessen den Befehl oben.

**7.3-Websites, die das Archiv der „Protokollverwaltung“ verwenden**

Die gelöschten Einträge kommen in die Dateien des Archivs (`storage/app/log_archive/operation_log/` oder das eingestellte S3). Löschen Sie auch diese Dateien oder verschieben Sie sie an einen Ort, den nur wenige Personen öffnen können. Es gibt eine Datei pro Monat; wenn Sie eine Datei löschen, verschwinden also auch die anderen Einträge dieses Monats.

### 5. Sicherungen durchsehen
Die Sicherungsdateien enthalten dieselben Werte. Löschen Sie die, die Sie nicht brauchen. Prüfen Sie bei den anderen, wo sie liegen und wer sie öffnen kann.

Wenn Sie das Vorgangsprotokoll über die API oder durch Exporte an einem anderen Ort sammeln, löschen Sie auch diese Kopien oder verschieben Sie sie an einen Ort, den nur wenige Personen öffnen können.

## Häufige Fragen
**F. Kann ich das alte Protokoll behalten, wenn die geheimen Werte erneuert sind?**  
A. Bei einem erneuerten geheimen Wert ist der Wert im alten Protokoll nicht mehr brauchbar. Bedenken Sie bei der Entscheidung zwei Dinge: Es können Teile von Passwörtern darin stehen, und manche Personen verwenden dasselbe Passwort für andere Dienste.

**F. Maskiert das Update auch die alten Einträge?**  
A. Nein. Die alten Einträge ändern sich nicht. Sie stehen auch in den Sicherungen, deshalb ist das Erneuern der geheimen Werte am wichtigsten.
