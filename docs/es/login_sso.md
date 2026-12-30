# Configuración de inicio de sesión (SSO)
De los ajustes para iniciar sesión en Exment, esta página trata el inicio de sesión único (SSO). Es una página para los administradores del sistema.  
El SSO es un mecanismo que permite iniciar sesión en Exment con la cuenta de un servicio externo (Google, Microsoft 365, el servidor de autenticación de la empresa, etc.).

- Los métodos de inicio de sesión que se pueden usar están en «Métodos de inicio de sesión», más abajo.
- Los pasos para añadir un proveedor están en «Cómo gestionar la configuración de inicio de sesión», más abajo.

## Métodos de inicio de sesión
Además del inicio de sesión estándar, Exment tiene varios métodos de inicio de sesión.

| Método | Cómo es el inicio de sesión | Uso principal | Página de configuración |
|---|---|---|---|
| Estándar | Se inicia sesión con el usuario y la contraseña registrados en Exment | Cuando no se usa ningún otro mecanismo de autenticación | [Configuración de inicio de sesión](/es/login_setting) |
| OAuth | Se inicia sesión en la pantalla de un proveedor registrado (Google, etc.) | Cuando se usan cuentas de Google, Microsoft 365, etc. | [Inicio de sesión único (OAuth)](/es/login_oauth) |
| SAML | Se inicia sesión en la pantalla de un proveedor registrado (Keycloak, etc.) | Cuando la empresa tiene un servidor de autenticación (IdP) | [Inicio de sesión único (SAML)](/es/login_saml) |
| LDAP | Se introducen el ID y la contraseña de LDAP (Active Directory, etc.) en la página de inicio de sesión de Exment | Cuando se usan el ID y la contraseña del Active Directory de la empresa | [Configuración de inicio de sesión (LDAP)](/es/login_ldap) |

Con OAuth y SAML, la pantalla de inicio de sesión aparece en el lado del proveedor. Con LDAP, Exment comprueba en el servidor LDAP el ID y la contraseña introducidos en la pantalla de inicio de sesión de Exment.

<figure class="dg" data-dg="sso" role="group" aria-label="Diagrama del flujo de inicio de sesión con SSO">
<div class="dg-row">
<div class="dg-node c-teal v"><i class="dg-i i-login"></i><div class="dg-t"><b>Inicio de sesión de Exment</b></div></div>
<div class="dg-col lanes">
<div class="dg-row keep">
<div class="dg-arrow"><span>Botón</span></div>
<div class="dg-node c-violet h"><i class="dg-i i-globe"></i><div class="dg-t"><b>Pantalla del proveedor</b><small>OAuth, SAML</small></div></div>
</div>
<div class="dg-row keep">
<div class="dg-arrow"><span>ID y contraseña</span></div>
<div class="dg-node c-gray h"><i class="dg-i i-server"></i><div class="dg-t"><b>Servidor LDAP</b><small>Exment lo comprueba</small></div></div>
</div>
</div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue main v"><i class="dg-i i-user"></i><div class="dg-t"><b>Buscar el usuario de Exment</b><small>Si no existe, crearlo (Crear usuario)</small></div></div>
</div>
<figcaption>Con OAuth y SAML, desde el botón de inicio de sesión de Exment se pasa a la pantalla del proveedor y, después de iniciar sesión, se vuelve a Exment. Con LDAP, Exment comprueba el ID y la contraseña en el servidor LDAP. En todos los casos, se busca o se crea el usuario de Exment y después se inicia sesión</figcaption>
</figure>

### Estándar
Es el método en el que se registra un usuario en la base de datos de Exment, se le pone una contraseña y se inicia sesión con ese usuario y esa contraseña.  


### OAuth
Es el método para iniciar sesión con el inicio de sesión único de tipo OAuth.  
Al pulsar el botón de inicio de sesión, se pasa a la pantalla de inicio de sesión del proveedor registrado antes, y allí se inicia sesión.  

- [Inicio de sesión único (OAuth)](/es/login_oauth)
  
※Ejemplos de proveedores:  

- Google
- Facebook
- Office365 (Microsoft 365)


### SAML
Es el método para iniciar sesión con el inicio de sesión único de tipo SAML.  
Al pulsar el botón de inicio de sesión, se pasa a la pantalla de inicio de sesión del proveedor registrado antes, y allí se inicia sesión.  
  
- [Inicio de sesión único (SAML)](/es/login_saml)
  
※Ejemplos de proveedores:  

- OpenAM
- Keycloak
- ADFS


### LDAP
Es el método para iniciar sesión con LDAP.  
Al introducir el ID y la contraseña en la página de inicio de sesión de Exment y pulsar el botón de inicio de sesión, se autentica con LDAP y se importan los datos del usuario.  
Solo se puede activar 1 configuración de inicio de sesión LDAP.
  
- [Configuración de inicio de sesión (LDAP)](/es/login_ldap)
  
※Ejemplos de proveedores:  

- Active Directory


## Sincronización de usuarios y organizaciones
Aquí se resume cómo se crean y se actualizan los usuarios de Exment al iniciar sesión con OAuth (Microsoft 365, Entra ID, Google, etc.), SAML o LDAP (Active Directory). No hay ningún mecanismo que sincronice a horas fijas con los usuarios y las organizaciones de otros servicios.

### Qué se sincroniza y en qué dirección
| Otro servicio | Dirección | Exment | Cuándo |
| --- | --- | --- | --- |
| Usuarios (nombre, dirección de correo y los demás campos asignados) | → | Usuarios | Al iniciar sesión. Si «Crear usuario» está en YES, se crean las personas que no existen. Si «Actualizar datos del usuario» está en YES, se actualizan en cada inicio de sesión a partir del segundo |
| Avatar | → | Avatar del usuario de inicio de sesión | Al crearlo y cuando «Actualizar datos del usuario» está en YES |
| (ninguno) | → | Grupos de roles | Solo al crear un usuario nuevo, se le pone en los grupos de roles de «Configuración de roles». Después no se cambian |
| Organizaciones, grupos y pertenencia | — | Organizaciones | No se sincronizan |

No se escribe nada de Exment a los otros servicios.

### Intervalo y ejecución a mano
- Solo funciona cuando esa persona inicia sesión. No hay ningún mecanismo que funcione a horas fijas (sincronización de directorio, SCIM).
- Los datos de las personas que no inician sesión no se actualizan.

### Conflictos y eliminaciones
- Cuando «Actualizar datos del usuario» está en YES, los valores del otro servicio sobrescriben los valores corregidos en Exment. Cuando está en NO, después de crearlo se quedan los valores de Exment.
- Aunque elimine o desactive un usuario en el otro servicio, el usuario de Exment se queda como está. Esa persona ya no puede iniciar sesión con SSO, pero el inicio de sesión con contraseña y las claves de API pueden seguir funcionando. Para las personas que dejan la empresa, desactive o elimine también el usuario de inicio de sesión en Exment.
- Las organizaciones se introducen desde otros sistemas con la [importación de datos](/es/data_import_export) o con [cambiar los miembros de organizaciones y grupos de roles por la API](/api_members).

### Cómo detenerla y registros
- Si «desactiva» una configuración de inicio de sesión, se detienen el inicio de sesión con ese método y la creación y actualización de usuarios. Los usuarios creados se conservan.
- La creación de usuarios y el resultado de los inicios de sesión quedan en el registro de inicios de sesión de la gestión de registros.

### Claves y permisos
- Según el método, hacen falta el ID de cliente y el secreto (OAuth), el certificado del IdP (SAML) o el usuario y la contraseña de enlace (LDAP). Los valores se crean en la pantalla de administración del otro servicio, con los pasos de la página de cada método.
- La pantalla de configuración de inicio de sesión la pueden usar los administradores del sistema.

## Cómo gestionar la configuración de inicio de sesión
1. Como administrador del sistema, abra «Configuración de administración» → «Configuración de inicio de sesión» en el menú de la izquierda (la URL es `http(s)://(URL de Exment)/login_setting`).
2. Pulse [+ Nuevo], arriba a la derecha.
3. En «Tipo de inicio de sesión», elija «OAuth», «SAML» o «LDAP». No se puede cambiar después de guardar.
4. En «Nombre visible de la configuración de inicio de sesión», escriba un nombre para distinguirla en la lista.
5. Introduzca los campos de cada método (proveedor, ID de cliente, certificado, servidor, etc.). Para ver qué hay que introducir, consulte la página de cada método.
    - [Inicio de sesión único (OAuth)](/es/login_oauth)
    - [Inicio de sesión único (SAML)](/es/login_saml)
    - [Configuración de inicio de sesión (LDAP)](/es/login_ldap)
6. Configure «Configuración de usuario».

    | Campo | Contenido |
    | --- | --- |
    | Columna de búsqueda de cuenta | La columna del usuario de Exment que se compara con el valor recibido del proveedor. Se elige entre las columnas únicas de la tabla de usuarios (dirección de correo, código de usuario, etc.). El valor inicial es la dirección de correo |
    | Crear usuario | YES: si inicia sesión un usuario que no existe en Exment, se crea el usuario. NO: hay que crear antes el usuario en Exment |
    | Configuración de roles | Aparece cuando «Crear usuario» está en YES. Los grupos de roles que se ponen al principio a los usuarios creados |
    | Actualizar datos del usuario | YES: en cada inicio de sesión, los datos del usuario de Exment se actualizan con los valores del proveedor |

7. En «Configuración del botón de inicio de sesión», configure el nombre y el color del botón que aparece en la pantalla de inicio de sesión (OAuth, SAML).
8. Pulse [Enviar] para guardar. En este momento todavía no está activada.
9. Pulse [Prueba de inicio de sesión], arriba a la derecha de la pantalla de edición, y compruebe que se puede iniciar sesión.
10. Al pulsar [Habilitar], se puede usar en la pantalla de inicio de sesión.

> ※La URL es la de la configuración estándar, sin «/admin» (sitios instalados de nuevo con v7.2.1 o posterior). Si `ADMIN_ROUTE_PREFIX` de `.env` tiene un valor (en los sitios instalados con versiones anteriores es «admin»), añada ese valor después de la URL del sitio (ejemplo: `http(s)://(URL de Exment)/admin/login_setting`). Para más detalles, consulte [Cambiar o quitar «admin» de la URL](/es/additional_prefix).

- En v7.0 y anteriores, añada «Configuración de inicio de sesión» al menú.  
Abra la página «Configuración de administración» > «Menú» y elija el tipo de menú «Menú del sistema». En el destino aparece «Configuración de inicio de sesión»; elíjala y guarde.  
※En v7.0 y anteriores, «Configuración de inicio de sesión» no aparece en el menú con la configuración por defecto.

![Lista de la configuración de inicio de sesión](../img/login/login_setting4.png)  
  

### Configuración de SSO
Son los ajustes de todo el SSO. Están en «Configuración detallada» de la pantalla «Configuración de inicio de sesión».  
※Solo aparece cuando hay 1 o más SSO activados.

#### Mostrar inicio de sesión predeterminado
Si lo pone en YES, se muestran el formulario de inicio de sesión que usa el ID y la contraseña de Exment y los botones de inicio de sesión.  
※Si quiere que solo se inicie sesión con SAML u OAuth, póngalo en NO. Deja de aparecer el formulario de inicio de sesión predeterminado, donde se introducen el ID de usuario y la contraseña.

![Pantalla de inicio de sesión con SSO](../img/quickstart/sso1.png)


#### Redirigir al inicio de sesión SSO
Si lo pone en YES, cuando el usuario abre la pantalla de inicio de sesión se pasa directamente a la página de inicio de sesión del SSO, sin mostrar la página de inicio de sesión de Exment.  
※Solo aparece cuando «Mostrar inicio de sesión predeterminado» está en NO. Tiene efecto cuando hay en total 1 solo proveedor de SAML u OAuth.

#### Dominios permitidos
Se rellena para limitar los dominios a los que se permite iniciar sesión. Si hay varios, introdúzcalos separados por saltos de línea.  
Si inicia sesión un usuario de un dominio distinto de los introducidos, aparece un error.  

Ejemplo: para permitir solo las cuentas de `example.co.jp` de la empresa, escriba `example.co.jp`.


### Desactivar la configuración del inicio de sesión SSO
Si por algún motivo quiere desactivar a la fuerza la configuración del inicio de sesión SSO, haga la siguiente configuración.  
Se usa, por ejemplo, cuando un error en la configuración del SSO impide que nadie pueda iniciar sesión.

- Abra el archivo «.env» de la carpeta del proyecto y añada lo siguiente.  
※Para ver cómo modificar los archivos de configuración, consulte [Lista de valores de configuración](/es/config).

~~~
EXMENT_CUSTOM_LOGIN_DISABLED=true
~~~

- Ejecute `php artisan config:cache` en la carpeta de Exment. Hasta entonces, el cambio no se aplica. Para más detalles, consulte [Aplicar el cambio](/es/config?id=Aplicar-el-cambio).

Con este ajuste, en la pantalla de inicio de sesión aparece el formulario normal de ID y contraseña. Cuando termine de corregirlo, elimine esta línea y ejecute otra vez `php artisan config:cache`.

Si no tiene contraseña de Exment, créela con el siguiente comando en el servidor (`--random=1` genera la contraseña automáticamente).

~~~
php artisan exment:resetpassword --user_code=(código de usuario) --random=1
~~~


### Validación al iniciar sesión con SSO
Al iniciar sesión con SSO, los datos del usuario recibidos del proveedor (en adelante, «usuario del proveedor») se comprueban (validación) con las siguientes reglas.  

- Si el usuario del proveedor no trae los datos de las columnas que son «Obligatorio» en la tabla de usuarios, hay un error.
- Si en la configuración de SSO «Crear usuario» está en YES y es la primera vez que se inicia sesión en Exment, se comprueba con los ajustes de la tabla de usuarios de Exment (caracteres permitidos, longitud del texto, etc.).
- Si en la configuración de SSO «Actualizar datos del usuario» está en YES y se inicia sesión con un usuario ya registrado en Exment, también se comprueba con los ajustes de la tabla de usuarios de Exment (caracteres permitidos, longitud del texto, etc.).

Cuando hay un error, la causa se muestra en la pantalla. También se escribe en el archivo de log.


### Otros
- Si ha actualizado de una versión anterior a v3.3.0 a v3.3.0 o superior, puede haber un error al iniciar sesión con un proveedor cuyo código de usuario contiene un «punto (.)».  
En ese caso, corríjalo así.
    - En «Configuración de columnas personalizadas» de la tabla «Usuario», abra la pantalla de edición de la columna «Código de usuario».
    - En la opción «Caracteres permitidos», marque «"." (punto)» y guarde.


- Con la configuración inicial, aunque cierre el navegador con la sesión iniciada, la sesión sigue iniciada hasta que pasa un tiempo (120 minutos).  
Puede hacer que la sesión se cierre automáticamente al cerrar el navegador. Abra el archivo «.env» y añada lo siguiente.  
※Para ver cómo modificar los archivos de configuración, consulte [Lista de valores de configuración](/es/config).

~~~
EXMENT_SESSION_EXPIRE_ON_CLOSE=true
~~~

- Después, ejecute `php artisan config:cache` ([Aplicar el cambio](/es/config?id=Aplicar-el-cambio)).

## Problemas frecuentes
| Síntoma | Qué comprobar |
| --- | --- |
| El botón de SSO no aparece en la pantalla de inicio de sesión | Si ha pulsado [Habilitar]. Si «Activo» está en YES en la lista |
| Aparece «No se ha configurado la biblioteca necesaria para ejecutar (método)» | Los pasos de `composer require` de la página de cada método ([SAML](/es/login_saml), [LDAP](/es/login_ldap), [OAuth](/es/login_oauth)) |
| Se inicia sesión en el proveedor, pero Exment da un error | «Crear usuario» está en NO y el usuario no existe en Exment. O no se cumplen las reglas de [Validación al iniciar sesión con SSO](?id=validación-al-iniciar-sesión-con-sso) |
| También se puede iniciar sesión con cuentas de otras empresas | Configure los [Dominios permitidos](#dominios-permitidos) |
| Por un error en la configuración del SSO, nadie puede iniciar sesión | [Desactivar la configuración del inicio de sesión SSO](?id=desactivar-la-configuración-del-inicio-de-sesión-sso) |
| No se puede activar un segundo LDAP | Solo se puede activar 1 LDAP. Desactive antes el otro LDAP |

## Página siguiente
- [Inicio de sesión único (OAuth)](/es/login_oauth)
- [Inicio de sesión único (SAML)](/es/login_saml)
- [Configuración de inicio de sesión (LDAP)](/es/login_ldap)
- [Autenticación en dos pasos: configuración del sistema](/es/login_2factor_setting)
