#!/bin/sh
# Arranca la demo del hackathon con el formulario seguro funcionando.
# Uso: sh demo/iniciar-demo.sh   → abre http://localhost:8000
# Las consultas se guardan en private/contact/storage/consultas-demo.jsonl (no se envían por correo).
set -eu
cd "$(dirname "$0")/.."
if ! command -v php >/dev/null 2>&1; then
  echo "Falta PHP. Instálalo (por ejemplo: brew install php) y vuelve a ejecutar este script." >&2
  exit 1
fi
mkdir -p private/contact/storage
chmod 700 private/contact/storage
echo "Demo en http://localhost:8000  (Ctrl+C para detener)"
CONTACT_DEMO=1 CONTACT_ORIGIN="http://localhost:8000" exec php -S localhost:8000 demo/router.php
