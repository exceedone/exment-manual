# Names in each language (v7.3.0 or later)
From v7.3.0, tables, columns, views, menus, forms, form blocks, dashboards and dashboard boxes can have a name in each language.  
The name in the language of the site is the name as before. The names in other languages may be left empty.

## Where to enter them
These setting pages have the field "Names in other languages":

- Table settings (custom tables)
- Column settings (custom columns)
- View settings (custom views)
- The edit page of a menu (Menu → [Edit])
- Form settings (the name of the form, and the name of each block of the form)
- The settings of a dashboard and of each box of a dashboard

There is one field for each language a user can choose. There is no field for the language of the site.  
When a field is empty, the name as before is shown.  
Note: the add form of the menu list does not have this field. Enter the names on the edit page of the menu.

## Who sees which name
A user who has chosen a "Language" in the user settings (v7.2.4 or later) sees the names in that language.  
They are shown on the data pages, the menu, the lists, the forms and the dashboard.  
When there is no name in that language, the name as before is shown.

## Where the name as before is used
In these places, the name as before is used, whatever the language:

- The setting pages (table settings, column settings, view settings and others)
- Exporting and importing templates
- The API and MCP
- Importing and exporting data (CSV, Excel)

So when a user of another language saves a setting, the name as before does not change.  
The API and MCP also give the names in other languages, read only, in `name_locales`. Example: `{"en":"..."}`

## The names of the menu
- When the menu item has a name in the language, that name is shown.
- For the menu item of a table whose name is still the name of the table, the name of the table in the language is shown.
- The menu items of an install template are shown with the translations of the template (v7.2.6).
- A name changed by hand is shown as it is.

## Templates
When a template that has `lang/<locale>/lang.json` is imported, the tables, columns and views get the names in every language of the template, not only in the language of the person who imports it.

## Plugins and packs (v8.0.0 or later)
- The names of plugins are shown in the language of the user when the plugin gives them (`plugin_view_name_<locale>` in `config.json`): Feature Management, the plugin list, role groups, the dashboard and so on.
- The menus that plugins make (assets, sales, HR, requests, general affairs and so on) and the menu groups of the packs (such as "General affairs") are shown in the language of the user.
- A name changed by hand stays. On an updated site, the update gives the names only where the title is still the default.

## Not included
The templates of notifications and mails do not have names in each language.

Related: [Language and time zone of each user](/user_locale)
