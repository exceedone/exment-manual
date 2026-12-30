# Anhänge gesammelt herunterladen (ExmentAttachmentExport, offizielles Plugin)
Ein Plugin, das die Anhänge der Daten, die in der Datenliste angezeigt werden, als eine ZIP-Datei herunterlädt. Es ist kostenlos.

※Die Veröffentlichung wird vorbereitet (0.1.0). Danach können Sie es wie die anderen offiziellen Plugins unter „Kostenlose offizielle Plugins“ in der „Funktionsverwaltung“ und aus den [Releases auf GitHub](https://github.com/exceedone/exment-plugins/releases) installieren ([Offizielle Plugins und Pakete](/de/plugin_official)).

- Name: Exment Plugin Attachment Export（添付ファイルの一括ダウンロード）. Der interne Name ist `ExmentAttachmentExport`, der Typ ist Export.
- Quellcode: [exceedone/exment-plugins (attachment-export)](https://github.com/exceedone/exment-plugins/tree/main/attachment-export)
- Das Plugin ist in Entwicklung (0.1.0).

## Was es kann
- Die Anhänge der in der Liste gefilterten Daten (nach dem Filter der Ansicht und der Suche) sowie die Dateien der Datei- und Bildspalten werden in eine ZIP-Datei gepackt.
- In der ZIP-Datei gibt es je Datensatz einen Ordner (`Bezeichnung_ID/`). Gibt es in einem Ordner Dateien mit demselben Namen, werden sie nummeriert (`a (2).pdf`). In `_README.txt` stehen Anzahl und Größe der Dateien.
- Es kommen nur die Dateien von Daten hinein, die die Person sehen darf.

## Für wen es passt
- Unternehmen, die die an Daten wie Verkaufschancen, Verträgen oder Anträgen angehängten Unterlagen gesammelt herausholen oder weitergeben möchten (Prüfung, Übergabe, Einreichung beim Kunden).

## Voraussetzungen
- Exment 7 (PHP 8.2 oder neuer, PHP-Erweiterung zip)

## Installation und Einstellungen
1. Installieren Sie das Plugin ([Offizielle Plugins und Pakete](/de/plugin_official)). Bei Exment SaaS installieren Sie es aus dem Marktplatz.
2. Wählen Sie unter „Administratoreinstellungen“ → „Plugin“ → dieses Plugin die Tabellen, in denen es genutzt wird (`target_tables`).

| Einstellung | Anfangswert | Inhalt |
| --- | --- | --- |
| Höchstzahl der Dateien in einer ZIP-Datei (`max_files`) | 2000 | Wird sie überschritten, endet die ZIP-Datei dort, und es wird in `_README.txt` vermerkt |
| Höchstgröße einer ZIP-Datei (MB) (`max_megabytes`) | 1024 | Die ZIP-Datei wird im temporären Bereich des Servers bis zu dieser Größe erstellt |

## Bedienung
1. Filtern Sie in der Liste der Tabelle auf die gewünschten Daten.
2. Klicken Sie auf „Import/Export“ → [添付ファイルを zip でダウンロード] (Anhänge als ZIP herunterladen).
3. Öffnen Sie die ZIP-Datei und prüfen Sie in `_README.txt` Anzahl und Größe.

## Häufige Fragen
| Problem | Was Sie prüfen |
| --- | --- |
| Die Schaltfläche erscheint nicht | Ob die Tabelle in den Einstellungen des Plugins gewählt ist |
| Es ist nur ein Teil enthalten | Es wurde an der Höchstgrenze angehalten (steht in `_README.txt`). Filtern Sie die Liste und laden Sie in mehreren Teilen herunter |
| Dateien in einem Cloud-Speicher (S3) | Sie werden nur während der Erstellung der ZIP-Datei in einen temporären Bereich kopiert und danach gelöscht |

## Verwandte Themen
- [Import und Export von Daten](/de/data_import_export)
- [Offizielle Plugins und Pakete](/de/plugin_official)
