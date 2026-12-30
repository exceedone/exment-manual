# Descarga en bloque de archivos adjuntos (ExmentAttachmentExport, plugin oficial)
Un plugin que descarga en un solo zip los archivos adjuntos de los datos que se muestran en la lista de datos. Es gratuito.

Nota: está en preparación para su publicación (0.1.0). Cuando se publique, se podrá instalar como los demás plugins oficiales, desde "Plugins oficiales gratuitos (incluidos con Exment)" de la "Gestión de funciones" y desde [Releases de GitHub](https://github.com/exceedone/exment-plugins/releases) ([Lista de plugins oficiales y paquetes](/es/plugin_official)).

- Nombre: Exment Plugin Attachment Export（添付ファイルの一括ダウンロード）. El nombre interno es `ExmentAttachmentExport` y el tipo es exportación.
- Código fuente: [exceedone/exment-plugins (attachment-export)](https://github.com/exceedone/exment-plugins/tree/main/attachment-export)
- Está en desarrollo (0.1.0).

## Qué permite hacer
- Reúne en un solo zip los archivos adjuntos de los datos filtrados en la lista (según el filtro de la vista y la búsqueda) y los archivos de las columnas de archivo y de imagen.
- Dentro del zip hay una carpeta por cada dato (`título_ID/`). Si en la misma carpeta hay archivos con el mismo nombre, se les pone un número (`a (2).pdf`). En `_README.txt` se escriben el número de archivos y su tamaño.
- Solo entran los archivos de los datos que esa persona puede ver.

## Para qué empresas
- Empresas que quieren sacar o entregar de una vez los documentos adjuntos a datos como oportunidades, contratos o solicitudes (auditorías, traspasos, entregas a clientes).

## Requisitos
- Exment 7 (PHP 8.2 o superior, la extensión zip de PHP)

## Instalación y configuración
1. Instale el plugin ([Lista de plugins oficiales y paquetes](/es/plugin_official)). En Exment SaaS, instálelo desde el mercado.
2. En "Configuración de administración" → "Plugin" → este plugin, elija las tablas donde se va a usar (`target_tables`).

| Ajuste | Valor inicial | Contenido |
| --- | --- | --- |
| Número máximo de archivos por zip (`max_files`) | 2000 | Si se supera, el zip se detiene ahí y se escribe en `_README.txt` |
| Tamaño máximo por zip (MB) (`max_megabytes`) | 1024 | El zip se crea hasta este tamaño en un lugar temporal del servidor |

## Cómo se usa
1. En la lista de la tabla, filtre los datos que quiere.
2. Pulse "Importar/Exportar" → [Descargar los archivos adjuntos en zip].
3. Abra el zip y compruebe el número y el tamaño en `_README.txt`.

## Preguntas frecuentes
| Problema | Dónde mirar |
| --- | --- |
| No aparece el botón | ¿Eligió esa tabla en la configuración del plugin? |
| Solo hay una parte de los archivos | Se detuvo por el límite (está escrito en `_README.txt`). Filtre la lista y descárguelo en varias partes |
| Archivos del almacenamiento en la nube (S3) | Solo mientras se crea el zip se copian a un lugar temporal, y se borran al terminar |

## Temas relacionados
- [Importación y exportación de datos](/es/data_import_export)
- [Lista de plugins oficiales y paquetes](/es/plugin_official)
