#!/bin/zsh
cd "$(dirname "$0")"

LAB_IP="$(ipconfig getifaddr en0 2>/dev/null)"
if [ -z "$LAB_IP" ]; then
  LAB_IP="$(ipconfig getifaddr en1 2>/dev/null)"
fi

echo ""
echo "LABORATORIO WEB MÓVIL · UNAULA"
echo "================================"
echo "Computador: http://localhost:8000"
if [ -n "$LAB_IP" ]; then
  echo "Móviles en la misma red: http://$LAB_IP:8000"
else
  echo "No se detectó automáticamente la dirección de la red."
fi
echo ""
echo "Para terminar, cierre esta ventana o presione Control + C."
echo ""

open "http://localhost:8000"
python3 -m http.server 8000 --bind 0.0.0.0
