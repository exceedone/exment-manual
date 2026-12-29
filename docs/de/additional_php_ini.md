# PHP-Einstellungswerte ändern

Hier steht, wie Sie die Einstellungswerte von PHP ändern. Sie können die folgenden 5 Werte ändern.

| Einstellung | Was sich durch die Änderung ändert |
| ---- | ---- |
| Maximale Größe für den Datei-Upload ändern | Die Größe der Dateien, die sich im Bildschirm hochladen lassen, ändert sich |
| Speichermenge ändern | Die Menge an Speicher, die Exment (PHP) verwendet, ändert sich |
| Timeout-Zeit ändern | Lang dauernde Verarbeitungen brechen seltener mittendrin ab |
| Maximale Anzahl pro POST | Auch Bildschirme mit vielen Feldern lassen sich speichern |
| Zahl der Dateien pro Speichervorgang | Auch bei Formularen mit vielen Dateien werden alle Dateien gespeichert |

Wie Sie die Werte ändern, steht unten unter „[Einstellung](/de/additional_php_ini?id=Einstellung)“.


<figure class="dg" data-dg="phpini_which" role="group" aria-label="Einstellung nach dem Problem auswählen">
<div class="dg-row">
<div class="dg-node c-amber h"><i class="dg-i i-upload"></i><div class="dg-t"><b>Große Dateien lassen sich nicht hochladen</b><span class="dg-chips"><span>upload_max_filesize und post_max_size</span></span><small>Grenze für eine Datei und für die ganze Übertragung</small></div></div>
<div class="dg-node c-amber h"><i class="dg-i i-clock"></i><div class="dg-t"><b>Import oder Sicherung bricht mittendrin ab</b><span class="dg-chips"><span>max_execution_time</span></span><small>Zeit, nach der eine Verarbeitung abgebrochen wird</small></div></div>
</div>
<div class="dg-row">
<div class="dg-node c-amber h"><i class="dg-i i-form"></i><div class="dg-t"><b>Bildschirme mit vielen Feldern werden nicht richtig gespeichert</b><span class="dg-chips"><span>max_input_vars</span></span><small>Zahl der Felder, die auf einmal gesendet werden können</small></div></div>
<div class="dg-node c-amber h"><i class="dg-i i-file"></i><div class="dg-t"><b>Von vielen angehängten Dateien werden einige nicht gespeichert</b><span class="dg-chips"><span>max_file_uploads</span></span><small>Zahl der Dateien pro Speichervorgang. Der Standardwert ist 20</small></div></div>
</div>
<div class="dg-row">
<div class="dg-node c-amber h"><i class="dg-i i-server"></i><div class="dg-t"><b>PHP soll mehr Speicher verwenden</b><span class="dg-chips"><span>memory_limit</span></span><small>Ein zu großer Wert kann den Server beeinträchtigen</small></div></div>
</div>
<figcaption>Ändern Sie nur die Einstellung, die zum Problem passt. Starten Sie danach den Server neu</figcaption>
</figure>

#### Maximale Größe für den Datei-Upload ändern
Exment hat eine Funktion, mit der Sie im Bildschirm Dateien hochladen.  
Für die Größe der Dateien, die sich hochladen lassen, gibt es je Server eine Obergrenze.  
(Die anfängliche Obergrenze hängt vom Server ab, auf dem Sie installiert haben.)  

#### Speichermenge ändern
Sie ändern die Menge an Speicher, die Exment (PHP) verwendet.  
Je größer die Speichermenge ist, desto schneller wird die Verarbeitung, oder es lässt sich mehr auf einmal ausführen. Ist sie aber zu groß, kann das den Betrieb des Servers beeinträchtigen.

#### Timeout-Zeit ändern
Sie ändern die Timeout-Zeit von PHP (die Zeit, nach der eine Verarbeitung abgebrochen wird).  
Mit einer längeren Zeit laufen lang dauernde Funktionen wie Import, Export und Sicherung zuverlässiger.  
※Für lang dauernde Funktionen ist im Code von Exment von Anfang an eine Verarbeitung enthalten, die die Timeout-Zeit verlängert. Je nach Umgebung wirkt diese Verarbeitung aber nicht. Nehmen Sie diese Einstellung vor, wenn häufig ein Timeout auftritt.

#### Maximale Anzahl pro POST
Sie legen die Obergrenze für die Anzahl der Felder fest, die sich mit einem POST senden lassen (die aus einem Bildschirm gesendet werden können).  
Wenn in einem Bildschirm zur Dateneingabe die Anzahl der Felder die Obergrenze überschreitet, funktioniert er manchmal nicht richtig.  
※Vor allem in den folgenden Bildschirmen kann ein Fehler auftreten, weil die Obergrenze nicht reicht.  

- In den Verwendungseinstellungen des Workflows, wenn es viele Tabellen und viele Workflows gibt
- Im Bildschirm „Einstellungen für benutzerdefinierte Formulare“, wenn sehr viele Spalten eingetragen werden
- Im Eingabebildschirm für benutzerdefinierte Daten, wenn es sehr viele Felder gibt

#### Zahl der Dateien pro Speichervorgang
Sie legen fest, wie viele Dateien sich mit einem Speichervorgang senden lassen (`max_file_uploads`).
Der Standardwert von PHP ist 20. Werden bei einem Speichervorgang mehr als 20 Dateien gesendet, nimmt PHP die Dateien ab der 21. nicht an, und sie werden nicht gespeichert.
Wenn Sie in einem Formular mit vielen Dateispalten oder mit vielen Detailzeilen (untergeordnete Tabelle) mit Dateien viele Dateien auf einmal anhängen, setzen Sie diesen Wert höher (zum Beispiel 100).
※Die Dateien eines Speichervorgangs müssen zusammen in `post_max_size` unter „Maximale Größe für den Datei-Upload ändern“ passen.




## Einstellung
Nehmen Sie die Einstellung mit Methode 1 oder Methode 2 vor.


<figure class="dg" data-dg="phpini_way" role="group" aria-label="So wählen Sie die Methode">
<div class="dg-row">
<div class="dg-group c-green"><div class="dg-title"><i class="dg-i i-file"></i>Methode 1: php.ini</div>
<div class="dg-node c-green main"><i class="dg-i i-server"></i><div class="dg-t"><b>Einstellungsdatei von PHP ändern</b><small>Für Server mit PHP-FPM o. Ä. diese Methode verwenden</small></div></div>
</div>
<div class="dg-group c-gray"><div class="dg-title"><i class="dg-i i-file"></i>Methode 2: public/.htaccess</div>
<div class="dg-node c-gray"><i class="dg-i i-server"></i><div class="dg-t"><b>Nur wenn Apache PHP als Modul ausführt</b><small>Bei mod_php</small></div></div>
<div class="dg-node c-red"><i class="dg-i i-warn"></i><div class="dg-t"><b>Mit PHP-FPM o. Ä. kann ein Fehler 500 auftreten</b><span class="dg-chips"><span>Vermeiden</span></span><small>Die hinzugefügten Zeilen wieder löschen</small></div></div>
</div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-blue h main"><i class="dg-i i-update"></i><div class="dg-t"><b>Server neu starten</b><small>Bei beiden Methoden der letzte Schritt</small></div></div>
</div>
<figcaption>Verwenden Sie eine der beiden Methoden</figcaption>
</figure>

### Methode 1: php.ini ändern

1. Öffnen Sie die Datei „php.ini“ in dem Ordner, in dem PHP installiert ist. ※Der Ort der Datei php.ini hängt von der Umgebung ab.

2. Ändern Sie in der Datei php.ini die folgenden Werte. ※Meist stehen dort schon Zahlen. Überschreiben Sie dann die Zahlen.

~~~
; Maximale Größe für den Datei-Upload ändern
;Maximal erlaubte Größe der POST-Daten
post_max_size=20M
;Maximal erlaubte Größe für den Upload 1 Datei
upload_max_filesize=20M


; Speichermenge ändern
; Bei Änderung auf 512M
memory_limit=512M


; Timeout-Zeit ändern
;Bei Änderung auf 240 Sekunden
max_execution_time=240


; Zahl der Dateien pro Speichervorgang ändern
;Bei Änderung auf 100
max_file_uploads=100


; Maximale Anzahl pro POST ändern
;Bei Änderung auf 10000
max_input_vars=10000
~~~

`memory_limit=-1` und `max_execution_time=0` bedeuten „unbegrenzt“. Das empfehlen wir nicht, weil ein einzelner Vorgang den ganzen Server lahmlegen kann.

3. Starten Sie den Server neu.


### Methode 2: Datei .htaccess ändern
Diese Methode funktioniert nur, wenn Apache PHP als Modul (mod_php) ausführt. Läuft PHP mit PHP-FPM o. Ä., kann ein Fehler 500 auftreten; verwenden Sie dann Methode 1. Erscheint ein Fehler 500, löschen Sie die hinzugefügten Zeilen.

1. Öffnen Sie die Datei „public/.htaccess“ in dem Ordner, in dem Exment installiert ist.

2. Fügen Sie die folgenden Werte hinzu.

~~~
### Maximale Größe für den Datei-Upload ändern
#Maximal erlaubte Größe der POST-Daten
php_value post_max_size 20M
#Maximal erlaubte Größe für den Upload 1 Datei
php_value upload_max_filesize 20M


### Speichermenge ändern
# Bei Änderung auf 512M
php_value memory_limit 512M


### Timeout-Zeit ändern
#Bei Änderung auf 240 Sekunden
php_value max_execution_time 240


### Zahl der Dateien pro Speichervorgang ändern
#Bei Änderung auf 100
php_value max_file_uploads 100


### Maximale Anzahl pro POST ändern
#Bei Änderung auf 10000
php_value max_input_vars 10000
~~~

3. Starten Sie den Server neu.

## Empfohlene Einstellung für den Produktivbetrieb

Setzen Sie in der php.ini eines Produktivservers den folgenden Wert (die php.ini für den Produktivbetrieb, die PHP mitbringt, php.ini-production, hat ihn bereits).

~~~
zend.exception_ignore_args = On
~~~

Dann enthält das Fehlerprotokoll (Stacktraces) keine Werte, die an Funktionen übergeben wurden, etwa Passwörter.

[←Zurück zur Liste der zusätzlichen Einstellungen](/de/quickstart_more)
