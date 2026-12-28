# Plazos y totales de contratos
Vea en una sola pantalla los contratos del [paquete de gestión de contratos](/es/template): los contratos que terminan pronto, los contratos cuyo aviso de cancelación o renovación vence pronto, y los totales de los importes.

Nota: Esta función se puede usar en Exment v8.0.0 o posterior. Al principio está desactivada. En "[Gestión de funciones](/es/feature)", ponga "Plazos y totales de contratos" en "Usar".  
Nota: Funciona en un sitio que tenga instalado el paquete de gestión de contratos (plantilla).

## Cómo abrirlo
Pulse [Plazos y totales] en la pantalla de la lista de contratos (la URL es `/contracts`).

## La pantalla
![La pantalla de plazos y totales de contratos](../ja/img/contract_app/contract_app1.png)

| Panel | Contenido |
|---|---|
| Cantidades | El número de contratos vigentes, de contratos que terminan en 30 días, de los que terminan en 90 días y de los que tienen el aviso próximo |
| Avisos de cancelación o renovación | Los contratos cuyo aviso vence en 30 días, y aquellos cuyo plazo de aviso ya pasó pero el contrato sigue (en rojo). El plazo de aviso es la fecha de fin menos el "periodo de aviso (días)" |
| Contratos que terminan en 90 días | Por la fecha de fin más cercana. También se muestran el tipo, el estado, la renovación automática y el importe |
| Importes de los contratos vigentes | La cantidad y el importe de cada tipo, y su total |

- Un contrato vigente es el que tiene el estado "Activo" o "En renovación".
- Solo se cuentan los contratos que puede leer quien mira (según los permisos de la tabla).
- Pulse una fila para abrir la pantalla de ese contrato. Una lista muestra hasta 50 filas.
