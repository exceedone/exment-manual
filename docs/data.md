# Data
This page explains the screens for seeing the data of a table as a list, adding new data, editing, showing and deleting it.  
Tables are made by the system administrator. Users enter values in those tables and save them.
This page is for the people who put data in Exment and use it (general users).

<!-- mv:first_login -->
**Watch the video (54 seconds)**  
How to log in, and where to find the menu, search and notifications.

<video class="mv" muted playsinline controls preload="none" poster="/media/howto/first_login_en.webp" width="1280" height="720" aria-label="Data" style="max-width:100%;height:auto"><source src="/media/howto/first_login_en.mp4?v=b1" type="video/mp4"><track kind="captions" srclang="en" label="English" src="/docs/media/howto/first_login_en.vtt?v=b1"></video>

<small>Voice: Kokoro (synthetic voice). Data and names on the screens are fictional.</small>
<!-- /mv:first_login -->

## How the data screens connect
<figure class="dg" data-dg="data" role="group" aria-label="How the data screens connect">
<div class="dg-row">
<div class="dg-node c-blue main v"><i class="dg-i i-list"></i><div class="dg-t"><b>List of data</b><small>only what you may see</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-col wide3">
<div class="dg-node c-teal"><i class="dg-i i-pencil"></i><div class="dg-t"><b>New, edit, copy</b><small>enter in the form, save</small></div></div>
<div class="dg-node c-green"><i class="dg-i i-eye"></i><div class="dg-t"><b>Show</b><small>details, comments, history</small></div></div>
<div class="dg-row">
<div class="dg-node c-amber h"><i class="dg-i i-file"></i><div class="dg-t"><b>Delete</b><small>from the list or details</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-gray h"><i class="dg-i i-box"></i><div class="dg-t"><b>Deleted data</b><small>restore, delete for good</small></div></div>
</div>
</div>
</div>
<div class="dg-foot box"><i class="dg-i sm i-restore"></i> restored data is back in the list</div>
<figcaption>From the list of data you go to new, edit, show and delete. Deleted data goes to the deleted data and can be restored</figcaption>
</figure>

| What you want to do | Where to look |
|---|---|
| See the data as a list | [List of data](/data?id=list-of-data) |
| Add data | [Add new data](/data?id=add-new-data) |
| Correct data | [Editing data](/data?id=editing-data) |
| See the contents of data | [View data](/data?id=view-data) |
| Delete data | [Deleting data](/data?id=deleting-data) |
| Make data by copying | [Copy data](/data?id=copy-data) |

## List of data
The list of the data saved in that table.  
The list shows the data you created and the data you have been given permission for.

Note: when the "permission to edit and view all data" is registered for a user or an organization, all data is shown, regardless of the condition above.  
![Data screen](img/data/data_grid1.png)  
  
For a detailed explanation of the list screen, see [List of data](/data_grid).  


## Add new data
1. Click the [New] link at the top right of the page.  

Note: this button is not shown when the logged-in user does not have the "Edit" permission of that table.  
For how to assign permissions, see [Role group / Authority setting](/role_group) in the left menu.  
![Data screen](img/data/data_new1.png)

2. The screen for creating new data is shown.  

![Data screen](img/data/data_new2.png)
  
For a detailed explanation of the screen for adding new data, see [Data form](/data_form).  

### Checking the contents before saving (preview)
Click the [Preview] button at the top right of the new data creation screen to check what you are entering in a separate window, without saving it.  
It is shown as a list of item names and values, for each block of the form.

- The [Preview] button is shown only on the new data creation screen. It is not shown on the edit screen.  
- The preview does not save the data. To refresh the display after changing the input, click the [Preview] button again on the original screen.  
- Child table blocks are not shown in the preview.


## Editing data
1. Click the [Edit] icon (a pencil) of the row you want to edit.  

Note: this icon is not shown when the logged-in user does not have the "Edit" permission of that table.  
For how to assign permissions, see [Role group / Authority setting](/role_group) in the left menu.  
![Data screen](img/data/data_edit1.png)

2. The data edit screen is shown.  

![Data screen](img/data/data_edit2.png)
  
For a detailed explanation of the edit screen, see [Data form](/data_form).  

> When you update data and another user has already updated the same data, the following error message is shown.
![Data screen](img/data/data_edit_error.png)

## View data
1. Click the [View] icon (an eye) of the row you want to show.  

![Data screen](img/data/data_show1.png)

2. The data display screen is shown.  

![Data screen](img/data/data_show2.png)
  
For a detailed explanation of the display screen, see [Data details](/data_details).  


## Deleting data
1. Click the [Delete] icon (a trash can) of the row you want to delete.
![Custom column screen](img/data/data_delete1.png)
2. A message asks you to confirm. Check that it may be deleted, and go on.

Deleted data goes to [Deleted data](/deleted_data). You can put it back from there (restore).
Note: when `EXMENT_DELETE_FORCE_CUSTOM_VALUE=true` is in the `.env` of the server, data is deleted for good at once and does not go to Deleted data.


## Copy data
Note: the [Copy] link is not shown at first. To show it, write `EXMENT_GRIDROW_SHOW_COPY_BUTTON=true` in the `.env` of the server and run `php artisan config:cache` ([Apply the change](/config#apply-the-change)). See [Display custom data copy link](/config?id=display-custom-data-copy-link).  
Note: to copy chosen columns to another table, use the [data copy settings](/copy).    

1. Click the [Copy] link of the row you want to copy.  
![Data list screen](img/data/data_copy1.png)

2. The edit screen is shown, filled with the contents of the selected data.  
![Data screen](img/data/data_copy2.png)

3. Correct what you need, and save.  

What is copied and what is not:

- Only the items on the form are copied.  
- Auto numbers, files, images and so on are not copied.  

## Common problems
| Problem | Where to look |
| --- | --- |
| There is no [New] or [Edit] | Do you have the "edit" permission of the table? ([Role groups and permissions](/role_group)) |
| Other people's data is not in the list | Only the data you made and the data shared with you are shown ([Roles and permissions](/permission)) |
| Saving says "The data in question has been updated by another user" | Someone else saved the same data while you had it open. Open the page again and enter your changes again |
| There is no [Copy] link | See "Copy data" above |
| You want deleted data back | Restore it from [Deleted data](/deleted_data) |

## Next
- **New to Exment? Go on to**: [Custom view](/view)
- [List of data](/data_grid)
- [Data registration](/data_form)
