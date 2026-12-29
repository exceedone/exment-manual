# Sicherung/Wiederherstellung (SQL Server)
Hier steht, wie Sie die Daten von Exment von Hand sichern und wiederherstellen (in den früheren Zustand zurückbringen), wenn Sie SQL Server als Datenbank verwenden.  

## Überblick
Wenn Sie SQL Server verwenden, sind Sicherung und Wiederherstellung über den Bildschirm von Exment nicht möglich. Erledigen Sie die folgenden 2 Dinge von Hand.

| Gegenstand | Methode |
| ---- | ---- |
| Datenbank | Sie sichern und stellen wieder her mit Microsoft SQL Server Management Studio (SSMS) |
| Dateien (die 4 unten) | Sie speichern die Ordner als Ganzes an einem anderen Ort, zum Beispiel mit dem Explorer. Bei Bedarf legen Sie sie zurück |

- Plugin-Dateien
- Anhänge
- Log-Dateien
- Einstellungsdateien

<figure class="dg" data-dg="bsql_what" role="group" aria-label="Was Sie bei SQL Server sichern">
<div class="dg-row">
<div class="dg-group c-blue"><div class="dg-title"><i class="dg-i i-data"></i>1. Datenbank</div>
<div class="dg-node c-blue"><i class="dg-i i-window"></i><div class="dg-t"><b>Mit SSMS sichern</b><small>Im Bildschirm von Exment nicht möglich</small></div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-node c-green"><i class="dg-i i-file"></i><div class="dg-t"><b>.bak-Datei</b><small>Prüfen, ob sie erstellt wurde</small></div></div>
</div>
<div class="dg-group c-violet"><div class="dg-title"><i class="dg-i i-folder"></i>2. Dateien</div>
<div class="dg-node c-violet"><i class="dg-i i-folder"></i><div class="dg-t"><b>Ganze Ordner kopieren</b><small>Anhänge, Plugins</small><small>Logs, Einstellungen, .env</small></div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-node c-green"><i class="dg-i i-download"></i><div class="dg-t"><b>Anderer Ordner oder externes Medium</b><small>Mit dem Explorer oder Ähnlichem</small></div></div>
</div>
</div>
<div class="dg-foot box">Anhänge und Plugins gehören zu den Daten in der Datenbank. Sichern Sie beides zum selben Zeitpunkt.</div>
<figcaption>Sie brauchen beides: Datenbank und Dateien</figcaption>
</figure>

## Datenbank sichern
Dies sind die Schritte für eine Sicherung von SQL Server.  
Führen Sie sie aus, wann Sie möchten.  

- Starten Sie Microsoft SQL Server Management Studio (SSMS).  
**※Melden Sie sich unbedingt mit einem Mitglied an, das die Serverrolle sysadmin, die Datenbankrolle db_owner oder die Datenbankrolle db_backupoperator hat.**
![Sicherungsbildschirm](../img/backup/sqlserver1.png)  

- Klicken Sie mit der rechten Maustaste auf die Datenbank, die Sie sichern möchten, und wählen Sie Tasks → Sichern.  
![Sicherungsbildschirm](../img/backup/sqlserver2.png)  

- Wählen Sie im Bildschirm „Datenbank sichern“ die Einstellung „Sicherungstyp: Vollständig“ und klicken Sie beim Sicherungsziel auf Hinzufügen.  
![Sicherungsbildschirm](../img/backup/sqlserver3.png)  

- Der Dialog zur Auswahl des Sicherungsziels erscheint. Legen Sie einen beliebigen Ordner und Dateinamen fest und klicken Sie auf die Schaltfläche OK.  
![Sicherungsbildschirm](../img/backup/sqlserver4.png)  

- Kehren Sie zum Bildschirm „Datenbank sichern“ zurück und klicken Sie auf die Schaltfläche OK. Die Sicherung beginnt. Wenn sie fertig ist, erscheint eine Meldung.   
![Sicherungsbildschirm](../img/backup/sqlserver5.png)  

- Prüfen Sie, dass am festgelegten Sicherungsziel die Sicherungsdatei (.bak) entstanden ist.

## Die einzelnen Dateien sichern
Die folgenden Dateien liegen in festen Ordnern auf dem Server. Speichern Sie die Ordner als Ganzes in einem anderen Ordner oder auf einem externen Datenträger, zum Beispiel mit dem Explorer.
  
~~~
Plugin-Dateien       : (Stammverzeichnis des Projekts)/storage/app/plugins
Anhänge              : (Stammverzeichnis des Projekts)/storage/app/admin
Archivdateien        : (Stammverzeichnis des Projekts)/storage/app/data_archive (bei Verwendung von [Datenarchiv])
Log-Dateien          : (Stammverzeichnis des Projekts)/storage/logs
Einstellungsdateien  : (Stammverzeichnis des Projekts)/config
.env-Datei           : (Stammverzeichnis des Projekts)/.env
~~~
    
**※Die Datei .env enthält wichtige Einstellungen von Laravel. Wir empfehlen, sie zu sichern. Ersetzen Sie sie bei der Wiederherstellung aber nicht einfach unverändert**.

## Datenbank wiederherstellen

<figure class="dg" data-dg="bsql_restore" role="group" aria-label="Reihenfolge der Wiederherstellung">
<div class="dg-row">
<div class="dg-node c-red h main"><i class="dg-n corner">1</i><i class="dg-i i-data"></i><div class="dg-t"><b>Aktuellen Stand sichern</b><small>Datenbank und Dateien, unter anderem Namen</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-amber h"><i class="dg-n corner">2</i><i class="dg-i i-check"></i><div class="dg-t"><b>Name und Datum der Datei prüfen</b><small>Und dass niemand Exment verwendet</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-blue h"><i class="dg-n corner">3</i><i class="dg-i i-restore"></i><div class="dg-t"><b>Datenbank wieder&shy;herstellen</b><small>Mit SSMS</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-violet h"><i class="dg-n corner">4</i><i class="dg-i i-folder"></i><div class="dg-t"><b>Dateien zurückkopieren</b><small>Vom selben Zeitpunkt</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-green h"><i class="dg-n corner">5</i><i class="dg-i i-update"></i><div class="dg-t"><b>Bei anderer Version aktualisieren</b><small>php artisan exment:update</small></div></div>
</div>
<div class="dg-row">
<div class="dg-node c-green h"><i class="dg-i i-check"></i><div class="dg-t"><b>Log-Dateien unter anderem Namen speichern</b><span class="dg-chips"><span>Richtig</span></span><small>Die aktuellen Logs bleiben erhalten</small></div></div>
<div class="dg-node c-red h"><i class="dg-i i-warn"></i><div class="dg-t"><b>.env unverändert ersetzen</b><span class="dg-chips"><span>Vermeiden</span></span><small>Sie enthält wichtige Einstellungen</small></div></div>
</div>
<figcaption>Beim Wiederherstellen gehen Daten verloren, die nach der Sicherung eingegeben wurden. Beginnen Sie immer mit Schritt 1</figcaption>
</figure>

Dies sind die Schritte, um eine Sicherung von SQL Server zurückzuspielen.  
Prüfen Sie vorher unbedingt, dass kein Benutzer Exment verwendet.  

<span class="red bold">Bei der Wiederherstellung werden die aktuellen Daten durch die Daten zum Zeitpunkt der Sicherung ersetzt. Daten, die nach der Sicherung eingegeben oder geändert wurden, gehen verloren.</span>

Tun Sie vor der Wiederherstellung Folgendes.

1. **Sichern Sie den aktuellen Stand.** Speichern Sie sowohl die [Datenbank](?id=datenbank-sichern) als auch die [einzelnen Dateien](?id=die-einzelnen-dateien-sichern) wie oben beschrieben unter einem anderen Namen. Falls etwas nicht klappt, können Sie damit den aktuellen Stand wiederherstellen.
2. **Prüfen Sie Name und Datum der Sicherungsdatei und den Namen der Zieldatenbank.**

- Starten Sie Microsoft SQL Server Management Studio (SSMS).  
**※Melden Sie sich unbedingt mit einem Mitglied an, das die Serverrolle sysadmin oder dbcreator hat, oder als Besitzer der Datenbank (dbo).**
![Sicherungsbildschirm](../img/backup/sqlserver1.png)  

- Klicken Sie mit der rechten Maustaste auf die Datenbank, die Sie wiederherstellen möchten, und wählen Sie Tasks → Wiederherstellen → Datenbank.  
![Sicherungsbildschirm](../img/backup/sqlserver6.png)  

- Wählen Sie im Bildschirm „Datenbank wiederherstellen“ die Einstellung „Quelle: Medium“ und klicken Sie auf „...“. Der Dialog zur Auswahl der Sicherungsmedien öffnet sich.  
![Sicherungsbildschirm](../img/backup/sqlserver7.png)  

- Wenn Sie auf die Schaltfläche Hinzufügen klicken, erscheint der Dialog zum Suchen der Sicherungsdatei. Wählen Sie die Sicherungsdatei, die Sie zurückspielen möchten, und klicken Sie auf OK.  
![Sicherungsbildschirm](../img/backup/sqlserver8.png)  

- Prüfen Sie, dass die gewählte Datei im Dialog zur Auswahl der Sicherungsmedien hinzugekommen ist, und klicken Sie noch einmal auf OK.  
![Sicherungsbildschirm](../img/backup/sqlserver9.png)  

- Sie kehren zum Bildschirm „Datenbank wiederherstellen“ zurück. Wählen Sie „Seite auswählen: Optionen“ und öffnen Sie die Registerkarte Optionen. Setzen Sie die Häkchen bei „Wiederherstellungsoptionen: Vorhandene Datenbank überschreiben“ und bei „Serververbindungen: Bestehende Verbindungen mit der Zieldatenbank schließen“ und klicken Sie auf OK.  
![Sicherungsbildschirm](../img/backup/sqlserver10.png)  

- Wenn die Wiederherstellung fertig ist, erscheint eine Meldung.  
![Sicherungsbildschirm](../img/backup/sqlserver11.png)  


### Hinweise zur Wiederherstellung
- Wenn die Version von Exment bei der Sicherung und die jetzt installierte Version von Exment verschieden sind, müssen Sie die Datenbank nach der Wiederherstellung auf den neuesten Stand bringen.  
Beispiel: Version bei der Sicherung: v1.1.6, aktuelle Version: v1.2.0  →Die Datenbank muss auf den neuesten Stand gebracht werden  
Führen Sie in diesem Fall nach der Wiederherstellung den folgenden Befehl aus.  

~~~
php artisan exment:update
~~~
    
**※Eine Datenbank, die mit einer neueren Version von Exment gesichert wurde, lässt sich nicht in einer älteren Version von Exment wiederherstellen**.


## Die einzelnen Dateien wiederherstellen
Legen Sie die gespeicherten Dateien als ganze Ordner zurück, zum Beispiel mit dem Explorer.  

- Plugin-Dateien und Anhänge hängen mit den Daten der Datenbank zusammen. Stellen Sie die Dateien, die zur selben Zeit gesichert wurden, zusammen mit der Datenbank wieder her.
- Log-Dateien sollten Sie nicht einfach überschreiben. Wir empfehlen, sie unter einem anderen Namen im selben Ordner zu speichern.
- Wenn Sie auf einem anderen Server wiederherstellen, setzen Sie `APP_KEY` in dessen `.env` auf denselben Wert wie in der bisherigen `.env`. Wenn Sie die Spaltenverschlüsselung verwenden, übernehmen Sie auch `DATA_ENCRYPTION_KEYS`. Mit anderen Werten sind verschlüsselte Daten nicht lesbar.
  
~~~
Plugin-Dateien       : (Stammverzeichnis des Projekts)/storage/app/plugins
Anhänge              : (Stammverzeichnis des Projekts)/storage/app/admin
Archivdateien        : (Stammverzeichnis des Projekts)/storage/app/data_archive (bei Verwendung von [Datenarchiv])
Log-Dateien          : (Stammverzeichnis des Projekts)/storage/logs
Einstellungsdateien  : (Stammverzeichnis des Projekts)/config
~~~

## Verwenden Sie das Datenarchiv nicht (SQL Server)
In der jetzigen Version lassen sich Daten, die mit [Datenarchiv] gespeichert wurden, nicht wiederherstellen, wenn die Datenbank SQL Server ist. **Verwenden Sie das Archiv nicht, bis eine korrigierte Version erscheint.** Die Daten sind weiterhin in den Archivdateien, auch wenn "Die Archivdatei ist nicht vorhanden." angezeigt wird. Wir planen, dies in einer späteren Version zu beheben. Nach der Aktualisierung auf die korrigierte Version lassen sich die Daten aus den vorhandenen Archivdateien wiederherstellen.

- Leeren Sie bei allen Quellen die Tage unter "Automatisch archivieren (älter als Tage)" und klicken Sie auf [Speichern]. Für die Daten einer Tabelle öffnen Sie in der Liste [Einstellungen ändern], leeren dort die Tage und klicken auf [Speichern]. Solange Tage eingetragen sind, wird jede Nacht archiviert.
- Bewahren Sie vorhandene Archive auf und legen Sie sie auch nicht in den Papierkorb ([In den Papierkorb]). Für Archive, die schon dort sind, klicken Sie vor dem Tag unter "Endgültig gelöscht am" auf [Aus dem Papierkorb holen].
- Kopieren Sie bei der Sicherung auch den Ordner der Archivdateien (`storage/app/data_archive`).
