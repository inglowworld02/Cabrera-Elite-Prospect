# AGENTS.md — Cabrera Elite Baseball Development (cabreraelite.com)

Instrucciones para agentes de código (Codex, Claude Code y similares). Léelo completo antes de cambiar nada.

**Idioma:** comunícate con el dueño en español. El contenido público del sitio va en inglés (mercado de EE. UU.) con su versión en español en `/es/`.

## Qué es este proyecto
Sitio web de un programa de desarrollo de béisbol en Poinciana, Florida. Debe verse como una organización deportiva profesional y servir para captar familias: evaluación gratis, registro de atletas, planes mensuales y pagos. Hay **datos de menores de edad**, así que la privacidad es prioridad.

## Arquitectura (no la reemplaces sin autorización)
- Sitio **estático** (HTML + CSS + JS sin framework ni dependencias de npm), publicado con GitHub Pages desde la rama `main`. **Subir a `main` = publicar en producción.**
- Las páginas en inglés son la fuente: `index.html`, `register.html`, `support.html`, `account.html`, `store.html`. Las páginas de `es/` se **generan**; no las edites a mano.
- `terms.html` y `waiver.html` son bilingües dentro de la misma página (bloques `.en` / `.es`) y no se generan.
- Estilos compartidos en todas las páginas: `bg.css`. Textos traducidos: diccionario ES en `lang.js`.
- Configuración editable del sitio (horarios, enlaces, testimonios): `site-config.js`.
- Servicios externos: pagos con Stripe (el navegador nunca ve claves secretas), formularios hacia Google Apps Script con Cloudflare Turnstile, automatizaciones en Make, chat con IA en un Cloudflare Worker (`chat-worker/`).
- Guía de mantenimiento para el dueño: `GUIA_SITIO.md`.

## Comandos
```bash
python3 tools/build_site.py      # OBLIGATORIO tras editar páginas en inglés o lang.js: regenera es/ y sitemap.xml
python3 -m http.server 8000      # probar en local
```
Después de construir, revisa `git status`: deben cambiar solo los archivos que esperabas.

## Reglas que no se negocian
1. **El repositorio es público.** Nunca escribas aquí correos personales, claves, IDs de hojas o cuentas, URL de webhooks, listas de pendientes internos, datos de familias o menores, seguro ni asuntos legales internos. Eso va en el gestor de tareas o en las notas privadas del proyecto. Revisa el diff antes de cada commit.
2. **Pide autorización al dueño antes de:** cambiar precios, descuentos o políticas; tocar el sistema de pagos; editar textos legales (términos, privacidad, exención/waiver, consentimientos); borrar funciones o datos; cambiar tecnologías principales; cambiar credenciales; modificar bases de datos o automatizaciones en producción.
3. **Nunca** expongas claves secretas en el frontend ni declares un pago exitoso solo por lo que ve el navegador: se confirma con el webhook/estado de Stripe.
4. **Menores:** no publiques fotos ni datos de atletas sin autorización documentada; no inventes ni alteres fotos de personas reales.
5. No afirmes que una integración funciona sin verificarla.
6. Conserva forma de volver atrás: commits pequeños y claros (`git revert`).

## Cómo trabajar (principios)
- **Escribe solo lo que la tarea necesita** (idea de [Ponytail](https://github.com/DietrichGebert/ponytail), MIT): reutiliza lo que ya existe antes de agregar código o dependencias; menos código, menos errores. **Nunca recortes** validación, manejo de errores, seguridad ni accesibilidad.
- **Mantén la libreta de errores** `.claude/napkin.md` (ver `.agents/skills/napkin/SKILL.md`): léela al empezar y actualízala cuando aprendas algo reutilizable.
- **Diseño:** sigue `DESIGN.md`. No introduzcas colores, tipografías ni componentes nuevos sin motivo.
- Ciclo: investigar → diagnosticar → planificar → implementar → probar → documentar. Una tarea no está terminada porque el código esté escrito; tiene que funcionar.

## Lista de verificación antes de publicar
- [ ] `python3 tools/build_site.py` ejecutado y sin errores.
- [ ] Probado en móvil (390 px) y escritorio; sin errores en consola.
- [ ] Navegación con teclado: foco visible y enlace "Skip to content" funcionan.
- [ ] Imágenes con `alt`, `width` y `height`.
- [ ] Sin datos privados en el diff (`git diff --cached`).
- [ ] Si tocaste texto legal, precios o pagos: aprobado por el dueño.

## Calidad esperada
Rápido (la página principal pesa menos de 1 MB sin el video), accesible (objetivos táctiles de al menos 24 px, contraste suficiente), seguro, y con una experiencia clara para tres públicos: padres, atletas jóvenes y jugadores competitivos. Cada cambio debe mejorar la marca, la experiencia, el negocio o la calidad técnica.
