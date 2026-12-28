# Mail template
This page explains how to set the templates (notification templates) for the subject, body and so on of the mails and notifications Exment sends.  
The templates you make are selected and used in the [notification settings](/notify) and other places.

> From v3.6.0, the name was changed from "mail template" to "notification template".  
On a site installed with a version lower than v3.6.0, the name on some screens is still "mail template".

## Management method
### Page display
- Select the notification template menu ("Mail template") in the left menu.  
Or open the following URL.  
http(s)://(URL of Exment)/data/mail_template  
The notification template screen is displayed.  
![Notification template screen](img/mail/mail_grid1.png)  

> Note: the URL is for the default setting without "/admin" (a site newly installed with v7.2.1 or later). If `ADMIN_ROUTE_PREFIX` in `.env` has a value (a site installed with an older version has "admin"), add that value after the URL of the site (e.g. `http(s)://(URL of Exment)/admin/data/mail_template`). For details, see [Change / delete "admin" included in URL](/additional_prefix).

### Add new template
1. On the notification template screen, click the [New] button at the top right of the page.

2. The screen for adding a new notification template is displayed.
![Notification template screen](img/mail/mail_new1.png)

3. Enter the necessary items.  
![Notification template screen](img/mail/mail_new2.png)

| Item | What to enter |
| --- | --- |
| Email key name | A name (letters and numbers) that tells the template apart. It must be unique |
| Email display name | The name shown in the list |
| Template type | Usually leave it as "Body" |
| Email subject | The subject. Variables can be used |
| Email body | The body. Variables can be used |
| Email from view name | The sender name the receiver sees. If empty, the "Email sender display name" of the system settings is used |
| Attachments, Custom Attachments | Files added to the mail (see "[Attached files and custom attached files](#attached-files-and-custom-attached-files)" below) |

### Save
After entering the settings, click [Save].

### Edit
To edit a template, click the [Edit] link in its row.  
![Notification template screen](img/mail/mail_edit.png)

### Delete
To delete a template, click the [Delete] link in its row.  
![Notification template screen](img/mail/mail_delete.png)
**<span style="color: red; ">Note: a template that is already set on a notification screen cannot be deleted.</span>**  
Templates that Exment itself uses (such as password reset and workflow notifications) cannot be deleted either.

## Attached files and custom attached files
When a notification is sent by mail, the files set in the notification template can be attached and sent.  
Note: at present, this works only for mail notifications.  
![Notification template screen](ja/img/mail/mail_new3.png)  

#### Attached files
The files registered here are sent as fixed attachments with every mail notification.

#### Custom attached files
When parameters are set here, the following kinds of files registered in each data are sent with the mail notification.

■ Custom columns of the types "File" and "Image"  
Parameter: ${file:custom column name}  

■ The "File" and "Image" columns of the data selected in a custom column "Select (from the list of values in another table)"  
Parameter: ${file:select_table:custom column name of the select.file column name of the referenced table}  
Example: to attach the file of the column "contract_file" of the customer selected in the column "customer" (which refers to the customer table)  
${file:select_table:customer.contract_file}  
Note: when no data is selected, or when the column does not exist, nothing is attached.
  
■ The attached files registered on the data details screen (the place shown in the image below)  
Parameter: ${documents}  
![Notification template screen](ja/img/mail/mail_data_details.png)  



## Variable rules
Variables can be used in the "Email subject", the "Email body" and the "Email from view name".  
With variables, you can put the registered data, the system name and so on in the subject and body.

### Variable list
For the parameter variables, see the following page.  
[Parameter variables](/params)

## Example: a template for a due date reminder
A template that tells about the due date of a "Deals" table (columns "Deal name" `deal_name` and "Due date" `limit_date`).

| Item | Value |
| --- | --- |
| Email key name | `deal_limit` |
| Email display name | Deal due date reminder |
| Email subject | `[${system:site_name}] Due soon: ${value:deal_name}` |
| Email body | as below |

~~~
Dear ${user:user_name},

The due date of this deal is coming near.

Deal: ${value:deal_name}
Due date: ${value:limit_date}

${value_url}
~~~

See [Parameter variables](/params) for the variables you can use (`${user:user_name}`, `${value_url}` and more). Then choose the template in "Notify Mail Template" of the [notification](/notify).

## Common problems
| Problem | Where to look |
| --- | --- |
| A template cannot be deleted | A template used by a notification cannot be deleted. Switch the notification to another template first |
| A variable arrives as `${...}` | Do the variable name and the column name (letters and numbers) match? ([Parameter variables](/params)) |
| No file is attached | Attachments work for email notifications only. Is there a file in the data, and is the column name right? |
| You want another sender name | "Email from view name", or "Email sender display name" in the system settings |

## Next
- [Notifications](/notify)
- [Parameter variables](/params)
