# Resumen de personal
Vea en una sola pantalla la lista de personal y los trámites de altas y bajas del paquete de RR. HH.: la plantilla, quién entra y quién sale, las personas cuyo contrato o titulación vence pronto, y la plantilla por departamento y por tipo de empleo.

Nota: Esta función se puede usar en Exment v8.0.0 o posterior. Al principio está desactivada. En "[Gestión de funciones](/es/feature)", ponga "Resumen de personal" en "Usar".  
Nota: Funciona en un sitio que tenga instalado el paquete de RR. HH. (plantilla).

## Cómo abrirlo
Pulse [Resumen de personal] en la pantalla de la lista de personal o de los trámites de altas y bajas (la URL es `/hr_board`).

## La pantalla
![La pantalla del resumen de personal](../ja/img/hr_app/hr_app1.png)

| Panel | Contenido |
|---|---|
| Cantidades | Las personas en plantilla (con las que están en excedencia), las altas y bajas en 30 días, los contratos y titulaciones que vencen en 60 días |
| Altas y bajas | De los trámites no completados, los previstos en 30 días y los ya pasados (en rojo) |
| Contratos y titulaciones | Las personas cuyo "Fin de contrato" o "Vence la titulación" cae en 60 días, y las que ya pasaron. Para una titulación, también se muestra su nombre |
| Plantilla por departamento / Plantilla por tipo de empleo | El número de personas en plantilla y en excedencia |

- No se cuentan las personas que se han ido.

## Datos personales y permisos
Esta pantalla cuenta y muestra **solo los datos que puede leer quien mira**.

- A quien no tiene permiso para leer la tabla de la lista de personal no se le muestran ni la plantilla ni los nombres.
- Para quien tiene en la tabla el permiso "Ver datos asignados" (no "Ver todos los datos"), solo se cuentan los datos compartidos con esa persona.
- A quien no puede leer la tabla de los trámites de altas y bajas no se le muestra el panel de altas y bajas.

Los permisos se deciden en "[Grupos de roles](/es/role_group)". En el paquete de RR. HH., el grupo de roles "RR. HH. y administración" puede leer la lista de personal y los trámites.

## Sitios que instalaron el paquete de RR. HH. antes
Las columnas "Fin de contrato", "Titulación" y "Vence la titulación" de la lista de personal se añadieron en el paquete de RR. HH. de v8.0.0. Un sitio que instaló el paquete de RR. HH. antes no tiene estas columnas, así que no se muestra el panel de contratos y titulaciones. Para usarlo, añada a la tabla de la lista de personal columnas con los mismos nombres de columna (`contract_end`, `qualification` y `qualification_expiry`) (los vencimientos son fechas; la titulación es un texto de una línea).
