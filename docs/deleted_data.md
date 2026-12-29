# Deleted data
This page explains the screen for seeing deleted data as a list, and for putting it back (restoring) or deleting it permanently.
It is for people who deleted data by mistake, and for those who want to clear away data that is no longer needed.

| What you want to do | Operation | Can it be undone? |
| --- | --- | --- |
| Put back data deleted by mistake | [Restore](#restore) | — |
| Really delete data you no longer need | [Completely deleted](#completely-deleted) | No |
| Keep the data, delete only its attachments | [Data maintenance](/data_maintenance) | No |

Note: when `EXMENT_DELETE_FORCE_CUSTOM_VALUE=true` is in the `.env` of the server, deleting data deletes it for good at once, and it does not come to this screen.

- Deleted data can be shown only by users who have the "Show Trashed Data" permission.
- Users with edit permission can restore data and delete it permanently.  

Note: for details on permissions, see [Role group](/role_group).

## List display
![Data screen](img/data/deleted_data1.png)  

1. On the data list screen, choose "Deleted Data" from the ▼ mark to the right of [Filter] at the top left.
2. The display changes and the deleted data of that table is listed.

![Data screen](img/data/deleted_data2.png)  


## Detail View

- The details of data in the deleted data list can be shown.  
- Click the row of the data you want to show, or the show icon in the action column.

![Data screen](img/data/deleted_data3.png)  

- On the data details screen, you can check the user who deleted it and the date and time of deletion.

![Data screen](img/data/deleted_data4.png)  

## Restore

- Deleted data can be put back on the data list screen (restored).
- There are three ways to restore.
    - Use the [Restore] button on the data details screen.
    ![Data screen](img/data/deleted_data5.png)  
    - On the deleted data list screen, use the [Restore] icon in the action column.
    ![Data screen](img/data/deleted_data6.png)  
    - On the deleted data list screen, check the data you want to restore, and choose "Restore" from the ▼ mark at the top left of the deleted data screen.
    ![Data screen](img/data/deleted_data7.png)  

Note: only users who have edit permission for the data can restore it.


## Completely deleted

- Deleted data can be deleted permanently. Permanently deleted data also disappears from the deleted data list.
- There are three ways to delete permanently.
    - Use the [Permanently Delete] button on the data details screen.
    ![Data screen](img/data/deleted_data8.png)  
    - On the deleted data list screen, use the [Permanently Delete] icon in the action column.
    ![Data screen](img/data/deleted_data9.png)  
    - On the deleted data list screen, check the data you want to delete permanently, and choose "Permanently Delete" from the ▼ mark at the top left of the deleted data screen.
    ![Data screen](img/data/deleted_data10.png)  

Note: only users who have edit permission for the data can delete it permanently.


## Move to the data list screen

- On the deleted data list screen, click [Deleted Data ▼] and choose "Cancel" to move to the data list screen of that table.

![Data screen](img/data/deleted_data11.png)  


#### Authority settings
- To show deleted data, the user needs the "Show Trashed Data" or the "Custom Table" (table management) permission of that table.
- To restore deleted data or delete it permanently, the user needs edit permission for that data.

Note: for the permission settings, see [Role group](/role_group).

## Common problems
| Problem | Where to look |
| --- | --- |
| The ▼ menu has no "Deleted Data" | Check that you have the "Show Trashed Data" or the "Custom Table" (table management) permission of that table. When `EXMENT_DELETE_FORCE_CUSTOM_VALUE` is true, there is no deleted data |
| There is no [Restore] or [Permanently Delete] | You need the edit permission of the data |
| You want back data that was deleted for good | It cannot be done on the screen. It has to come from a [backup](/backup) |

## Next
[Data maintenance](/data_maintenance)
