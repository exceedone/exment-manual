# Valores secretos que quedaron en el registro de operaciones
En el «Registro de operaciones» de las versiones antiguas de Exment pueden quedar valores secretos que deberían haberse enmascarado. Esta página explica qué puede quedar y qué hay que hacer. Está dirigida a los administradores del sistema.

Pueden verlos los administradores del sistema, que pueden abrir la página «Registro de operaciones», y las personas que pueden abrir la base de datos o un archivo de copia de seguridad. **En un sitio con «Usar la gestión de permisos» desactivado, el menú para administradores se muestra a todos los usuarios que inician sesión. Todos pueden ver también el registro de operaciones.** Después de la actualización, los valores secretos se enmascaran en las entradas nuevas. Quién puede abrir la página no cambia, así que en un sitio sin gestión de permisos las entradas antiguas siguen visibles para todos hasta que las elimine. Recomendamos activar «Usar la gestión de permisos».

## Sitios afectados
| Versión | Qué puede quedar |
|---|---|
| 6.2 y anteriores | Todo lo indicado en «6.2 y anteriores», más abajo |
| 7.0, 7.1, 7.2 | «De 7.0 a 7.2», más abajo |
| De 7.3.0 a 7.3.13 | Sitios con «Conservar los valores enviados en los registros» activado: la URL de Webhook de la configuración de notificaciones (enmascarada desde la 7.3.14) |
| 7.3 | Sitios que activaron «Conservar los valores enviados en los registros» y acortaron la lista de nombres enmascarados (`operation_log.mask_columns`): los valores secretos quitados de la lista |
| Sitios actualizados desde una versión anterior | Las entradas anteriores a la actualización contienen lo que guardó la versión de entonces |

Después de actualizar a v6.2.24, v7.0.10, v7.1.7, v7.2.19 o v7.3.22, las entradas nuevas no contienen los valores anteriores.

### 6.2 y anteriores
- **Quedaron tal cual**
    - Los valores secretos guardados en la configuración del sistema, la configuración de inicio de sesión, los plugins, la configuración de la API y la configuración de notificaciones: la contraseña del correo, la clave privada de SAML, los secretos de OAuth y reCAPTCHA, las contraseñas y claves de la base de datos o de la API de un plugin, el secreto de la configuración de la API y las URL de Webhook
    - En los sitios que usan la API: el secreto del cliente (client_secret) y la clave de API que otros sistemas envían cada vez que obtienen un token
- **Quedaron en parte**: una parte de la contraseña de las personas cuya contraseña contiene comillas dobles ("), al iniciar sesión (también al escribirla mal) o al cambiarla. Las contraseñas sin comillas dobles no quedaron.

### De 7.0 a 7.2
- También con la configuración inicial: la URL de Webhook de la configuración de notificaciones
- Solo en los sitios que acortaron `operation_log.mask_columns` u `operation_log.mask_columns_by_uri` en `config/exment.php`: los valores secretos quitados de la lista (la contraseña del correo, la clave de la API CRUD de un plugin, la clave privada de SAML, los secretos de OAuth y reCAPTCHA, los secretos enviados para obtener un token de la API, etc.)

## Qué hacer, en este orden
### 1. Primero, actualizar
Actualice a la última versión de su línea ([Actualización](/es/update)). **Si cambia un valor secreto antes de actualizar, el nuevo vuelve a quedar en el registro.**

### 2. Renovar los valores secretos
De los valores anteriores, renueve los que utilice.

- Cuando cambie un secreto o una clave de la API, cámbielo al mismo tiempo en los sistemas que lo usan. De lo contrario, dejarán de poder conectarse.
- Vuelva a emitir la URL de Webhook en el servicio que recibe las notificaciones.
- Cuando cambie la clave de SAML, también cambia el registro en el proveedor de identidad (por ejemplo, Entra ID). Hasta que ambos coincidan, es posible que nadie pueda iniciar sesión. Acuerde una hora con el administrador del proveedor de identidad y cambie ambos a la vez.

### 3. Avisar a los usuarios (sitios que han usado la 6.2 o anteriores)
Envíe un aviso como el siguiente. Nadie tiene que decir su contraseña a otra persona.

> Si su contraseña contiene comillas dobles ("), cámbiela. Si usa la misma contraseña en otro servicio, cámbiela también allí.

### 4. Eliminar el registro de operaciones antiguo
**Los sitios que usaron v7.2.18, v7.1.6, v7.0.9, v6.2.23 o anteriores con «Usar la gestión de permisos» desactivado, antes de eliminarlo**, deben mirar si alguien inesperado descargó una copia de seguridad. En la página «Registro de operaciones» ([cómo abrirla](/es/logs?id=cómo-consultarlo)) pueden quedar líneas cuya ruta contiene `backup/download`. Una línea así es un indicio de quién descargó una copia y cuándo. **Pero que no haya ninguna no demuestra que nadie la descargara.** En un sitio sin gestión de permisos, todos los usuarios pueden eliminar el registro de operaciones, y tampoco aparecen las líneas borradas por la eliminación automática. Si le preocupa, haga lo indicado arriba en «2. Renovar los valores secretos». Después de eliminar el registro ya no se puede saber.

<span class="red bold">El registro de operaciones indica quién hizo qué y cuándo. Si su empresa lo necesita, por ejemplo para una auditoría, consulte a la persona responsable antes de eliminarlo.</span> Si quiere conservarlo, expórtelo antes y guarde la copia en un lugar cerrado con llave (la copia contiene los mismos valores).

**Con el comando (6.2.10 o posterior, 7.0.0 o posterior)**

~~~
php artisan exment:log-clear --force
~~~

Elimina **todas** las entradas del registro de operaciones, también las del día. Basta con ejecutarlo una vez, justo después de la actualización.

**En la página (si no puede usar comandos; 6.2.10 o posterior, 7.0.0 o posterior)**

Este método elimina todos los registros de operaciones hasta anteayer inclusive, no solo las entradas que contienen valores secretos. Si su sitio los conserva mucho tiempo, expórtelos antes.

1. En «Eliminar automáticamente los registros de operaciones» de la página «Registro de operaciones», anote la configuración actual. Si está desactivado, los demás campos no se ven: anote que estaba desactivado y active el interruptor. Aparecen los campos; anote «Período de retención de registros (días)» y los demás (no guarde todavía).
2. Active «Eliminar automáticamente los registros de operaciones» y ponga «Período de retención de registros (días)» en 1. Deje vacíos «Día de la semana de ejecución», «Mes de ejecución», «Día de ejecución», «Hora de ejecución» y «Minuto de ejecución», y guarde (si alguno está rellenado, la eliminación solo se ejecuta cuando coincide). Un campo con valor queda vacío y muestra «Todos» al pulsar la «×» de su derecha.
3. Dos días después de la actualización, compruebe que han desaparecido las entradas hasta el día de la actualización.
4. Vuelva a poner la configuración que anotó. Si estaba desactivado, guarde en dos pasos: (1) déjelo activado, vuelva a poner en «Período de retención de registros (días)» el número que anotó y guarde; (2) desactive «Eliminar automáticamente los registros de operaciones» y guarde. Si solo lo desactiva, el número de días se queda en 1 y la próxima vez que se active se eliminarán las entradas antiguas.

La eliminación automática se hace cuando `php artisan schedule:run` de cron se ejecuta en el minuto 0 de una hora. En los sitios cuyo cron no se ejecuta en el minuto 0 (por ejemplo, solo en el minuto 15) no se elimina nada. En ese caso, pulse «Filtrar» en la página «Registro de operaciones», rellene en «Fecha de creación» tanto un día de inicio como el día de la actualización y pulse «Buscar». Marque la casilla de la parte superior de la tabla, pulse «▼» a la derecha de «… elementos seleccionados», elija «Eliminar por lotes» y pulse «Confirmar». Cada vez se eliminan solo las entradas de la página que se muestra. Repita hasta que no quede ninguna.

En un sitio 7.3 que usa «Detección de manipulación de registros», no use «Eliminar por lotes». Las filas eliminadas se detectan como «Eliminadas» y los administradores reciben un aviso cada noche. Use el comando de arriba, o haga que cron se ejecute también en el minuto 0 de cada hora y use «Eliminar automáticamente los registros de operaciones». Si después de eliminar por lotes ya llegan avisos, cesan cuando uno de estos dos métodos elimina las entradas hasta la fecha de las filas eliminadas.

**Solo una parte de las entradas (si puede trabajar directamente en MySQL)**

Elimina solo las entradas de las páginas que pueden contener valores secretos. Escriba la hora de la actualización tal como muestra las horas la página «Registro de operaciones». En los sitios cuyas URL no llevan `admin`, quite `admin/`.

~~~sql
-- 1. Primero, hacer una copia de seguridad (y eliminarla de forma segura al terminar)
-- 2. Contar
SELECT COUNT(*) FROM admin_operation_log
WHERE method <> 'GET' AND created_at < '(hora de la actualización)'
AND (path LIKE 'admin/system%' OR path LIKE 'admin/login_setting%' OR path LIKE 'admin/plugin%' OR path LIKE 'admin/api_setting%' OR path LIKE 'admin/notify%' OR path LIKE 'admin/workflow/%/notify%' OR path LIKE 'admin/formpublic/%' OR path LIKE 'admin/oauth/%' OR path LIKE 'admin/meili_setting%');
-- 3. Eliminar con la misma condición
DELETE FROM admin_operation_log
WHERE method <> 'GET' AND created_at < '(hora de la actualización)'
AND (path LIKE 'admin/system%' OR path LIKE 'admin/login_setting%' OR path LIKE 'admin/plugin%' OR path LIKE 'admin/api_setting%' OR path LIKE 'admin/notify%' OR path LIKE 'admin/workflow/%/notify%' OR path LIKE 'admin/formpublic/%' OR path LIKE 'admin/oauth/%' OR path LIKE 'admin/meili_setting%');
~~~

- En las entradas de la 6.2 y anteriores, una parte de las contraseñas con comillas dobles está también en las líneas de la página de inicio de sesión y de las páginas de usuarios. Para eliminarlas también, ejecútelo sin `AND (path LIKE ...)`: así se eliminan todas las líneas que no sean GET.
- En un sitio 7.3 que usa «Detección de manipulación de registros», eliminar filas con SQL hace que los administradores reciban un aviso cada noche. Use en su lugar el comando de arriba.

**Sitios 7.3 que usan el archivo de «Gestión de registros»**

Las entradas eliminadas pasan a los archivos del archivo histórico (`storage/app/log_archive/operation_log/` o el S3 configurado). Elimine también esos archivos o muévalos a un lugar que solo puedan abrir pocas personas. Hay un archivo por mes, así que al eliminar uno desaparecen también las demás entradas de ese mes.

### 5. Revisar las copias de seguridad
Las copias de seguridad contienen los mismos valores. Elimine las que no necesite. En las demás, compruebe dónde están guardadas y quién puede abrirlas.

Si reúne el registro de operaciones en otro lugar, por la API o mediante exportaciones, elimine también esas copias o muévalas a un lugar que solo puedan abrir pocas personas.

## Preguntas frecuentes
**P. ¿Puedo conservar el registro antiguo una vez renovados los valores secretos?**  
R. Para un valor secreto renovado, el valor del registro antiguo ya no sirve. Decídalo teniendo en cuenta dos cosas: puede haber partes de contraseñas, y algunas personas usan la misma contraseña en otros servicios.

**P. ¿La actualización enmascara también las entradas antiguas?**  
R. No. Las entradas antiguas no cambian. También están en las copias de seguridad, por lo que lo más importante es renovar los valores secretos.
