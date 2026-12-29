# Copia de seguridad y restauración (SQL Server)
Estos son los pasos para hacer a mano la copia de seguridad y la restauración (volver al estado anterior) de los datos de Exment cuando la base de datos es SQL Server.  

## Resumen
Con SQL Server no se puede hacer la copia de seguridad ni la restauración desde la pantalla de Exment. Haga a mano estas 2 cosas.

| Objeto | Método |
| ---- | ---- |
| Base de datos | Se hace la copia de seguridad y la restauración con Microsoft SQL Server Management Studio (SSMS) |
| Archivos (los 4 de abajo) | Se guardan en otro lugar, carpeta por carpeta, con el Explorador o una herramienta parecida. Se devuelven a su sitio cuando hace falta |

- Archivos de plugins
- Archivos adjuntos
- Archivos de registro (log)
- Archivos de configuración

<figure class="dg" data-dg="bsql_what" role="group" aria-label="Qué copiar con SQL Server">
<div class="dg-row">
<div class="dg-group c-blue"><div class="dg-title"><i class="dg-i i-data"></i>1. Base de datos</div>
<div class="dg-node c-blue"><i class="dg-i i-window"></i><div class="dg-t"><b>Hacer la copia con SSMS</b><small>No se puede hacer desde la pantalla de Exment</small></div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-node c-green"><i class="dg-i i-file"></i><div class="dg-t"><b>Archivo .bak</b><small>Comprobar que se ha creado</small></div></div>
</div>
<div class="dg-group c-violet"><div class="dg-title"><i class="dg-i i-folder"></i>2. Archivos</div>
<div class="dg-node c-violet"><i class="dg-i i-folder"></i><div class="dg-t"><b>Copiar las carpetas completas</b><small>Archivos adjuntos, plugins</small><small>Registros, configuración, .env</small></div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-node c-green"><i class="dg-i i-download"></i><div class="dg-t"><b>Otra carpeta o un medio externo</b><small>Con el Explorador o similar</small></div></div>
</div>
</div>
<div class="dg-foot box">Los archivos adjuntos y los plugins corresponden a los datos de la base de datos. Haga las dos copias en el mismo momento.</div>
<figcaption>Hacen falta las dos cosas: la base de datos y los archivos</figcaption>
</figure>

## Copia de seguridad de la base de datos
Estos son los pasos para hacer la copia de seguridad de SQL Server.  
Ejecútelos cuando quiera.  

- Inicie Microsoft SQL Server Management Studio (SSMS).  
**※Inicie sesión siempre con un miembro que tenga el rol de servidor sysadmin, el rol de base de datos db_owner o el rol de base de datos db_backupoperator.**
![Pantalla de copia de seguridad](../img/backup/sqlserver1.png)  

- Haga clic con el botón derecho en la base de datos de la que quiere hacer la copia y elija Tareas → Copia de seguridad.  
![Pantalla de copia de seguridad](../img/backup/sqlserver2.png)  

- En la pantalla de copia de seguridad de la base de datos, elija «Tipo de copia de seguridad: Completa» y haga clic en Agregar, en el destino de la copia.  
![Pantalla de copia de seguridad](../img/backup/sqlserver3.png)  

- Aparece el cuadro de diálogo para elegir el destino de la copia. Decida la carpeta y el nombre de archivo que quiera y haga clic en el botón Aceptar.  
![Pantalla de copia de seguridad](../img/backup/sqlserver4.png)  

- Vuelva a la pantalla de copia de seguridad de la base de datos y haga clic en el botón Aceptar. Empieza la copia de seguridad. Al terminar, aparece un mensaje.   
![Pantalla de copia de seguridad](../img/backup/sqlserver5.png)  

- Compruebe que en el destino elegido se ha creado el archivo de copia de seguridad (.bak).

## Copia de seguridad de los archivos
Los archivos siguientes están en carpetas fijas del servidor. Guárdelos, carpeta por carpeta, en otra carpeta o en un medio externo con el Explorador o una herramienta parecida.
  
~~~
Archivos de plugins        : (directorio raíz del proyecto)/storage/app/plugins
Archivos adjuntos          : (directorio raíz del proyecto)/storage/app/admin
Archivos del archivo de datos: (directorio raíz del proyecto)/storage/app/data_archive (si usa [Archivo de datos])
Archivos de registro (log) : (directorio raíz del proyecto)/storage/logs
Archivos de configuración  : (directorio raíz del proyecto)/config
Archivo .env               : (directorio raíz del proyecto)/.env
~~~
    
**※El archivo .env contiene ajustes importantes de Laravel. Se recomienda hacer copia de seguridad de él. Pero al restaurar, no lo sustituya tal cual**.

## Restauración de la base de datos

<figure class="dg" data-dg="bsql_restore" role="group" aria-label="Orden de la restauración">
<div class="dg-row">
<div class="dg-node c-red h main"><i class="dg-n corner">1</i><i class="dg-i i-data"></i><div class="dg-t"><b>Hacer copia del estado actual</b><small>La base de datos y los archivos, con otro nombre</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-amber h"><i class="dg-n corner">2</i><i class="dg-i i-check"></i><div class="dg-t"><b>Comprobar el nombre y la fecha del archivo</b><small>Y que nadie esté usando Exment</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-blue h"><i class="dg-n corner">3</i><i class="dg-i i-restore"></i><div class="dg-t"><b>Restaurar la base de datos</b><small>Con SSMS</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-violet h"><i class="dg-n corner">4</i><i class="dg-i i-folder"></i><div class="dg-t"><b>Devolver los archivos a su sitio</b><small>Los copiados en el mismo momento</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-green h"><i class="dg-n corner">5</i><i class="dg-i i-update"></i><div class="dg-t"><b>Si la versión es distinta, actualizar</b><small>php artisan exment:update</small></div></div>
</div>
<div class="dg-row">
<div class="dg-node c-green h"><i class="dg-i i-check"></i><div class="dg-t"><b>Guardar los archivos de registro con otro nombre</b><span class="dg-chips"><span>Correcto</span></span><small>Se conservan los registros actuales</small></div></div>
<div class="dg-node c-red h"><i class="dg-i i-warn"></i><div class="dg-t"><b>Sustituir .env tal cual</b><span class="dg-chips"><span>Evitar</span></span><small>Contiene ajustes importantes</small></div></div>
</div>
<figcaption>Al restaurar se pierden los datos introducidos después de la copia. Empiece siempre por el paso 1</figcaption>
</figure>

Estos son los pasos para restaurar una copia de seguridad de SQL Server.  
Hágalo siempre después de comprobar que no hay usuarios usando Exment.  

<span class="red bold">Al restaurar, los datos actuales se sustituyen por los del momento de la copia de seguridad. Los datos introducidos o modificados después de la copia se pierden.</span>

Antes de restaurar, haga lo siguiente.

1. **Haga una copia del estado actual.** Guarde con otro nombre tanto la [copia de la base de datos](?id=copia-de-seguridad-de-la-base-de-datos) como la [copia de los archivos](?id=copia-de-seguridad-de-los-archivos) descritas arriba. Si algo sale mal, puede restaurarla para volver al estado actual.
2. **Compruebe el nombre y la fecha del archivo que va a restaurar y el nombre de la base de datos de destino.**

- Inicie Microsoft SQL Server Management Studio (SSMS).  
**※Inicie sesión siempre con un miembro que tenga el rol de servidor sysadmin o dbcreator, o con el propietario de la base de datos (dbo).**
![Pantalla de copia de seguridad](../img/backup/sqlserver1.png)  

- Haga clic con el botón derecho en la base de datos que quiere restaurar y elija Tareas → Restaurar → Base de datos.  
![Pantalla de copia de seguridad](../img/backup/sqlserver6.png)  

- En la pantalla de restauración de la base de datos, elija «Origen: Dispositivo» y haga clic en «...» para abrir el cuadro de diálogo de selección de dispositivos de copia de seguridad.  
![Pantalla de copia de seguridad](../img/backup/sqlserver7.png)  

- Al hacer clic en el botón Agregar, aparece el cuadro de diálogo para buscar el archivo de copia de seguridad. Elija el archivo de copia de seguridad que quiere restaurar y haga clic en Aceptar.  
![Pantalla de copia de seguridad](../img/backup/sqlserver8.png)  

- Compruebe que el archivo elegido se ha añadido al cuadro de diálogo de selección de dispositivos de copia de seguridad y haga clic otra vez en Aceptar.  
![Pantalla de copia de seguridad](../img/backup/sqlserver9.png)  

- Vuelve a la pantalla de restauración de la base de datos. Elija «Seleccionar una página: Opciones» para abrir la pestaña de opciones. Marque «Opciones de restauración: Sobrescribir la base de datos existente» y «Conexiones del servidor: Cerrar las conexiones existentes con la base de datos de destino», y haga clic en Aceptar.  
![Pantalla de copia de seguridad](../img/backup/sqlserver10.png)  

- Cuando termina la restauración, aparece un mensaje.  
![Pantalla de copia de seguridad](../img/backup/sqlserver11.png)  


### Atención al restaurar
- Si la versión de Exment del momento de la copia de seguridad y la versión de Exment instalada ahora son distintas, después de restaurar hay que actualizar la base de datos.  
Ejemplo: versión en el momento de la copia: v1.1.6; versión actual: v1.2.0 → hay que actualizar la base de datos  
En ese caso, después de restaurar, ejecute el comando siguiente.  

~~~
php artisan exment:update
~~~
    
**※Una base de datos copiada con una versión nueva de Exment no se puede restaurar en una versión antigua de Exment**.


## Restauración de los archivos
Devuelva a su sitio los archivos guardados, carpeta por carpeta, con el Explorador o una herramienta parecida.  

- Los archivos de plugins y los archivos adjuntos están unidos a los datos de la base de datos. Restaure, junto con la base de datos, los que se copiaron en el mismo momento.
- Se recomienda no sobrescribir tal cual los archivos de registro, sino guardarlos con otro nombre en la misma carpeta.
- Si restaura en otro servidor, ponga en `APP_KEY` del `.env` de ese servidor el mismo valor que en el `.env` anterior. Si usa el cifrado de columnas, ponga también el mismo valor en `DATA_ENCRYPTION_KEYS`. Con valores distintos no se pueden leer los datos cifrados.
  
~~~
Archivos de plugins        : (directorio raíz del proyecto)/storage/app/plugins
Archivos adjuntos          : (directorio raíz del proyecto)/storage/app/admin
Archivos del archivo de datos: (directorio raíz del proyecto)/storage/app/data_archive (si usa [Archivo de datos])
Archivos de registro (log) : (directorio raíz del proyecto)/storage/logs
Archivos de configuración  : (directorio raíz del proyecto)/config
~~~

## No use el archivo de datos (SQL Server)
En la versión actual, los datos guardados con [Archivo de datos] no se pueden restaurar cuando la base de datos es SQL Server. **No use el archivo hasta que salga una versión corregida.** Los datos siguen en los archivos guardados, aunque aparezca "El archivo no existe.". Tenemos previsto corregirlo en una versión posterior. Después de actualizar a la versión corregida, los datos se podrán restaurar desde los archivos que ya tiene.

- Deje vacíos los días de "Archivar automáticamente (más de días)" en todos los orígenes y pulse [Guardar]. Para los datos de una tabla, abra [Cambiar la configuración] en la lista, deje vacíos los días y pulse [Guardar]. Mientras queden días, se archiva cada noche.
- Conserve los archivos que ya tiene y no los envíe tampoco a la papelera ([A la papelera]). En los que ya están en la papelera, pulse [Sacar de la papelera] antes del día indicado en "Se elimina el".
- En la copia de seguridad, copie también la carpeta de los archivos (`storage/app/data_archive`).
