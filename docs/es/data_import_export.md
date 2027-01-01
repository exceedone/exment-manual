# Importación y exportación de datos
Esta página explica las pantallas para sacar los datos de una tabla a un archivo (csv, xlsx) (exportar) y para meterlos desde un archivo (importar).

> **Si empieza ahora**: el [ejemplo de más abajo](?id=example-customer-import) usa la tabla «Clientes» creada en la página anterior. Si todavía no la ha creado, vea primero [Ejemplo: crear una tabla de clientes](/es/table?id=example-customer-table).

| Qué quiere hacer | Dónde mirar |
|---|---|
| Sacar los datos a un archivo (todas las columnas) | [Exportación de datos](/es/data_import_export?id=Exportación-de-datos) |
| Sacar los datos a un archivo con la forma de la vista que se está viendo | "Exportación de datos (vista)" |
| Meter datos desde un archivo | "Importación de datos" |
| Importar y exportar con comandos | [Importación y exportación de datos con comandos](/es/data_cmd_import_export) |
| Meter de una vez una gran cantidad de datos con un comando | [Inserción masiva de datos](/es/data_bulk_insert) |

<!-- mv:import -->
**Ver en vídeo (52 segundos)**  
Desde rellenar la plantilla hasta importarla en la pantalla.

<video class="mv" muted playsinline controls preload="none" poster="/media/howto/import_en.webp" width="1280" height="720" aria-label="Importación y exportación de datos" style="max-width:100%;height:auto"><source src="/media/howto/import_x.mp4?v=b1" type="video/mp4"><track kind="captions" srclang="es" label="Español" src="/docs/media/howto/import_es.vtt?v=b1" default></video>

<small>Voz: inglés, Kokoro (voz sintética), con subtítulos en español. Los datos y nombres son ficticios.</small>
<!-- /mv:import -->

## Tipos de funciones de exportación e importación de datos
- Las funciones de exportación e importación tienen ahora los siguientes tipos.
    - <span class="heading_smaller_than_h5">Exportar</span>  
    Exporta (saca) los datos de la tabla guardados, con todas las columnas.  

    - <span class="heading_smaller_than_h5">Exportar (según la vista)</span>  
    Exporta (saca) los datos de la tabla con la forma de la vista que se está mostrando.  

    - <span class="heading_smaller_than_h5">Importar</span>  
    Importa (mete) los datos de la tabla desde un archivo csv o xlsx.  

- Al hacer clic en el botón [Importar/Exportar] de la pantalla de lista de datos de la tabla, aparece el siguiente menú.
![Pantalla de datos](../img/data/data_export_import_button1.png)  

>Los elementos que no se usan se pueden ocultar con los [valores de configuración](/es/config).


## Exportación de datos
Exporta (saca) los datos de la tabla a un archivo.  
El formato del archivo es csv o xlsx (recomendado).  

### Cómo se hace
- Abra la pantalla de lista de datos.
![Pantalla de datos](../img/data/data_grid1.png)  

- Arriba a la derecha de la página aparece el botón [Importar/Exportar]. Haga clic en él.  
![Pantalla de datos](../img/data/data_export1.png)  


- Aparece un menú. Elija lo que quiere exportar.  
![Pantalla de datos](../img/data/data_export2.png)  
    - <span class="heading_smaller_than_h5">Todo</span>  
    Exporta todos los datos de esa tabla.  
    Nota: **los datos sobre los que el usuario con sesión iniciada no tiene permiso no se exportan.**  
    
    - <span class="heading_smaller_than_h5">Página actual</span>  
    Exporta la lista de datos de la página abierta ahora.

    - <span class="heading_smaller_than_h5">Todo (con comentarios)</span>  
    Exporta todos los datos de esa tabla y los comentarios de cada dato.  
    Los comentarios se exportan en la hoja "comment" en formato Excel y en el archivo "comment" en formato CSV.  
    Nota: solo aparece en las tablas que tienen "Usar comentarios" en YES en la configuración de la tabla personalizada.  
    Nota: la exportación de comentarios es para consulta. Al importar, la hoja (archivo) "comment" no se importa.

- Al hacer clic en el botón [CSV] o [Excel], los datos se descargan en un archivo.  
![Archivo de exportación](../img/data/data_export3.webp)

### Lista de campos exportados
##### ID  
Es un entero positivo que se asigna automáticamente, en orden correlativo, al registrar el dato.

##### ID del sistema (20 caracteres)
Es un código alfanumérico de 20 caracteres que se asigna automáticamente al registrar el dato. Casi no aparece en las pantallas. Se usa para distinguir los datos.  

##### ID de los datos principales  
Es el id de la tabla principal cuando esa tabla está registrada como la n de una configuración de relaciones "1:n". Si no hay configuración de relaciones, está vacío.  

##### Nombre de la tabla de los datos principales  
Es el nombre (alfanumérico) de la tabla principal cuando esa tabla está registrada como la n de una configuración de relaciones "1:n". Si no hay configuración de relaciones, está vacío.  

##### Lista de columnas personalizadas  
Los valores registrados como columnas personalizadas se exportan columna por columna.  

##### Fecha de creación, Fecha de actualización, Fecha de eliminación  
Se exportan la fecha y hora en que se creó, se actualizó y se eliminó el dato.  

### Exportación de una relación 1:n
- Al exportar datos en una tabla registrada como el "1" de una configuración de relaciones "1:n", **también se exporta a la vez la lista de datos de la "n" relacionada.**  

Ejemplo: se ha guardado una configuración de relaciones con "Información de contratos" como 1 e "Información de detalles de contrato" como n  
![Relación 1:n](../img/data/data_export4.webp)  
- Si se ejecuta la exportación de datos en la pantalla "Información de contratos" (el "cliente" de la imagen es un dato de prueba)  
![Relación 1:n](../img/data/data_export5.png)  
- Se exportan los datos de "Información de contratos" y también los de "Información de detalles de contrato".
![Relación 1:n](../img/data/data_export6.webp)  
![Relación 1:n](../img/data/data_export7.webp)  
- En "ID de los datos principales" y "Nombre de la tabla de los datos principales" de la lista de datos de la "n" se exportan el ID y el nombre de la tabla principal relacionada.

### Exportación de una relación n:n
- Al exportar datos en una tabla registrada como la n de origen de una configuración de relaciones "n:n", **también se exporta a la vez la información de relación con la "n" relacionada.**  

Ejemplo: se ha guardado una configuración de relaciones n:n entre "Información de organizaciones" e "Información de usuarios"  
![Relación n:n](../img/data/data_export8.webp)  
- Si se ejecuta la exportación de datos en la pantalla "Información de organizaciones",  
![Relación n:n](../img/data/data_export9.png)  
- Se exportan los datos de "Información de organizaciones". Además, se exportan los datos que relacionan "Información de usuarios" con "Información de organizaciones".
![Relación n:n](../img/data/data_export10.webp)  
![Relación n:n](../img/data/data_export11.webp)  
- En "parent_id" aparece el ID de la información de organización principal, y en "child_id", el ID de la información de usuario secundaria.  


### Otras observaciones
- Tanto en formato CSV como en formato Excel, la fila 1 es el nombre de la columna (alfanumérico) y la fila 2 es el nombre visible de la columna (en japonés). En formato CSV el encabezado también tiene 2 filas. Téngalo en cuenta.  
- El archivo exportado en formato CSV tiene codificación UTF-8, salto de línea LF y no lleva BOM.  
- Cuando la configuración de relaciones hace que se exporten varios conjuntos de datos, en formato Excel se crean varias hojas y en formato CSV se reúnen varios archivos csv en un zip.  
- Para una tabla con muchas filas, recomendamos exportar en formato CSV. El formato Excel (xlsx) se construye entero en memoria antes de escribirse, por lo que con una tabla muy grande puede agotarse la memoria.  


### Cambiar el valor exportado
Al exportar, en las columnas "ID de los datos principales", "Selección (desde tabla)", "Usuario" y "Organización" normalmente se exporta el ID del dato de la tabla de referencia. **Se puede hacer que sea el valor de una columna personalizada de la tabla de referencia.**  
El procedimiento se explica a continuación.  


#### En el caso de parent_id (ID de los datos principales)
1. Abra la pantalla de configuración de relaciones.

2. En "Columna clave al exportar", configure la columna personalizada que quiere sacar al exportar, y guarde.  
![Pantalla de datos](../img/data/data_import_column1.png)

3. Después, al exportar los datos, el valor exportado es el de la columna personalizada elegida, en lugar del id. 

Nota: caso normal
![Pantalla de datos](../img/data/data_import_column2.webp)  
  
Nota: con "Columna clave al exportar" indicada
![Pantalla de datos](../img/data/data_import_column3.webp)  

#### En el caso de "Selección (desde tabla)", "Usuario" y "Organización"
1. Abra la pantalla de configuración de columnas personalizadas de esa columna.

2. En "Columna clave al exportar", configure la columna personalizada que quiere sacar al exportar, y guarde.  
![Pantalla de datos](../img/data/data_export_column1.png)

3. Después, al exportar los datos en la tabla de origen de la referencia, el valor exportado es el de la columna personalizada elegida, en lugar del id. 

Nota: caso normal
![Pantalla de datos](../img/data/data_export_column2.webp)  
  
Nota: con "Columna clave al exportar" indicada
![Pantalla de datos](../img/data/data_export_column3.webp)  







## Exportación de datos (vista)
Exporta (saca) los datos de la tabla a un archivo, con la forma de la vista que se está mostrando.  
El formato del archivo es csv o xlsx (recomendado).  

### Cómo se hace
- Abra la pantalla de lista de datos.
![Pantalla de datos](../img/data/data_grid1.png)  

- Arriba a la derecha de la página aparece el botón [Importar/Exportar]. Haga clic en él.  
![Pantalla de datos](../img/data/data_export1.png)  


- Aparece un menú. Elija lo que quiere exportar.
![Pantalla de datos](../img/data/data_viewexport1.png)  
    - <span class="heading_smaller_than_h5">Todo</span>  
    Exporta todos los datos de esa tabla.  
    Nota: **los datos sobre los que el usuario con sesión iniciada no tiene permiso no se exportan.**  

    - <span class="heading_smaller_than_h5">Página actual</span>  
    Exporta la lista de datos de la página abierta ahora.

- Al hacer clic en el botón [CSV] o [Excel], los datos se descargan en un archivo. Los campos de la vista que se está mostrando se exportan tal cual.  
![Archivo de exportación](../img/data/data_viewexport2.webp)






## Importación de datos
Importa (mete) los datos de la tabla desde un archivo.  
El formato del archivo es csv o xlsx (recomendado). Los datos hay que prepararlos antes con el formato que decide Exment.

El flujo es el siguiente.

1. Exportar la plantilla ("Exportar plantilla")  
2. Escribir en la plantilla los datos que se quieren importar ("Lista de campos importados")  
3. Ejecutar la importación ("Ejecutar la importación de datos")

![1 Sacar la plantilla, 2 Escribir los datos, 3 Importar, 4 Comprobar el resultado](img/data/fig-import.webp)

Al terminar la importación, la lista se vuelve a cargar. Si aparece un error, corrija esas filas e importe de nuevo el archivo.

> Ahora, por motivos de rendimiento, se pueden importar hasta 5000 datos de una vez.  
Para registrar más de 5000 datos de una vez, considere la [inserción masiva de datos](/es/data_bulk_insert).

**Antes de importar, compruebe estos 4 puntos.**

- Haga primero una [copia de seguridad](/es/backup).
- Use la plantilla exportada desde la pantalla. El orden de las columnas es distinto en cada tabla.
- **Un campo vacío significa "dejarlo vacío".** Al actualizar datos ya registrados, se borra el valor que tenían. Si no quiere cambiar una columna, elimínela entera del archivo ([Cómo introducir las columnas personalizadas al importar](?id=Cómo-introducir-las-columnas-personalizadas-al-importar)).
- Elimine las filas vacías que haya en medio del archivo. Es posible que no se importen las filas siguientes.

### Cómo se hace

#### Exportar plantilla
Exporta el archivo de plantilla para importar datos.

- Abra la pantalla de lista de datos.
![Pantalla de datos](../img/data/data_grid1.png)  

- Arriba a la derecha de la página aparece el botón [Importar/Exportar]. Haga clic en él.  
![Pantalla de datos](../img/data/data_export1.png)  

- Dentro de la exportación de plantilla de la importación, haga clic en [CSV] o [Excel].
![Pantalla de datos](../img/data/data_import1.png)  

- Se descarga el archivo CSV o Excel para importar datos. Si el CSV viene dentro de un archivo zip, descomprímalo y abra el CSV con el nombre de la tabla (por ejemplo, `customer.csv`).  
![Pantalla de datos](../img/data/data_import2.webp)  
Nota: el formato del archivo es el mismo que al exportar con "Exportar".  
La plantilla se exporta con 0 datos.

- Escriba en la plantilla exportada los datos que quiere importar.

### Lista de campos importados
##### ID  
Es un entero positivo que se asigna automáticamente, en orden correlativo, al registrar el dato.  
Escríbalo solo si quiere decidir usted este ID al importar.  
Si no hace falta decidirlo, déjelo vacío. Al importar, el sistema pone el valor automáticamente.  

##### ID del sistema (20 caracteres)  
Es un código alfanumérico de 20 caracteres que se asigna automáticamente al registrar el dato. Casi no aparece en las pantallas.  
Escríbalo solo si quiere decidir usted este ID del sistema al importar.  
Si no hace falta decidirlo, déjelo vacío. El sistema pone el valor automáticamente.  

##### ID de los datos principales  
Normalmente se deja vacío.  
Si la tabla que se importa está registrada como la n de una configuración de relaciones "1:n", introduzca el id de la tabla principal.  
![Pantalla de datos](../img/data/data_import11.webp)  
Nota: con la configuración inicial se indica el ID del dato de la tabla principal, pero **también se puede importar indicando una columna personalizada**. Para más detalles, consulte "[Cambiar la forma de indicar los datos de otra tabla](/es/data_import_export?id=Cambiar-la-forma-de-indicar-los-datos-de-otra-tabla)".  

##### Nombre de la tabla de los datos principales  
Normalmente se deja vacío.  
Si esa tabla está registrada como la n de una configuración de relaciones "1:n", introduzca el nombre (alfanumérico) de la tabla principal.  
![Pantalla de datos](../img/data/data_import12.webp)  

##### Lista de columnas personalizadas  
Escriba los valores que se registran como columnas personalizadas.  
Nota: la forma de escribir el valor cambia según el tipo de columna. Consulte "[Cómo introducir las columnas personalizadas al importar](/es/data_import_export?id=Cómo-introducir-las-columnas-personalizadas-al-importar)", más abajo.

##### Fecha de creación, Fecha de actualización, Fecha de eliminación  
Normalmente se dejan vacías.  
Escríbalas solo si quiere decidir usted la fecha y hora de creación, de actualización o de eliminación del dato.  
Si están vacías, el sistema pone el valor automáticamente al importar.


### Ejecutar la importación de datos
La importación se ejecuta desde la pantalla.

- Abra la pantalla de lista de datos.
![Pantalla de datos](../img/data/data_grid1.png)  

- Arriba a la derecha de la página aparece el botón [Importar/Exportar]. Haga clic en él.  
![Pantalla de datos](../img/data/data_export1.png)  

- Dentro de "Importar (CSV)" o "Importar (Excel)", haga clic en "Importar".
![Pantalla de datos](../img/data/data_import6.png)  

- Aparece el cuadro de diálogo de importación.  
![Pantalla de datos](../img/data/data_import7.png)  

- En "Archivo de importación", elija el archivo de plantilla de importación con los datos escritos.  
  **Si en medio del archivo hay una fila solo con comas (`,,,,`) o solo con espacios, es posible que no se importen las filas siguientes.** No aparece ningún error: la pantalla solo muestra "¡Importación completada!". Al guardar en Excel como CSV una tabla con filas vacías, pueden quedar filas solo con comas. Antes de importar, elimine las filas vacías intermedias, y después compruebe el número de datos.

- En "Clave principal", elija la columna que sirve para saber si el dato es el mismo que uno ya registrado. Si existe el mismo dato, se actualiza; si no, se añade como nuevo.  
Para más detalles, consulte "Tipos de clave principal", más abajo.

- Cuando esté configurado, haga clic en [Enviar] en el cuadro de diálogo.

- Si hay algún problema en los datos importados, en "Mensaje de error" aparecen el número de fila (contado después del encabezado) y el contenido del error.
![Error de importación](../img/data/data_import8.png)  
Nota: la tabla "Customer information" de la imagen tiene columnas distintas de las de "Clientes" del ejemplo de esta página (tiene un código de cliente).  
Nota: si un campo configurado como "[Obligatorio](/es/column)" en la configuración de la columna personalizada no tiene valor, la importación no se completa. Compruebe que no falta ningún dato en el archivo de plantilla de importación.
- Cuando la importación termina correctamente, el cuadro de diálogo se cierra y los datos se vuelven a cargar.


### Al importar un archivo exportado de otro sitio
No importe tal cual un archivo exportado de otro sitio en una tabla que ya tiene datos. Cada sitio tiene sus propios números de ID, por lo que se pueden sobrescribir datos que no tienen nada que ver, o puede cambiar el ID de los datos existentes y sus líneas de detalle quedan separadas de los datos principales. Aunque se sobrescriban datos, puede que no aparezca ningún error y que la pantalla solo muestre "¡Importación completada!". Haga siempre una copia de seguridad antes de importar.

En tablas vacías puede importarlo con "ID" como clave principal (cuando también están vacías las tablas de detalle, las tablas asociadas de "n:n" y la papelera). Importe primero las tablas a las que se hace referencia. Las columnas de archivo no se importan. En las columnas para elegir un usuario puede aparecer otra persona, porque los números son distintos en cada sitio.

Para trasladar un sitio entero a otro entorno, consulte [Copia de seguridad y restauración](/es/backup). Para trasladar solo la configuración de las tablas, use una [plantilla](/es/template) e importe los datos en las tablas vacías que se crean.

### Cómo se decide si un dato es nuevo o es una actualización
Al importar, se distingue fila por fila si es un dato que se añade o un dato que actualiza uno existente.  
Aquí se explica cómo se distingue.

- En la pantalla de importación se indica la columna de "Clave principal" que se usa para distinguir. (Aquí se supone "ID")  
Nota: la clave principal se elige al importar. Consulte "Tipos de clave principal", más abajo

- Al importar, el sistema mira el valor de la columna ID de los datos importados.
![Pantalla de datos](../img/data/data_import3.webp)  

    - Si el ID del dato importado está vacío, se trata como un dato que se añade.
![Pantalla de datos](../img/data/data_import4.webp)  

    - Si el ID del dato importado tiene valor, se busca entre los datos ya registrados si hay uno con el mismo ID.  
![Pantalla de datos](../img/data/data_import5.webp)  
    Si hay un dato con el mismo ID, ese dato se actualiza con el contenido del dato importado.  
    Si no lo hay, el dato importado se añade como nuevo. En ese caso, el ID es el del dato importado.  


### Tipos de clave principal

- ##### ID (recomendado)  
Es un entero que el sistema asigna automáticamente. También se usa en las relaciones con otras tablas, etc.  
Es un campo cómodo y fácil de rellenar de antemano. Pero, como es un campo que se numera automáticamente, los números son distintos en cada sitio. Antes de importar un archivo exportado de otro sitio, consulte "[Al importar un archivo exportado de otro sitio](?id=al-importar-un-archivo-exportado-de-otro-sitio)".

- ##### ID del sistema (20 caracteres)  
Es un código alfanumérico de 20 caracteres que el sistema asigna automáticamente al guardar el dato.  
Antes de importar un archivo exportado de otro sitio, consulte "[Al importar un archivo exportado de otro sitio](?id=al-importar-un-archivo-exportado-de-otro-sitio)".  

- ##### Columna única  
Las columnas configuradas como "Único" en la configuración de columnas personalizadas se pueden elegir como clave principal. (Ejemplo: dirección de correo electrónico, código de usuario)    

### Cómo introducir las columnas personalizadas al importar
La forma de escribir el valor al importar cambia según el tipo de la columna personalizada.  
Consulte lo siguiente.

**Una celda vacía significa «dejar vacío».** Si al actualizar un registro existente una celda está vacía, se borra el valor actual. En una columna de archivo o imagen, el archivo se quita del registro.  
Si no quiere cambiar los valores de una columna, elimine la columna entera del archivo de importación. Las columnas que no están en el archivo conservan sus valores actuales.

##### Selección (guardar valor y etiqueta)  
Introduzca el "valor" que se registra en la base de datos o la "etiqueta" que aparece en la pantalla.  

##### Selección (desde tabla), Usuario, Organización  
Introduzca **el ID de la tabla de referencia**.  
![Pantalla de datos](../img/data/data_import10.webp)  
Nota: con la configuración inicial se indica el ID del dato de la tabla de referencia, pero **también se puede importar indicando una columna personalizada**. Para más detalles, consulte "[Cambiar la forma de indicar los datos de otra tabla](/es/data_import_export?id=Cambiar-la-forma-de-indicar-los-datos-de-otra-tabla)".  

##### SÍ/NO  
Introduzca "YES" o "NO", o bien "1" o "0".  

##### Selección de 2 valores  
Introduzca el texto visible o el valor de la "Selección de 2 valores" introducido en la pantalla de la columna personalizada.  
![Pantalla de datos](../img/data/data_import9.png)  

##### Los demás  
Introduzca tal cual el valor que se registra.  

### Cambiar la forma de indicar los datos de otra tabla
Al importar, en las columnas "ID de los datos principales", "Selección (desde tabla)", "Usuario" y "Organización" normalmente se escribe el ID del dato de la tabla de referencia. **Se puede importar indicándolo con el valor de una columna personalizada.**  
El procedimiento se explica a continuación.  


#### En el caso de parent_id (ID de los datos principales)
1. Abra la pantalla de configuración de relaciones.

2. En "Columna clave al importar", configure la columna personalizada que se usa para buscar el valor al importar, y guarde.  
Nota: solo se pueden indicar las columnas marcadas como "Índice de búsqueda" en la configuración de columnas personalizadas.  
![Pantalla de datos](../img/data/data_import13.png)

3. Después, descargue el archivo Excel de importación en la tabla secundaria. En la hoja "##setting##" aparecen el nombre de la tabla secundaria, "parent_id" y el nombre de la columna personalizada indicada de la tabla principal.  
![Pantalla de datos](../img/data/data_import14.webp)  

4. Sin cambiar el contenido de esta hoja, escriba los datos que se importan en la hoja de la tabla secundaria.  
En la columna "parent_id" escriba el valor de la columna personalizada registrada en **Columna clave al importar**.  
En el ejemplo de abajo se introduce el valor de "Código de contrato" de la tabla principal "Información de contratos".
![Pantalla de datos](../img/data/data_import15.webp)  
![Pantalla de datos](../img/data/data_import16.webp)  

5. Después, ejecute la importación.

#### En el caso de "Selección (desde tabla)", "Usuario" y "Organización"
1. Abra la pantalla de configuración de columnas personalizadas de esa columna.

2. En "Columna clave al importar", configure la columna personalizada que se usa para buscar el valor al importar, y guarde.  
Nota: solo se pueden indicar las columnas marcadas como "Índice de búsqueda" en la configuración de columnas personalizadas.  
![Pantalla de datos](../img/data/data_import17.png)

3. Después, descargue el archivo Excel de importación en la tabla de origen de la referencia. En la hoja "##setting##" aparecen el nombre de la tabla de origen de la referencia, "value." + el nombre de la columna personalizada de origen y el nombre de la columna personalizada de referencia.  
![Pantalla de datos](../img/data/data_import18.webp)  

4. Sin cambiar el contenido de esta hoja, escriba los datos que se importan en la hoja de la tabla de origen de la referencia.  
En la columna personalizada de origen escriba el valor de la columna personalizada de referencia registrada en **Columna clave al importar**.  
En el ejemplo de abajo se introduce el valor de "Código de cliente" de la tabla de referencia "Maestro de clientes".
![Pantalla de datos](../img/data/data_import19.webp)  
![Pantalla de datos](../img/data/data_import20.webp)  

5. Después, ejecute la importación.

#### Puntos de atención
- Solo se admite la importación en formato Excel. El formato CSV no se admite por ahora.

<a id="example-customer-import"></a>

## Ejemplo: meter una lista de clientes desde un CSV
En la tabla «Clientes» (nombre de la tabla: `customer`) del [Ejemplo: crear una tabla de clientes](/es/table?id=example-customer-table), añada 2 datos desde un CSV.

1. En la lista de datos de "Clientes", haga clic en [Importar/Exportar] y, en "Exportar plantilla" de la importación, haga clic en [CSV].
2. Se descarga un archivo zip. Descomprímalo y abra `customer.csv` (en este ejemplo no se usa `##setting##.csv`). La fila 1 son los nombres de las columnas y la fila 2, los nombres visibles. No elimine estas 2 filas y escriba a partir de la fila 3. Deje vacías las columnas del sistema, como el ID. "Responsable" es una columna en la que se escribe el ID del usuario; aquí, déjela vacía.

   ~~~
   id,suuid,parent_id,parent_type,value.customer_name,value.tel,value.owner,created_at,updated_at,deleted_at
   ID,ID del sistema (20 caracteres),ID de los datos principales,Nombre de la tabla de los datos principales,Nombre del cliente,Teléfono,Responsable,Fecha de creación,Fecha de actualización,Fecha de eliminación
   ,,,,Comercial Ejemplo,03-0000-0001,,,,
   ,,,,Industrias Muestra,03-0000-0002,,,,
   ~~~
   Nota: el número y el orden de las columnas personalizadas son distintos en cada tabla. Use siempre una plantilla exportada por usted. Si ha añadido la [columna «Estado»](/es/column?id=example-status-column), habrá 1 columna «Estado» más. Se puede importar vacía.

   Nota: si abre `customer.csv` directamente en Excel, es posible que algunos caracteres no se vean bien. Si usa Excel, en el paso 1 haga clic en [Excel] en lugar de [CSV]. Los datos que debe escribir son los mismos.

3. Guarde el archivo. Si es un CSV, guárdelo con la codificación UTF-8.
4. Haga clic en [Importar/Exportar] → "Importar" y, en "Archivo de importación", elija el archivo guardado.
5. En "Clave principal", elija "ID". Las filas con el ID vacío se añaden como datos nuevos. **Si importa 2 veces el mismo archivo, cada cliente quedará duplicado.** Impórtelo una sola vez: haga clic en [Enviar].
6. Si aparece un error, corrija la fila con el número indicado en "Mensaje de error" e importe de nuevo.

Para corregir de una vez clientes ya registrados, exporte primero los datos con "Exportar (todas las columnas del sistema y personalizadas)", corrija los valores sin quitar el ID e importe de la misma manera.  
Si quiere distinguirlos por un número, como un código de cliente, puede usar esa columna como clave principal (consulte [Tipos de clave principal](?id=Tipos-de-clave-principal)).

## Página siguiente
- **Si empieza ahora, siga con**: [Resumen de roles y permisos](/es/permission)
