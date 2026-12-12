#!/usr/bin/env bash
# Switch the live code (server.js) to a prepared version: ./use.sh v1|v2|v3
set -euo pipefail
here="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
case "${1:-}" in
  v1|v2|v3) cp "$here/variants/$1/server.js" "$here/server.js"; echo "server.js is now version $1" ;;
  *) echo "usage: $0 v1|v2|v3" >&2; exit 2 ;;
esac
