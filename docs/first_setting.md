# Initial setting
When the installation is finished, this screen ("Exment Install") appears. You decide the site name, the first administrator and so on.  
This page is for the administrator who has just finished the installation. The screen appears only once. You can change the information of the site later in [System Setting](/system_setting).

## URL access
If you closed the screen, open the URL of the site again.  
Example: `https://example.com/`

> Note: the URLs are for the default without "/admin" (a site newly installed with v7.2.1 or later). If `ADMIN_ROUTE_PREFIX` in `.env` has a value (a site installed with an older version has "admin"), add it after the URL of the site (e.g. `http(s)://(Exment URL)/admin`). For details, see [Change / delete "admin" included in URL](/additional_prefix).

## Initial setting screen
If the installation has finished correctly, the initial setting screen of Exment ("Exment Install") appears.

![Initial setting screen](img/install/install1.png)

Enter the information needed to set up the system, from the top.

| Part | What to enter |
| --- | --- |
| Site basic information | Site name, short site name, logos, site skin, menu layout, screen design, whether to use the API and permission management, and so on. You can change them later in [System Setting](/system_setting) |
| Administrator Information | "User Code", "User Name", "Email", "Password" and "Password(Confirm)" of the first system administrator. You log in with the user code and the password |
| To make it faster (optional) | They are checked from the start. If in doubt, go on as it is. Uncheck the ones you do not want. With the config cache, run `php artisan config:clear` after editing `.env` later. See [Tuning](/tuning) for details |
| Templates | "Template settings" below |

Note: for a detailed explanation of the items, see [System Setting](/system_setting).

### An example
| Item | Example |
| --- | --- |
| Site name | Sample Inc. Business System |
| Short site name | SMP |
| User Code | admin |
| User Name | Administrator |
| Email | admin@example.com (an address that receives notifications) |
| Password | A long one that you do not use anywhere else |

## Template settings
Exment provides templates in advance.  
When you choose a template, the tables, columns, forms, menus and permissions in that template are installed together.  
You can also upload, from this screen, a template exported from another Exment.  
See [Template](/template) for details.

![Installation screen_template](img/install/install_template.png)

The list shows the templates that are in the system from the start and the templates imported so far.  
**If in doubt, you can go on without choosing any.** Templates can be installed later on the [Template](/template) page.

## Initial setting completed
Enter the necessary items and press the "Save" button. The settings are saved, and you can use Exment.  
Next, enter your first record with [Example: make a customer table](/table#example-make-a-customer-table).

- The settings checked under "To make it faster (optional)" are made at this time.
- If the [security check](/security_check) finds something to fix right away, its page opens. If it finds other things to fix, a notice says so.

## Other additional settings
With the work so far, you can start using Exment. However, some features need additional settings.  
Check the following page.

- [Additional settings](/quickstart_more)

## Common problems
| Problem | Where to look |
| --- | --- |
| The initial setting screen does not appear; an error shows instead | The installation may have stopped halfway. See [Errors during the installation](/install_error) |
| You forgot the administrator's password | Set a new one with the [password reset command](/login_setting?id=password-reset-command) |
| You forgot to install a template | Install it later on the [Template](/template) page |
| Notification emails do not arrive | Make the [email sending settings](/mailsend_setting) and send a test email |

## Next
- **New to Exment? Go on to** (try it first): [Example: make a customer table](/table#example-make-a-customer-table)
- Before everyone starts using it: [Additional settings](/quickstart_more) (above all the [task schedule](/additional_task_schedule))
- To change the site name or the logo: [System Setting](/system_setting)
