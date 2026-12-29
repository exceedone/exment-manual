# SNS-Werkzeug (offizielles Plugin)
„SNS-Werkzeug“ (Exment Plugin SNS) ist das **offizielle Plugin**, mit dem Sie über die SNS-Konten Ihres Unternehmens Nachrichten an Ihre Kunden senden. Es ist kostenlos.  
Diese Seite richtet sich an Systemadministratoren, die das SNS-Werkzeug installieren und einrichten, und an Mitarbeitende, die damit Nachrichten senden. **Zurzeit wird das offizielle LINE-Konto (Messaging API) unterstützt.** Meta (Facebook, Instagram), X und Google folgen und erscheinen in den Bildschirmen als „Demnächst“.

- **Konten**: die Liste Ihrer SNS-Konten mit Freunden / Followern, den in diesem Monat gesendeten Nachrichten und dem letzten Empfang. Ein Dashboard fasst alle Konten zusammen
- **Freunde und Tags**: Wer das Konto als Freund hinzufügt, wird automatisch als Freund angelegt. Mit Tags grenzen Sie die Empfänger ein
- **Nachrichtenvorlagen**: Text, Bild und Buttons
- **Senden**: eine Nachricht an einen Freund, nach Tags eingegrenzte Rundsendungen (oder an alle), Schritt-Nachrichten (Szenarien)
- **Abmeldung, Nachrichtenprotokoll**: Freunde können Nachrichten mit einem Wort oder einem Button stoppen und fortsetzen. Gesendetes und Empfangenes wird protokolliert

- Quellcode und Beschreibung: [exceedone/exment-plugins (sns)](https://github.com/exceedone/exment-plugins/tree/main/sns)
- Lizenz: GPL-3.0 (wie Exment)
- Name in der Pluginliste: Exment Plugin SNS (Social-Media-Werkzeug). Der interne Name ist `ExmentSns`, die URL `/admin/plugins/exment_sns`.
- Konten, Freunde, Tags, Nachrichtenvorlagen, Szenarien und Rundsendungen sind gewöhnliche Tabellen von Exment. Spalten, Ansichten, Berechtigungen und API funktionieren wie gewohnt.

Das ist nicht die [LINE-Anbindung](/de/line) von Exment selbst, die Benachrichtigungen von Exment an die Mitarbeitenden sendet. **Verwenden Sie einen anderen LINE-Kanal als den für die LINE-Benachrichtigungen von Exment** (ein Kanal kann nur eine Webhook-URL haben).

## Ablauf
```
Systemadministrator: installieren und „SNS-Werkzeug“ verwenden → Einrichtung → LINE-Konto hinzufügen (Channel ID, Channel Secret) → Webhook-URL in LINE eintragen, Webhook und Senden einschalten
SNS-Mitarbeiter, SNS-Versender: Tags und Nachrichtenvorlagen → Szenarien (Schritt-Nachrichten) → Rundsendung: Test, dann senden → Nachrichtenprotokoll und Dashboard
```

Die Funktionen sind zunächst aus: Bis „An SNS senden“ eingeschaltet ist, wird nichts gesendet.

## Voraussetzungen
- Exment 7.3.3 oder neuer (es verwendet die Funktionsverwaltung und die Verschlüsselung von Geheimnissen).
- Exment muss unter einer `https://`-URL mit gültigem SSL-Zertifikat veröffentlicht sein, die LINE aus dem Internet erreicht (LINE sendet Hinzufügungen als Freund, Blockierungen und Nachrichten an die Webhook-URL).
- Der [Aufgabenplan](/de/additional_task_schedule) muss laufen. Die minütliche Verarbeitung des Plugins sendet Schritt-Nachrichten, geplante Rundsendungen und Wiederholungen.
- Ein offizielles LINE-Konto mit aktivierter Messaging API und **ein Kanal nur für dieses Plugin**.

## Vor dem Start: die Seite von LINE
Erledigen Sie Folgendes in [LINE Developers](https://developers.line.biz/) und im LINE Official Account Manager.

1. Legen Sie ein offizielles LINE-Konto an und aktivieren Sie die Messaging API. Dabei entstehen ein Provider und ein Messaging-API-Kanal. **Ein Messaging-API-Kanal ist ein Konto des SNS-Werkzeugs.**
2. Unter „Basic settings“ des Kanals finden Sie die **Channel ID** (eine Zahl) und das **Channel Secret** (32 Buchstaben und Ziffern). Sie tragen sie später in Exment ein.
3. Wenn dieses Plugin die Begrüßung und die Antworten sendet, schalten Sie die automatischen Antworten und die Begrüßungsnachricht von LINE aus.

Verwenden Sie nicht den Kanal, den die [LINE-Anbindung](/de/line) von Exment für Benachrichtigungen nutzt. Ein Kanal kann nur eine Webhook-URL haben, daher würde eine der beiden nichts mehr empfangen.

## Installation und Einrichtung
※Die Veröffentlichung wird vorbereitet (0.2.0). Danach können Sie es wie die anderen offiziellen Plugins unter „Kostenlose offizielle Plugins“ in der „Funktionsverwaltung“ und aus den [Releases auf GitHub](https://github.com/exceedone/exment-plugins/releases) installieren ([Offizielle Plugins und Pakete](/de/plugin_official)).

1. Installieren Sie das Plugin und stellen Sie unter „Administratoreinstellungen“ → „[Funktionsverwaltung](/de/feature)“ „SNS-Werkzeug“ auf „Verwenden“ (siehe den nächsten Abschnitt).
2. Öffnen Sie im linken Menü „SNS“ (oder `/admin/plugins/exment_sns`), dann „Einrichtung“, und klicken Sie auf „Einrichtung ausführen“. Die Tabellen (Konten, Freunde, Tags, Nachrichtenvorlagen, Szenarien und ihre Schritte, Rundsendungen, Einwilligungen) und die Rollengruppen (SNS-Administratoren, SNS-Mitarbeiter, SNS-Versender) werden angelegt.
3. Nehmen Sie die Benutzer in die Rollengruppen auf ([Rollen und Berechtigungen](/de/plugin_sns?id=Rollen-und-Berechtigungen)).

Eine erneute Einrichtung lässt Vorhandenes unverändert, auch Ihre Änderungen („Erneut ausführen (Fehlendes ergänzen)“). Führen Sie sie nach einer Aktualisierung erneut aus, wenn der Bildschirm meldet, dass eine neuere Version der Tabellen verfügbar ist.

## Die Funktionen einschalten (Funktionsverwaltung)
Das Plugin hat drei Zeilen unter „Administratoreinstellungen“ → „Funktionsverwaltung“. **Nach der Installation stehen alle auf „Nicht verwenden“.** Solange eine Zeile aus ist, antworten ihre Bildschirme und Adressen mit 404.

| Zeile | Was sie umfasst |
| --- | --- |
| „SNS-Werkzeug“ (`exment_sns.app`) | Die Bildschirme des Plugins, die minütliche Verarbeitung, das Dashboard |
| „An SNS senden“ (`exment_sns.send`) | Jedes Senden an die SNS (Schritt-Nachrichten, Rundsendungen, eine Nachricht an einen Freund, Begrüßungen, Antworten). Solange es aus ist, wird nichts gesendet. Geplantes bleibt und wird nach dem Einschalten fortgesetzt |
| „Webhook von SNS“ (`exment_sns.webhook`) | Die öffentlichen Adressen, über die die SNS Hinzufügungen als Freund, Blockierungen, Nachrichten und Button-Klicks melden (`/exment-sns/webhook/{sns}/{key}`, eine je Konto) |

- „An SNS senden“ und „Webhook von SNS“ funktionieren nur, solange „SNS-Werkzeug“ auf „Verwenden“ steht.
- Solange „An SNS senden“ oder „Webhook von SNS“ aus ist, zeigen die Bildschirme des Plugins oben einen Hinweis mit dem Link „Funktionsverwaltung öffnen“.
- Eine Demo-Website (der Demomodus von Exment) sendet nie, auch wenn es eingeschaltet ist.

Empfohlene Reihenfolge: „SNS-Werkzeug“ einschalten, das Konto verbinden und testen, „Webhook von SNS“ einschalten und zuletzt „An SNS senden“.

## Ein LINE-Konto hinzufügen
Ein SNS-Administrator klickt unter „Konten“ (dem ersten Bildschirm des Plugins) auf „Konto hinzufügen“. Lassen Sie „SNS“ auf „LINE“ und geben Sie Folgendes ein.

| Feld | Eingabe |
| --- | --- |
| „Name“ | Der Name, der im Plugin angezeigt wird |
| „Basic-ID“ | Die ID, die mit @ beginnt (z. B. `@abc1234`). Nur zur Anzeige |
| „Status“ | „In Verwendung“ oder „Gestoppt“. Von einem gestoppten Konto wird nichts gesendet |
| „Zeitzone“ | Für die Ruhezeiten und für „Tage danach um“ der Schritt-Nachrichten (z. B. `Asia/Tokyo`) |
| „Ruhezeiten (von)“ / „Ruhezeiten (bis)“ | In dieser Zeit werden keine Schritt-Nachrichten gesendet; sie werden auf das Ende verschoben (z. B. 21:00 bis 9:00) |
| „Begrüßung beim Hinzufügen“ | Die Vorlage, die gesendet wird, wenn jemand das Konto als Freund hinzufügt. Sie wird als Antwort gesendet und zählt nicht zu den Nachrichten des Monats |
| „Wörter zum Abmelden“ / „Wörter zum Anmelden“ | Eines pro Zeile. Anfangs „配信停止“ und „stop“ / „配信再開“ und „start“ ([Abmeldung](/de/plugin_sns?id=Abmeldung)) |

Ändern Sie „SNS“ eines Kontos später nicht.

### Verbindungseinstellungen
Der Bildschirm des Kontos zeigt Status, Zeitzone, Ruhezeiten, „Verbindung“ („Festgelegt“ oder „Nicht festgelegt“), die „Webhook-URL“ und die letzten Anfragen von LINE. Darunter trägt ein SNS-Administrator die „Verbindungseinstellungen (nur SNS-Administratoren)“ ein.

1. Wählen Sie unter „Access Token“ die Option „Jedes Mal ein kurzfristiges Token aus Channel ID und Secret holen (empfohlen)“.
2. Tragen Sie „Channel ID“ und „Channel Secret“ aus LINE Developers ein und klicken Sie auf „Speichern“.

- Mit „Langfristiges Token verwenden“ fügen Sie stattdessen ein „Langfristiges Channel Access Token“ ein. Ein langfristiges Token läuft nie ab; gelangt es an Dritte, kann jeder Nachrichten von diesem Konto senden. Verwenden Sie nach Möglichkeit kurzfristige Tokens.
- Eingegebene Werte werden verschlüsselt gespeichert und nie wieder angezeigt. Der Bildschirm zeigt nur „Festgelegt“ oder „Nicht festgelegt“. Lassen Sie ein Feld leer, um den aktuellen Wert zu behalten.
- In der Kontenliste zeigt ein Konto ohne Verbindungseinstellungen „Verbindung noch nicht eingerichtet“.

### Verbindung testen
Klicken Sie auf „Verbindung testen“. Wenn es funktioniert, erscheint „Mit LINE verbunden (Name des Bots)“ und die Zahl der in diesem Monat verbleibenden Nachrichten. Wenn nicht, steht der Grund nach „Keine Verbindung zu LINE:“.

### Webhook-URL
1. Kopieren Sie die „Webhook-URL“ vom Bildschirm des Kontos (`https://<Website>/exment-sns/webhook/line/<Schlüssel aus 24 Zeichen>`).
2. Tragen Sie sie in den „Messaging API“-Einstellungen des Kanals in LINE Developers als „Webhook URL“ ein und schalten Sie „Use webhook“ und „Webhook redelivery“ ein.
3. Stellen Sie in der Funktionsverwaltung „Webhook von SNS“ auf „Verwenden“ und klicken Sie in LINE Developers auf „Verify“.
4. Wenn „Zuletzt von der SNS erreicht“ auf dem Bildschirm des Kontos eine Uhrzeit zeigt, ist die Verbindung hergestellt.

- Der Schlüssel in der URL ist nicht geheim: Geschützt wird sie durch die Signatur von LINE, die mit dem Channel Secret geprüft wird.
- „Neuen Webhook-Schlüssel erzeugen“ ändert die URL. Tragen Sie die neue URL erneut in LINE Developers ein.
- Wenn nichts ankommt, zeigt „Letzte abgelehnte Anfrage von LINE“ auf dem Bildschirm des Kontos Uhrzeit und Grund ([Häufige Probleme](/de/plugin_sns?id=Häufige-Probleme)).

## Freunde und Tags
- Wer das LINE-Konto als Freund hinzufügt, erscheint automatisch unter „Freunde“. Blockieren und Entsperren ändern den „Status“ („Freund“ oder „Blockiert“).
- „Freunde“ lässt sich nach Konto, Tag und Status eingrenzen. Der Bildschirm eines Freundes zeigt seine Tags, die Abmeldung, die Szenarien, in denen er ist, und die Nachrichten mit ihm.
- Tags legen Sie in der Tabelle „SNS-Tags“ an (über „Tabellen“ oben im Plugin). Sie setzen sie im Feld „Tags“ des Freundes, mit einem Button einer Nachricht (`tag_add` / `tag_remove`) oder nach einem Schritt eines Szenarios.
- Tags dienen zum Eingrenzen von Rundsendungen und zum Starten und Stoppen von Szenarien.
- Ist ein Freund ein Mitarbeiter, verknüpfen Sie ihn unter „Verknüpfter Exment-Benutzer“ mit einem Benutzer von Exment.

## Nachrichtenvorlagen
Vorlagen legen Sie in der Tabelle „SNS-Nachrichtenvorlagen“ an. Sie werden für Nachrichten an einen Freund, Rundsendungen, Szenarien und die Begrüßung verwendet.

| Art | Inhalt |
| --- | --- |
| „Text“ | Ein Text. `{name}` wird zum Anzeigenamen des Freundes (bei Rundsendungen leer) |
| „Bild“ | Ein Bild von einer `https://`-URL |
| „Buttons“ | Ein Titel, ein Text und bis zu 4 Buttons, auf Wunsch mit einem Bild darüber. Der Text darf bis zu 160 Zeichen lang sein (60 mit Titel oder Bild). Tragen Sie einen „Alternativtext (in Benachrichtigungen angezeigt)“ ein |

Schreiben Sie die Buttons einen pro Zeile als `Beschriftung|Aktion|Wert`. Die Aktionen sind `url`, `message`, `tag_add`, `tag_remove`, `scenario` und `optout` (der Wert ist die ID eines Tags oder eines Szenarios). Beispiel: `Mehr erfahren|url|https://example.com/`

## An einen Freund senden
Auf dem Bildschirm eines Freundes sendet „An diesen Freund senden“ eine Vorlage oder einen eingegebenen Text. Das verbraucht 1 Nachricht des Monats. An einen Freund, der das Konto blockiert oder sich abgemeldet hat, kann nicht gesendet werden. Senden können SNS-Versender und SNS-Administratoren.

## Rundsendungen
Eine Rundsendung legen SNS-Mitarbeiter als Entwurf an und testen sie; danach sendet sie ein SNS-Versender.

1. Klicken Sie unter „Broadcasts“ auf „Neuer Broadcast“ und geben Sie „Betreff“, „Konto“, „Empfänger“ („Nach Tags eingrenzen“ oder „Alle“), „Tags (eines davon)“, „Ausgeschlossene Tags“, „Nachrichtenvorlagen“ (bis zu 5) und „Sendezeit“ ein.
2. Klicken Sie auf „Test senden (an Testfreunde)“. Der Test geht an die Freunde, bei denen „Testempfänger“ auf Ja steht; setzen Sie es bei Ihrem eigenen Freund-Datensatz (Ihrem eigenen LINE). Ändert sich der Inhalt nach dem Test, testen Sie erneut.
3. Ein SNS-Versender (oder ein SNS-Administrator) prüft die Zahl der Empfänger und die in diesem Monat verbleibenden Nachrichten und klickt auf „Senden“. Bei einer künftigen „Sendezeit“ heißt der Button „Planen“.

- **Reichen die verbleibenden Nachrichten des Monats nicht, wird nichts gesendet.** Abgemeldete Freunde werden nicht mitgezählt.
- „Nach Tags eingrenzen“ sendet an die Freunde mit einem der Tags, 500 Freunde pro Anfrage (Multicast). „Alle“ verwendet den Broadcast von LINE, wenn sich niemand abgemeldet hat; sonst wird per Multicast ohne die abgemeldeten Freunde gesendet.
- Eine geplante Rundsendung sendet die minütliche Verarbeitung zur geplanten Zeit. „Planung abbrechen“ ist bis 5 Minuten vorher möglich.
- Eine gesendete Rundsendung lässt sich nicht rückgängig machen.

## Schritt-Nachrichten (Szenarien)
Ein Szenario sendet mehrere Nachrichten nacheinander, zum Beispiel nachdem jemand das Konto als Freund hinzugefügt hat.

1. Geben Sie in der Tabelle „SNS-Szenarien“ „Name“, „Konto“ und „Start“ ein: „Als Freund hinzugefügt“, „Tag hinzugefügt“ (mit einem „Start-Tag“) oder „Manuell oder Button“. „Stopp-Tags“ beenden das Szenario für Freunde mit einem davon. Mit „Erneuter Eintritt erlaubt“ kann ein Freund, der fertig ist, erneut eintreten.
2. Fügen Sie die Schritte unter „SNS-Szenarioschritte“ hinzu: „Reihenfolge“ (ab 1), „Wartezeit“ („Minuten danach“ nach dem vorigen Schritt oder „Tage danach um“ eine Uhrzeit in der Zeitzone des Kontos), „Nachrichtenvorlagen“ (bis zu 5), „Nur mit diesen Tags senden“, „Mit diesen Tags nicht senden“ und die nach dem Senden hinzuzufügenden oder zu entfernenden Tags.
3. Stellen Sie den „Status“ des Szenarios auf „In Verwendung“ („Entwurf“ und „Gestoppt“ senden nichts).

- Die minütliche Verarbeitung sendet die fälligen Schritte. Unmittelbar vor jedem Senden prüft sie erneut, ob die Person noch Freund ist, sich nicht abgemeldet hat, kein Stopp-Tag hat und keine Ruhezeit ist (dann wartet sie bis zu deren Ende).
- Ein Freund erhält jeden Schritt nur einmal. Jedes Senden verbraucht 1 Nachricht des Monats.
- Ein nach einem Schritt hinzugefügter Tag kann ein anderes Szenario starten, das mit diesem Tag beginnt.

## Abmeldung
- Sendet ein Freund eines der „Wörter zum Abmelden“ (anfangs „配信停止“ oder „stop“) oder tippt er auf einen Button mit der Aktion `optout`, werden Nachrichten an ihn gestoppt, ebenso laufende Szenarien. Eines der „Wörter zum Anmelden“ („配信再開“ oder „start“) setzt sie fort. Der Freund erhält jedes Mal eine kurze Antwort.
- Auf dem Bildschirm des Freundes bewirken „Nachrichten stoppen“ und „Nachrichten fortsetzen“ dasselbe.
- An einen abgemeldeten Freund wird außer Tests nichts gesendet.

## Nachrichtenprotokoll und Dashboard
- Das „Nachrichtenprotokoll“ zeigt Gesendetes und Empfangenes: Zeit, Richtung, Art, Zusammenfassung, Zahl der Empfänger und Status („Wartend“, „Wartet auf Wiederholung“, „Gesendet“, „Fehlgeschlagen“ usw.). Es lässt sich nach Konto eingrenzen.
- Sendungen, die mit 429, einem 5xx-Fehler oder einer Zeitüberschreitung scheitern, werden nach 10 Sekunden, 30 Sekunden, 2 Minuten und 10 Minuten mit demselben Wiederholungsschlüssel erneut versucht, sodass ein Freund dieselbe Nachricht nicht zweimal erhält. 400 und 403 werden nicht wiederholt; der Grund wird protokolliert.
- Das „Dashboard“ zeigt alle Konten zusammen und dann jedes Konto: Freunde, Blockierungen, Gesendetes in 30 Tagen, die verbleibenden Nachrichten des Monats, tägliche Diagramme neuer Freunde, Blockierungen und Sendungen sowie die meistgeklickten Buttons. Es lässt sich auf ein Konto eingrenzen. Es kann auch als Box „Plugin“ auf ein [Dashboard](/de/dashboard) von Exment gelegt werden.
- Die Inhalte der Webhooks werden nach 30 Tagen gelöscht, die Inhalte der Sendungen (für Wiederholungen aufbewahrt) nach 180 Tagen.

## Rollen und Berechtigungen
Die Einrichtung legt drei Rollengruppen an. Ein Systemadministrator nimmt die Personen unter „[Rollengruppen](/de/role_group)“ auf.

| Rollengruppe | Darf |
| --- | --- |
| „SNS-Administratoren“ (`sns_admin_group`) | Konten und ihre Verbindungseinstellungen (Secret, Tokens) und alles andere |
| „SNS-Mitarbeiter“ (`sns_staff_group`) | Freunde, Tags, Nachrichtenvorlagen, Szenarien, Entwürfe und Tests von Rundsendungen. Kann keine Rundsendungen senden |
| „SNS-Versender“ (`sns_sender_group`) | Rundsendungen senden, planen und Planungen abbrechen. An einen Freund senden |

Systemadministratoren dürfen alles, was ein SNS-Administrator darf. Benutzer, die in keiner dieser Gruppen sind, sehen „Sie haben keine Berechtigung für diesen Bildschirm“. Der Menüpunkt „SNS“ erscheint nur für Benutzer, die ihn verwenden dürfen.

## Sicherheit und personenbezogene Daten
- Channel Secret und Access Tokens werden verschlüsselt und getrennt von den sichtbaren Tabellen gespeichert. Sie werden nie in den Bildschirmen angezeigt und nie in Protokolle geschrieben (auch nicht Inhalt oder Header einer Anfrage).
- **Das Senden ist zunächst aus.** Bis „An SNS senden“ in der Funktionsverwaltung eingeschaltet ist, wird nichts gesendet; durch Ausschalten stoppen Sie jedes Senden sofort.
- Eine Webhook-Anfrage ohne korrekte Signatur von LINE wird abgelehnt. Nach zu vielen ungültigen Anfragen von derselben Adresse wird diese 30 Minuten lang abgelehnt.
- Verwenden Sie zum Ändern von `APP_KEY` nicht `php artisan key:generate` (gespeicherte Geheimnisse wären nicht mehr lesbar). Erstellen Sie eine Sicherung und führen Sie dann `php artisan exment:app-key rotate` und danach `php artisan exment:app-key migrate` aus. Auch die Geheimnisse des Plugins werden übertragen.
- ID, Anzeigename, Bild und Nachrichten eines Freundes sind personenbezogene Daten. Schreiben Sie den Zweck und einen Link zu Ihren Nutzungsbedingungen in die Begrüßungsvorlage. Einwilligungen können Sie in „SNS-Einwilligungen“ festhalten.

## Demnächst: Meta, X und Google
„SNS“ unter „Konten“ führt Meta (Facebook, Instagram), X und Google mit „Demnächst“ auf. Sie können noch nicht verwendet werden: Sie senden und empfangen nichts. Sobald sie verfügbar sind, fügen Sie Konten an derselben Stelle hinzu; Freunde, Tags, Vorlagen, Szenarien und Rundsendungen funktionieren gleich.

## Häufige Probleme
| Problem | Was Sie prüfen |
| --- | --- |
| Der Bildschirm antwortet mit 404 | Ob „SNS-Werkzeug“ in der Funktionsverwaltung auf „Verwenden“ steht |
| „Das SNS-Werkzeug wurde noch nicht eingerichtet.“ | Führen Sie die „Einrichtung“ aus |
| Es wird nichts gesendet | Ob „An SNS senden“ auf „Verwenden“ steht. Ob das Konto „In Verwendung“ ist. Ob der [Aufgabenplan](/de/additional_task_schedule) läuft (Schritt-Nachrichten, geplante Rundsendungen). Eine Demo-Website sendet nie |
| „Verify“ in LINE Developers scheitert | Ob „Webhook von SNS“ auf „Verwenden“ steht. Sehen Sie „Letzte abgelehnte Anfrage von LINE“ auf dem Bildschirm des Kontos an |
| `signature_mismatch` | Das Channel Secret passt nicht zum Kanal der URL. Tragen Sie das Channel Secret aus „Basic settings“ erneut ein |
| `key_unknown` | Eine alte URL oder die URL eines anderen Kontos. Tragen Sie nach „Neuen Webhook-Schlüssel erzeugen“ die neue URL in LINE Developers ein |
| `rate_limited` | Zu viele ungültige Anfragen von dieser Adresse. Warten Sie 30 Minuten und prüfen Sie URL und Secret |
| Die Benachrichtigungen der LINE-Anbindung von Exment kommen nicht mehr an | Beide verwenden denselben Kanal. Verwenden Sie für dieses Plugin einen eigenen Kanal |
| „Nicht genug Nachrichten in diesem Monat übrig“ | Prüfen Sie den Tarif des offiziellen LINE-Kontos. „Verbindung testen“ zeigt die verbleibenden Nachrichten |
| Der Test einer Rundsendung kommt nicht an | Setzen Sie „Testempfänger“ bei Ihrem eigenen Freund-Datensatz auf Ja |

## Verwandte Themen
- [Offizielle Plugins und Pakete](/de/plugin_official)
- [LINE-Anbindung](/de/line)
- [Funktionsverwaltung](/de/feature)
- [Aufgabenplan](/de/additional_task_schedule)
- [README (GitHub)](https://github.com/exceedone/exment-plugins/blob/main/sns/README.md)

## Nächste Seite
[Versionshinweise](/release_note)
