# Innova · informe web

Informe de Innova para GitHub Pages. Es HTML, CSS y JS sin build.

Tiene dos vistas que se eligen solas según el dispositivo:

- **Computadora y tablet:** diapositivas a pantalla completa. Se avanza con las flechas del teclado, la rueda del mouse, deslizando el dedo o con los botones de abajo. El botón de menú abre el índice.
- **Teléfono:** lectura vertical. Cada sección aparece animada al desplazarte.

Se puede enlazar una diapositiva concreta con `#número`, por ejemplo `index.html#11`.

## Archivos

| Archivo | Para qué |
| --- | --- |
| `index.html` | El contenido de cada diapositiva |
| `styles.css` | Estilos de las dos vistas |
| `app.js` | Navegación, mapa animado de Venezuela y videos |
| `videos.js` | Los enlaces de YouTube |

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
