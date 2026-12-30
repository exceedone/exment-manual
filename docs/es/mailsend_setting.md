# Configuración del envío de correo
Esta página explica la configuración para enviar correos desde Exment y los pasos para enviar un correo de prueba después de configurarlo.  
Esta página es para los administradores del sistema. Esta configuración hace falta para enviar notificaciones, códigos de la autenticación de dos factores, correos para restablecer la contraseña y otros correos.

Los pasos son estos 2.

1. Configurar la forma de enviar los correos (normalmente, se introduce la configuración de SMTP en la pantalla de configuración del sistema)
2. Enviar un correo de prueba y comprobar que llega

> ※Las funciones de envío de correo, con casos como «el correo no llega» o «el correo se clasifica como correo no deseado», dependen mucho de cada servidor y de cada entorno, así que quedan fuera de las consultas que atendemos.  

## Resumen
- Exment a veces envía correos desde el sistema.  
Ejemplos:
    - Notificación de actualización de datos
    - Autenticación de dos factores
    - Restablecimiento de la contraseña

- Para enviar correos hace falta configurar SMTP u otro método.

- Hay 2 formas de configurarlo.
    - [Configurar desde la pantalla (por defecto)](/es/mailsend_setting?id=Configuración-desde-la-pantalla):   
    Se introduce la configuración de SMTP en la pantalla de configuración del sistema. Use esta forma para enviar correos con un SMTP normal.
    
    - [Configurar con el archivo config o el archivo env](/es/mailsend_setting?id=Configuración-con-el-archivo-config-o-el-archivo-env):  
    Se usa para enviar correos con un método que no es SMTP, como Amazon SES. Hay que modificar archivos de configuración en el servidor o usar composer. ※Es para usuarios avanzados.

<figure class="dg" data-dg="mail_choose" role="group" aria-label="Cómo elegir el método de envío de correo">
<div class="dg-row">
<div class="dg-node c-green main"><i class="dg-i i-window"></i><div class="dg-t"><b>Servidor de correo normal (SMTP)</b><span class="dg-chips"><span>Lo habitual</span></span><small>Se introduce en la pantalla de configuración del sistema</small><small>Nombre de host, puerto, nombre de usuario, contraseña</small></div></div>
<div class="dg-node c-blue"><i class="dg-i i-key"></i><div class="dg-t"><b>Microsoft 365, Google</b><small>OAuth 2.0, sin contraseña</small><small>Actívelo en la gestión de funciones y configúrelo en la pantalla</small></div></div>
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

- Para ello, abra «Configuración: sistema» → «Configuración del sistema» y cambie a [Configuración detallada] con el botón de arriba a la derecha. En «Configuración del correo del sistema», introduzca los siguientes valores y pulse [Guardar], al final de la pantalla.

| Campo | Qué se introduce | Ejemplo |
| --- | --- | --- |
| Nombre de host | El nombre del servidor SMTP | `smtp.example.com` |
| Puerto | El puerto de SMTP | `587` (STARTTLS), `465` (SSL) |
| Formato de cifrado | El tipo de cifrado, en minúsculas | `tls`, `ssl` |
| Nombre de usuario, Contraseña | La cuenta de autenticación de SMTP | `info@example.com` |
| Dirección del remitente | La dirección que se usa como remitente (From) | `info@example.com` |
| Nombre visible del remitente | El nombre que ven los destinatarios. Si la [plantilla de notificación](/es/mail) tiene un nombre visible, ese tiene prioridad | `Business System` |
| Tipo de cuerpo del correo | «HTML» o texto | HTML |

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

- Ejecute `php artisan config:cache` en la carpeta de Exment. Hasta entonces, el cambio no se aplica. Para más detalles, consulte [Aplicar el cambio](/es/config?id=Aplicar-el-cambio).

## Envío con OAuth 2.0 (Microsoft 365, Google)
※Esta función se puede usar a partir de Exment v7.3.0.

Microsoft 365 está retirando la autenticación básica SMTP (el inicio de sesión con nombre de usuario y contraseña). Con OAuth 2.0 (SMTP XOAUTH2), se envían correos desde Microsoft 365 o Google Workspace (Gmail) sin contraseña.

### Activación
1. Un administrador del sistema activa «Autenticación OAuth del correo (Microsoft 365, Google)» en [Gestión de funciones](/es/feature).
2. En «Configuración del correo del sistema» de la configuración del sistema, introduzca los siguientes valores. La contraseña puede quedar vacía.

| Campo | Microsoft 365 | Google |
|---|---|---|
| Nombre de host | smtp.office365.com | smtp.gmail.com |
| Puerto | 587 | 587 |
| Formato de cifrado | tls | tls |
| Nombre de usuario | La dirección del buzón que envía | La dirección de Gmail / Workspace que envía |
| Dirección del remitente | La misma dirección que el nombre de usuario | La misma dirección que el nombre de usuario |

Si no se introducen el nombre de host y el puerto, se usan los valores de arriba.

3. En el menú de las páginas de configuración del sistema, abra «Autenticación OAuth del correo» y configúrela como se explica a continuación.

### Microsoft 365
El correo se envía con las credenciales de una aplicación (client credentials). El ámbito (scope) es `https://outlook.office365.com/.default` (SMTP.SendAsApp).

1. En el [Microsoft Entra admin center](https://entra.microsoft.com/), abra «App registrations» > «New registration» y registre una aplicación (no hace falta un URI de redirección). Anote «Application (client) ID» y «Directory (tenant) ID».
2. En «Certificates & secrets», cree un secreto de cliente y anote su «Value» (no se vuelve a mostrar; cree uno nuevo antes de que caduque).
3. En «API permissions» > «Add a permission» > «APIs my organization uses» > «Office 365 Exchange Online» > «Application permissions», añada «SMTP.SendAsApp» y después pulse «Grant admin consent».
4. En Exchange Online PowerShell, permita que la aplicación envíe como ese buzón (use el «Object ID» de la aplicación que aparece en «Enterprise applications»).

```powershell
Connect-ExchangeOnline
New-ServicePrincipal -AppId <Application (client) ID> -ObjectId <Object ID de la enterprise application>
Add-MailboxPermission -Identity "<buzón que envía>" -User <Object ID de la enterprise application> -AccessRights FullAccess
# Si la autenticación SMTP está desactivada en el buzón
Set-CASMailbox -Identity "<buzón que envía>" -SmtpClientAuthenticationDisabled $false
```

5. En «Autenticación OAuth del correo» de Exment, elija «Microsoft 365 (credenciales de la aplicación)», introduzca el ID de inquilino, el ID de cliente y el secreto de cliente, y guarde.
6. Envíe un [correo de prueba](/es/mailsend_setting?id=Envío-de-un-correo-de-prueba) para comprobarlo.

Consulte también la página de Microsoft «[Authenticate an IMAP, POP or SMTP connection using OAuth](https://learn.microsoft.com/exchange/client-developer/legacy-protocols/how-to-authenticate-an-imap-pop-smtp-application-by-using-oauth)» (inglés).

### Google
El buzón que envía se «conecta» una vez en la pantalla. Exment guarda cifrado el token de actualización (refresh token) y obtiene un token de acceso al enviar. El ámbito (scope) es `https://mail.google.com/`.

1. En la [Google Cloud console](https://console.cloud.google.com/), cree un proyecto y configure «OAuth consent screen». Con Google Workspace, el tipo de usuario «Internal» es el más sencillo.
Si deja «External» en «Testing», el token de actualización caduca a los 7 días. Cámbielo a «In production».
2. En «Credentials» > «Create credentials» > «OAuth client ID», cree uno del tipo «Web application». En «Authorized redirect URI», copie tal cual el URI que aparece en la página «Autenticación OAuth del correo» de Exment (con la configuración por defecto, `https://(URL de Exment)/mail_oauth_setting/google/callback`; en un [sitio cuya URL tiene «admin»](/es/additional_prefix), `https://(URL de Exment)/admin/mail_oauth_setting/google/callback`). Anote el ID de cliente y el secreto de cliente.
3. En «Autenticación OAuth del correo» de Exment, elija «Google (Workspace / Gmail)», introduzca el ID de cliente y el secreto de cliente, y guarde.
4. Pulse «Conectar con Google», inicie sesión en Google con el buzón que envía (el nombre de usuario de la configuración del sistema) y permita el acceso. Cuando aparece «El buzón está conectado», ha terminado.
5. Envíe un [correo de prueba](/es/mailsend_setting?id=Envío-de-un-correo-de-prueba) para comprobarlo.

### Cuando no hay token
- El token de acceso se conserva y se reutiliza hasta 1 minuto antes de que caduque.
- Si no se puede obtener un token, el envío falla ([Si hay un error de envío](/es/mailsend_setting?id=Si-hay-un-error-de-envío)) y se avisa a los administradores del sistema con la campana de la pantalla (una vez por hora), con el código y la descripción del error que devolvió Microsoft o Google.
- Causas frecuentes: el secreto de cliente ha caducado (Microsoft 365), falta el consentimiento del administrador o el permiso del buzón (Microsoft 365), o el token de actualización se ha revocado o ha caducado (Google: pulse otra vez «Conectar con Google»).

## Configuración del registro SPF
- Cuando los correos enviados acaban como correo no deseado, en muchos casos falta la configuración del «registro SPF» del dominio. Registre el registro SPF en la configuración del dominio.  
Si configura también DKIM y DMARC, los correos llegan con más seguridad.  
[Referencia 1](https://sendgrid.kke.co.jp/blog/?p=3509) (japonés)  
[Referencia 2](https://salt.iajapan.org/wpmu/anti_spam/admin/operation/information/spf_i01/) (japonés)  


## Envío de un correo de prueba
- Con la configuración anterior, puede enviar un correo de prueba.  
Se puede enviar desde la pantalla o con un comando.

<figure class="dg" data-dg="mail_test" role="group" aria-label="Qué comprobar antes del correo de prueba">
<div class="dg-row">
<div class="dg-node c-green h"><i class="dg-i i-check"></i><div class="dg-t"><b>El puerto y el formato de cifrado coinciden</b><span class="dg-chips"><span>Correcto</span></span><small>tls para 587</small><small>ssl para 465</small></div></div>
<div class="dg-node c-red h"><i class="dg-i i-warn"></i><div class="dg-t"><b>El puerto y el formato de cifrado no coinciden</b><span class="dg-chips"><span>Evitar</span></span><small>Ejemplo: ssl con 587. El correo de prueba puede dar un error</small></div></div>
</div>
<div class="dg-row">
<div class="dg-node c-green h"><i class="dg-i i-check"></i><div class="dg-t"><b>Guardar y después enviar el correo de prueba</b><span class="dg-chips"><span>Correcto</span></span><small>Se envía con la configuración guardada</small></div></div>
<div class="dg-node c-red h"><i class="dg-i i-warn"></i><div class="dg-t"><b>Enviar el correo de prueba antes de guardar</b><span class="dg-chips"><span>Evitar</span></span><small>La configuración sin guardar no se usa</small></div></div>
</div>
<div class="dg-row">
<div class="dg-node c-amber h"><i class="dg-i i-mail"></i><div class="dg-t"><b>No hay error, pero el correo no llega</b><small>Revise la carpeta de correo no deseado y el registro SPF del dominio</small></div></div>
</div>
<figcaption>Si el correo de prueba no funciona, compruebe primero estos 3 puntos</figcaption>
</figure>

### Ejecutar desde la pantalla
- El administrador del sistema abre la pantalla de configuración del sistema.

- Introduzca el destinatario en el campo «Destinatario del correo de prueba» y pulse [Enviar correo de prueba].

![Pantalla de configuración del sistema](../img/system_setting/system_setting_mail_testmail-b.png)  

※Antes hay que guardar la «Configuración del correo del sistema», que está más arriba en la página. Guarde una vez y después envíe el correo de prueba.


### Ejecutar con un comando
- En la carpeta raíz del proyecto, ejecute el siguiente comando.

~~~
php artisan exment:notifytest --to=(destinatario del correo)
~~~

### Si hay un error de envío
- El registro del error se escribe en «storage/logs/laravel.log»; compruébelo.

## Problemas frecuentes
| Problema | Qué comprobar |
| --- | --- |
| El correo de prueba da un error | ¿Coinciden el nombre de host, el puerto y el formato de cifrado (587 con `tls`, 465 con `ssl`)? ¿Llega el servidor al puerto de SMTP? |
| No hay error, pero no llega nada | ¿Tiene `MAIL_MAILER` de `.env` un valor distinto de `log`? La carpeta de correo no deseado. El registro SPF |
| Al cambiar la configuración en la pantalla, el envío no cambia | ¿Está `EXMENT_MAIL_SETTING_ENV_FORCE=true` en `.env`? |
| Las notificaciones están configuradas, pero no se envía ningún correo | Las notificaciones por fecha necesitan la [programación de tareas](/es/additional_task_schedule). Si usa una cola, ¿está en marcha el proceso (worker) de la cola? ([Ejecución diferida de las notificaciones](/es/additional_queue)) |

## Páginas siguientes
- [Configuración de notificaciones y envío de correo](/es/notify)
- [Plantilla de notificación](/es/mail)
