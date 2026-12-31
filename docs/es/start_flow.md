# Pasos hasta empezar a trabajar con Exment
Estos son los pasos desde que se instala Exment hasta que se empieza a usar en el trabajo.  
Se resume quién hace qué, por rol.

![Pasos hasta empezar a trabajar: 1 Instalación, 2 Configuración inicial, 3 Tablas y columnas, 4 Usuarios y permisos, 5 Uso](img/start_flow/fig-start-flow.webp)

El orden es: instalar, hacer la configuración inicial, crear las tablas y columnas, configurar los usuarios y permisos y, por último, registrar los datos y usarlos. También puede añadir las tablas y columnas juntas con una plantilla. Solo cuando hace falta, un desarrollador añade funciones con plugins.

### Roles
Las personas que participan en Exment tienen estos 4 roles. Cada responsable hace su parte de la configuración de Exment.  
※Según la empresa, una persona puede tener varios roles; por ejemplo, el responsable de infraestructura puede ser también el administrador.

- ##### Responsable de infraestructura  
→La persona que hace los trabajos del servidor, como instalar Exment en el servidor o actualizarlo

- ##### Administrador  
→La persona que hace los ajustes para usar Exment, como la configuración inicial después de instalar o añadir tablas y columnas

- ##### Usuario (usuario general)  
→La persona que registra, edita y elimina datos en las tablas preparadas por el administrador

- ##### Desarrollador  
→La persona que desarrolla ampliaciones de Exment cuando hace falta una función especial, por ejemplo al usar plugins  

### Pasos

#### 【Responsable de infraestructura】
- [Instalación](/es/quickstart)  
Instala Exment en el servidor.  

- [Actualización](/es/update)  
Cuando sale una versión nueva de Exment, inicia sesión en el servidor y lo actualiza.  

#### 【Administrador】
1. [Configuración inicial](/es/first_setting): justo después de instalar, registre los datos necesarios, como el nombre del sitio y el ID de inicio de sesión del primer administrador.
2. Cree las tablas. Elija una de estas dos formas.
    - Con una [plantilla](/es/template) se añaden de una vez tablas y columnas personalizadas.
    - Para su propio trabajo, cree usted las [tablas personalizadas](/es/table) (por ejemplo, «Clientes») y las [columnas personalizadas](/es/column) (por ejemplo, «Nombre del cliente»).
3. Introduzca un dato para probar. Si empieza ahora, siga el [Ejemplo: crear una tabla de clientes](/es/table?id=example-customer-table), que va desde la creación de la tabla hasta el primer dato.
4. Si hace falta, ajuste la pantalla de entrada ([formulario personalizado](/es/form)) y las listas ([vista personalizada](/es/view)), y compruebe con la [búsqueda](/es/search) que los datos se encuentran.
5. [Importación](/es/data_import_export): si tiene datos en Excel o CSV, métalos de una vez.
6. [Roles y permisos](/es/permission): decida quién puede ver y editar cada tabla.
7. [Usuarios y usuarios con acceso](/es/user): registre a los usuarios y permítales iniciar sesión.
8. [Grupos de roles](/es/role_group): configure los permisos decididos y registre a los usuarios.
9. [Menú](/es/menu): sirve para ordenar por grupos el menú de la izquierda. Si al crear la tabla puso «Agregar al menú» en YES, no hace falta añadirla otra vez.

#### 【Usuario (usuario general)】
- [Datos](/es/data)  
Añade, actualiza, consulta y elimina datos en las tablas personalizadas que configuró el administrador.  

- [Búsqueda](/es/search)  
Puede buscar fácilmente los datos registrados.  


#### 【Desarrollador】
- [Plugin](/es/plugin_quickstart)  
Cuando hace falta ampliar las funciones de Exment, sube plugins para añadir funciones.

## Página siguiente
- Si todavía no ha instalado Exment: [Instalación](/es/quickstart)
- Si ya ha terminado la instalación: [Configuración inicial](/es/first_setting)
