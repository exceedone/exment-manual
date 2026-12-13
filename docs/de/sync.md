# Datensynchronisierung
Eine Funktion von Exment selbst, die Daten anderer Dienste (kintone, Misoca, freee, Backlog, Mackerel, Zabbix usw.) zu festen Zeiten in Tabellen von Exment übernimmt (ab Exment 7.3.0). Ab Exment 7.3.1 können Sie auch Daten von Exment an den verbundenen Dienst senden.  
Die Bausteine für die einzelnen Dienste (Konnektoren) kommen über offizielle Plugins hinzu. Diese Seite richtet sich an Systemadministratoren, die die Datensynchronisierung einrichten.

## Liste der Konnektoren
| Konnektor | Richtung | Seite |
| --- | --- | --- |
| kintone (ExmentKintone) | kintone → Exment | [kintone-Anbindung](/de/plugin_kintone) |
| Misoca (ExmentMisoca) | Beide | [Misoca-Import](/de/plugin_misoca) |
| freee Accounting (ExmentFreee) | Beide | [freee](/de/plugin_freee) |
| Backlog (ExmentPMBacklog der Projektverwaltung) | Backlog → Exment | [Übernahme aus Backlog](/de/plugin_pm_backlog) |
| Mackerel, Zabbix (Support-Desk) | Überwachungstool → Exment | [Support-Desk](/de/plugin_support_desk) |

Wenn kein einziger Konnektor installiert ist, erscheint „Kein Konnektor verfügbar.“.

## Funktionsweise
```
Verbindung (mit welchem Dienst, mit welchem Schlüssel)
  └ Zuordnung (welche Einheit des Dienstes in welche Spalten welcher Exment-Tabelle)
       → Probelauf (ohne zu schreiben: Anzahl und nicht schreibbare Einträge zählen)
       → Jetzt synchronisieren → automatisch nach Zeitplan synchronisieren
```
- Bei einer Synchronisierung wird nur übernommen, was sich seit dem letzten Mal geändert hat, und zwar nach und nach (in Jobs aufgeteilt).
- Die Datensynchronisierung merkt sich, welcher Eintrag im Dienst zu welchen Daten in Exment gehört. Auch bei wiederholten Läufen wird nichts doppelt angelegt.
- Für Daten, die die Synchronisierung schreibt, werden keine Benachrichtigungen gesendet.

## Einstellungen
1. Stellen Sie unter „Administratoreinstellungen“ → „Funktionsverwaltung“ die „Datensynchronisierung“ auf „Verwenden“. Installieren Sie auch das Plugin des Konnektors.
2. Öffnen Sie im Menü „Datensynchronisierung“ (URL `/sync`; bei älteren Websites mit Präfix der Verwaltung `/admin/sync`).
3. Legen Sie eine „Verbindung“ an. Geben Sie Name, Adresse des Dienstes und Schlüssel ein (API-Token, ID und Secret usw.) und klicken Sie auf [Verbindungstest]. Bei Diensten mit OAuth (Misoca, freee) tragen Sie die angezeigte „Callback-URL“ in den Einstellungen der App beim Dienst ein (Redirect-URI) und klicken dann auf [Verbinden].
4. Wählen Sie mit „Zuordnung hinzufügen“ die Einheit des Dienstes, die Exment-Tabelle und die Zuordnung der Felder. Nicht gewählte Felder werden nicht übernommen. Benutzer werden über die E-Mail-Adresse zugeordnet.
5. Sehen Sie mit [Probelauf] die Zahlen für Erstellt, Aktualisiert, Unverändert, Übersprungen, Prüfung ausstehend und Fehler.
6. Übernehmen Sie mit [Jetzt synchronisieren]. Wenn alles stimmt, schalten Sie in der Zuordnung „Nach Zeitplan synchronisieren“ ein und legen den Abstand fest.

## Was in welche Richtung synchronisiert wird
| Vorgang | Richtung | Wann |
| --- | --- | --- |
| Übernahme (Import) | Dienst → Exment | In festen Abständen (automatisch), [Jetzt synchronisieren] |
| Senden (Export, ab 7.3.1, je nach Konnektor) | Exment → Dienst | Nur wenn eine Person auf der Datenseite prüft und auf [Senden] klickt |

Beim Senden zeigt zuerst ein Test „Wird neu angelegt / Aktualisiert den Eintrag im Dienst / Unverändert“ und den Unterschied zu den zuletzt gesendeten Werten. Bis Sie auf [Senden] klicken, wird nichts gesendet.

## Abstände und Start von Hand
- Der Zeitplan des Servers (`php artisan exment:sync`) läuft alle 5 Minuten und startet die Zuordnungen, deren Zeit gekommen ist. Dafür ist die [Aufgabenplanung](/de/additional_task_schedule) nötig.
- Den Abstand legen Sie für jede Zuordnung mit „Alle ○ Minuten“ fest. Wenn Fehler sich wiederholen, wird der Abstand größer.
- Für einen sofortigen Lauf klicken Sie auf [Jetzt synchronisieren]. Eine Zuordnung läuft nie zweimal gleichzeitig (es erscheint „Läuft.“).

## Bei Konflikten und Löschungen
| Fall | Mögliche Behandlung |
| --- | --- |
| Auf beiden Seiten geändert | Der Dienst gewinnt (überschreibt Änderungen in Exment) / Exment gewinnt (Änderungen in Exment werden nicht überschrieben) / Der neuere |
| Im Dienst gelöscht (einmal täglich erkannt) | Nur markieren (Daten in Exment behalten) / Auch in Exment löschen (in den Papierkorb) |
| Nicht sicher, ob es dieselben Daten sind (Kunden mit gleichem Namen usw.) | Kommt in „Prüfung ausstehend“. Wenn eine Person wählt, zu welchen Daten der Eintrag gehört oder ob er neu angelegt wird, und speichert, schreibt ihn die nächste Synchronisierung |

## Anhalten und Protokolle
- Eine einzelne anhalten: Schalten Sie in der Zuordnung „Nach Zeitplan synchronisieren“ aus.
- Eine ganze Verbindung anhalten: Stellen Sie die Verbindung auf „Aus“.
- Alles anhalten: Stellen Sie in der Funktionsverwaltung die „Datensynchronisierung“ auf „Nicht verwenden“. Übernommene Daten bleiben erhalten.
- Ergebnisse: Sie sehen sie unter „Letzte Ausführung“ der Zuordnung und in der Liste „Nicht importiert oder manuell zu korrigieren“. Bei einem Fehlschlag und bei Fehlern erhalten die Systemadministratoren einen Hinweis über die Glocke.
- Welche Einträge im Dienst zu welchen Daten in Exment gehören, exportieren Sie mit [Zuordnungstabelle (CSV)].

## Schlüssel und Berechtigungen
- Die Seiten der Datensynchronisierung können Systemadministratoren nutzen.
- Die Geheimnisse der Verbindung (API-Token, Passwort, Secret, Token) werden verschlüsselt gespeichert und erscheinen weder auf Seiten noch in Protokollen („Gesetzt (nicht angezeigt)“).
- Als Schlüssel für die Verschlüsselung dient `DATA_ENCRYPTION_KEYS` in der `.env`. Fehlt er, wird mit `APP_KEY` verschlüsselt. Da `APP_KEY` in Sicherungen enthalten ist, legen Sie `DATA_ENCRYPTION_KEYS` fest (die Seite weist auch darauf hin).
- Wenn für den Schlüssel des Dienstes Leserechte reichen, geben Sie nur Leserechte (Schreibrechte nur, wenn Sie das Senden nutzen).

## Häufige Fragen
| Problem | Was Sie prüfen |
| --- | --- |
| Es erscheint „Kein Konnektor verfügbar.“ | Ob das Plugin des Konnektors installiert ist |
| Es wird nicht automatisch synchronisiert | Ob in der Zuordnung „Nach Zeitplan synchronisieren“ eingeschaltet ist. Ob die [Aufgabenplanung](/de/additional_task_schedule) läuft |
| Es erscheint „Keine Verbindung“ | Schlüssel und Adresse. Ob der Server den Dienst über https erreicht |
| Ein Teil wird nicht übernommen | Der Grund unter „Nicht importiert oder manuell zu korrigieren“. Ob Einträge in „Prüfung ausstehend“ warten |

## Verwandte Themen
- [Liste der offiziellen Plugins und Pakete](/de/plugin_official)
- [Funktionsverwaltung](/de/feature)
