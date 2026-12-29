# Einstellungen für den E-Mail-Versand
Dies sind die Einstellungen, damit Exment E-Mails senden kann, und die Schritte, um danach eine Test-E-Mail zu senden.  

Es sind die folgenden 2 Schritte.

1. Die Art des E-Mail-Versands einstellen (normalerweise geben Sie die SMTP-Werte im Bildschirm der Systemeinstellungen ein)
2. Eine Test-E-Mail senden und prüfen, ob sie ankommt

> ※Der E-Mail-Versand hängt stark vom jeweiligen Server und von der Umgebung ab. Anfragen wie „E-Mails kommen nicht an“ oder „E-Mails landen im Spam“ nehmen wir deshalb nicht an.  

## Überblick
- Exment sendet manchmal E-Mails aus dem System.  
Beispiele:
    - Benachrichtigung über Datenaktualisierungen
    - Zwei-Faktor-Authentifizierung

- Für den E-Mail-Versand sind Einstellungen wie SMTP nötig.

- Es gibt 2 Wege der Einstellung.
    - [Am Bildschirm einstellen (Standard)](/de/mailsend_setting?id=Einstellung-am-Bildschirm):   
    Sie geben die SMTP-Werte im Bildschirm der Systemeinstellungen ein. Diesen Weg nutzen Sie, wenn Sie E-Mails mit normalem SMTP senden.
    
    - [In der config-Datei oder env-Datei einstellen](/de/mailsend_setting?id=Einstellung-in-der-config-Datei-oder-env-Datei):  
    Für den Versand auf anderen Wegen als SMTP, zum Beispiel Amazon SES. Sie ändern Konfigurationsdateien auf dem Server oder nutzen composer. ※Für Fortgeschrittene.

<figure class="dg" data-dg="mail_choose" role="group" aria-label="So wählen Sie den Versandweg für E-Mails">
<div class="dg-row">
<div class="dg-node c-green main"><i class="dg-i i-window"></i><div class="dg-t"><b>Normaler Mailserver (SMTP)</b><span class="dg-chips"><span>Standard</span></span><small>Eingabe im Bildschirm der Systemeinstellungen</small></div></div>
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

## Einstellung des SPF-Eintrags
- Wenn gesendete E-Mails im Spam landen, fehlt in den meisten Fällen der „SPF-Eintrag“ der Domain. Tragen Sie in den Einstellungen der Domain einen SPF-Eintrag ein.  
[Referenz 1](https://sendgrid.kke.co.jp/blog/?p=3509)  
[Referenz 2](https://salt.iajapan.org/wpmu/anti_spam/admin/operation/information/spf_i01/)  


## Test-E-Mail senden
- Mit den Einstellungen oben können Sie eine Test-E-Mail senden.  
Das geht am Bildschirm und per Befehl.

<figure class="dg" data-dg="mail_test" role="group" aria-label="Vor der Test-E-Mail prüfen">
<div class="dg-row">
<div class="dg-node c-green h"><i class="dg-i i-check"></i><div class="dg-t"><b>Erst speichern, dann die Test-E-Mail senden</b><span class="dg-chips"><span>Richtig</span></span><small>Gesendet wird mit den gespeicherten Einstellungen</small></div></div>
<div class="dg-node c-red h"><i class="dg-i i-warn"></i><div class="dg-t"><b>Die Test-E-Mail vor dem Speichern senden</b><span class="dg-chips"><span>Vermeiden</span></span><small>Nicht gespeicherte Einstellungen werden nicht verwendet</small></div></div>
</div>
<div class="dg-row">
<div class="dg-node c-amber h"><i class="dg-i i-mail"></i><div class="dg-t"><b>Kein Fehler, aber die E‑Mail kommt nicht an</b><small>Spam-Ordner und SPF-Eintrag der Domain prüfen</small></div></div>
</div>
<figcaption>Wenn die Test-E-Mail nicht klappt, prüfen Sie zuerst diese 2 Punkte</figcaption>
</figure>

### Am Bildschirm ausführen
- Der Systemadministrator öffnet den Bildschirm der Systemeinstellungen.

- Geben Sie im Feld „Empfänger der Test-E-Mail“ den Empfänger ein und klicken Sie auf [Test-E-Mail senden].

![Bildschirm der Systemeinstellungen](../img/system_setting/system_setting_mail_testmail.png)  

※Vorher müssen die „System-E-Mail-Einstellungen“ weiter oben auf der Seite gespeichert sein. Speichern Sie einmal und senden Sie dann die Test-E-Mail.


### Per Befehl ausführen
- Führen Sie im Stammordner des Projekts den folgenden Befehl aus.

~~~
php artisan exment:notifytest --to=(Empfänger der E-Mail)
~~~

### Bei einem Sendefehler
- Das Fehlerprotokoll steht in „storage/logs/laravel.log“. Bitte sehen Sie dort nach.


