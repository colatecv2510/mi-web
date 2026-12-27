# nicocasado.com

Portfolio de Nicolás Casado. HTML, CSS y JS estáticos, sin framework ni build. Se publica en Cloudflare Pages.

- Local: `python3 -m http.server 8000` (en Windows, `py -m http.server 8000`). No aplica `_headers` ni `_redirects`.
- Rutas absolutas (`/css/...`). Sin CSS ni JS en línea: la CSP de `_headers` los bloquea.

## Contenido
- Solo datos reales confirmados por Nicolás. Nada inventado ni marcadores de plantilla; si falta un dato, se pregunta.
- Estudiante de 2º de ASIR (2025–2027), en curso. No escribir "Técnico Superior" ni "FCT 2026".
- Frases cortas y concretas, en español.
- Dos capas. A la vista: qué hace y para qué sirve, sin siglas, para cualquier persona. En "Ver detalles": arquitectura y qué resuelve, con datos técnicos y sin repetir el resumen. Las tecnologías, solo en la línea monoespaciada.
- El código de muestra se rotula como ejemplo si no es el real.
- "Actualizado" en la ficha se cambia a mano al publicar.

## Diseño
- Escritorio: 2 columnas. Izquierda fija de 320px (nombre, rol, formación en una línea, bio breve, ficha de estado, navegación y enlaces seguidos); derecha con scroll y texto de 65-75 caracteres.
- Menos de 900px: 1 columna, sin menú hamburguesa. Los enlaces de la cabecera se ocultan porque ya están en Contacto.
- Separar con líneas de 1px sobre el mismo fondo. Borde completo de 1px solo en la ficha de estado, los bloques de código y los diagramas. Sin tarjetas, cajas de otro fondo, bordes muy redondeados ni sombras.
- Jerarquía: nombre grande con `letter-spacing` negativo; título, descripción y metadatos en tres tonos distintos.
- Sección activa del menú: línea fina de 1px en el acento.
- Proyectos: `<details>` con arquitectura y qué resuelve. Año y estado con punto de 6px: relleno en acento si está en curso, hueco y gris si está completado.
- Diagramas: SVG en línea, trazo de 1px y colores solo desde los tokens mediante clases. Cada caja lleva un nombre comprensible para cualquiera y debajo el técnico.
- Secciones: Proyectos, Herramientas y Contacto, más un pie de una línea.
- Enlaces externos siempre con `target="_blank" rel="noopener noreferrer"` y aviso oculto para lectores de pantalla.
- Interacción mínima: cambio sutil de superficie en las filas de proyectos (única excepción al fondo único), índice en acento al pasar el ratón, cambio de color y desplazamiento leve de las flechas ↗ (SVG) en hover. Respetar `prefers-reduced-motion`.

## Paleta
Los colores viven en `css/tokens.css` como variables semánticas. Prohibido poner colores sueltos en otro CSS. Excepción: `favicon.svg` y `theme-color`, que no pueden leer variables; mantenerlos iguales a los tokens.

| Variable | Valor | Uso |
|---|---|---|
| `--color-bg` | `#161616` | Fondo, nunca negro puro |
| `--color-surface-hover` | `#242423` | Solo hover de filas de proyectos |
| `--color-line` | `#2c2c2c` | Líneas |
| `--color-text` | `#e4e2dd` | Texto principal |
| `--color-text-body` | `#c0bdb6` | Descripciones |
| `--color-text-muted` | `#9a9790` | Texto secundario y metadatos |
| `--color-accent` | `#7ec98b` | Estados activos, enlaces y flechas, menú activo, índice en hover y foco de teclado |

La impresión redefine estas variables en claro dentro del mismo archivo.

## Tipografía
- Inter para lectura. JetBrains Mono solo para fechas, estados, índices, stack, ficha de estado, código y la página 404, con `tabular-nums` (clase `.mono`).
- Servidas desde `fonts/`, nunca desde un CDN. Si cambia una fuente, cambiar también el nombre del archivo: la caché es de un año.

## Lista negra
- Degradados neón, glows, sombras difusas, glassmorphism, `backdrop-filter`, rejillas de fondo.
- Emojis como iconos, badges de colores chillones, barras de porcentaje de skills.
- Frases genéricas: "apasionado por la tecnología", "en constante aprendizaje".
- Menciones a GitHub Actions o `security.txt` mientras no existan en el repo.
