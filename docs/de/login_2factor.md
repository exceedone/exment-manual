# Anmeldung (Zwei-Faktor-Authentifizierung)
So melden Sie sich mit der Zwei-Faktor-Authentifizierung bei Exment an.  
Die Einstellungen, die die Zwei-Faktor-Authentifizierung nutzbar machen, nimmt der Administrator vor ([Zwei-Faktor-Authentifizierung: Systemeinstellungen](/de/login_2factor_setting)).

## Methoden der Zwei-Faktor-Authentifizierung
Derzeit sind die folgenden 2 Methoden der Zwei-Faktor-Authentifizierung nutzbar.  
Welche Methode bei Ihnen gilt, erfahren Sie vom Administrator.

##### E-Mail
Nach der Anmeldung mit ID und Passwort kommt an die gespeicherte E-Mail-Adresse eine E-Mail mit dem Authentifizierungscode.  
Wenn Sie diesen Authentifizierungscode am Bildschirm eingeben, ist die Anmeldung abgeschlossen.

##### Google Authenticator
Nach der Anmeldung mit ID und Passwort erfolgt die Zwei-Faktor-Authentifizierung mit Google Authenticator.

### Schritte der Zwei-Faktor-Authentifizierung (E-Mail)

- Geben Sie im Anmeldebildschirm ID und Passwort ein und klicken Sie auf die Schaltfläche [Anmelden].
![Bildschirm der Systemeinstellungen](../img/login/login_2factor11.png)  

- Der Bildschirm der Zwei-Faktor-Authentifizierung erscheint, mit einem Eingabefeld für den Authentifizierungscode.
![Bildschirm der Systemeinstellungen](../img/login/login_2factor12.png)  

- Der Authentifizierungscode kommt an die E-Mail-Adresse des angemeldeten Benutzers. Sehen Sie dort nach.
![Bildschirm der Systemeinstellungen](../img/login/login_2factor13.png)  

### Schritte der Zwei-Faktor-Authentifizierung (Google Authenticator)

- Geben Sie im Anmeldebildschirm ID und Passwort ein und klicken Sie auf die Schaltfläche [Anmelden].
![Bildschirm der Systemeinstellungen](../img/login/login_2factor11.png)  

- Der Bildschirm der Zwei-Faktor-Authentifizierung erscheint, mit einem Eingabefeld für den Authentifizierungscode.
![Bildschirm der Systemeinstellungen](../img/login/login_2factor15.png)  

- Bei der ersten Anmeldung muss zuerst Google Authenticator eingerichtet werden.  
Wenn Sie auf die Schaltfläche [Absenden] klicken, wird eine E-Mail für die Registrierung von Google Authenticator an die gespeicherte E-Mail-Adresse gesendet.
![Bildschirm der Systemeinstellungen](../img/login/login_2factor5.png)  

- An die E-Mail-Adresse des angemeldeten Benutzers kommt die URL für die Registrierung von Google Authenticator. Klicken Sie darauf.  
![Bildschirm der Systemeinstellungen](../img/login/login_2factor6.png)  

- Nach dem Klick auf die URL erscheint der Bildschirm zur Installation der Zwei-Faktor-Authentifizierung. Führen Sie step1 bis 3 aus.  
Wenn Sie den Authentifizierungscode richtig eingeben und absenden, ist die Anmeldung mit Zwei-Faktor-Authentifizierung abgeschlossen.

![Bildschirm der Systemeinstellungen](../img/login/login_2factor7.png)  

> Wenn Sie bei der Zwei-Faktor-Authentifizierung den Authentifizierungscode öfter als eine bestimmte Zahl von Malen falsch eingeben, wird die Anmeldung von der Verbindung gesperrt, über die die Authentifizierung lief. Bitte beachten Sie das.

## Wenn Sie das Smartphone gewechselt oder verloren haben
- **Smartphone gewechselt oder App gelöscht:** Klicken Sie auf der Seite für den Authentifizierungscode auf „Registrierungs-E-Mail für die Google-Zwei-Faktor-Authentifizierung erneut senden“. Öffnen Sie den Link in der E-Mail und lesen Sie den QR-Code mit dem neuen Smartphone ein. Das alte Smartphone zeigt weiterhin dieselben Codes an; löschen Sie deshalb den Eintrag, der dort noch vorhanden ist.
- **Smartphone verloren oder gestohlen:** Wenden Sie sich sofort an den Administrator. Für Administratoren: [So wird die Registrierung wiederholt](/de/login_2factor_setting?id=reset-phone).
