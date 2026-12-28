# Vistas combinadas

Esta lista de solo lectura permite consultar cuántas unidades de cada producto pidió cada cliente.

## Configurar el acceso

La función está desactivada inicialmente. Un administrador del sistema activa **Vistas combinadas** en [Gestión de funciones](/es/feature), elige todos los usuarios o determinados grupos de roles y guarda los cambios. Si restringe el acceso por grupos y no marca ninguno, solo podrán entrar los administradores del sistema. Abra [Vista personalizada](/es/view) en Clientes y elija **Vistas combinadas**.

Se necesitan permisos para ver datos y configurar vistas en cada tabla. Se excluyen las tablas del sistema, los campos cifrados, los archivos, las imágenes y el texto enriquecido.

## Calcular las cantidades

1. Pulse el nombre del cliente. Conserve el ID para distinguir clientes con el mismo nombre o quítelo con ×.
2. Siga los enlaces al pie de las tarjetas hasta Pedidos, Líneas de pedido y Productos. Pulse el nombre del producto y la cantidad de la línea.
3. Elija **Solo filas coincidentes** entre las tarjetas y **Total** para la cantidad. Al calcular, se agrupan las filas con los mismos valores en los demás campos.
4. Filtre por fecha de pedido y use **Filtrar resultados** para ver totales de 10 o más. En la primera lista, ordene los totales de mayor a menor y pulse **Ejecutar**.

## Combinar filas

Pulse **Añadir tabla** y arrastre un campo sobre otro o pulse **Añadir campos para comparar**. Todos los pares deben coincidir. A la izquierda está el resultado anterior y a la derecha la tabla nueva.

- **Solo filas coincidentes**
- **Conservar toda la izquierda**
- **Conservar toda la derecha**
- **Conservar ambos lados**
- **Todas las combinaciones**

Si conserva la izquierda, también verá pedidos sin envío. Use **Filas con valor** sobre el ID del envío para contar solo los envíos. **Número de filas** incluye las filas sin envío. Varios envíos repiten el importe del pedido. Revíselo antes de sumarlo. Con todas las combinaciones, 10 pedidos y 20 envíos producen 200 filas.

## Añadir listas y guardar

**Añadir lista** copia la lista actual. Use el mismo número y orden de columnas en cada lista. Se usan los encabezados de la primera. Elija **Quitar filas duplicadas** o **Conservar filas duplicadas**. Escriba un nombre y pulse **Guardar como vista personal**. Solo se guarda la configuración. Cada vez que se ejecuta la vista, los resultados y los cálculos incluyen únicamente datos visibles para el usuario en ese momento.
