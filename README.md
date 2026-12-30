# coreapps.org

Sitio de [CoreApps](https://coreapps-org.github.io), «Software libre para los negocios
mexicanos». Hecho con [Astro](https://astro.build) y publicado en GitHub Pages con cada cambio en `main`.

```bash
npm ci
npm run dev      # http://localhost:4321
npm run build    # genera dist/
npm run check    # revisa dist/: enlaces, anclas, imágenes y títulos
```

| Ruta | Contenido |
|---|---|
| `src/config.ts` | Eslogan, dominio, canales, correos y Plausible |
| `src/apps.ts` | Datos y estado de las aplicaciones: de aquí salen el catálogo, las fichas y el roadmap |
| `src/content/novedades` | Una novedad por archivo Markdown |
| `src/pages` | Una página por archivo; `[app].astro` genera las aplicaciones planeadas |

## Tareas comunes

**Publicar una novedad.** Agregue `src/content/novedades/nombre-corto.md`; el nombre del archivo es su dirección
permanente. Aparece sola en Novedades, en la portada y en `/rss.xml`:

```yaml
---
title: Título
date: 2027-01-31
updated: 2027-02-03     # opcional
author: Nombre          # opcional; por omisión, CoreApps
kind: Versión           # Anuncio, Avance, Versión, Convocatoria, Artículo técnico, Experiencia o Contribución
tags: [NominaCore]      # opcional
summary: Una frase.
---
```

Las experiencias y cifras deben ser reales, comprobables y publicarse con permiso de quien aparece.

**Mostrar un cálculo de ejemplo.** Lleva fundamento con enlace oficial, vigencia, supuestos y limitaciones, como en
`nomina.astro`. No se publica lo que no se haya podido comprobar.

**Cambiar el estado de una aplicación.** Edite `status` en `src/apps.ts`. Al publicar su código o documentación, llene
`code` y `docs`: los enlaces aparecen solos. Cuando una planeada pasa a disponible necesita además su propia página,
como `nomina.astro`, y lo que incluye en `roadmap.astro`.

**Abrir un canal o un correo.** Llene `url` en `channels`, o la dirección en `MAIL`, en `src/config.ts`. Sólo cuando exista
y se haya probado; sin correo se usa el formulario de contacto.

## Licencias

| Qué | Licencia |
|---|---|
| Código de este repositorio | [MIT](LICENSE) |
| Textos y capturas del sitio | [Creative Commons Atribución 4.0](https://creativecommons.org/licenses/by/4.0/deed.es) |
| Nombres y logotipos de CoreApps, sus aplicaciones y Nexus Core | Ninguna: todos los derechos reservados |

Las aplicaciones tienen su propia licencia, AGPL 3.0 o posterior. Lo que se aporte a este repositorio se recibe con las licencias
de la tabla.
