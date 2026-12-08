# Napkin Runbook

## Curation Rules
- Re-prioritize on every read.
- Keep recurring, high-value notes only.
- Max 10 items per category.
- Each item includes date + "Do instead".
- Repositorio público: nada privado aquí (ni correos personales, ni IDs, ni datos de familias).

## Execution & Validation (Highest Priority)
1. **[2026-12-02] Subir a `main` publica en producción (GitHub Pages)**
   Do instead: probar en local, revisar `git diff --cached` y confirmar que no hay datos privados antes de `git push`.
2. **[2026-12-02] Las páginas de `es/` son generadas**
   Do instead: editar solo las páginas en inglés o `lang.js`, luego ejecutar `python3 tools/build_site.py` y revisar `git status`.
3. **[2026-12-02] Texto nuevo visible sin traducción queda en inglés en `/es/`**
   Do instead: agregar la frase al diccionario ES de `lang.js` (en `account.html` hay bloques `.es` escritos a mano) y reconstruir.
4. **[2026-12-02] `terms.html` y `waiver.html` no se generan**
   Do instead: editar sus bloques `.en` y `.es` a mano, y solo con aprobación del dueño (son texto legal).

## Shell & Command Reliability
1. **[2026-12-02] Capturas de página completa salen oscuras (las secciones aparecen al hacer scroll)**
   Do instead: con Playwright, desplazar por tramos de ~1500 px, esperar 700 ms y tomar capturas del viewport.
2. **[2026-12-02] Al unir imágenes con `ffmpeg tile -start_number` se repite el mismo cuadro**
   Do instead: unir con Pillow (`Image.paste`) o `montage`.
3. **[2026-12-02] El servidor del sandbox no alcanza cabreraelite.com**
   Do instead: probar con `python3 -m http.server` en local; no asumir el estado en vivo sin otra fuente.

## Domain Behavior Guardrails
1. **[2026-12-02] `input:focus{outline:none}` existe en `register.html` y `waiver.html`**
   Do instead: para estilos de foco globales usar selectores más específicos en `bg.css` (por ejemplo `html body input:focus-visible`).
2. **[2026-12-02] `bg.css` se carga en todas las páginas**
   Do instead: poner ahí los estilos compartidos (foco, skip-link, áreas táctiles) en vez de repetirlos.
3. **[2026-12-02] Las páginas con `noindex` no deben estar en el sitemap**
   Do instead: `build_site.py` ya las excluye; no las agregues a mano.
4. **[2026-12-02] Imágenes nuevas sin `width`/`height` mueven el diseño al cargar**
   Do instead: declarar ambas dimensiones y `alt`; comprobar que no se deforman.

## User Directives
1. **[2026-12-02] Comunicación en español; contenido público en inglés**
   Do instead: responder al dueño en español y escribir el sitio en inglés con versión `/es/`.
2. **[2026-12-02] Precios, políticas, pagos y texto legal solo con aprobación**
   Do instead: preparar el borrador, mostrarlo al dueño y esperar su OK antes de aplicarlo.
