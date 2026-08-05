LABORATORIO WEB MÓVIL · UNAULA

CONTENIDO
- index.html: menú principal.
- ejemplos/: diez páginas HTML independientes.
- css/estilos.css: estilos compartidos, escritos mobile-first.
- js/app.js: registro general del service worker.
- imagenes/: recursos de los ejemplos responsive.
- manifest.webmanifest y service-worker.js: ejemplo PWA.

FORMA MÁS RÁPIDA DE USARLO
1. Descomprima la carpeta.
2. En macOS, haga doble clic en INICIAR-LABORATORIO.command.
   En Windows, haga doble clic en INICIAR-LABORATORIO-WINDOWS.bat.
3. La ventana mostrará la dirección que deben abrir los teléfonos conectados
   a la misma red Wi-Fi.
4. Para geolocalización, instalación PWA y modo sin conexión, publique la carpeta
   en un servidor HTTPS o use un servidor local.

SERVIDOR LOCAL CON VISUAL STUDIO CODE
1. Instale la extensión Live Server.
2. Abra esta carpeta.
3. Haga clic derecho sobre index.html.
4. Seleccione “Open with Live Server”.

SERVIDOR LOCAL CON PYTHON
Abra una terminal dentro de esta carpeta y ejecute:

python3 -m http.server 8000

Después visite:
http://localhost:8000

PARA PROBAR DESDE UN TELÉFONO EN LA MISMA RED
Use la dirección IP del computador en lugar de localhost, por ejemplo:
http://192.168.1.20:8000

Nota: algunos navegadores solo permiten geolocalización y service workers
mediante HTTPS o localhost. La versión pública entregada con el curso ya usa HTTPS.

SECUENCIA DIDÁCTICA
01 Semántica
02 Mobile-first
03 Medidas fluidas
04 Imágenes responsive
05 Formularios
06 Accesibilidad
07 localStorage
08 Geolocalización
09 PWA
10 Reto integrador
