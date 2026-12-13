# Inhalt von Anhängen durchsuchen
Macht auch den **Text in** den Anhängen von Daten und den Dateien von Dateispalten durchsuchbar.  
So finden Sie zum Beispiel über Wörter in einem Excel-Angebot oder einem Word-Protokoll die Daten, an die die Datei angehängt ist.

※Diese Funktion ist ab Exment v8.0.0 verfügbar.

Es gibt zwei Arten der Suche. Beide werden mit derselben einen Einstellung genutzt.

|Art|Wann sie genutzt wird|
|---|---|
|[Mit Meilisearch suchen](#mit-meilisearch-suchen)|Wenn die [Volltextsuchmaschine (Meilisearch)](/de/additional_meilisearch) genutzt wird. Schnell, und der Text rund um den Treffer wird auch gezeigt.|
|[Mit der Datenbank suchen](#mit-der-datenbank-suchen)|Wenn Meilisearch nicht genutzt wird. Der Text wird in der Datenbank von Exment gespeichert und mit der üblichen Suche gefunden.|


## Einstellung
1. Melden Sie sich als Systemadministrator an und öffnen Sie „Einstellungen: System“ → „Meilisearch-Einstellungen (Volltextsuche)“ (die URL ist `/meili_setting`). Stellen Sie es auf dieser Seite ein, auch wenn Sie Meilisearch nicht nutzen.
2. Setzen Sie „Auch den Inhalt der Anhänge durchsuchen“ auf „JA“ und drücken Sie [Speichern].

![Auch den Inhalt der Anhänge durchsuchen](../ja/img/meilisearch/meili_file_text1.png)

- Wird umgeschaltet und Meilisearch genutzt, werden die Indizes aller Tabellen neu erstellt.
- Hat der Server kein Werkzeug zum Lesen von PDFs, erscheint unter der Einstellung ein Hinweis ([Lesbare Dateien](#lesbare-dateien)).
- Wird mit der Datenbank gesucht und ist die Datenbank nicht MySQL, erscheint unter der Einstellung der Hinweis, dass „mit LIKE gesucht wird und es bei viel Text langsam wird“ ([Mit der Datenbank suchen](#mit-der-datenbank-suchen)).
- Wird mit der Datenbank gesucht, lesen Sie die Dateien, die schon vor dem Einschalten angehängt waren, mit [Vorhandene Dateien einlesen] unten auf der Seite ein ([Vorhandene Dateien einlesen](#vorhandene-dateien-einlesen)).

### Eine Queue ist nötig
Der Text der Dateien wird getrennt von der Verarbeitung der Seiten in einer Queue gelesen. Nach dem Anhängen einer Datei dauert es etwas, bis sie bei der Suche gefunden wird.

- Eine Queue („QUEUE_CONNECTION“ z. B. auf database) und ein Queue-Worker sind nötig. Einzelheiten unter [Verzögerte Ausführung der Benachrichtigungen](/de/additional_queue).
- Auf Mietservern, auf denen keine dauerhaft laufenden Programme möglich sind, lassen Sie es nur per cron laufen (siehe „AWS und Mietserver“ in [Volltextsuchmaschine (Meilisearch) verwenden](/de/additional_meilisearch)).


## Lesbare Dateien
|Datei|Wie sie gelesen wird|
|---|---|
|Text (txt, csv, tsv, md, log, json, xml, html, yml, ini, sql, rtf usw.)|Wird so gelesen, wie er ist (auch Shift_JIS).|
|Word, Excel, PowerPoint (docx, xlsx, pptx sowie docm, xlsm, pptm mit Makros)|Der Text darin wird gelesen. Bei Word auch Kopf- und Fußzeilen, Fußnoten und Kommentare, bei PowerPoint auch die Notizen.|
|OpenDocument (odt, ods, odp)|Der Text darin wird gelesen.|
|PDF|Nur gelesen, wenn der Server „poppler-utils“ (pdftotext) hat.|
|Bilder, PDFs ohne Text (gescannte)|Nur gelesen, wenn das OCR-Werkzeug „tesseract“ installiert und sein Ort in `.env` eingetragen ist (Tabelle unten). Das dauert.|

Um PDFs zu lesen, installieren Sie poppler-utils auf dem Server (z. B. `sudo apt install poppler-utils` unter Ubuntu, `sudo dnf install poppler-utils` unter RHEL-basierten Systemen). Liegt es nicht in `/usr/bin` oder `/usr/local/bin`, tragen Sie seinen Ort in `.env` ein.

|.env|Inhalt|
|---|---|
|EXMENT_FILE_SERVER_PDFTOTEXT_PATH|Der Ort von pdftotext. Wenn leer, wird `/usr/bin/pdftotext` und `/usr/local/bin/pdftotext` gesucht.|
|EXMENT_FILE_SERVER_OCR_PATH|Der Ort von tesseract. OCR wird nur ausgeführt, wenn er eingetragen ist.|
|EXMENT_FILE_SERVER_OCR_LANG|Die Sprache der OCR. Standard ist `jpn+eng` (Japanisch und Englisch). tesseract braucht die Daten dieser Sprache.|
|EXMENT_FILE_SERVER_OCR_MAX_PAGES|Die höchste Seitenzahl eines PDFs für OCR. Standard ist 10.|

### Grenzen
|Element|Grenze|
|---|---|
|Dateien eines Datensatzes|20 Dateien|
|Größe einer Datei|10 MB (größere Dateien werden nicht gelesen)|
|Text eines Datensatzes|insgesamt 100.000 Zeichen|


## Wer es findet
- Die Suche zeigt nur die Daten, die die Person sehen darf, wie die übliche Suche.
- Ist eine Dateispalte für die Person nicht sichtbar eingestellt (Spaltenberechtigungen usw.), findet sie die Daten nicht über den Inhalt ihrer Dateien.


## Mit Meilisearch suchen
Ist „Globale Suche über Meilisearch aktivieren“ auf JA, wird der Text der Dateien in den Index von Meilisearch aufgenommen und dort gesucht.

- Die Suche in der Suchleiste oben zeigt auch die Daten, die über den Inhalt einer Datei getroffen werden. Das Ergebnis zeigt den Text rund um die getroffenen Wörter (bei Japanisch etwa 40 Zeichen davor und 80 Zeichen danach).
- Auch schon vorhandene Anhänge werden beim Neuerstellen des Index gelesen.


## Mit der Datenbank suchen
Wird Meilisearch nicht genutzt („Globale Suche über Meilisearch aktivieren“ ist NEIN), wird der gelesene Text in der Datenbank von Exment (Tabelle `file_texts`) gespeichert und mit der üblichen Suche gefunden. Ein Meilisearch-Server ist nicht nötig.

- Die Suchleiste oben und die Suche auf der Listenseite der Daten zeigen auch die Daten, die über den Inhalt einer Datei getroffen werden.
- Wie gesucht wird, hängt von der Datenbank ab.

|Datenbank|Wie gesucht wird|
|---|---|
|MySQL|Mit einem Volltextindex (ngram). Er findet Wörter auch in Text ohne Leerzeichen zwischen den Wörtern, etwa Japanisch.|
|MariaDB, SQL Server usw.|Mit LIKE (ein Teil des Texts ist gleich). Bei viel Text in den Dateien wird die Suche langsam. Auf der Einstellungsseite erscheint ein Hinweis.|

- Nach dem Einschalten angehängte oder ersetzte Dateien werden automatisch gelesen. Dateien, die schon vor dem Einschalten angehängt waren, lesen Sie mit „[Vorhandene Dateien einlesen](#vorhandene-dateien-einlesen)“ unten ein.
- Wird eine Datei oder werden Daten gelöscht, wird auch der gespeicherte Text gelöscht.

### Vorhandene Dateien einlesen
Der Inhalt von Dateien, die schon vor dem Einschalten angehängt waren, ist so nicht durchsuchbar. Lesen Sie sie mit „Vorhandene Dateien einlesen“ unten auf der Seite „Meilisearch-Einstellungen (Volltextsuche)“ ein.

![Vorhandene Dateien einlesen](../ja/img/meilisearch/meili_file_text_backfill1.png)

1. Drücken Sie [Vorhandene Dateien einlesen] und in der Bestätigung [OK].
2. Zuerst werden 200 Dateien (20 Dateien, wenn die Queue „sync“ ist) eingelesen. Der Rest wird nach und nach alle 5 Minuten vom cron des [Aufgabenplans](/de/additional_task_schedule) eingelesen.
3. „Dateien mit gelesenem Inhalt: ○ / ○“ zeigt den Fortschritt. Während des Einlesens steht „(Wird eingelesen. Geht alle fünf Minuten weiter.)“ da.

- Bricht es unterwegs ab, geht es beim nächsten Mal dort weiter. Dateien, deren Inhalt schon gelesen ist, werden nicht erneut gelesen.
- Es erscheint in der Liste der [geplanten Aufgaben](/de/scheduled_jobs) als „Suche: Inhalt vorhandener Anhänge einlesen“. Es läuft nur während des Einlesens.
- Bei vielen Dateien können Sie es auch mit einem Befehl auf einmal voranbringen.

```
php artisan exment:file-text-backfill --restart --all
```

|Option|Inhalt|
|---|---|
|(keine)|Bringt nur eine Runde (200 Dateien) voran.|
|--limit=Zahl|Ändert die Zahl der Dateien je Runde.|
|--all|Läuft bis zum Ende weiter.|
|--restart|Beginnt wieder bei der ersten Datei (Dateien, deren Inhalt schon gelesen ist, werden übersprungen).|
|--stop|Stoppt das Einlesen alle 5 Minuten.|

※Der Befehl stellt das Einlesen der Dateien in die Queue. Gelesen werden sie vom Queue-Worker (oder beim Betrieb nur per cron).  
※Wird mit Meilisearch gesucht, erscheint diese Schaltfläche nicht. Die vorhandenen Dateien werden beim Neuerstellen des Index gelesen.
- Ist „EXMENT_SEARCH_DOCUMENT“ true, lassen sich Anhänge auch über ihre **Namen** finden (eine frühere Funktion). Die Suche im Inhalt arbeitet davon getrennt.
