# Innova · sitio web

Página de presentación de Innova para GitHub Pages. Es HTML, CSS y JS sin build.

## Videos de YouTube

Edita `videos.js` y pega el enlace de cada video:

```js
const VIDEOS = {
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

## Ver en local

Abre `index.html` en el navegador.
