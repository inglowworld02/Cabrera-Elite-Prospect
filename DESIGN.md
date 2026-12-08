# DESIGN.md — Cabrera Elite Baseball Development

Sistema de diseño del sitio, en el formato DESIGN.md (ver [awesome-design-md](https://github.com/voltagent/awesome-design-md), MIT). Los valores salen del CSS real (`index.html` y `bg.css`). Si cambias el CSS, actualiza este archivo.

## 1. Atmósfera visual
Oscuro, cinematográfico y deportivo profesional: fondo casi negro con acentos morados profundos y dorado. Tipografía de titulares condensada y fuerte, mucho contraste, mucho aire. Debe sentirse como una organización de béisbol seria, no como una plantilla de gimnasio. Las fotos reales venden más que los efectos: pocos adornos, cada sección con un propósito comercial.

## 2. Colores y roles
| Variable | Hex | Uso |
|---|---|---|
| `--ink` | `#0B0A0F` | Fondo de página |
| `--ink-2` | `#14111C` | Tarjetas y secciones alternas |
| `--purple-deep` | `#241638` | Fondos de tarjetas destacadas |
| `--purple` | `#5B3A96` | Acento de marca, insignias |
| `--purple-2` | `#7C57C2` | Acento secundario, hover |
| `--gold` | `#C9A15A` | Botón principal, acentos |
| `--gold-2` | `#E4C07C` | Precios, números, títulos de acento, anillo de foco |
| `--cream` | `#F1EEE4` | Texto principal |
| `--red` | `#9E3226` | Errores y avisos |
| `--line` | `rgba(241,238,228,.12)` | Bordes y divisores |
Texto secundario: crema al 50–70 % de opacidad. Nunca texto gris claro sobre dorado.

## 3. Tipografía
- Titulares y cifras: **Bebas Neue** (400), mayúsculas, `letter-spacing: .5px`, `line-height: .95`. Precios 46 px, subtítulos de tarjeta 22–30 px, titulares de sección con `clamp()`.
- Cuerpo y botones: **Inter** (400/500/600/700/800).
- Fuentes alojadas en `/fonts` (licencia OFL incluida). No cargues fuentes de terceros.

## 4. Componentes
- **Botón principal `.btn-gold`:** fondo `--gold`, texto `--ink`, hover `--gold-2`. **Secundario `.btn-outline`:** borde crema al 30 %, hover borde crema.
- **Tarjetas:** fondo `--ink-2` o degradado a `--purple-deep`, borde `--line`, radio 8–14 px.
- **Plan de precios:** nombre pequeño en mayúsculas, precio grande en Bebas dorado, lista de beneficios con divisores, botón "Choose this plan". El mejor valor lleva insignia morada ("Best Value").
- **Banner de evaluación gratis:** tarjeta morada con borde dorado y botón dorado.
- **Aviso de cookies:** tarjeta inferior; "Accept" y "Decline" del mismo tamaño.
- **Chat y WhatsApp:** botones flotantes abajo a la derecha; selector de idioma ES/EN abajo a la izquierda.
- **Foco con teclado:** anillo de 2 px `--gold-2` con 2–3 px de separación en todos los controles. No lo quites.

## 5. Layout
Contenedor `.wrap` centrado; diseño **mobile-first**. Puntos de quiebre usados: 480, 520, 760, 860, 900 y 1000 px. Secciones con mucho espacio vertical; tarjetas en una columna en móvil y en rejilla en escritorio. Menú superior fijo con "My Account" y "Register" siempre visibles.

## 6. Profundidad
Superficies planas con bordes finos y degradados radiales morados muy suaves detrás del héroe (`bg.css`). Evita sombras pesadas y brillos exagerados.

## 7. Qué hacer y qué evitar
**Hacer:** una sola acción principal por sección; precios y condiciones claros; fotos reales con permiso; contraste alto; objetivos táctiles de al menos 24 px (ideal 44 px); `alt`, `width` y `height` en cada imagen.
**Evitar:** contadores falsos, escasez inventada, reseñas o testimonios inventados, animaciones que dificulten la lectura, nuevos colores sin motivo, efectos de "IA", texto sobre fotos sin capa de contraste.

## 8. Comportamiento responsive
Móvil primero; sin scroll horizontal; menú en una fila desplazable en pantallas estrechas; imágenes con `max-width:100%`; respeta `prefers-reduced-motion`.

## 9. Guía rápida para agentes
- "Botón de acción": clase `btn btn-gold`, texto en inglés corto con verbo ("Register", "Choose this plan").
- "Tarjeta nueva": fondo `--ink-2`, borde `1px solid var(--line)`, radio 14 px, título en Bebas dorado.
- Todo texto nuevo en inglés va también en el diccionario ES de `lang.js`; luego `python3 tools/build_site.py`.
