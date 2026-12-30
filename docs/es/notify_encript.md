# Cifrado de los archivos adjuntos de las notificaciones
En las notificaciones por correo se pueden adjuntar archivos.  
Con esta configuración, el sistema cifra esos archivos adjuntos automáticamente antes de enviarlos (se convierten en un archivo zip cifrado).

La configuración tiene estos 2 pasos.

1. Añadir 1 línea a `.env` (igual en Windows y en Linux)
2. Instalar en el servidor un programa que cree archivos zip (es distinto en Windows y en Linux)

## Común para Windows y Linux

- Añada el siguiente contenido a `.env`.

~~~
EXMENT_ARCHIVE_MAIL_ATTACHMENT=1
~~~

## Windows
- Para crear archivos zip cifrados, instale 7-zip.  
[7-Zip](https://www.7-zip.org/)
- Si instaló 7-Zip en una ubicación distinta de «C:\Program Files\7-Zip», indique en `EXMENT_7ZIP_DIR` de `.env` la carpeta que contiene 7z.exe.

## Linux
- Instale zip con el comando de paquetes del sistema operativo, por ejemplo yum.

~~~
# En el caso de CentOS
yum install zip
~~~

## Aplicar el cambio
- Después de cambiar `.env`, ejecute `php artisan config:cache` ([Aplicar el cambio](/es/config?id=Aplicar-el-cambio)).

Con esto, la configuración ha terminado.
