# Archivos de comunidad

Borradores para la organización `coreapps-org`. **Aquí no tienen efecto**: se publican al copiarlos a su repositorio.

| Carpeta | Se copia a | Qué hace ahí |
|---|---|---|
| `.github/` | Raíz de un repositorio **público** llamado `.github` | Perfil de la organización y archivos por omisión de todos los repositorios que no tengan los suyos |
| `community/README.md` | Raíz de un repositorio **público** llamado `community` | Portada del lugar de conversación |
| `community/bienvenida.md` | No se sube: es el texto de la primera conversación, fijada en *Anuncios oficiales* | Bienvenida |

Se copia el contenido tal cual: la carpeta `.github/.github/ISSUE_TEMPLATE` es a propósito, porque GitHub sólo busca ahí las
plantillas compartidas.

## Repositorios

| Repositorio | Para qué | Estado |
|---|---|---|
| `.github` | Perfil y políticas compartidas | Por crear, público |
| `community` | GitHub Discussions; sin código | Por crear, público |
| `coreapps-org.github.io` | Sitio web | Existe, público |
| `nominacore`, `contacore`, `inventariocore`, `comercialcore`, `poscore` | Uno por aplicación | Existen, privados y vacíos |

## Categorías de GitHub Discussions

| Categoría | Formato en GitHub | Para qué |
|---|---|---|
| Anuncios oficiales | Announcement | Sólo publica el equipo |
| Presentaciones | Open-ended discussion | Quién es y qué le interesa |
| Preguntas y respuestas | Question / Answer | Dudas, con respuesta marcada |
| NominaCore | Open-ended discussion | Uso y criterios de nómina |
| ContaCore | Open-ended discussion | Uso y criterios contables |
| Ideas y sugerencias | Open-ended discussion | Propuestas y su votación |
| Desarrollo y contribuciones | Open-ended discussion | Código, documentación y pruebas |
| Experiencias empresariales | Open-ended discussion | Cómo trabaja cada negocio |

GitHub crea unas categorías de fábrica en inglés: se renombran o se borran. No se abren categorías para las aplicaciones
planeadas; mientras tanto caben en *Ideas y sugerencias*.

## Orden

1. **Decidir** lo que está abajo, en «Antes de publicar».
2. Crear `.github` y `community`, y copiar los archivos.
3. En `community`: *Settings → General → Features → Discussions*; crear las categorías, publicar la bienvenida y fijarla.
4. En *Settings* de la organización, elegir `community` como repositorio de Discussions y poner la descripción
   «Software libre para los negocios mexicanos».
5. Poner la dirección de Discussions en `channels`, en `src/config.ts` del sitio. Los enlaces aparecen solos.
6. Borrar esta carpeta: a partir de ahí, los originales son los publicados.

## Antes de publicar

- **Quién modera.** Abrir conversaciones obliga a leerlas. Conviene que al menos una persona las revise cada semana.
- **Acuerdo de contribución.** `.github/CLA.md` es un borrador: lo debe revisar un abogado. Preguntas para esa revisión:
  - ¿Basta un comentario de GitHub para cumplir con el «por escrito» que exige el artículo 30 de la Ley Federal del Derecho
    de Autor (LFDA)? Si no, qué firma electrónica conviene.
  - ¿Se sostiene que es una licencia no exclusiva y no una transmisión, que tendría que ser onerosa (artículos 30 y 31)?
  - ¿Es válido el plazo de toda la protección? El artículo 103 quita el límite en programas de cómputo; ¿cubre también
    documentación, traducciones y diseños?
  - ¿Quién debe ser el titular, Ivan Candelas o la empresa? Hoy los repositorios dicen Ivan Candelas.
  - ¿Hace falta un aviso de privacidad por el nombre que se publica?
- **Registro de aceptaciones.** Los comentarios se pueden borrar: guardar por cada persona usuario, nombre, versión, fecha,
  enlace y copia del comentario, en privado. No hace falta automatizarlo hasta que haya varias personas; la acción de GitHub
  que más se usaba para esto está archivada.
- **Contribuciones de empresas.** El acuerdo es para personas. Si una empresa quiere contribuir, se prepara otro.
- **Correos.** Los archivos usan el formulario de contacto. Cuando `seguridad@` y `comunidad@coreapps.org` existan y se
  hayan probado, cambiarlo en `SECURITY.md`, `CODE_OF_CONDUCT.md` y `SUPPORT.md`.
- **Reporte privado de vulnerabilidades.** Al abrir cada aplicación, activarlo en *Settings → Advanced Security* y
  mencionarlo en `SECURITY.md`.

Un foro propio en `foro.coreapps.org` queda para después, sólo si Discussions se queda corto.
