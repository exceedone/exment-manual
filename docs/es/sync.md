# Sincronización de datos
Es una función de Exment que importa a horas fijas los datos de otros servicios (kintone, Misoca, freee, Backlog, Mackerel, Zabbix, etc.) en tablas de Exment (Exment 7.3.0 o posterior). Desde Exment 7.3.1 también se pueden enviar datos de Exment al servicio conectado (envío).  
Las piezas para cada servicio (conectores) se añaden con plugins oficiales. Esta página es para los administradores del sistema que configuran la sincronización de datos.

## Lista de conectores
| Conector | Dirección | Página |
| --- | --- | --- |
| kintone (ExmentKintone) | kintone → Exment | [Enlace con kintone](/es/plugin_kintone) |
| Misoca (ExmentMisoca) | Ambas | [Importación de Misoca](/es/plugin_misoca) |
| freee Contabilidad (ExmentFreee) | Ambas | [freee](/es/plugin_freee) |
| Backlog (ExmentPMBacklog de Gestión de proyectos) | Backlog → Exment | [Importación de Backlog](/es/plugin_pm_backlog) |
| Mackerel y Zabbix (Mesa de soporte) | Herramienta de monitorización → Exment | [Mesa de soporte](/es/plugin_support_desk) |

Si no hay ningún conector instalado, aparece "No hay conectores".

## Cómo funciona
```
Conexión (a qué servicio y con qué clave se conecta)
  └ Asignación (qué unidad del servicio va a qué tabla de Exment y a qué columnas)
       → Ejecución de prueba (sin escribir, cuenta los datos y lo que no se puede escribir)
       → Sincronizar ahora → sincronizar automáticamente cada cierto intervalo
```
- En cada sincronización solo se importa lo que cambió desde la vez anterior, poco a poco (dividido en trabajos).
- La sincronización de datos recuerda qué dato del servicio corresponde a qué dato de Exment. Aunque se ejecute muchas veces, no crea lo mismo dos veces.
- Los datos escritos por la sincronización no envían notificaciones.

## Configuración
1. En "Configuración de administración" → "Gestión de funciones", ponga "Sincronización de datos" en "Usar". Instale también el plugin del conector.
2. Abra "Sincronización de datos" en el menú (en la URL, `/sync`; en los sitios antiguos con prefijo de administración, `/admin/sync`).
3. Cree una "Conexión". Escriba el nombre, la dirección del servicio y las claves (token de API, ID y secreto, etc.) y pulse [Prueba de conexión]. En los servicios que se conectan con OAuth (Misoca, freee), registre la "URL de retorno" que aparece en la configuración de la aplicación del servicio (URI de redirección) y después pulse [Conectar].
4. Con "Añadir asignación", elija la unidad del servicio, la tabla de Exment y la correspondencia de los campos. Los campos que no elija no se importan. Los usuarios se hacen coincidir por la dirección de correo.
5. Con [Ejecución de prueba], vea los números de creados, actualizados, sin cambios, omitidos, pendientes de revisión y errores.
6. Importe con [Sincronizar ahora]. Si está bien, active "Sincronizar según el horario" de la asignación y decida el intervalo.

## Qué se sincroniza y en qué dirección
| Acción | Dirección | Cuándo |
| --- | --- | --- |
| Importación | Servicio → Exment | Cada cierto intervalo (automático), [Sincronizar ahora] |
| Envío (exportación; 7.3.1 o posterior, según el conector) | Exment → servicio | Solo cuando una persona lo comprueba y pulsa [Enviar] en la pantalla de los datos |

El envío primero hace una prueba y muestra "Se crea uno nuevo", "Actualiza el del servicio" o "Sin cambios", y la diferencia con los valores enviados la vez anterior. No se envía nada hasta que se pulsa [Enviar].

## Intervalo y ejecución a mano
- La programación del servidor (`php artisan exment:sync`) se ejecuta cada 5 minutos y pone en marcha las asignaciones a las que les toca. Hace falta la [programación de tareas](/es/additional_task_schedule).
- El intervalo de cada asignación se decide con "Cada ○ minutos". Si los fallos continúan, el intervalo se va alargando.
- Para ejecutarla en el momento, pulse [Sincronizar ahora]. Una asignación solo se ejecuta una vez a la vez (aparece "En ejecución").

## Conflictos y eliminaciones
| Caso | Comportamientos que se pueden elegir |
| --- | --- |
| Cambiado en ambos lados | Gana el servicio (sobrescribe los cambios en Exment) / Gana Exment (no se sobrescriben los cambios hechos en Exment) / El más reciente |
| Eliminado en el servicio (se busca una vez al día) | Solo marcar (conservar los datos en Exment) / Eliminar también en Exment (a la papelera) |
| No se puede saber si es el mismo dato (clientes con el mismo nombre, etc.) | Se pone en "Pendiente de revisión". Cuando una persona elige con qué dato coincide o si se crea uno nuevo, y guarda, se escribe en la siguiente sincronización |

## Cómo detenerla y registros
- Detener solo una: desactive "Sincronizar según el horario" de la asignación.
- Detener una conexión entera: ponga la conexión en "Desactivado".
- Detener todo: ponga "Sincronización de datos" en "no usar" en Gestión de funciones. Los datos importados se conservan.
- Resultados: se ven en "Última ejecución" de la asignación y en la lista "No importado o a corregir a mano". Cuando falla y cuando hay errores, se avisa a los administradores del sistema con la campana.
- La correspondencia entre los datos del servicio y los de Exment se puede exportar con [Tabla de correspondencias (CSV)].

## Claves y permisos
- La pantalla de sincronización de datos la pueden usar los administradores del sistema.
- Los secretos de las conexiones (tokens de API, contraseñas, secretos, tokens) se guardan cifrados y no aparecen ni en la pantalla ni en los registros ("Configurado (no se muestra)").
- Para cifrar se usa la clave `DATA_ENCRYPTION_KEYS` de `.env`. Si no existe, se cifra con `APP_KEY`. `APP_KEY` está en las copias de seguridad, así que configure `DATA_ENCRYPTION_KEYS` (también aparece un aviso en la pantalla).
- Si basta con permiso de solo lectura para la clave del servicio, use solo lectura (el permiso de escritura, solo si usa el envío).

## Preguntas frecuentes
| Problema | Dónde mirar |
| --- | --- |
| Aparece "No hay conectores" | Si ha instalado el plugin del conector |
| No se sincroniza automáticamente | Si "Sincronizar según el horario" de la asignación está activado. Si la [programación de tareas](/es/additional_task_schedule) está en marcha |
| Aparece "No se puede conectar" | Las claves y la dirección. Si el servidor puede conectar por https con el servicio |
| Una parte no se importa | El motivo en "No importado o a corregir a mano". Si se ha quedado en "Pendiente de revisión" |

## Temas relacionados
- [Lista de plugins oficiales y paquetes](/es/plugin_official)
- [Gestión de funciones](/es/feature)
