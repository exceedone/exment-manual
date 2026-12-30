# Nach der einfachen Installation: Ablageort von Exment prüfen
Bitte prüfen Sie Folgendes, wenn Sie Exment vom 28.11.2026 bis 30.12.2026 mit der einfachen Installation (exment-installer.php) installiert haben.  
Je nach Einstellung des Servers kann Exment in einem Ordner liegen, der im Web sichtbar ist. Dann könnten das Passwort der Datenbank und die an Daten angehängten Dateien von außen gelesen werden.

In der aktuellen exment-installer.php (ab 1.0.1) ist dies behoben.

## Wen es betrifft
Es betrifft Sie, wenn beides zutrifft:

- Sie haben Exment im oben genannten Zeitraum mit der einfachen Installation installiert
- Der veröffentlichte Ordner der Domain (oder Subdomain) von Exment ist ein Ordner **innerhalb** von `www` oder `public_html` (z. B. `www/site`), oder der Server erlaubt kein Schreiben außerhalb des veröffentlichten Ordners

Wenn Sie unsicher sind, hilft unten „1. Ablageort ansehen“.  
Installationen nach den Anleitungen für SSH, Docker oder Linux sind nicht betroffen.

## 1. Ablageort ansehen
1. Öffnen Sie per FTP oder mit dem Dateimanager des Servers die `index.php` im veröffentlichten Ordner von Exment.
2. Sehen Sie sich weit oben die Zeile `$exmentApp = '…';` an. `…` ist der Ordner von Exment.

| Ordner von Exment | Was zu tun ist |
|---|---|
| Außerhalb des veröffentlichten Ordners (`www`, `public_html` usw.), z. B. `/home/(Konto)/exment` | **Alles in Ordnung. Sie sind fertig** |
| Innerhalb des veröffentlichten Ordners, z. B. `/home/(Konto)/www/exment` | Weiter mit 2 |

Auf manchen Servern heißt der veröffentlichte Ordner anders, etwa `htdocs`, `httpdocs` oder `web`.

## 2. Prüfen, ob er von außen sichtbar ist
Öffnen Sie diese Adresse mit einer anderen Domain desselben Servers (z. B. der ersten Domain des Kontos). `exment` ist der Teil des Ordners aus 1, der nach dem veröffentlichten Ordner kommt.

`https://(andere Domain)/exment/composer.json`

Liegt Exment im veröffentlichten Ordner seiner eigenen Domain (Beispiel: `www/site/exment-app`), prüfen Sie auch mit dieser Domain. Beispiel: `https://(Domain von Exment)/exment-app/composer.json`

- **Ein langer Text erscheint**: Der Ordner ist von außen sichtbar. Führen Sie 3 und 4 aus.
- **Ein Fehler wie 403 oder 404**: Über diese Domain ist er nicht sichtbar. Prüfen Sie auch Ihre anderen Domains. Verschieben Sie den Ordner (3) auch dann, wenn er nirgends sichtbar ist.

<span class="red bold">Verwenden Sie zur Prüfung nur `composer.json`.</span> Beim Öffnen anderer Dateien können geheime Werte im Verlauf des Browsers bleiben.

## 3. Exment aus dem veröffentlichten Ordner verschieben
Während dieser Arbeit ist Exment nicht nutzbar. Wählen Sie eine Zeit, in der niemand damit arbeitet.

1. Halten Sie im Verwaltungsbereich des Servers die geplante Aufgabe (cron) von Exment an.
2. Verschieben Sie den Ordner von Exment **aus dem** veröffentlichten Ordner **heraus**. Beispiel: `/home/(Konto)/www/exment` → `/home/(Konto)/exment_site`. Gibt es dort schon einen Ordner mit diesem Namen, nehmen Sie einen anderen. Verwenden Sie „Umbenennen“ oder „Verschieben“ des FTP-Programms; laden Sie den Ordner nicht herunter und wieder hoch (versteckte Dateien können dabei fehlen). Lässt der Server das Verschieben auch per FTP nicht zu, [kontaktieren Sie uns](https://exment.net/de/inquiry/) bitte.
3. Öffnen Sie im verschobenen Ordner `bootstrap/cache` und löschen Sie die Dateien, die auf `.php` enden (sie werden automatisch neu erstellt).
4. Ändern Sie in der `index.php` aus Schritt 1 die Zeile `$exmentApp = '…';` auf den neuen Ort und speichern Sie.
5. Ändern Sie auch den Ort in der geplanten Aufgabe (cron) und starten Sie sie wieder.
6. Öffnen Sie Exment und prüfen Sie, ob die Anmeldung und das Öffnen einer angehängten Datei funktionieren.
7. Öffnen Sie die Adresse aus 2 erneut und prüfen Sie, ob ein Fehler erscheint.

<span class="red bold">Auch wenn etwas nicht funktioniert: Verschieben Sie den Ordner nicht zurück.</span> Er wäre wieder im Web sichtbar. Bitte [kontaktieren Sie uns](https://exment.net/de/inquiry/).

## 4. Passwörter und Schlüssel ändern
War der Ordner in 2 sichtbar, ändern Sie sie, auch wenn Sie nicht wissen, ob jemand sie gelesen hat. Schließen Sie zuerst 3 ab.

| Was | Wie |
|---|---|
| Passwort der Datenbank | Im Verwaltungsbereich des Servers ändern und sofort denselben Wert in Exment einstellen |
| Andere Passwörter in den Einstellungen von Exment (E-Mail usw.) | Beim jeweiligen Dienst ändern und denselben Wert in Exment einstellen |
| Schlüssel der Verschlüsselung | Ab Exment 7.3.3 per SSH. <span class="red bold">Ändern Sie den Wert des Schlüssels nicht von Hand.</span> Gespeicherte Werte wären nicht mehr lesbar |

Die Schritte stehen in [When a secret may have leaked](/secret_leak) (Englisch).

Falls der Server Zugriffsprotokolle aufbewahrt, suchen Sie nach Zeilen mit einer Adresse, die mit `/exment/` (dem Namen aus 1) beginnt, und dem Ergebnis „200“. Gibt es solche Zeilen außer Ihrer eigenen Prüfung von `composer.json`, gehen Sie davon aus, dass die Dateien gelesen wurden, und folgen Sie den Schritten oben.

Wenn Sie kein SSH nutzen können oder die Schritte schwierig sind, [kontaktieren Sie uns](https://exment.net/de/inquiry/) bitte.

## Nächste Seiten
- [When a secret may have leaked](/secret_leak) (Englisch)
- [Einfache Installation (Mietserver)](/de/install_rental_easy)
