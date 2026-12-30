# Columnas cifradas
Los valores de una columna personalizada se pueden guardar cifrados en la base de datos. Las pantallas, la exportación CSV, la API y MCP los muestran ocultos (como `****8765`). Solo quien tiene el permiso ve el valor real, con el botón «Mostrar».  
Úselas para valores que solo deben ver algunas personas, como números de teléfono, de cuenta bancaria o de identificación.

※ Esta función está disponible desde Exment v7.3.0.

## Qué hace y qué no
| | Columna cifrada |
| --- | --- |
| Tipos de columna | Texto de una línea, texto de varias líneas, correo electrónico, URL |
| Valor en las pantallas (lista, detalle) | Oculto (`****8765`). Quien tiene el permiso ve el botón «Mostrar» |
| Exportación CSV / Excel | Oculto |
| API / MCP | Oculto |
| Búsqueda, orden, totales | No disponible (búsqueda parcial, orden, totales, gráficos, cálculos, búsqueda de texto completo) |
| Opciones incompatibles | Índice de búsqueda, único, selección múltiple |
| Edición en la lista | No disponible (se edita en el formulario de datos) |

## Primero: crear una clave
La clave no es `APP_KEY`. Se guarda en `DATA_ENCRYPTION_KEYS` del .env, nunca en la base de datos.

1. Ejecute en el servidor (muestra una clave nueva; no escribe el .env):
```
php artisan exment:data-key generate
```
2. Póngala en `DATA_ENCRYPTION_KEYS` del .env.
```
DATA_ENCRYPTION_KEYS="k1:(la clave mostrada)"
```
3. Ejecute `php artisan config:cache` en la carpeta de Exment. Hasta entonces, el cambio no se aplica. Para más detalles, consulte [Aplicar el cambio](/es/config?id=Aplicar-el-cambio).
4. **Guarde una copia de la clave en un lugar seguro fuera del servidor.** Si se pierde la clave, los valores cifrados no se podrán leer nunca más.

Las claves también se pueden guardar en AWS KMS, AWS Secrets Manager o Vault (`EXMENT_DATA_KEY_PROVIDER`). Vea los comentarios de `config/exment.php`.

## Activar la función
1. Como administrador del sistema, abra [Gestión de funciones](/es/feature).
2. Active «Usar» en «Columnas cifradas» (clave `encrypted_columns`) y pulse [Guardar].

## Cifrar una columna
1. En la configuración de las [columnas personalizadas](/es/column), abra la columna (o cree una nueva).
2. Ponga «Guardar cifrado» en SÍ.
3. Elija «Caracteres visibles al ocultar» (de 0 a 4; al principio, 4). Con 4 se muestran los 4 últimos caracteres, como `****8765`. Con 0, solo `****`. Un valor corto (no más largo que el doble de ese número) se oculta entero.
4. Pulse [Guardar].

## El permiso «Ver valores cifrados»
Para ver el valor real, se necesita el permiso «Ver valores cifrados» (`custom_value_reveal`) de un [grupo de roles](/es/role_group). Está entre los permisos de tabla y los permisos de maestro (se muestra mientras «Columnas cifradas» está activada en Gestión de funciones).

- Quien tiene el permiso ve el botón «Mostrar» (icono de ojo) junto al valor oculto. Al pulsarlo, el valor real se ve un rato (al principio, 30 segundos, `EXMENT_ENCRYPTED_REVEAL_SECONDS`) y luego vuelve a ocultarse.
- También se necesita permiso para leer los datos.
- Cada pulsación queda en el registro de acceso a los datos como «Valor cifrado mostrado» ([Registros](/es/logs)).
- Los administradores del sistema siempre pueden verlo.
- Con la API, `GET (URL de Exment)/api/data/(nombre de tabla)/(id)/reveal/(nombre de columna)` devuelve el valor real (se necesitan el mismo permiso y el ámbito de API `value_read` o `value_write`). También queda registrado.

## Introducir datos e importar CSV
- En el formulario de datos, el cuadro de una columna cifrada está vacío (el valor oculto aparece en gris claro). **Si se guarda con el cuadro vacío, el valor no cambia.** Escriba el valor nuevo completo solo cuando quiera cambiarlo.
- Escribir el valor oculto (como `****8765`) no cambia el valor. Importar un CSV exportado tal cual no borra los valores de las columnas cifradas.
- Un valor oculto que no es el actual (por ejemplo `****1111`) se rechaza como error.

## Búsqueda, orden y listas
La base de datos solo tiene el texto cifrado, por lo que una columna cifrada no se puede usar para:

- Búsqueda (búsqueda parcial, filtros de vistas, búsqueda de texto completo). Los valores de las columnas cifradas no se envían al servidor de búsqueda de texto completo (Meilisearch).
- Orden, totales, gráficos, cálculos

Las listas muestran el valor oculto, y la columna no se puede editar en la lista.  
Un plugin o un script que lee los datos obtiene el valor real.

## Activar o quitar el cifrado más tarde
- Al poner «Guardar cifrado» en SÍ en una columna con valores, los valores se cifran en segundo plano (la cola). NO los vuelve a convertir. Los valores del historial de cambios se convierten igual.
- Durante la conversión, los valores se leen con normalidad.
- Si no se usa la cola (`QUEUE_CONNECTION=sync`), se convierten al guardar la columna. Para una tabla grande es mejor este comando en el servidor:
```
php artisan exment:encrypt-column (nombre de tabla) (nombre de columna)
```
- Cambie el ajuste (SÍ o NO) y ejecute este comando en [modo de mantenimiento](/es/maintenance), mientras nadie guarde datos: lo que se guarde durante la conversión puede volver al valor anterior.
    1. Inicie el modo de mantenimiento. Si no está en el menú, active primero «Modo de mantenimiento» en [Gestión de funciones](/es/feature).
    2. Cambie «Guardar cifrado» de la columna y guarde.
    3. Ejecute el comando de arriba.
    4. Cuando el comando termine, finalice el mantenimiento.
- Quienes pueden entrar durante el mantenimiento (por ejemplo, los administradores del sistema) tampoco deben guardar datos hasta que termine.
- Después de cambiar a SÍ, no guarde datos de la tabla que tiene esa columna en la pantalla de edición hasta que termine la conversión (tampoco los de una tabla secundaria que se introduce desde el dato principal). Aunque solo se cambien otros campos, el valor de la columna cifrada puede quedar vacío (de la 7.3.0 a la 7.3.21; se corregirá en la v7.3.22).
- En un sitio cuya cola usa, por ejemplo, la base de datos y donde no hay ningún worker (`queue:work`) en marcha, la conversión no termina por sí sola. Ejecute siempre el comando de arriba.
- Para saber si la conversión ha terminado, ejecute otra vez el mismo comando: si muestra `Encrypted: 0` (`Decrypted: 0` después de cambiar a NO), ha terminado.
- Un valor que quedó vacío se puede recuperar desde el historial de cambios del dato, volviendo a la versión anterior (las demás columnas también toman los valores de esa versión). No se puede recuperar en una tabla que no guarda el historial.
- Si no puede usar el servidor, lo más seguro es pedir a su administrador que ejecute el comando del paso 3. Si no es posible, desmarque «Detener la cola» en el paso 1 (mientras la cola está detenida, la conversión no avanza). Cuando convierte un worker, la pantalla no muestra cuándo termina: con una tabla de muchos registros, deje tiempo de sobra.
- Desactivar «Columnas cifradas» en Gestión de funciones no cambia las columnas ya cifradas (se leen y se cifran al guardar). Para volver atrás, ponga «Guardar cifrado» de la columna en NO.

## Claves, copia de seguridad y restauración
- Una [copia de seguridad](/es/backup) guarda `APP_KEY` y los ajustes `EXMENT_` del .env, pero no `DATA_ENCRYPTION_KEYS`. Con la copia sola no se pueden leer las columnas cifradas.
- **Al restaurar (también en otro servidor), ponga las mismas `DATA_ENCRYPTION_KEYS` en el .env.** Sin ellas, las columnas cifradas muestran «(no se puede leer: sin clave)».
- Cambiar `APP_KEY` no afecta a las columnas cifradas (otros ajustes cifrados hay que volver a configurarlos).
- Para cambiar la clave:
  1. Cree una clave nueva con `php artisan exment:data-key generate` y póngala **al principio** de `DATA_ENCRYPTION_KEYS` (deje la antigua detrás). Ejemplo: `DATA_ENCRYPTION_KEYS="k2:(clave nueva),k1:(clave antigua)"`
  2. Ejecute `php artisan config:cache`. Si el sitio usa workers de cola, ejecute justo después también `php artisan queue:restart`. A continuación, ejecute `php artisan exment:data-key rotate` para volver a cifrar con la nueva los valores de la antigua. Ejecute también el comando `rotate` en [modo de mantenimiento](/es/maintenance), mientras nadie guarde datos: lo que se guarde mientras se ejecuta puede volver al valor anterior.
  3. Los secretos de la autenticación en dos pasos, los ajustes de inicio de sesión, las notificaciones, los enlaces compartidos, etc. también se cifran con las mismas claves. `data-key status` no los cuenta, así que la clave antigua puede seguir siendo necesaria aunque muestre 0. Haga una [copia de seguridad](/es/backup) y ejecute `php artisan exment:app-key migrate`.
  4. Compruebe que «to move», «not read» y «failed» de `php artisan exment:app-key status` son todos 0 y que `php artisan exment:data-key status` muestra 0 valores para la clave antigua. Aun así, no la quite todavía: ejecute otra vez `php artisan exment:data-key rotate` y compruebe que no aparece ningún aviso que contenga «left as they are». Después quite la clave antigua y ejecute otra vez `php artisan config:cache`. Si el sitio usa workers de cola, ejecute después también `php artisan queue:restart` otra vez. Mientras conserve copias anteriores, guarde una copia de la clave antigua en un lugar seguro fuera del servidor. Si la clave antigua no muestra 0 valores, o si aparece este aviso, conserve la clave antigua: sin ella, algunos valores ya no se podrían leer. Si tiene dudas, [póngase en contacto con nosotros](https://exment.net/es/inquiry/).

## Parámetros de notificaciones y documentos
- `${file:nombre de columna}` solo funciona con los adjuntos de las columnas «Archivo» e «Imagen». Cualquier otra columna (también las cifradas) da un valor vacío ([Parámetros](/es/params)).

## Problemas frecuentes
- No aparece «Guardar cifrado»: compruebe que «Columnas cifradas» está activada en Gestión de funciones y que el tipo de columna es texto de una línea, texto de varias líneas, correo electrónico o URL.
- Al guardar sale «No hay clave de cifrado»: haga «Primero: crear una clave» de arriba.
- Un valor muestra «(no se puede leer ahora: no se llega al servicio de claves)»: las claves están en un servicio como AWS KMS y no se llega a él. Hasta entonces no se pueden guardar valores de columnas cifradas.

## Página siguiente
[Formulario personalizado](/es/form)
