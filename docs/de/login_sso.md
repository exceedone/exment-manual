# Anmeldeeinstellungen (SSO)
Diese Seite behandelt von den Anmeldeeinstellungen von Exment das Single Sign-on (SSO). Sie richtet sich an Systemadministratoren.  
Mit SSO können Sie sich mit dem Konto eines externen Dienstes (Google, Microsoft 365, ein interner Authentifizierungsserver usw.) bei Exment anmelden.

- Die nutzbaren Anmeldearten stehen unten unter „Anmeldearten“.
- Wie Sie einen Provider hinzufügen, steht unten unter „So verwalten Sie die Anmeldeeinstellungen“.

## Anmeldearten
Exment hat neben der Standardanmeldung noch weitere Anmeldearten.

| Art | Wie die Anmeldung abläuft | Wofür vor allem | Seite mit den Einstellungen |
|---|---|---|---|
| Standard | Anmeldung mit dem Benutzer und dem Passwort, die in Exment gespeichert sind | Wenn Sie keine andere Authentifizierung verwenden | [Anmeldeeinstellungen](/de/login_setting) |
| OAuth | Anmeldung im Bildschirm eines eingetragenen Providers (Google usw.) | Wenn Sie Konten von Google, Microsoft 365 usw. verwenden | [Single Sign-on (OAuth)](/de/login_oauth) |
| SAML | Anmeldung im Bildschirm eines eingetragenen Providers (Keycloak usw.) | Wenn es im Unternehmen einen Authentifizierungsserver (IdP) gibt | [Single Sign-on (SAML)](/de/login_saml) |
| LDAP | Auf der Anmeldeseite von Exment geben Sie ID und Passwort von LDAP (Active Directory usw.) ein | Wenn Sie ID und Passwort des internen Active Directory verwenden | [Anmeldeeinstellungen (LDAP)](/de/login_ldap) |

Bei OAuth und SAML erscheint der Anmeldebildschirm beim Provider. Bei LDAP prüft Exment die ID und das Passwort, die im Anmeldebildschirm von Exment eingegeben wurden, beim LDAP-Server.

<figure class="dg" data-dg="sso" role="group" aria-label="Ablauf der Anmeldung mit SSO">
<div class="dg-row">
<div class="dg-node c-teal v"><i class="dg-i i-login"></i><div class="dg-t"><b>Anmeldebildschirm von Exment</b></div></div>
<div class="dg-col lanes">
<div class="dg-row keep">
<div class="dg-arrow"><span>Schaltfläche</span></div>
<div class="dg-node c-violet h"><i class="dg-i i-globe"></i><div class="dg-t"><b>Bildschirm des Providers</b><small>OAuth, SAML</small></div></div>
</div>
<div class="dg-row keep">
<div class="dg-arrow"><span>ID, Passwort</span></div>
<div class="dg-node c-gray h"><i class="dg-i i-server"></i><div class="dg-t"><b>LDAP-Server</b><small>Exment prüft</small></div></div>
</div>
</div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue main v"><i class="dg-i i-user"></i><div class="dg-t"><b>Benutzer in Exment suchen</b><small>sonst anlegen (Benutzer erstellen)</small></div></div>
</div>
<figcaption>Bei OAuth und SAML führt die Anmeldeschaltfläche von Exment zum Bildschirm des Providers und nach der Anmeldung zurück zu Exment. Bei LDAP prüft Exment ID und Passwort beim LDAP-Server. In allen Fällen wird der Benutzer in Exment gesucht oder angelegt, und dann wird angemeldet</figcaption>
</figure>

### Standard
Bei dieser Art legen Sie den Benutzer in der Datenbank von Exment an, setzen ein Passwort und melden sich mit diesem Benutzer und Passwort an.  


### OAuth
Die Anmeldung mit Single Sign-on im OAuth-Format.  
Nach dem Klick auf die Anmeldeschaltfläche kommen Sie zum Anmeldebildschirm des vorher eingetragenen Providers und melden sich dort an.  

- [Single Sign-on (OAuth)](/de/login_oauth)
  
※Beispiele für Provider:  

- Google
- Facebook
- Office365 (Microsoft 365)


### SAML
Die Anmeldung mit Single Sign-on im SAML-Format.  
Nach dem Klick auf die Anmeldeschaltfläche kommen Sie zum Anmeldebildschirm des vorher eingetragenen Providers und melden sich dort an.  
  
- [Single Sign-on (SAML)](/de/login_saml)
  
※Beispiele für Provider:  

- OpenAM
- Keycloak
- ADFS


### LDAP
Die Anmeldung im LDAP-Format.  
Wenn Sie auf der Anmeldeseite von Exment ID und Passwort eingeben und auf die Anmeldeschaltfläche klicken, wird über LDAP authentifiziert, und die Benutzerdaten werden übernommen.  
Es kann nur eine LDAP-Anmeldeeinstellung aktiv sein.
  
- [Anmeldeeinstellungen (LDAP)](/de/login_ldap)
  
※Beispiele für Provider:  

- Active Directory


## Synchronisierung von Benutzern und Organisationen
Hier steht, wie Benutzer in Exment angelegt und aktualisiert werden, wenn sich jemand über OAuth (Microsoft 365, Entra ID, Google usw.), SAML oder LDAP (Active Directory) anmeldet. Eine Synchronisierung mit Benutzern und Organisationen anderer Dienste zu festen Zeiten gibt es nicht.

### Was in welche Richtung synchronisiert wird
| Anderer Dienst | Richtung | Exment | Wann |
| --- | --- | --- | --- |
| Benutzer (Name, E-Mail-Adresse usw., die zugeordneten Felder) | → | Benutzer | Bei der Anmeldung. Wenn „Benutzer erstellen“ auf YES steht, werden fehlende Personen angelegt. Wenn „Benutzerinformationen aktualisieren“ auf YES steht, wird ab der zweiten Anmeldung bei jeder Anmeldung aktualisiert |
| Avatar | → | Avatar des Anmeldebenutzers | Beim Anlegen und wenn „Benutzerinformationen aktualisieren“ auf YES steht |
| (keine) | → | Rollengruppe | Nur beim Anlegen eines neuen Benutzers wird er in die Rollengruppe aus „Rollengruppen-Einstellungen“ aufgenommen. Später wird nichts geändert |
| Organisationen, Gruppen, Zugehörigkeit | — | Organisationen | Werden nicht synchronisiert |

Von Exment in andere Dienste wird nichts geschrieben.

### Abstände und Start von Hand
- Es läuft nur, wenn sich die Person anmeldet. Einen Ablauf zu festen Zeiten (Verzeichnissynchronisierung, SCIM) gibt es nicht.
- Die Angaben von Personen, die sich nicht anmelden, werden nicht aktualisiert.

### Bei Konflikten und Löschungen
- Wenn „Benutzerinformationen aktualisieren“ auf YES steht, überschreiben die Werte des anderen Dienstes die Werte, die in Exment geändert wurden. Bei NO bleiben nach dem Anlegen die Werte von Exment.
- Wenn Sie einen Benutzer im anderen Dienst löschen oder sperren, bleibt der Benutzer in Exment erhalten. Die Person kann sich nicht mehr über SSO anmelden, aber die Anmeldung mit Passwort und API-Schlüssel können bestehen bleiben. Sperren oder löschen Sie bei ausgeschiedenen Personen auch den Anmeldebenutzer in Exment.
- Organisationen übernehmen Sie aus anderen Systemen mit dem [Datenimport](/de/data_import_export) oder mit der [API für die Mitglieder von Organisationen und Rollengruppen](/api_members).

### Anhalten und Protokolle
- Wenn Sie eine Anmeldeeinstellung „deaktivieren“, enden die Anmeldung über diese Art sowie das Anlegen und Aktualisieren von Benutzern. Bereits angelegte Benutzer bleiben erhalten.
- Das Anlegen von Benutzern und der Erfolg oder Misserfolg von Anmeldungen werden in den Anmeldeprotokollen der Protokollverwaltung festgehalten.

### Schlüssel und Berechtigungen
- Je nach Art brauchen Sie Client-ID und Secret (OAuth), das Zertifikat des IdP (SAML) oder Bind-Benutzer und Passwort (LDAP). Die Werte erstellen Sie in der Verwaltung des anderen Dienstes, wie auf der Seite der jeweiligen Art beschrieben.
- Die Seite der Anmeldeeinstellungen können Systemadministratoren nutzen.

## So verwalten Sie die Anmeldeeinstellungen
1. Öffnen Sie als Systemadministrator im linken Menü „Administratoreinstellungen“ → „Anmeldeeinstellungen“ (die URL ist `http(s)://(URL von Exment)/login_setting`, also die URL von Exment und `/login_setting`).
2. Klicken Sie oben rechts auf [+ Neu].
3. Wählen Sie unter „Anmeldetyp“ „OAuth“, „SAML“ oder „LDAP“. Nach dem Speichern lässt sich das nicht mehr ändern.
4. Geben Sie unter „Anzeigename der Anmeldeeinstellung“ einen Namen ein, an dem Sie die Einstellung in der Liste erkennen.
5. Geben Sie die Felder der jeweiligen Art ein (Provider, Client-ID, Zertifikat, Server usw.). Was Sie eingeben, steht auf der Seite der jeweiligen Art.
    - [Single Sign-on (OAuth)](/de/login_oauth)
    - [Single Sign-on (SAML)](/de/login_saml)
    - [Anmeldeeinstellungen (LDAP)](/de/login_ldap)
6. Legen Sie die „Benutzereinstellungen“ fest.

    | Feld | Inhalt |
    | --- | --- |
    | Spalte für die Kontosuche | Die Spalte des Benutzers in Exment, die mit dem Wert vom Provider verglichen wird. Sie wählen sie aus den eindeutigen Spalten der Benutzertabelle (E-Mail-Adresse, Benutzercode usw.). Anfangswert ist die E-Mail-Adresse |
    | Benutzer erstellen | YES: Wenn sich ein Benutzer anmeldet, den es in Exment nicht gibt, wird er angelegt. NO: Der Benutzer muss vorher in Exment angelegt werden |
    | Rollengruppen-Einstellungen | Erscheint, wenn „Benutzer erstellen“ auf YES steht. Die Rollengruppe, die neu angelegte Benutzer am Anfang erhalten |
    | Benutzerinformationen aktualisieren | YES: Bei jeder Anmeldung werden die Benutzerinformationen in Exment mit den Werten des Providers aktualisiert |

7. Legen Sie unter „Einstellungen der Anmeldeschaltfläche“ Name und Farbe der Schaltfläche im Anmeldebildschirm fest (OAuth, SAML).
8. Klicken Sie zum Speichern auf [Senden]. Zu diesem Zeitpunkt ist die Einstellung noch nicht aktiv.
9. Klicken Sie oben rechts im Bearbeitungsbildschirm auf [Anmeldetest] und prüfen Sie, ob die Anmeldung funktioniert.
10. Wenn Sie auf [Aktivieren] klicken, lässt sich die Anmeldung im Anmeldebildschirm verwenden.

> ※Die URL gilt für die Standardeinstellung ohne „/admin“ (Websites, die ab v7.2.1 neu installiert wurden). Wenn `ADMIN_ROUTE_PREFIX` in `.env` einen Wert hat (bei Websites aus früheren Versionen ist es „admin“), hängen Sie diesen Wert an die URL der Website an (Beispiel: `http(s)://(URL von Exment)/admin/login_setting`). Einzelheiten stehen unter [„admin“ in der URL ändern oder entfernen](/de/additional_prefix).

- Bis v7.0 nehmen Sie die „Anmeldeeinstellungen“ ins Menü auf.  
Öffnen Sie die Seite „Administratoreinstellungen“ > „Menü“ und wählen Sie den Menütyp „Systemmenü“. Unter Ziel erscheint „Anmeldeeinstellungen“. Wählen Sie es und speichern Sie.  
※Bis v7.0 stehen die „Anmeldeeinstellungen“ in der Standardeinstellung nicht im Menü.

![Liste der Anmeldeeinstellungen](../img/login/login_setting4.png)  
  

### SSO-Einstellungen
Die Einstellungen für SSO insgesamt. Sie stehen im Bildschirm „Anmeldeeinstellungen“ unter „Detaileinstellungen“.  
※Sie erscheinen nur, wenn mindestens 1 aktives SSO vorhanden ist.

#### Standardanmeldung anzeigen
Bei YES erscheinen das Anmeldeformular mit ID und Passwort von Exment und die Anmeldeschaltflächen.  
※Wenn die Anmeldung nur über SAML oder OAuth möglich sein soll, wählen Sie NO. Dann erscheint das Standard-Anmeldeformular für Benutzer-ID und Passwort nicht mehr.

![SSO-Anmeldebildschirm](../img/quickstart/sso1.png)


#### Zur SSO-Anmeldung weiterleiten
Bei YES kommt der Benutzer beim Öffnen des Anmeldebildschirms direkt zur Anmeldeseite des SSO, ohne dass die Anmeldeseite von Exment erscheint.  
※Dieses Feld erscheint nur, wenn „Standardanmeldung anzeigen“ auf NO steht. Es wirkt nur, wenn es insgesamt genau 1 Provider für SAML und OAuth gibt.

#### Zulässige Domains
Hier tragen Sie die Domains ein, wenn Sie festlegen möchten, welche Domains sich anmelden dürfen. Mehrere Domains trennen Sie durch Zeilenumbrüche.  
Wenn sich ein Benutzer einer anderen Domain anmeldet, erscheint ein Fehler.  

Beispiel: Wenn nur Konten der internen Domain `example.co.jp` erlaubt sein sollen, geben Sie `example.co.jp` ein.


### SSO-Anmeldung deaktivieren
Wenn Sie die Einstellungen der SSO-Anmeldung aus irgendeinem Grund zwangsweise deaktivieren möchten, nehmen Sie die folgende Einstellung vor.  
Das hilft zum Beispiel, wenn sich wegen einer falschen SSO-Einstellung niemand mehr anmelden kann.

- Öffnen Sie die Datei „.env“ im Ordner des Projekts und ergänzen Sie Folgendes.  
※Wie Sie die Konfigurationsdatei ändern, steht in der [Liste der Einstellungswerte](/de/config).

~~~
EXMENT_CUSTOM_LOGIN_DISABLED=true
~~~

- Führen Sie im Exment-Ordner `php artisan config:cache` aus. Bis dahin wird die Änderung nicht wirksam. Näheres steht unter [Änderung übernehmen](/de/config?id=Änderung-übernehmen).

Mit dieser Einstellung erscheint im Anmeldebildschirm das normale Anmeldeformular mit ID und Passwort. Wenn die Korrektur erledigt ist, löschen Sie diese Zeile wieder und führen Sie `php artisan config:cache` noch einmal aus.

Wenn Sie kein Exment-Passwort haben, erstellen Sie eines mit dem folgenden Befehl auf dem Server (`--random=1` erzeugt das Passwort automatisch).

~~~
php artisan exment:resetpassword --user_code=(Benutzercode) --random=1
~~~


### Validierung bei der SSO-Anmeldung
Bei der Anmeldung über SSO werden die Benutzerdaten, die vom Provider kommen (im Folgenden „Provider-Benutzer“), nach den folgenden Regeln geprüft (validiert).  

- Wenn beim Provider-Benutzer die Angabe einer Spalte fehlt, die in der Benutzertabelle „Erforderlich“ ist, gibt es einen Fehler.
- Wenn in den SSO-Einstellungen „Benutzer erstellen“ auf YES steht und die Anmeldung bei Exment zum ersten Mal erfolgt, wird mit den Einstellungen der Benutzertabelle von Exment geprüft (zulässige Zeichen, Länge der Zeichenfolge usw.).
- Wenn in den SSO-Einstellungen „Benutzerinformationen aktualisieren“ auf YES steht und die Anmeldung mit einem Benutzer erfolgt, der schon in Exment gespeichert ist, wird ebenfalls mit den Einstellungen der Benutzertabelle von Exment geprüft (zulässige Zeichen, Länge der Zeichenfolge usw.).

Bei einem Fehler erscheint die Ursache auf dem Bildschirm. Sie wird auch in die Protokolldatei geschrieben.


### Sonstiges
- Nach einer Aktualisierung von einer Version unter v3.3.0 auf v3.3.0 oder höher kann es einen Fehler geben, wenn die Anmeldung über einen Provider erfolgt, dessen Benutzercode einen „Punkt (.)“ enthält.  
Beheben Sie das dann wie folgt.
    - Öffnen Sie in den „Spalteneinstellungen“ der Tabelle „Benutzer“ den Bearbeitungsbildschirm der Spalte „Benutzercode“.
    - Kreuzen Sie bei der Option „Zulässige Zeichen“ den „Punkt“ an und speichern Sie.


- In der Anfangseinstellung bleibt der Anmeldestatus erhalten, bis eine bestimmte Zeit (120 Minuten) vorbei ist, auch wenn Sie den Browser angemeldet schließen.  
Sie können einstellen, dass beim Schließen des Browsers automatisch abgemeldet wird. Öffnen Sie die Datei „.env“ und ergänzen Sie Folgendes.  
※Wie Sie die Konfigurationsdatei ändern, steht in der [Liste der Einstellungswerte](/de/config).

~~~
EXMENT_SESSION_EXPIRE_ON_CLOSE=true
~~~

- Führen Sie danach `php artisan config:cache` aus ([Änderung übernehmen](/de/config?id=Änderung-übernehmen)).

## Häufige Probleme
| Problem | Was Sie prüfen |
| --- | --- |
| Im Anmeldebildschirm erscheint keine SSO-Schaltfläche | Ob Sie auf [Aktivieren] geklickt haben. Ob „Aktiv“ in der Liste auf YES steht |
| Es erscheint „Die Bibliothek zum Ausführen von (Art) ist nicht eingerichtet.“ | Die Schritte mit `composer require` auf der Seite der jeweiligen Art ([SAML](/de/login_saml), [LDAP](/de/login_ldap), [OAuth](/de/login_oauth)) |
| Die Anmeldung beim Provider klappt, aber Exment zeigt einen Fehler | „Benutzer erstellen“ steht auf NO, und den Benutzer gibt es in Exment nicht. Oder die Regeln unter [Validierung bei der SSO-Anmeldung](#validierung-bei-der-sso-anmeldung) sind nicht erfüllt |
| Auch Konten anderer Firmen können sich anmelden | Legen Sie [Zulässige Domains](?id=zulässige-domains) fest |
| Wegen einer falschen SSO-Einstellung kann sich niemand anmelden | [SSO-Anmeldung deaktivieren](#sso-anmeldung-deaktivieren) |
| Ein zweites LDAP lässt sich nicht aktivieren | Es kann nur ein LDAP aktiv sein. Deaktivieren Sie zuerst das andere LDAP |

## Nächste Seite
- [Single Sign-on (OAuth)](/de/login_oauth)
- [Single Sign-on (SAML)](/de/login_saml)
- [Anmeldeeinstellungen (LDAP)](/de/login_ldap)
- [Zwei-Faktor-Authentifizierung, Systemeinstellungen](/de/login_2factor_setting)
