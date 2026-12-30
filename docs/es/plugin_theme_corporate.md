# Tema corporativo (ExmentThemeCorporate, plugin oficial)
El aspecto del sitio (tema) pensado para el sitio de una empresa o un portal interno. Es gratuito.

Nota: está en preparación para su publicación (0.1.0). Cuando se publique, se podrá instalar como los demás plugins oficiales, desde "Plugins oficiales gratuitos (incluidos con Exment)" de la "Gestión de funciones" y desde [Releases de GitHub](https://github.com/exceedone/exment-plugins/releases) ([Lista de plugins oficiales y paquetes](/es/plugin_official)).

- Nombre: Exment Plugin Theme Corporate (Empresa). El nombre interno es `ExmentThemeCorporate` y el tipo es tema.
- Código fuente: [exceedone/exment-plugins (theme-corporate)](https://github.com/exceedone/exment-plugins/tree/main/theme-corporate)
- Está en desarrollo (0.1.0).

## Qué permite hacer
- Color azul oscuro, menú de la izquierda azul marino y cabecera blanca con una línea fina del color de acento.
- Pie de página de empresa: el nombre del sitio, el año y enlaces (`settings.footer_links` de `theme.json`).
- Pantalla de inicio de sesión en 2 columnas: imagen a la izquierda y campos a la derecha. En el móvil, la imagen pasa a ser una franja arriba.
- Mantiene los colores del tema también en el modo oscuro.

## Requisitos
- Exment 7.3.3 o superior. "Separar el menú en trabajo y administración" activado en la Gestión de funciones.

## Instalación
1. Instale el plugin ([Lista de plugins oficiales y paquetes](/es/plugin_official)).
2. En "Apariencia", elija "Empresa (Corporate)".

## Qué se puede cambiar
| Archivo | Contenido |
| --- | --- |
| `theme.json` | El tema base (standard), los colores (`variables`), las hojas de estilo (`css`) y los enlaces del pie de página (`settings`) |
| `views/admin/partials/footer.blade.php` | El pie de página de empresa |
| `assets/corporate.css` | La cabecera, el menú de la izquierda, el pie de página y la pantalla de inicio de sesión |
| `assets/login.svg` | La imagen de la pantalla de inicio de sesión |

Para adaptar los colores o los enlaces a su empresa, vuelva a instalar un zip con estos archivos corregidos.

## Temas relacionados
- [Lista de plugins oficiales y paquetes](/es/plugin_official)
