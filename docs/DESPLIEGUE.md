# Publicación, migración y respaldo

## Cómo se publica

El flujo `.github/workflows/pages.yml` se ejecuta en cada envío a `main`:

1. instala dependencias (`npm ci`),
2. ejecuta las pruebas (`npm test`) — si fallan, no se publica,
3. compila (`npm run build`),
4. copia `medlab/dist` a la rama **`gh-pages`** (rama solo de despliegue, se reescribe en cada publicación).

GitHub Pages sirve esa rama en:

`https://mateojacomeadmision2026-ai.github.io/hyperframes-video-studio/`

### Requisito único (desde el móvil)

GitHub Pages en el plan gratuito **solo funciona con repositorios públicos**. Este repositorio es privado, así que la página no se verá hasta hacer estos dos ajustes una sola vez (desde Safari, en github.com; si no ves las opciones, usa «Solicitar sitio web de escritorio»):

1. **Hacerlo público**: repositorio → *Settings* → *General* → al final, *Danger Zone* → *Change visibility* → *Public*.
   (Alternativa: crear un repositorio público nuevo, por ejemplo `medlab-espe`, y pedir que se copie allí la carpeta `medlab/` y el flujo.)
2. **Activar Pages**: *Settings* → *Pages* → *Build and deployment* → *Source: Deploy from a branch* → rama **`gh-pages`**, carpeta **`/ (root)`** → *Save*.

Tras 1–2 minutos, la dirección anterior abre la app. Cada nuevo envío de código la actualiza sola.

## Migrar a otro hosting gratuito

La compilación es estática y usa rutas relativas, así que funciona igual en cualquier proveedor:

- **Cloudflare Pages**: *Workers & Pages* → *Create* → *Pages* → conectar el repositorio → directorio raíz `medlab`, comando `npm run build`, salida `dist`.
- **Netlify**: *Add new site* → importar el repositorio → base `medlab`, comando `npm run build`, publicar `medlab/dist`.
- **Cualquier servidor**: subir el contenido de la rama `gh-pages` (o de `medlab/dist`) tal cual.

Ningún proveedor garantiza alojamiento gratuito para siempre; por eso el código vive en GitHub y la app no depende de servicios propios: no hay backend, ni claves, ni APIs de IA, ni CDN para archivos esenciales.

## Funcionamiento sin conexión

El service worker guarda en caché todos los archivos esenciales en la primera visita. Una app instalada en la pantalla de inicio sigue funcionando aunque se cambie de hosting o termine cualquier suscripción, mientras el navegador conserve su almacenamiento. Si se cambia de dominio, hay que abrir la nueva dirección una vez con internet.

## Copia de seguridad del progreso

Pantalla **Progreso → Exportar** genera `medlab-respaldo-AAAA-MM-DD.json` (en iPhone se abre el menú Compartir para guardarlo en Archivos). **Importar** lo restaura en cualquier dispositivo o dominio.
