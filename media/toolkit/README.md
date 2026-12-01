# Logos de "My toolkit"

Cada programa de la página About me usa un logo **cuadrado (1:1)** de esta carpeta.
Ahora hay marcadores con las iniciales: sustitúyelos por los logos oficiales (se descargan de la web de prensa/marca de cada empresa).

## Cómo reemplazar un logo
1. Guarda tu logo con **el mismo nombre de archivo** (por ejemplo `blender.png`) y se cambia solo.
2. Si usas otro formato (`.webp` o `.svg`), cambia la ruta en `js/data.js`, dentro de `TOOLKIT` (campo `logo`).

## Formato recomendado
- **128 x 128 px** (se muestran a 40 px; 128 se ve nítido hasta en pantallas retina de 3x).
- **PNG con fondo transparente o WebP**. Si el logo oficial es SVG, úsalo tal cual: pesa casi nada.
- Peso por logo: **2-6 KB**. Los 10 juntos deben quedar por debajo de ~60 KB.

Archivos esperados: davinci-resolve, premiere-pro, after-effects, photoshop, illustrator, blender, maya, zbrush, unreal-engine, substance-painter.
Para añadir un programa nuevo, copia una línea en `TOOLKIT` (js/data.js) y guarda su logo aquí.
