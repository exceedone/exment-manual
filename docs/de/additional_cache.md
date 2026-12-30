# Cache aktivieren
Stammdaten wie die Einstellungen werden in den Cache gelegt (ein Verfahren, bei dem Daten vorübergehend gespeichert und danach von dort verwendet werden).  
Die Zahl der Zugriffe auf die Datenbank sinkt. Je nach Umgebung kann Exment dadurch schneller werden.

In den Cache kommen vor allem die folgenden Daten.

- Systemeinstellungen
- Benutzerdefinierte Tabellen
- Benutzerdefinierte Spalten
- Formulareinstellungen
- Ansichtseinstellungen
- Workflow-Einstellungen
- Ob eine Verbindung zur Datenbank möglich ist
- Sonstige Stammdaten

### Einrichtung 
- Fügen Sie der .env-Datei den folgenden Inhalt hinzu und speichern Sie.

~~~
EXMENT_USE_CACHE=true
~~~

- Führen Sie im Exment-Ordner `php artisan config:cache` aus. Bis dahin wird die Änderung nicht wirksam. Näheres steht unter [Änderung übernehmen](/de/config?id=Änderung-übernehmen).

### Wenn Sie den Cache löschen möchten 
- Der Cache wird regelmäßig aktualisiert. Wenn Sie ihn sofort löschen möchten, führen Sie den folgenden Befehl aus.

~~~
php artisan cache:clear
~~~

- Ab v7.2.3 gibt es auch „php artisan exment:cache-clear“. Dieser Befehl löscht nur den Cache von Exment. Verwenden Sie ihn, wenn Exment auf mehreren Servern läuft oder wenn die Datenbank von außerhalb von Exment geändert wurde. Der Cache aller Server wird erneuert.


[←Zurück zur Liste der zusätzlichen Einstellungen](/de/quickstart_more)
