# Installation flow
This is the path from installing Exment on your own server to entering the first record.  
It is for the infrastructure staff and administrators who install Exment for the first time. There are four steps in all.

<div class="has-tall">

![Until you start using Exment](ja/img/quickstart/quickstart_first1.png)

</div>

<div><svg class="flow-tall" viewBox="0 0 360 561" role="img" aria-label="The five steps until you use Exment"><rect width="360" height="561" rx="12" fill="#ffffff"/><rect x="14" y="14" width="332" height="80" rx="10" fill="#eef4ff" stroke="#1d5fd6" stroke-width="1.5"/><circle cx="36" cy="34" r="13" fill="#1d5fd6"/><text x="36" y="39" font-size="15" fill="#ffffff" font-weight="700" text-anchor="middle">1</text><text x="58" y="39" font-size="16" fill="#0f2150" font-weight="700">Install</text><text x="58" y="61" font-size="14" fill="#0f172a">Install it on the server</text><text x="58" y="82" font-size="14" fill="#0f172a">(infrastructure staff)</text><path d="M180 97V109" stroke="#0f2150" stroke-width="2.5" fill="none"/><path d="M173 107h14l-7 9z" fill="#0f2150"/><rect x="14" y="118" width="332" height="80" rx="10" fill="#eef4ff" stroke="#1d5fd6" stroke-width="1.5"/><circle cx="36" cy="138" r="13" fill="#1d5fd6"/><text x="36" y="143" font-size="15" fill="#ffffff" font-weight="700" text-anchor="middle">2</text><text x="58" y="143" font-size="16" fill="#0f2150" font-weight="700">Initial setting</text><text x="58" y="165" font-size="14" fill="#0f172a">Site name and the first</text><text x="58" y="186" font-size="14" fill="#0f172a">administrator (administrator)</text><path d="M180 201V213" stroke="#0f2150" stroke-width="2.5" fill="none"/><path d="M173 211h14l-7 9z" fill="#0f2150"/><rect x="14" y="222" width="332" height="80" rx="10" fill="#eef4ff" stroke="#127f8e" stroke-width="1.5"/><circle cx="36" cy="242" r="13" fill="#127f8e"/><text x="36" y="247" font-size="15" fill="#ffffff" font-weight="700" text-anchor="middle">3</text><text x="58" y="247" font-size="16" fill="#0f2150" font-weight="700">Make tables and columns</text><text x="58" y="269" font-size="14" fill="#0f172a">A table for the data to enter</text><text x="58" y="290" font-size="14" fill="#0f172a">(administrator)</text><path d="M180 305V317" stroke="#0f2150" stroke-width="2.5" fill="none"/><path d="M173 315h14l-7 9z" fill="#0f2150"/><rect x="14" y="326" width="332" height="80" rx="10" fill="#eef4ff" stroke="#1d5fd6" stroke-width="1.5"/><circle cx="36" cy="346" r="13" fill="#1d5fd6"/><text x="36" y="351" font-size="15" fill="#ffffff" font-weight="700" text-anchor="middle">4</text><text x="58" y="351" font-size="16" fill="#0f2150" font-weight="700">Decide users and permissions</text><text x="58" y="373" font-size="14" fill="#0f172a">Who can see it, who can edit it</text><text x="58" y="394" font-size="14" fill="#0f172a">(administrator)</text><path d="M180 409V421" stroke="#0f2150" stroke-width="2.5" fill="none"/><path d="M173 419h14l-7 9z" fill="#0f2150"/><rect x="14" y="430" width="332" height="59" rx="10" fill="#eef4ff" stroke="#127f8e" stroke-width="1.5"/><circle cx="36" cy="450" r="13" fill="#127f8e"/><text x="36" y="455" font-size="15" fill="#ffffff" font-weight="700" text-anchor="middle">5</text><text x="58" y="455" font-size="16" fill="#0f2150" font-weight="700">Enter data and use it</text><text x="58" y="477" font-size="14" fill="#0f172a">Users enter and search data</text><text x="14" y="513" font-size="14" fill="#0f172a">If you try it alone first, 4 can</text><text x="14" y="534" font-size="14" fill="#0f172a">be done later.</text></svg></div>

> **When you want to use it without preparing a server**  
> There is also **Exment SaaS**, which you can use without installing (you do not need to prepare a server or install anything). If you want to try it first, use the [demo](https://exment.net/en/demo-env/). See [Plans and support](https://exment.net/en/plan/) for details.

## Choose how to install
Whichever way you choose, you end on the same installation screen and initial setting.

<figure class="dg" data-dg="quickstart" role="group" aria-label="The ways to install Exment">
<div class="dg-row">
<div class="dg-group c-gray"><div class="dg-title"><i class="dg-i i-server"></i>Ways to install</div><div class="dg-row">
<div class="dg-node c-blue h"><i class="dg-i i-zip"></i><div class="dg-t"><b>Easy installation</b><small class="dg-when">None of these, or not sure</small><small>put the zip, follow the screen</small></div></div>
<div class="dg-node c-blue h"><i class="dg-i i-upload"></i><div class="dg-t"><b>Rental server installer</b><small class="dg-when">A rental server, without SSH</small><small>upload one file</small></div></div>
</div>
<div class="dg-row">
<div class="dg-node c-blue h"><i class="dg-i i-terminal"></i><div class="dg-t"><b>Manual installation</b><small class="dg-when">A fixed version, or by commands</small><small>composer and commands</small></div></div>
<div class="dg-node c-blue h"><i class="dg-i i-box"></i><div class="dg-t"><b>Docker</b><small class="dg-when">You want to run it in a container; also to try it on your own PC</small><small>run it in containers</small></div></div>
</div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-blue main"><i class="dg-i i-window"></i><div class="dg-t"><b>Installation screen</b><small>language, database</small><small>requirements, Execute Install</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue"><i class="dg-i i-gear"></i><div class="dg-t"><b>Initial setting</b><small>admin, templates</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-green"><i class="dg-i i-check"></i><div class="dg-t"><b>Use it</b></div></div>
<div class="dg-arrow back c-teal" aria-hidden="true"></div>
<div class="dg-node c-teal ghost"><i class="dg-i i-cloud"></i><div class="dg-t"><b>Exment SaaS (no installation)</b><small class="dg-when">You do not want your own server</small></div></div>
</div>
<div class="dg-foot">On your own server, each way ends with "Install screen" → "Initial setting".</div>
<figcaption>Install with the easy installation, the installer for rental servers, the manual installation or Docker; then the installation screen and the initial setting, and you start using it. Exment SaaS starts without an installation</figcaption>
</figure>

| When | Choose | Steps |
|---|---|---|
| You install on an ordinary web server (if unsure, this one) | Easy installation | [Easy installation](/quickstart_easy) |
| You want to install on a rental server without SSH or composer | The installer for rental servers | [Easy install (rental server)](/install_rental_easy) |
| You want a given version, or to install with commands | Manual installation | [Manual installation](/quickstart_manual) |
| You want containers, or to try it on your computer | Docker | [Docker](/install_docker) |
| You do not want to run a server | Exment SaaS | [Plans and support](https://exment.net/en/plan/) |

## 1. Prepare a server
Exment runs on a web server where PHP works, with a database.

| What you need | Details |
|---|---|
| Web server | Apache, nginx, IIS and so on |
| PHP | 8.2 or higher (8.3 or higher is recommended) |
| Database | One of MySQL 8.0 or higher, MariaDB 10.11 or higher, SQL Server 13.0 or higher |

For the detailed requirements and settings, see [Server settings](/server). There are also steps for each environment.

| Environment | Steps |
|---|---|
| A trial on your own computer | [XAMPP (Windows)](/install_xampp) / [XAMPP (Mac)](/install_xampp_mac) |
| A rental server (Xserver and so on) | [Easy install (rental server)](/install_rental_easy) / [Rental server (SSH)](/install_rental) |
| A Linux server | [Linux](/install_linux) |
| Cloud | [AWS](/install_aws) / [AWS (one server)](/install_aws_single) |
| Docker | [Docker](/install_docker) |
| A Windows server | [IIS](/install_iis) |

## 2. Install Exment
Install it with the steps you chose in "Choose how to install" above.

- The zip of the latest version, and the older versions and their SHA-256, are on the [download page](https://exment.net/en/download/).
- The installation screen has four parts: language and time zone, "Database Settings", "Check System Requirements" and "Initial Data Installation". At the end you press [Execute Install]; the "Installing" screen appears and shows the progress, and when it is done the initial setting screen appears ([Installing screen](/quickstart_easy#installing-screen)).
- In a new installation of v7.2.1 or later, the URL has no "/admin" (for example `http://localhost`). If you want it, set it in "Value in front of the URLs" on the installation screen ([admin in the URL](/additional_prefix)).

## 3. Make the initial settings
When the installation is finished, the initial setting screen ("Exment Install") appears.

![Initial setting screen](img/install/install1.png)

- Decide the site name and the account of the system administrator (user code, user name, email and password).
- Under "To make it faster (optional)", the **Settings Exment can make by itself** (the Exment cache, the config cache, the file permissions and so on) appear with their checks on. To use Exment fast and safely, we recommend leaving them on ([Tuning](/tuning)).
- When you choose the templates you want to use (customer management, the request pack and so on), their tables and menus are installed together.

See [Initial setting](/first_setting) for details.

## 4. Start using it

### First, enter one record
Follow [Example: make a customer table](/table#example-make-a-customer-table): you make one table and enter one record.

For common work (customer management, requests and so on), you can also import a [template](/template).

### Before everyone starts using it

| What to do | Sites that need it | Page |
|---|---|---|
| Set up the task schedule (cron). Notifications, schedules, the automatic backup and so on run with it | All | [Task schedule](/additional_task_schedule) |
| Check the settings for safety and speed | All | [Security check](/security_check), [Tuning](/tuning) |
| Make the email sending settings and send a test email | Sites that send email | [Email sending settings](/mailsend_setting) |
| Register the users and decide the permissions | Sites used by two or more people | [Users](/user), [Overview of permissions](/permission) |
| Choose the features you use and the free official plugins (project management, Support Desk, Groupware) | When needed | [Feature Management](/feature) |
| Make tables, forms and views to fit your work | All | [Tables](/table), [Forms](/form), [Views](/view) |

The other settings (where files are saved, the queue and so on) are in [Additional settings](/quickstart_more).

## When it does not go well
| Problem | Where to look |
|---|---|
| The installation screen shows an error | [Errors during the installation](/install_error) / [Troubleshooting](/troubleshooting) |
| "Check System Requirements" shows ✗ and you cannot go on | How to fix each item in [Check system requirements](/server#check-system-requirements) |
| The installation ended with 504 or a similar error | The installation may still be running on the server. Wait a few minutes and open the URL of the site again |
| Notifications or the automatic backup do not run | Is the [task schedule](/additional_task_schedule) (cron) set? |

- We do not accept individual inquiries about the installation or about building a server for free. If you need individual help, please use the [paid support](https://exment.net/en/plan/).

## Next
- You have no server yet: [Server settings](/server)
- You have a server: [Easy installation](/quickstart_easy)
- The installation is done: [Initial setting](/first_setting) → [Example: make a customer table](/table#example-make-a-customer-table)
