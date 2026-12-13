# Anlagenverwaltung (Exment Plugin Assets)
Ein offizielles Plugin, mit dem Sie auf den Tabellen des Anlagenpakets die Anzahl der Anlagen, Verleih und Rückgabe, die Inventur (QR) und die Wartungstermine in einer Anwendung bearbeiten. Die Daten bleiben normale Tabellen von Exment, daher können Sie Felder, Ansichten, Berechtigungen und die API wie gewohnt nutzen.

## Installation
※Die Veröffentlichung wird vorbereitet (0.1.0). Danach können Sie es wie die anderen offiziellen Plugins unter „Kostenlose offizielle Plugins“ in der „Funktionsverwaltung“ und aus den [Releases auf GitHub](https://github.com/exceedone/exment-plugins/releases) installieren ([Offizielle Plugins](/de/plugin_official)).

1. Installieren Sie die Vorlage „Asset-Paket“ (Administratoreinstellungen → „Vorlage“). Nehmen Sie die Anlagenverwalter in die Rollengruppe „Inventarverwalter“ und die Benutzer in „Inventarnutzer“ auf.
2. Installieren Sie das Plugin und schalten Sie unter Administratoreinstellungen → „Funktionsverwaltung“ „Anlagen-App“ ein (am Anfang ist sie aus).
3. Wenn ein Administrator die Startseite der Anwendung öffnet, erscheinen die Rollengruppen des Pakets, die noch keine Berechtigung haben, und die Schaltfläche „Diesen Rollengruppen die Berechtigung geben“ (nur für Administratoren). Wenn Sie darauf klicken und bestätigen, können die Personen dieser Rollengruppen die Anwendung nutzen, und es wird im Vorgangsprotokoll festgehalten. Spätere Änderungen nehmen Sie auf der Seite der Rollengruppen vor. Nur durch das Öffnen ändern sich keine Berechtigungen.

![Schaltfläche für die Berechtigung](../img/plugin_apps/requests_r5-access-button.png)

## Startseite
Zeigt die Anzahl der Anlagen (ohne ausgesonderte), die Anzahl je Status, überfällige Ausleihen, Ausleihen mit Rückgabe innerhalb von 7 Tagen, Wartungstermine (innerhalb von 30 Tagen) und was Sie selbst ausleihen. Gezählt werden nur die Zeilen, die die Person sehen darf.

![Startseite](../img/plugin_apps/assets_1-home.png)

## Verleih und Rückgabe
Suchen Sie über Anlagennummer oder Name eine verleihbare Anlage (auf Lager oder in Gebrauch), geben Sie Ausleiher und Rückgabedatum ein und verleihen Sie sie. Die Anlage wird „Ausgeliehen“, und als „Benutzer“ wird der Ausleiher eingetragen. Die Rückgabe erfolgt mit einer Schaltfläche, und die Anlage kehrt zu „Auf Lager“ zurück. Verleihen und zurücknehmen können nur Personen, die sowohl die Tabelle der Anlagen als auch die der Ausleihen bearbeiten dürfen.

![Verleih und Rückgabe](../img/plugin_apps/assets_2-lend-return.png)

## Inventur
Beginnen Sie eine Inventur und erfassen Sie „Vorhanden / Fehlt / Beschädigt“, indem Sie die Anlagennummer eingeben oder das QR-Etikett bzw. den Barcode lesen. Auf dem Smartphone verwenden Sie „Mit der Kamera lesen“ (in unterstützten Browsern) oder erfassen auf der Seite der Anlage, die Sie durch Lesen des QR-Etiketts mit der Kamera des Smartphones geöffnet haben. Am Ende können Sie mit „Rest als fehlend erfassen“ alles auf einmal erfassen.

![Inventur](../img/plugin_apps/assets_5-stocktake.png)

## QR-Etiketten
Druckt Etiketten mit einem QR-Code, der die Seite der Anlage öffnet, sowie mit Anlagennummer und Name, bis zu 200 auf einmal.

![QR-Etiketten](../img/plugin_apps/assets_7-labels.png)

## Wartungstermine
Das Anlagenpaket hat keine Spalte für die Wartung. Wenn ein Administrator auf der Startseite auf „Spalte „Nächste Wartung“ hinzufügen“ klickt, wird den Anlagen eine Datumsspalte hinzugefügt (gibt es schon eine Spalte mit demselben Namen, wird sie verwendet).
