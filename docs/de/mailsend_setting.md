# Einstellungen für den E-Mail-Versand
Dies sind die Einstellungen, damit Exment E-Mails senden kann, und die Schritte, um danach eine Test-E-Mail zu senden.  
Diese Seite ist für Systemadministratoren. Die Einstellungen sind nötig, damit Benachrichtigungen, Codes für die Zwei-Faktor-Authentifizierung, E-Mails zum Zurücksetzen des Passworts und andere E-Mails gesendet werden.

Es sind die folgenden 2 Schritte.

1. Die Art des E-Mail-Versands einstellen (normalerweise geben Sie die SMTP-Werte im Bildschirm der Systemeinstellungen ein)
2. Eine Test-E-Mail senden und prüfen, ob sie ankommt

> ※Der E-Mail-Versand hängt stark vom jeweiligen Server und von der Umgebung ab. Anfragen wie „E-Mails kommen nicht an“ oder „E-Mails landen im Spam“ nehmen wir deshalb nicht an.  

## Überblick
- Exment sendet manchmal E-Mails aus dem System.  
Beispiele:
    - Benachrichtigung über Datenaktualisierungen
    - Zwei-Faktor-Authentifizierung
    - Zurücksetzen des Passworts

- Für den E-Mail-Versand sind Einstellungen wie SMTP nötig.

- Es gibt 2 Wege der Einstellung.
    - [Am Bildschirm einstellen (Standard)](/de/mailsend_setting?id=Einstellung-am-Bildschirm):   
    Sie geben die SMTP-Werte im Bildschirm der Systemeinstellungen ein. Diesen Weg nutzen Sie, wenn Sie E-Mails mit normalem SMTP senden.
    
    - [In der config-Datei oder env-Datei einstellen](/de/mailsend_setting?id=Einstellung-in-der-config-Datei-oder-env-Datei):  
    Für den Versand auf anderen Wegen als SMTP, zum Beispiel Amazon SES. Sie ändern Konfigurationsdateien auf dem Server oder nutzen composer. ※Für Fortgeschrittene.

<figure class="dg" data-dg="mail_choose" role="group" aria-label="So wählen Sie den Versandweg für E-Mails">
<div class="dg-row">
<div class="dg-node c-green main"><i class="dg-i i-window"></i><div class="dg-t"><b>Normaler Mailserver (SMTP)</b><span class="dg-chips"><span>Standard</span></span><small>Eingabe im Bildschirm der Systemeinstellungen</small><small>Hostname, Port, Benutzername, Passwort</small></div></div>
<div class="dg-node c-blue"><i class="dg-i i-key"></i><div class="dg-t"><b>Microsoft 365, Google</b><small>OAuth 2.0, ohne Passwort</small><small>In der Funktions&shy;verwaltung einschalten, dann im Bildschirm einstellen</small></div></div>
<div class="dg-node c-gray"><i class="dg-i i-terminal"></i><div class="dg-t"><b>Amazon SES usw.</b><span class="dg-chips"><span>Für Fortgeschrittene</span></span><small>Anderer Weg als SMTP</small><small>Einstellung in der .env auf dem Server</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-teal h"><i class="dg-i i-mail"></i><div class="dg-t"><b>Test-E-Mail senden</b><small>Prüfen, dass sie ankommt</small></div></div>
</div>
<figcaption>Wählen Sie den Weg, der zu Ihrem E-Mail-Dienst passt. Prüfen Sie in jedem Fall zum Schluss mit einer Test-E-Mail</figcaption>
</figure>

### Einstellung am Bildschirm
- Der Systemadministrator öffnet den Bildschirm der Systemeinstellungen.

- Geben Sie die folgenden Einstellungen ein.
![Bildschirm der Systemeinstellungen](../img/system_setting/system_setting_mail.png)  

- Öffnen Sie dafür „Einstellungen: System“ → „Systemeinstellungen“ und wechseln Sie mit der Schaltfläche oben rechts zu [Detaileinstellungen]. Geben Sie unter „System-E-Mail-Einstellungen“ die folgenden Werte ein und klicken Sie unten auf [Speichern].

| Feld | Was Sie eingeben | Beispiel |
| --- | --- | --- |
| Hostname | Name des SMTP-Servers | `smtp.example.com` |
| Port | Port für SMTP | `587` (STARTTLS), `465` (SSL) |
| Verschlüsselungsformat | Art der Verschlüsselung, in Kleinbuchstaben | `tls`, `ssl` |
| Benutzername, Passwort | Konto für die SMTP-Authentifizierung | `info@example.com` |
| Absenderadresse | Adresse, die als Absender (From) verwendet wird | `info@example.com` |
| Anzeigename des Absenders | Name, den die Empfänger sehen. Ein Anzeigename in der [Benachrichtigungsvorlage](/de/mail) hat Vorrang | `Business System` |
| Typ des E-Mail-Texts | „HTML“ oder Text | HTML |

- Wenn Sie den „Hostname“ eingeben und speichern, sendet Exment die E-Mails per SMTP mit den Einstellungen des Bildschirms.  
Das gilt auch, wenn „MAIL_MAILER“ in „.env“ noch auf dem Laravel-Anfangswert „log“ steht (E-Mails werden nicht gesendet, sondern ins Protokoll geschrieben).  
※Wenn „MAIL_MAILER“ in „.env“ auf einem anderen Wert als „log“ steht (sendmail, ses usw.), wird dieser Versandweg genutzt.  
※Wenn „EXMENT_MAIL_SETTING_ENV_FORCE=true“ in „.env“ steht, werden die Einstellungen des Bildschirms nicht genutzt. Einzelheiten stehen unter [In der config-Datei oder env-Datei einstellen](/de/mailsend_setting?id=Einstellung-in-der-config-Datei-oder-env-Datei).

※Beispiel für SMTP-Einstellungen (Xserver): [hier](https://www.xserver.ne.jp/manual/man_mail_setting.php)  

※Beispiel für SMTP-Einstellungen (Sakura Internet): [hier](https://help.sakura.ad.jp/mail/2133/)  


### Einstellung in der config-Datei oder env-Datei
Normalerweise sendet Exment E-Mails mit den Werten, die im Bildschirm „Systemeinstellungen“ gespeichert sind.  
Wenn Sie E-Mails auf einem anderen Weg als SMTP senden möchten, zum Beispiel mit Amazon SES, können Sie den Standardweg von Laravel nutzen (die Einstellungen in die Datei „.env“ schreiben).  
Nehmen Sie dafür die folgenden Einstellungen vor. ※Für Fortgeschrittene.


- Öffnen Sie die Datei .env und tragen Sie den folgenden Wert ein.

~~~
EXMENT_MAIL_SETTING_ENV_FORCE=true
~~~

- Stellen Sie danach den E-Mail-Treiber von Laravel ein.

- Wir empfehlen, dazu auch die folgenden Werte in .env einzutragen.

~~~
MAIL_FROM_ADDRESS=(Absenderadresse)
MAIL_FROM_NAME=(Name, der als Absender angezeigt wird)
~~~

- Führen Sie im Exment-Ordner `php artisan config:cache` aus. Bis dahin wird die Änderung nicht wirksam. Näheres steht unter [Änderung übernehmen](/de/config?id=Änderung-übernehmen).

## Senden mit OAuth 2.0 (Microsoft 365, Google)
※Diese Funktion ist ab Exment v7.3.0 verfügbar.

Microsoft 365 stellt die SMTP-Standardauthentifizierung (Anmeldung mit Benutzername und Passwort) ein. Mit OAuth 2.0 (SMTP XOAUTH2) senden Sie E-Mails über Microsoft 365 oder Google Workspace (Gmail) ohne Passwort.

### Einschalten
1. Ein Systemadministrator schaltet in der [Funktionsverwaltung](/de/feature) „Mail-OAuth-Authentifizierung (Microsoft 365, Google)“ ein.
2. Geben Sie in den Systemeinstellungen unter „System-E-Mail-Einstellungen“ die folgenden Werte ein. Das Passwort kann leer bleiben.

| Feld | Microsoft 365 | Google |
|---|---|---|
| Hostname | smtp.office365.com | smtp.gmail.com |
| Port | 587 | 587 |
| Verschlüsselungsformat | tls | tls |
| Benutzername | Adresse des Postfachs, das sendet | Gmail-/Workspace-Adresse, die sendet |
| Absenderadresse | Dieselbe Adresse wie der Benutzername | Dieselbe Adresse wie der Benutzername |

Ohne Hostname und Port werden die Werte oben verwendet.

3. Öffnen Sie im Menü der Systemeinstellungen „Mail-OAuth-Authentifizierung“ und nehmen Sie die folgenden Einstellungen vor.

### Microsoft 365
Gesendet wird mit den Anmeldedaten einer App (client credentials). Der Scope ist `https://outlook.office365.com/.default` (SMTP.SendAsApp).

1. Öffnen Sie im [Microsoft Entra admin center](https://entra.microsoft.com/) „App registrations“ > „New registration“ und registrieren Sie eine App (eine Weiterleitungs-URI ist nicht nötig). Notieren Sie „Application (client) ID“ und „Directory (tenant) ID“.
2. Erstellen Sie unter „Certificates & secrets“ ein Clientgeheimnis und notieren Sie dessen „Value“ (er wird nicht noch einmal angezeigt; erstellen Sie vor dem Ablauf ein neues).
3. Fügen Sie unter „API permissions“ > „Add a permission“ > „APIs my organization uses“ > „Office 365 Exchange Online“ > „Application permissions“ die Berechtigung „SMTP.SendAsApp“ hinzu und klicken Sie dann auf „Grant admin consent“.
4. Erlauben Sie der App in Exchange Online PowerShell, als dieses Postfach zu senden (verwenden Sie die „Object ID“ der App, die unter „Enterprise applications“ angezeigt wird).

```powershell
Connect-ExchangeOnline
New-ServicePrincipal -AppId <Application (client) ID> -ObjectId <Object ID der Enterprise application>
Add-MailboxPermission -Identity "<Postfach, das sendet>" -User <Object ID der Enterprise application> -AccessRights FullAccess
# Wenn die SMTP-Authentifizierung für das Postfach ausgeschaltet ist
Set-CASMailbox -Identity "<Postfach, das sendet>" -SmtpClientAuthenticationDisabled $false
```

5. Wählen Sie in Exment unter „Mail-OAuth-Authentifizierung“ „Microsoft 365 (App-Anmeldedaten)“, geben Sie Mandanten-ID, Client-ID und Clientgeheimnis ein und speichern Sie.
6. Senden Sie zur Prüfung eine [Test-E-Mail](/de/mailsend_setting?id=Test-E-Mail-senden).

Siehe auch die Seite von Microsoft „[Authenticate an IMAP, POP or SMTP connection using OAuth](https://learn.microsoft.com/exchange/client-developer/legacy-protocols/how-to-authenticate-an-imap-pop-smtp-application-by-using-oauth)“ (Englisch).

### Google
Das Postfach, das sendet, wird einmal im Bildschirm „verbunden“. Exment speichert das Refresh-Token verschlüsselt und holt beim Senden ein Zugriffstoken. Der Scope ist `https://mail.google.com/`.

1. Erstellen Sie in der [Google Cloud console](https://console.cloud.google.com/) ein Projekt und richten Sie den „OAuth consent screen“ ein. Mit Google Workspace ist der Nutzertyp „Internal“ am einfachsten.
Bleibt „External“ auf „Testing“, läuft das Refresh-Token nach 7 Tagen ab. Stellen Sie es auf „In production“.
2. Erstellen Sie unter „Credentials“ > „Create credentials“ > „OAuth client ID“ einen Client vom Typ „Web application“. Kopieren Sie als „Authorized redirect URI“ die URI, die in Exment unter „Mail-OAuth-Authentifizierung“ angezeigt wird, unverändert (mit der Standardeinstellung `https://(URL von Exment)/mail_oauth_setting/google/callback`; bei einer [Website mit „admin“ in der URL](/de/additional_prefix) `https://(URL von Exment)/admin/mail_oauth_setting/google/callback`). Notieren Sie Client-ID und Clientgeheimnis.
3. Wählen Sie in Exment unter „Mail-OAuth-Authentifizierung“ „Google (Workspace / Gmail)“, geben Sie Client-ID und Clientgeheimnis ein und speichern Sie.
4. Klicken Sie auf „Mit Google verbinden“, melden Sie sich bei Google mit dem Postfach an, das sendet (Benutzername der Systemeinstellungen), und erlauben Sie den Zugriff. Wenn „Das Postfach ist verbunden“ erscheint, ist alles fertig.
5. Senden Sie zur Prüfung eine [Test-E-Mail](/de/mailsend_setting?id=Test-E-Mail-senden).

### Wenn es kein Token gibt
- Ein Zugriffstoken wird aufbewahrt und bis 1 Minute vor dem Ablauf wiederverwendet.
- Lässt sich kein Token abrufen, schlägt das Senden fehl ([Bei einem Sendefehler](/de/mailsend_setting?id=Bei-einem-Sendefehler)). Die Systemadministratoren erhalten dann am Bildschirm eine Benachrichtigung über die Glocke (einmal pro Stunde), mit dem Fehlercode und der Beschreibung von Microsoft oder Google.
- Häufige Ursachen: abgelaufenes Clientgeheimnis (Microsoft 365), fehlende Administratorzustimmung oder Postfachberechtigung (Microsoft 365), widerrufenes oder abgelaufenes Refresh-Token (Google: Klicken Sie noch einmal auf „Mit Google verbinden“).

## Einstellung des SPF-Eintrags
- Wenn gesendete E-Mails im Spam landen, fehlt in den meisten Fällen der „SPF-Eintrag“ der Domain. Tragen Sie in den Einstellungen der Domain einen SPF-Eintrag ein.  
Wenn Sie auch DKIM und DMARC einstellen, kommen die E-Mails zuverlässiger an.  
[Referenz 1](https://sendgrid.kke.co.jp/blog/?p=3509)  
[Referenz 2](https://salt.iajapan.org/wpmu/anti_spam/admin/operation/information/spf_i01/)  


## Test-E-Mail senden
- Mit den Einstellungen oben können Sie eine Test-E-Mail senden.  
Das geht am Bildschirm und per Befehl.

<figure class="dg" data-dg="mail_test" role="group" aria-label="Vor der Test-E-Mail prüfen">
<div class="dg-row">
<div class="dg-node c-green h"><i class="dg-i i-check"></i><div class="dg-t"><b>Port und Verschlüsselungsformat passen zusammen</b><span class="dg-chips"><span>Richtig</span></span><small>tls bei 587</small><small>ssl bei 465</small></div></div>
<div class="dg-node c-red h"><i class="dg-i i-warn"></i><div class="dg-t"><b>Port und Verschlüsselungsformat passen nicht zusammen</b><span class="dg-chips"><span>Vermeiden</span></span><small>Beispiel: ssl bei 587. Die Test-E-Mail kann einen Fehler ergeben</small></div></div>
</div>
<div class="dg-row">
<div class="dg-node c-green h"><i class="dg-i i-check"></i><div class="dg-t"><b>Erst speichern, dann die Test-E-Mail senden</b><span class="dg-chips"><span>Richtig</span></span><small>Gesendet wird mit den gespeicherten Einstellungen</small></div></div>
<div class="dg-node c-red h"><i class="dg-i i-warn"></i><div class="dg-t"><b>Die Test-E-Mail vor dem Speichern senden</b><span class="dg-chips"><span>Vermeiden</span></span><small>Nicht gespeicherte Einstellungen werden nicht verwendet</small></div></div>
</div>
<div class="dg-row">
<div class="dg-node c-amber h"><i class="dg-i i-mail"></i><div class="dg-t"><b>Kein Fehler, aber die E‑Mail kommt nicht an</b><small>Spam-Ordner und SPF-Eintrag der Domain prüfen</small></div></div>
</div>
<figcaption>Wenn die Test-E-Mail nicht klappt, prüfen Sie zuerst diese 3 Punkte</figcaption>
</figure>

### Am Bildschirm ausführen
- Der Systemadministrator öffnet den Bildschirm der Systemeinstellungen.

- Geben Sie im Feld „Empfänger der Test-E-Mail“ den Empfänger ein und klicken Sie auf [Test-E-Mail senden].

![Bildschirm der Systemeinstellungen](../img/system_setting/system_setting_mail_testmail-b.png)  

※Vorher müssen die „System-E-Mail-Einstellungen“ weiter oben auf der Seite gespeichert sein. Speichern Sie einmal und senden Sie dann die Test-E-Mail.


### Per Befehl ausführen
- Führen Sie im Stammordner des Projekts den folgenden Befehl aus.

~~~
php artisan exment:notifytest --to=(Empfänger der E-Mail)
~~~

### Bei einem Sendefehler
- Das Fehlerprotokoll steht in „storage/logs/laravel.log“. Bitte sehen Sie dort nach.

## Häufige Probleme
| Problem | Was Sie prüfen |
| --- | --- |
| Die Test-E-Mail ergibt einen Fehler | Passen Hostname, Port und Verschlüsselungsformat zusammen (587 mit `tls`, 465 mit `ssl`)? Erreicht der Server den SMTP-Port? |
| Kein Fehler, aber es kommt nichts an | Steht `MAIL_MAILER` in `.env` auf einem anderen Wert als `log`? Spam-Ordner. SPF-Eintrag |
| Änderungen im Bildschirm ändern den Versand nicht | Steht `EXMENT_MAIL_SETTING_ENV_FORCE=true` in `.env`? |
| Benachrichtigungen sind eingestellt, aber es wird keine E-Mail gesendet | Benachrichtigungen nach Datum brauchen den [Aufgabenplan](/de/additional_task_schedule). Läuft bei Verwendung einer Queue der Queue-Worker? ([Verzögerte Ausführung der Benachrichtigungen](/de/additional_queue)) |

## Nächste Seiten
- [Benachrichtigungen und E-Mail-Versand einstellen](/de/notify)
- [Benachrichtigungsvorlage](/de/mail)
