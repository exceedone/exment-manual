# Programación de tareas
Este ajuste sirve para que los procesos de Exment se ejecuten solos a una hora fija (programación de tareas).  
Hace falta una configuración adicional en el servidor. Los pasos son distintos en Linux y en Windows.

La programación de tareas se usa para lo siguiente.

- Hacer cada día, a una hora fija, la copia de seguridad de la base de datos y de los archivos.  
- Enviar un correo a una hora fija, según la configuración de las notificaciones, a las personas relacionadas con los datos que cumplen las condiciones.
- Comprobar cada minuto la información de terremotos y, si hay un terremoto que cumple las condiciones, enviar automáticamente la [comprobación de seguridad](/es/safety_check) (comando «exment:safetywatch»).
- Cuando se usa el motor de búsqueda de texto completo (Meilisearch), reparar automáticamente, una vez al día, las diferencias entre la base de datos y el índice (comando «exment:meili-reconcile»).  
※Solo se ejecuta cuando «MEILISEARCH_REPAIR_ENABLED» es true, a la hora de «MEILISEARCH_REPAIR_AT». Para más detalles, vea la [página del motor de búsqueda de texto completo (Meilisearch)](/es/additional_meilisearch).

<figure class="dg" data-dg="cron_how" role="group" aria-label="Cómo funciona la programación de tareas">
<div class="dg-row">
<div class="dg-node c-blue"><i class="dg-i i-clock"></i><div class="dg-t"><b>Temporizador del servidor</b><small>Linux: cron</small><small>Windows: Programador de tareas</small></div></div>
<div class="dg-arrow"><span>Cada minuto<em>schedule:run</em></span></div>
<div class="dg-node c-violet main"><i class="dg-i i-box"></i><div class="dg-t"><b>Exment</b><small>Comprueba si hay algo que ejecutar ahora</small></div></div>
<div class="dg-arrow"><span>A la hora fijada</span></div>
<div class="dg-col wide">
<div class="dg-node c-green sm"><i class="dg-i i-data"></i><div class="dg-t"><b>Copia de seguridad automática</b><small>Cada día a una hora fija</small></div></div>
<div class="dg-node c-green sm"><i class="dg-i i-bell"></i><div class="dg-t"><b>Correo de notificación</b><small>A las personas relacionadas con los datos que cumplen las condiciones</small></div></div>
<div class="dg-node c-green sm"><i class="dg-i i-warn"></i><div class="dg-t"><b>Comprobación de seguridad</b><small>Cuando hay un terremoto que cumple las condiciones</small></div></div>
</div>
</div>
<div class="dg-row">
<div class="dg-node c-green h"><i class="dg-i i-check"></i><div class="dg-t"><b>Ejecutarlo con el mismo usuario que el servidor web</b><span class="dg-chips"><span>Correcto</span></span><small>Ejemplo: www-data en Ubuntu</small><small>En un servidor de alquiler: su propio usuario</small></div></div>
<div class="dg-node c-red h"><i class="dg-i i-warn"></i><div class="dg-t"><b>Ejecutarlo con otro usuario</b><span class="dg-chips"><span>Evitar</span></span><small>Puede que las pantallas web no puedan escribir en archivos como los registros</small></div></div>
</div>
<figcaption>En el servidor solo se configura «llamar a Exment cada minuto». Exment decide qué se ejecuta y cuándo</figcaption>
</figure>

### Pasos de configuración (Linux)
Ejecútelo con el mismo usuario que el servidor web. Con otro usuario, puede que las pantallas web no puedan escribir en archivos como los registros. Por ejemplo: `www-data` en Ubuntu (`sudo crontab -u www-data -e`); en un servidor de alquiler, su propio usuario.

**(1) Ejecute el comando siguiente.**

~~~
crontab -e
~~~

**(2) Aparece la pantalla de configuración de Cron. Escriba lo siguiente.**

Con esto, el comando artisan schedule se ejecuta cada minuto. Después, Exment ejecuta las tareas a la hora fijada.  
※Lo de abajo es un ejemplo. Según el sistema operativo o el servicio, la forma de escribirlo o la configuración pueden ser distintas.

~~~
# Linux normal
* * * * * cd /(directorio raíz de Exment) && php artisan schedule:run >> /dev/null 2>&1

# Xserver (la misma versión de PHP elegida en el panel de administración, con la ruta completa. Abajo, el caso de PHP 8.3)
* * * * * cd /(directorio raíz de Exment) && nice -n 15 /usr/bin/php8.3 artisan schedule:run >> /dev/null 2>&1

# Sakura Internet
* * * * * cd /(directorio raíz de Exment); php artisan schedule:run >> /dev/null 2>&1
~~~

> **En los servidores de alquiler (Xserver, etc.)**: el `php` de cron puede ser el PHP estándar del servidor, distinto del PHP elegido en el panel de administración. Escriba con la ruta completa el PHP de la misma versión que en el panel de administración ([Servidor de alquiler](/es/install_rental)).

### Pasos de configuración (Windows)
- Ejecute el comando siguiente y copie el lugar (la ruta) donde está el archivo php.exe.  

~~~
where php
// C:\xampp\php\php.exe
~~~

- En el menú de Windows, escriba «task» e inicie el Programador de tareas.  
![Configuración del Programador de tareas de Windows](../img/quickstart/task_windows2.png)

- En el Programador de tareas, haga clic en «Crear tarea».
![Configuración del Programador de tareas de Windows](../img/quickstart/task_windows6.png)

- En la pestaña «General», configure como sigue. (El «Nombre» puede ser el que quiera)
![Configuración del Programador de tareas de Windows](../img/quickstart/task_windows1.png)

- Haga clic en la pestaña «Desencadenadores». Se crean 2 desencadenadores.  
    (1) Haga clic en el botón «Nuevo».  
    Después, escriba lo siguiente.  
    - Iniciar la tarea: Al iniciar el sistema
    - Repetir cada: 1 minuto
    - Durante: Indefinidamente
    - Marque «Habilitado»  
    Al terminar, haga clic en «Aceptar».  
![Configuración del Programador de tareas de Windows](../img/quickstart/task_windows3_1.png)

    (2) Haga clic otra vez en el botón «Nuevo».  
    Después, escriba lo siguiente.  
    - Iniciar la tarea: Al crear o modificar la tarea
    - Repetir cada: 1 minuto
    - Durante: Indefinidamente
    - Marque «Habilitado»  
    Al terminar, haga clic en «Aceptar».  
![Configuración del Programador de tareas de Windows](../img/quickstart/task_windows3_2.png)

- En la pestaña «Acciones», haga clic en el botón «Nuevo».  
Después, escriba lo siguiente.
    - Acción: Iniciar un programa
    - Programa o script: la ruta hasta php que copió antes
    - Agregar argumentos: (directorio raíz de Exment)/artisan schedule:run
![Configuración del Programador de tareas de Windows](../img/quickstart/task_windows4.png)

- En la pestaña «Configuración», marque «Ejecutar la tarea lo antes posible si no hubo un inicio programado».
![Configuración del Programador de tareas de Windows](../img/quickstart/task_windows5.png)

- En un portátil, en la pestaña «Condiciones», desmarque «Iniciar la tarea solo si el equipo está conectado a la corriente alterna». 
![Configuración del Programador de tareas de Windows](../img/quickstart/task_windows9.png)

- Cuando termine la configuración hasta aquí, haga clic en Aceptar.  
Aparece una pantalla para escribir las credenciales del usuario. Escriba la contraseña.  
![Configuración del Programador de tareas de Windows](../img/quickstart/task_windows7.png)

- Por último, en la «Biblioteca del Programador de tareas», seleccione la tarea creada y haga clic en «Ejecutar». 
![Configuración del Programador de tareas de Windows](../img/quickstart/task_windows8.png)

Con esto termina la configuración.


## Comprobación cuando no funciona bien (v4.0.6 o posterior)
Si no funciona bien, compruebe dónde está la causa con estos 2 métodos.

| Método | Lo que se sabe |
| ---- | ---- |
| Salida de registros | Si cron o el Programador de tareas llaman a la programación |
| Ejecutar el comando directamente | Si la propia configuración de las notificaciones o de la copia de seguridad es correcta |

<figure class="dg" data-dg="cron_check" role="group" aria-label="Cómo comprobarlo cuando no funciona">
<div class="dg-row">
<div class="dg-node c-blue h main"><i class="dg-n corner">1</i><i class="dg-i i-file"></i><div class="dg-t"><b>Generar el registro</b><small>Añadir esta línea a .env</small><small>EXMENT_DEBUG_MODE_<wbr>SCHEDULE=true</small><small>Mirar storage/logs/laravel.log</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-group c-red"><div class="dg-title"><i class="dg-i i-clock"></i>No hay registro cada minuto</div>
<div class="dg-node c-red"><i class="dg-i i-gear"></i><div class="dg-t"><b>Revisar la configuración de cron o del Programador de tareas</b><small>No se está llamando a Exment</small></div></div>
</div>
<div class="dg-group wide c-green"><div class="dg-title"><i class="dg-i i-check"></i>Hay registro cada minuto</div>
<div class="dg-node c-blue"><i class="dg-n corner">2</i><i class="dg-i i-terminal"></i><div class="dg-t"><b>Ejecutar el comando directamente</b><small>php artisan exment:schedule</small></div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-node c-amber"><i class="dg-i i-pencil"></i><div class="dg-t"><b>No funciona como esperaba</b><small>Revisar la configuración de las notificaciones o de la copia</small></div></div>
</div>
</div>
<div class="dg-foot box">Al ejecutar el comando directamente, las notificaciones que coinciden se envían de verdad y la copia de seguridad también empieza de verdad. Hágalo a una hora que afecte poco a los usuarios.</div>
<figcaption>Primero compruebe si se llama a Exment cada minuto. Si es así, revise la configuración de las notificaciones o de la copia</figcaption>
</figure>

### Salida de registros
Se recomienda comprobar mientras se escriben registros (logs).  
En la v4.0.6 se añadió un registro de depuración para la ejecución programada. Compruebe con los pasos siguientes.

#### Pasos de configuración 
- Añada lo siguiente al archivo .env y guárdelo.

~~~
EXMENT_DEBUG_MODE_SCHEDULE=true
LOG_LEVEL=debug
~~~

Si ya existe la línea `LOG_LEVEL`, cambie esa línea. Este registro no se escribe cuando `LOG_LEVEL` es, por ejemplo, `error` (en el zip de la instalación fácil, el valor predeterminado es `error`).

- Ejecute el siguiente comando para que se lean los ajustes.

~~~
php artisan config:clear
~~~

- Con esto, al definir y al ejecutar la programación se escriben registros en /storage/logs/laravel.log.  
Si la programación de tareas está bien configurada, aparece un registro cada minuto.


#### Contenido de los registros

Compruébelos en orden, desde la parte superior de la tabla.

| Registro | Cuándo aparece | Qué comprobar |
| --- | --- | --- |
| `Exment schedule debug defined.` | Cuando termina la definición de la programación | Si no aparece, puede que la programación no se llame bien. Revise la configuración de cron o del Programador de tareas |
| `Exment schedule debug everyMinute called.` | Cada minuto | Igual que arriba |
| `Exment schedule debug hourly called.` | En el minuto 0 de cada hora (la misma definición que el comando de programación real de Exment) | Busque primero este registro. Si aparece cada hora, la programación funciona bien |
| `Exment schedule command called.` | Cuando el comando de programación de Exment empieza a ejecutarse | Si aparece este registro pero las notificaciones o las copias de seguridad no se ejecutan como esperaba, revise su configuración |


#### Puntos de atención
Este registro no distingue «si la ejecución viene de la programación o de un comando normal». También aparece al ejecutar un comando normal.  
Cuando termine la comprobación, borre el valor EXMENT_DEBUG_MODE_SCHEDULE, devuelva `LOG_LEVEL` a su valor anterior y ejecute otra vez `php artisan config:clear` (`php artisan config:cache` si usa la caché de los ajustes).


### Ejecutar el comando directamente
Si las notificaciones o la copia de seguridad no funcionan bien, también puede comprobarlo ejecutando usted mismo el comando de programación de Exment.  
**Al ejecutarlo, las notificaciones que coinciden se envían de verdad y la copia de seguridad también empieza de verdad.** Hágalo a una hora que afecte poco a los usuarios.

Ejecute el comando siguiente.

```
php artisan exment:schedule
```

Este comando hace lo siguiente. En los dos casos, normalmente solo funciona en el minuto 00, pero si ejecuta el comando directamente se ejecuta enseguida.

- Ejecuta las notificaciones (Paso del tiempo) cuya «Hora de notificación» coincide.
- Ejecuta la copia de seguridad automática cuya «Hora de inicio de la copia de seguridad automática (hora)» coincide.

Si con este comando funciona como esperaba, es posible que, por algún motivo, sea la programación (cron o el Programador de tareas) la que no funciona bien.  
Úselo como referencia para buscar la causa.



[← Volver a la lista de ajustes adicionales](/es/quickstart_more)
