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
| `src/apps.ts` | Datos y estado de las aplicaciones: de aquí salen el catálogo, las fichas y la hoja de ruta |
| `src/content/novedades` | Una novedad por archivo Markdown |
| `comunidad` | Borradores para la organización de GitHub; no forman parte del sitio |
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
`nomina.astro`. Lo que no se haya podido comprobar se marca como pendiente de revisión.

**Cambiar el estado de una aplicación.** Edite `status` en `src/apps.ts`. Al publicar su código o documentación, llene
`code` y `docs`: los enlaces aparecen solos. Cuando una planeada entra en desarrollo necesita además su propia página,
como `nomina.astro`, y su avance en `hoja-de-ruta.astro`.

**Abrir un canal o un correo.** Llene `url` en `channels`, o la dirección en `MAIL`, en `src/config.ts`. Sólo cuando exista
y se haya probado: lo que está vacío se anuncia como pendiente o usa el formulario actual.

## Pendiente

Lo que requiere configuración fuera de este repositorio.

### Dominio `coreapps.org`

1. Verificar el dominio en la organización: *Settings → Pages → Add a domain*. Evita que otra cuenta lo tome.
2. En este repositorio, *Settings → Pages → Custom domain*: `coreapps.org`.
3. En el DNS, quitar el registro que apunta al estacionamiento y agregar:

   | Tipo | Nombre | Valor |
   |---|---|---|
   | A | `@` | `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` |
   | AAAA | `@` | `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153` |
   | CNAME | `www` | `coreapps-org.github.io` |

   No tocar los registros MX ni el TXT de SPF: son los del correo.
4. Con el certificado listo, activar *Enforce HTTPS* y comprobar `https://coreapps.org`.
5. `DOMAIN_READY = true` en `src/config.ts`. Cambia direcciones canónicas, sitemap, RSS, Open Graph y robots.txt, y quita el
   `noindex`.

No hace falta un archivo `CNAME`: GitHub lo ignora cuando el sitio se publica con Actions.

### Lo demás

- **Comunidad en GitHub.** Los archivos, los repositorios y los pasos están en [`comunidad/`](comunidad/README.md).
- **Correos.** Crear `hola@`, `comunidad@` y `seguridad@coreapps.org`, probar que reciben y que se puede responder desde
  ellos, y llenar `MAIL`.
- **Usuarios piloto.** El interés llega por el formulario de Nexus Core, identificado con `utm_content=piloto`.
- **Visitas.** Dar de alta el sitio en Plausible y llenar `PLAUSIBLE_SRC`.

## Licencias

| Qué | Licencia |
|---|---|
| Código de este repositorio | [MIT](LICENSE) |
| Textos y capturas del sitio, y los documentos de `comunidad/` | [Creative Commons Atribución 4.0](https://creativecommons.org/licenses/by/4.0/deed.es) |
| Nombres y logotipos de CoreApps, sus aplicaciones y Nexus Core | Ninguna: todos los derechos reservados |

Las aplicaciones tienen su propia licencia, AGPL 3.0 o posterior. Lo que se aporte a este repositorio se recibe con las licencias
de la tabla.
