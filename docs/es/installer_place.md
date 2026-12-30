# Si usó la instalación fácil: compruebe dónde está Exment
Le pedimos que haga una comprobación si instaló Exment con la instalación fácil (exment-installer.php) del 28/11/2026 al 30/12/2026.  
Según la configuración del servidor, Exment puede estar en una carpeta visible desde la web. En ese caso, alguien de fuera podría leer la contraseña de la base de datos y los archivos adjuntos a los datos.

En el exment-installer.php actual (1.0.1 o posterior) ya está corregido.

## A quién afecta
Le afecta si se cumplen las dos condiciones:

- Instaló Exment con la instalación fácil en el periodo indicado
- La carpeta publicada del dominio (o subdominio) de Exment está **dentro** de `www` o `public_html` (por ejemplo `www/site`), o el servidor no permite escribir fuera de la carpeta publicada

Si no está seguro, lo sabrá con «1. Ver dónde está Exment».  
No afecta a los sitios instalados con los pasos de SSH, Docker o Linux.

## 1. Ver dónde está Exment
1. Con FTP o el gestor de archivos del servidor, abra el `index.php` de la carpeta publicada de Exment.
2. Mire la línea `$exmentApp = '…';`, cerca del principio. `…` es la carpeta de Exment.

| Carpeta de Exment | Qué hacer |
|---|---|
| Fuera de la carpeta publicada (`www`, `public_html`, etc.), por ejemplo `/home/(cuenta)/exment` | **Todo está bien. Ha terminado** |
| Dentro de la carpeta publicada, por ejemplo `/home/(cuenta)/www/exment` | Continúe con 2 |

En algunos servidores la carpeta publicada tiene otro nombre, como `htdocs`, `httpdocs` o `web`.

## 2. Comprobar si se ve desde fuera
Abra esta dirección con otro dominio del mismo servidor (por ejemplo, el primer dominio de la cuenta). `exment` es la parte de la carpeta vista en 1 que va después de la carpeta publicada.

`https://(otro dominio)/exment/composer.json`

Si Exment está dentro de la carpeta publicada de su propio dominio (ejemplo: `www/site/exment-app`), compruébelo también con ese dominio. Ejemplo: `https://(dominio de Exment)/exment-app/composer.json`

- **Aparece un texto largo**: se ve desde fuera. Haga 3 y 4.
- **Un error como 403 o 404**: no se ve desde ese dominio. Compruebe también sus otros dominios. Aunque no se vea en ninguno, haga el traslado de 3.

<span class="red bold">Use solo `composer.json` para esta comprobación.</span> Si abre otros archivos, los valores secretos pueden quedar en el historial del navegador.

## 3. Sacar Exment de la carpeta publicada
Durante este trabajo no se puede usar Exment. Hágalo cuando nadie lo esté usando.

1. Detenga la tarea programada (cron) de Exment en el panel del servidor.
2. Mueva la carpeta de Exment **fuera** de la carpeta publicada. Ejemplo: `/home/(cuenta)/www/exment` → `/home/(cuenta)/exment_site`. Si ya existe una carpeta con ese nombre, use otro. Use «cambiar nombre» o «mover» del programa de FTP; no la descargue para volver a subirla (pueden faltar los archivos ocultos). Si el servidor tampoco permite sacarla por FTP, [póngase en contacto con nosotros](https://exment.net/es/inquiry/).
3. En la carpeta movida, abra `bootstrap/cache` y borre los archivos que terminan en `.php` (se vuelven a crear solos).
4. En el `index.php` del paso 1, cambie `$exmentApp = '…';` a la nueva ubicación y guarde.
5. Cambie también la ubicación escrita en la tarea programada (cron) y vuelva a activarla.
6. Abra Exment y compruebe que puede iniciar sesión y abrir un archivo adjunto a un dato.
7. Abra de nuevo la dirección de 2 y compruebe que da un error.

<span class="red bold">Si algo no funciona, no devuelva la carpeta a su sitio.</span> Volvería a verse desde la web. [Póngase en contacto con nosotros](https://exment.net/es/inquiry/).

## 4. Cambiar las contraseñas y la clave
Si en 2 se veía desde fuera, cámbielas aunque no sepa si alguien las leyó. Termine antes el paso 3.

| Qué | Cómo |
|---|---|
| Contraseña de la base de datos | Cámbiela en el panel del servidor y ponga enseguida el mismo valor en Exment |
| Otras contraseñas de la configuración de Exment (correo, etc.) | Cambie cada una en su servicio y ponga el mismo valor en Exment |
| Clave de cifrado | Con Exment 7.3.3 o posterior, por SSH. <span class="red bold">No cambie a mano el valor de la clave.</span> Los valores guardados dejarían de poder leerse |

Los pasos están en [When a secret may have leaked](/secret_leak) (en inglés).

Si el servidor guarda registros de acceso, busque líneas con una dirección que empiece por `/exment/` (el nombre visto en 1) y el resultado «200». Si hay alguna aparte de su propia comprobación de `composer.json`, considere que los archivos se leyeron y siga los pasos anteriores.

Si no puede usar SSH o los pasos le resultan difíciles, [póngase en contacto con nosotros](https://exment.net/es/inquiry/).

## Páginas siguientes
- [When a secret may have leaked](/secret_leak) (en inglés)
- [Instalación fácil (servidor de alquiler)](/es/install_rental_easy)
