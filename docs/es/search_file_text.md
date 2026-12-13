# Búsqueda en el contenido de los adjuntos
Permite buscar también el **texto que hay dentro** de los adjuntos de los datos y de los archivos de las columnas de archivo.  
Por ejemplo, puede encontrar los datos a los que está adjunto un archivo por las palabras escritas en un presupuesto de Excel o en un acta de Word.

Nota: Esta función se puede usar en Exment v8.0.0 o posterior.

Hay dos formas de buscar. Las dos se usan con el mismo ajuste.

|Forma|Cuándo se usa|
|---|---|
|[Buscar con Meilisearch](#buscar-con-meilisearch)|Cuando se usa el [motor de búsqueda de texto completo (Meilisearch)](/es/additional_meilisearch). Es rápida y también muestra el texto alrededor de la coincidencia.|
|[Buscar con la base de datos](#buscar-con-la-base-de-datos)|Cuando no se usa Meilisearch. El texto se guarda en la base de datos de Exment y se busca con la búsqueda habitual.|


## Configuración
1. Inicie sesión como administrador del sistema y abra "Configuración: sistema" → "Configuración de Meilisearch (búsqueda de texto completo)" (la URL es `/meili_setting`). Configúrelo en esta pantalla aunque no use Meilisearch.
2. Ponga "Buscar también en el contenido de los adjuntos" en "YES" y pulse [Guardar].

![Buscar también en el contenido de los adjuntos](../ja/img/meilisearch/meili_file_text1.png)

- Al cambiarlo, si se usa Meilisearch, se vuelven a crear los índices de todas las tablas.
- Si el servidor no tiene la herramienta para leer PDF, aparece un aviso debajo del ajuste ([Archivos que se pueden leer](#archivos-que-se-pueden-leer)).
- Al buscar con la base de datos, si la base de datos no es MySQL, aparece debajo del ajuste el aviso de que "busca con LIKE, así que con mucho texto se vuelve lenta" ([Buscar con la base de datos](#buscar-con-la-base-de-datos)).
- Al buscar con la base de datos, los archivos que ya estaban adjuntos antes de activarlo se leen con [Leer los archivos anteriores] al pie de la pantalla ([Leer los archivos anteriores](#leer-los-archivos-anteriores)).

### Se necesita una cola
El texto de los archivos se lee en una cola, aparte del proceso de las pantallas. Pasa un poco de tiempo desde que se adjunta un archivo hasta que la búsqueda lo encuentra.

- Se necesitan una cola ("QUEUE_CONNECTION" en database u otro) y un worker de la cola. Para más detalles, consulte [Ejecución diferida de las notificaciones](/es/additional_queue).
- En un servidor de alquiler donde no se pueden dejar programas en ejecución permanente, puede funcionar solo con cron (vea "En AWS y servidores de alquiler" en [Motor de búsqueda de texto completo (Meilisearch)](/es/additional_meilisearch)).


## Archivos que se pueden leer
|Archivo|Cómo se lee|
|---|---|
|Texto (txt, csv, tsv, md, log, json, xml, html, yml, ini, sql, rtf, etc.)|Se lee tal cual (también se puede leer Shift_JIS).|
|Word, Excel, PowerPoint (docx, xlsx, pptx, y docm, xlsm, pptm con macros)|Se lee el texto de dentro. En Word también los encabezados, pies de página, notas al pie y comentarios; en PowerPoint, también las notas.|
|OpenDocument (odt, ods, odp)|Se lee el texto de dentro.|
|PDF|Solo se lee si el servidor tiene "poppler-utils" (pdftotext).|
|Imágenes, PDF sin texto (escaneados)|Solo se leen si se instala la herramienta de OCR "tesseract" y se escribe su ubicación en `.env` (tabla de abajo). Tarda.|

Para leer PDF, instale poppler-utils en el servidor (por ejemplo, `sudo apt install poppler-utils` en Ubuntu, `sudo dnf install poppler-utils` en sistemas basados en RHEL). Si no está en `/usr/bin` ni en `/usr/local/bin`, escriba su ubicación en `.env`.

|.env|Contenido|
|---|---|
|EXMENT_FILE_SERVER_PDFTOTEXT_PATH|La ubicación de pdftotext. Si está vacío, se buscan `/usr/bin/pdftotext` y `/usr/local/bin/pdftotext`.|
|EXMENT_FILE_SERVER_OCR_PATH|La ubicación de tesseract. Solo se hace OCR si se escribe.|
|EXMENT_FILE_SERVER_OCR_LANG|El idioma del OCR. El valor inicial es `jpn+eng` (japonés e inglés). tesseract necesita los datos de ese idioma.|
|EXMENT_FILE_SERVER_OCR_MAX_PAGES|El número máximo de páginas de un PDF a las que se hace OCR. El valor inicial es 10.|

### Límites
|Elemento|Límite|
|---|---|
|Archivos de un registro|20 archivos|
|Tamaño de un archivo|10 MB (los archivos más grandes no se leen)|
|Texto de un registro|100.000 caracteres en total|


## Quién lo encuentra
- La búsqueda muestra solo los datos que la persona puede ver, igual que la búsqueda habitual.
- Si una columna de archivo está configurada para no ser vista por la persona (permisos de columna, etc.), la persona no encuentra los datos por el contenido de esos archivos.


## Buscar con Meilisearch
Cuando "Habilitar la búsqueda global con Meilisearch" está en YES, el texto de los archivos se pone en el índice de Meilisearch y se busca allí.

- Al buscar en la barra de búsqueda de arriba, también aparecen los datos que coinciden por el contenido de un archivo. El resultado muestra el texto alrededor de las palabras encontradas (en japonés, unos 40 caracteres antes y 80 después de la coincidencia).
- Los adjuntos que ya había antes también se leen al volver a crear el índice.


## Buscar con la base de datos
Cuando no se usa Meilisearch ("Habilitar la búsqueda global con Meilisearch" está en NO), el texto leído se guarda en la base de datos de Exment (tabla `file_texts`) y se busca con la búsqueda habitual. No se necesita un servidor de Meilisearch.

- La barra de búsqueda de arriba y la búsqueda de la pantalla de la lista de datos también muestran los datos que coinciden por el contenido de un archivo.
- La forma de buscar depende de la base de datos.

|Base de datos|Cómo busca|
|---|---|
|MySQL|Con un índice de texto completo (ngram). Encuentra palabras incluso en textos sin espacios entre las palabras, como el japonés.|
|MariaDB, SQL Server y otras|Con LIKE (una parte del texto es igual). Si los archivos tienen mucho texto, la búsqueda se vuelve lenta. La pantalla de configuración muestra un aviso.|

- Los archivos adjuntados o reemplazados después de activarlo se leen automáticamente. Los archivos que ya estaban adjuntos antes de activarlo se leen con "[Leer los archivos anteriores](#leer-los-archivos-anteriores)", más abajo.
- Al eliminar un archivo o unos datos, también se elimina el texto guardado.

### Leer los archivos anteriores
El contenido de los archivos adjuntados antes de activarlo no se puede buscar tal cual. Léalos con "Leer los archivos anteriores" al pie de la pantalla "Configuración de Meilisearch (búsqueda de texto completo)".

![Leer los archivos anteriores](../ja/img/meilisearch/meili_file_text_backfill1.png)

1. Pulse [Leer los archivos anteriores] y pulse [OK] en la confirmación.
2. Primero se leen 200 archivos (20 archivos si la cola es "sync"). El resto se lee poco a poco cada 5 minutos con el cron de la [programación de tareas](/es/additional_task_schedule).
3. "Archivos con el contenido leído: ○ / ○" muestra el avance. Mientras lee, aparece "(Leyendo. Continúa cada cinco minutos.)".

- Si se detiene a mitad de camino, la próxima vez continúa desde donde se quedó. Los archivos cuyo contenido ya se leyó no se vuelven a leer.
- Aparece en la lista de [Tareas programadas](/es/scheduled_jobs) como "Búsqueda: leer el contenido de los adjuntos anteriores". Solo se ejecuta mientras se está leyendo.
- Si hay muchos archivos, también puede avanzar de una vez con un comando.

```
php artisan exment:file-text-backfill --restart --all
```

|Opción|Contenido|
|---|---|
|(ninguna)|Avanza solo una vez (200 archivos).|
|--limit=número|Cambia el número de archivos que se avanzan en una vez.|
|--all|Sigue hasta el final.|
|--restart|Empieza de nuevo desde el primer archivo (se saltan los archivos cuyo contenido ya se leyó).|
|--stop|Detiene la lectura de cada 5 minutos.|

Nota: El comando pone la lectura de los archivos en la cola. Quien los lee es el worker de la cola (o la ejecución solo con cron).  
Nota: Al buscar con Meilisearch, este botón no aparece. Los archivos anteriores se leen al volver a crear el índice.
- Cuando "EXMENT_SEARCH_DOCUMENT" es true, los adjuntos también se pueden encontrar por su **nombre** (una función anterior). La búsqueda del contenido funciona aparte de esta.
