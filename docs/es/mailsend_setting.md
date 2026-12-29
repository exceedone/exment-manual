# Configuración del envío de correo
Esta página explica la configuración para enviar correos desde Exment y los pasos para enviar un correo de prueba después de configurarlo.  

Los pasos son estos 2.

1. Configurar la forma de enviar los correos (normalmente, se introduce la configuración de SMTP en la pantalla de configuración del sistema)
2. Enviar un correo de prueba y comprobar que llega

> ※Las funciones de envío de correo, con casos como «el correo no llega» o «el correo se clasifica como correo no deseado», dependen mucho de cada servidor y de cada entorno, así que quedan fuera de las consultas que atendemos.  

## Resumen
- Exment a veces envía correos desde el sistema.  
Ejemplos:
    - Notificación de actualización de datos
    - Autenticación de dos factores

- Para enviar correos hace falta configurar SMTP u otro método.

- Hay 2 formas de configurarlo.
    - [Configurar desde la pantalla (por defecto)](/es/mailsend_setting?id=Configuración-desde-la-pantalla):   
    Se introduce la configuración de SMTP en la pantalla de configuración del sistema. Use esta forma para enviar correos con un SMTP normal.
    
    - [Configurar con el archivo config o el archivo env](/es/mailsend_setting?id=Configuración-con-el-archivo-config-o-el-archivo-env):  
    Se usa para enviar correos con un método que no es SMTP, como Amazon SES. Hay que modificar archivos de configuración en el servidor o usar composer. ※Es para usuarios avanzados.

<figure class="dg" data-dg="mail_choose" role="group" aria-label="Cómo elegir el método de envío de correo">
<div class="dg-row">
<div class="dg-node c-green main"><i class="dg-i i-window"></i><div class="dg-t"><b>Servidor de correo normal (SMTP)</b><span class="dg-chips"><span>Lo habitual</span></span><small>Se introduce en la pantalla de configuración del sistema</small></div></div>
<div class="dg-node c-gray"><i class="dg-i i-terminal"></i><div class="dg-t"><b>Amazon SES y otros</b><span class="dg-chips"><span>Para usuarios avanzados</span></span><small>Un método que no es SMTP</small><small>Se configura en .env en el servidor</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-teal h"><i class="dg-i i-mail"></i><div class="dg-t"><b>Enviar un correo de prueba</b><small>Compruebe que llega</small></div></div>
</div>
<figcaption>Elija el que corresponde a su servicio de correo. En todos los casos, compruébelo al final con un correo de prueba</figcaption>
</figure>

### Configuración desde la pantalla
- El administrador del sistema abre la pantalla de configuración del sistema.

- Introduce los siguientes ajustes.
![Pantalla de configuración del sistema](../img/system_setting/system_setting_mail.png)  

- Al introducir el «Nombre de host» y guardar, Exment envía los correos por SMTP con la configuración de la pantalla.  
Aunque «MAIL_MAILER» de «.env» siga con «log», el valor inicial de Laravel (un ajuste que no envía el correo y lo escribe en el log), se envía por SMTP.  
※Si «MAIL_MAILER» de «.env» tiene un valor distinto de «log» (sendmail, ses, etc.), se usa ese método de envío.  
※Si «.env» tiene «EXMENT_MAIL_SETTING_ENV_FORCE=true», no se usa la configuración de la pantalla. Para más detalles, consulte [Configurar con el archivo config o el archivo env](/es/mailsend_setting?id=Configuración-con-el-archivo-config-o-el-archivo-env).

※Ejemplo de configuración de SMTP (Xserver): [aquí](https://www.xserver.ne.jp/manual/man_mail_setting.php) (japonés)  

※Ejemplo de configuración de SMTP (Sakura Internet): [aquí](https://help.sakura.ad.jp/mail/2133/) (japonés)  


### Configuración con el archivo config o el archivo env
Normalmente, Exment envía los correos con los valores registrados en «Configuración del sistema» de la pantalla.  
Si quiere enviar correos con un método que no es SMTP, como Amazon SES, puede usar el método estándar de Laravel (escribir la configuración en el archivo «.env»).  
Para usar este método, haga la siguiente configuración. ※Es para usuarios avanzados.


- Abra el archivo .env e introduzca el siguiente valor de configuración.

~~~
EXMENT_MAIL_SETTING_ENV_FORCE=true
~~~

- Después, configure el driver de envío de correo de Laravel.

- Además, le recomendamos introducir también los siguientes ajustes en .env.

~~~
MAIL_FROM_ADDRESS=(dirección del remitente)
MAIL_FROM_NAME=(nombre que se muestra como remitente)
~~~

## Configuración del registro SPF
- Cuando los correos enviados acaban como correo no deseado, en muchos casos falta la configuración del «registro SPF» del dominio. Registre el registro SPF en la configuración del dominio.  
[Referencia 1](https://sendgrid.kke.co.jp/blog/?p=3509) (japonés)  
[Referencia 2](https://salt.iajapan.org/wpmu/anti_spam/admin/operation/information/spf_i01/) (japonés)  


## Envío de un correo de prueba
- Con la configuración anterior, puede enviar un correo de prueba.  
Se puede enviar desde la pantalla o con un comando.

<figure class="dg" data-dg="mail_test" role="group" aria-label="Qué comprobar antes del correo de prueba">
<div class="dg-row">
<div class="dg-node c-green h"><i class="dg-i i-check"></i><div class="dg-t"><b>Guardar y después enviar el correo de prueba</b><span class="dg-chips"><span>Correcto</span></span><small>Se envía con la configuración guardada</small></div></div>
<div class="dg-node c-red h"><i class="dg-i i-warn"></i><div class="dg-t"><b>Enviar el correo de prueba antes de guardar</b><span class="dg-chips"><span>Evitar</span></span><small>La configuración sin guardar no se usa</small></div></div>
</div>
<div class="dg-row">
<div class="dg-node c-amber h"><i class="dg-i i-mail"></i><div class="dg-t"><b>No hay error, pero el correo no llega</b><small>Revise la carpeta de correo no deseado y el registro SPF del dominio</small></div></div>
</div>
<figcaption>Si el correo de prueba no funciona, compruebe primero estos 2 puntos</figcaption>
</figure>

### Ejecutar desde la pantalla
- El administrador del sistema abre la pantalla de configuración del sistema.

- Introduce el destinatario en el campo «Enviar correo de prueba» y pulsa [Enviar correo de prueba].

![Pantalla de configuración del sistema](../img/system_setting/system_setting_mail_testmail.png)  

※Antes hay que guardar la «Configuración del correo del sistema», que está más arriba en la página. Guarde una vez y después envíe el correo de prueba.


### Ejecutar con un comando
- En la carpeta raíz del proyecto, ejecute el siguiente comando.

~~~
php artisan exment:notifytest --to=(destinatario del correo)
~~~

### Si hay un error de envío
- El registro del error se escribe en «storage/logs/laravel.log»; compruébelo.


