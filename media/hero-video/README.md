# Vídeo del hero (logo animado)

Guarda aquí el vídeo con **exactamente** estos nombres. Con uno solo basta; el navegador usa el primero que pueda reproducir:

| Archivo          | Cuándo usarlo                                                              |
|------------------|----------------------------------------------------------------------------|
| `logo-anim.mp4`  | Vídeo con fondo sólido (H.264). Funciona en todos los navegadores.         |
| `logo-anim.webm` | Vídeo con fondo **transparente** (VP9 + alpha). Chrome, Edge y Firefox.    |
| `logo-anim.mov`  | Vídeo con fondo **transparente** (HEVC + alpha). Solo Safari / iPhone.     |

Si tu vídeo es transparente, sube los tres (webm + mov, y un mp4 de respaldo).

## Formato recomendado
- **Proporción 1:1 (cuadrado)**, **1080 × 1080 px** como máximo (el logo se muestra a ~340 px; 4K no aporta nada y hace pesar la web).
- Sin audio, ideal por debajo de 3 MB.
- Se reproduce **una sola vez** y se queda en el último fotograma (sin loop).

## Comandos ffmpeg (opcional)
```
# MP4 (fondo sólido)
ffmpeg -i original.mov -vf "scale=1080:1080" -c:v libx264 -crf 22 -pix_fmt yuv420p -an -movflags +faststart logo-anim.mp4

# WebM con transparencia
ffmpeg -i original.mov -vf "scale=1080:1080" -c:v libvpx-vp9 -pix_fmt yuva420p -b:v 0 -crf 30 -an logo-anim.webm

# MOV HEVC con transparencia (solo en Mac)
ffmpeg -i original.mov -vf "scale=1080:1080" -c:v hevc_videotoolbox -alpha_quality 0.75 -tag:v hvc1 -an logo-anim.mov
```

Mientras no haya vídeo, la web muestra un marcador de posición punteado.
Para cambiar la proporción, edita `--hero-video-ratio` en `css/style.css` (clase `.hero-video-wrap`).

## Qué pasa al terminar el vídeo (~5 s)
- El vídeo (dentro de su marco) se desplaza a la derecha y, a la vez, salen de detrás del logo hacia la izquierda el título, el subtítulo y la descripción personal (`hero.title`, `hero.subtitle` y `about.text` en `js/data.js`).
- Si pasas el ratón por encima del logo aparece la imagen `media/hero-hover.png` con un botón "My work" que lleva a la sección Long form. Al quitar el ratón vuelve al último fotograma. En móvil, un toque muestra la imagen y el botón; el texto se despliega debajo del logo.
- Mientras no haya vídeo, el marcador punteado hace de logo y a los 5 s se simula el final, así puedes probar todo el efecto.
