# Nach der einfachen Installation: Ablageort von Exment prüfen
Bitte prüfen Sie Folgendes, wenn Sie Exment vom 28.11.2026 bis 30.12.2026 mit der einfachen Installation (exment-installer.php) installiert haben.  
Je nach Einstellung des Servers kann Exment (der Ordner mit dem Programm, den Einstellungen und den angehängten Dateien) an einem Ort liegen, der im Web sichtbar ist. Dann könnten das Passwort der Datenbank und die an Daten angehängten Dateien von außen gelesen werden.

In der aktuellen exment-installer.php (ab 1.0.1) ist dies behoben.

## Wen es betrifft
Es betrifft Sie, wenn beides zutrifft:

- Sie haben Exment im oben genannten Zeitraum mit der einfachen Installation installiert
- Der veröffentlichte Ordner (der Ordner für Dateien, die im Web sichtbar sind) der Domain (oder Subdomain) von Exment ist ein Ordner **innerhalb** von `www` oder `public_html` (z. B. `www/site`), oder der Server erlaubt kein Schreiben außerhalb des veröffentlichten Ordners

Wenn Sie unsicher sind, hilft unten „1. Ablageort ansehen“.  
Installationen nach den Anleitungen für SSH, Docker oder Linux sind nicht betroffen.

## 1. Ablageort ansehen
1. Öffnen Sie per FTP oder mit dem Dateimanager des Servers die `index.php` im veröffentlichten Ordner von Exment.
2. Sehen Sie sich weit oben die Zeile `$exmentApp = '…';` an. `…` ist der Ordner von Exment.
    - Auch wenn im englischen Kommentar direkt darüber „outside“ (außerhalb) steht: Entscheidend ist der Pfad in `'…'`.
    - Fehlt diese Zeile, haben Sie eine andere Datei geöffnet, oder Exment wurde nicht mit der einfachen Installation installiert.

**Kommt irgendwo im Pfad ein Name wie `www` oder `public_html` vor, liegt Exment „innerhalb“.** Das gilt auch, wenn der veröffentlichte Ordner von Exment `www/site` ist und Exment in `www/exment` liegt.

- Auf manchen Servern heißt der veröffentlichte Ordner anders, etwa `htdocs`, `httpdocs` oder `web`.
- Exment liegt auch dann „innerhalb“, wenn es in dem Ordner liegt, der die `index.php` aus Schritt 1 enthält.
- Beginnt der Pfad mit `/var/www/`, zählt dieses erste `www` nicht. Exment liegt „innerhalb“, wenn danach ein Name wie `html` oder `httpdocs` kommt.

| Pfad von Exment | Was zu tun ist |
|---|---|
| Nirgends kommt der Name eines veröffentlichten Ordners vor, z. B. `/home/(Konto)/exment` | **Alles in Ordnung. Sie sind fertig** |
| Der Name eines veröffentlichten Ordners kommt vor, z. B. `/home/(Konto)/www/exment` | Weiter mit 2 |

## 2. Prüfen, ob er von außen sichtbar ist
Öffnen Sie diese Adresse mit den anderen Domains, die Sie auf demselben Server verwenden. Prüfen Sie auch mit der Domain, die Sie beim Vertragsabschluss erhalten haben (z. B. `(Server-ID).xsrv.jp` bei Xserver oder `(Konto).sakura.ne.jp` bei SAKURA internet). `exment` ist der Teil des Pfads aus 1, der nach dem veröffentlichten Ordner kommt.

`https://(andere Domain)/exment/composer.json`

Liegt Exment im veröffentlichten Ordner seiner eigenen Domain (Beispiel: `www/site/exment-app`), prüfen Sie auch mit dieser Domain. Beispiel: `https://(Domain von Exment)/exment-app/composer.json`

- **Ein Text, der mit `{` beginnt, erscheint, oder der Download von `composer.json` startet**: Der Ordner ist von außen sichtbar. Führen Sie 3 und 4 aus.
- **Ein Fehler wie 403 oder 404 oder eine Seite „Nicht gefunden“**: Über diese Domain ist er nicht sichtbar. Prüfen Sie auch Ihre anderen Domains. Verschieben Sie den Ordner (3) auch dann, wenn er nirgends sichtbar ist.

Ist er über keine Domain sichtbar, ist 4 nicht zwingend nötig. Haben Sie früher eine andere Domain verwendet oder sind Sie unsicher, ändern Sie die Passwörter und den Schlüssel bitte trotzdem.

<span class="red bold">Verwenden Sie zur Prüfung nur `composer.json`.</span> Beim Öffnen anderer Dateien können geheime Werte im Verlauf des Browsers bleiben.

## 3. Exment aus dem veröffentlichten Ordner verschieben
Während dieser Arbeit ist Exment nicht nutzbar. Wählen Sie eine Zeit, in der niemand damit arbeitet.

Erstellen Sie nach Möglichkeit zuerst eine [Sicherung](/de/backup) und laden Sie sie herunter. Sie enthält wichtige Daten; bewahren Sie sie an einem Ort auf, den nur Sie einsehen können.

1. Halten Sie im Verwaltungsbereich des Servers die geplante Aufgabe (cron) von Exment an. Haben Sie keine eingerichtet, überspringen Sie diesen Schritt.
2. Verschieben Sie den Ordner von Exment **aus dem** veröffentlichten Ordner **heraus**. Beispiel: `/home/(Konto)/www/exment` → `/home/(Konto)/exment_site`. Gibt es dort schon einen Ordner mit diesem Namen, nehmen Sie einen anderen. Verwenden Sie „Umbenennen“ oder „Verschieben“ des FTP-Programms; laden Sie den Ordner nicht herunter und wieder hoch (versteckte Dateien können dabei fehlen). Lässt der Server das Verschieben auch per FTP nicht zu, [kontaktieren Sie uns](https://exment.net/de/inquiry/) bitte.
3. Öffnen Sie im verschobenen Ordner `bootstrap/cache` und löschen Sie die Dateien, die auf `.php` enden (sie werden automatisch neu erstellt).
4. Ändern Sie in der `index.php`, die Sie in 1 geöffnet haben, die Zeile `$exmentApp = '…';` auf den neuen Ort und speichern Sie. Beispiel: `$exmentApp = '/home/(Konto)/exment_site';`. Lassen Sie `'` und `;` stehen.
5. Ändern Sie auch den Ort in der geplanten Aufgabe (cron) und starten Sie sie wieder. Haben Sie keine eingerichtet, überspringen Sie diesen Schritt.
6. Öffnen Sie Exment und prüfen Sie, ob die Anmeldung und das Öffnen einer angehängten Datei funktionieren.
7. Öffnen Sie die Adresse aus 2 erneut und prüfen Sie, ob ein Fehler erscheint.

<span class="red bold">Auch wenn etwas nicht funktioniert: Verschieben Sie den Ordner nicht zurück.</span> Er wäre wieder im Web sichtbar. Bitte [kontaktieren Sie uns](https://exment.net/de/inquiry/).

## 4. Passwörter und Schlüssel ändern
War der Ordner in 2 sichtbar, ändern Sie sie, auch wenn Sie nicht wissen, ob jemand sie gelesen hat. Schließen Sie zuerst 3 ab.

| Was | Wie |
|---|---|
| Passwort der Datenbank | Im Verwaltungsbereich des Servers ändern und sofort denselben Wert bei `DB_PASSWORD` in der `.env` eintragen |
| Andere Passwörter in den Einstellungen von Exment (E-Mail usw.) | Beim jeweiligen Dienst ändern und denselben Wert in Exment einstellen. Für E-Mail ändern Sie es auf der Seite [Einstellungen für den E-Mail-Versand](/de/mailsend_setting). Steht es in der `.env`, ändern Sie `MAIL_PASSWORD` |
| Schlüssel der Verschlüsselung (`APP_KEY` in der `.env`) | Ab Exment 7.3.3 per SSH. <span class="red bold">Ändern Sie den Wert des Schlüssels nicht von Hand.</span> Gespeicherte Werte wären nicht mehr lesbar |

Die `.env` ist die Einstellungsdatei von Exment und liegt in dem Ordner, den Sie in 3 verschoben haben. Öffnen Sie sie per FTP, tragen Sie nach `DB_PASSWORD=` usw. den neuen Wert ein und speichern Sie. Wird sie nicht angezeigt, stellen Sie das FTP-Programm so ein, dass es versteckte Dateien anzeigt. Löschen Sie zum Schluss die `.env`, die Sie auf Ihren eigenen Computer heruntergeladen haben.

Die Passwörter der Datenbank und für E-Mail können Sie ohne SSH ändern. Für den Schlüssel der Verschlüsselung brauchen Sie SSH. Können Sie kein SSH nutzen, lassen Sie den Schlüssel unverändert und [kontaktieren Sie uns](https://exment.net/de/inquiry/) bitte.

Die Schritte stehen in [When a secret may have leaked](/secret_leak) (Englisch).

Auch die Sicherungen (zip), die im Ordner von Exment liegen, enthalten Daten und Einstellungen. War der Ordner von außen sichtbar, prüfen Sie in den Zugriffsprotokollen auch, ob auf `.zip`-Dateien zugegriffen wurde. Falls ja, oder falls keine Protokolle mehr vorhanden sind und Sie es nicht feststellen können, [kontaktieren Sie uns](https://exment.net/de/inquiry/) bitte.

Falls der Server Zugriffsprotokolle (Aufzeichnungen, welche Adressen geöffnet wurden) aufbewahrt, suchen Sie nach Zeilen mit einer Adresse, die mit `/exment/` (dem Namen aus 1) beginnt, und dem Ergebnis „200“ (konnte gelesen werden). Gibt es solche Zeilen außer Ihrer eigenen Prüfung von `composer.json`, gehen Sie davon aus, dass die Dateien gelesen wurden, und folgen Sie den Schritten oben.

Wenn die Schritte schwierig sind, [kontaktieren Sie uns](https://exment.net/de/inquiry/) bitte.

## Nächste Seiten
- [When a secret may have leaked](/secret_leak) (Englisch)
- [Einfache Installation (Mietserver)](/de/install_rental_easy)
