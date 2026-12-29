# Cambiar los valores de PHP

Estos son los pasos para cambiar los valores de configuración de PHP. Se pueden cambiar estos 5.

| Ajuste | Qué pasa al cambiarlo |
| ---- | ---- |
| Cambiar el tamaño máximo de subida de archivos | Cambia el tamaño de los archivos que se pueden subir desde la pantalla |
| Cambiar la cantidad de memoria | Cambia la cantidad de memoria que usa Exment (PHP) |
| Cambiar el tiempo de espera | Los procesos largos se interrumpen con menos facilidad |
| Número máximo de campos en un POST | Se pueden guardar también las pantallas con muchos campos |
| Número de archivos por guardado | Se guardan todos los archivos también en los formularios con muchos archivos |

Para saber cómo cambiarlos, vea «[Método de configuración](/es/additional_php_ini?id=Método-de-configuración)» más abajo.


<figure class="dg" data-dg="phpini_which" role="group" aria-label="Elegir el ajuste según el problema">
<div class="dg-row">
<div class="dg-node c-amber h"><i class="dg-i i-upload"></i><div class="dg-t"><b>No se pueden subir archivos grandes</b><span class="dg-chips"><span>upload_max_filesize y post_max_size</span></span><small>El límite de un archivo y el de todo el envío</small></div></div>
<div class="dg-node c-amber h"><i class="dg-i i-clock"></i><div class="dg-t"><b>Una importación o una copia se interrumpe a medias</b><span class="dg-chips"><span>max_execution_time</span></span><small>El tiempo hasta que se corta un proceso</small></div></div>
</div>
<div class="dg-row">
<div class="dg-node c-amber h"><i class="dg-i i-form"></i><div class="dg-t"><b>Una pantalla con muchos campos no se guarda bien</b><span class="dg-chips"><span>max_input_vars</span></span><small>El número de campos que se pueden enviar de una vez</small></div></div>
<div class="dg-node c-amber h"><i class="dg-i i-file"></i><div class="dg-t"><b>De muchos archivos adjuntos, algunos no se guardan</b><span class="dg-chips"><span>max_file_uploads</span></span><small>El número de archivos por guardado. Por defecto es 20</small></div></div>
</div>
<div class="dg-row">
<div class="dg-node c-amber h"><i class="dg-i i-server"></i><div class="dg-t"><b>Quiere que PHP use más memoria</b><span class="dg-chips"><span>memory_limit</span></span><small>Un valor demasiado grande puede afectar al servidor</small></div></div>
</div>
<figcaption>Cambie solo el ajuste que corresponde al problema. Después, reinicie el servidor</figcaption>
</figure>

#### Cambiar el tamaño máximo de subida de archivos
Exment tiene una función para subir archivos desde la pantalla.  
El tamaño de los archivos que se pueden subir tiene un límite en cada servidor.  
(El límite inicial depende del servidor donde se instaló)  

#### Cambiar la cantidad de memoria
Cambia la cantidad de memoria que usa Exment (PHP).  
Con más memoria, los procesos son más rápidos y cambia lo que se puede ejecutar de una vez. Pero si es demasiado grande, puede afectar al funcionamiento del servidor.

#### Cambiar el tiempo de espera
Cambia el tiempo de espera de PHP (el tiempo hasta que se corta un proceso).  
Con un tiempo más largo, las funciones que tardan, como la importación, la exportación o la copia de seguridad, se ejecutan con más seguridad.  
※En las funciones que tardan, el código de Exment ya incluye desde el principio un proceso que alarga el tiempo de espera. Pero en algunos entornos ese proceso no tiene efecto. Haga este ajuste cuando el tiempo de espera se agote a menudo.

#### Número máximo de campos en un POST
Decide el número máximo de campos que se pueden enviar en un POST (desde la pantalla).  
En una pantalla de entrada de datos, si el número de campos supera el límite, puede que no funcione bien.  
※Sobre todo en las pantallas siguientes puede aparecer un error porque el límite no es suficiente.  

- En la configuración de uso del flujo de trabajo, cuando hay muchas tablas o muchos flujos de trabajo
- En la pantalla Configuración del formulario personalizado, cuando hay muchísimos campos de columnas que registrar
- En la pantalla de entrada de datos personalizados, cuando hay muchísimos campos

#### Número de archivos por guardado
Decide cuántos archivos se pueden enviar al guardar una vez (`max_file_uploads`).
El valor por defecto de PHP es 20. Si al guardar se envían más de 20 archivos, PHP no acepta los archivos a partir del 21.º y no se guardan.
Si adjunta muchos archivos de una vez en un formulario con muchas columnas de archivo, o con muchas filas de detalle (tabla hija) que tienen archivos, aumente este valor (por ejemplo, 100).
※Los archivos que se envían al guardar una vez deben caber, en total, en el `post_max_size` de «Cambiar el tamaño máximo de subida de archivos».




## Método de configuración
Configure con el método 1 o con el método 2.


<figure class="dg" data-dg="phpini_way" role="group" aria-label="Cómo elegir el método">
<div class="dg-row">
<div class="dg-group c-green"><div class="dg-title"><i class="dg-i i-file"></i>Método 1: php.ini</div>
<div class="dg-node c-green main"><i class="dg-i i-server"></i><div class="dg-t"><b>Modificar el archivo de configuración de PHP</b><small>Use este en un servidor con PHP-FPM o similar</small></div></div>
</div>
<div class="dg-group c-gray"><div class="dg-title"><i class="dg-i i-file"></i>Método 2: public/.htaccess</div>
<div class="dg-node c-gray"><i class="dg-i i-server"></i><div class="dg-t"><b>Solo cuando Apache ejecuta PHP como módulo</b><small>Con mod_php</small></div></div>
<div class="dg-node c-red"><i class="dg-i i-warn"></i><div class="dg-t"><b>Con PHP-FPM o similar puede producirse un error 500</b><span class="dg-chips"><span>Evitar</span></span><small>Elimine las líneas añadidas para volver atrás</small></div></div>
</div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-blue h main"><i class="dg-i i-update"></i><div class="dg-t"><b>Reiniciar el servidor</b><small>El último paso con los dos métodos</small></div></div>
</div>
<figcaption>Use uno de los dos métodos</figcaption>
</figure>

### Método 1: modificar php.ini

1. Abra el archivo «php.ini» que está en la carpeta donde se instaló PHP. ※El lugar del archivo php.ini depende del entorno.

2. Corrija los valores siguientes del archivo php.ini. ※Muchas veces ya hay un número; cámbielo.

~~~
; Cambiar el tamaño máximo de subida de archivos
;Tamaño máximo permitido para los datos de POST
post_max_size=20M
;Tamaño máximo permitido para la subida de un archivo
upload_max_filesize=20M


; Cambiar la cantidad de memoria
; Para cambiar a 512M
memory_limit=512M


; Cambiar el tiempo de espera
;Para cambiar a 240 segundos
max_execution_time=240


; Cambiar el número de archivos por guardado
;Para cambiar a 100
max_file_uploads=100


; Cambiar el número máximo de campos en un POST
;Para cambiar a 10000
max_input_vars=10000
~~~

`memory_limit=-1` y `max_execution_time=0` significan «sin límite». No lo recomendamos, porque un solo proceso podría detener todo el servidor.

3. Reinicie el servidor.


### Método 2: modificar el archivo .htaccess
Este método solo sirve cuando Apache ejecuta PHP como módulo (mod_php). En un servidor que usa PHP-FPM o similar puede producirse un error 500; en ese caso use el método 1. Si aparece un error 500, elimine las líneas añadidas.

1. Abra el archivo «public/.htaccess» de la carpeta donde se instaló Exment.

2. Añada los valores siguientes.

~~~
### Cambiar el tamaño máximo de subida de archivos
#Tamaño máximo permitido para los datos de POST
php_value post_max_size 20M
#Tamaño máximo permitido para la subida de un archivo
php_value upload_max_filesize 20M


### Cambiar la cantidad de memoria
# Para cambiar a 512M
php_value memory_limit 512M


### Cambiar el tiempo de espera
#Para cambiar a 240 segundos
php_value max_execution_time 240


### Cambiar el número de archivos por guardado
#Para cambiar a 100
php_value max_file_uploads 100


### Cambiar el número máximo de campos en un POST
#Para cambiar a 10000
php_value max_input_vars 10000
~~~

3. Reinicie el servidor.

## Configuración recomendada para producción

En el php.ini de un servidor de producción, establezca el siguiente valor (el php.ini para producción que incluye PHP, php.ini-production, ya lo tiene).

~~~
zend.exception_ignore_args = On
~~~

Así, el registro de errores (trazas de pila) no contiene los valores pasados a las funciones, como las contraseñas.

[← Volver a la lista de ajustes adicionales](/es/quickstart_more)
