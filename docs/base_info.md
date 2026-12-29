# Basic information
Manage the basic information of the company that uses this system (company name, address, phone number, logo and so on).  
This page is for administrators. There is only one basic information record; it is used to put the company's details in notification emails and documents.

## Screen display
1. Press "Basic Information" in the left menu (on new sites it is under "Manage Master").  
   Or open the following URL.  
   http(s)://(Exment URL)/data/base_info
2. The information saved in the system is shown.

![Basic information-screen](img/base_info/base_info.png)

> Note: the URLs are for the default without "/admin" (a site newly installed with v7.2.1 or later). If `ADMIN_ROUTE_PREFIX` in `.env` has a value (a site installed with an older version has "admin"), add it after the URL of the site (e.g. `http(s)://(Exment URL)/admin/data/base_info`). For details, see [Change / delete "admin" included in URL](/additional_prefix).

## Edit
1. Enter the company name, its reading, postal code, phone and fax numbers, prefecture, address, company logo, company stamp and so on.
2. Press [Save].

## What it is used for
The values of the basic information can be put into texts on other screens.

| Where | Example |
| --- | --- |
| The body and subject of notification emails | `${base_info:company_name}` puts in the company name ([Parameter variables](/params)) |
| Documents such as quotations ([Document](/plugin_quickstart_document)) | Write it the same way in the Excel template |

`company_name` is the column name of the basic information. You can check the column names on the "Custom Column Detail Setting" screen of the basic information table.

## Common problems
| Problem | Where to look |
| --- | --- |
| "Basic Information" is not in the menu | Add the basic information with the type "Table" in [Menu](/menu) |
| The company name does not appear in a notification email | Did you enter and save the company name? Is the column name spelled right? |

## Next
- [Parameter variables](/params)
- [Notification templates](/mail)
