# Activar la caché
Guarda los datos maestros, como la configuración, en una caché (un mecanismo que guarda los datos por un tiempo y los vuelve a usar a partir de la siguiente vez).  
Como baja el número de accesos a la base de datos, en algunos entornos Exment puede ir más rápido.

Se guardan en la caché, principalmente, los siguientes datos.

- Configuración del sistema
- Tablas personalizadas
- Columnas personalizadas
- Configuración de formularios
- Configuración de vistas
- Configuración del flujo de trabajo
- Si se puede conectar o no a la base de datos
- Otra información maestra

### Pasos de configuración 
- Añada el siguiente contenido al archivo .env y guarde.

~~~
EXMENT_USE_CACHE=true
~~~

- Ejecute `php artisan config:cache` en la carpeta de Exment. Hasta entonces, el cambio no se aplica. Para más detalles, consulte [Aplicar el cambio](/es/config?id=Aplicar-el-cambio).

### Si quiere eliminar la caché 
- La caché se actualiza periódicamente. Si quiere eliminarla enseguida, ejecute el siguiente comando.

~~~
php artisan cache:clear
~~~

- Desde v7.2.3 también se puede usar «php artisan exment:cache-clear», que elimina solo la caché de Exment. Ejecute este comando si Exment funciona en varios servidores o si la base de datos se ha modificado desde fuera de Exment. Se renueva la caché de todos los servidores.


[←Volver a la lista de configuración adicional](/es/quickstart_more)
