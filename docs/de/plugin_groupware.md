# Groupware (offizielles Plugin)
„Groupware“ ist ein **offizielles Plugin** für Exment mit Groupware-Funktionen. Es ist kostenlos.  
Diese Seite richtet sich an Systemadministratoren, die Groupware installieren und einrichten, und an Benutzer, die Webmail, Office, Chat und Kalender nutzen. Zurzeit gibt es diese Funktionen:

- **Webmail**: ein E-Mail-Programm im Browser, ähnlich wie Outlook oder Gmail
- **Office**: Dateien von Word (.docx), Excel (.xlsx) und PowerPoint (.pptx) mit einem Office ansehen und bearbeiten, das im Browser läuft ([ibisOffice](https://github.com/ibisjp/ibis-office) der ibis inc.)
- **Chat**: in Gruppenräumen und Räumen für zwei Personen sprechen. Auch Sprachanrufe mit bis zu 4 Personen (in der Funktionsverwaltung einschalten)
- **Kalender**: eigene Termine und die anderer Personen und Organisationen ansehen, eigene anlegen. Auch Räume und Geräte lassen sich buchen (in der Funktionsverwaltung einschalten)
- **Kalenderverknüpfungen**: den eigenen Kalender als ICS exportieren. Andere Kalender (ICS-URL, Google Kalender, Kalender von Microsoft 365) einlesen

- Quellcode und Beschreibung: [exceedone/exment-plugins (groupware)](https://github.com/exceedone/exment-plugins/tree/main/groupware)
- Lizenz: GPL-3.0 (wie Exment). ibisOffice steht unter AGPL-3.0-only ([Lizenz von ibisOffice](/de/plugin_groupware?id=lizenz-von-ibisoffice)).
- Name in der Plugin-Liste: Exment Plugin Groupware. Der interne Name ist `ExmentGroupware`, die URL ist `/plugins/exment_groupware`.

<!-- Screenshots: Webmail (../ja/img/plugin_groupware/gw_mail.png) und eine in Office geöffnete Datei (../ja/img/plugin_groupware/gw_office.png). Werden später ergänzt -->

## Webmail
Exment hat keinen eigenen Mailserver. Wie Outlook verbindet es sich über **IMAP** (Empfang) und **SMTP** (Versand) mit dem Mailserver, den Ihre Firma schon nutzt. Die E-Mails bleiben auf dem Server. Sie können Webmail deshalb neben Outlook oder der E-Mail-App des Smartphones verwenden. Exment kopiert keine E-Mails zu sich.

- Ordner, Liste (neueste zuerst, 50 pro Seite), Lesebereich, Suche (Betreff, Absender, Empfänger, Text. Auch Japanisch), Filter für ungelesen und markiert, Markierung, Verschieben (auch durch Ziehen in einen Ordner), Spam, Löschen in den Papierkorb, Ordner anlegen
- Neue E-Mail, Antworten, Allen antworten, Weiterleiten (mit Anhängen), Cc/Bcc, Anhänge (bis 25 MB pro E-Mail), einfache Formatierung, Signatur, Entwürfe. Senden mit `Ctrl+Enter`
- Eine Person kann mehrere Konten nutzen. Die Zahl der ungelesenen E-Mails im Posteingang wird jede Minute geprüft.
- Japanische E-Mails (ISO-2022-JP, Shift_JIS) lassen sich direkt anzeigen.

| Dienst | Anmeldung | Server |
| --- | --- | --- |
| Xserver | Passwort (Benutzername ist die E-Mail-Adresse) | `sv****.xserver.jp`, IMAP 993 / SMTP 465 (SSL) |
| KAGOYA | Passwort (Benutzername ist der Name des E-Mail-Kontos) | IMAP `m***.kagoya.net` 993, SMTP `smtp.kagoya.net` 465 (SSL) |
| Microsoft 365 | Anmeldung bei Microsoft (OAuth 2.0) | `outlook.office365.com` 993, `smtp.office365.com` 587 (STARTTLS) |
| Gmail, Google Workspace | Anmeldung bei Google (OAuth 2.0) oder App-Passwort | `imap.gmail.com` 993, `smtp.gmail.com` 465 |
| Andere | Passwort | Jeder IMAP- und SMTP-Server |

### Microsoft 365 und Google verwenden
Ein Systemadministrator registriert einmal eine App und trägt die Angaben in den Einstellungen des Plugins ein („Administratoreinstellungen“ → „Plugin“ → „Exment Plugin Groupware“ → „Einstellungen“). Auf der Einstellungsseite steht die Umleitungs-URI, die Sie bei der Registrierung verwenden (`…/plugins/exment_groupware/mail/oauth/callback`).

- Microsoft: Legen Sie im Azure-Portal unter „App-Registrierungen“ eine Web-App an. Nötig sind die delegierten Berechtigungen `IMAP.AccessAsUser.All` und `SMTP.Send` von Office 365 Exchange Online sowie `offline_access openid email profile`. Außerdem muss der Administrator des Mandanten die SMTP-Authentifizierung (SMTP AUTH) für den Benutzer erlaubt haben.
- Google: Legen Sie in der Google Cloud Console eine OAuth-Client-ID (Webanwendung) an. Der Scope ist `https://mail.google.com/`. Bei einem Google Workspace für den internen Gebrauch ist keine Prüfung durch Google nötig, wenn Sie die App als „Intern“ anlegen.

### Verwendung
1. Öffnen Sie im linken Menü „E-Mail“ (oder `/plugins/exment_groupware/mail`).
2. Klicken Sie auf „Konto hinzufügen“ und wählen Sie den Dienst.
3. Bei Xserver, KAGOYA und anderen geben Sie das Passwort ein. Bei Microsoft 365 und Google klicken Sie auf „Anmelden“ und melden sich auf der jeweiligen Seite an.

### Sicherheit
- Passwörter und Token werden mit dem Schlüssel der Anwendung (`APP_KEY`) verschlüsselt gespeichert.
- Bei HTML-E-Mails entfernt der Server gefährliche Teile. Die E-Mail wird in einem Rahmen angezeigt, in dem keine Skripte laufen. Externe Bilder werden erst geladen, wenn Sie auf „Bilder anzeigen“ klicken.
- Verbinden lässt sich nur mit den E-Mail-Ports von Adressen im Internet. Für einen Mailserver im Firmennetz schaltet der Administrator in den Einstellungen „Mailserver im internen Netzwerk zulassen“ ein.

## Office
### Dateien der Dateifreigabe
Wenn Sie in der [Dateifreigabe](/de/file_server) eine Word-, Excel- oder PowerPoint-Datei anzeigen, erscheint die Schaltfläche „In Office öffnen“.

- Ein Klick öffnet den Editor in einem neuen Tab. Beim **Speichern** entsteht eine neue Version der Datei (die vorige Version bleibt im Versionsverlauf).
- Solange die Datei zum Bearbeiten geöffnet ist, ist sie **ausgecheckt**, und andere können sie nicht ändern. Beim Schließen des Editors wird sie eingecheckt. Für Personen, die nur ansehen dürfen, und bei Dateien, die jemand anderes ausgecheckt hat, öffnet sich die Datei schreibgeschützt.
- Wenn während der Bearbeitung jemand anderes gespeichert hat, wird das Speichern abgelehnt. Es geht also nichts durch Überschreiben verloren.
- Wenn auf dem Server kein LibreOffice vorhanden ist, wird der Editor schreibgeschützt in den Vorschaubereich der Dateiseite eingebettet. **LibreOffice ist nicht nötig** (ibisOffice läuft im Browser).
- Mit der Schaltfläche zum Schließen (× oben rechts) wird die Datei eingecheckt, und der Editor wird beendet. Ein Tab, der mit „In Office öffnen“ geöffnet wurde, wird geschlossen. Sonst kehren Sie zur Dateiseite zurück (ab 0.4.4). In der Vorschau gibt es keine Schaltfläche zum Schließen.
- **Leere Dateien** (0 Byte, zum Beispiel unter Windows mit „新規作成 → Word 文書“ (Neu → Word-Dokument) angelegt) öffnen sich als neues Dokument der Art, die zur Dateiendung passt (docx, xlsx, pptx). Beim Speichern wird daraus ein echtes Dokument mit diesem Namen (ab 0.4.4. Davor öffneten sie sich als Tabellenkalkulation).

### Anhänge von Daten
Auch Word-, Excel- und PowerPoint-Dateien, die an Daten angehängt sind, lassen sich im Office im Browser ansehen (zum Beispiel Aufgaben, Wiki und Projektdateien der Projektverwaltung). Das geht auch ohne Dateifreigabe.

- Ansehen kann nur, wer die Datei herunterladen darf.
- Wer die Daten bearbeiten darf, sieht „Bearbeiten“. Beim Speichern wird der Inhalt des Anhangs erneuert, die URL bleibt gleich. An den Daten bleibt ein Kommentar mit der Person, die bearbeitet hat, und einem Link zum vorigen Inhalt.
- Ab Exment v7.2.1 bleibt der vorige Inhalt als „ältere Version“ des Anhangs („Version n“) erhalten ([Ersetzen und ältere Versionen](/de/data_details)). Pro Anhang sind es höchstens 10 (`EXMENT_DOCUMENT_VERSION_LIMIT`). Darüber hinaus werden die ältesten gelöscht. Wird der Anhang gelöscht, werden sie mit gelöscht.
- In älteren Versionen von Exment bleibt der vorige Inhalt als eigene Datei erhalten und lässt sich nur über den Link im Kommentar öffnen. Diese Datei wird nicht gelöscht, wenn der Anhang gelöscht wird.
- Bearbeiten lassen sich nur Anhänge (Werte von Dateispalten nicht). Auf Websites mit `EXMENT_FILE_DELETE_USERONLY` gleich `true` darf das nur die Person, die die Datei hochgeladen hat. Gespeichert werden können bis zu 50 MB (oder die Upload-Grenze von Exment, wenn sie kleiner ist).

## Chat
Sie sprechen in Gruppenräumen und Räumen für zwei Personen. Am Anfang ist der Chat nicht in Gebrauch. Wenn Sie unter „Administratoreinstellungen“ → „Funktionsverwaltung“ **Chat** einschalten, öffnen Sie ihn über „Chat“ im Menü.

### Für welche Unternehmen
- Unternehmen, die interne Absprachen einfacher als per E-Mail und innerhalb von Exment erledigen möchten. Unternehmen, die ihre Daten nicht bei einem externen Chatdienst ablegen möchten.

### Was es kann
- **Räume**: Bei einem Gruppenraum legt die Person, die ihn angelegt hat (der Besitzer), Name und Mitglieder fest. Jeder kann ihn verlassen. Zwischen zwei Personen gibt es genau einen Raum für zwei.
- **Nachrichten**: Zeilenumbrüche, `code`, **Fettdruck**, Links. `@Name` wird für diese Person hervorgehoben, in Gruppen gibt es auch `@全員` (alle). Senden mit Ctrl+Enter.
- **Dateien**: anhängen oder einfügen (bis zu 10, je bis 25 MB). Öffnen können sie nur die Mitglieder des Raums.
- **Gelesen und ungelesen**: Unter Ihren Nachrichten steht „gelesen von n“, in der Liste der Räume die Zahl der ungelesenen Nachrichten.
- **Hinweise**: Bei Nachrichten im Raum für zwei und bei Nachrichten mit Ihrem Namen (oder `@全員`) läutet die Glocke. Wenn die Projektverwaltung (ExmentPM) installiert ist, wird nach deren Einstellung „Benachrichtigungen“ auch per E-Mail oder Teams gesendet. Mit „Benachrichtigungen ausschalten“ schalten Sie die Hinweise eines Raums aus.
- **Aufbewahrung**: Der Besitzer eines Raums legt fest, wie lange Nachrichten aufbewahrt werden (30 Tage bis 5 Jahre oder unbegrenzt). Ältere Nachrichten löscht die Batchverarbeitung des Plugins alle 5 Minuten, samt Dateien.
- **Anrufe**: Wenn Sie in der Funktionsverwaltung **Anrufe** einschalten, können Sie mit [Anruf] im Raum Sprachanrufe mit bis zu 4 Personen führen. Kamera und Bildschirmfreigabe gehen auch. Die Browser werden direkt miteinander verbunden (WebRTC, verschlüsselt), aufgezeichnet wird nicht. Auch aus einem Termin im Kalender können Sie im Raum der Teilnehmer des Termins einen Anruf starten.

### Ablauf und Berechtigungen
- Neue Nachrichten werden alle 3 Sekunden geprüft, solange Sie die Seite ansehen, in einem anderen Tab alle 30 Sekunden. Nach 30 Minuten ohne Aktivität hört die Prüfung auf. Ein neuer Server ist nicht nötig (es funktioniert auch bei Exment SaaS).
- Einen Raum können nur seine Mitglieder lesen.
- Wer den Chat nutzt, braucht eine Rollengruppe mit dem Zugriff auf das Plugin Groupware (sonst erscheint 403).

## Kalender
In Exment eigene Termine anlegen und die Termine anderer ansehen. Auch Räume und Geräte lassen sich buchen. Anfangs ist der Kalender aus. Schalten Sie unter „Administratoreinstellungen“ → „Funktionsverwaltung“ den **Kalender** ein; danach öffnen Sie ihn über „Kalender“ im Menü.

### Was der Kalender kann
- **Ansichten**: Tag, Woche, Monat und Liste. „Personen“ zeigt die Termine anderer nebeneinander (bis zu 20 Personen). Auch die japanischen Feiertage werden angezeigt.
- **Termine**: Titel, Datum und Uhrzeit (oder ganztägig), Ort, Notiz und Teilnehmer (bis zu 100).
- **Wiederholen**: täglich, werktags, wöchentlich, monatlich oder jährlich. Beim Ändern oder Löschen wählen Sie „Nur dieser Termin“ oder „Alle Termine der Serie“.
- **Antworten**: Teilnehmer antworten mit „Zusagen“, „Absagen“ oder „Vielleicht“.
- **Erinnerung**: zum Beginn oder 5 Minuten bis 2 Tage vorher, per Glocke und E-Mail, an den Ersteller und die Teilnehmer (außer an die, die abgesagt haben). Wenn die Projektverwaltung (ExmentPM) vorhanden ist, gelten deren Benachrichtigungseinstellungen der jeweiligen Person.
- **Aufgaben der Projektverwaltung**: Wenn ExmentPM vorhanden ist, lassen sich Zeiträume und Fristen der Aufgaben im Kalender einblenden.
- **Anrufe**: Wenn Anrufe in der Funktionsverwaltung eingeschaltet sind, lässt sich aus einem Termin ein Anruf starten.

### Den Kalender verwenden
1. Klicken Sie auf „Neuer Termin“ oder auf eine freie Stelle im Kalender.
2. Geben Sie Titel und Zeit ein und wählen Sie bei Bedarf Teilnehmer, Räume und eine Erinnerung.
3. Wählen Sie die „Sichtbarkeit“ und speichern Sie.

Nur wer einen Termin angelegt hat, kann ihn ändern oder löschen.

### Sichtbarkeit
| Sichtbarkeit | Ersteller und Teilnehmer | Alle anderen |
| --- | --- | --- |
| Alle | Sehen alles | Sehen alles |
| Organisation | Sehen alles | Mitglieder der gewählten Organisation sehen alles, die anderen nur „Beschäftigt“ |
| Nur Teilnehmer | Sehen alles | Sehen nur „Beschäftigt“ |
| Nur als „beschäftigt“ anzeigen | Sehen alles | Sehen nur „Beschäftigt“ |

Bei „Beschäftigt“ ist nur die Zeit zu sehen, nicht Titel, Ort, Notiz, Teilnehmer oder Räume.

### Räume und Geräte buchen
1. Ein Systemadministrator trägt im Kalender unter [Räume] → [Liste der Räume & Geräte] die Räume und Geräte ein (Name, Art, Plätze, Notiz).
2. Beim Anlegen eines Termins wählen Sie unter „Räume & Geräte“ aus (bis zu 10 je Termin).
3. Mit [Räume] sehen Sie, was an dem Tag frei und was gebucht ist.

- Überschneidet sich die Zeit mit einem anderen Termin, werden Sie vor dem Speichern gewarnt. Nach der Prüfung können Sie trotzdem speichern.
- Sollen sich überschneidende Buchungen nicht gespeichert werden, stellen Sie in den Plugin-Einstellungen „Wenn sich Räume oder Geräte überschneiden“ auf „Speichern nicht zulassen“.
- Bei Serienterminen werden Überschneidungen bis zu einem Jahr im Voraus geprüft.
- Bei einem nicht mehr genutzten Raum entfernen Sie in der Liste „In Gebrauch (buchbar)“. Frühere Buchungen bleiben erhalten.

## Kalenderverknüpfungen
Sie können Ihren Kalender in anderen Kalenderprogrammen ansehen (Export) und andere Kalender in den Kalender von Exment einlesen. Am Anfang ist das nicht in Gebrauch. Wenn Sie unter „Administratoreinstellungen“ → „Funktionsverwaltung“ **Kalenderverknüpfungen (ICS)** einschalten (der Kalender ist nötig), erscheint in der Werkzeugleiste des Kalenders [Verknüpfungen].

### Was in welche Richtung synchronisiert wird
| Vorgang | Richtung | Inhalt | Wann |
| --- | --- | --- | --- |
| Export als ICS | Exment → Kalenderprogramm („Per URL hinzufügen“ in Google Kalender, Outlook, iPhone usw.) | Die Termine der Person und die Termine, an denen sie teilnimmt. Von 30 Tagen zurück bis 365 Tage voraus. Wiederholungen werden einzeln aufgeführt | Wenn das Programm die URL abruft |
| Andere Kalender (ICS-URL) | Anderer Kalender → Exment | Termine von 30 Tagen zurück bis 180 Tage voraus | Alle 15 Minuten, [Jetzt einlesen] |
| Google Kalender, Kalender von Microsoft 365 | Google, Microsoft → Exment | Der Hauptkalender des Kontos (nur lesen) | Alle 15 Minuten, [Jetzt einlesen] |

- Eingelesene Termine gehören der Person und lassen sich in Exment nicht ändern. Von Exment in andere Kalender wird nichts geschrieben.
- Anderen Personen wird je nach Einstellung der Verknüpfung nur „Beschäftigt“ gezeigt (Anfangseinstellung) oder auch Betreff und Ort.
- Über die Export-URL sieht man nur das, was jemand ohne Anmeldung im Kalender dieser Person sehen würde (bei Terminen für „Alle“ Betreff und Ort, sonst „Beschäftigt“ usw.).

### Einstellungen
1. Erstellen Sie im Kalender mit [Verknüpfungen] → [Adresse erstellen] die Export-URL (`https://(Website)/gw-calendar/ics/(Token).ics`) und tragen Sie sie im Kalenderprogramm ein.
2. Um einen anderen Kalender einzulesen, geben Sie mit [Kalender hinzufügen] den Namen, die ICS-URL und die Anzeige für andere Personen ein (bis zu 10 pro Person).
3. Um Kalender von Google oder Microsoft einzulesen, registriert ein Systemadministrator eine App bei Google oder Microsoft und trägt Client-ID und Secret in den Einstellungen des Plugins ein („Kalender: Google Kalender einlesen“ usw.). Die Benutzer melden sich mit [Mit Google verbinden] oder [Mit Microsoft verbinden] an.

### Abstände und Start von Hand
- Andere Kalender werden alle 15 Minuten eingelesen, leicht zeitversetzt (über die Batchverarbeitung des Plugins `php artisan exment:batch --name=ExmentGroupware --param1=calendar` und nach dem Öffnen der Kalenderseite). Für sofortiges Einlesen klicken Sie auf [Jetzt einlesen].
- Bei Google wird nur eingelesen, was sich geändert hat.

### Bei Konflikten und Löschungen
- Der andere Kalender ist maßgeblich. Termine, die im anderen Kalender gelöscht wurden, verschwinden beim nächsten Einlesen auch aus Exment.
- Wenn das Einlesen fehlschlägt, wird der Grund bei der Verknüpfung vermerkt, und der nächste Versuch kommt später (bis zu 4 Stunden). Ein Kalender, der sich nicht einlesen lässt, führt nicht zu einem Fehler auf der Seite.

### Anhalten und Protokolle
- Um einen Kalender anzuhalten, löschen Sie seine Verknüpfung auf der Seite [Verknüpfungen]. Auch wenn die Export-URL nicht mehr bekannt sein soll, erledigen Sie das auf der Seite [Verknüpfungen].
- Um alles anzuhalten, schalten Sie in der Funktionsverwaltung „Kalenderverknüpfungen (ICS)“ aus.
- Ob das Einlesen geklappt hat, steht auf der Seite [Verknüpfungen] bei jeder Verknüpfung.

### Schlüssel und Berechtigungen
- Die URLs anderer Kalender und die Token von Google und Microsoft werden verschlüsselt gespeichert und erscheinen weder auf Seiten noch in Protokollen (auf der Seite steht nur der Hostname).
- Bei Google wird nur `calendar.readonly` angefordert, bei Microsoft nur `Calendars.Read` und `offline_access` (nur lesen).
- Andere Kalender werden nur über die Ports 80, 443, 8080 und 8443 von Adressen im Internet eingelesen. HTTP-Proxys werden nicht verwendet.
- Die Export-URL funktioniert unter Umständen nicht, wenn es einen Routen-Cache gibt (`php artisan route:cache`). Exment verwendet keinen Routen-Cache. Falls es einen gibt, löschen Sie ihn mit `php artisan route:clear`.

## Funktionsverwaltung (ab Exment v7.2.1)
- Webmail erscheint unter „Administratoreinstellungen“ → „[Funktionsverwaltung](/de/feature)“ als „E-Mail“ (`exment_groupware.mail`). Ein Systemadministrator wählt „Verwenden“ oder „Nicht verwenden“ und die Rollengruppen, die es nutzen dürfen.
- Auf Websites, die dieses Plugin schon vorher installiert hatten, bleibt es nach der Aktualisierung auf „Verwenden“. **Auf neu installierten Websites ist der Anfangszustand „Nicht verwenden“**. Stellen Sie deshalb in der Funktionsverwaltung „E-Mail“ auf „Verwenden“ (solange es auf „Nicht verwenden“ steht, antwortet die E-Mail-Seite mit 404).
- Office richtet sich nach der Einstellung der Funktion Dateifreigabe. Wenn die Dateifreigabe auf „Nicht verwenden“ steht, lässt sich „In Office öffnen“ der Dateifreigabe nicht verwenden.
- Der Kalender erscheint als „Kalender“, die Verknüpfung mit anderen Kalendern als eigener Eintrag. Beide stehen anfangs auf „Nicht verwenden“.

## Voraussetzungen
- Exment 7.2 oder neuer und PHP 8.2 oder neuer (Groupware 0.6.5 oder neuer).
- Um Dateien der Dateifreigabe zu öffnen, brauchen Sie ein Exment mit Dateifreigabe (ab v7.2.1). Ohne sie arbeitet nur dieser Teil nicht.
- Für die Installation von ibisOffice brauchen Sie die PHP-Erweiterung `zip` und ein beschreibbares `public/` der Website (etwa 125 MB).
- Für Office brauchen Sie einen Browser mit WebGPU (Chrome, Edge oder Safari ab 26) und eine Website mit HTTPS.
- LibreOffice und Docker sind nicht nötig. Es läuft auch auf gemieteten Servern wie XServer (der Server liefert nur die Dateien aus, Office läuft im Browser).

## Installation
1. Installieren Sie das Plugin. Ab Exment v7.2.1 geht das über die „Funktionsverwaltung“, in älteren Versionen laden Sie die ZIP-Datei hoch. Einzelheiten stehen unter [Offizielle Plugins](/de/plugin_official).
2. Wenn Sie Office nutzen, öffnen Sie als Systemadministrator die Seite des Plugins (`/plugins/exment_groupware`) und klicken auf „ibisOffice 0.8.9 installieren“. Das Release von ibisOffice (etwa 40 MB, entpackt 125 MB) wird heruntergeladen, mit dem festgelegten SHA-256 verglichen und dann in `public/vendor/exment_groupware/ibisoffice/` der Website abgelegt.

Wenn es mehrere Webserver gibt oder `public/` nicht beschreibbar ist, stellen Sie das entpackte Release an einem anderen Ort bereit. Tragen Sie dann in den Einstellungen des Plugins unter „Speicherort von ibisOffice (URL)“ die URL des Ordners ein, in dem `index.html` liegt.

### Einstellungen des Webservers
Der Editor ist groß (die `.wasm`-Datei hat 92 MB, mit gzip etwa 24 MB). Wenn er komprimiert ausgeliefert wird und der Browser ihn zwischenspeichert, wird er nur beim ersten Mal heruntergeladen. Ohne diese Einstellungen warten Sie unter Umständen bei jedem Öffnen etwa 10 Sekunden.

**Apache (auch gemietete Server wie XServer)**
- Ab 0.4.4 schreibt die Installation `.gz`-Kopien der großen Dateien und die Datei `public/vendor/exment_groupware/ibisoffice/.htaccess`. Sie legt den MIME-Typ für `.wasm`, einen Cache von 1 Jahr und die Auslieferung der `.gz`-Kopien an Browser fest, die gzip annehmen (ohne Kopie wird mit `mod_deflate` komprimiert).
- Alle Einstellungen stehen in `IfModule`. Einstellungen für fehlende Module werden also übersprungen. Prüfen Sie deshalb nur, ob `.htaccess` wirksam ist (`AllowOverride All`. Das braucht auch die `.htaccess` von Exment selbst).
- Wurde ibisOffice mit 0.4.3 oder älter installiert, installieren Sie es nach der Aktualisierung auf 0.4.4 auf der Seite des Plugins noch einmal. Dann entstehen die Kopien und die `.htaccess`.

**nginx**
nginx liest keine `.htaccess`. Fügen Sie Folgendes zur Konfiguration der Website hinzu und laden Sie die Konfiguration neu.

```nginx
# Im server { } der Website, vor location /
location ^~ /vendor/exment_groupware/ibisoffice/ {
    gzip_static on;            # sendet die .gz-Kopien, die bei der Installation geschrieben wurden
    gzip on;                   # was keine Kopie hat, wird direkt komprimiert
    gzip_types application/wasm text/javascript application/javascript text/css application/json image/svg+xml;
    types { application/wasm wasm; }
    expires 1y;
    add_header Cache-Control "public, max-age=31536000, immutable" always;
    # add_header in einer location entfernt die Header aus server { }, deshalb stehen sie hier noch einmal
    add_header X-Frame-Options SAMEORIGIN always;
    add_header X-Content-Type-Options nosniff always;
    add_header Referrer-Policy strict-origin-when-cross-origin always;
    try_files $uri =404;
}
```

**Für jeden Webserver**
- **Stellen Sie X-Frame-Options auf `SAMEORIGIN`, nicht auf `DENY`.** Der Editor wird in einem `iframe` derselben Website angezeigt. Bei `DENY` lehnt der Browser die Anzeige ab (die Seite bleibt leer). Stellen Sie auch `frame-ancestors` der Content-Security-Policy auf `'self'`.
- Websites mit einer Content-Security-Policy brauchen `script-src 'self' 'wasm-unsafe-eval'`.
- Die Header COOP und COEP sind nicht nötig.

## Lizenz von ibisOffice
ibisOffice ist Software der ibis inc. und doppelt lizenziert: AGPL-3.0-only und eine kommerzielle Lizenz. Dieses Plugin lässt ibisOffice so laufen, wie es veröffentlicht wurde (unverändert), in einem eigenen Rahmen. Es ist nicht im Plugin enthalten (es wird vom Release der ibis inc. heruntergeladen). Auf der Seite des Editors und auf der Seite des Plugins steht „Powered by ibisOffice“.

## Häufige Probleme
| Problem | Was Sie prüfen |
| --- | --- |
| Die E-Mail-Seite antwortet mit 404 | Ob in der Funktionsverwaltung „E-Mail“ auf „Verwenden“ steht (auf neu installierten Websites ist der Anfangszustand „Nicht verwenden“) |
| Die Anmeldung mit Microsoft 365 oder Google gelingt nicht | Ob die App in den Einstellungen des Plugins eingetragen ist. Ob die Umleitungs-URI mit der auf der Einstellungsseite übereinstimmt |
| Mit Microsoft 365 lässt sich nicht senden | Ob der Administrator des Mandanten die SMTP-Authentifizierung (SMTP AUTH) für den Benutzer erlaubt hat |
| Keine Verbindung zum Mailserver im Firmennetz | Ob in den Einstellungen „Mailserver im internen Netzwerk zulassen“ eingeschaltet ist |
| „In Office öffnen“ erscheint nicht oder öffnet sich nicht | Ob die Dateifreigabe auf „Verwenden“ steht. Ob ibisOffice installiert ist. Ob Sie eine Website mit HTTPS und einen Browser mit WebGPU verwenden |
| Die Seite des Editors bleibt leer | Ob X-Frame-Options auf `DENY` steht (auf `SAMEORIGIN` stellen). `frame-ancestors` und `script-src 'wasm-unsafe-eval'` der CSP |
| Bei jedem Öffnen etwa 10 Sekunden Wartezeit | Schalten Sie unter [Einstellungen des Webservers](#einstellungen-des-webservers) Komprimierung und Cache ein |

## Verwandte Themen
- [Offizielle Plugins](/de/plugin_official)
- [Dateifreigabe](/de/file_server)
- [README (GitHub)](https://github.com/exceedone/exment-plugins/blob/main/groupware/README.md)

## Nächste Seite
[SNS-Werkzeug](/de/plugin_sns)
