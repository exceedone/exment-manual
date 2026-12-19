# Documento de diseño
Exporta cómo está hecho el sitio actual como documento de diseño en Excel, PDF o Markdown. Sirve para traspasos, auditorías, entregas a clientes y comprobaciones antes de rehacer el sitio.

Nota: Esta función se puede usar en Exment v8.0.0 o posterior. Al principio está desactivada. En "[Gestión de funciones](/es/feature)", ponga "Documento de diseño" en "Usar".  
Nota: Solo los administradores del sistema pueden usarla.

## Cómo abrirlo
Pulse [Exportar el documento de diseño] en la fila "Documento de diseño" de la gestión de funciones (la URL es `/site_spec`).

## Qué se puede elegir
| Elemento | Contenido |
|---|---|
| Alcance | Todo el sitio, o solo las tablas elegidas |
| Partes | Elija entre tablas y columnas, relaciones, formularios, vistas, flujos de trabajo, notificaciones, permisos, menús, plugins, gestión de funciones y configuración del sistema |
| Formato | Excel (una portada y una hoja por parte), PDF (para imprimir; las mismas tablas que Excel, sin diagramas) o Markdown (tablas y diagramas) |

## Contenido
| Parte | Qué contiene |
|---|---|
| Portada | El nombre del sitio, la versión de Exment, la fecha y hora de la exportación, quién la exportó, el número de tablas |
| Tablas y columnas | Nombre de columna, nombre visible, tipo, obligatorio, único, índice de búsqueda, múltiple, cifrado, opciones y destinos de referencia, fórmulas, descripción |
| Relaciones | Uno a muchos y muchos a muchos, y las columnas que hacen referencia a otra tabla (un diagrama en Markdown) |
| Formularios | Los bloques y el orden de los elementos |
| Vistas | Tipo, columnas mostradas, filtros, orden |
| Flujos de trabajo | Los pasos de un estado a otro (un diagrama en Markdown) |
| Notificaciones | Cuándo, qué tabla, si está activa, el medio y los destinatarios |
| Permisos | El número de miembros de cada grupo de roles, los permisos de todo el sistema, los permisos de cada tabla |
| Menús, plugins, gestión de funciones, configuración del sistema | El orden del menú, la versión de cada plugin y si está activo, si se usa cada función, los valores de la configuración |

No se incluyen las tablas del sistema, como usuarios y organizaciones. Los diagramas de Markdown están escritos en Mermaid y se ven como diagramas en GitHub y en muchos editores. En el PDF, cuando una parte tiene más de 2.000 filas, solo se exportan las primeras 2.000 (Excel las tiene todas).

## Los secretos no se exportan
- Los ajustes secretos, como contraseñas, claves y tokens, no se leen; solo se muestra "(configurado)". Si están vacíos, no se muestra nada.
- De la URL de un webhook solo se muestra el host.
- La exportación (quién, qué y en qué formato) queda registrada en el [registro de operaciones](/log_management).
