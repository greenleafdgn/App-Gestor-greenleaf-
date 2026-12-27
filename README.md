# Gestal

App web instalable (PWA) para tener las apps y páginas de cada persona ordenadas y a mano: buscador, favoritas, grupos, orden propio y apertura con la voz. En español, inglés, francés e italiano. Dirección prevista: https://gestal.greenleafdgn.com/

- `index.html`, `estilo.css`, `app.js`: la app. `colores.js`: los colores que cada persona elige en Ajustes. Los datos se guardan solo en el dispositivo (`localStorage`).
- `i18n.js`: textos. `instalar.js`: botón de instalar con pasos dibujados y aviso dentro de Instagram, Facebook, TikTok...
- `sw.js`: uso sin conexión. En cada versión nueva, cambiar `VER` aquí y `V.1.x` en `index.html`.
- `packdeck.zip`: la app Android nativa anterior, que se conserva. GitHub Actions la compila solo si cambia ese archivo.
