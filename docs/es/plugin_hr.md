# RR. HH. (Exment Plugin HR)
Un plugin oficial que, sobre las tablas del paquete de RR. HH. (lista de personal, trámites de altas y bajas, tareas) tal como están, permite manejar en una sola aplicación el directorio, la página de cada empleado, sus tareas, y las cifras y trámites de RR. HH. La lista de personal contiene datos personales, así que qué se muestra a quién lo deciden las reglas de la aplicación.

- Código fuente y explicación: [exceedone/exment-plugins (hr)](https://github.com/exceedone/exment-plugins/tree/main/hr)
- Nombre: Exment Plugin HR (Recursos humanos). El nombre interno es `ExmentHR`.

## Qué permite hacer
| Pantalla | Qué permite hacer |
| --- | --- |
| Inicio | Su tarjeta, sus subordinados, el directorio y sus tareas. Para las personas de RR. HH., el número de activos, de baja temporal y dados de baja, las altas y bajas de este mes, y los trámites en curso |
| Directorio | Buscar empleados por nombre, departamento, cargo, extensión y lugar de trabajo (solo cuando escribe palabras de búsqueda o elige un departamento, hasta 50 personas) |
| Página del empleado | Muestra a quien puede verlos los campos personales, como el número de empleado, el tipo de empleo, la fecha de incorporación y el estado (al abrirla, queda en el registro de operaciones) |

## Para qué empresas
- Empresas que quieren mostrar el directorio (extensión, departamento) a los empleados, pero los campos personales, como la fecha de incorporación o el tipo de empleo, solo a RR. HH. y a los superiores.
- Empresas que quieren llevar las tareas de los trámites de altas y bajas por responsable.

## Flujo de trabajo
```
RR. HH.: registrar en la lista de personal del paquete de RR. HH. → poner el superior en la columna de superior
Personal: buscar personas en el directorio del inicio → marcar como hechas sus tareas (trámites)
Superior: ver los campos personales y los trámites de sus subordinados
RR. HH.: ver en el inicio el número de personas, las altas y bajas, y el avance de los trámites
```

## Requisitos
- Exment 7.3.0 o superior (PHP 8.2 o superior)
- [Paquete de RR. HH.](/es/pack_hr) ("RR. HH." en la Gestión de funciones)

## Instalación
Nota: está en preparación para su publicación (0.1.0). Cuando se publique, se podrá instalar como los demás plugins oficiales, desde "Plugins oficiales gratuitos (incluidos con Exment)" de la "Gestión de funciones" y desde [Releases de GitHub](https://github.com/exceedone/exment-plugins/releases) ([Lista de plugins oficiales y paquetes](/es/plugin_official)).

1. En "Configuración de administración" → "Gestión de funciones", ponga "RR. HH." en "Usar" para añadir el [paquete de RR. HH.](/es/pack_hr). Añada a las personas de RR. HH. al grupo de roles "RR. HH. y administración" y a los empleados a "Personal". Con la versión actual, Exment 7.3, añádalo eligiendo "Paquete de RR. HH." en la [pantalla de plantillas](/es/template) (desde la "Gestión de funciones" está disponible desde la 8.0).
2. Instale el plugin y active "App de RR. HH." en Configuración de administración → "Gestión de funciones" (al principio está desactivada).
3. Cuando un administrador abre el inicio de la aplicación, aparecen los grupos de roles del paquete que aún no tienen permiso y el botón "Dar el permiso a estos grupos de roles" (solo para administradores). Al pulsarlo y confirmarlo, las personas de esos grupos de roles pueden usar la aplicación, y queda en el registro de operaciones. Para cambiarlo después, use la pantalla de grupos de roles. Solo con abrirla, los permisos no cambian.

![Botón de permisos](../img/plugin_apps/requests_r5-access-button.png)

## Qué puede ver cada uno
| Quién | Qué ve |
| --- | --- |
| Personal | Directorio: solo nombre, departamento, cargo, extensión y lugar de trabajo. Los campos personales propios y de sus subordinados |
| Superior (columna "Responsable" de la lista de personal) | Los campos personales (número de empleado, tipo de empleo, fecha de incorporación, estado, nota) y los trámites de sus subordinados |
| RR. HH. ("RR. HH. y administración", administradores del sistema) | Los campos personales de todos, el número de activos, de baja temporal y dados de baja, las altas y bajas de este mes, y los trámites en curso |
| Personas sin ningún rol del paquete de RR. HH. | No ven nada |

- El directorio solo muestra hasta 50 personas, y solo cuando escribe palabras de búsqueda o elige un departamento. No hay lista de todos, ni ordenación, ni paginación, ni exportación.
- Al abrir la página de un empleado con campos personales, queda en el registro de operaciones de Exment (quién vio a quién).
- Los campos que se muestran están fijados dentro de la aplicación y no se pueden ampliar con la configuración ni con la URL.

**Sobre los permisos del paquete de RR. HH.**: hasta Exment 7.3.3, el paquete de RR. HH. daba al rol "Personal" el permiso "Ver todos los datos" de la lista de personal, y los empleados pueden ver todos los campos de otras personas en las pantallas de datos de Exment. Quite "Ver todos los datos" de la lista de personal en Configuración de administración → Grupo de roles → "Personal" (está previsto corregir los permisos iniciales del paquete en Exment 7.3.4). Aun así, el directorio de esta aplicación sigue mostrando el nombre, el departamento, el cargo, la extensión y el lugar de trabajo.

![Directorio (personal)](../img/plugin_apps/hr_h1-directory-staff.png)

Página de un empleado abierta por un empleado de otro departamento (solo los campos del directorio):

![Página del empleado](../img/plugin_apps/hr_h2-employee-directory-only.png)

## Inicio de RR. HH.
Para las personas de RR. HH. aparecen el número de activos, de baja temporal y dados de baja, las altas y bajas de este mes, y los trámites en curso con el avance de sus tareas.

![Inicio de RR. HH.](../img/plugin_apps/hr_h4-home-hr.png)

## Columna de superior
Para que los superiores vean los campos personales de sus subordinados, un administrador pulsa "Añadir la columna «Responsable»" en el inicio, y RR. HH. pone el superior de cada empleado. Los empleados no pueden modificar la lista de personal, así que no pueden ponerse a sí mismos como superior.

## Actualizar y deshacer
- Las versiones nuevas se actualizan desde el aviso de la Gestión de funciones ([Lista de plugins oficiales y paquetes](/es/plugin_official)).
- Si pasa a una versión de Exment que añade tablas o columnas al paquete de RR. HH., añádalas con [Actualizar el paquete] en la Gestión de funciones ([Paquetes](/es/pack)). [Actualizar el paquete] está disponible desde la 8.0.

## Preguntas frecuentes
| Problema | Dónde mirar |
| --- | --- |
| Al abrir la aplicación aparece 403 | ¿Está esa persona en un grupo de roles del paquete de RR. HH. ("RR. HH. y administración" o "Personal")? ¿Pulsó [Dar el permiso a estos grupos de roles] en el inicio? |
| El directorio no muestra a todos | El directorio solo muestra hasta 50 personas, y solo cuando escribe palabras de búsqueda o elige un departamento. Las personas dadas de baja no aparecen |
| Los superiores no pueden ver los campos de sus subordinados | ¿Pulsó "Añadir la columna «Responsable»" en el inicio, y RR. HH. puso el superior de cada empleado? |
| Los empleados pueden ver los campos de otras personas en las pantallas de datos | ¿Quitó "Ver todos los datos" de la lista de personal del grupo de roles "Personal"? ([Paquete de RR. HH.](/es/pack_hr)) |

## Temas relacionados
- [Paquete de RR. HH.](/es/pack_hr)
- [Paquetes](/es/pack)
