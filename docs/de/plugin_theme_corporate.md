# Unternehmensdesign (ExmentThemeCorporate, offizielles Plugin)
Ein Erscheinungsbild (Theme) der Website für Unternehmensseiten und interne Portale. Es ist kostenlos.

※Die Veröffentlichung wird vorbereitet (0.1.0). Danach können Sie es wie die anderen offiziellen Plugins unter „Kostenlose offizielle Plugins“ in der „Funktionsverwaltung“ und aus den [Releases auf GitHub](https://github.com/exceedone/exment-plugins/releases) installieren ([Offizielle Plugins und Pakete](/de/plugin_official)).

- Name: Exment Plugin Theme Corporate（企業）. Der interne Name ist `ExmentThemeCorporate`, der Typ ist Theme.
- Quellcode: [exceedone/exment-plugins (theme-corporate)](https://github.com/exceedone/exment-plugins/tree/main/theme-corporate)
- Das Plugin ist in Entwicklung (0.1.0).

## Was es kann
- Tiefes Blau, ein marineblaues linkes Menü und ein weißer Kopf mit einer dünnen Linie in der Akzentfarbe.
- Eine Firmenfußzeile: Name der Website, Jahr und Links (`settings.footer_links` in `theme.json`).
- Eine zweispaltige Anmeldeseite: links ein Bild, rechts die Eingabe. Auf dem Smartphone wird das Bild zu einem Band oben.
- Auch im Dunkelmodus bleiben die Farben des Themes erhalten.

## Voraussetzungen
- Exment 7.3.3 oder neuer. „Menü in Arbeit und Verwaltung aufteilen“ ist in der Funktionsverwaltung eingeschaltet.

## Installation
1. Installieren Sie das Plugin ([Offizielle Plugins und Pakete](/de/plugin_official)).
2. Wählen Sie unter „Erscheinungsbild“ „Unternehmen (Corporate)“.

## Was Sie ändern können
| Datei | Inhalt |
| --- | --- |
| `theme.json` | Basis-Theme (standard), Farben (`variables`), Stylesheets (`css`), Links der Fußzeile (`settings`) |
| `views/admin/partials/footer.blade.php` | Firmenfußzeile |
| `assets/corporate.css` | Kopf, linkes Menü, Fußzeile, Anmeldeseite |
| `assets/login.svg` | Bild der Anmeldeseite |

Um Farben oder Links an Ihr Unternehmen anzupassen, ändern Sie diese Dateien und installieren die ZIP-Datei erneut.

## Verwandte Themen
- [Offizielle Plugins und Pakete](/de/plugin_official)
