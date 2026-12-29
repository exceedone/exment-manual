# File upload upper limit size / memory size change

These are the steps to change the PHP setting values. You can change these five.

| Setting | What changes |
| ---- | ---- |
| Change file upload limit size | The size of the files that can be uploaded from the screen changes |
| Change memory amount | The amount of memory that Exment (PHP) uses changes |
| Change the timeout time | Long processes are less likely to stop halfway |
| Maximum number of items in one POST | Screens with many items can be saved |
| Number of files in one save | All the files of a form with many files are saved |

For how to change them, see "[How to set](/additional_php_ini?id=how-to-set)" below.


<figure class="dg" data-dg="phpini_which" role="group" aria-label="Choose the setting to change from your problem">
<div class="dg-row">
<div class="dg-node c-amber h"><i class="dg-i i-upload"></i><div class="dg-t"><b>You cannot upload a large file</b><span class="dg-chips"><span>upload_max_filesize and post_max_size</span></span><small>The limit for one file, and for the whole POST</small></div></div>
<div class="dg-node c-amber h"><i class="dg-i i-clock"></i><div class="dg-t"><b>An import or a backup stops halfway</b><span class="dg-chips"><span>max_execution_time</span></span><small>The time until a process is cut off</small></div></div>
</div>
<div class="dg-row">
<div class="dg-node c-amber h"><i class="dg-i i-form"></i><div class="dg-t"><b>A screen with many items is not saved correctly</b><span class="dg-chips"><span>max_input_vars</span></span><small>The number of items that can be sent at once</small></div></div>
<div class="dg-node c-amber h"><i class="dg-i i-file"></i><div class="dg-t"><b>Some of many attached files are not saved</b><span class="dg-chips"><span>max_file_uploads</span></span><small>The number of files in one save. The default is 20</small></div></div>
</div>
<div class="dg-row">
<div class="dg-node c-amber h"><i class="dg-i i-server"></i><div class="dg-t"><b>You want PHP to use more memory</b><span class="dg-chips"><span>memory_limit</span></span><small>Too large a value may affect the server</small></div></div>
</div>
<figcaption>Change only the setting that fits your problem. After the change, restart the server</figcaption>
</figure>

#### Change file upload limit size
Exment has a function to upload files from the screen.  
The size of a file that can be uploaded has an upper limit on each server.  
(The first limit depends on the server you installed on)  

#### Change memory amount
Change the amount of memory used by Exment (PHP).  
With more memory, processing gets faster and what can be run at one time changes. But if it is too large, it can affect how the server runs.

#### Change the timeout time
Change the timeout time of PHP (the time until a process is cut off).  
With a longer time, functions that take time, such as import, export and backup, run more reliably.  
Note: For the functions that take time, the Exment code already extends the timeout time. But in some environments this does not work. Make this setting when timeouts happen often.

#### Maximum number of items in one POST
This decides the upper limit of the number of items that can be sent in one POST (from a screen).  
On a screen where you enter data, if the number of items is over the limit, it may not work correctly.  
Note: Mainly on the following screens, the limit can be too low and cause an error.  

- In the workflow use setting, when there are many tables and workflows
- On the custom form setting screen, when there are very many column items to register
- On the custom data entry screen, when there are very many items

#### Number of files in one save
This decides how many files one save can send (`max_file_uploads`).  
PHP's default is 20. When one save sends more than 20 files, PHP does not take the files from the 21st on, and they are not saved.  
If you attach many files at once in a form with many file columns, or with many detail rows (child table) that have files, make this value larger (for example 100).  
Note: the files sent in one save must fit together in `post_max_size` of "Change file upload limit size".




## How to set
Set it by either way 1 or way 2.


<figure class="dg" data-dg="phpini_way" role="group" aria-label="How to choose the way to set">
<div class="dg-row">
<div class="dg-group c-green"><div class="dg-title"><i class="dg-i i-file"></i>Way 1: php.ini</div>
<div class="dg-node c-green main"><i class="dg-i i-server"></i><div class="dg-t"><b>Edit the setting file of PHP</b><small>Use this on a server with PHP-FPM or similar</small></div></div>
</div>
<div class="dg-group c-gray"><div class="dg-title"><i class="dg-i i-file"></i>Way 2: public/.htaccess</div>
<div class="dg-node c-gray"><i class="dg-i i-server"></i><div class="dg-t"><b>Only when Apache runs PHP as a module</b><small>With mod_php</small></div></div>
<div class="dg-node c-red"><i class="dg-i i-warn"></i><div class="dg-t"><b>With PHP-FPM or similar, it may cause a 500 error</b><span class="dg-chips"><span>Avoid</span></span><small>Delete the lines you added to go back</small></div></div>
</div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-blue h main"><i class="dg-i i-update"></i><div class="dg-t"><b>Restart the server</b><small>The last step in both ways</small></div></div>
</div>
<figcaption>Use one of the two ways</figcaption>
</figure>

### Way 1: edit php.ini

1. Open the "php.ini" file in the folder where PHP is installed. * The place of the php.ini file depends on the environment.

2. Change the following values in the php.ini file. * In many cases a number is already set, so rewrite the number.

~~~
; Change file upload limit size
;Maximum size allowed for POST data
post_max_size=20M
;Maximum size allowed for one file upload
upload_max_filesize=20M


; Change memory amount
; To change to 512M
memory_limit=512M


; Change the timeout time
;To change to 240 seconds
max_execution_time=240


; Change the number of files in one save
;To change to 100
max_file_uploads=100


; Change the maximum number of items in one POST
;To change to 10000
max_input_vars=10000
~~~

`memory_limit=-1` and `max_execution_time=0` mean no limit. We do not recommend them, because one process may stop the whole server.

3. Restart the server.


### Way 2: edit the .htaccess file
This way works only when Apache runs PHP as a module (mod_php). On a server that runs PHP with PHP-FPM or similar, it may cause a 500 error, so use Way 1. If a 500 error appears, delete the lines you added.

1. Open the "public/.htaccess" file in the folder where Exment is installed.

2. Add the following values.

~~~
### Change file upload limit size
#Maximum size allowed for POST data
php_value post_max_size 20M
#Maximum size allowed for one file upload
php_value upload_max_filesize 20M


### Change memory amount
# To change to 512M
php_value memory_limit 512M


### Change the timeout time
#To change to 240 seconds
php_value max_execution_time 240


### Change the number of files in one save
#To change to 100
php_value max_file_uploads 100


### Change the maximum number of items in one POST
#To change to 10000
php_value max_input_vars 10000
~~~

3. Restart the server.

## Recommended setting for production

In the php.ini of a production server, set the following value (the php.ini for production that comes with PHP, php.ini-production, already has it).

~~~
zend.exception_ignore_args = On
~~~

The error log (stack traces) then does not contain the values passed to functions, such as passwords.

[←Back to list of additional settings](/quickstart_more)
