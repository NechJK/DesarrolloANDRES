#!/bin/sh
# Muestra las consultas que guardó la demo, en orden de llegada.
# Uso: sh demo/ver-consultas.sh          → lista
#      sh demo/ver-consultas.sh --borrar → borra las consultas y los contadores de la demo
set -eu
cd "$(dirname "$0")/.."
DIR=private/contact/storage
FILE="$DIR/consultas-demo.jsonl"
if [ "${1:-}" = "--borrar" ]; then
  rm -f "$FILE" "$DIR/limits.json" "$DIR"/sess_*
  echo "Consultas, contadores y sesiones de la demo borrados."
  exit 0
fi
if [ ! -s "$FILE" ]; then echo "Todavía no hay consultas guardadas."; exit 0; fi
python3 - "$FILE" <<'EOF'
import json, sys
for n, line in enumerate(open(sys.argv[1], encoding="utf-8"), 1):
    c = json.loads(line)
    print(f"\n#{n}  {c['recibida']}")
    for k in ("perfil", "puntaje", "nombre", "email", "empresa", "area", "busca", "tamano", "rol", "presupuesto", "plazo", "solucion"):
        print(f"  {k:10} {c.get(k) or '—'}")
    print(f"  necesidad  {c['necesidad']}")
EOF
