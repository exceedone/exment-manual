# freee (ExmentFreee, plugin oficial)
Este plugin conecta freee Contabilidad con el [paquete de ventas](/es/feature_sales) de Exment mediante la [Sincronización de datos](/es/sync) (Exment 7.3.1 o posterior). Intercambia clientes y artículos, envía las facturas como operaciones de venta e importa el estado de los cobros. Es gratuito.

Nota: está en preparación para su publicación (0.1.0). Cuando se publique, se podrá instalar como los demás plugins oficiales, desde "Plugins oficiales gratuitos (incluidos con Exment)" de la "Gestión de funciones" y desde [Releases de GitHub](https://github.com/exceedone/exment-plugins/releases) ([Lista de plugins oficiales y paquetes](/es/plugin_official)).

- El nombre interno es `ExmentFreee`.
- Código fuente: [exceedone/exment-plugins (freee)](https://github.com/exceedone/exment-plugins/tree/main/freee)
- Está en desarrollo (0.1.0).

## Qué se sincroniza y en qué dirección
| freee Contabilidad | Exment (paquete de ventas) | Importación (freee → Exment) | Envío (Exment → freee) |
| --- | --- | --- | --- |
| Contactos | Clientes | Sí (los contactos que podrían ser un cliente existente van a "Pendiente de revisión") | Se crean y después se actualizan |
| Artículos | Artículos | Sí (freee solo guarda el nombre) | Se crean y después se actualizan |
| Operaciones (ingresos) | Facturas | El estado del cobro de las operaciones enviadas desde Exment (liquidada → cobrada, parcial → cobrada en parte) | La factura se envía como operación de venta. Se actualiza hasta que se liquida |

- El envío solo se hace cuando una persona lo prueba y pulsa [Enviar].
- En freee solo se cambian cosas al crear o actualizar contactos, artículos y operaciones. No se registran cobros ni se elimina nada.
- La cuenta contable de la operación es "売上高" (ventas). La categoría de impuesto se decide por las categorías de impuesto de la empresa (ventas sujetas al 10 %, reducido 8 %).

## Para qué empresas es adecuado
- Empresas que hacen los presupuestos y las facturas con el paquete de ventas de Exment y llevan la contabilidad en freee. Empresas que quieren dejar de introducir dos veces las facturas.

## Requisitos
- Exment 7.3.1 o superior. "Sincronización de datos" y "Ventas (CRM / SFA)" activados en Gestión de funciones.

## Configuración
1. Cree una aplicación en la pantalla de desarrolladores de la tienda de aplicaciones de freee (permiso: lectura y escritura). La URL de retorno es la "URL de retorno" que aparece en la pantalla de conexión de la sincronización de datos (por ejemplo, `https://(sitio)/sync/oauth/callback/freee`).
2. En "Sincronización de datos", cree una conexión con el destino "freee 会計" (freee Contabilidad) y escriba el Client ID y el Client Secret.
3. Pulse [Conectar] y elija la empresa en freee. El ID de la empresa se rellena automáticamente.
4. En la pantalla del plugin, pulse [Crear las asignaciones].

## Conflictos y eliminaciones
- Los contactos que podrían ser un cliente existente (por ejemplo, con el mismo nombre) no se juntan automáticamente: van a "Pendiente de revisión". Cuando una persona elige y guarda, se escribe en la siguiente sincronización.
- No se elimina nada de freee.

## Intervalo, cómo detenerla y registros
Sigue las reglas de la sincronización de datos ([Sincronización de datos](/es/sync)).

## Claves y permisos
- Los tokens se guardan cifrados dentro de la conexión. El token de actualización, que freee renueva cada vez, también se vuelve a guardar cada vez.

## Preguntas frecuentes
| Problema | Dónde mirar |
| --- | --- |
| El estado del cobro no cambia | Solo se tienen en cuenta las facturas (operaciones) enviadas desde Exment |
| Los contactos no se importan | Si se han quedado en "Pendiente de revisión" |

## Temas relacionados
- [Sincronización de datos](/es/sync)
- [Ventas (CRM / SFA)](/es/feature_sales)
