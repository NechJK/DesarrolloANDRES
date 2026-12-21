#!/bin/sh
# Simula cuatro ataques de bot contra el formulario de la demo y muestra cómo los rechaza.
# Requiere la demo encendida (sh demo/iniciar-demo.sh) en otra terminal.
# Uso: sh demo/probar-bot.sh
set -u
URL="http://localhost:8000/api/contact.php"
ORIGIN="http://localhost:8000"
JAR="$(mktemp)"
trap 'rm -f "$JAR"' EXIT

token() { curl -s -c "$JAR" -b "$JAR" "$URL" | python3 -c 'import json,sys; print(json.load(sys.stdin).get("csrf",""))'; }
post() { curl -s -o /dev/stdout -w '  → HTTP %{http_code}\n' -c "$JAR" -b "$JAR" -H "Origin: $ORIGIN" -H 'Content-Type: application/json' -d "$1" "$URL"; }
body() { printf '{"nombre":"Bot","email":"bot@spam.test","empresa":"Spam S.A.","area":"otra","tipo":"otro","tamano":"1-10","rol":"investiga","presupuesto":"no-se","plazo":"explorando","necesidad":"Compra seguidores baratos","solucion":"","privacy":"accepted-v1","website":"%s","csrf":"%s"}' "$1" "$2"; }

echo "1) Bot sin token de seguridad (envía directo al servidor):"
post "$(body '' '0000000000000000000000000000000000000000000000000000000000000000')"

echo; echo "2) Bot que rellena el campo oculto (honeypot):"
T=$(token); sleep 4; post "$(body 'http://spam.example' "$T")"

echo; echo "3) Bot que envía en menos de 3 segundos:"
: > "$JAR"; T=$(token); post "$(body '' "$T")"

echo; echo "4) Bot que insiste: más de 5 intentos en 15 minutos desde la misma IP:"
for i in 1 2 3; do T=$(token); post "$(body '' "$T")" >/dev/null; done
T=$(token); post "$(body '' "$T")"

echo; echo "Ninguno llegó a guardarse. Para limpiar los contadores: sh demo/ver-consultas.sh --borrar"
