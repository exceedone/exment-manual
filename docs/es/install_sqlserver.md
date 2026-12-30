# Pasos de instalación de SQL Server
Estos son los pasos para usar SQL Server como base de datos de Exment.

- <span class="red bold">※ Por ahora no es compatible con la función de copia de seguridad y restauración.</span>
- Los pasos pueden ser distintos según el sistema operativo, la versión, el momento de la instalación, etc.

## Resumen de los pasos
1. **Preparar SQL Server** (instalación, creación de la base de datos y del usuario) … «Configuración de SQL Server»
2. **Comprobar que se puede conectar** … «Comprobación de la conexión»
3. **Conectar desde Exment** (instalar el controlador de PHP e instalar Exment) … «Configuración de Exment»

<figure class="dg" data-dg="sql_flow" role="group" aria-label="Orden para usar SQL Server">
<div class="dg-row">
<div class="dg-node c-blue h"><i class="dg-n corner">1</i><i class="dg-i i-download"></i><div class="dg-t"><b>Instalar SQL Server</b><small>Instalar también la herramienta de gestión (SSMS)</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue h"><i class="dg-n corner">2</i><i class="dg-i i-gear"></i><div class="dg-t"><b>Habilitar TCP/IP</b><small>En Windows</small><small>Reiniciar el servicio</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue h"><i class="dg-n corner">3</i><i class="dg-i i-data"></i><div class="dg-t"><b>Crear la base de datos y el usuario</b><small>Permitir también la autenticación de SQL Server</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-green h main"><i class="dg-n corner">4</i><i class="dg-i i-check"></i><div class="dg-t"><b>Comprobar la conexión</b><small>Iniciar sesión en SSMS con el usuario creado</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-amber h"><i class="dg-n corner">5</i><i class="dg-i i-puzzle"></i><div class="dg-t"><b>Configurar el controlador de PHP</b><small>Instalar también el ODBC Driver</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-violet h"><i class="dg-n corner">6</i><i class="dg-i i-box"></i><div class="dg-t"><b>Instalar Exment</b><small>Tipo de base de datos: SQL Server</small></div></div>
</div>
<figcaption>Compruebe en el paso 4 que puede conectar y pase después a la configuración de Exment</figcaption>
</figure>

## Configuración de SQL Server

### Instalación de SQL Server
1. Descargue SQL Server desde el siguiente sitio.  
※ Elija la edición según el uso, el tamaño del negocio, etc.  
[Descarga de SQL Server](https://www.microsoft.com/en-us/sql-server/sql-server-downloads)  

2. Ejecute el archivo descargado y siga con la instalación.  
![Instalación de SQL Server](../img/database/sqlserver1.png)  

3. La instalación termina.

### Instalación de SQL Server Management Studio (herramienta GUI)
SQL Server Management Studio es una herramienta para manejar SQL Server desde pantallas.

- Abra el siguiente sitio.  
En «Idiomas disponibles», haga clic en el idioma que quiera usar. Después, descargue e instale la herramienta.  
https://docs.microsoft.com/en-us/sql/ssms/download-sql-server-management-studio-ssms?view=sql-server-ver15#available-languages



### Configuración adicional (Windows)
※ Por ahora hemos comprobado que la siguiente configuración hace falta cuando SQL Server se instala en Windows.

1. En el menú Inicio de Windows, abra «Administrador de configuración de SQL Server».  
![Instalación de SQL Server](../img/database/sqlserver5.png)  

2. En el menú de la izquierda, haga clic en «Configuración de red de SQL Server» → «Protocolos de (nombre de la edición)». Después, haga clic con el botón derecho en «TCP/IP» y haga clic en «Habilitar».  
![Instalación de SQL Server](../img/database/sqlserver6.png)  
![Instalación de SQL Server](../img/database/sqlserver7.png)  
![Instalación de SQL Server](../img/database/sqlserver8.png)  

3. Haga clic en el botón del menú Inicio, escriba «Servicios» y ejecute la aplicación «Servicios» que aparece.  
![Instalación de SQL Server](../img/database/sqlserver11.png)  

4. En la lista de servicios, elija «SQL Server (nombre de la edición)» y haga clic en «Reiniciar el servicio».  
![Instalación de SQL Server](../img/database/sqlserver12.png)  


### Creación de la base de datos y alta del usuario
1. Ejecute «SQL Server Management Studio».  
![Instalación de SQL Server](../img/database/sqlserver13.png)  

2. Inicie sesión.  
![Instalación de SQL Server](../img/database/sqlserver14.png)  

#### Creación de la base de datos
1. En el menú de la izquierda, haga clic con el botón derecho en la carpeta «Bases de datos» y haga clic en «Nueva base de datos».  
![Instalación de SQL Server](../img/database/sqlserver15.png)  

2. Escriba el nombre de base de datos que quiera y haga clic en Aceptar.  
![Instalación de SQL Server](../img/database/sqlserver16.png)  

#### Alta del usuario
1. En el menú de la izquierda, haga clic con el botón derecho en «Seguridad» → «Inicios de sesión» y elija «Nuevo inicio de sesión».  
![Instalación de SQL Server](../img/database/sqlserver17.png)  

2. Escriba el nombre de inicio de sesión y la contraseña, y elija «Autenticación de SQL Server». Le recomendamos quitar la marca de «Directiva de contraseñas». (Siga la política de su empresa u organización.)  
![Instalación de SQL Server](../img/database/sqlserver18.png)    

3. Elija «Asignación de usuarios», arriba a la izquierda.  
En la lista de bases de datos de «Usuarios asignados a este inicio de sesión», elija la base de datos que acaba de crear.  
En «Pertenencia al rol de la base de datos», elija los siguientes.
   - db_backupoperator
   - db_ddladmin
   - db_datawriter
   - db_datareader
   - public
   - dbcreator (※ Se usa para la copia de seguridad y la restauración manuales de los datos. Márquelo si va a hacer la copia de seguridad y la restauración manuales de los datos.)

   ![Instalación de SQL Server](../img/database/sqlserver19.png)    

4. Cuando termine todo, haga clic en Aceptar.

#### Configuración del inicio de sesión del servidor
1. En el menú de la izquierda, haga clic con el botón derecho en el servidor, arriba a la izquierda, y elija «Propiedades».  
![Instalación de SQL Server](../img/database/sqlserver20.png) 

2. En el menú «Seguridad», elija «Modo de autenticación de Windows y SQL Server» en «Autenticación de servidor» y haga clic en Aceptar.

3. Haga clic en el botón del menú Inicio, escriba «Servicios» y ejecute la aplicación «Servicios» que aparece.  
![Instalación de SQL Server](../img/database/sqlserver11.png)  

4. En la aplicación «Servicios», elija otra vez «SQL Server (nombre de la edición)» y haga clic en «Reiniciar el servicio».  
![Instalación de SQL Server](../img/database/sqlserver12.png)  

#### Comprobación del puerto
- En «Administrador de configuración de SQL Server», haga clic con el botón derecho en «TCP/IP» y haga clic en «Propiedades».  
Después, abra la pestaña «Direcciones IP» y compruebe el valor de «Puertos dinámicos TCP», al final del todo. (Se usará después en la configuración de la base de datos de Exment.)  
![Instalación de SQL Server](../img/database/sqlserver9.png)  
![Instalación de SQL Server](../img/database/sqlserver_tcpip.png)  


## Comprobación de la conexión
Compruebe que se puede conectar a SQL Server.

1. Ejecute «SQL Server Management Studio».  
![Instalación de SQL Server](../img/database/sqlserver13.png)  

2. Inicie sesión con los siguientes datos.
    - Nombre del servidor: el nombre de servidor predeterminado
    - Autenticación: Autenticación de SQL Server
    - Nombre de usuario: el nombre de usuario del usuario creado
    - Contraseña: la contraseña del usuario creado

    ![Instalación de SQL Server](../img/database/sqlserver22.png)  

3. Compruebe que puede iniciar sesión con normalidad.  
Si la configuración no ha terminado bien, aparece un error.


## Configuración de Exment
Aquí se prepara el entorno y se hace la configuración para conectar a SQL Server desde Exment.

### Instalación del controlador
Instale el controlador (la pieza que conecta PHP con SQL Server). Los pasos son distintos según el sistema operativo del servidor donde está Exment.

#### Windows

<figure class="dg" data-dg="sql_driver" role="group" aria-label="Cómo leer el nombre del archivo del controlador">
<div class="dg-row">
<div class="dg-node c-violet h main"><i class="dg-i i-file"></i><div class="dg-t"><b>php_pdo_sqlsrv_<wbr>83_ts_x64.dll</b><small>Tres partes cambian según su PHP</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-blue"><i class="dg-i i-code"></i><div class="dg-t"><b>83</b><span class="dg-chips"><span>php -v</span></span><small>Versión de PHP</small><small>84 si es 8.4</small></div></div>
<div class="dg-node c-blue"><i class="dg-i i-code"></i><div class="dg-t"><b>ts</b><span class="dg-chips"><span>php -i</span></span><small>Ver el valor de Thread Safety</small><small>enabled: ts</small><small>disabled: nts</small></div></div>
<div class="dg-node c-blue"><i class="dg-i i-code"></i><div class="dg-t"><b>x64</b><span class="dg-chips"><span>php -v</span></span><small>x64 si aparece x64 en la primera línea</small><small>Si no, x86</small></div></div>
</div>
<figcaption>Use el archivo con el mismo nombre en los pasos 3 y 5 de abajo</figcaption>
</figure>

1. Ejecute el siguiente comando.  
En el resultado aparece una ruta de archivo. Anótela.

```
php -i | find "extension_dir"
# Ejemplo de resultado
extension_dir => C:\xampp\php\ext => C:\xampp\php\ext
```


2. Descargue desde el siguiente sitio el controlador para conectar PHP con Microsoft SQL Server.  
https://docs.microsoft.com/en-us/sql/connect/php/download-drivers-php-sql-server?view=sql-server-ver15  
Si usa PHP 8.3, descargue «Windows_5.13.3RTW.zip» de la [versión 5.13.3](https://github.com/microsoft/msphpsql/releases/tag/v5.13.3). La versión 5.14 y las posteriores son para PHP 8.4 o superior.

3. Descomprima el archivo ZIP descargado y copie el archivo dll que corresponde a su PHP en la carpeta anotada en el paso 1.  
El nombre del archivo dll tiene la forma `php_pdo_sqlsrv_83_ts_x64.dll`. Para saber cuál elegir, vea la explicación del paso 5.

4. Instale el [Microsoft ODBC Driver for SQL Server](https://learn.microsoft.com/es-es/sql/connect/odbc/download-odbc-driver-for-sql-server). El controlador de PHP lo usa para conectarse a SQL Server.

5. Abra el archivo php.ini y escriba el siguiente contenido al final del archivo.  
※ Cambie el nombre del archivo según las explicaciones de debajo del recuadro.

```
extension=php_pdo_sqlsrv_83_ts_x64.dll
```

- Parte «83»: la versión de PHP que usa. Si usa PHP 8.4, es 84
- Parte «ts»: ejecute el comando `php -i | find "Thread Safety"`. Escriba «ts» si aparece «enabled» y «nts» si aparece «disabled»
- Parte «x64»: si la primera línea del resultado del comando `php -v` contiene «x64», escriba «x64»; si no, escriba «x86»

6. Reinicie PHP. Con esto termina la configuración en Windows.


#### Linux

Siga los pasos de [esta página](https://docs.microsoft.com/en-us/sql/connect/php/installation-tutorial-linux-mac?view=sql-server-ver15) para instalar el controlador ODBC y el controlador de PHP en su sistema operativo.


### Configuración de Exment
- Instale Exment siguiendo los pasos en orden, a partir de [«Descarga y descompresión del zip» de la instalación fácil](/es/quickstart_easy?id=descarga-y-descompresión-del-zip).

- En la pantalla de configuración de la base de datos, escriba los siguientes valores.
    - Tipo de base de datos : SQL Server
    - Nombre de host : el nombre del servidor
    - Puerto : el número de puerto comprobado en la pantalla TCP/IP
    - Base de datos : el nombre de la base de datos creada
    - Nombre de usuario : el nombre de usuario creado
    - Contraseña : la contraseña del usuario creado
