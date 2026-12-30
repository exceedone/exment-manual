# Attachment encryption for notifications
An email notification can have attached files.  
With the setting on this page, the system encrypts the attached files by itself before it sends them (they become an encrypted zip file).

There are two settings.

1. Add one line to `.env` (the same for Windows and Linux)
2. Install software that makes zip files on the server (different for Windows and Linux)

## Windows, Linux common

- Add the following content to `.env`.

~~~
EXMENT_ARCHIVE_MAIL_ATTACHMENT=1
~~~

## Windows
- Install 7-zip to create an encrypted zip file.  
[7-Zip](https://www.7-zip.org/)
- If you installed 7-Zip in a place other than "C:\Program Files\7-Zip", set the folder that has 7z.exe in `EXMENT_7ZIP_DIR` in `.env`.

## Linux
- Install zip using the package command of the OS, such as yum.

~~~
# For CentOS
yum install zip
~~~

## Apply the change
- After changing `.env`, run `php artisan config:cache` ([Apply the change](/config#apply-the-change)).

This completes the settings.
