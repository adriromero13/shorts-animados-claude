# B-rolls: «Estás viviendo en la caverna de Platón» (tu teléfono es el muro)

Son 17 clips animados de 1920 x 1080 a 30 fps, sin sonido, en el estilo del guion: cerámica griega de figuras rojas, con paleta terracota y negra, acentos crema, línea limpia, textura de papel y cenefa de meandro arriba y abajo. Están hechos en código (Remotion, en `app/`), así que puedes cambiar y volver a sacar cualquiera.

| Clip | Duración | Escena del guion | Sección | Frase de la voz en off |
|---|---|---|---|---|
| B01-prisioneros | 8 s | 1. Prisioneros frente al muro | Gancho, mito | «Hace unos 2.400 años, Platón imaginó…» |
| B02-muro-movil | 8 s | 2. El muro se convierte en un móvil, y las sombras en un feed | Gancho | (misma frase, segunda mitad) |
| B03-descenso-cadenas | 11 s | 3. Descenso a la cueva y primer plano del collar y la cadena | Mito | «Imagina una cueva profunda… No pueden girar la cabeza» |
| B04-corte-lateral | 11 s | 4. Corte lateral: fuego, muro bajo, porteadores, prisioneros, sombras y rayos de luz | Mito | «Detrás de ellos arde un fuego…» |
| B05-porteadores | 12 s | 5. Porteadores con figuras, con un paneo hasta las sombras gigantes | Mito | «Por detrás de ese muro pasan personas…» |
| B06-concurso | 12 s | 6. Señalan las sombras y uno recibe la corona de laurel | Mito | «Les ponen nombres. Compiten…» |
| B07-liberado-fuego | 12 s | 7. Lo liberan, lo levantan, se gira y el fuego lo ciega | Mito | «Un día liberan a uno…» |
| B08-subida | 12 s | 8. Lo arrastran por la subida hacia la salida | Mito | «Lo arrastran por una subida empinada…» |
| B08b-subida-solo | 12 s | 8 (variante). Sube solo hacia la luz | Conexión | «Y fíjate en el prisionero liberado: le duele…» |
| B09-fuera-de-la-cueva | 20 s | 9. Reflejo en el agua, cosas reales, cielo de noche, sol y silueta en el horizonte | Mito | «Fuera, el sol le ciega… Entonces lo entiende todo» |
| B10-burlas | 16 s | 10. Vuelve a oscuras, tropieza, se ríen («ΧΑ ΧΑ», eco) y lo amenazan | Mito | «Así que vuelve a bajar…» |
| B10b-burlas-moviles | 9 s | 10 (variante). Se burlan con móviles: «Exagerado» | Conexión | «Hasta el final se cumple…» |
| B11-habitacion-medianoche | 14 s | 11. Chico en la cama con el móvil y sombras de cerámica en la pared | Conexión | «El muro es tu pantalla…» |
| B12-algoritmo-titiritero | 12 s | 12. Manos de titiritero que tiran del feed | Conexión | «¿Y quién pasa las figuras…?» |
| B13-cadenas-notificaciones | 10 s | 13. Cadena de notificaciones en la muñeca, anclada al móvil | Conexión | «Las cadenas ya no son de hierro…» |
| B13b-laurel-like | 8 s | Extra: la corona de laurel se convierte en un corazón de like | Conexión | «Y el juego de premiar…» |
| B14-salir-al-sol | 9 s | 14. Deja el móvil en la mesa y sale por la puerta al sol | Lección | «Salir de la caverna no es tirar el móvil…» |

## Consejos de montaje

- Si la frase es más larga que el clip, ralentízalo al 80–90 % o congela el último cuadro: el movimiento es lento y aguanta bien.
- Para que el cambio de cámara a b-roll no salte, etalona tu imagen hacia la terracota del guion. El negro de los clips es #1b1311 y la terracota #c86a3c.
- No llevan sonido, para que hagas tú el diseño sonoro: fuego, eco y notificaciones.

## Volver a sacarlos

```bash
cd app && npm install        # solo la primera vez
COMP=B06-concurso node scripts/fotos.mjs out/ 0,120,240 0.5   # fotos de prueba
HILOS=4 node scripts/render.mjs out/clips                      # todos los clips
HILOS=4 FORZAR=1 node scripts/render.mjs out/clips B06-concurso # solo uno
```

Cada escena está en `app/src/caverna/escenas1.tsx` (1–7) y `escenas2.tsx` (8–14). Los personajes están en `figure.tsx` y el atrezo en `props.tsx`.
