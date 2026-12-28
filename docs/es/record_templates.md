# Plantillas de registros
Una combinación de datos padre y datos hijo que se usa a menudo puede usarse como plantilla. En la pantalla de creación, al elegir una plantilla, se abre la pantalla de creación con sus valores y sus datos hijo (uno a muchos) ya rellenados.

Nota: Esta función se puede usar en Exment v8.0.0 o posterior. Al principio está desactivada. En "[Gestión de funciones](/es/feature)", ponga "Plantillas de registros" en "Usar".

## Preparación
1. Cree una [vista](/es/view) que decida qué datos son plantillas. Por ejemplo, añada una columna YES/NO "Plantilla" y haga una vista filtrada por "Plantilla es YES".
1. Cree los datos que serán plantillas de modo que entren en esa vista (por ejemplo, ponga "Plantilla" en YES).
1. En la [configuración de la tabla](/es/table), elija esa vista en "Vista de las plantillas".

## Cómo usarlo
En la pantalla de creación de datos, pulse [Desde una plantilla] arriba y elija una plantilla. Igual que con "Duplicar como nuevo" de la lista, se abre la pantalla de creación con los valores y los datos hijo (uno a muchos) rellenados.

- Al guardar, se crean datos nuevos y datos hijo nuevos. Los datos de la plantilla no cambian.
- Los archivos y los valores de numeración automática no se copian (igual que en "Duplicar como nuevo").
- Solo se listan los datos de la vista que puede leer quien mira (hasta 50, en el orden de la vista).
- No aparece en la pantalla de edición de datos.
