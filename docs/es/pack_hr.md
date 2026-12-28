# Paquete de RR. HH.
Un paquete para gestionar la lista de personal, los trámites de altas y bajas, y las tareas de esos trámites (añadirlo desde la "Gestión de funciones" está disponible desde la 8.0). Se añade cuando pone "RR. HH." en "Usar" en "Configuración de administración" → "Gestión de funciones". Para saber cómo añadirlo, actualizarlo y deshacerlo, vea [Paquetes](/es/pack).

> **Con la versión actual, Exment 7.3, elija "Paquete de RR. HH." en la [pantalla de plantillas](/es/template) para añadirlo.** Añadirlo desde la "Gestión de funciones" y la pantalla "Resumen de personal" están disponibles desde la 8.0. El paquete de la 7.3 puede tener menos columnas que la tabla de esta página.

## Lo que añade
| Tabla | Contenido |
| --- | --- |
| Personal (hr_employee) | N.º de empleado, usuario, departamento, cargo, tipo de empleo, fecha de incorporación, extensión, lugar de trabajo, estado, nota, fin de contrato, titulación, vence la titulación |
| Altas y bajas (hr_procedure) | Asunto, tipo, persona, personal (empleado), fecha prevista, estado, responsable, nota |
| Tareas (hr_procedure_task) | Tarea, asignado a, vencimiento, hecho (hija de un trámite) |

Grupos de roles: "RR. HH. y administración", "Personal".  
Notificación: se avisa 7 días antes de la fecha prevista de un trámite.

> **Permisos de la lista de personal**: la lista de personal contiene datos personales. Hasta Exment 7.3.3, el paquete de RR. HH. daba al grupo de roles "Personal" el permiso "Ver todos los datos" de la lista de personal, por lo que los empleados podían ver todos los campos de otras personas en las pantallas de datos. En los sitios donde ya está añadido, quite "Ver todos los datos" de la lista de personal en "Configuración de administración" → "Grupo de roles" → "Personal". Haga que los empleados usen el directorio de la [aplicación de RR. HH.](/es/plugin_hr) (solo nombre, departamento, cargo, extensión y lugar de trabajo).

## Para qué empresas
- Empresas que llevan la lista de personal en Excel y quieren tener siempre al día el departamento, el cargo y la extensión.
- Empresas que quieren llevar a cabo sin olvidos los trámites de cada alta y baja (preparar el PC, las cuentas, los seguros, los objetos que hay que devolver, etc.): quién hace qué y para cuándo.
- Empresas que no quieren dejar pasar el fin de contrato de los empleados temporales ni el vencimiento de las titulaciones.

## Flujo de trabajo
```
RR. HH.: registrar en la lista de personal (fecha de incorporación, departamento, tipo de empleo, fin de contrato y de titulación)
Al decidirse un alta o una baja: crear un trámite (tipo, fecha prevista, responsable) → añadir tareas (tarea, asignado a, vencimiento)
  → aviso 7 días antes → el responsable marca las tareas como hechas → marcar el trámite como hecho
Personal: buscar nombres, departamentos y extensiones en el directorio de la aplicación de RR. HH.
```

## Primeros ajustes
1. Añada a las personas de RR. HH. al grupo de roles "RR. HH. y administración" y a los empleados a "Personal".
2. Compruebe la nota "Permisos de la lista de personal" de arriba.
3. Cambie las opciones de tipo de empleo, estado y tipo de trámite para que encajen con su empresa.
4. Si ya tiene una lista de personal, [impórtela](/es/data_import_export) en la lista de personal.

## Pantalla de resumen y aplicaciones de trabajo
- **Resumen de personal** (Exment, "Resumen de personal" en la Gestión de funciones): en una sola pantalla, el número de personas por estado, tipo de empleo y departamento, las próximas altas y bajas, y los contratos y titulaciones que terminan pronto. Los permisos de quien mira deciden qué filas se cuentan y se muestran.
- **[RR. HH.](/es/plugin_hr)** (plugin oficial): el directorio, la página de un empleado, mis tareas, y las cifras y trámites de RR. HH. Las reglas de la aplicación deciden qué se muestra a quién.

## Preguntas frecuentes
| Problema | Dónde mirar |
| --- | --- |
| Los empleados pueden ver los campos personales de otras personas | ¿Quitó "Ver todos los datos" de la lista de personal del grupo de roles "Personal"? |
| No llega el aviso de un trámite | ¿Está funcionando la [programación de tareas](/es/additional_task_schedule)? ¿Está escrita la fecha prevista? |

## Temas relacionados
- [Paquetes](/es/pack)
- [RR. HH. (plugin oficial)](/es/plugin_hr)
