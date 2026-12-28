# Automatisierungen
Mit einem Ereignis wie dem Speichern von Daten als „Auslöser“ ändert Exment Werte, erstellt Daten, sendet Benachrichtigungen und sendet an Webhooks automatisch, in der von Ihnen festgelegten Reihenfolge.  
Zum Beispiel lässt sich dieselbe Handarbeit jedes Mal automatisieren, etwa „wenn eine Chance gewonnen ist, die Vertragsdaten erstellen und die verantwortliche Person benachrichtigen“ oder „jeden Morgen um 9 Uhr die überfälligen Daten markieren“.

※Diese Funktion ist ab Exment v8.0.0 verfügbar.  
※Nur Systemadministratoren können sie nutzen.


## Zuerst: die Funktion auf „Verwenden“ stellen
Nach einer reinen Aktualisierung von Exment ist diese Funktion „nicht verwendet“.

1. Melden Sie sich als Systemadministrator an und öffnen Sie „Einstellungen: System“ → „[Funktionsverwaltung](/de/feature)“.
2. Schalten Sie unter „Funktionen von Exment“ bei „Automatisierungen“ „Verwenden“ EIN und drücken Sie [Speichern].
3. Im Menü „Einstellungen: System“ erscheint „Automatisierungen“ (die URL ist `/automations`).


## Wichtig
- **Eine Automatisierung läuft als der Systemadministrator, der sie erstellt hat.** Sie schreibt auch in Tabellen, in die die Person, die die Daten gespeichert hat, nicht schreiben darf. Kann sich die erstellende Person nicht mehr anmelden oder ist sie kein Systemadministrator mehr, läuft die Automatisierung nicht mehr (der Grund steht unter „Läufe“).
- **Eine neue Automatisierung ist „Inaktiv“.** Prüfen Sie sie mit „Testlauf“ und stellen Sie sie dann in der Liste auf „Aktiv“. Solange sie nicht „Aktiv“ ist, läuft sie nicht, auch wenn der Auslöser eintritt.
- Die Werte verschlüsselter Spalten ([Verschlüsselte Spalten](/de/column_encrypted)) werden nicht per Webhook nach außen gesendet (sie werden leer gesendet, und das wird festgehalten).


## Die Liste der Automatisierungen
Öffnen Sie „Automatisierungen“, um die Liste der Automatisierungen zu sehen.

![Die Liste der Automatisierungen](../ja/img/automation/5-list-on.png)

|Element|Inhalt|
|---|---|
|Name|Der Name der Automatisierung. Ein Klick öffnet die Seite zum Bearbeiten.|
|Auslöser|Wann sie läuft, als Satz gezeigt.|
|Letzter Lauf|Datum und Uhrzeit des letzten Laufs und sein Ergebnis (Erfolg, Fehlgeschlagen, Nicht ausgeführt, Ungültige Definition). Ein Testlauf zeigt „(Test)“.|
|Verwenden|Ein Klick schaltet um. Beim Umschalten auf „Aktiv“ erscheint eine Bestätigung.|
|Läufe|Öffnet die Läufe dieser Automatisierung.|
|Löschen|Löscht die Automatisierung und ihre Läufe.|

Unter „Webhook-Ziele“ unten auf der Seite registrieren Sie die Ziele, an die Webhooks gesendet werden dürfen ([Webhook-Ziele](#webhook-ziele)).


## Eine Automatisierung erstellen
Drücken Sie in der Liste [Neu].

![Die Seite zum Erstellen einer Automatisierung](../ja/img/automation/8-builder-saved.png)

Wählen Sie oben links auf der Seite unter „Durch Auswahl erstellen“ den Auslöser und die Aktionen aus den Listen. Daraus entsteht unten die „Definition (JSON)“. Wenn Sie [Speichern] drücken, zeigt „Als Sätze“ rechts, was die Automatisierung tut.

1. Geben Sie den „Name“ ein (bis 200 Zeichen).
2. Wählen Sie den „Auslöser“ ([Auslöser](?id=auslöser)).
3. Fügen Sie mit [+ Werte ändern], [+ Datensatz erstellen], [+ Webhook senden] und [+ Benachrichtigung senden] Aktionen hinzu. Die Aktionen laufen von oben nach unten (bis 20).
4. Drücken Sie [Speichern]. Nach dem Speichern bleibt sie „Inaktiv“.

Sie können das JSON auch direkt schreiben. Kann das JSON nicht gelesen werden, wird nicht gespeichert, und die Stelle wird gezeigt.

![Ein Fehler im JSON](../ja/img/automation/2-json-error.png)

### Auslöser
Eine Automatisierung hat einen Auslöser.

|Auslöser|Wann sie läuft|Was Sie festlegen|
|---|---|---|
|Datensatz erstellt oder geändert|Wenn Daten einer Tabelle erstellt oder geändert werden|Die Tabelle und „erstellt“ oder „geändert“ (auch beides)|
|Workflow-Status geändert|Wenn ein Workflow in einen Status wechselt|Die Tabelle und den Status (ohne Auswahl läuft sie bei jedem Status)|
|Zu einer festen Zeit|Zu der im cron-Format festgelegten Zeit|Fünf Felder: Minute, Stunde, Tag, Monat, Wochentag. Beispiel: `0 9 * * 1-5` ist werktags 9:00|
|Schaltfläche auf der Datensatzseite|Wenn eine auf der Seite der Daten gezeigte Schaltfläche gedrückt wird|Die Tabelle und den Namen der Schaltfläche (bis 50 Zeichen)|

※„Zu einer festen Zeit“ wird alle 5 Minuten geprüft. Sie kann bis zu etwa 5 Minuten nach der festgelegten Zeit laufen.  
※„Zu einer festen Zeit“ braucht den laufenden [Aufgabenplan](/de/additional_task_schedule) (`php artisan schedule:run` jede Minute per cron). Sie erscheint in der Liste der [geplanten Aufgaben](/de/scheduled_jobs) als „Automatisierungen: die geplanten ausführen“.  
※„Schaltfläche auf der Datensatzseite“ fragt vor dem Lauf nach einer Bestätigung. Egal wer sie drückt, sie läuft als der Systemadministrator, der sie erstellt hat.

### Aktionen
|Aktion|Was sie tut|
|---|---|
|Werte ändern|Ändert Werte von Spalten der Daten des Auslösers. Mit dem Auslöser „Zu einer festen Zeit“ nicht verwendbar (es gibt keine Daten des Auslösers).|
|Datensatz erstellen|Erstellt einen Datensatz in der gewählten Tabelle.|
|Benachrichtigung senden|Sendet mit einer E-Mail-Vorlage der [Benachrichtigungsvorlagen](/de/template) eine E-Mail, eine Exment-Meldung (oder beides). Empfänger wählen Sie aus „die Person, die den Datensatz erstellt hat“, „die Person, die den Datensatz zuletzt geändert hat“, Benutzern, Organisationen und den Benutzer- und Organisationsspalten der Daten (bis 50). Nach dem Auflösen von Organisationen usw. sendet eine Aktion an bis zu 200 Personen.|
|Webhook senden|Sendet den festgelegten Inhalt als JSON an ein registriertes Ziel.|

Ist bei einer Aktion „fährt nach einem Fehler fort“ EIN, läuft die nächste Aktion auch dann, wenn diese Aktion fehlschlägt. Bei AUS (Standard) hält sie dort an.

### Was in Werten geschrieben werden kann
In Werten und im zu sendenden Inhalt können Sie Folgendes schreiben. Öffnen Sie rechts auf der Seite „Was geschrieben werden kann“, um die Namen der Tabellen und Spalten zu sehen.

|Schreibweise|Bedeutung|
|---|---|
|`${value:Spaltenname}`|Der Wert dieser Spalte der Daten des Auslösers|
|`${id}`|Die ID der Daten des Auslösers|
|`${prev:id}`|Das Ergebnis der Aktion direkt davor (`id`, `table`, `status` usw. der erstellten Daten)|
|`${action.1:id}`|Das Ergebnis der ersten Aktion (ab 1 gezählt)|

Beispiel: „Geprüft (${id})“ wird bei den Daten mit der ID 15 zu „Geprüft (15)“. Was nicht gelesen werden kann, wird leer.


## Testlauf
Mit „Testlauf“ rechts auf der Seite zum Bearbeiten sehen Sie, was jede Aktion tun würde, **ohne etwas zu ändern oder zu senden**. Ist eine Tabelle der Auslöser, geben Sie die ID der Daten zum Testen ein und drücken Sie [Testlauf].

![Das Ergebnis eines Testlaufs](../ja/img/automation/4-test-run.png)

„Würde tun“ zeigt die Werte, die geändert würden, und den Inhalt, der gesendet würde. Das Ergebnis bleibt auch unter „Läufe“ als „(Test)“.


## Läufe
Öffnen Sie sie mit [Läufe] in der Liste oder auf der Seite zum Bearbeiten. Bis zu 50 werden gezeigt, die neuesten zuerst. Läufe werden nach 90 Tagen gelöscht. Werte werden nicht gespeichert, nur was getan wurde.

![Läufe](../ja/img/automation/6-runs.png)

Ist eine Automatisierung nicht gelaufen, zeigt das „Ergebnis“ den Grund.

|Grund|Bedeutung|
|---|---|
|Nicht ausgeführt: der Ablauf ist ausgeschaltet.|Stellen Sie sie in der Liste auf „Aktiv“.|
|Nicht ausgeführt: die erstellende Person darf sich nicht anmelden.|Prüfen Sie das Konto der erstellenden Person oder lassen Sie einen anderen Systemadministrator sie erneut speichern.|
|Angehalten: zu viele verkettete Automatisierungen (bis 3 Ebenen).|Von einer Automatisierung erstellte Daten haben eine andere Automatisierung ausgelöst usw., über 3 Ebenen hinaus.|
|Angehalten: zu viele Läufe aus einem Auslöser (bis 20).|Aus einem Auslöser sind zu viele Automatisierungen gelaufen.|
|Angehalten: derselbe Ablauf würde für denselben Datensatz erneut laufen.|Eine Automatisierung wurde daran gehindert, sich selbst immer wieder auszulösen.|


## Webhook-Ziele
„Webhook senden“ kann nur an die unten auf der Listenseite registrierten Ziele senden (bis 20). Eine URL kann nicht direkt in eine Automatisierung geschrieben werden.

|Element|Inhalt|
|---|---|
|Name|Buchstaben, Ziffern und `_`. Eine Automatisierung wählt das Ziel über diesen Namen.|
|URL|Nur `https://`-URLs, die keine internen Adressen (z. B. private Adressen) sind, können registriert werden.|
|Signaturgeheimnis|Wenn eingegeben, wird der gesendete Inhalt signiert (Header `X-Exment-Signature`). Die Empfangsseite kann prüfen, dass er von Exment kommt. Nach dem Speichern wird es nicht angezeigt. Leer gespeichert bleibt das bisherige.|

Wird ein Ziel gelöscht, können die Automatisierungen, die seinen Namen verwenden, nicht mehr senden.


## Grenzen
|Element|Grenze|
|---|---|
|Aktionen einer Automatisierung|20|
|Werte einer Aktion|100|
|Länge eines Werts|5.000 Zeichen|
|Kette von Automatisierungen|3 Ebenen|
|Läufe aus einem Auslöser|20|
|Empfänger einer Benachrichtigung|50 in einer Aktion (200 Personen nach dem Auflösen)|
|Webhook-Ziele|20|
|Läufe|90 Tage (die Seite zeigt die neuesten 50)|
