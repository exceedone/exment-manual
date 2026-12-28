# Support-Desk (offizielles Plugin)
Der „Support-Desk“ ist ein **offizielles Plugin** für Exment, gedacht für IT-Support und Helpdesk. Anfragen von Kunden (E-Mail, Anfrageformular, Telefon) und Probleme aus Überwachung und Fehlerprotokollen werden als „Tickets“ verwaltet. **Der Bearbeitungsstand wird ohne Anmeldung mit dem Kunden geteilt**. Das Plugin ist kostenlos.  
Diese Seite richtet sich an Systemadministratoren, die den Support-Desk installieren und einrichten, und an Bearbeiter, die täglich Tickets bearbeiten.

- Quellcode und Beschreibung: [exceedone/exment-plugins (support-desk)](https://github.com/exceedone/exment-plugins/tree/main/support-desk)
- Lizenz: GPL-3.0 (wie Exment)
- Name in der Plugin-Liste: Exment Plugin Support Desk (Support-Desk). Der interne Name ist `ExmentSupportDesk`, die URL ist `/plugins/exment_support_desk`.

![Eingangskorb der Bearbeiter](../ja/img/plugin_support_desk/sd_desk.png)

## Was es kann
| Bereich | Was es kann |
| --- | --- |
| Seite der Bearbeiter | Ein eigener **Eingangskorb** (drei Spalten: Arten des Eingangskorbs mit Anzahl, Liste der Tickets, Unterhaltung mit Feldern). Beim Wechsel des Tickets wird die Seite nicht neu geladen. Tastaturbedienung (`J`/`K` hoch und runter, `R` antworten, `N` interne Notiz, `Ctrl+Enter` senden, `A` selbst übernehmen, `E` lösen, `?` Übersicht), automatisches Speichern von Entwürfen, Dunkelmodus, Darstellung für Smartphones |
| Eingang | **E-Mail** (Abruf über IMAP alle 5 Minuten. ISO-2022-JP, Shift_JIS und Anhänge werden unterstützt), **Anfrageformular** (ohne Anmeldung, zuerst wird auf die FAQ hingewiesen), **Telefon und Besuch** (der Bearbeiter trägt die Anfrage ein), **Überwachung und Fehlerprotokolle** (API. Gleiche Fehler werden zu einem Ticket zusammengefasst und gezählt), **Fristen von IT-Anlagen** (wenn die Frist für Wartung, Lizenz, Domain oder Zertifikat näher rückt, wird automatisch ein Ticket angelegt) |
| Austausch | Die Antwort an den Kunden kommt per E-Mail an. Antwortet der Kunde auf diese E-Mail, wird die Antwort demselben Ticket hinzugefügt. Der zitierte Teil wird automatisch entfernt. **Interne Notizen** sieht der Kunde nicht. **Textbausteine** und **Vorschläge aus der Wissensdatenbank** stehen neben dem Antwortfeld |
| Schutz vor doppelter Bearbeitung | Wenn ein anderer Bearbeiter gerade eine Antwort auf dasselbe Ticket schreibt, wird das auf der Seite angezeigt |
| Teilen mit dem Kunden | **Link ohne Anmeldung** (zeigt nur dieses eine Ticket, mit Ablaufdatum und Widerruf, Zugriffe werden aufgezeichnet). Für wichtige Tickets ein **Bestätigungscode** (6 Ziffern per E-Mail). Kunden, die sich anmelden, nutzen das **Kundenportal** (der Administrator einer Firma sieht alle Tickets der Firma) |
| SLA | Richtwerte für die erste Antwort und für die Lösung, je Kunde und je Priorität. **Gezählt wird nach Geschäftszeiten und Feiertagen**, und **die Zeit steht still, solange auf die Antwort des Kunden gewartet wird**. Wenn die Frist näher rückt oder überschritten ist, wird der Bearbeiter benachrichtigt |
| Automatisierung | Automatische Zuweisung an den Bearbeiter der jeweiligen Art oder an die Person mit den wenigsten offenen Tickets. Erinnerung beim Warten auf Antwort → automatisch gelöst → automatisch geschlossen. Nach der Lösung wird der Kunde nach der Zufriedenheit gefragt (5 Stufen) |
| Wissensdatenbank (FAQ) | Veröffentlichte Artikel erscheinen auf der FAQ-Seite für Kunden und im Anfrageformular. Aus einem Ticket lässt sich mit einem Klick ein Entwurf für einen Artikel anlegen |
| IT-Anlagen | PCs, Server, Lizenzen und Ähnliches der Kunden werden erfasst und mit Tickets verknüpft |
| Berichte | Eingang, Lösung, SLA-Erfüllung, Zeit bis zur ersten Antwort, Zufriedenheit und mehr. **Vergleich von Arbeitszeit und Vertragszeit je Kunde** (für den Monatsbericht), CSV |
| Suche | Teilübereinstimmung in Betreff, Text, Austausch, E-Mail und Nummer. Leerzeichen bedeuten UND, bei Tags können Sie UND oder ODER wählen |
| Anpassung | Alles sind Tabellen von Exment. Felder, Formulare, Ansichten, Workflows und API lassen sich deshalb auf den Seiten von Exment ändern. Ein Board für Tickets (Kanban) ist auch dabei |

## Für welche Unternehmen und Teams
- Interne IT-Abteilungen und Firmen, die die IT ihrer Kunden betreuen (MSP, Wartungsfirmen), die Anfragen, Aufträge und Störungen an einer einzigen Stelle annehmen möchten.
- Wenn Anfragen per E-Mail untergehen, unklar ist, wer geantwortet hat, oder es schwerfällt, dem Kunden den Fortschritt mitzuteilen.
- Wenn Sie die Alarme der Überwachung (Zabbix, Mackerel usw.) und die IT-Anlagen der Kunden (PCs, Server, Lizenzen) zusammen mit den Tickets sehen möchten.

## Arbeitsablauf
```
Kunde: stellt eine Anfrage per E-Mail, Anfrageformular oder Telefon (auch Überwachungsalarme kommen automatisch an)
  → neues Ticket im Eingangskorb (Art, Kunde, SLA und Bearbeiter werden automatisch festgelegt)
Bearbeiter: antworten / interne Notiz schreiben → auf die Antwort des Kunden warten (die SLA-Uhr steht still)
  → auf gelöst setzen → den Kunden nach der Zufriedenheit fragen → nach einiger Zeit automatisch geschlossen
Kunde: sieht den Fortschritt jederzeit über den Link ohne Anmeldung oder im Kundenportal
Administrator: sieht in den Berichten Eingang, Lösung, SLA-Erfüllung und Arbeitszeit je Kunde
```

## Voraussetzungen
- Exment 7.2 oder neuer (PHP 8.2 oder neuer; Support-Desk 1.3.5 oder neuer). Zusätzliche PHP-Erweiterungen sind nicht nötig.
- Für den Empfang von E-Mails brauchen Sie ein Postfach für Anfragen (IMAP). Gesendet wird mit den [Einstellungen für den E-Mail-Versand](/de/mailsend_setting) von Exment.
- Die automatischen Abläufe (E-Mail-Empfang, SLA, Warten auf Antwort, Abschluss, Fristen der Anlagen) laufen alle 5 Minuten. Richten Sie die [Aufgabenplanung](/de/additional_task_schedule) ein.
- Die Seiten gibt es auf Japanisch, Englisch, Deutsch, Spanisch, Koreanisch, Vietnamesisch und vereinfachtem Chinesisch. Sie richten sich nach der Exment-Sprache des jeweiligen Benutzers (Englisch ab 1.2.0, die anderen ab 1.3.0).

## Installation
1. Installieren Sie das Plugin. Ab Exment v7.2.1 geht das über die „Funktionsverwaltung“, in älteren Versionen laden Sie die ZIP-Datei hoch. Lesen Sie [Liste der offiziellen Plugins und Pakete](/de/plugin_official).
2. Ab Exment v7.2.1 schalten Sie unter „Administratoreinstellungen“ → „[Funktionsverwaltung](/de/feature)“ den Punkt „Support-Desk: Ansicht für Bearbeiter“ ein (solange er aus ist, lässt sich auch die Einrichtungsseite nicht öffnen). Für die Ansicht der Bearbeiter können Sie die Rollengruppen wählen, die sie nutzen dürfen. Wenn Sie den Kundenzugang (`/support`), den E-Mail-Empfang und Tickets aus der Überwachung nutzen, schalten Sie auch „Support-Desk: Kundenportal“ ein (er arbeitet nur, wenn die Ansicht für Bearbeiter eingeschaltet ist).
   - Auf einer neu installierten Website sind beide zunächst aus. Auf Websites, die den Support-Desk schon vor der Funktionsverwaltung genutzt haben, bleiben beide eingeschaltet.
   - Wenn Sie die Ansicht für Bearbeiter auf „Nicht verwenden“ stellen, verschwindet auch „Support-Desk“ aus dem Menü. Die Tabellen (Tickets und andere) bleiben als Daten erhalten. Sie lassen sich als gewöhnliche Tabellen von Exment über die URL (zum Beispiel `/data/sd_ticket`) oder unter „Administratoreinstellungen“ → „Benutzerdefinierte Tabelle“ öffnen. Wenn sie im Menü stehen sollen, fügen Sie die Tabellen unter „Administratoreinstellungen“ → „Menü“ hinzu. Wenn sie nicht sichtbar sein sollen, entfernen Sie die Tabellenberechtigungen in den Rollengruppen.
3. Öffnen Sie im Menü „Support-Desk“ (oder `/plugins/exment_support_desk`) und klicken Sie auf „Einrichten“. Angelegt werden Tabellen, Menü, Berechtigungen, SLA, Arten, Textbausteine und dazu Beispiele für die FAQ.
   - Im linken Menü steht nur der eine Punkt „Support-Desk“ (er öffnet den Eingangskorb). Ticket-Tabelle, Wissensdatenbank, Kunden, Kontakte, IT-Anlagen und Textbausteine öffnen Sie über das Menü oben im Eingangskorb. Alle Tabellen (auch Ticketarten und SLA) öffnen Sie unter „Einstellungen“ über „Tabellen und Berechtigungen“.
   - Der Ordner „ITサポート“ (IT-Support) bis 1.0.6 (Eingangskorb und 8 Tabellen) wird nach der Aktualisierung auf 1.0.7 zu einem Punkt zusammengefasst, sobald der Eingangskorb zum ersten Mal geöffnet wird. Menüpunkte, die ein Administrator selbst hinzugefügt hat, bleiben.
4. Tragen Sie unter „Einstellungen“ das Postfach für Anfragen (IMAP) und die Adresse des Kundenzugangs ein, speichern Sie und klicken Sie auf „IMAP-Verbindung testen“. Wenn Sie den E-Mail-Empfang nutzen, tragen Sie auch „Absenderprüfung“ und „Name des Empfangsservers“ ein (der erste Name in Authentication-Results einer empfangenen E-Mail). Bis dahin werden Tickets aus E-Mails als „mögliche Fälschung“ markiert.
5. Nehmen Sie die Bearbeiter in die Rollengruppe „サポートデスク 担当者“ (Support-Desk Bearbeiter) auf. Kunden, die sich anmelden, kommen in „サポートデスク お客様“ (Support-Desk Kunden) und werden über „Exment-Benutzer“ bei den „Ansprechpartnern der Kunden“ verknüpft.
6. Teilen Sie den Kunden die URL des Kundenzugangs mit (`https://あなたの Exment/support`, also die Adresse Ihres Exment).

## Bedienung

### Der Eingangskorb
Wenn Sie im Menü „Support-Desk“ öffnen, erscheint der Eingangskorb. Die Seite hat drei Spalten.

| Spalte | Inhalt |
| --- | --- |
| Links | Die Arten des Eingangskorbs mit Anzahl: Zu erledigen, Meine, Nicht zugewiesen, Kunde hat geantwortet, SLA gefährdet / verletzt, Warten auf Kunden, Zurückgestellt, Überwachung / Fehler, Gelöst, Geschlossen, Alle. Darunter steht, ob der E-Mail-Empfang ein- oder ausgeschaltet ist und wann die automatischen Abläufe zuletzt gelaufen sind |
| Mitte | Die Liste der Tickets. Sie können in Betreff, Text, Austausch, E-Mail und Nummer suchen. Sie können filtern (Status, Priorität, Bearbeiter, Kunde, Art, Tags) und die Reihenfolge wählen (nächste Frist zuerst, nach Priorität, neueste zuerst, älteste zuerst, nach Aktualisierung). Wenn Sie mehrere Tickets wählen, ändern Sie Status, Priorität und Bearbeiter auf einmal |
| Rechts | Die Unterhaltung des gewählten Tickets und das Antwortfeld. Rechts daneben stehen die Felder (Status, Priorität, Bearbeiter, Art, Kunde, Tags, Für den Kunden sichtbar, Bestätigungscode zum Öffnen), das SLA, der Kunde, der Link für den Kunden, die Wissensdatenbank, die Dateien, andere Tickets desselben Kunden und das Zusammenführen |

| Taste | Was sie tut |
| --- | --- |
| `J` / `K` | Nächstes / vorheriges Ticket |
| `/` | Suchen |
| `R` | Dem Kunden antworten |
| `N` | Interne Notiz |
| `Ctrl` + `Enter` | Senden |
| `A` | Selbst übernehmen |
| `E` | Lösen |
| `\` | Rechte Spalte öffnen oder schließen |
| `?` | Liste der Tastenkürzel |
| `Esc` | Schließen oder die Eingabe verlassen |

Anrufe, Besuche und Probleme, die intern auffallen, tragen Sie über „Tickets“ im Menü oben ein (wenn Sie „Bestätigungs-E-Mail“ wählen, erhält der Kunde die Ticketnummer und den Link).

### Der Ablauf eines Tickets
Es gibt diese 6 Status.

Neu → In Bearbeitung → Warten auf Kunden / Zurückgestellt (intern) → Gelöst → Geschlossen

<svg class="flow" viewBox="0 0 760 170" role="img" aria-label="Ablauf der Status eines Tickets">
<title>Von Neu zu In Bearbeitung. Von In Bearbeitung zu Warten auf Kunden oder Zurückgestellt und wieder zurück zu In Bearbeitung. Von In Bearbeitung zu Gelöst, von Gelöst nach 7 Tagen zu Geschlossen. Wenn der Kunde schreibt, geht es zurück zu In Bearbeitung</title>
<defs><marker id="sd1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path class="head" d="M0 0L10 5L0 10z"/></marker></defs>
<rect class="box" x="10" y="20" width="120" height="60" rx="8"/><text x="70" y="44">Neu</text><text class="sub" x="70" y="64">E-Mail, Formular</text>
<rect class="box main" x="180" y="20" width="130" height="60" rx="8"/><text x="245" y="44">In Bearbeitung</text><text class="sub" x="245" y="64">Bearbeiter antwortet</text>
<rect class="box" x="180" y="110" width="130" height="50" rx="8"/><text x="245" y="130">Warten, zurückgestellt</text><text class="sub" x="245" y="148">3 T. Erinnerung, 7 T. gelöst</text>
<rect class="box" x="370" y="20" width="130" height="60" rx="8"/><text x="435" y="44">Gelöst</text><text class="sub" x="435" y="64">Zufriedenheit erfragen</text>
<rect class="box" x="560" y="20" width="130" height="60" rx="8"/><text x="625" y="44">Geschlossen</text><text class="sub" x="625" y="64">7 Tage nach Lösung</text>
<path class="line" marker-end="url(#sd1)" d="M130 50H178"/>
<path class="line" marker-end="url(#sd1)" d="M225 80V108"/>
<path class="line" marker-end="url(#sd1)" d="M265 108V82"/>
<path class="line" marker-end="url(#sd1)" d="M310 50H368"/>
<path class="line" marker-end="url(#sd1)" d="M500 50H558"/>
<path class="line" marker-end="url(#sd1)" d="M435 20V8H245V18"/>
<text class="sub" x="340" y="14">Kunde schreibt: zurück zu In Bearbeitung</text>
</svg>

- Tickets aus E-Mail und Anfrageformular beginnen als „Neu“. Wenn ein Bearbeiter dem Kunden antwortet, wird daraus „In Bearbeitung“. Tickets, die ein Bearbeiter einträgt, beginnen gleich als „In Bearbeitung“.
- Mit „Status nach dem Senden“ im Antwortfeld ändern Sie den Status beim Senden (zum Beispiel „Warten auf Kunden“, wenn Sie dem Kunden eine Frage stellen).
- Wenn der Kunde zu einem Ticket mit „Warten auf Kunden“, „Gelöst“ oder „Geschlossen“ schreibt, geht es zurück auf „In Bearbeitung“. Schreibt er mehr als 14 Tage nach dem Abschluss, wird ein neues Ticket angelegt, das auf das alte verweist.
- Wenn bei „Warten auf Kunden“ keine Antwort kommt, wird 3 Tage nach der letzten Antwort eine Erinnerung per E-Mail gesendet. Nach 7 Tagen wird das Ticket „Gelöst“.
- „Gelöst“ setzen Sie auch mit der Taste `E`, mit dem Status in der rechten Spalte und mit „Es ist gelöst“ auf der Seite des Links für den Kunden. Beim Lösen wird der Kunde nach der Zufriedenheit gefragt (5 Stufen).
- 7 Tage nach „Gelöst“ wird das Ticket „Geschlossen“.
- Die Zahl der Tage ändern Sie unter „Einstellungen“ bei „Automatisierung“ (0 schaltet den automatischen Schritt aus).

### Antworten und interne Notizen

![Unterhaltung eines Tickets (Inhalt des Kunden, interne Notiz, Antwort)](../ja/img/plugin_support_desk/sd_ticket.png)
- Was Sie im Antwortfeld mit „Dem Kunden antworten“ senden, kommt beim Kunden per E-Mail an. Vor den Betreff wird die Ticketnummer gesetzt (zum Beispiel `[SUP-00012]`), und der Link zum Bearbeitungsstand ist enthalten. Sie können auch CC eintragen.
- Eine „Interne Notiz“ sieht der Kunde nicht. Es wird auch keine E-Mail gesendet.
- Zu jeder Antwort können Sie die Arbeitszeit (Minuten) eintragen. Sie wird je Kunde addiert und mit der Vertragszeit verglichen.
- Wenn der Kunde direkt auf die E-Mail antwortet, wird die Antwort demselben Ticket hinzugefügt. Erkannt wird das an der Ticketnummer im Betreff oder daran, auf welche E-Mail geantwortet wird (Message-ID). Der zitierte Teil wird entfernt. E-Mails, die nicht von der anfragenden Person, einer Person in CC oder einer Person derselben Firma stammen, werden nicht demselben Ticket hinzugefügt.
- Wenn ein anderer Bearbeiter gerade eine Antwort auf dasselbe Ticket schreibt, wird das auf der Seite angezeigt.

### Zuständigkeit
- Wählen Sie die Person unter „Bearbeiter“ in der rechten Spalte. Mit der Taste `A` übernehmen Sie das Ticket selbst. Wenn Sie zu einem Ticket ohne Bearbeiter eine Antwort oder eine interne Notiz senden, werden Sie zum Bearbeiter.
- Für die automatische Zuweisung wählen Sie unter „Einstellungen“ bei „Wie der Bearbeiter gewählt wird“.
    - „Erster Bearbeiter“ der Art (Anfangswert): die Person, die bei der Art des Tickets eingetragen ist.
    - Wenn die Art nicht entscheidet, die Person mit den wenigsten offenen Tickets: in der Rollengruppe „サポートデスク 担当者“ die Person mit den wenigsten nicht abgeschlossenen Tickets.
    - Nicht automatisch zuweisen

### Fristen (SLA)
- Jedes Ticket erhält „Erste Antwort fällig“ und „Lösung fällig“. Die Richtwerte legen Sie in der Tabelle „SLA“ je Priorität fest (Dringend, Hoch, Normal, Niedrig). Die erste Antwort in Minuten, die Lösung in Stunden.
- Wenn für einen Kunden kein SLA festgelegt ist, gilt das SLA mit „Standard“. Die Einrichtung legt „標準“ (Standard, nur Geschäftszeiten zählen) und „プレミアム（24 時間）“ (Premium, 24 Stunden) an.
- Ein SLA mit „Nur Geschäftszeiten zählen“ wird nach den Geschäftstagen, Geschäftszeiten und Feiertagen aus „Geschäftszeiten (SLA-Uhr)“ unter „Einstellungen“ berechnet. Die japanischen Feiertage für dieses und das nächste Jahr werden bei der Einrichtung eingetragen. Feiertage um den Jahreswechsel und Ähnliches tragen Sie selbst ein.
- Solange das Ticket auf „Warten auf Kunden“ steht, steht die Uhr still. Die Frist für die Lösung verschiebt sich um diese Zeit nach hinten.
- Wenn nur noch wenig Zeit bleibt (weniger als ein Viertel der ganzen Zeit oder weniger als 30 Minuten) und wenn die Frist überschritten ist, wird der Bearbeiter über die Glocke und per E-Mail benachrichtigt. Gibt es keinen Bearbeiter, werden alle Bearbeiter benachrichtigt.

### Textbausteine und Wissensdatenbank
- Wählen Sie im Antwortfeld unter „Textbausteine…“ einen Eintrag. Er wird in den Text eingefügt. `{name}` (Name des Kunden), `{ticket_no}`, `{subject}` und `{link}` werden durch die Werte des Tickets ersetzt. Wenn bei einem Textbaustein ein Status festgelegt ist, ändert sich auch „Status nach dem Senden“. Textbausteine fügen Sie über „Textbausteine“ im Menü oben hinzu.
- Unter „Wissensdatenbank“ in der rechten Spalte erscheinen Artikel, die zum Betreff passen. Sie können auch suchen. Ein Klick auf einen Artikel fügt bei veröffentlichten Artikeln Titel und Link in die Antwort ein, bei anderen den Text.
- Mit „Wissensartikel aus diesem Ticket erstellen“ legen Sie einen Entwurf für einen Artikel an.

### Die Seite der Kunden
Der Kundenzugang ist `https://あなたの Exment/support` (wenn „Support-Desk: Kundenportal“ und „Verwenden“ unter „Einstellungen“ bei „Kundenportal (ohne Anmeldung)“ beide eingeschaltet sind).

| URL | Inhalt |
| --- | --- |
| `/support` | Startseite des Zugangs. In der FAQ suchen, eine Anfrage stellen, die eigenen Anfragen ansehen |
| `/support/request` | Anfrageformular (ohne Anmeldung). Name, E-Mail-Adresse, Betreff und Inhalt sind Pflicht. Bis zu 5 Dateien (je bis 10MB) |
| `/support/faq` | Die veröffentlichte Wissensdatenbank (FAQ) |
| `/support/mine` | Die eigenen Anfragen ansehen. Nach Eingabe der E-Mail-Adresse kommt ein Link zur Liste der Anfragen per E-Mail (7 Tage gültig) |
| `/support/t/…` | Die Seite eines Tickets. Sie wird über den Link in der E-Mail geöffnet |

- Auf der Seite des Tickets sieht der Kunde, wie weit es ist (eingegangen, in Bearbeitung, gelöst, geschlossen), und den Austausch (interne Notizen erscheinen nicht). Er kann Antworten und Dateien senden und auf „Es ist gelöst“ klicken.
- 30 Tage nach dem Abschluss des Tickets lässt sich der Link nicht mehr öffnen („Ablauf der Links“ unter „Einstellungen“).
- Ein Ticket, bei dem in der rechten Spalte „Bestätigungscode zum Öffnen“ eingeschaltet ist, öffnet sich nur mit dem 6-stelligen Code, der an die eingetragene E-Mail-Adresse gesendet wird.
- Wenn ein Kunde, der sich anmeldet (Rollengruppe „サポートデスク お客様“), „Support-Desk“ öffnet, sieht er die Liste seiner Anfragen (`/plugins/exment_support_desk/my`). Ansprechpartner des Kunden mit „Administrator des Kunden“ sehen alle Anfragen der Firma.

### E-Mail-Empfang
- Schalten Sie unter „Einstellungen“ bei „E-Mails abrufen (IMAP)“ „Abrufen“ ein und tragen Sie IMAP-Server, Port, Verschlüsselung (SSL/TLS oder STARTTLS), Benutzername, Passwort und Ordner ein. Das Passwort wird verschlüsselt gespeichert.
- Empfangen wird alle 5 Minuten (bis zu 50 E-Mails pro Durchgang). Mit „Jetzt abrufen“ geht es auch von Hand. Übernommen werden ungelesene E-Mails, die danach als gelesen markiert werden.
- E-Mails in ISO-2022-JP und Shift_JIS sowie Anhänge (bis zu 20 je E-Mail) werden übernommen.
- Eine neue E-Mail wird ein Ticket mit „Neu“, und der Kunde erhält eine Eingangsbestätigung (Ticketnummer und Link). „Re:“ und Ähnliches wird aus dem Betreff entfernt. Wenn im Text Wörter wie „至急“, „緊急“ oder „止まって“ (dringend, Notfall, steht still) stehen, wird die Priorität „Hoch“.
- Wenn die Adresse des Absenders bei einem eingetragenen Kontakt steht, wird es ein Ticket dieses Kunden. Sonst wird es ein Ticket des Kunden, dessen „E-Mail-Domains“ zur Domain der Adresse passen, und es wird ein Kontakt angelegt. Bei E-Mails von unbekannten Absendern wählen Sie mit „Unbekannte Absender“, ob ein Ticket (ohne Kunde) angelegt oder die E-Mail nicht übernommen wird.
- Zur Behandlung von Antworten per E-Mail und von E-Mails mit Verdacht auf gefälschten Absender lesen Sie oben „Antworten und interne Notizen“ und unten „Regeln für die Sicherheit“.

## Tickets aus Überwachung und Fehlerprotokollen anlegen
Aus Meldungen von Zabbix, Mackerel, Prometheus Alertmanager und Azure Monitor sowie aus Fehlerprotokollen von Anwendungen werden Tickets angelegt (ab 1.1.0). Dasselbe Problem wird zu einem Ticket zusammengefasst und gezählt. Mit der Meldung der Wiederherstellung lässt sich das Ticket auch schließen.

```
Das Überwachungstool sendet einen Alarm
  → /support/intake/alert (Annahme mit dem Schlüssel des Absenders)
  → gibt es ein offenes Ticket zum selben Problem, wird gezählt und eine Notiz geschrieben / sonst ein neues Ticket (zunächst für den Kunden nicht sichtbar)
  → IT-Anlage über Hostname oder IP-Adresse verknüpfen (der Kunde der Anlage wird der Kunde des Tickets)
  → bei der Meldung der Wiederherstellung eine Notiz „Wiederhergestellt“ (je nach Einstellung gelöst oder geschlossen)
```

Es gibt eine einzige Ziel-URL: `https://あなたの Exment/support/intake/alert`. Sie funktioniert nur, wenn in der Funktionsverwaltung „Support-Desk: Ansicht für Bearbeiter“ und „Support-Desk: Kundenportal“ beide eingeschaltet sind (sonst 404).

### 1. Einen Absender anlegen

![Absender unter „Tickets aus Überwachung und Fehlerprotokollen“ in den Einstellungen](../ja/img/plugin_support_desk/sd_source.png)
1. Wählen Sie im Support-Desk unter „Einstellungen“ → „Tickets aus Überwachung und Fehlerprotokollen“ im Bereich „Absender“ das Überwachungstool, geben Sie einen Namen ein und klicken Sie auf [Absender hinzufügen].
2. „Schlüssel“ und „Signaturgeheimnis“ werden nur einmal angezeigt. Notieren Sie sie. Im Support-Desk bleibt nur der Hash. Wenn Sie sie verloren haben, klicken Sie auf [Schlüssel neu erstellen].
3. Legen Sie die Einstellungen des Absenders fest, stellen Sie ihn auf „Verwenden“ und speichern Sie. Ein neu angelegter Absender steht auf „Nicht in Verwendung“.

| Einstellung | Inhalt | Anfangswert |
| --- | --- | --- |
| Verwenden | Ob mit diesem Schlüssel angenommen wird | Nicht in Verwendung |
| Meldung der Wiederherstellung | Nur „Wiederhergestellt“ eintragen / eintragen und auf „Gelöst“ setzen / eintragen und auf „Geschlossen“ setzen | Nur eintragen |
| Flattern | Wenn das Problem innerhalb dieser Minuten nach Lösung oder Abschluss wieder auftritt, wird kein neues Ticket angelegt, sondern dasselbe Ticket wieder geöffnet (Tag „Flattern“). 0 schaltet das aus | 30 Minuten |
| IT-Anlagen | Über Hostname und IP-Adresse eine IT-Anlage suchen und mit dem Ticket verknüpfen | Verknüpfen |
| Signatur | Meldungen ohne Signatur nicht annehmen (nur allgemein und Zabbix) | Auch ohne Signatur annehmen |
| Absender-IP | Nur von den eingetragenen Adressen und Bereichen annehmen (Beispiel `192.0.2.0/24`). Leer bedeutet von überall | Leer |

- Den Schlüssel können Sie auf vier Wegen senden: im Header `X-SD-Key`, mit `Authorization: Bearer`, mit Basic-Authentifizierung in der URL (`https://sd:キー@あなたの Exment/support/intake/alert`, キー ist der Schlüssel) oder mit `?key=` in der URL. Steht der Schlüssel in der URL, kann er in Zugriffsprotokollen landen. Schränken Sie dann auch die Absender-IP ein.
- Wenn Sie einen Absender löschen, ist sein Schlüssel sofort ungültig. Bereits angelegte Tickets bleiben erhalten.
- Dasselbe Problem wird zu einem Ticket zusammengefasst. Beim 2., 10., 100. und 1000. Mal wird eine Notiz geschrieben.

### 2. Zabbix (ab 6.0)
1. Wählen Sie in Zabbix unter „Benachrichtigungen“ → „Medientypen“ → „Erstellen“ den Typ „Webhook“ und fügen Sie als Skript den Inhalt von `support-desk/tools/zabbix/exment-support-desk-webhook.js` aus dem Plugin ein.
2. Tragen Sie als Parameter `sd_url` (die URL oben), `sd_key` (der Schlüssel), `sd_secret` (das Signaturgeheimnis; leer, wenn Sie es nicht nutzen) sowie `{EVENT.VALUE}`, `{EVENT.ID}`, `{TRIGGER.ID}`, `{ALERT.SUBJECT}`, `{ALERT.MESSAGE}`, `{HOST.HOST}`, `{HOST.IP}`, `{EVENT.SEVERITY}`, `{EVENT.NSEVERITY}`, `{EVENT.TAGS}`, `{EVENT.OPDATA}` usw. ein (die Liste der Namen steht in der [Beschreibung des Plugins](https://github.com/exceedone/exment-plugins/tree/main/support-desk#2-zabbix60-以降)). Wenn der Kunde feststeht, tragen Sie in `customer` den Kundencode ein.
3. Wenn Sie „Tags verarbeiten“ einschalten, erhält das Problem in Zabbix den Tag `sd_ticket` (die Ticketnummer).
4. Legen Sie in den Nachrichtenvorlagen „Problem“ und „Problemwiederherstellung“ an und senden Sie über „Operationen“ und „Wiederherstellungsoperationen“ der Aktion.

Als dasselbe Problem gilt: die ID des Triggers.

### 3. Mackerel
1. Legen Sie in Mackerel unter „Channels“ → „Notification Groups“ einen Webhook-Channel an.
2. Tragen Sie als URL `https://sd:キー@あなたの Exment/support/intake/alert` (Basic-Authentifizierung) oder `…/support/intake/alert?key=キー` ein. Die Webhooks von Mackerel haben keine Signatur. Sicherer ist es daher, unter Absender-IP die Absenderadressen von Mackerel einzutragen.
3. Zu senden ist „Alert“. Andere Meldungen wie Tests werden angenommen, lösen aber nichts aus.

Als dasselbe Problem gilt: der Host (bei externer Überwachung ohne Host die Art des Alarms) und der Name der Überwachung. Meldungen mit `status` `ok` oder `isOpen` `false` gelten als Wiederherstellung.

### 4. Prometheus Alertmanager
```yaml
receivers:
  - name: exment-support-desk
    webhook_configs:
      - url: https://あなたの Exment/support/intake/alert
        send_resolved: true
        http_config:
          authorization:
            type: Bearer
            credentials: キー
```
Die Alarme einer Meldung (bis zu 50) werden einzeln behandelt. Als dasselbe Problem gilt der `fingerprint` des Alarms. Der Host wird aus den Labels `instance` (ohne Port), `host`, `hostname` und `nodename` gelesen, der Betreff aus der Annotation `summary` (sonst `alertname`), die Schwere aus dem Label `severity` und der Kunde aus dem Label `customer`.

### 5. Azure Monitor
1. Fügen Sie der „Aktionsgruppe“ eine Webhook-Aktion hinzu. Der URI ist `https://あなたの Exment/support/intake/alert?key=キー`. Stellen Sie „Allgemeines Warnungsschema aktivieren“ auf „Ja“.
2. Verwenden Sie diese Aktionsgruppe in der Warnungsregel.

Als dasselbe Problem gilt: die Warnungsregel und die betroffene Ressource. Meldungen mit `monitorCondition` `Resolved` gelten als Wiederherstellung. Die Schwere wird so übernommen: Sev0 → Dringend, Sev1 → Hoch, Sev2 → Normal, Sev3 und Sev4 → Niedrig.

### 6. Allgemein (JSON) und Protokolle von Anwendungen
~~~sh
curl -X POST https://あなたの Exment/support/intake/alert \
  -H "X-SD-Key: キー" \
  -H "Content-Type: application/json" \
  -d '{"title":"Disk full on web01","source":"web01.example.co.jp","severity":"error","detail":"/var 98%"}'
~~~

| Feld | Bedeutung |
| --- | --- |
| `title` (Pflicht) | Betreff (`message` wird auch angenommen) |
| `source` | Quelle (Hostname, URL). Wenn die Domain zu den „E-Mail-Domains“ eines Kunden passt, wird es ein Ticket dieses Kunden. Wird auch zur Suche nach IT-Anlagen verwendet |
| `ip` | IP-Adresse (zur Suche nach IT-Anlagen) |
| `severity` | critical, error, warning, info usw. Wird zur Priorität |
| `status` | Bei `resolved`, `ok`, `recovered` usw. gilt die Meldung als Wiederherstellung |
| `fingerprint` | Kennzeichen, um dasselbe Problem zusammenzufassen (fehlt es, wird es aus der Quelle und dem Betreff ohne Ziffern gebildet) |
| `detail` | Text |
| `customer` | Kundencode |
| `url` | URL der Seite der Überwachung (nur http und https) |

### 7. Signatur (allgemein, Zabbix)
Wenn beim Absender „Signatur“ eingeschaltet ist, werden Meldungen ohne die folgenden zwei Header, mit nicht passenden Werten oder mit einer Zeit mehr als 5 Minuten davor oder danach nicht angenommen.
- `X-SD-Timestamp`: Zeitpunkt des Sendens (UNIX-Zeit in Sekunden)
- `X-SD-Signature`: `sha256=` und der Hexadezimalwert von HMAC-SHA256 über „Zeitpunkt + `.` + Text“ mit dem Signaturgeheimnis

### 8. Mit IT-Anlagen verknüpfen
Wenn der „Name“ einer IT-Anlage dem Hostnamen oder seinem ersten Teil entspricht (`web01` bei `web01.example.co.jp`) oder wenn in „Standort / IP-Adresse“ die IP-Adresse oder der Hostname als einzelnes Wort steht, wird diese Anlage mit dem Ticket verknüpft.

### Der bisherige gemeinsame Schlüssel
Der eine Schlüssel bis 1.0.9 („gemeinsamer Schlüssel“ in den Einstellungen) dient für die E-Mail-Annahme `/support/intake/mail`. Systeme, die die ursprüngliche E-Mail unverändert weitergeben können (zum Beispiel eine Pipe von Postfix), können dorthin per POST senden. Auf Websites, die ihn schon länger nutzen, werden damit wie bisher auch Alarme angenommen (ohne die neuen Abläufe wie die Wiederherstellung). Mit „Keine Alarme mit dem gemeinsamen Schlüssel annehmen“ schalten Sie das aus. Auf neu eingerichteten Websites werden damit von Anfang an keine Alarme angenommen.

## IT-Anlagen aus Überwachungstools übernehmen (Datensynchronisierung)

![Verbindung der Datensynchronisierung (Mackerel → IT-Anlagen)](../ja/img/plugin_support_desk/sd_asset_sync.png)
Wenn es die „Datensynchronisierung“ ab Exment 7.3 gibt, lassen sich die Hosts aus Mackerel und Zabbix als IT-Anlagen übernehmen (ab 1.1.0. In Exment 7.2 erscheint das nicht).

### Was in welche Richtung synchronisiert wird
| Tool | Richtung | Was übernommen wird | Felder der IT-Anlage |
| --- | --- | --- | --- |
| Mackerel | Mackerel → Exment | Hosts (auch Services und Rollen) | Name, IP-Adresse, Betriebssystem, Modell, Seriennummer, Synchronisationsstatus usw., nur was das Tool weiß |
| Zabbix | Zabbix → Exment | Hosts (auch Hostgruppen) | Wie oben |

Felder, die Menschen ausfüllen (Kunde, Nutzer, Notizen usw.), werden nicht geändert. Von Exment in das Tool wird nichts geschrieben.

### Einstellungen
1. Schalten Sie unter „Administratoreinstellungen“ → „Funktionsverwaltung“ die „Datensynchronisierung“ ein.
2. Legen Sie auf der Seite der Datensynchronisierung eine „Verbindung“ an. Für Mackerel brauchen Sie einen API-Schlüssel, für Zabbix die URL und ein API-Token. Leserechte reichen in beiden Fällen (die Werte der Schlüssel stehen nicht im Handbuch; erstellen Sie sie in der Verwaltung des Tools).
3. Legen Sie eine „Synchronisierungseinstellung“ an und wählen Sie als Ziel die Tabelle der IT-Anlagen.
4. Prüfen Sie zuerst mit „Probelauf“, mit welchen Anlagen verknüpft wird, und stellen Sie die Einstellung dann auf „Verwenden“.

### Verknüpfen, Konflikte und Löschungen
- In der Anfangseinstellung wird nur mit vorhandenen IT-Anlagen „verknüpft“. Gesucht wird in dieser Reihenfolge: früher verknüpfte Anlage → Seriennummer → Verwaltungsnummer → Name (FQDN oder sein erster Teil) → IP-Adresse.
- Wenn zwei oder mehr Anlagen passen, wird nicht verknüpft, sondern das im Ergebnis der Synchronisierung vermerkt. Ein Mensch muss das korrigieren.
- Mit „Neue IT-Anlagen anlegen“ werden für Hosts ohne passende Anlage neue Anlagen angelegt. Den Kunden legen Sie mit der Tabelle „Gruppe = Kundencode“ fest (bei Zabbix die Hostgruppe, bei Mackerel der Service).
- Anlagen zu Hosts, die aus dem Tool verschwunden sind (auch in Zabbix deaktivierte und in Mackerel ausgemusterte Hosts), werden nicht gelöscht, sondern mit „Synchronisationsstatus: Ausgemustert“ markiert.

### Abstand, Start von Hand, Anhalten und Protokolle
- Die Synchronisierung läuft nach den Regeln der Datensynchronisierung alle 5 Minuten (dafür ist die [Aufgabenplanung](/de/additional_task_schedule) nötig). Für einen sofortigen Lauf klicken Sie auf der Seite der Datensynchronisierung auf [Jetzt ausführen].
- Zum Anhalten stellen Sie die Synchronisierungseinstellung auf „Nicht verwenden“. Um alles anzuhalten, schalten Sie in der Funktionsverwaltung die „Datensynchronisierung“ aus. Übernommene Anlagen bleiben erhalten.
- Die Ergebnisse (Zahl der übernommenen Einträge, nicht verknüpfte Anlagen, Fehler) sehen Sie in den Ausführungsprotokollen auf der Seite der Datensynchronisierung.

## Regeln für die Sicherheit
- Der Link für den Kunden ist eine lange Zeichenfolge, die sich nicht erraten lässt. In der Datenbank wird nur der Hash gespeichert. Über den Link ist nur dieses eine Ticket zu sehen (interne Notizen, andere Kunden und die E-Mail-Adressen der Bearbeiter erscheinen nicht).
- Der Bestätigungscode gilt 10 Minuten, für höchstens 5 Eingaben und nur einmal. Je Link wird der Code höchstens 5-mal pro Stunde gesendet, und es sind höchstens 10 Fehleingaben pro Tag erlaubt (danach ist der Code dieses Links bis zum nächsten Tag gesperrt).
- Auch wenn im Betreff eine Ticketnummer steht, werden E-Mails, die nicht von der anfragenden Person, einer Person in CC oder einer Person derselben Firma stammen, diesem Ticket nicht hinzugefügt.
- Bei der Absenderprüfung gilt als Anfangswert (empfohlen): „Nur E-Mails vertrauen, die die Prüfung des Empfangsservers bestanden haben (DMARC oder DKIM/SPF passend zur Domain in From)“. E-Mails, die sich nicht prüfen lassen, werden als „mögliche Fälschung“ angenommen. Cc wird nicht hinzugefügt, und es wird kein Kontakt angelegt. Eine Antwort auf ein vorhandenes Ticket wird zu einer internen Notiz, die der Kunde nicht sieht (Tag „要確認“, Prüfung nötig). In den Einstellungen können Sie auch „Nur E-Mails verdächtigen, die die Prüfung nicht bestanden haben“ wählen.
- Das Anfrageformular zeigt auf der Bestätigungsseite keinen Link an, sondern sendet ihn per E-Mail an die eingegebene Adresse. Bis dieser Link geöffnet wird, hat das Ticket den Tag „メール未確認“ (E-Mail nicht bestätigt), und es wird kein Kontakt angelegt.
- Automatische Antworten, Bounces und E-Mails von der eigenen Adresse werden nicht übernommen.
- Der Link zur Zufriedenheit speichert keine Antwort, wenn er nur geöffnet wird.
- Die Seite der Bearbeiter können nur Benutzer nutzen, die in der Ticket-Tabelle die Berechtigung „Alle Daten bearbeiten“ haben (zum Beispiel die Rollengruppe „サポートデスク 担当者“). Mit „Eigene Daten bearbeiten“ geht es nicht.

### Seiten ohne Anmeldung
Aus Sicherheitsgründen lässt Exment nicht zu, dass ein Plugin über seine `config.json` Seiten ohne Anmeldung anlegt. Ein Helpdesk braucht aber einen Zugang für Kunden ohne Konto. Deshalb registriert dieses Plugin die Seiten unter `/support/...` selbst, wenn Exment startet. Es folgt demselben Gedanken wie die öffentlichen Formulare von Exment: Gezeigt wird nur, was sich mit dem geheimen Wert in der URL öffnen lässt.

## Häufige Probleme
| Problem | Was Sie prüfen |
| --- | --- |
| Die Einrichtungsseite öffnet sich nicht oder der Punkt fehlt im Menü | Ob in der Funktionsverwaltung „Support-Desk: Ansicht für Bearbeiter“ eingeschaltet ist. Ob Ihre Rollengruppe gewählt ist |
| E-Mails werden nicht zu Tickets | Ob unter „Einstellungen“ „Abrufen“ eingeschaltet ist. Ob „IMAP-Verbindung testen“ erfolgreich ist. Ob die [Aufgabenplanung](/de/additional_task_schedule) läuft (Abruf alle 5 Minuten) |
| Tickets aus E-Mails werden als „mögliche Fälschung“ markiert | Ob unter „Einstellungen“ „Absenderprüfung“ und „Name des Empfangsservers“ eingetragen sind |
| `/support` öffnet sich nicht | Ob „Support-Desk: Kundenportal“ und „Verwenden“ unter „Einstellungen“ bei „Kundenportal (ohne Anmeldung)“ beide eingeschaltet sind |
| Ein Bearbeiter kann den Eingangskorb nicht nutzen | Ob er in der Rollengruppe „サポートデスク 担当者“ ist. Ob er in der Ticket-Tabelle die Berechtigung „Alle Daten bearbeiten“ hat |
| Die SLA-Frist liegt später als erwartet | Ein SLA mit „Nur Geschäftszeiten zählen“ wird nach Geschäftszeiten und Feiertagen berechnet. Bei „Warten auf Kunden“ steht die Uhr still |
| Der Link für den Kunden öffnet sich nicht | Ob seit dem Abschluss mehr als 30 Tage vergangen sind („Ablauf der Links“ unter „Einstellungen“). Ob das Ticket einen Bestätigungscode verlangt |

## Verwandte Themen
- [Offizielle Plugins](/de/plugin_official)
- [Plugin](/de/plugin)
- [README (GitHub)](https://github.com/exceedone/exment-plugins/blob/main/support-desk/README.md)

## Nächste Seite
[Groupware](/de/plugin_groupware)
