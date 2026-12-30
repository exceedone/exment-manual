# Ventas (ExmentCRM, plugin oficial)
"Ventas" es una aplicación de ventas que funciona sobre el paquete de ventas de Exment. En el inicio, el embudo de ventas (pipeline) y la página de la oportunidad, se trabaja viendo el avance de las oportunidades y las cifras. Los datos se quedan en tablas normales de Exment, así que los campos, las vistas, los permisos y la API se pueden usar tal cual. Es gratuito.  
Esta página es para los administradores del sistema que instalan y configuran la aplicación de ventas, y para las personas de ventas que la usan cada día.

Nota: está en preparación para su publicación (0.1.0). Cuando se publique, se podrá instalar como los demás plugins oficiales, desde "Plugins oficiales gratuitos (incluidos con Exment)" de la "Gestión de funciones" y desde [Releases de GitHub](https://github.com/exceedone/exment-plugins/releases) ([Lista de plugins oficiales y paquetes](/es/plugin_official)).

- Código fuente y explicación: [exceedone/exment-plugins (crm)](https://github.com/exceedone/exment-plugins/tree/main/crm)
- Nombre: Exment Plugin CRM（営業）. El nombre interno es `ExmentCRM` y la URL es `/plugins/exment_crm`.
- Está en desarrollo. Por ahora tiene el inicio, el embudo de ventas y la página de la oportunidad. Las visitas y seguimientos de hoy y la página de presupuesto y real llegarán en las próximas versiones.

## Qué permite hacer
| Pantalla | Qué permite hacer |
| --- | --- |
| Inicio | Muestra en mosaicos de cifras lo ganado, lo previsto (también el importe ponderado por la probabilidad), el presupuesto frente al real, las oportunidades en curso, las actividades de hoy, los seguimientos vencidos, los presupuestos que caducan en 14 días y los contratos que terminan en 60 días. Se cambia entre "Mío / Equipo / Todo" y "Este mes / Este trimestre / Este año". También muestra un gráfico mensual de lo ganado y lo previsto, y "Para hacer hoy" |
| Embudo de ventas | Coloca las tarjetas de las oportunidades en columnas por etapa (contacto inicial, propuesta, presupuesto, ganada, perdida). Al arrastrar una tarjeta a otra columna, cambia su etapa |
| Página de la oportunidad | Lo principal de la oportunidad y una línea de tiempo con las actividades, los comentarios, los cambios de etapa, los presupuestos y los contratos, de lo más nuevo a lo más antiguo. Añadir actividades, crear presupuestos y contratos |
| Cuadro del panel | En el panel de Exment se puede poner un cuadro con sus cifras de este mes |

## Para qué empresas y equipos
- Empresas donde las personas de ventas y los responsables quieren ver en la misma pantalla el avance de las oportunidades y las cifras de este mes y este trimestre.
- Empresas que quieren reunir en un solo lugar los clientes, las oportunidades, los presupuestos y los contratos, que ahora están en Excel o en la gestión de tarjetas de visita.
- Empresas que quieren llevar las ventas en su propio Exment, sin gastar tanto como en un servicio especializado como Salesforce.

## Flujo de trabajo
```
Consulta → crear una oportunidad (etapa: contacto inicial)
  → propuesta y presupuesto (el presupuesto se crea desde la página de la oportunidad) → etapa a "Presupuesto"
  → ganada (comprobar la fecha de ganada y el importe) / perdida (elegir el motivo de pérdida)
  → crear el contrato → ir añadiendo actividades y seguimientos
Responsable: en el inicio, ver presupuesto y real, lo previsto y los seguimientos vencidos
```

## Requisitos
- Exment 7.3.0 o superior (PHP 8.2 o superior)
- [Paquete de ventas](/es/feature_sales) ("Ventas (CRM / SFA)" en la Gestión de funciones)

## Instalación
1. En "Configuración de administración" → "Gestión de funciones", ponga "Ventas (CRM / SFA)" en "Usar" (se crean las tablas del paquete de ventas).
2. En la misma pantalla, ponga "App de ventas" en "Usar" (al principio está sin usar).
3. Abra "Ventas y clientes" → "App de ventas" en el menú de la izquierda; el administrador del sistema pulsa [Configuración inicial].

En Exment SaaS los pasos son los mismos. Para más detalles sobre cómo instalar plugins, vea [Lista de plugins oficiales y paquetes](/es/plugin_official).

### Lo que hace la configuración inicial
- Crea la tabla "Objetivos de ventas" (`crm_target`: mes, responsable, organización, importe objetivo).
- En las tablas del paquete de ventas añade las columnas siguientes **solo si no existen**. Si ya hay una columna con el mismo nombre, no la cambia. Da igual cuántas veces lo pulse.

| Tabla | Columna | Tipo |
| --- | --- | --- |
| Oportunidades (sales_deal) | Fecha de ganada (`won_date`), fecha de la próxima acción (`next_action_date`) | Fecha |
| Oportunidades (sales_deal) | Motivo de pérdida (`lost_reason`), origen (`source`) | Opciones |
| Clientes (sales_customer) | Origen (`source`) | Opciones |
| Actividades (sales_activity) | Estado (planificada / hecha) (`status`), contacto (`contact`) | Opciones, selección de tabla |
| Líneas de presupuesto (sales_quote_detail) | Tipo impositivo (10 / 8 / 0) (`tax_rate`) | Opciones |

- Las columnas añadidas se ponen al final del formulario de su tabla.
- Da al grupo de roles "Ventas" el permiso para usar esta aplicación y la tabla de objetivos (solo ver).
- Crea una sola vez la configuración de copia "Oportunidad → Presupuesto" y "Oportunidad → Contrato" (para abrir la pantalla de creación con la oportunidad, el cliente y el asunto ya puestos).

## Primeros ajustes
1. Añada a los usuarios al grupo de roles "Ventas". Quién puede usarla se decide con los permisos de las tablas de ventas.
2. Si va a usar objetivos, escriba el importe objetivo de cada mes en la tabla "Objetivos de ventas". Si solo escribe el responsable, es un objetivo personal; si solo escribe la organización, es un objetivo de la organización; si los dos están vacíos, es el objetivo de la empresa.
3. Si quiere que se avise de los cambios de etapa, añada en la tabla de oportunidades una notificación para cuando hay un comentario (al principio no se avisa).

## Cómo se usa
### Ver las cifras en el inicio

![Inicio de la aplicación de ventas](../ja/img/plugin_crm/crm_home.png)
1. Al abrir "App de ventas", aparece el inicio.
2. Arriba, elija "Mío / Equipo / Todo" y "Este mes / Este trimestre / Este año". El equipo son las personas de su misma organización.
3. Mire las cifras de los mosaicos. Las cifras solo cuentan las filas que esa persona puede ver (según los permisos de Exment).

Reglas de las cifras:
- **Ganado (real)**: la suma de los importes de las oportunidades con la etapa "Ganada" cuya fecha de ganada cae en ese periodo. Las oportunidades sin fecha de ganada no se cuentan.
- **Previsto**: las oportunidades que aún no han terminado cuya fecha prevista de cierre cae en ese periodo. El peso de la probabilidad es A 80 %, B 50 % y C 20 %.
- **Objetivo**: no se cuenta dos veces. "Mío" es su objetivo; "Equipo" es el objetivo de la organización (si no hay, la suma de los objetivos de los miembros); "Todo" es el objetivo de la empresa (si no hay, la suma de los objetivos de las organizaciones y, si tampoco hay, la suma de los objetivos de los responsables).
- En "Mío" y "Equipo", los presupuestos y contratos se cuentan por el responsable de la oportunidad vinculada (si no hay oportunidad, por el responsable del cliente). Los presupuestos y contratos que no están vinculados a ninguno de los dos solo se cuentan en "Todo".

### Cambiar la etapa en el embudo de ventas

![Embudo de ventas](../ja/img/plugin_crm/crm_pipeline.png)
1. Abra "Embudo de ventas". Aparecen todas las oportunidades que aún no han terminado. En las columnas de ganadas y perdidas, solo las del periodo elegido.
2. Puede filtrar por "Mío / Equipo / Todo", por periodo y por probabilidad.
3. Al arrastrar una tarjeta a otra columna, cambia su etapa. En el móvil o con el teclado, use "Cambiar la etapa" de la tarjeta.
   - Al ponerla en ganada, aparece una ventana pequeña para comprobar la fecha de ganada (al principio, hoy) y el importe.
   - Al ponerla en perdida, aparece una ventana para elegir el motivo de pérdida.

- Solo pueden cambiarla las personas con permiso para modificar esa oportunidad. Las oportunidades detenidas en un flujo de trabajo no se pueden mover.
- Se guarde desde la pantalla que se guarde (también las pantallas de Exment, la importación y la API), cuando cambia la etapa se deja en la oportunidad un comentario como "Etapa: Propuesta → Ganada". Si pasa a ganada sin fecha de ganada, se pone hoy como fecha de ganada.

### Añadir actividades y presupuestos en la página de la oportunidad

![Página de la oportunidad](../ja/img/plugin_crm/crm_deal.png)
1. Haga clic en una oportunidad en el embudo de ventas o en el inicio.
2. Arriba aparece lo principal (etapa, importe, probabilidad, fecha prevista de cierre o fecha de ganada, fecha de la próxima acción, cliente, responsable). Desde aquí también se puede cambiar la etapa.
3. En "Añadir actividad", escriba el tipo, la fecha y hora, el estado, el asunto y la nota. Si no elige el estado, será "Planificada" si la fecha y hora es futura, o "Hecha" si ya pasó. El cliente y el responsable (usted) se ponen solos.
4. Al pulsar "Crear presupuesto" o "Crear contrato" a la derecha, se abre la pantalla de creación con la oportunidad, el cliente y el asunto (en el contrato, también el importe) ya puestos. No se crea nada hasta que guarde.

## Actualizar y deshacer
- Las versiones nuevas se actualizan desde el aviso de la Gestión de funciones ([Lista de plugins oficiales y paquetes](/es/plugin_official)).
- Si pasa a una versión de Exment que añade tablas o columnas al paquete de ventas, añádalas con [Actualizar el paquete] en la Gestión de funciones. Si tiene problemas, puede volver atrás con [Deshacer la última actualización] ([Paquetes](/es/pack)).

## Preguntas frecuentes
| Problema | Dónde mirar |
| --- | --- |
| "App de ventas" no aparece en el menú | ¿Están "Ventas (CRM / SFA)" y "App de ventas" en "Usar" en la Gestión de funciones? ¿Están los usuarios en el grupo de roles "Ventas"? |
| La cifra de lo ganado es menor de lo que esperaba | Las oportunidades ganadas sin fecha de ganada no se cuentan. Escriba la fecha de ganada |
| No puede mover una tarjeta | ¿Tiene permiso para modificar esa oportunidad? ¿Está detenida en un flujo de trabajo? |
| Cambió la etapa pero no llega el aviso | Los comentarios de cambio de etapa no se avisan al principio. Añada en la tabla de oportunidades una notificación para cuando hay un comentario |
| "Crear presupuesto" abre una pantalla vacía | ¿Borró la configuración de copia "Oportunidad → Presupuesto"? Si vuelve a pulsar la configuración inicial, se crea |

## Temas relacionados
- [Ventas (CRM / SFA)](/es/feature_sales)
- [Documentos comerciales (ExmentSales)](/es/plugin_sales)
- [Paquetes](/es/pack)
