# Automatizaciones
Con un hecho como el guardado de datos como "disparador", Exment actualiza valores, crea datos, envía notificaciones y envía a webhooks automáticamente, en el orden que usted decida.  
Por ejemplo, el mismo trabajo manual de cada vez, como "cuando una oportunidad se gana, crear los datos del contrato y avisar al responsable" o "cada mañana a las 9, marcar los datos vencidos", se puede hacer automático.

Nota: Esta función se puede usar en Exment v8.0.0 o posterior.  
Nota: Solo los administradores del sistema pueden usarla.


## Primero: ponga la función en "Usar"
Con solo actualizar Exment, esta función queda "sin usar".

1. Inicie sesión como administrador del sistema y abra "Configuración: sistema" → "[Gestión de funciones](/es/feature)".
2. En "Automatizaciones" de "Funciones de Exment", active "Usar" y pulse [Guardar].
3. "Automatizaciones" aparece en el menú "Configuración: sistema" (la URL es `/automations`).


## Importante
- **Una automatización se ejecuta como el administrador del sistema que la creó.** Escribe incluso en tablas en las que no puede escribir quien guardó los datos. Si la persona que la creó ya no puede iniciar sesión o deja de ser administrador del sistema, la automatización deja de ejecutarse (el motivo aparece en "Ejecuciones").
- **Una automatización nueva está "Sin usar".** Compruébela con "Ejecución de prueba" y luego póngala "En uso" en la lista. Hasta que esté "En uso", no se ejecuta aunque ocurra el disparador.
- Los valores de las columnas cifradas ([Columnas cifradas](/es/column_encrypted)) no se envían fuera por webhook (se envían vacíos y queda registrado).


## La lista de automatizaciones
Al abrir "Automatizaciones" aparece la lista de automatizaciones.

![La lista de automatizaciones](../ja/img/automation/5-list-on.png)

|Elemento|Contenido|
|---|---|
|Nombre|El nombre de la automatización. Púlselo para abrir la pantalla de edición.|
|Disparador|Cuándo se ejecuta, mostrado como una frase.|
|Última ejecución|La fecha y hora de la última ejecución y su resultado (Éxito, Fallida, No ejecutada, Definición no válida). Una ejecución de prueba muestra "(prueba)".|
|Usar|Púlselo para cambiar. Al ponerla "En uso" aparece una confirmación.|
|Ejecuciones|Abre las ejecuciones de esta automatización.|
|Eliminar|Elimina la automatización y sus ejecuciones.|

En "Destinos de webhook", al pie de la pantalla, registre los destinos a los que se pueden enviar webhooks ([Destinos de webhook](#destinos-de-webhook)).


## Crear una automatización
Pulse [Nueva] en la lista.

![La pantalla para crear una automatización](../ja/img/automation/8-builder-saved.png)

En "Crear eligiendo", arriba a la izquierda de la pantalla, elija el disparador y las acciones de las listas. Con ello se escribe la "Definición (JSON)" de abajo. Al pulsar [Guardar], "En frases", a la derecha, dice qué hace la automatización.

1. Escriba el "Nombre" (hasta 200 caracteres).
2. Elija el "Disparador" ([Disparadores](#disparadores)).
3. Añada acciones con [+ Actualizar valores], [+ Crear un registro], [+ Enviar un webhook] y [+ Enviar una notificación]. Las acciones se ejecutan en orden de arriba abajo (hasta 20).
4. Pulse [Guardar]. Después de guardar sigue "Sin usar".

También puede escribir el JSON directamente. Si el JSON no se puede leer, no se guarda y se indica el lugar del error.

![Un error en el JSON](../ja/img/automation/2-json-error.png)

### Disparadores
Una automatización tiene un disparador.

|Disparador|Cuándo se ejecuta|Qué se configura|
|---|---|---|
|Registro creado o actualizado|Cuando se crean o actualizan datos de una tabla|La tabla y "creado" o "actualizado" (o ambos)|
|Cambió el estado del flujo de trabajo|Cuando un flujo de trabajo pasa a un estado|La tabla y el estado (si no se elige ninguno, se ejecuta pase al estado que pase)|
|A una hora fija|A la hora fijada en formato cron|Cinco campos: minuto, hora, día, mes, día de la semana. Ejemplo: `0 9 * * 1-5` es a las 9:00 los días laborables|
|Botón en la página del registro|Cuando se pulsa un botón mostrado en la pantalla de los datos|La tabla y el nombre del botón (hasta 50 caracteres)|

Nota: "A una hora fija" se comprueba cada 5 minutos. Puede ejecutarse hasta unos 5 minutos después de la hora fijada.  
Nota: "A una hora fija" necesita que funcione la [programación de tareas](/es/additional_task_schedule) (`php artisan schedule:run` cada minuto con cron). Aparece en la lista de [Tareas programadas](/es/scheduled_jobs) como "Automatizaciones: ejecutar las programadas".  
Nota: "Botón en la página del registro" pide confirmación antes de ejecutarse. Sea quien sea quien lo pulse, se ejecuta como el administrador del sistema que la creó.

### Acciones
|Acción|Qué hace|
|---|---|
|Actualizar valores|Cambia los valores de las columnas de los datos del disparador. No se puede usar con el disparador "A una hora fija" (no hay datos del disparador).|
|Crear un registro|Crea un registro en la tabla elegida.|
|Enviar una notificación|Envía un correo, un aviso de Exment (o ambos) con una plantilla de correo de las [plantillas de notificación](/es/template). Elija los destinatarios entre "quien creó el registro", "quien modificó el registro por última vez", usuarios, organizaciones y las columnas de usuario y de organización de los datos (hasta 50). Después de expandir las organizaciones y demás, una acción envía a 200 personas como máximo.|
|Enviar un webhook|Envía como JSON el contenido que se configure a un destino registrado.|

Si en una acción está activado "continúa tras un fallo", la acción siguiente se ejecuta aunque esa acción falle. Si está desactivado (el valor inicial), la automatización se detiene ahí.

### Qué se puede escribir en los valores
En los valores y en el contenido que se envía se puede escribir lo siguiente. Abra "Qué se puede escribir", a la derecha de la pantalla, para ver los nombres de las tablas y de las columnas.

|Se escribe|Significa|
|---|---|
|`${value:nombre de la columna}`|El valor de esa columna de los datos del disparador|
|`${id}`|El ID de los datos del disparador|
|`${prev:id}`|El resultado de la acción anterior (el `id`, `table`, `status`, etc. de los datos creados)|
|`${action.1:id}`|El resultado de la primera acción (se cuenta desde 1)|

Ejemplo: "Comprobado (${id})" se convierte en "Comprobado (15)" para los datos cuyo ID es 15. Lo que no se puede interpretar queda vacío.


## Ejecución de prueba
Con "Ejecución de prueba", a la derecha de la pantalla de edición, puede ver qué haría cada acción **sin cambiar ni enviar nada**. Si el disparador es una tabla, escriba el ID de los datos con los que probar y pulse [Ejecutar prueba].

![El resultado de una ejecución de prueba](../ja/img/automation/4-test-run.png)

"Haría" muestra los valores que se cambiarían y el contenido que se enviaría. El resultado también queda en "Ejecuciones" como "(prueba)".


## Ejecuciones
Ábralas con [Ejecuciones] en la lista o en la pantalla de edición. Se muestran hasta 50, las más nuevas primero. Las ejecuciones se borran a los 90 días. No se guardan los valores; solo se guarda lo que se hizo.

![Ejecuciones](../ja/img/automation/6-runs.png)

Si no se ejecutó, el "Resultado" muestra el motivo.

|Motivo|Significado|
|---|---|
|No se ejecutó: el flujo está desactivado.|Póngala "En uso" en la lista.|
|No se ejecutó: la persona que lo creó no puede iniciar sesión.|Revise la cuenta de la persona que la creó, o pida a otro administrador del sistema que la vuelva a guardar.|
|Detenido: demasiadas automatizaciones encadenadas (hasta 3 niveles).|Los datos creados por una automatización ejecutaron otra automatización, y así sucesivamente, más allá de 3 niveles.|
|Detenido: demasiadas ejecuciones por un disparador (hasta 20).|Se ejecutaron demasiadas automatizaciones a partir de un disparador.|
|Detenido: el mismo flujo volvería a ejecutarse en el mismo registro.|Se impidió que una automatización se ejecutara a sí misma una y otra vez.|


## Destinos de webhook
"Enviar un webhook" solo puede enviar a los destinos registrados al pie de la pantalla de la lista (hasta 20). No se puede escribir una URL directamente en una automatización.

|Elemento|Contenido|
|---|---|
|Nombre|Letras, dígitos y `_`. Una automatización elige el destino por este nombre.|
|URL|Solo se pueden registrar URL `https://` que no sean direcciones internas (como direcciones privadas).|
|Secreto de firma|Si se escribe, el contenido enviado se firma (cabecera `X-Exment-Signature`). Quien lo recibe puede comprobar que viene de Exment. No se muestra después de guardarlo. Si se guarda vacío, se conserva el anterior.|

Si se elimina un destino, las automatizaciones que usan su nombre ya no pueden enviar.


## Límites
|Elemento|Límite|
|---|---|
|Acciones de una automatización|20|
|Valores de una acción|100|
|Longitud de un valor|5.000 caracteres|
|Cadena de automatizaciones|3 niveles|
|Ejecuciones por un disparador|20|
|Destinatarios de una notificación|50 en una acción (200 personas tras la expansión)|
|Destinos de webhook|20|
|Ejecuciones|90 días (la pantalla muestra las 50 más nuevas)|
