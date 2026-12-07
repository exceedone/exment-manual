# Gestión de activos (Exment Plugin Assets)
Un plugin oficial que, sobre las tablas del paquete de activos tal como están, permite manejar en una sola aplicación el número de activos, el préstamo y la devolución, el inventario (QR) y los plazos de mantenimiento. Los datos se quedan en tablas normales de Exment, así que los campos, las vistas, los permisos y la API se pueden usar tal cual.

## Instalación
Nota: está en preparación para su publicación (0.1.0). Cuando se publique, se podrá instalar como los demás plugins oficiales, desde "Plugins oficiales gratuitos (incluidos con Exment)" de la "Gestión de funciones" y desde [Releases de GitHub](https://github.com/exceedone/exment-plugins/releases) ([Plugins oficiales](/es/plugin_official)).

1. Instale el "Paquete de activos" de las plantillas (Configuración de administración → "Plantilla"). Añada a los gestores de activos al grupo de roles "Gestores de activos" y a los usuarios a "Usuarios de activos".
2. Instale el plugin y active "App de activos" en Configuración de administración → "Gestión de funciones" (al principio está desactivada).
3. Cuando un administrador abre el inicio de la aplicación, aparecen los grupos de roles del paquete que aún no tienen permiso y el botón "Dar el permiso a estos grupos de roles" (solo para administradores). Al pulsarlo y confirmarlo, las personas de esos grupos de roles pueden usar la aplicación, y queda en el registro de operaciones. Para cambiarlo después, use la pantalla de grupos de roles. Solo con abrirla, los permisos no cambian.

![Botón de permisos](../img/plugin_apps/requests_r5-access-button.png)

## Inicio
Muestra el número de activos (sin los dados de baja), el número por estado, los préstamos que pasaron el día de devolución, los préstamos que se devuelven en 7 días, los plazos de mantenimiento (en 30 días) y lo que usted tiene prestado. Las cifras solo cuentan las filas que esa persona puede ver.

![Inicio](../img/plugin_apps/assets_1-home.png)

## Préstamo y devolución
Busque por número o nombre de activo los activos que se pueden prestar (en almacén, en uso), escriba el prestatario y la fecha prevista de devolución, y préstelo. El activo pasa a "Prestado" y su "Usuario" pasa a ser el prestatario. La devolución se hace con un solo botón y el activo vuelve a "En almacén". Solo pueden prestar y devolver las personas que pueden modificar tanto la tabla de activos como la de préstamos.

![Préstamo y devolución](../img/plugin_apps/assets_2-lend-return.png)

## Inventario
Empiece un inventario y, escribiendo el número de activo o leyendo la etiqueta QR o el código de barras, registre "Encontrado, Faltante, Dañado". En el móvil, use "Leer con la cámara" (en los navegadores compatibles) o registre desde la página del activo que se abre al leer la etiqueta QR con la cámara del móvil. Al final, con "Registrar el resto como no encontrado" puede registrar todos los demás de una vez.

![Inventario](../img/plugin_apps/assets_5-stocktake.png)

## Etiquetas QR
Imprime etiquetas con el QR que abre la página del activo, el número de activo y el nombre, hasta 200 por vez.

![Etiquetas QR](../img/plugin_apps/assets_7-labels.png)

## Plazos de mantenimiento
El paquete de activos no tiene una columna de mantenimiento. Cuando un administrador pulsa "Añadir la columna «Próximo mantenimiento»" en el inicio, se añade una columna de fecha a los activos (si ya hay una columna con el mismo nombre, se usa esa).
