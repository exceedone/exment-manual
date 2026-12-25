# Gestión de funciones
Decida qué funciones nuevas y qué plugins se usan, quién puede usarlos y si se muestran sus menús.  
Exment se usa en muchos sitios, así que las funciones nuevas están al principio en «no usar». Hasta que el administrador del sistema las pone en «usar», no aparecen en el menú y no se pueden usar aunque se abra la URL. Solo por actualizar Exment no cambian las pantallas ni los menús.

※Esta pantalla se puede usar en Exment v7.2.1 o posterior.

## Pantalla de configuración
Inicie sesión como administrador del sistema y abra «Configuración de administración» → «Gestión de funciones» (la URL es `/feature`).  
Solo el administrador del sistema puede abrir esta pantalla.

![Gestión de funciones](../ja/img/feature/feature1.png)

La pantalla se divide en «Funciones de Exment», arriba, y «Plugins», abajo.

### Grupos y encabezados (v8.0.0 o posterior)
- Las pestañas con muchas funciones muestran encabezados por área (aplicaciones de negocio, paquetes y documentos, datos y archivos, pantallas, seguridad y registros, operación y mantenimiento, notificaciones, API e integraciones). Al hacer clic en un encabezado, su grupo se pliega. El navegador lo recuerda.
- Las funciones apagadas se ven atenuadas.
- El navegador recuerda el filtro «en uso / sin uso».
- Cada fila de las funciones de Exment tiene un enlace al manual.
- Los números de las pestañas siguen la búsqueda.
- En un sitio instalado de nuevo con v8.0.0, esta página está en «Administración: Configuración» → «Gestión de funciones».

## Funciones de Exment
Son las funciones nuevas del propio Exment. Ahora hay las siguientes.

| Nombre | Contenido |
| --- | --- |
| Archivos compartidos | Espacios de trabajo, carpetas, control de versiones, enlaces para compartir, etc. Aunque la ponga en «no usar», los archivos no se borran. (Solo aparece en las versiones que incluyen los archivos compartidos) |
| Studio | La lista de pantallas, la creación de pantallas y la aplicación para teléfono (/app). Pueden usarlo las personas que pueden configurar tablas. |
| Mantenimiento de datos | Ordena de una vez los datos de las tablas (por ahora, la eliminación de archivos adjuntos en bloque). Pueden usarlo las personas que pueden configurar tablas. (v7.3.0 o posterior) [Mantenimiento de datos](/es/data_maintenance) |
| Ventas (CRM / SFA) | Añade las tablas, vistas, el panel, el menú y el grupo de roles de clientes, oportunidades, presupuestos, contratos y actividades. Quién puede usarlos lo decide el grupo de roles que añade. (v7.3.0 o posterior) [Ventas (CRM / SFA)](/es/feature_sales) |

Para cada función se deciden estas 3 cosas.

| Campo | Contenido |
| --- | --- |
| Usar | Si esa función se usa en este sitio. Al principio está en «no usar». |
| Quién puede usarlo | «Todos los usuarios» o «Usuarios de los grupos de roles elegidos». Si no elige ningún grupo de roles, solo pueden usarla los administradores del sistema. Los administradores del sistema siempre pueden usarla. |
| Menú | Si se «muestra» en el menú. Solo se muestra a quienes pueden usarla. Si no hay fila de menú, aparece «No hay fila de menú. Al guardar, se crea.». |

En la columna «Estado» aparece lo siguiente.

| Estado | Significado |
| --- | --- |
| Nuevo | Es una función sobre la que nadie ha decidido todavía (se trata como «no usar»). |
| En uso | Está en «usar» y se puede usar. |
| No disponible en este entorno | Está detenida por la configuración del servidor ([Fijar con la configuración del servidor](/es/feature?id=Fijar-con-la-configuración-del-servidor)). No se puede poner en «usar» desde esta pantalla. |
| No se puede usar porque una función que necesita está desactivada. | Es una función que solo funciona si existe otra función (aparece «Solo mientras se usa «○○».»), y esa otra función está en «no usar». |

※Studio solo lo pueden usar, de las personas elegidas aquí, las que pueden configurar tablas.  
※El uso de la API, los formularios públicos, etc. sigue estando, como hasta ahora, en la [Configuración del sistema](/es/system_setting).

<!-- Captura de pantalla: 1 fila de las funciones de Exment (usar, quién puede usarlo, menú) (img/feature/feature_core.png). Se toma después de fusionar #1861 -->

### Nuevo en v8.0 (apagado al principio)
| Función | Qué hace | Clave |
| ---- | ---- | ---- |
| Plugins en plantillas | Una plantilla lleva los plugins que necesitan sus tablas ([Plantilla](/es/template)) | `template_plugins` |
| Sitio público | Los formularios públicos también se abren en `forms` bajo el prefijo del sitio público (`EXMENT_PUBLIC_ROUTE_PREFIX`), p. ej. `/forms/...`. Las URL `/publicform/...` siguen funcionando | `public_site` |
| Automatizaciones | Con la creación o actualización de datos, un flujo de trabajo, una hora fija o un botón como disparador, actualiza valores, crea datos y envía notificaciones y webhooks automáticamente. Solo los administradores del sistema pueden usarla. [Automatizaciones](/es/automation) | `automations` |
| Columnas físicas (conversión de almacenamiento) | En MySQL y MariaDB, activada desde la v8.0. Vea abajo | `storage_conversion` |

#### Columnas físicas (conversión de almacenamiento)
Las columnas de un solo valor de una tabla pueden guardarse en columnas normales en lugar de JSON, para que la búsqueda, el orden y los totales usen índices. En MySQL y MariaDB, la función está activada desde la v8.0, también en los sitios actualizados a v8.0 que aún no habían elegido el almacenamiento de las tablas nuevas: las tablas creadas después se crean con columnas físicas. Las tablas existentes siguen en JSON hasta que las convierta con los pasos de abajo. En SQL Server, las tablas siguen en JSON.

1. En MySQL y MariaDB no hace falta poner nada en `.env`. Con `EXMENT_STORAGE_CONVERSION_ENABLED=false` en `.env`, la función se detiene: no aparece en la lista, su página no se puede abrir y las tablas nuevas se crean en JSON.
2. Ejecute un worker de cola que tome la cola de almacenamiento, p. ej. `php artisan queue:work --queue=exment-storage,default`. El worker de cola es obligatorio. Con `QUEUE_CONNECTION=sync`, el botón «Preparar las columnas físicas» queda desactivado. Si el mismo worker ejecuta también otros trabajos, añada `exment-storage` a `--queue=` ([Ejecución diferida de las notificaciones](/es/additional_queue)).
3. Compruebe en esta página que «Columnas físicas (conversión de almacenamiento)» está activada (si no, actívela).
4. Abra «Conversión del almacenamiento de tablas» (en «Administración: Configuración») y convierta una tabla paso a paso (preparar, copiar, verificar, cambiar, limpiar). Cada paso puede volver a JSON.

- <span class="red bold">Haga una copia de seguridad antes de convertir.</span>
- Las columnas con varios valores se quedan en JSON. En MariaDB, los filtros sobre columnas de selección todavía no son más rápidos.
- `EXMENT_STORAGE_NEW_TABLE_MODE` (`column` o `json`) en `.env` tiene prioridad sobre la Configuración del sistema. Mientras la función está desactivada, las tablas nuevas se crean en JSON.
- Antes de la copia («Iniciar el relleno retroactivo»), marque todas las casillas de «Confirmación de que los escritores directos están detenidos o excluidos» y rellene «Qué se ha hecho». Si falta algo, el paso no avanza. Lo mismo vale para el cambio y para volver a leer desde JSON.
- Una referencia de tiempo y disco: en un servidor de pruebas (MySQL 8), una tabla de unas 500.000 filas tardó unos 12 minutos en total (la copia, unos 608 segundos). Una tabla en columnas físicas conserva también la copia JSON, por lo que sus datos ocupan unas 1,8 veces el espacio en disco (también después de la conversión; las tablas nuevas creadas desde la v8.0.0 no tienen copia con el ajuste inicial: vea «Solo columnas físicas (sin copia JSON)» más abajo). Son cifras aproximadas medidas en un solo servidor de pruebas; varían según el servidor y los datos.
- Desde la v8.0, en MySQL 8 y MariaDB las tablas nuevas se crean con columnas físicas. Las tablas existentes no cambian. En la [Configuración del sistema](/es/system_setting), «Almacenamiento de las tablas nuevas» permite volver a crear las tablas nuevas en JSON. Si sus propios plugins u otros sistemas leen o escriben directamente con SQL el JSON de los valores, elija JSON.

> **Tablas grandes y el búfer de la base de datos**: cuando una tabla existente se convierte a columnas físicas, conserva los valores JSON (la copia) y guarda además los mismos valores en columnas físicas. Por eso, hasta que se quita la copia, la tabla ocupa entre 1,8 y 2 veces lo que con JSON (ejemplo medido: una tabla de 100.000 filas pasó de 71 MB a 146 MB). Antes de poner una tabla grande en columnas físicas (al convertirla o al crear una tabla grande nueva), compruebe que el búfer de la base de datos (`innodb_buffer_pool_size` en MySQL y MariaDB) tiene espacio. Si los datos de la tabla no caben, los totales y los paneles que leen todas las filas pueden volverse más lentos (ejemplo medido: MariaDB con un búfer de 128 MB, los totales tardaron un 20 % más). Como referencia, los datos y los índices de las tablas que usa a menudo deberían caber juntos en el búfer; para las tablas en columnas físicas, calcule entre 1,8 y 2 veces su tamaño con JSON. Después de la conversión, reconstruir la tabla (`OPTIMIZE TABLE <nombre de la tabla>` en MySQL y MariaDB) elimina el espacio libre que deja la conversión y reduce la tabla entre un 20 y un 30 %. La reconstrucción copia la tabla, así que lleva tiempo (ejemplo medido: unos 20 segundos para 100.000 filas) y aumenta la carga de la base de datos. Hágala en un momento de poco uso.

#### Solo columnas físicas (sin copia JSON)
※Exment v8.0.0 o posterior. Solo MySQL y MariaDB.
Hasta ahora, una tabla en columnas físicas guarda dos veces los valores de sus columnas de un solo valor: en las columnas físicas y en el JSON de los valores (la copia). Con «solo columnas físicas», los valores de las columnas de un solo valor se guardan únicamente en las columnas físicas y no se escribe la copia JSON (un valor cuya forma cambiaría en una columna física, como «1.50» o «007», conserva además su forma original en la columna de respaldo de las columnas físicas). Las columnas con varios valores siguen en JSON como antes.

- Los valores que se ven en las pantallas, en la API, al importar y exportar CSV y Excel y en el historial son los mismos con copia o sin ella.
- Como el mismo valor no se guarda dos veces, la tabla es más pequeña en el tamaño de la copia. Las cifras de arriba («unas 1,8 veces», «entre 1,8 y 2 veces») son de tablas con copia.

**Qué tablas tienen solo columnas físicas**

| Tabla | Almacenamiento |
| ---- | ---- |
| Tablas nuevas creadas con columnas físicas desde la v8.0.0 (pantalla de tablas, copia, plantillas, paquetes, Studio, MCP) | Solo columnas físicas desde el principio. El estado en la página de conversión es «JSON limpiado». |
| Tablas que crea un plugin | Solo columnas físicas únicamente cuando el plugin declara que está preparado (`storage_physical_only_ready`, en «Plugins» más abajo). Los plugins oficiales adaptados a la v8.0.0 (gestión de proyectos, mesa de soporte, RR. HH., CRM, ventas, groupware, SNS, solicitudes y exportación de adjuntos) lo declaran, así que sus tablas nuevas tienen solo columnas físicas. Las tablas de un plugin sin la declaración conservan la copia |
| Tablas del sistema (también las de un sitio nuevo) | Conservan la copia. En la v8.0.0, solo las tablas de usuario y las de los plugins que declaran estar preparados tienen solo columnas físicas |
| Tablas existentes en columnas físicas (con copia, estado «Leyendo columnas físicas») | No cambian. Al quitar la copia con el comando de abajo, quedan con solo columnas físicas |
| Tablas JSON existentes | No cambian. Para que tengan solo columnas físicas, conviértalas a columnas físicas con los pasos de arriba (hasta el cambio) y después quite la copia con el comando de abajo |
| Una tabla JSON existente y vacía, creada de nuevo con columnas físicas en la página de conversión | Conserva la copia |

- **SQL Server:** no se aplica (las tablas siguen en JSON). El comando de abajo tampoco se puede usar.
- Si se elige JSON con `EXMENT_STORAGE_NEW_TABLE_MODE=json` en `.env` o en «Almacenamiento de las tablas nuevas» de la Configuración del sistema, las tablas nuevas se crean en JSON.
- Una tabla nueva creada con columnas físicas está unos segundos en el estado «Inicializando» (en preparación). Si se abre la tabla en ese tiempo, aparece «Esta tabla se está preparando.» y poco después se vuelve a abrir automáticamente. La API y ajax reciben HTTP 503 con la cabecera `Retry-After` (5 segundos).
- Una tabla creada al importar una plantilla también sigue en preparación hasta que termina la importación: las peticiones que leen o escriben sus datos durante la importación reciben HTTP 503 con la cabecera `Retry-After`. Cuando la pantalla de importación responde, la tabla ya acepta datos.

**Ajuste (`.env`)**

`EXMENT_STORAGE_PHYSICAL_ONLY` (valor inicial `true`)

- `true` (también si no se escribe): las tablas nuevas con columnas físicas se crean con solo columnas físicas.
- `false`: las tablas nuevas con columnas físicas conservan la copia, como hasta ahora. Si sus propios plugins u otros sistemas leen o escriben directamente con SQL el JSON de los valores (`value`), ponga `false`.
- En ambos casos, las tablas existentes no cambian. Después de cambiarlo, ejecute `php artisan config:clear`.

**Comando para quitar la copia y para volver a escribirla**

Para quitar la copia de una tabla existente en columnas físicas, o para volver a escribirla, use el comando siguiente. En la v8.0.0, la página de conversión no tiene un botón para ello: se hace con el comando.

Solo lo necesitan las tablas que ya se pasaron antes a columnas físicas (con copia). Las tablas nuevas creadas desde la v8.0.0 no tienen copia desde el principio, así que no lo necesitan.

```
php artisan exment:storage-clean {nombre de la tabla o ID} [--all] [--dry-run] [--rehydrate] [--repair] [--take=typed|json] [--rows=ID,ID,...] [--force]
```

| Opción | Significado |
| ---- | ---- |
| (ninguna) | Quita la copia de la tabla indicada (nombre o ID) |
| `--all` | Todas las tablas cuyo estado permite quitar (o volver a escribir) la copia |
| `--dry-run` | Toma el estado previo (más abajo) y muestra lo que se haría. No cambia nada. Con `--repair`, solo muestra la lista de las celdas que se reescribirían como «valor anterior → valor nuevo» |
| `--rehydrate` | Vuelve a escribir la copia (solo columnas físicas → con copia) |
| `--repair` | Si la verificación encuentra valores que solo difieren en la forma (por ejemplo, el número JSON 123 en una columna de texto), ajusta los valores JSON al valor actual de su columna (el que se ve en pantalla) y verifica otra vez. Las celdas cuyo valor es realmente distinto (el JSON se cambió fuera de Exment) no se corrigen solo con `--repair`, y la tabla no se limpia (`--take`) |
| `--take=typed` | Se usa con `--repair`. También en las celdas con valores realmente distintos, conserva el valor que se ve en pantalla (la columna física) y reescribe el JSON |
| `--take=json` | Se usa con `--repair`. También en las celdas con valores realmente distintos, toma el valor JSON y reescribe la columna física. El valor que se ve en pantalla cambia y queda en el historial de cambios de la fila |
| `--rows=ID,ID,...` | Se usa con `--repair` (y `--dry-run`). Solo las filas con los ID indicados. Así puede usar `--take=typed` o `--take=json` según la fila |
| `--force` | Sigue sin preguntar. En producción (`APP_ENV=production`) es obligatorio, salvo con `--dry-run`. También quita la copia, con un aviso, de una tabla cuyas columnas de texto aún no tienen la intercalación correcta (más abajo) |

Quitar la copia (sin `--rehydrate`):

1. Se tratan las tablas en el estado «Leyendo columnas físicas» (una tabla que quedó en «Limpiando JSON» porque el proceso se detuvo continúa desde ese punto).
2. Primero se toma el estado previo: el número de filas (también las eliminadas), una suma de comprobación de los valores de todas las filas y otra de las primeras 1.000 filas leídas a través del modelo.
3. Se verifica que las columnas físicas y el JSON tienen los mismos valores. Si no es así, el comando se detiene.
4. El estado pasa a «Limpiando JSON» y del JSON de cada fila se quitan solo las claves de las columnas de un solo valor. No cambian las columnas físicas, su columna de respaldo, las columnas con varios valores ni las claves que Exment no conoce. Avanza por lotes; si se detiene, al ejecutarlo otra vez continúa desde ese punto.
5. Al terminar, el estado pasa a «JSON limpiado». Se toma el estado posterior y se compara con el previo; si hay diferencias, se avisa (código de salida 1).

- Si en una fila el valor JSON difiere de la columna física (la fila se escribió fuera de Exment), esa fila no se cambia y el comando se detiene mostrando los ID de las filas y las columnas. La tabla sigue en «Limpiando JSON». Corrija las filas, o elija con `--repair` y `--take` (más abajo) qué valor tomar, y ejecute el comando otra vez; o vuelva a escribir la copia con `--rehydrate`.
- Si la verificación encuentra diferencias, el comando describe cada celda (sin mostrar el valor: la clave JSON, `null` o tipo, si la columna física está vacía, la columna de respaldo) y qué hacer. Los valores escritos con SQL o un script que solo difieren en la forma se corrigen ejecutando el comando con `--repair`.
- Si un valor JSON se cambió fuera de Exment y es realmente distinto de la columna física, `--repair` por sí solo no decide cuál es el correcto: la tabla no se limpia y las celdas se muestran en una lista. Elija qué valor tomar y ejecute el comando otra vez:
  - `--repair --take=typed`: conserva el valor que se ve en pantalla y reescribe el JSON.
  - `--repair --take=json`: toma el valor JSON y reescribe la columna física. Queda en el historial de cambios de la fila.
  - `--rows=ID,ID,...`: solo las filas indicadas. Así puede elegir de forma distinta según la fila. Las filas no indicadas no cambian. Cuando ya no queda ninguna fila distinta, la tabla se limpia.
  - Con `--dry-run` solo se muestra cada celda como «valor anterior → valor nuevo» y no se escribe nada. Compruebe primero con `--dry-run`.
- De cada tabla que no limpia, el comando indica el motivo y qué hacer. Al final muestra un resumen por tabla (estado y motivo).
- El comando se niega cuando el estado no es el adecuado, la base de datos es SQL Server o un plugin activo que usa la tabla no ha declarado que está preparado («Plugins», más abajo).
- También se niega con una tabla cuyas columnas físicas de texto aún no tienen la intercalación correcta (una tabla convertida antes en la que todavía no se ha ejecutado `php artisan exment:storage-text-collation`), porque sin la copia la búsqueda en las columnas de texto lee las columnas físicas. Ejecute primero `php artisan exment:storage-text-collation {nombre de la tabla}`. Con `--force`, quita la copia igualmente y avisa de que los resultados de búsqueda pueden cambiar (ancho completo y medio, hiragana y katakana, dakuten, etc.).
- Mientras se ejecuta, no escriba en `value` de la tabla desde fuera de Exment (plugins, scripts, SQL). Sin `--force`, el comando pregunta por esto y también si se ha hecho una copia de seguridad.
- Las tablas en «Limpiando JSON» y «JSON limpiado» se pueden ver y guardar. Una fila cuyo JSON tiene la clave de una columna de un solo valor (escrita fuera de Exment) no se puede guardar.
- En una tabla en «JSON limpiado» se pueden añadir, cambiar y eliminar columnas. Durante «Limpiando JSON» y «Reescribiendo la copia JSON» no se pueden añadir ni eliminar columnas.

Volver a escribir la copia (`--rehydrate`):

1. Se tratan las tablas en los estados «JSON limpiado», «Limpiando JSON» y «Reescribiendo la copia JSON».
2. El estado pasa a «Reescribiendo la copia JSON» y la copia JSON de cada fila se vuelve a escribir a partir de las columnas físicas. Si se detiene, al ejecutarlo otra vez continúa desde ese punto.
3. Al terminar, el estado vuelve a «Leyendo columnas físicas» (con copia) y se hace la verificación. También se comparan los estados previo y posterior.
4. Para volver a una tabla JSON, vuelva después a JSON en la página de conversión, como hasta ahora.

- Las claves cuyo valor JSON era `null` solo se vuelven a escribir cuando `EXMENT_STORAGE_JSON_NULL_AS_TEXT` («Valores vacíos», más abajo) es `true`. Con `false`, vuelven como valores sin clave (vacíos).

**Plugins**

Si un plugin lee o escribe directamente el JSON de los valores (`value`), en una tabla con solo columnas físicas las columnas de un solo valor parecen vacías o no se puede guardar. Por eso, un plugin declara que está preparado con `"storage_physical_only_ready": true` en su config.json ([Referencia de plugins](/es/plugin_reference)).

- Las tablas nuevas que crea un plugin tienen solo columnas físicas únicamente cuando `storage_column_ready` y `storage_physical_only_ready` son ambos `true`. Si falta uno, conservan la copia.
- Los plugins oficiales adaptados a la v8.0.0 (gestión de proyectos, mesa de soporte, RR. HH., CRM, ventas, groupware, SNS, solicitudes y exportación de adjuntos) declaran ambos. Las tablas nuevas que crean tienen solo columnas físicas.
- La copia de una tabla que usa un plugin activo (una tabla de destino del plugin o una tabla creada por él) no se puede quitar mientras el plugin no lo haya declarado (el comando se niega e indica el nombre del plugin).

**Valores vacíos y búsqueda en las columnas de texto**

Una fila en cuyo JSON se escribió `null` desde fuera de Exment (por ejemplo, directamente con SQL) se trata, en una búsqueda que lee el JSON, como el texto «null»: no entra en el filtro «vacío», entra en el filtro «no es igual» y se ordena en el lugar de la «n». Una búsqueda que lee las columnas físicas trata esa celda, con el ajuste inicial, como una celda sin valor: entra en «vacío», no entra en «no es igual» y se ordena con los valores vacíos. Los valores vaciados en las pantallas de Exment, por la API o al importar CSV y Excel no dejan ninguna clave en el JSON, así que son «vacíos» en ambos casos y no cambian.

Hay los siguientes ajustes y un comando (solo MySQL y MariaDB; después de cambiar `.env`, ejecute `php artisan config:clear`).

- `EXMENT_STORAGE_JSON_NULL_AS_TEXT` (valor inicial `false`): con `false`, una búsqueda que lee las columnas físicas trata también como «vacías» las filas en cuyo JSON se escribió `null` desde fuera. Exment no escribe `null` en el JSON al guardar, así que con datos normales los resultados no cambian. Con `true`, los resultados son los de antes (el texto «null»). Solo los filtros «vacío» y «no vacío» de una columna sin índice de búsqueda pueden diferir también con `true` (una búsqueda que lee el JSON cuenta el `null` del JSON como «vacío»). Solo funciona cuando `EXMENT_STORAGE_TEXT_ON_PCOL` es `true`.
- `EXMENT_STORAGE_TEXT_ON_PCOL` (valor inicial `true`): con `true`, las columnas de texto (texto, selección, correo, archivo, etc.) de las tablas en columnas físicas se buscan, ordenan y agrupan con las columnas físicas. Con `false`, las columnas de texto se leen del JSON, como en las versiones anteriores. Es un ajuste solo para MySQL y MariaDB (SQL Server lee el JSON).
- `php artisan exment:storage-text-collation [nombre de la tabla o ID ...] [--dry-run]`: corrige la intercalación de las columnas físicas de texto de las tablas convertidas antes (un `ALTER TABLE` por tabla). Sin indicar una tabla, corrige todas las que tienen columnas físicas. Si `EXMENT_STORAGE_JSON_NULL_AS_TEXT` es `true`, reescribe también las filas escritas antes cuyo JSON es `null`. Hasta que lo ejecute, una tabla convertida antes lee del JSON sus columnas de texto con índice de búsqueda (los resultados de esa tabla no cambian hasta entonces). Solo actúa cuando usted lo ejecuta. Reconstruye cada tabla, así que tarda en las tablas grandes. `--dry-run` solo muestra lo que se haría.

**Índices de las columnas con índice de búsqueda**

En las tablas sin copia (solo columnas físicas), la columna física de una columna con índice de búsqueda recibe un índice de la base de datos: al crear la tabla, al añadir una columna y al activar el índice de búsqueda. A las tablas convertidas o limpiadas con una versión candidata (rc) anterior de 8.0 puede faltarles este índice. Se añade con el comando siguiente.

```
php artisan exment:storage-reindex --all --dry-run   # solo muestra los índices que se crearían
php artisan exment:storage-reindex --all
```

- Si escribe el nombre o el ID de una tabla en lugar de `--all`, se trata solo esa tabla.
- Añadir índices no cambia ningún valor. Las tablas se pueden usar mientras se crea un índice.
- En las tablas con muchas filas puede tardar. Compruebe primero con `--dry-run`.

**Copia de seguridad y vuelta atrás**

- <span class="red bold">Haga siempre una copia de seguridad de la base de datos antes de quitar la copia.</span> Recomendamos comprobar primero las tablas y sus estados con `--dry-run` y probarlo una vez en un entorno de pruebas antes de hacerlo en producción.
- Para volver a escribir la copia, use `--rehydrate`. El último recurso es restaurar la copia de seguridad hecha antes.
- La copia de seguridad de un sitio con tablas con solo columnas físicas lleva una marca del formato de almacenamiento (`storage_format`) y los nombres de esas tablas. Si la copia de seguridad tiene un formato más nuevo que esta versión no puede leer, la restauración se rechaza (aparece un mensaje). Para volver a una versión anterior de Exment, vuelva a escribir primero la copia con `--rehydrate` y haga después una copia de seguridad nueva.
- Mientras haya una tabla en «Limpiando JSON» o «Reescribiendo la copia JSON», no se puede restaurar.

**Liberar una tabla que se quedó en «Inicializando»**

En una versión candidata (rc) anterior de 8.0, si la creación de una tabla nueva con columnas físicas se detenía a medias, la tabla podía quedarse en el estado «Inicializando». Esa tabla rechaza para siempre toda lectura y escritura de sus datos (HTTP 503, «en preparación»). Con el comando siguiente vuelve a ser una tabla normal con copia JSON (acepta datos otra vez). La página de conversión también muestra este comando en las tablas que llevan mucho tiempo en «Inicializando».

```
php artisan exment:storage-release [nombre de la tabla o ID ...] [--all] [--older-than=10] [--dry-run] [--force]
```

| Opción | Significado |
| ---- | ---- |
| (ni tabla ni `--all`) | Solo muestra la lista de las tablas de usuario en «Inicializando» (las atascadas y las que se están preparando ahora). No cambia nada |
| nombre de la tabla o ID | Libera, de las tablas indicadas, las que están atascadas |
| `--all` | Libera todas las tablas atascadas. Las tablas cambiadas hace poco se omiten |
| `--older-than` | Una tabla se considera atascada cuando el último cambio de su almacenamiento es de hace más de estos minutos. El valor inicial es 10 |
| `--dry-run` | Solo muestra lo que se liberaría. No cambia nada |
| `--force` | En producción (`APP_ENV=production`) es obligatorio, salvo con `--dry-run`. Una tabla indicada por nombre o ID se libera aunque haya cambiado hace poco |

- Solo se liberan las tablas cuyo último cambio de almacenamiento es de hace más de los minutos de `--older-than` (al principio, 10). Una tabla que se está preparando ahora no se toca, salvo que indique su nombre o ID con `--force`.
- Una tabla liberada pasa a ser una tabla normal con copia JSON (una tabla JSON que acepta datos). Sus columnas físicas vacías se eliminan cuando la función de columnas físicas está disponible. La liberación queda en el historial del almacenamiento.
- Las tablas del sistema no se tocan nunca (ni siquiera indicando su nombre con `--force`).
- <span class="red bold">Haga una copia de seguridad de la base de datos antes de ejecutarlo.</span>

## Plugins
Los plugins instalados también aparecen en la misma pantalla.  
No se guarda un ajuste nuevo por duplicado: se muestran tal cual los ajustes que ya existen.

| Campo | Contenido |
| --- | --- |
| Usar | Es lo mismo que activar o desactivar el plugin. Cuando está desactivado, aparece «El plugin está desactivado». Para cambiarlo, vaya desde «Cambiarlo en la configuración del plugin» a la pantalla de [Plugin](/es/plugin). |
| Quién puede usarlo | Es lo mismo que el permiso de «uso» del plugin en los grupos de roles. Para cambiarlo, hágalo en la pantalla de [Grupo de roles](/es/role_group). |
| Menú | Si se muestra en el menú. Solo esto se decide en esta pantalla. |

※En los plugins de un tipo que «puede usar cualquiera» y en los plugins configurados como «todos los usuarios pueden usarlo», se indica ese hecho.  
※Si dentro de un plugin hay funciones registradas por el plugin (por ejemplo, el correo web), aparecen debajo del plugin, una fila por función. Las funciones de dentro de un plugin también están al principio en «no usar». Pueden usarlas, de las personas que pueden usar el plugin, las elegidas aquí.

<!-- Captura de pantalla: la fila de un plugin y la fila de una función de dentro del plugin (img/feature/feature_plugin.png). Se toma después de fusionar #1861 -->

## Plugins oficiales gratuitos (incluidos con Exment)
Exment incluye plugins oficiales gratuitos (gestión de proyectos, mesa de soporte, Groupware). Se instalan desde la sección «Plugins oficiales gratuitos (incluidos con Exment)» de «Gestión de funciones». Para más detalles, consulte [Plugins oficiales](/es/plugin_official).

- Hasta que pulse «Usar (instalar)», no se instalan ni se cargan (tampoco se crean tablas).
- Al pulsarlo, se comprueba, se instala y se activa. La función principal de ese plugin también pasa a «usar». Después aparece también en la sección «Plugins» de arriba, y puede decidir quién puede usarlo y el menú.
- Cuando hay una versión nueva, aparece «Está disponible la versión ○○.». No se instala automáticamente. Se actualiza con «Actualizar a esta versión» (los ajustes, los menús y los permisos se conservan).
- La versión anterior a la actualización se conserva, y puede volver a ella con «Volver a la versión anterior (○○)».
- Actualizar Exment no cambia solo los plugins en uso. Vea [Las actualizaciones y los plugins oficiales incluidos](/es/update?id=las-actualizaciones-y-los-plugins-oficiales-incluidos).
- Los plugins que ya había instalado a mano se siguen usando tal cual (no se reinstalan). Solo se le avisa cuando la versión incluida es más reciente. Si lo sustituye por la versión incluida, no puede volver a la versión instalada a mano.
- Los plugins incluidos se instalan después de comprobar la firma de Exceed One. Los que no tienen una firma correcta no aparecen.
- En los sitios donde el proveedor cambia las versiones (SaaS, etc.), aparece «Las versiones las cambia el proveedor de este sitio.» y no aparecen los botones (`EXMENT_BUNDLED_PLUGINS_UPDATES=false` en `.env`).

#### Aviso de correcciones de seguridad
Cuando la versión nueva de un plugin oficial instalado incluye una corrección de seguridad, se avisa al administrador del sistema.

- En la parte superior del inicio del administrador del sistema aparece «Actualización disponible para un plugin oficial (○○)». En la fila de la gestión de funciones también aparecen la marca «Corrección de seguridad» y «Esta versión incluye una corrección de seguridad. Pulse «Actualizar a esta versión».».
- Se envía una sola vez el mismo asunto y el mismo texto por la notificación de la campana y, en los sitios que pueden enviar correo, por correo.
- A los demás usuarios no les aparece nada. Solo se actualiza cuando el administrador del sistema pulsa «Actualizar a esta versión».
- Al volver a una versión que no incluye la corrección de seguridad, se pide confirmación otra vez.

#### Aviso de funciones nuevas
Cuando, al actualizar Exment, aumentan las funciones nuevas sobre las que todavía no se ha decidido, se avisa una sola vez con el aviso del inicio del administrador del sistema y con la campana («Hay nuevas funciones (○○). Al principio están desactivadas. …»). No se envía correo. En los sitios recién instalados no aparece.

<!-- Captura de pantalla: la sección de los plugins oficiales gratuitos (img/feature/feature_bundled.png). Se toma después de fusionar #1867 -->

## Cuando se pone en «no usar»
- Deja de aparecer en el menú (la fila del menú no se borra, solo se oculta).
- Las páginas y la API de esa función no se pueden usar aunque se abra la URL directamente.
- Los datos (espacios de trabajo, archivos, pantallas, etc.) no se borran. Si la vuelve a poner en «usar», todo vuelve a estar como antes.
- Al guardar después de poner en «no usar» una función que alguien está usando, o de reducir quién puede usarla, se pregunta «Algunos usuarios ya no podrán usar lo siguiente. ¿Guardar?».

## Avisos que aparecen cuando no se puede usar
Al abrir la URL de una función que no se puede usar, aparecen estos avisos.

| Aviso | Cuándo aparece |
| --- | --- |
| Esta función no se usa en este sitio. | Cuando la función está en «no usar» (o cuando está detenida por la configuración del servidor). Al administrador del sistema también le aparece un enlace a «Gestión de funciones». |
| No tiene permiso para usar esta función. Póngase en contacto con su administrador. | Cuando la función está en «usar», pero la persona que ha iniciado sesión no está en «Quién puede usarlo». |

En los dos casos puede volver al inicio con el enlace «Volver al inicio». Cuando se llama desde la API, el mismo aviso se devuelve en JSON (404 cuando no se usa, 403 cuando no hay permiso).

<!-- Captura de pantalla: la pantalla de «Esta función no se usa en este sitio.» (img/feature/feature_not_used.png). Se toma después de fusionar #1861 -->

## En los sitios actualizados
Aunque actualice Exment, lo que usaba hasta ahora se sigue usando igual.

- Las funciones que se usaban antes de actualizar pasan a «usar». Se ven como hasta ahora.
  - Archivos compartidos: los sitios que tienen al menos 1 espacio de trabajo
  - Studio: los sitios donde alguien ha abierto alguna vez la pantalla de Studio o la aplicación para teléfono (se comprueba con el registro de operaciones)
- Las funciones que solo tenían menú y no se usaban pasan a «no usar».
- La activación o desactivación de los plugins y los permisos de los grupos de roles no cambian.
- De las funciones de dentro de un plugin, las que ese plugin ya tenía antes siguen en «usar» en los sitios que ya tenían instalado el plugin.
- En los sitios recién instalados, todo empieza en «no usar».
- Debajo de «Configuración de administración» se añade el menú «Gestión de funciones».

## Fijar con la configuración del servidor
Si escribe `EXMENT_FEATURES_LOCKED` en el `.env` del servidor, puede fijar esa función en «no usar», elija lo que elija el administrador del sistema del sitio.  
Se usa en los servicios que no ofrecen una función (SaaS, etc.). Escriba las claves separadas por comas.

~~~
EXMENT_FEATURES_LOCKED=file_server,studio
~~~

| Clave | Función |
| --- | --- |
| `file_server` | Archivos compartidos |
| `studio` | Studio (incluida la aplicación para teléfono) |
| `sales` | Ventas (CRM / SFA) |

Las funciones fijadas aparecen en esta pantalla como «No disponible en este entorno».

※Después de cambiar `.env`, en los servidores que usan la caché de la configuración ejecute `php artisan config:clear` (o `php artisan config:cache`).

## Orden en que se decide
Si algo se puede usar o no se decide en orden, de arriba abajo. Un ajuste de abajo no puede ampliar lo que permite un ajuste de arriba.

1. **Configuración del servidor**: las funciones escritas en `EXMENT_FEATURES_LOCKED` no se pueden usar.
2. **«Usar» o «no usar» del sitio**: las funciones en «no usar» no las puede usar nadie.
3. **Quién puede usarlo**: todos los usuarios o los usuarios de los grupos de roles elegidos (los administradores del sistema siempre pueden usarlo).
4. **Ajustes de dentro de la función**: en Studio, los permisos de las tablas; en los archivos compartidos, los permisos de los espacios de trabajo; etc.

## Para quienes crean plugins
Un plugin puede registrar sus funciones internas y mostrar 1 fila en esta pantalla. Las funciones registradas están al principio en «no usar».

~~~php
use Exceedone\Exment\Services\Features;

// Se registra en el constructor de la clase del plugin, por ejemplo. La clave empieza por la uri del plugin
Features::register('exment_groupware.mail', [
    'label' => 'Correo web',
    'endpoints' => ['plugins/exment_groupware/mail'],
]);

// Se comprueba dentro de la página del plugin
if (!Features::allowed('exment_groupware.mail')) {
    return Features::deny('exment_groupware.mail');
}
~~~

- En las páginas escritas en `endpoints` aparece el aviso de arriba cuando no se pueden usar.
- Con `existing => true`, en los sitios que ya tenían instalado ese plugin la función sigue en «usar» (para registrar más tarde una función que ya existía).
- Si escribe en `requires` la clave de otra función, no se puede usar cuando esa función está en «no usar».

## Temas relacionados
- [Configuración del sistema](/es/system_setting)
- [Plugin](/es/plugin)
- [Grupos de roles y configuración de permisos](/es/role_group)
- [Menú](/es/menu)
