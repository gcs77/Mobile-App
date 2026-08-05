@echo off
cd /d "%~dp0"
echo.
echo LABORATORIO WEB MOVIL - UNAULA
echo ==============================
echo Computador: http://localhost:8000
echo.
echo Para abrir desde moviles, use la direccion IPv4 de este computador:
ipconfig | findstr /i "IPv4"
echo Agregue :8000 al final. Ejemplo: http://192.168.1.20:8000
echo.
echo Para terminar, cierre esta ventana o presione Control + C.
start http://localhost:8000
py -m http.server 8000 --bind 0.0.0.0
