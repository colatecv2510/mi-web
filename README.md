# nicocasado.com

Portfolio de Nicolás Casado. Sitio estático en HTML, CSS y JavaScript, sin framework ni compilación.

- `index.html`: página única con Proyectos, Herramientas y Contacto.
- `404.html`: página de error.
- `robots.txt` y `sitemap.xml`: indexación en buscadores.
- `css/tokens.css`: colores, tipografía y medidas. `css/styles.css`: estilos.
- `js/main.js`: abrir el proyecto enlazado y copiar el correo.
- `compartir.png`: imagen que sale al compartir el enlace (1200 × 630).
- `img/`: el retrato de la portada.
- `fonts/`: Bricolage Grotesque, Inter y JetBrains Mono, con sus licencias OFL.
- `_headers` y `_redirects`: cabeceras y redirecciones de Cloudflare Pages.

Las reglas de diseño están en `CLAUDE.md`.

## Probar en local

`python3 -m http.server 8000` y abrir `http://localhost:8000`. Este servidor no aplica `_headers` ni `_redirects`.

## Cloudflare Pages

Preset **None**, sin comando de compilación y `.` como directorio de salida.
