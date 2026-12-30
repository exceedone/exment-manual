# Enlace con kintone (ExmentKintone, plugin oficial)
Este plugin importa a horas fijas los registros de una aplicación de kintone en una tabla de Exment (es un conector de la [Sincronización de datos](/es/sync)). También sirve para pasarse de kintone a Exment. Es gratuito.

Nota: está en preparación para su publicación (0.1.0). Cuando se publique, se podrá instalar como los demás plugins oficiales, desde "Plugins oficiales gratuitos (incluidos con Exment)" de la "Gestión de funciones" y desde [Releases de GitHub](https://github.com/exceedone/exment-plugins/releases) ([Lista de plugins oficiales y paquetes](/es/plugin_official)).

- Nombre: Exment Plugin kintone 連携. El nombre interno es `ExmentKintone`.
- Código fuente: [exceedone/exment-plugins (kintone)](https://github.com/exceedone/exment-plugins/tree/main/kintone)
- Está en desarrollo (0.1.0).

## Qué permite hacer
- Importa los registros de la aplicación en una tabla de Exment. Solo importa lo que cambió desde la vez anterior (por la fecha de actualización y el número de registro).
- Los archivos adjuntos pasan a ser archivos adjuntos de los datos. Los usuarios se hacen coincidir por el nombre de inicio de sesión (dirección de correo).
- En la pantalla del plugin se puede crear, a partir de la definición de la aplicación, una tabla de Exment (una columna por campo, opciones, obligatorios) y una asignación con la correspondencia de los campos ya hecha.

Lo que todavía no puede hacer: las tablas dentro de un registro (subtablas), los registros relacionados, la gestión de procesos, copiar las listas y los permisos, y enviar de Exment a kintone.

## Para qué empresas es adecuado
- Empresas que quieren sumar o mostrar los datos de kintone junto con otros datos de Exment.
- Empresas que se pasan de kintone a Exment y quieren trasladar los datos.

## Qué se sincroniza y en qué dirección
| kintone | Dirección | Exment |
| --- | --- | --- |
| Registros de la aplicación | → | Filas de la tabla elegida |
| Archivos adjuntos | → | Archivos adjuntos de la fila |
| Usuarios (nombre de inicio de sesión) | → | Columnas de usuario (se hacen coincidir por la dirección de correo; si no existe, se deja vacío) |

No se escribe nada de Exment a kintone.

## Requisitos
- Exment 7.3.0 o superior. "Sincronización de datos" activada en Gestión de funciones.
- Que el servidor pueda conectar por https con el subdominio de kintone.

## Configuración
1. Instale el plugin y active "Sincronización de datos" en "Configuración de administración" → "Gestión de funciones".
2. Cree una conexión en "Sincronización de datos" → "kintone". Escriba el subdominio, el ID de la aplicación y un token de API (uno por aplicación, separados por comas) o el nombre de inicio de sesión y la contraseña de un usuario, y pulse [Prueba de conexión].
3. En la pantalla de este plugin (`/plugins/exment_kintone`), cree una tabla a partir de la aplicación, o añada en "Sincronización de datos" una asignación a una tabla que ya existe. Las asignaciones creadas con el plugin tienen la sincronización automática desactivada.
4. [Ejecución de prueba] → [Sincronizar ahora] → active la sincronización automática de la asignación.

## Intervalo, conflictos, eliminaciones y cómo detenerla
Sigue las reglas de la sincronización de datos ([Sincronización de datos](/es/sync)).
- El intervalo es "Cada ○ minutos" de la asignación. Para ejecutarla en el momento, [Sincronizar ahora].
- Los registros eliminados en kintone, según la configuración de la asignación, solo se marcan o también se eliminan en Exment (a la papelera).
- Para detenerla, desactive la sincronización automática de la asignación. Los resultados y los errores se ven en la pantalla de sincronización de datos.

## Claves y permisos
- El token de API necesita el permiso "Ver registros" de esa aplicación.
- Exment guarda cifrado el valor de las claves y no lo muestra en la pantalla ni en los registros.

## Preguntas frecuentes
| Problema | Dónde mirar |
| --- | --- |
| No se puede conectar | El subdominio, el ID de la aplicación y el token de API. Si el servidor puede conectar por https con kintone |
| La columna de usuario queda vacía | Si en Exment hay un usuario con el mismo nombre de inicio de sesión (dirección de correo) de kintone |
| No se importan las subtablas | Todavía no se puede |

## Temas relacionados
- [Sincronización de datos](/es/sync)
- [Lista de plugins oficiales y paquetes](/es/plugin_official)
