# Herramienta SNS (plugin oficial)
"Herramienta SNS" (Exment Plugin SNS) es el **plugin oficial** que envía mensajes a sus clientes mediante las cuentas de redes sociales de su empresa. Es gratuito.  
Esta página es para los administradores del sistema que instalan y configuran la herramienta SNS, y para el personal que envía mensajes con ella. **Hoy es compatible con la cuenta oficial de LINE (Messaging API).** Meta (Facebook, Instagram), X y Google llegarán próximamente y aparecen en las pantallas como "Próximamente".

- **Cuentas**: la lista de sus cuentas de redes sociales, con los amigos / seguidores, los mensajes enviados este mes y la última recepción. Un panel suma todas las cuentas
- **Amigos y etiquetas**: quien agrega la cuenta como amigo se añade solo a los amigos. Póngales etiquetas para acotar los destinatarios
- **Plantillas de mensajes**: texto, imagen y botones
- **Envío**: un mensaje a un amigo, difusiones acotadas por etiquetas (o a todos), mensajes por pasos (escenarios)
- **Baja y registro de mensajes**: un amigo puede detener y reanudar los mensajes con una palabra o un botón. Lo enviado y lo recibido queda registrado

- Código fuente y descripción: [exceedone/exment-plugins (sns)](https://github.com/exceedone/exment-plugins/tree/main/sns)
- Licencia: GPL-3.0 (la misma que Exment)
- Nombre en la lista de plugins: Exment Plugin SNS (herramienta de redes sociales). El nombre interno es `ExmentSns` y la URL es `/admin/plugins/exment_sns`.
- Las cuentas, los amigos, las etiquetas, las plantillas de mensajes, los escenarios y las difusiones son tablas normales de Exment, así que sus columnas, vistas, permisos y API funcionan como siempre.

No es la [Integración con LINE](/es/line) del propio Exment, que envía los avisos de Exment al personal. **Use un canal de LINE distinto del que usa Exment para sus avisos de LINE** (un canal solo puede tener una URL de webhook).

## Flujo de trabajo
```
Administrador del sistema: instalar y usar "Herramienta SNS" → configuración inicial → añadir una cuenta de LINE (ID y secreto del canal) → poner la URL del webhook en LINE, activar el webhook y el envío
Personal y remitentes de SNS: etiquetas y plantillas → escenarios (mensajes por pasos) → difusión: prueba y luego envío → registro de mensajes y panel
```

Las funciones empiezan desactivadas: no se envía nada hasta que se activa "Enviar a SNS".

## Requisitos
- Exment 7.3.3 o posterior (usa la gestión de funciones y el cifrado de secretos).
- Exment debe estar publicado en una URL `https://` con un certificado SSL válido, a la que LINE pueda llegar desde internet (LINE envía a la URL del webhook los nuevos amigos, los bloqueos y los mensajes).
- La [programación de tareas](/es/additional_task_schedule) debe estar en marcha. El trabajo de cada minuto del plugin envía los mensajes por pasos, las difusiones programadas y los reintentos.
- Una cuenta oficial de LINE con la Messaging API activada y **un canal solo para este plugin**.

## Antes de empezar: el lado de LINE
Haga lo siguiente en [LINE Developers](https://developers.line.biz/) y en LINE Official Account Manager.

1. Cree una cuenta oficial de LINE y active la Messaging API. Así se crean un proveedor y un canal de Messaging API. **Un canal de Messaging API es una cuenta de la herramienta SNS.**
2. En "Basic settings" del canal, busque el **ID del canal** (un número) y el **secreto del canal** (32 letras y cifras). Los introducirá después en Exment.
3. Si este plugin envía el saludo y las respuestas, desactive las respuestas automáticas y el mensaje de bienvenida de LINE.

No use el canal que la [Integración con LINE](/es/line) de Exment usa para los avisos. Un canal solo puede tener una URL de webhook, así que una de las dos dejaría de recibir.

## Instalación y configuración inicial
Nota: está en preparación para su publicación (0.2.0). Cuando se publique, se podrá instalar como los demás plugins oficiales, desde "Plugins oficiales gratuitos (incluidos con Exment)" de la "Gestión de funciones" y desde [Releases de GitHub](https://github.com/exceedone/exment-plugins/releases) ([Lista de plugins oficiales y paquetes](/es/plugin_official)).

1. Instale el plugin y ponga "Herramienta SNS" en "Usar" en "Configuración de administración" → "[Gestión de funciones](/es/feature)" (vea la sección siguiente).
2. Abra "SNS" en el menú de la izquierda (o `/admin/plugins/exment_sns`), abra "Configuración inicial" y pulse "Ejecutar la configuración". Se crean las tablas (cuentas, amigos, etiquetas, plantillas de mensajes, escenarios y sus pasos, difusiones, consentimientos) y los grupos de roles (Administradores de SNS, Personal de SNS, Remitentes de SNS).
3. Ponga a los usuarios en los grupos de roles ([Roles y permisos](/es/plugin_sns?id=Roles-y-permisos)).

Volver a ejecutar la configuración conserva lo que ya existe, incluido lo que usted cambió ("Ejecutar de nuevo (añadir lo que falta)"). Vuelva a ejecutarla después de una actualización cuando la pantalla diga que hay una versión más reciente de las tablas.

## Activar las funciones (gestión de funciones)
El plugin tiene tres filas en "Configuración de administración" → "Gestión de funciones". **Al instalar el plugin, todas están en "no usar".** Mientras una fila está desactivada, sus pantallas y direcciones responden 404.

| Fila | Qué abarca |
| --- | --- |
| "Herramienta SNS" (`exment_sns.app`) | Las pantallas del plugin, el trabajo de cada minuto, el panel |
| "Enviar a SNS" (`exment_sns.send`) | Todo envío a las redes sociales (mensajes por pasos, difusiones, un mensaje a un amigo, saludos, respuestas). Mientras está desactivado, no se envía nada. Lo programado se conserva y continúa al activarlo |
| "Webhook de SNS" (`exment_sns.webhook`) | Las direcciones públicas que usan las redes sociales para avisar de nuevos amigos, bloqueos, mensajes y pulsaciones de botones (`/exment-sns/webhook/{sns}/{key}`, una por cuenta) |

- "Enviar a SNS" y "Webhook de SNS" solo funcionan mientras "Herramienta SNS" está en "Usar".
- Mientras "Enviar a SNS" o "Webhook de SNS" está desactivado, las pantallas del plugin lo indican arriba, con el enlace "Abrir la gestión de funciones".
- Un sitio de demostración (el modo demo de Exment) nunca envía, aunque esté activado.

Un buen orden: activar "Herramienta SNS", conectar la cuenta y probarla, activar "Webhook de SNS" y, por último, activar "Enviar a SNS".

## Añadir una cuenta de LINE
En "Cuentas" (la primera pantalla del plugin), un administrador de SNS pulsa "Añadir una cuenta". Deje "Red social" en "LINE" e introduzca lo siguiente.

| Campo | Qué introducir |
| --- | --- |
| "Nombre" | El nombre que se muestra en el plugin |
| "ID básico" | El ID que empieza por @ (por ejemplo, `@abc1234`). Solo para mostrar |
| "Estado" | "En uso" o "Detenido". Desde una cuenta detenida no se envía nada |
| "Zona horaria" | Se usa para las horas sin envío y para "Días después a las" de los mensajes por pasos (por ejemplo, `Asia/Tokyo`) |
| "Horas sin envío (desde)" / "Horas sin envío (hasta)" | En esas horas no se envían mensajes por pasos; se pasan al final del intervalo (por ejemplo, de 21:00 a 9:00) |
| "Saludo al agregar como amigo" | La plantilla que se envía cuando alguien agrega la cuenta como amigo. Se envía como respuesta, así que no cuenta en los mensajes del mes |
| "Palabras para darse de baja" / "Palabras para darse de alta" | Una por línea. Al principio, "配信停止" y "stop" / "配信再開" y "start" ([Baja](/es/plugin_sns?id=Baja)) |

No cambie después la "Red social" de una cuenta.

### Configuración de la conexión
La pantalla de la cuenta muestra el estado, la zona horaria, las horas sin envío, "Conexión" ("Configurado" o "Sin configurar"), la "URL del webhook" y las últimas solicitudes de LINE. Debajo, un administrador de SNS introduce la "Configuración de la conexión (solo administradores de SNS)".

1. En "Token de acceso", elija "Obtener cada vez un token de corta duración con el ID y el secreto del canal (recomendado)".
2. Introduzca el "ID del canal" y el "Secreto del canal" de LINE Developers y pulse "Guardar".

- Con "Usar un token de larga duración", pega en su lugar un "Token de acceso del canal de larga duración". Un token de larga duración no caduca nunca y, si se filtra, cualquiera puede enviar mensajes desde esta cuenta. Use tokens de corta duración siempre que pueda.
- Los valores introducidos se guardan cifrados y no se vuelven a mostrar. La pantalla solo dice "Configurado" o "Sin configurar". Deje un campo vacío para mantener el valor actual.
- En la lista de cuentas, una cuenta sin configuración de conexión muestra "Conexión aún no configurada".

### Probar la conexión
Pulse "Probar la conexión". Si funciona, aparece "Conectado a LINE (nombre del bot)" y los mensajes que quedan este mes. Si falla, el motivo aparece tras "No se pudo conectar a LINE:".

### URL del webhook
1. Copie la "URL del webhook" de la pantalla de la cuenta (`https://<sitio>/exment-sns/webhook/line/<clave de 24 caracteres>`).
2. En la configuración "Messaging API" del canal en LINE Developers, introdúzcala como "Webhook URL" y active "Use webhook" y "Webhook redelivery".
3. Ponga "Webhook de SNS" en "Usar" en la gestión de funciones y pulse "Verify" en LINE Developers.
4. Cuando "Último contacto de la red social" de la pantalla de la cuenta muestre una hora, la conexión está hecha.

- La clave de la URL no es secreta: lo que la protege es la firma de LINE, que se comprueba con el secreto del canal.
- "Generar una nueva clave de webhook" cambia la URL. Vuelva a introducir la nueva URL en LINE Developers.
- Si no llega nada, "Última solicitud de LINE rechazada" de la pantalla de la cuenta muestra la hora y el motivo ([Problemas frecuentes](/es/plugin_sns?id=Problemas-frecuentes)).

## Amigos y etiquetas
- Quien agrega la cuenta de LINE como amigo aparece solo en "Amigos". Bloquear y desbloquear cambian su "Estado" ("Amigo" o "Bloqueado").
- "Amigos" se puede acotar por cuenta, etiqueta y estado. La pantalla de un amigo muestra sus etiquetas, la baja, los escenarios en los que está y los mensajes con él.
- Las etiquetas se crean en la tabla "Etiquetas de SNS" (desde "Tablas" en la parte superior del plugin). Se ponen en "Etiquetas" del amigo, con un botón de un mensaje (`tag_add` / `tag_remove`) o después de un paso de un escenario.
- Las etiquetas sirven para acotar las difusiones y para iniciar y detener escenarios.
- Si un amigo es miembro de su personal, vincúlelo a un usuario de Exment en "Usuario de Exment vinculado".

## Plantillas de mensajes
Las plantillas se crean en la tabla "Plantillas de mensajes de SNS". Se usan en los mensajes a un amigo, las difusiones, los escenarios y el saludo.

| Tipo | Contenido |
| --- | --- |
| "Texto" | Un texto. `{name}` se convierte en el nombre visible del amigo (vacío en las difusiones) |
| "Imagen" | Una imagen de una URL `https://` |
| "Botones" | Un título, un texto y hasta 4 botones, con una imagen encima si lo desea. El texto puede tener hasta 160 caracteres (60 con título o imagen). Introduzca el "Texto alternativo (se muestra en las notificaciones)" |

Escriba los botones uno por línea como `etiqueta|acción|valor`. Las acciones son `url`, `message`, `tag_add`, `tag_remove`, `scenario` y `optout` (el valor es el ID de una etiqueta o de un escenario). Ejemplo: `Ver más|url|https://example.com/`

## Enviar a un amigo
En la pantalla de un amigo, "Enviar a este amigo" envía una plantilla o un texto que usted escribe. Usa 1 mensaje del mes. No se puede enviar a un amigo que ha bloqueado la cuenta o se ha dado de baja. Pueden enviar los remitentes de SNS y los administradores de SNS.

## Difusiones
El personal de SNS crea una difusión como borrador y la prueba; después, un remitente de SNS la envía.

1. En "Difusiones", pulse "Nueva difusión" e introduzca "Asunto", "Cuenta", "Destinatarios" ("Acotar por etiquetas" o "Todos"), "Etiquetas (cualquiera de ellas)", "Etiquetas excluidas", "Plantillas de mensajes" (hasta 5) y "Enviar el".
2. Pulse "Enviar una prueba (a los amigos de prueba)". Se envía a los amigos con "Destinatario de prueba" en Sí; póngalo en su propio registro de amigo (su propio LINE). Si el contenido cambia después de la prueba, vuelva a probar.
3. Un remitente de SNS (o un administrador de SNS) comprueba el número de destinatarios y los mensajes que quedan este mes, y pulsa "Enviar". Con una fecha futura en "Enviar el", el botón es "Programar".

- **Si no quedan suficientes mensajes este mes, no se envía nada.** Los amigos dados de baja no se cuentan.
- "Acotar por etiquetas" envía a los amigos con cualquiera de las etiquetas, de 500 en 500 por solicitud (multicast). "Todos" usa el broadcast de LINE si nadie se ha dado de baja; si no, se envía por multicast sin los amigos dados de baja.
- Una difusión programada la envía el trabajo de cada minuto a su hora. "Cancelar la programación" funciona hasta 5 minutos antes.
- Una difusión enviada no se puede deshacer.

## Mensajes por pasos (escenarios)
Un escenario envía varios mensajes uno tras otro, por ejemplo después de que alguien agregue la cuenta como amigo.

1. En la tabla "Escenarios de SNS", introduzca "Nombre", "Cuenta" e "Inicio": "Agregado como amigo", "Etiqueta añadida" (con una "Etiqueta de inicio") o "Manual o botón". Las "Etiquetas de parada" detienen el escenario para los amigos que tengan alguna. Con "Un amigo puede volver a entrar", un amigo que terminó puede entrar de nuevo.
2. Añada sus pasos en "Pasos de escenarios de SNS": "Orden" (desde 1), "Espera" ("Minutos después" del paso anterior, o "Días después a las" una hora de la zona horaria de la cuenta), "Plantillas de mensajes" (hasta 5), "Enviar solo con estas etiquetas", "No enviar con estas etiquetas" y las etiquetas que se añaden o se quitan tras el envío.
3. Ponga el "Estado" del escenario en "En uso" ("Borrador" y "Detenido" no envían nada).

- El trabajo de cada minuto envía los pasos que tocan. Justo antes de cada envío vuelve a comprobar que la persona sigue siendo amigo, no se ha dado de baja, no tiene una etiqueta de parada y que no son horas sin envío (en ese caso espera a que terminen).
- Un amigo recibe cada paso una sola vez. Cada envío usa 1 mensaje del mes.
- Una etiqueta añadida después de un paso puede iniciar otro escenario que empiece con esa etiqueta.

## Baja
- Cuando un amigo envía una de las "Palabras para darse de baja" (al principio "配信停止" o "stop") o pulsa un botón con la acción `optout`, se detienen sus mensajes y los escenarios en curso. Una de las "Palabras para darse de alta" ("配信再開" o "start") los reanuda. El amigo recibe cada vez una respuesta breve.
- En la pantalla del amigo, "Detener mensajes" y "Reanudar mensajes" hacen lo mismo.
- A un amigo dado de baja no se le envía nada, salvo las pruebas.

## Registro de mensajes y panel
- "Registro de mensajes" muestra lo enviado y lo recibido: la hora, la dirección, el tipo, un resumen, el número de destinatarios y el estado ("En espera", "Esperando reintento", "Enviado", "Fallido", etc.). Se puede acotar por cuenta.
- Los envíos que fallan con 429, un error 5xx o un tiempo de espera agotado se reintentan tras 10 segundos, 30 segundos, 2 minutos y 10 minutos con la misma clave de reintento, para que un amigo no reciba dos veces el mismo mensaje. 400 y 403 no se reintentan; el motivo queda en el registro.
- "Panel" muestra todas las cuentas juntas y luego cada cuenta: amigos, bloqueos, enviados en 30 días, los mensajes que quedan este mes, gráficos diarios de nuevos amigos, bloqueos y envíos, y los botones más pulsados. Se puede acotar a una cuenta. También se puede poner en un [panel](/es/dashboard) de Exment como caja "Plugin".
- Los cuerpos de los webhooks se eliminan a los 30 días, y el contenido de los envíos (guardado para los reintentos) a los 180 días.

## Roles y permisos
La configuración inicial crea tres grupos de roles. Un administrador del sistema añade a las personas en "[Grupos de roles](/es/role_group)".

| Grupo de roles | Puede |
| --- | --- |
| "Administradores de SNS" (`sns_admin_group`) | Las cuentas y su configuración de conexión (secreto, tokens), y todo lo demás |
| "Personal de SNS" (`sns_staff_group`) | Amigos, etiquetas, plantillas de mensajes, escenarios, borradores y pruebas de difusiones. No puede enviar difusiones |
| "Remitentes de SNS" (`sns_sender_group`) | Enviar, programar y cancelar difusiones. Enviar a un amigo |

Los administradores del sistema pueden hacer todo lo que puede un administrador de SNS. Los usuarios que no están en ninguno ven "No tiene permiso para usar esta pantalla". La entrada "SNS" del menú solo se muestra a quienes pueden usarla.

## Seguridad y datos personales
- El secreto del canal y los tokens de acceso se guardan cifrados, aparte de las tablas que se ven. Nunca se muestran en las pantallas ni se escriben en los registros (tampoco el cuerpo ni los encabezados de una solicitud).
- **El envío está desactivado al principio.** No se envía nada hasta que se activa "Enviar a SNS" en la gestión de funciones, y al desactivarlo se detiene todo envío de inmediato.
- Se rechaza toda solicitud de webhook sin una firma correcta de LINE. Tras demasiadas solicitudes incorrectas desde la misma dirección, esta se rechaza durante 30 minutos.
- Para cambiar `APP_KEY`, no use `php artisan key:generate` (los secretos guardados ya no se podrían leer). Haga una copia de seguridad y ejecute `php artisan exment:app-key rotate` y, después, `php artisan exment:app-key migrate`. También se trasladan los secretos del plugin.
- El ID, el nombre visible, la imagen y los mensajes de un amigo son datos personales. Escriba la finalidad y un enlace a sus condiciones en la plantilla de saludo. Los consentimientos se pueden guardar en "Consentimientos de SNS".

## Próximamente: Meta, X y Google
"SNS" en "Cuentas" muestra Meta (Facebook, Instagram), X y Google con "Próximamente". Todavía no se pueden usar: no envían ni reciben nada. Cuando estén disponibles, las cuentas se añadirán desde el mismo lugar, y los amigos, las etiquetas, las plantillas, los escenarios y las difusiones funcionarán igual.

## Problemas frecuentes
| Problema | Qué comprobar |
| --- | --- |
| La pantalla da 404 | ¿Está "Herramienta SNS" en "Usar" en la gestión de funciones? |
| "La herramienta SNS aún no se ha configurado." | Ejecute la "Configuración inicial" |
| No se envía nada | ¿Está "Enviar a SNS" en "Usar"? ¿Está la cuenta "En uso"? ¿Funciona la [programación de tareas](/es/additional_task_schedule) (mensajes por pasos, difusiones programadas)? Un sitio de demostración nunca envía |
| "Verify" de LINE Developers falla | ¿Está "Webhook de SNS" en "Usar"? Mire "Última solicitud de LINE rechazada" en la pantalla de la cuenta |
| `signature_mismatch` | El secreto del canal no corresponde al canal de la URL. Vuelva a introducir el secreto del canal de "Basic settings" |
| `key_unknown` | Una URL antigua o la URL de otra cuenta. Tras "Generar una nueva clave de webhook", introduzca la nueva URL en LINE Developers |
| `rate_limited` | Llegaron demasiadas solicitudes incorrectas desde esa dirección. Espere 30 minutos y compruebe la URL y el secreto |
| Dejaron de llegar los avisos de la integración con LINE de Exment | Ambos usan el mismo canal. Use un canal propio para este plugin |
| "No quedan suficientes mensajes este mes" | Compruebe el plan de la cuenta oficial de LINE. "Probar la conexión" muestra los mensajes que quedan |
| No llega la prueba de una difusión | Ponga "Destinatario de prueba" en Sí en su propio registro de amigo |

## Temas relacionados
- [Lista de plugins oficiales y paquetes](/es/plugin_official)
- [Integración con LINE](/es/line)
- [Gestión de funciones](/es/feature)
- [Programación de tareas](/es/additional_task_schedule)
- [README (GitHub)](https://github.com/exceedone/exment-plugins/blob/main/sns/README.md)

## Página siguiente
[Notas de la versión](/release_note)
