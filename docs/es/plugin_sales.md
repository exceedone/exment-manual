# Documentos comerciales (ExmentSales, plugin oficial)
"Documentos" es una pantalla para crear presupuestos, confirmaciones de pedido, albaranes, facturas y recibos. Se escribe a la izquierda y se crea viendo en el momento la página A4 a la derecha. Los datos se guardan en las tablas del paquete de ventas de Exment, así que las listas normales, la API, la búsqueda, los permisos y el flujo de trabajo se pueden usar tal cual. Es gratuito.  
Esta página es para los administradores del sistema que instalan y configuran la pantalla de documentos, y para las personas que crean documentos cada día.

Nota: está en preparación para su publicación (0.1.0). Cuando se publique, se podrá instalar como los demás plugins oficiales, desde "Plugins oficiales gratuitos (incluidos con Exment)" de la "Gestión de funciones" y desde [Releases de GitHub](https://github.com/exceedone/exment-plugins/releases) ([Lista de plugins oficiales y paquetes](/es/plugin_official)).

- Código fuente y explicación: [exceedone/exment-plugins (sales)](https://github.com/exceedone/exment-plugins/tree/main/sales)
- Nombre: Exment Plugin Sales（帳票）. El nombre interno es `ExmentSales` y la URL es `/plugins/exment_sales`.
- Está en desarrollo. Por ahora tiene la pantalla de crear y corregir, y la lista de los documentos recientes.

## Qué permite hacer
| Función | Qué permite hacer |
| --- | --- |
| Entrada a la izquierda, A4 a la derecha | Cada vez que escribe, aparece a la derecha la página A4 dibujada con el diseño de documentos de Exment (no se guarda). En el móvil se cambia con las pestañas "Entrada" y "Vista previa" |
| Líneas | Al escribir descripción, cantidad, unidad, precio unitario y tipo impositivo, el importe (cantidad × precio unitario, sin fracciones de yen) se calcula en el momento. Si elige "De los artículos", se ponen el código, la descripción, la unidad, el precio unitario y el tipo impositivo |
| Subtotal, impuesto y total | Se redondea hacia abajo una sola vez por tipo impositivo. Es la misma cifra que Exment escribe al guardar, así que no cambia entre antes y después de guardar |
| Sencillo / Más | Al principio está en "Sencillo". Con "Más" aparecen el artículo, el código, el tipo de línea, la nota de la línea, la oportunidad, el estado, etc. |
| Número y vencimiento | El número lo decide Exment al guardar (por ejemplo, INV-202612-0001). Si guarda una factura con el vencimiento vacío, se pone según el día de cierre y las condiciones de pago del cliente (si no las hay, fin del mes siguiente) |
| Comprobar los datos de su empresa | Si faltan datos de su empresa que el documento necesita (en una factura, el número de registro, la cuenta para transferencias, etc.), aparece ▲ |
| Crear también la factura | Desde un presupuesto, una confirmación de pedido o un albarán, crea y abre una factura con el mismo cliente, asunto, nota y líneas |
| PDF | Después de guardar, con "PDF" arriba se abre el PDF de ese documento |

## Para qué empresas
- Empresas que hacen los presupuestos y las facturas en Excel o Word y no quieren equivocarse con los números ni con el cálculo del impuesto sobre el consumo.
- Empresas que quieren guardar facturas conformes al sistema de facturas de Japón (número de registro, impuesto por tipo impositivo) junto con los datos de clientes y oportunidades.

## Flujo de trabajo
```
Crear un presupuesto (escribir el cliente y las líneas, comprobarlo en la A4 de la derecha) → guardar (se decide el número)
  → al ganar el pedido, confirmación de pedido y albarán
  → con "Guardar y crear la factura", la factura (el vencimiento según las condiciones del cliente)
  → comprobar el PDF → emitirlo con el botón "Documentos" de la pantalla de datos y guardarlo como adjunto
```

## Requisitos
- Exment 7.3.1 o superior (las tablas de documentos del paquete de ventas y los [diseños de documentos](/document_layout))

## Instalación y primeros ajustes
1. Actualice Exment a 7.3.1 o superior.
2. En "Configuración de administración" → "Gestión de funciones", ponga "Ventas (CRM / SFA)" y "Diseños de documentos" en "Usar".
3. En la pantalla de "Diseños de documentos", pulse [Crear los documentos del paquete de ventas], compruebe el contenido y pulse [Activar] (hace falta para la A4 de la derecha).
4. En "Emisor de los documentos", escriba el nombre, la dirección, el número de registro, la cuenta para transferencias y el sello de la empresa.
5. Instale este plugin ([Lista de plugins oficiales y paquetes](/es/plugin_official)) y abra `/plugins/exment_sales`.

Quién puede usarlo se decide con los permisos de Exment. Pueden crear documentos las personas con permiso para crear en esa tabla, y corregirlos las que pueden modificar esos datos. Los clientes y artículos que se pueden elegir son solo los que esa persona puede ver.

## Cómo se usa
### Crear un presupuesto

![Edición de un presupuesto (entrada a la izquierda, A4 a la derecha)](../ja/img/plugin_sales/sales_editor.png)
1. En la pantalla de documentos, elija el tipo "Presupuesto" y cree uno nuevo.
2. A la izquierda, escriba el cliente, el asunto y las líneas. Las líneas se escriben más rápido eligiendo "De los artículos".
3. En la A4 de la derecha, compruebe el aspecto y los importes.
4. Guarde. Se decide el número.

### Crear una factura

![Factura (aviso del vencimiento)](../ja/img/plugin_sales/sales_invoice.png)
1. En la pantalla de un presupuesto, una confirmación de pedido o un albarán, pulse [Guardar y crear la factura].
2. En la pantalla de la factura que se abre, compruebe el vencimiento (si guarda con él vacío, se pone según las condiciones del cliente. En la pantalla aparece algo como "Según las condiciones de este cliente: 2027-01-31.").
3. Guarde y compruébelo con "PDF" arriba.
4. Para emitirlo y guardarlo como adjunto, use el botón "Documentos" de la pantalla de datos.

## Actualizar y deshacer
- Las versiones nuevas se actualizan desde el aviso de la Gestión de funciones ([Lista de plugins oficiales y paquetes](/es/plugin_official)).
- Si pasa a una versión de Exment que añade tablas o columnas al paquete de ventas, añádalas con [Actualizar el paquete] en la Gestión de funciones ([Paquetes](/es/pack)).

## Preguntas frecuentes
| Problema | Dónde mirar |
| --- | --- |
| No aparece la A4 de la derecha | ¿Creó y activó los documentos del paquete de ventas en "Diseños de documentos"? |
| Aparece ▲ | ¿Escribió en "Emisor de los documentos" los datos de su empresa que ese documento necesita (número de registro, cuenta para transferencias, etc.)? |
| El importe cambió al guardar | Para que no cambie, la pantalla y el guardado usan el mismo cálculo. Si cambia, compruebe la configuración del cálculo del impuesto (con impuestos / sin impuestos) |
| No puede elegir clientes ni artículos | ¿Tiene esa persona permiso para ver las tablas de clientes y de artículos? |

## Temas relacionados
- [Ventas (CRM / SFA)](/es/feature_sales)
- [Ventas (ExmentCRM)](/es/plugin_crm)
- [Diseños de documentos](/document_layout)
- [Paquetes](/es/pack)
