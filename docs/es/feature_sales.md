# Ventas (CRM / SFA)
Una función que añade de una vez las tablas, vistas, el panel, el menú y más para gestionar clientes, oportunidades, presupuestos, contratos y actividades. Es una fila de la [Gestión de funciones](/es/feature).

※Esta función se puede usar desde Exment v7.3.0.  
※Al principio está en «no usar». Al ponerla en «usar», se crea en el sitio lo que aparece en «Lo que añade».

## Ponerla en «usar»
De una de estas dos maneras:

- **En la Gestión de funciones**: inicie sesión como administrador del sistema y abra «Configuración de administración» → «[Gestión de funciones](/es/feature)». Ponga «Ventas (CRM / SFA)» de «Funciones de Exment» en «usar» y guarde.
- **En la pantalla de configuración inicial**: en la [pantalla de configuración inicial](/es/first_setting) de una instalación nueva, marque «¿Usar Ventas (CRM / SFA)?» en «Usar desde el principio», dentro de «Funciones». Se añade después de guardar la configuración inicial. También puede ponerla en «usar» más tarde en la Gestión de funciones.

Al terminar, aparece un mensaje de que se añadieron las tablas, vistas, el panel, el menú, etc.  
Después, añada los usuarios al grupo de roles «Ventas» en la pantalla de [grupos de roles](/es/role_group).

※Quién puede usarla no se decide en la Gestión de funciones, sino con el grupo de roles «Ventas» (los permisos de las tablas).  
※El menú que añade se puede mover o quitar en la pantalla del menú.

## Lo que añade

### Tablas
| Tabla | Nombre de tabla | Columnas principales |
| --- | --- | --- |
| Clientes | `sales_customer` | Cliente, tipo (prospecto, cliente, antiguo cliente), dirección, teléfono, correo, sitio web, responsable |
| Contactos del cliente | `sales_customer_contact` | Nombre, departamento, cargo, teléfono, correo (líneas de un cliente) |
| Oportunidades | `sales_deal` | Oportunidad, cliente, etapa, importe previsto, fecha prevista de cierre, probabilidad, responsable |
| Presupuestos | `sales_quote` | Asunto, cliente, oportunidad, fecha del presupuesto, válido hasta, total |
| Líneas de presupuesto | `sales_quote_detail` | Artículo, cantidad, unidad, precio unitario, importe (líneas de un presupuesto) |
| Contratos | `sales_contract` | Contrato, cliente, oportunidad, fecha del contrato, inicio, fin, renovación automática, importe, documento del contrato |
| Actividades | `sales_activity` | Tipo (visita, llamada, correo, próximo paso), asunto, fecha y hora, cliente, oportunidad, responsable (al principio, el usuario que ha iniciado sesión), notas |

### Vistas
- **Kanban por etapa** (oportunidades): una [vista Kanban](/es/view_kanban) de las oportunidades por etapa, con la suma de los importes previstos de cada etapa. Al mover una tarjeta, cambia su etapa.
- Las vistas que usa el panel (sus 5 cuadros, abajo)

### Panel de ventas
Como primer elemento del menú «Ventas y clientes» se añade el «Panel de ventas». Muestra:

- Pedidos previstos por mes (gráfico de barras)
- Oportunidades abiertas por responsable: número e importes previstos
- Actividades de este mes
- Presupuestos que vencen pronto (14 días)
- Contratos que terminan pronto (30 días)

### Menú
El menú «Ventas y clientes», con el panel de ventas, clientes, oportunidades, presupuestos, contratos y actividades. El panel de ventas va primero. Se puede mover o quitar en la pantalla del [menú](/es/menu).  
※El nombre interno del panel es `exment_sales_dashboard`; se crea aparte de un panel propio del sitio llamado `sales_dashboard`.  
※Si el sitio apuntó el elemento «Panel de ventas» del menú a otro panel, al instalar de nuevo vuelve a apuntar al panel de ventas (un enlace cambiado a algo que no es un panel se queda).

### Notificación
«Contrato por vencer (30 días antes)»: a las 9:00, 30 días antes de la fecha de fin de un contrato, el usuario que creó el contrato y los usuarios que pueden verlo reciben una notificación en Exment. Los días y demás se cambian en la pantalla de [notificaciones](/es/notify).

### Grupo de roles «Ventas»
Un grupo de roles que puede ver, crear y editar todos los datos de las 7 tablas de arriba. Añada los usuarios a él.

## Notas
- **Si falla a medias**: lo que se creó se queda. Aparece un mensaje y la fila vuelve a «no usar». Si la pone otra vez en «usar» y guarda, solo se crea lo que falta (también las partes que faltan de una vista o del panel hechos a medias). Si falla en la pantalla de configuración inicial, la configuración inicial termina igualmente; póngala en «usar» más tarde en la Gestión de funciones.
- **Si se detuvo a medias estando en «usar»** (por ejemplo, por tiempo de espera): mientras falte una tabla o el panel, la fila de la Gestión de funciones dice «Falta parte de lo que añade (una tabla o el panel). Al guardar, se añade lo que falta.» Al guardar, se añade lo que falta. Si eso falla, la fila sigue en «usar»; el siguiente guardado lo vuelve a intentar.
- **Por muchas veces que la ponga en «usar»**, nada se crea dos veces. Lo que cambió el sitio (nombres de tablas y vistas, etiquetas, los días de la notificación, el grupo de roles, el menú) se queda como está.
- **Lo que borró no vuelve al guardar**: después de una instalación completa, las tablas, vistas, paneles y menús que el sitio borró a propósito no se vuelven a crear al guardar la Gestión de funciones. Si pone la fila en «no usar» (guardar) y otra vez en «usar» (guardar), se vuelve a crear lo que falta, también lo borrado.
- **«No usar» no borra ni oculta nada**: las tablas, los datos, las vistas, el panel, el menú, la notificación y el grupo de roles se quedan, y el menú sigue apareciendo. Si deja de usarla, quítela del [menú](/es/menu) o quite los usuarios del grupo de roles.
- **Si el sitio tiene tablas con los mismos nombres**: si el sitio ya tiene tablas propias con los mismos nombres que las de ventas (`sales_customer`, `sales_deal` y las demás que empiezan por `sales_`), no se crea una tabla nueva; se añaden a esas tablas las columnas que faltan. Sus columnas y datos se quedan como están.
- **Sitios que instalaron la antigua plantilla de ventas**: en un sitio que instaló la antigua [plantilla](/es/template) «Sales pack» (営業パック), solo se añade lo que falta, como arriba. La columna de la etapa de las oportunidades conserva su nombre antiguo (en japonés 「状態」; en una instalación nueva 「段階」). Si quiere cambiarlo, use la pantalla de [columnas personalizadas](/es/column).

## Introducir las líneas de un programa de facturas
La página de «Programas de facturas» no muestra un lugar para las líneas. Introdúzcalas así:

1. Abra «Ventas y clientes» > «Programas de facturas» en el menú y pulse «Nuevo». Introduzca «Nombre del programa», «Cliente» y «Fecha de inicio», compruebe «Día de factura» y «Cada cuántos meses», y guarde.
2. En la lista, abra los detalles de ese programa. Pulse «Buscar datos relacionados», arriba a la derecha.
3. Pulse el «+» azul a la derecha de «Líneas de los programas de facturas».
4. En «Programas de facturas», arriba del todo, elija el nombre del programa creado en el paso 1.
5. Introduzca «Descripción», «Cantidad» y «Precio unitario». «Importe» se rellena automáticamente. Compruebe «Tipo impositivo» y pulse «Guardar».
6. Si hay más de una línea, repita los pasos 3 a 5.

**Introduzca las líneas justo después de guardar el programa.** Sin líneas, el día en que se crea la factura se crea como borrador una factura de 0, que además consume un número de factura (no se envía automáticamente). La factura se crea tantos días antes de la fecha de factura como indique «Crear cuántos días antes» (con 0, en la propia fecha). Revise las líneas antes de ese día.

Las personas del grupo de roles «Ventas» pueden hacer todos estos pasos. En un sitio en el que usted asigna los permisos, hacen falta el permiso para editar «Programas de facturas» y «Líneas de los programas de facturas» y el de ver «Clientes». A quien no tiene permiso para las líneas no se le muestra «Buscar datos relacionados». Si la persona que creó el programa no puede crear facturas, no se crea ninguna factura y esa persona recibe un aviso.

Las líneas introducidas se ven en la página «Buscar datos relacionados» del paso 2. El campo del paso 4 está vacío al abrirse: un «Nombre del programa» claro ayuda a elegir el correcto.

## Bloquearla en el servidor
Con `sales` en `EXMENT_FEATURES_LOCKED` del `.env` del servidor, esta función queda en «no usar» y tampoco aparece en la pantalla de configuración inicial. Vea [Fijar con la configuración del servidor](/es/feature?id=Fijar-con-la-configuración-del-servidor).

## Totales y números: qué hay que tener en cuenta
Esto ocurre en las versiones hasta la v7.3.23. Hasta que se publique la versión corregida, haga lo siguiente.

- **Presupuestos, pedidos, albaranes y facturas con solo un total escrito a mano y sin líneas, o con importes vacíos o de 0 en todas ellas (desde la v7.3.0):** al guardarlos la próxima vez, el total pasa a 0 (también si solo se cambia la nota). Introduzca antes una línea: cualquier nombre de artículo (por ejemplo, «Conjunto»), cantidad 1, el subtotal anterior (sin impuestos) como precio unitario y el tipo de impuesto anterior; después, compruebe el total (puede diferir en 1 yen). Use el total como precio unitario con el tipo «0 % (exento)» solo si la operación no lleva impuestos (si no, el impuesto del documento impreso es 0 y la factura es incorrecta).
- **Documentos con líneas cuyo total se cambió a mano (desde la v7.3.0):** al guardarlos la próxima vez, el total vuelve al importe calculado a partir de las líneas. El total del documento impreso y del correo es el calculado incluso antes de guardar. Introduzca los descuentos y similares como una línea.
- **Sitios que vienen de la 7.2 o anteriores y usan los presupuestos de la plantilla de ventas:** si el total escrito a mano no coincide con el de las líneas, al guardar se sustituye por el calculado a partir de las líneas (con impuestos si hay tipo de impuesto; un tipo vacío cuenta como 0 %). La actualización por sí sola no cambia nada. Si quiere conservar un importe, anótelo antes de guardar.
- **Ver el total que tenía antes:** abra el documento y pulse una fecha anterior en «Historial de actualizaciones», abajo. A veces se puede ver ahí. Corrija las líneas para que den ese importe. No use «Restaurar esta revisión» (también se deshacen todos los cambios posteriores).
- **Presupuestos, pedidos, albaranes y facturas restaurados de la papelera:** si las líneas tienen importes, el total pasa a 0. Abra el documento y guárdelo una vez: el total se calcula de nuevo a partir de las líneas (un total corregido a mano no vuelve). Si no hay líneas, el total sigue ahí, pero pasa a 0 la próxima vez que se guarde: introduzca una línea antes de guardar. Si los importes de todas las líneas están vacíos o son 0, el total pasa a 0 y no vuelve al guardar.
- **Documentos con número automático, como presupuestos y facturas:** cuando varias personas guardan al mismo tiempo, alguno puede quedar sin número (sobre todo a principios de mes). Mire en la lista si hay documentos sin número (en las facturas: abra «Filtrar», marque «Vacío» en «N.º de factura» y pulse «Buscar»). Abra ese documento y guárdelo: recibe el número siguiente del mes de su fecha (el orden de los números deja de coincidir con el orden de creación).
- **Sitios cuya columna de precio unitario en las líneas admite decimales:** el precio unitario se redondea a yenes enteros antes de multiplicarlo por la cantidad, por lo que el importe puede ser incorrecto (por ejemplo, 10,5 yenes × 100 da 1100 yenes). Compruebe los importes de las líneas (también en las facturas creadas por los «Programas de facturas»). No ocurre en los sitios cuyos precios unitarios son solo números enteros (la configuración inicial). Está previsto corregirlo en una versión posterior.

## Comprobar las facturas «Con impuestos»
De la v7.3.0 a la v7.3.21, cuando «Impuestos» de una factura estaba en «Con impuestos», el impuesto se sumaba otra vez en los importes del documento impreso y del correo (el total de la pantalla es correcto). **Está corregido en la v7.3.22. Después de actualizar, puede usar «Con impuestos» sin cambios.** Compruebe los importes de las facturas «Con impuestos» ya enviadas como se explica abajo (también las creadas cada mes por los «Programas de facturas»). Si en el diseño del documento se escribió a mano sin impuestos (`exclusive`), esa configuración se sigue usando después de la actualización.

Ejemplos: 11 000 en la pantalla y 12 100 en el papel (10 %), 10 800 y 11 664 (8 %), 16 000 y 17 100 (líneas con 10 % y 0 %).

### Hacer las facturas «Sin impuestos»
Esto es para las versiones hasta la v7.3.21, mientras aún no pueda actualizar. A partir de la v7.3.22 no hace falta.

- Cambie «Impuestos» a «Sin impuestos» y **corrija también los precios unitarios a los precios sin impuestos** (ejemplo: precio unitario 11 000 → 10 000). Si solo cambia a «Sin impuestos», el total de la pantalla también queda demasiado alto.
- Deje como están los precios unitarios de las líneas con «0 % (exento)».
- Con algunos importes, «Sin impuestos» se desvía en 1 yen y no se puede obtener el mismo total (por ejemplo, 1000 yenes con un 10 % incluido). En ese caso, espere a instalar la versión corregida o haga la factura de otra manera.

### Buscar las facturas «Con impuestos»
No se pueden buscar con «Filtrar» de la lista. (La cuota del impuesto se llama «Impuesto». Busque la columna cuyos valores son «Con impuestos» y «Sin impuestos».)

- **Si son pocas:** muestre la columna en una vista (hace falta el permiso para crear vistas).
    1. En la lista de facturas, abra el menú de la vista, arriba a la derecha → «Abrir configuración» → «Duplicar la vista actual».
    2. Escriba un nombre en «Nombre visible de la vista». En «Seleccionar columnas de la vista», pulse «Nuevo», elija «Impuestos» y pulse «Guardar».
    3. La lista muestra entonces «Con impuestos» o «Sin impuestos» en cada factura.
- **Si son muchas:** «Importar/Exportar» → «Exportar (todas las columnas del sistema y personalizadas)» → «Todas». En el archivo, busque el valor `inclusive` en la columna `value.price_mode` («Impuestos» en la segunda línea). Con CSV, abra el archivo `sales_invoice.csv` del zip.

### Ver si el importe era incorrecto
- Abra una factura «Con impuestos» y compare «Total (imp. incl.)» de la pantalla con el total del PDF que envió (está entre los archivos adjuntos de la factura). Si son distintos, el importe enviado era incorrecto.
- No compare con una vista previa o impresión nueva, sino con el PDF que envió.
- Una factura modificada después de emitirla también tiene otro importe. Consulte en «Historial de actualizaciones» el total que tenía al emitirla.
- Las facturas que solo tienen líneas con «0 % (exento)» y aquellas cuyo diseño de documento está configurado con impuestos incluidos muestran los importes correctos (la pantalla y el PDF coinciden).

Si el importe enviado era incorrecto, comunique al destinatario el importe correcto. Corregir la factura no cambia el PDF que envió. Corrija la factura como se explica arriba, emítala de nuevo con «Documentos» → «Emitir y guardar como adjunto» y envíe el PDF nuevo. Los enlaces de recepción creados antes siguen mostrando el importe anterior, aunque corrija la factura o la emita de nuevo. Deténgalos con «Detener el enlace» en la pantalla «Enviar por correo» y envíe un enlace nuevo. A partir de la v7.3.22, deje la factura en «Con impuestos» y vuelva a emitirla sin cambiarla a «Sin impuestos».

## Temas relacionados
- [Gestión de funciones](/es/feature)
- [Grupos de roles y configuración de permisos](/es/role_group)
- [Vista Kanban](/es/view_kanban)
- [Panel](/es/dashboard)
- [Menú](/es/menu)
- [Notificaciones](/es/notify)
