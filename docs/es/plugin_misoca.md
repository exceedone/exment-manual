# Importación de Misoca (ExmentMisoca, plugin oficial)
Este plugin importa los clientes, artículos, presupuestos, facturas y albaranes de Misoca en las tablas del [paquete de ventas](/es/feature_sales) de Exment (es un conector de la [Sincronización de datos](/es/sync)). Desde Exment 7.3.1 también puede enviar a Misoca los clientes, los artículos y los documentos de Exment. Es gratuito.

Nota: está en preparación para su publicación (0.1.0). Cuando se publique, se podrá instalar como los demás plugins oficiales, desde "Plugins oficiales gratuitos (incluidos con Exment)" de la "Gestión de funciones" y desde [Releases de GitHub](https://github.com/exceedone/exment-plugins/releases) ([Lista de plugins oficiales y paquetes](/es/plugin_official)).

- Nombre: Exment Plugin Misoca 取りこみ. El nombre interno es `ExmentMisoca`.
- Código fuente: [exceedone/exment-plugins (misoca)](https://github.com/exceedone/exment-plugins/tree/main/misoca)
- Está en desarrollo (0.1.0). Todavía falta probarlo con el Misoca real.

## Qué se sincroniza y en qué dirección
| Misoca | Dirección | Exment (paquete de ventas) |
| --- | --- | --- |
| Clientes | ⇄ | Clientes |
| Artículos | ⇄ | Artículos |
| Presupuestos | ⇄ | Presupuesto + líneas del presupuesto |
| Facturas (todas menos las de la papelera, también las procesadas) | ⇄ | Factura + líneas de la factura |
| Albaranes | ⇄ | Albarán + líneas del albarán |
| Recibos | — | No se pueden importar (Misoca no tiene API para ellos) |

- La importación (Misoca → Exment) se ejecuta cada cierto intervalo o con [Sincronizar ahora]. El envío (Exment → Misoca) solo se hace cuando una persona lo comprueba y pulsa [Enviar].
- El número, la fecha, el asunto y las observaciones se quedan como en Misoca. Como se guarda con el número ya puesto, Exment no asigna número.
- El tipo de impuesto se decide por la categoría de impuesto de Misoca (10 %, reducido 8 %, 8 %, 5 %, no sujeto).
- Los importes de las líneas y el subtotal, el impuesto de consumo y el total del documento los calcula Exment al guardar. Si el total no coincide con el de Misoca, se deja anotado en el registro (la importación no se detiene).
- El PDF original se guarda como adjunto del documento con el nombre "Misoca_número.pdf".

## Para qué empresas es adecuado
- Empresas que hacen los presupuestos y las facturas en Misoca y quieren gestionar los clientes y las oportunidades en Exment.

## Requisitos
- Exment 7.3.1 o superior (sincronización de datos y las tablas de documentos del paquete de ventas). "Sincronización de datos" y "Ventas (CRM / SFA)" activados en Gestión de funciones.

## Configuración
1. Registre una aplicación en la pantalla de Misoca (aplicaciones). La URL de retorno es la "URL de retorno" que aparece en la pantalla de conexión de la sincronización de datos (por ejemplo, `https://(sitio)/sync/oauth/callback/misoca`).
2. En "Sincronización de datos", cree una conexión con el destino "Misoca" y escriba el ID de la aplicación y el secreto.
3. Pulse [Conectar] en la pantalla de la conexión y autorice en la pantalla de Misoca. Si solo va a importar, use solo lectura (`read`); si también va a enviar, `read write`.
4. En la pantalla del plugin (`/plugins/exment_misoca`), pulse [Crear las asignaciones de importación]. Se crean 5 asignaciones: clientes, artículos, presupuestos, facturas y albaranes (con la sincronización automática desactivada).
5. Primero vea los números con [Ejecución de prueba] y después importe en este orden: clientes → artículos → documentos.

## Conflictos
- Los clientes de Misoca y los de Exment se hacen coincidir primero por el vínculo con el ID de Misoca.
- Si no hay vínculo y ya existe un cliente con el mismo nombre (o el mismo número de registro), **no se juntan automáticamente**. Aparece en "Contactos por revisar" de la pantalla del plugin: elija "usar ese cliente" (los valores actuales del cliente se quedan como están y solo se rellenan los campos vacíos) o "Crear un cliente nuevo".
- Los documentos cuyo cliente todavía no está decidido se saltan y se dejan anotados en el registro. Se importan si se vuelve a ejecutar después de decidirlo.
- Aunque se ejecute muchas veces, no se duplica. Solo se reescribe lo que cambió en Misoca.

## Intervalo, eliminaciones, cómo detenerla y registros
Sigue las reglas de la sincronización de datos ([Sincronización de datos](/es/sync)). Con Misoca se limita a 30 llamadas por minuto, y si hay demasiadas (429) se espera los segundos que indica Misoca.

## Claves y permisos
- El ID de la aplicación, el secreto y los tokens los guarda cifrados la sincronización de datos y no aparecen en la pantalla ni en los registros.
- La URL de retorno solo la puede usar un administrador del sistema que ha iniciado sesión.

## Preguntas frecuentes
| Problema | Dónde mirar |
| --- | --- |
| Los documentos no se importan | Si ese cliente está decidido en "Contactos por revisar" |
| El total no coincide con Misoca | Se guarda con el cálculo de Exment (redondeo por tipo de impuesto). Queda anotado en el registro; compárelo con el PDF original |
| No hay recibos | Misoca no tiene API para ellos, así que no se pueden importar |

## Temas relacionados
- [Sincronización de datos](/es/sync)
- [Ventas (CRM / SFA)](/es/feature_sales)
- [Documentos comerciales (Sales)](/es/plugin_sales)
