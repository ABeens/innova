# Innova · informe web

Informe de Innova para GitHub Pages. Es HTML, CSS y JS sin build.

Son 7 diapositivas: portada, cómo funciona, video del flujo, lo que ofrece la app, video de la app, descarga del APK y la propuesta técnica en PDF.

Tiene dos vistas que se eligen solas según el dispositivo:

- **Computadora y tablet:** diapositivas a pantalla completa. Se avanza con las flechas del teclado, la rueda del mouse, deslizando el dedo o con los botones de abajo.
- **Teléfono:** lectura vertical. Cada sección aparece animada al desplazarte.

Se puede enlazar una diapositiva concreta con `#número`, por ejemplo `index.html#3`.

## Archivos

| Archivo | Para qué |
| --- | --- |
| `index.html` | El contenido de cada diapositiva |
| `styles.css` | Estilos de las dos vistas |
| `app.js` | Navegación, mapa animado de Venezuela y videos |
| `videos.js` | Los enlaces de YouTube |
| `propuesta/propuesta-tecnica.html` | Fuente del PDF de la propuesta |
| `propuesta-tecnica-innova.pdf` | El PDF que se descarga desde el sitio |

## Regenerar el PDF

Si cambias `propuesta/propuesta-tecnica.html`, vuelve a generar el PDF con Edge (o Chrome):

```bash
msedge --headless --no-pdf-header-footer --virtual-time-budget=8000 --print-to-pdf="propuesta-tecnica-innova.pdf" "file:///RUTA/sitio-web/propuesta/propuesta-tecnica.html"
```

También sirve abrirlo en el navegador e imprimir como PDF, con "Gráficos de fondo" activado y sin encabezados.

## APK para Android

Copia el APK de release en `descargas/innova.apk` (ese nombre exacto). El botón "Descargar APK" apunta ahí.

```bash
cd ../app
flutter build apk --release
cp build/app/outputs/flutter-apk/app-release.apk ../sitio-web/descargas/innova.apk
```

GitHub no acepta archivos de más de 100 MB. Si cambia la versión, actualiza el texto "Versión 0.1.0" en `index.html`.

## Videos de YouTube

Edita `videos.js` y pega el enlace de cada video:

```js
window.VIDEOS = {
  seguimiento: "https://youtu.be/XXXXXXXXXXX",
  recorrido: "https://youtu.be/YYYYYYYYYYY",
};
```

## Publicar en GitHub Pages

1. Crea un repo en GitHub y súbelo:
   ```bash
   git remote add origin https://github.com/<usuario>/<repo>.git
   git push -u origin main
   ```
2. En el repo: Settings > Pages > Source: "Deploy from a branch", rama `main`, carpeta `/ (root)`.
3. En un par de minutos queda en `https://<usuario>.github.io/<repo>/`.
