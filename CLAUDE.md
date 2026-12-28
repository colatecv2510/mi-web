# nicocasado.com

Portfolio de Nicolás Casado. HTML, CSS y JS estáticos, sin framework ni build. Se publica en Cloudflare Pages.

- Local: `python3 -m http.server 8000` (en Windows, `py -m http.server 8000`). No aplica `_headers` ni `_redirects`.
- Rutas absolutas (`/css/...`). Sin CSS ni JS en línea: la CSP de `_headers` los bloquea.

## Contenido
- Solo datos reales confirmados por Nicolás. Nada inventado ni marcadores de plantilla; si falta un dato, se pregunta.
- Estudiante de 2º de ASIR (2025–2027), en curso. No escribir "Técnico Superior" ni "FCT 2026".
- Frases cortas y concretas, en español.
- Dos capas. A la vista: qué hace y para qué sirve, sin siglas, para cualquier persona. Los títulos de proyecto también: sin siglas ni nombres de producto. En el desplegable: arquitectura y qué resuelve, con datos técnicos y sin repetir el resumen. Las tecnologías: a la vista en el proyecto destacado y dentro del desplegable en los demás.
- El código de muestra se rotula como ejemplo si no es el real.
- Contacto: solo correo y perfiles. No repetir un dato en dos sitios; única excepción, el botón "Escríbeme" y los perfiles de la portada, para poder contactar sin bajar.
- Cada herramienta enlaza con el proyecto donde se usó. Si ningún proyecto la demuestra, no entra.
- "Actualizado" en el pie se cambia a mano al publicar.

## Diseño
Dirección: cartel, no panel de control. Una foto real, letra muy grande, mucho contraste de tamaños y un bloque verde al final. Debe parecer hecho por una persona, no una plantilla.
- Jerarquía: mandan el nombre, los títulos de proyecto y el correo. Los rótulos de sección van pequeños y en gris; no compiten.
- Portada: el nombre llena el ancho en una línea (dos en móvil). Debajo, frase grande, disponibilidad escrita como frase, botón "Escríbeme" y perfiles; a la derecha, pequeño (256px como máximo), el retrato recortado (`img/nicolas-casado-retrato.webp`, fondo transparente) sobre un bloque de acento, sin borde ni círculo.
- Menú de una línea arriba, no fijo, sin menú hamburguesa.
- Proyectos: el destacado ocupa todo el ancho, con título muy grande y diagrama siempre visible (horizontal si caben 640px y vertical si no). Los demás, una lista de títulos grandes con frase, año y estado, que se abre con `<details>`.
- Contacto: franja a todo el ancho con fondo de acento y texto oscuro, con el correo muy grande. Los únicos fondos de acento son esta franja, el del retrato y el botón "Escríbeme".
- Menos de 900px: 1 columna.
- Separar con espacio antes que con líneas; las líneas de 1px, solo entre los proyectos de la lista. Borde completo de 1px solo en los bloques de código y los diagramas. Sin tarjetas, bordes redondeados ni sombras.
- Sin números de índice, puntos de estado, etiquetas pequeñas en mayúsculas ni fichas de datos. El estado se escribe con palabras.
- Diagramas: SVG en línea, trazo de 1px y colores solo desde los tokens mediante clases. Cada caja lleva un nombre comprensible para cualquiera y debajo el técnico.
- Secciones: Proyectos, Herramientas y Contacto, más un pie de una línea.
- Enlaces externos siempre con `target="_blank" rel="noopener noreferrer"` y aviso oculto para lectores de pantalla.
- Interacción mínima: título en acento al pasar el ratón y desplazamiento leve de las flechas ↗ (SVG). Sin animaciones de entrada. Respetar `prefers-reduced-motion`.
- Fotos: sin EXIF ni ubicación antes de guardarlas en el repo.

## Paleta
Los colores viven en `css/tokens.css` como variables semánticas. Prohibido poner colores sueltos en otro CSS. Excepción: `favicon.svg` y `theme-color`, que no pueden leer variables; mantenerlos iguales a los tokens.

| Variable | Valor | Uso |
|---|---|---|
| `--color-bg` | `#161616` | Fondo, nunca negro puro |
| `--color-line` | `#2c2c2c` | Líneas |
| `--color-text` | `#e4e2dd` | Texto principal |
| `--color-text-body` | `#c0bdb6` | Descripciones |
| `--color-text-muted` | `#9a9790` | Texto secundario y metadatos |
| `--color-accent` | `#7ec98b` | Enlaces y flechas, foco de teclado, líneas de los diagramas, hover de títulos, botón "Escríbeme" y franja de contacto |

La impresión redefine estas variables en claro dentro del mismo archivo.

## Tipografía
- Bricolage Grotesque en el nombre y los títulos; Inter para lectura y diagramas. JetBrains Mono solo en los bloques de código y la página 404.
- Servidas desde `fonts/`, nunca desde un CDN. Si cambia una fuente, cambiar también el nombre del archivo: la caché es de un año.

## Lista negra
- Degradados neón, glows, sombras difusas, glassmorphism, `backdrop-filter`, rejillas de fondo.
- Emojis como iconos, badges de colores chillones, barras de porcentaje de skills.
- Frases genéricas: "apasionado por la tecnología", "en constante aprendizaje".
- Menciones a GitHub Actions o `security.txt` mientras no existan en el repo.
