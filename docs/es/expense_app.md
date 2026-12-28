# Resumen de gastos
Vea en una sola pantalla las liquidaciones de gastos del paquete de solicitudes: el importe solicitado este mes, las solicitudes pendientes de aprobación, y los importes de este mes por departamento y por cuenta.

Nota: Esta función se puede usar en Exment v8.0.0 o posterior. Al principio está desactivada. En "[Gestión de funciones](/es/feature)", ponga "Resumen de gastos" en "Usar".  
Nota: Funciona en un sitio que tenga instalado el paquete de solicitudes (plantilla).

## Cómo abrirlo
Pulse [Resumen de gastos] en la pantalla de la lista de liquidaciones de gastos (la URL es `/expense_board`).

## La pantalla
![La pantalla del resumen de gastos](../ja/img/expense_app/expense_app1.png)

| Panel | Contenido |
|---|---|
| Cantidades | El importe y el número de solicitudes de este mes, y el número y el importe de las pendientes de aprobación |
| Liquidaciones pendientes de aprobación | Por la fecha de solicitud más antigua. También se muestran el solicitante, el departamento, los días desde la solicitud y el importe |
| Importes por departamento | Los totales de las liquidaciones de gastos de este mes por departamento |
| Importes por cuenta | Los totales de las líneas de las liquidaciones de gastos de este mes por cuenta |

- El importe de este mes es el total de las liquidaciones de gastos cuya fecha de solicitud está en este mes.
- Las pendientes de aprobación son las que están "en solicitud" en el flujo de trabajo (los datos están bloqueados y aún no se han completado). No se incluyen las devueltas ni las aprobadas.

## Permisos
Esta pantalla cuenta y muestra **solo los datos que puede leer quien mira**.

- Un solicitante (grupo de roles "Solicitantes") cuenta solo sus propias solicitudes.
- Un aprobador (grupo de roles "Aprobadores") cuenta todas las solicitudes.
- A quien no tiene permiso para leer las liquidaciones de gastos no se le muestran ni importes ni títulos.
- A quien no puede leer la tabla de las líneas de gastos no se le muestra el panel de los importes por cuenta.

## Sitios que instalaron el paquete de solicitudes antes
La columna "Departamento" de las liquidaciones de gastos se añadió en el paquete de solicitudes de v8.0.0. Un sitio que instaló el paquete de solicitudes antes no tiene esta columna, así que no se muestra el panel de los importes por departamento. Para usarlo, añada a la tabla de liquidaciones de gastos una columna de organización con el nombre de columna `department`, y póngala también en el formulario.
