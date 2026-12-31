# Der Weg bis zum Arbeitsbeginn mit Exment
Dies ist der Weg von der Installation von Exment bis zum Einsatz in der täglichen Arbeit.  
Wer was tut, ist nach Rollen geordnet.

![Der Weg bis zum Arbeitsbeginn: 1 Installation, 2 Ersteinrichtung, 3 Tabellen und Spalten, 4 Benutzer und Berechtigungen, 5 Nutzung](img/start_flow/fig-start-flow.webp)

Der Weg führt von der Installation über die Ersteinrichtung, das Anlegen von Tabellen und Spalten und das Einstellen von Benutzern und Berechtigungen bis zur Eingabe und Nutzung der Daten. Tabellen und Spalten können Sie auch gesammelt mit einer Vorlage hinzufügen. Nur bei Bedarf ergänzt ein Entwickler Funktionen mit Plugins.

### Rollen
Es gibt die folgenden 4 Rollen rund um Exment. Die jeweils zuständige Person nimmt die Einstellungen von Exment vor.  
※Je nach Unternehmen hat eine Person mehrere Rollen, zum Beispiel ist der Infrastrukturverantwortliche auch Administrator.

- ##### Infrastrukturverantwortlicher  
→Wer die Arbeiten am Server erledigt, zum Beispiel Exment auf dem Server installieren und aktualisieren

- ##### Administrator  
→Wer die Einstellungen für die Nutzung von Exment vornimmt, zum Beispiel die Ersteinrichtung nach der Installation und das Hinzufügen von Tabellen und Spalten

- ##### Benutzer (allgemeiner Benutzer)  
→Wer mit den Tabellen, die der Administrator vorbereitet hat, Daten anlegt, bearbeitet und löscht

- ##### Entwickler  
→Wer Exment durch Entwicklung erweitert, wenn besondere Funktionen nötig sind, zum Beispiel beim Einsatz von Plugins  

### Schritte

#### [Infrastrukturverantwortlicher]
- [Installation](/de/quickstart)  
Exment wird auf dem Server installiert.  

- [Aktualisierung](/de/update)  
Wenn eine neue Version von Exment erscheint, melden Sie sich am Server an und aktualisieren.  

#### [Administrator]
1. [Ersteinrichtung](/de/first_setting): Gleich nach der Installation tragen Sie die nötigen Angaben ein, zum Beispiel den Namen der Website und die Anmelde-ID des ersten Administrators.
2. Tabellen anlegen. Wählen Sie einen der beiden Wege.
    - Mit einer [Vorlage](/de/template) fügen Sie benutzerdefinierte Tabellen und Spalten auf einmal hinzu.
    - Für Ihre eigene Arbeit legen Sie [benutzerdefinierte Tabellen](/de/table) (zum Beispiel „Kunden“) und [benutzerdefinierte Spalten](/de/column) (zum Beispiel „Kundenname“) selbst an.
3. Einen Datensatz eingeben und ausprobieren. Wenn Sie neu anfangen, folgen Sie dem [Beispiel: eine Kundentabelle anlegen](/de/table?id=example-customer-table). Es führt vom Anlegen der Tabelle bis zum ersten Datensatz.
4. Bei Bedarf das Eingabeformular ([benutzerdefiniertes Formular](/de/form)) und die Listen ([benutzerdefinierte Ansichten](/de/view)) anpassen und mit der [Suche](/de/search) prüfen, ob sich die Daten finden lassen.
5. [Import](/de/data_import_export): Wenn Sie Daten in Excel oder CSV haben, lesen Sie sie auf einmal ein.
6. [Rollen und Berechtigungen](/de/permission): Legen Sie fest, wer welche Tabelle ansehen und bearbeiten darf.
7. [Benutzer und Login-Benutzer](/de/user): Legen Sie die Benutzer an und ermöglichen Sie ihnen die Anmeldung.
8. [Rollengruppen](/de/role_group): Stellen Sie die festgelegten Berechtigungen ein und nehmen Sie die Benutzer auf.
9. [Menü](/de/menu): Damit ordnen Sie das linke Menü in Gruppen. Wenn beim Anlegen der Tabelle „Zum Menü hinzufügen“ auf YES stand, müssen Sie die Tabelle nicht noch einmal hinzufügen.

#### [Benutzer (allgemeiner Benutzer)]
- [Daten](/de/data)  
In den benutzerdefinierten Tabellen, die der Administrator eingerichtet hat, fügen Sie Daten hinzu, aktualisieren, lesen und löschen sie.  

- [Suche](/de/search)  
Gespeicherte Daten lassen sich leicht suchen.  


#### [Entwickler]
- [Plugin](/de/plugin_quickstart)  
Wenn die Funktionen von Exment erweitert werden müssen, laden Sie ein Plugin hoch und fügen so Funktionen hinzu.

## Nächste Seite
- Noch nicht installiert: [Installation](/de/quickstart)
- Installation abgeschlossen: [Ersteinrichtung](/de/first_setting)
