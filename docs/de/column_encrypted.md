# Verschlüsselte Spalten
Die Werte einer benutzerdefinierten Spalte können verschlüsselt in der Datenbank gespeichert werden. Bildschirme, CSV-Export, API und MCP zeigen sie maskiert (z. B. `****8765`). Den echten Wert sieht nur, wer die Berechtigung hat, mit der Schaltfläche „Anzeigen“.  
Verwenden Sie sie für Werte, die nur einige Personen sehen sollen, zum Beispiel Telefonnummern, Kontonummern oder Ausweisnummern.

※ Diese Funktion gibt es ab Exment v7.3.0.

## Was geht und was nicht
| | Verschlüsselte Spalte |
| --- | --- |
| Spaltentypen | Einzeiliger Text, mehrzeiliger Text, E-Mail, URL |
| Wert auf den Bildschirmen (Liste, Details) | Maskiert (`****8765`). Wer die Berechtigung hat, bekommt die Schaltfläche „Anzeigen“ |
| CSV-/Excel-Export | Maskiert |
| API / MCP | Maskiert |
| Suche, Sortierung, Summen | Nicht möglich (Teilsuche, Sortierung, Summen, Diagramme, Berechnungen, Volltextsuche) |
| Nicht kombinierbar mit | Suchindex, eindeutig, Mehrfachauswahl |
| Bearbeiten in der Liste | Nicht möglich (im Datenformular bearbeiten) |

## Zuerst: einen Schlüssel erstellen
Der Schlüssel ist nicht `APP_KEY`. Er steht in `DATA_ENCRYPTION_KEYS` in der .env, nie in der Datenbank.

1. Führen Sie auf dem Server aus (die .env wird nicht geändert, der neue Schlüssel wird ausgegeben):
```
php artisan exment:data-key generate
```
2. Tragen Sie ihn in `DATA_ENCRYPTION_KEYS` der .env ein.
```
DATA_ENCRYPTION_KEYS="k1:(ausgegebener Schlüssel)"
```
3. Führen Sie im Exment-Ordner `php artisan config:cache` aus. Bis dahin wird die Änderung nicht wirksam. Näheres steht unter [Änderung übernehmen](/de/config?id=Änderung-übernehmen).
4. **Bewahren Sie eine Kopie des Schlüssels an einem sicheren Ort außerhalb des Servers auf.** Geht der Schlüssel verloren, lassen sich die verschlüsselten Werte nie wieder lesen.

Die Schlüssel können auch in AWS KMS, AWS Secrets Manager oder Vault liegen (`EXMENT_DATA_KEY_PROVIDER`). Siehe die Kommentare in `config/exment.php`.

## Die Funktion einschalten
1. Öffnen Sie als Systemadministrator die [Funktionsverwaltung](/de/feature).
2. Schalten Sie bei „Verschlüsselte Spalten“ (Schlüssel `encrypted_columns`) „Verwenden“ ein und klicken Sie auf [Speichern].

## Eine Spalte verschlüsseln
1. Öffnen Sie in den Einstellungen der [benutzerdefinierten Spalten](/de/column) die Spalte (oder erstellen Sie eine neue).
2. Setzen Sie „Verschlüsselt speichern“ auf JA.
3. Wählen Sie „Sichtbare Zeichen beim Maskieren“ (0 bis 4, anfangs 4). Bei 4 werden die letzten 4 Zeichen gezeigt, z. B. `****8765`, bei 0 nur `****`. Ein kurzer Wert (nicht länger als das Doppelte dieser Zahl) wird ganz maskiert.
4. Klicken Sie auf [Speichern].

## Die Berechtigung „Verschlüsselte Werte anzeigen“
Um den echten Wert zu sehen, braucht man die Berechtigung „Verschlüsselte Werte anzeigen“ (`custom_value_reveal`) einer [Rollengruppe](/de/role_group). Sie gehört zu den Tabellenberechtigungen und den Stammdatenberechtigungen (sichtbar, solange „Verschlüsselte Spalten“ in der Funktionsverwaltung eingeschaltet ist).

- Wer die Berechtigung hat, sieht neben dem maskierten Wert die Schaltfläche „Anzeigen“ (Augensymbol). Ein Klick zeigt den echten Wert eine Weile (anfangs 30 Sekunden, `EXMENT_ENCRYPTED_REVEAL_SECONDS`), danach wird er wieder maskiert.
- Die Berechtigung, die Daten zu lesen, ist ebenfalls nötig.
- Jeder Klick wird im Datenzugriffsprotokoll als „Verschlüsselter Wert angezeigt“ festgehalten ([Protokolle](/de/logs)).
- Systemadministratoren können ihn immer sehen.
- Über die API liefert `GET (Exment-URL)/api/data/(Tabellenname)/(id)/reveal/(Spaltenname)` den echten Wert (dieselbe Berechtigung und der API-Scope `value_read` oder `value_write` sind nötig). Auch das wird festgehalten.

## Daten eingeben und CSV importieren
- Im Datenformular ist das Feld einer verschlüsselten Spalte leer (der maskierte Wert steht hell darin). **Bleibt das Feld beim Speichern leer, bleibt der Wert erhalten.** Geben Sie nur zum Ändern den ganzen neuen Wert ein.
- Den maskierten Wert (z. B. `****8765`) einzugeben ändert den Wert nicht. Wird eine exportierte CSV unverändert importiert, gehen die Werte der verschlüsselten Spalten nicht verloren.
- Ein maskierter Wert, der nicht der aktuelle ist (z. B. `****1111`), wird als Fehler abgelehnt.

## Suche, Sortierung und Listen
Die Datenbank enthält nur den verschlüsselten Text. Deshalb kann eine verschlüsselte Spalte nicht verwendet werden für:

- Suche (Teilsuche, Filter der Ansichten, Volltextsuche). Die Werte verschlüsselter Spalten werden nicht an den Volltextsuchserver (Meilisearch) gesendet.
- Sortierung, Summen, Diagramme, Berechnungen

Listen zeigen den maskierten Wert, und die Spalte kann in der Liste nicht bearbeitet werden.  
Ein Plugin oder Skript, das die Daten liest, bekommt den echten Wert.

## Verschlüsselung später ein- oder ausschalten
- Wird „Verschlüsselt speichern“ bei einer Spalte mit Werten auf JA gesetzt, werden die Werte im Hintergrund (Warteschlange) verschlüsselt. NEIN wandelt sie zurück. Die Werte im Änderungsverlauf werden ebenso umgewandelt.
- Während der Umwandlung werden die Werte normal gelesen.
- Wird die Warteschlange nicht verwendet (`QUEUE_CONNECTION=sync`), werden sie beim Speichern der Spalte umgewandelt. Für eine große Tabelle ist dieser Befehl auf dem Server besser:
```
php artisan exment:encrypt-column (Tabellenname) (Spaltenname)
```
- Schalten Sie (JA oder NEIN) und führen Sie diesen Befehl im [Wartungsmodus](/de/maintenance) aus, während niemand Daten speichert: Was während der Umwandlung gespeichert wird, kann auf den früheren Wert zurückfallen.
    1. Starten Sie den Wartungsmodus. Fehlt er im Menü, schalten Sie zuerst in der [Funktionsverwaltung](/de/feature) den „Wartungsmodus“ ein.
    2. Ändern Sie „Verschlüsselt speichern“ der Spalte und speichern Sie.
    3. Führen Sie den obigen Befehl aus.
    4. Ist der Befehl fertig, beenden Sie die Wartung.
- Auch wer während der Wartung Zugang hat (zum Beispiel Systemadministratoren), darf bis zum Ende keine Daten speichern.
- Speichern Sie nach dem Umschalten auf JA bis zum Ende der Umwandlung keine Daten der Tabelle mit dieser Spalte auf der Bearbeitungsseite (auch nicht bei einer untergeordneten Tabelle, die über die übergeordneten Daten eingegeben wird). Auch wenn nur andere Felder geändert werden, kann der Wert der verschlüsselten Spalte leer werden (7.3.0 bis 7.3.21; wird in v7.3.22 behoben).
- Auf einer Website, deren Warteschlange zum Beispiel die Datenbank nutzt und auf der kein Worker (`queue:work`) läuft, endet die Umwandlung nicht von selbst. Führen Sie dort immer den obigen Befehl aus.
- Ob die Umwandlung beendet ist, sehen Sie, wenn Sie denselben Befehl noch einmal ausführen: Zeigt er `Encrypted: 0` (nach dem Umschalten auf NEIN `Decrypted: 0`), ist sie beendet.
- Ein leer gewordener Wert lässt sich über den Änderungsverlauf der Daten zurückholen, indem Sie zur vorherigen Version zurückkehren (auch die anderen Spalten erhalten dann die Werte dieser Version). Bei einer Tabelle ohne Änderungsverlauf ist das nicht möglich.
- Wenn Sie keinen Zugriff auf den Server haben, bitten Sie am besten dessen Administrator, den Befehl aus Schritt 3 auszuführen. Ist das nicht möglich, entfernen Sie in Schritt 1 das Häkchen bei „Warteschlange anhalten“ (solange sie angehalten ist, geht die Umwandlung nicht weiter). Wandelt ein Worker um, zeigt der Bildschirm nicht, wann er fertig ist: Planen Sie bei einer Tabelle mit vielen Datensätzen genügend Zeit ein.
- Wird „Verschlüsselte Spalten“ in der Funktionsverwaltung ausgeschaltet, bleiben bereits verschlüsselte Spalten so (sie werden gelesen und beim Speichern verschlüsselt). Zum Zurückwandeln setzen Sie „Verschlüsselt speichern“ der Spalte auf NEIN.

## Schlüssel, Sicherung und Wiederherstellung
- Eine [Sicherung](/de/backup) enthält `APP_KEY` und die `EXMENT_`-Einstellungen der .env, aber nicht `DATA_ENCRYPTION_KEYS`. Mit der Sicherung allein lassen sich verschlüsselte Spalten nicht lesen.
- **Tragen Sie bei der Wiederherstellung (auch auf einem anderen Server) dieselben `DATA_ENCRYPTION_KEYS` in die .env ein.** Ohne sie zeigen verschlüsselte Spalten „(nicht lesbar: kein Schlüssel)“.
- Eine Änderung von `APP_KEY` betrifft die verschlüsselten Spalten nicht (andere verschlüsselte Einstellungen müssen neu gesetzt werden).
- Den Schlüssel wechseln:
  1. Mit `php artisan exment:data-key generate` einen neuen Schlüssel erstellen und **an den Anfang** von `DATA_ENCRYPTION_KEYS` setzen (den alten dahinter behalten). Beispiel: `DATA_ENCRYPTION_KEYS="k2:(neuer Schlüssel),k1:(alter Schlüssel)"`
  2. Zuerst `php artisan config:cache` ausführen. Wenn die Website Queue-Worker verwendet, direkt danach auch `php artisan queue:restart` ausführen. Anschließend mit `php artisan exment:data-key rotate` die Werte des alten Schlüssels mit dem neuen neu verschlüsseln. Führen Sie auch den Befehl `rotate` im [Wartungsmodus](/de/maintenance) aus, während niemand Daten speichert: Was währenddessen gespeichert wird, kann auf den früheren Wert zurückfallen.
  3. Auch die Geheimnisse der Zwei-Faktor-Authentifizierung, der Anmeldeeinstellungen, der Benachrichtigungen, der Freigabelinks usw. sind mit denselben Schlüsseln verschlüsselt. `data-key status` zählt sie nicht mit; auch bei 0 kann der alte Schlüssel also noch nötig sein. Erstellen Sie eine [Sicherung](/de/backup) und führen Sie `php artisan exment:app-key migrate` aus.
  4. Prüfen Sie, dass bei `php artisan exment:app-key status` „to move“, „not read“ und „failed“ überall 0 sind und `php artisan exment:data-key status` für den alten Schlüssel 0 Werte zeigt. Entfernen Sie ihn auch dann noch nicht sofort: Führen Sie `php artisan exment:data-key rotate` noch einmal aus und prüfen Sie, dass keine Warnung mit „left as they are“ erscheint. Entfernen Sie erst dann den alten Schlüssel und führen Sie `php artisan config:cache` noch einmal aus. Wenn die Website Queue-Worker verwendet, führen Sie danach auch `php artisan queue:restart` noch einmal aus. Bewahren Sie eine Kopie des alten Schlüssels an einem sicheren Ort außerhalb des Servers auf, solange Sie frühere Sicherungen behalten. Zeigt der alte Schlüssel nicht 0 Werte oder erscheint diese Warnung, behalten Sie den alten Schlüssel: Ohne ihn wären manche Werte nicht mehr lesbar. Wenn Sie nicht weiterkommen, [kontaktieren Sie uns](https://exment.net/de/inquiry/) bitte.

## Parameter von Benachrichtigungen und Dokumenten
- `${file:Spaltenname}` funktioniert nur für die Anhänge von Spalten des Typs „Datei“ und „Bild“. Jede andere Spalte (auch verschlüsselte) ergibt einen leeren Wert ([Parameter](/de/params)).

## Häufige Probleme
- „Verschlüsselt speichern“ wird nicht angezeigt: Prüfen Sie, ob „Verschlüsselte Spalten“ in der Funktionsverwaltung eingeschaltet ist und der Spaltentyp einzeiliger Text, mehrzeiliger Text, E-Mail oder URL ist.
- Speichern scheitert mit „Es gibt keinen Verschlüsselungsschlüssel“: Führen Sie „Zuerst: einen Schlüssel erstellen“ oben aus.
- Ein Wert zeigt „(kann jetzt nicht gelesen werden: der Schlüsseldienst ist nicht erreichbar)“: Die Schlüssel liegen in einem Dienst wie AWS KMS, der nicht erreichbar ist. Bis dahin können Werte verschlüsselter Spalten nicht gespeichert werden.

## Nächste Seite
[Benutzerdefiniertes Formular](/de/form)
