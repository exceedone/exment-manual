# Expertenmodus
Dieser Modus schaltet feinere Einstellungen für Personen frei, die sich mit dem System gut auskennen.  
Im Expertenmodus sind die folgenden Einstellungen möglich.

- Bei einer benutzerdefinierten Spalte vom Typ „Einzeiliger Text“: Prüfung der Eingabe mit einem regulären Ausdruck
- Die Einstellung [„Über die Oberfläche nicht änderbar“](/de/table) in den Einstellungen der benutzerdefinierten Tabelle
- Einstellung mit Parameterspalten in den [Einstellungen des Überschriftenformats](/de/table) der Einstellungen der benutzerdefinierten Tabelle

### Einrichtung 
- Fügen Sie der .env-Datei den folgenden Inhalt hinzu und speichern Sie.

~~~
EXMENT_EXPART_MODE=true
~~~

- Führen Sie im Exment-Ordner `php artisan config:cache` aus. Bis dahin wird die Änderung nicht wirksam. Näheres steht unter [Änderung übernehmen](/de/config?id=Änderung-übernehmen).

- Dadurch werden die oben genannten Einstellungen auf Seiten wie „Einstellungen der benutzerdefinierten Tabelle“ und „Einstellungen der benutzerdefinierten Spalten“ angezeigt.


[←Zurück zur Liste der zusätzlichen Einstellungen](/de/quickstart_more)
