# coreapps.org

Sitio de [CoreApps](https://coreapps-org.github.io), iniciativa de software libre para microempresas, pequeños negocios
y pymes de México. Hecho con [Astro](https://astro.build) y publicado en GitHub Pages con cada cambio en `main`.

```bash
npm ci
npm run dev      # http://localhost:4321
npm run build    # genera dist/
npm run check    # revisa dist/: enlaces, anclas, imágenes y títulos
```

| Ruta | Contenido |
|---|---|
| `src/config.ts` | Dominio, Plausible, GitHub y enlaces de contacto |
| `src/apps.ts` | Datos y estado de las aplicaciones: de aquí salen el catálogo, las fichas y la hoja de ruta |
| `src/content/novedades` | Una novedad por archivo Markdown |
| `src/pages` | Una página por archivo; `[app].astro` genera las aplicaciones planeadas |

## Tareas comunes

**Publicar una novedad.** Agregue `src/content/novedades/nombre-corto.md`; el nombre del archivo es su dirección:

```yaml
---
title: Título
date: 2027-01-31
kind: Versión    # Avance, Versión, Convocatoria, Experiencia, Contribución o Impacto
summary: Una frase.
---
```

Las experiencias y cifras de impacto deben ser reales, comprobables y publicarse con permiso de quien aparece.

**Cambiar el estado de una aplicación.** Edite `status` en `src/apps.ts`. Al publicar su código o documentación, llene
`code` y `docs`: los enlaces aparecen solos. Cuando una planeada entra en desarrollo necesita además su propia página,
como `nomina.astro`, y su avance en `hoja-de-ruta.astro`.

## Pendiente

Lo que requiere configuración fuera de este repositorio:

- **Dominio.** Verificar `coreapps.org` en la organización, configurar el DNS y escribirlo en *Settings → Pages →
  Custom domain*; al estar listo el certificado, activar *Enforce HTTPS*. Después, `DOMAIN_READY = true` en
  `src/config.ts`. No hace falta un archivo `CNAME`: GitHub lo ignora cuando el sitio se publica con Actions.
- **GitHub Discussions.** Activarlo en un repositorio público de la organización y poner su dirección en `DISCUSSIONS`.
- **Errores y propuestas.** Plantillas de *issues*, `CONTRIBUTING.md` y `SECURITY.md` en cada aplicación antes de abrir
  su repositorio, o para todas en un repositorio público `.github` de la organización.
- **Usuarios piloto.** El interés llega por el formulario de contacto de Nexus Core, identificado con
  `utm_content=piloto`. Un formulario propio requiere un servicio que reciba los datos y su aviso de privacidad.
- **Visitas.** Dar de alta el sitio en Plausible y llenar `PLAUSIBLE_SRC`.

Los nombres y logotipos de CoreApps y de sus aplicaciones no están cubiertos por una licencia abierta.
