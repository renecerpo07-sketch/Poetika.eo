# POÉTIKA

**Encuentra la inspiración. Escribe lo que sientes.**

Plataforma para convertir una imagen o una emoción en un poema: galería de inspiración visual, un cuaderno de escritura con guardado automático e historial, un asistente literario que **propone y nunca impone**, desafíos diarios y una biblioteca personal.

> POÉTIKA no escribe en lugar de nadie. Cada sugerencia se muestra con su explicación y su diferencia frente al original; el texto solo cambia cuando la persona pulsa «Usar en mi texto», se guarda antes una versión y siempre hay «Deshacer».

Next.js 16 (App Router) · React 19 · TypeScript estricto · Tailwind CSS 4 · Motion · Lucide · Zod 4 · Supabase (opcional) · jsPDF · Vitest · Playwright + axe.

---

## Ejecutar

```bash
npm install
npm run dev          # http://localhost:3000
```

Sin variables de entorno funciona completa en **modo demo**: datos en el navegador (con aviso visible), galería de demostración y asistente local. El contenido de ejemplo está marcado y se puede quitar en *Mi perfil › Tus datos*.

| Comando | Qué hace |
|---|---|
| `npm run dev` / `npm run build` / `npm start` | desarrollo · compilación (incluye tipos) · producción |
| `npm run typecheck` | `tsc --noEmit` |
| `npm test` | 65 pruebas unitarias (Vitest) |
| `npm run test:e2e` | 30 pruebas E2E en escritorio y móvil (Playwright); requiere `npm run build` antes. Con el Chrome del sistema: `E2E_CHANNEL=chrome npm run test:e2e`; si no, `npx playwright install chromium` la primera vez |
| `npm run demo:media` | regenera la galería demo (Python 3 + Pillow + NumPy + ffmpeg) |

## Secciones

| Sección | Ruta | Contenido |
|---|---|---|
| Inicio | `/` | Portada con el texto principal y efecto de escritura, fotografía de gran formato, «Comenzar a escribir» y «Explorar inspiración», galería, frase del día, herramientas, poemas destacados (tus favoritos), continuar escribiendo y desafío del día |
| Inspiración | `/inspiracion` | 12 categorías (Naturaleza, Nostalgia, Amor, Soledad, Ciudad, Arquitectura, Personas, Paisajes, Momentos cotidianos, Melancolía, Libertad, Sueños), búsqueda, fotos/vídeos, orientación. Cada imagen: foto, título, fuente, categoría, descripción visual, palabras asociadas, favoritos e «Inspirarme con esta imagen» |
| Escribir | `/escribir` | Cuaderno digital: título, versos y estrofas, guardado automático con recuperación, historial de cambios (restaurar y comparar), contador de palabras/versos/estrofas, duplicar, favorito, eliminar con confirmación, imagen de inspiración a la vista, modo enfoque, tipografía ajustable, exportar PDF/TXT/Markdown |
| Asistente literario | `/asistente` | **A** sinónimos por significado, intensidad emocional, registro, musicalidad y contexto del verso · **B** metáforas, símiles, personificaciones, imágenes sensoriales, aliteraciones, anáforas y contrastes · **C** mejora de versos: más musicalidad, mayor profundidad, lenguaje más sencillo, mayor expresividad, menos repetición, alternativas — varias propuestas con «qué cambia» · **D** evaluación en 8 dimensiones como espectros, no notas · **E** comparación de versiones: versos modificados/añadidos/eliminados, palabras sustituidas, cambios de significado y mejoras posibles |
| Desafíos | `/desafios` | Desafío del día, 30 consignas (incluidas las seis del encargo), comprobación en vivo de la consigna, temporizador 5/10/15/25 min, historial de desafíos completados y 10 logros discretos |
| Mi cuaderno | `/cuaderno` | Poemas con búsqueda por título o contenido, filtros por emoción, etiqueta, carpeta y **fecha**, favoritos, organizar por emociones, archivo; **colecciones privadas** de poemas e imágenes; imágenes favoritas con notas; exportar a **PDF** o TXT (poema, lista filtrada o colección) |
| Mi perfil | `/perfil` | Resumen (poemas, favoritos, desafíos, logros), nombre, tema claro/oscuro, movimiento reducido, tipografía, consentimiento de IA remota, exportar/importar/borrar datos, cuenta |

Ayuda y privacidad: `/ayuda`. Las rutas de la primera versión (`/explorar`, `/laboratorio`, `/retos`, `/poemas`, `/colecciones`) redirigen a las nuevas.

## Diseño
Paleta del encargo (marfil `#F7F4ED`, blanco cálido `#FFFEFA`, negro tinta `#242320`, salvia `#A5AA91`, terracota `#B8755C`, gris suave `#DCD9D1`) con variantes oscuras de salvia y terracota para texto con contraste AA, y modo oscuro de alto contraste. Cormorant Garamond (titulares), DM Sans (interfaz) y Lora (escritura), servidas desde el propio sitio. Animaciones: aparición progresiva de fotografías, transiciones de página, efecto de escritura en el titular, hover delicado, indicador de guardado, microinteracciones e indicadores de carga; todo se desactiva con «reducir movimiento» del sistema o de la app.

## Variables de entorno (`.env.example`)

| Variable | Para qué | Sin ella |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Cuentas y base de datos con RLS | Modo demo; las páginas de acceso lo explican |
| `PEXELS_API_KEY` (solo servidor) | Fotos y vídeos reales con autor | Galería de demostración |
| `ANTHROPIC_API_KEY`, `ANTHROPIC_MODEL` (solo servidor) | Consultas opcionales de IA remota en el panel de Escribir | Motor local |
| `ASSISTANT_RATE_LIMIT_PER_MINUTE`, `NEXT_PUBLIC_SITE_URL` | Límite de la IA remota, enlaces de correo | Valores por defecto |

Ninguna clave privada llega al navegador. Supabase: ejecuta las dos migraciones y la semilla de `supabase/` (guía en [`supabase/README.md`](supabase/README.md)).

## Integraciones pendientes
- **Supabase, Pexels y Anthropic no se probaron contra los servicios reales** (el entorno de construcción no tenía red saliente). Siguen la documentación oficial actual; Pexels y Anthropic tienen pruebas con respuestas simuladas. Actívalas con tus claves y sigue la lista de verificación de `docs/DESPLIEGUE.md`.
- **Fotografías reales:** la galería demo son 17 imágenes y 2 clips **generados por código** para POÉTIKA (CC0), no fotos de autores. Con `PEXELS_API_KEY`, Inspiración muestra fotos reales con nombre y enlace del autor; la portada sigue usando imágenes demo marcadas como tales.
- **Asistente literario:** es local y heurístico (diccionario de ~55 palabras frecuentes en poesía, medida silábica aproximada, sin detección de metáforas). Lo dice en la interfaz. La IA remota opcional está conectada al panel de Escribir, no aún a la página del Asistente.
- Rate limiting en memoria (una instancia); para serverless con varias instancias, Redis/Upstash con la misma interfaz.
- Sin Content-Security-Policy estricta (requiere nonces).

## Estructura

```
src/
  app/(app)/            inicio, inspiracion, escribir, asistente, desafios, cuaderno/{colecciones,imagenes}, perfil, ayuda
  app/(auth)/           acceder, registro, recuperar, actualizar-clave
  app/api/              inspiration/search (Pexels ↔ demo), assistant (IA remota), health
  proxy.ts              sesión y protección de rutas (Next 16)
  components/           home, explore, media, editor, assistant-page, challenges, notebook, collections, profile, layout, ui
  lib/assistant/        léxico, motor local (análisis, ortografía, ritmo) y workshop.ts (A–E)
  lib/data/             Repository + LocalRepository + SupabaseRepository + semilla
  lib/media/            catálogo demo, búsqueda, adaptador Pexels, enriquecimiento
  lib/prompts/          consignas y comprobaciones · lib/achievements.ts · lib/export (TXT/MD/PDF/JSON)
  lib/text/             normalización, prosodia, diff, concordancia
supabase/               migraciones con RLS, semilla, guía
docs/                   ARQUITECTURA.md, DISENO.md, DESPLIEGUE.md
tests/unit · tests/e2e
```
