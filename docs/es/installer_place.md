# Si usó la instalación fácil: compruebe dónde está Exment
Le pedimos que haga una comprobación si instaló Exment con la instalación fácil (exment-installer.php) del 28/11/2026 al 30/12/2026.  
Según la configuración del servidor, Exment (la carpeta con el programa, la configuración y los archivos adjuntos) puede estar en un lugar visible desde la web. En ese caso, alguien de fuera podría leer la contraseña de la base de datos y los archivos adjuntos a los datos.

En el exment-installer.php actual (1.0.1 o posterior) ya está corregido.

## A quién afecta
Le afecta si se cumplen las dos condiciones:

- Instaló Exment con la instalación fácil en el periodo indicado
- La carpeta publicada (la carpeta de los archivos que se ven en la web) del dominio (o subdominio) de Exment está **dentro** de `www` o `public_html` (por ejemplo `www/site`), o el servidor no permite escribir fuera de la carpeta publicada

Si no está seguro, lo sabrá con «1. Ver dónde está Exment».  
No afecta a los sitios instalados con los pasos de SSH, Docker o Linux.

## 1. Ver dónde está Exment
1. Con FTP o el gestor de archivos del servidor, abra el `index.php` de la carpeta publicada de Exment.
2. Mire la línea `$exmentApp = '…';`, cerca del principio. `…` es la carpeta de Exment.
    - Aunque el comentario en inglés que está justo encima diga «outside» (fuera), guíese por la ruta que aparece en `'…'`.
    - Si no está esa línea, ha abierto otro archivo o Exment se instaló de otra forma, no con la instalación fácil.

**Si en cualquier parte de la ruta aparece un nombre como `www` o `public_html`, Exment está «dentro».** También está «dentro» cuando la carpeta publicada de Exment es `www/site` y Exment está en `www/exment`.

- En algunos servidores la carpeta publicada tiene otro nombre, como `htdocs`, `httpdocs` o `web`.
- También está «dentro» si Exment está en la carpeta que contiene el `index.php` del paso 1.
- Si la ruta empieza por `/var/www/`, no cuente ese primer `www`. Está «dentro» si después aparece un nombre como `html` o `httpdocs`.

| Ruta de Exment | Qué hacer |
|---|---|
| No aparece en ninguna parte el nombre de una carpeta publicada, por ejemplo `/home/(cuenta)/exment` | **Todo está bien. Ha terminado** |
| Aparece el nombre de una carpeta publicada, por ejemplo `/home/(cuenta)/www/exment` | Continúe con 2 |

## 2. Comprobar si se ve desde fuera
Abra esta dirección con los otros dominios que use en el mismo servidor. Compruébelo también con el dominio que recibió al contratar el servicio (por ejemplo, `(ID del servidor).xsrv.jp` en Xserver o `(cuenta).sakura.ne.jp` en SAKURA internet). `exment` es la parte de la ruta vista en 1 que va después de la carpeta publicada.

`https://(otro dominio)/exment/composer.json`

Si Exment está dentro de la carpeta publicada de su propio dominio (ejemplo: `www/site/exment-app`), compruébelo también con ese dominio. Ejemplo: `https://(dominio de Exment)/exment-app/composer.json`

- **Aparece un texto que empieza por `{`, o comienza la descarga de `composer.json`**: se ve desde fuera. Haga 3 y 4.
- **Un error como 403 o 404, o una página de «no encontrado»**: no se ve desde ese dominio. Compruebe también sus otros dominios. Aunque no se vea en ninguno, haga el traslado de 3.

Si no se ve desde ningún dominio, 4 no es obligatorio. Si antes usaba otro dominio, o si le preocupa, cambie las contraseñas y la clave de todos modos.

<span class="red bold">Use solo `composer.json` para esta comprobación.</span> Si abre otros archivos, los valores secretos pueden quedar en el historial del navegador.

## 3. Sacar Exment de la carpeta publicada
Durante este trabajo no se puede usar Exment. Hágalo cuando nadie lo esté usando.

Si es posible, haga antes una [copia de seguridad](/es/backup) y descárguela. Contiene datos importantes: guárdela en un lugar que solo usted pueda ver.

1. Detenga la tarea programada (cron) de Exment en el panel del servidor. Si no la ha configurado, omita este paso.
2. Mueva la carpeta de Exment **fuera** de la carpeta publicada. Ejemplo: `/home/(cuenta)/www/exment` → `/home/(cuenta)/exment_site`. Si ya existe una carpeta con ese nombre, use otro. Use «cambiar nombre» o «mover» del programa de FTP; no la descargue para volver a subirla (pueden faltar los archivos ocultos). Si el servidor tampoco permite sacarla por FTP, [póngase en contacto con nosotros](https://exment.net/es/inquiry/).
3. En la carpeta movida, abra `bootstrap/cache` y borre los archivos que terminan en `.php` (se vuelven a crear solos).
4. En el `index.php` que abrió en 1, cambie `$exmentApp = '…';` a la nueva ubicación y guarde. Ejemplo: `$exmentApp = '/home/(cuenta)/exment_site';`. No borre `'` ni `;`.
5. Cambie también la ubicación escrita en la tarea programada (cron) y vuelva a activarla. Si no la ha configurado, omita este paso.
6. Abra Exment y compruebe que puede iniciar sesión y abrir un archivo adjunto a un dato.
7. Abra de nuevo la dirección de 2 y compruebe que da un error.

<span class="red bold">Si algo no funciona, no devuelva la carpeta a su sitio.</span> Volvería a verse desde la web. [Póngase en contacto con nosotros](https://exment.net/es/inquiry/).

## 4. Cambiar las contraseñas y la clave
Si en 2 se veía desde fuera, cámbielas aunque no sepa si alguien las leyó. Termine antes el paso 3.

| Qué | Cómo |
|---|---|
| Contraseña de la base de datos | Cámbiela en el panel del servidor y ponga enseguida el mismo valor en `DB_PASSWORD` de `.env` |
| Otras contraseñas de la configuración de Exment (correo, etc.) | Cambie cada una en su servicio y ponga el mismo valor en Exment. La del correo se cambia en la página [Configuración del envío de correo](/es/mailsend_setting). Si está escrita en `.env`, cambie `MAIL_PASSWORD` |
| Clave de cifrado (`APP_KEY` de `.env`) | Con Exment 7.3.3 o posterior, por SSH. <span class="red bold">No cambie a mano el valor de la clave.</span> Los valores guardados dejarían de poder leerse |

`.env` es el archivo de configuración de Exment y está en la carpeta que movió en 3. Ábralo por FTP, escriba el nuevo valor después de `DB_PASSWORD=`, etc., y guarde. Si no lo ve, configure el programa de FTP para que muestre los archivos ocultos. Al terminar, borre el `.env` que haya descargado en su propio ordenador.

Las contraseñas de la base de datos y del correo se pueden cambiar sin SSH. Para cambiar la clave de cifrado se necesita SSH. Si no puede usar SSH, deje la clave como está y [póngase en contacto con nosotros](https://exment.net/es/inquiry/).

Los pasos están en [When a secret may have leaked](/secret_leak) (en inglés).

Las copias de seguridad (zip) que quedan en la carpeta de Exment también contienen datos y configuración. Si se veía desde fuera, compruebe también en los registros de acceso si hubo accesos a archivos `.zip`. Si los hubo, o si no quedan registros y no puede saberlo, [póngase en contacto con nosotros](https://exment.net/es/inquiry/).

Si el servidor guarda registros de acceso (qué direcciones se han abierto), busque líneas con una dirección que empiece por `/exment/` (el nombre visto en 1) y el resultado «200» (se pudo leer). Si hay alguna aparte de su propia comprobación de `composer.json`, considere que los archivos se leyeron y siga los pasos anteriores.

Si los pasos le resultan difíciles, [póngase en contacto con nosotros](https://exment.net/es/inquiry/).

## Páginas siguientes
- [When a secret may have leaked](/secret_leak) (en inglés)
- [Instalación fácil (servidor de alquiler)](/es/install_rental_easy)
