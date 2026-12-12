#!/usr/bin/env bash
# Switch the live code (server.js) to one of the prepared variants.
# Usage: ./use.sh v1|v2|v3
set -euo pipefail

here="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

if [ "$#" -ne 1 ]; then
  echo "usage: $0 v1|v2|v3" >&2
  exit 2
fi

case "$1" in
  v1|v2|v3) ;;
  *)
    echo "error: unknown version '$1' (expected v1, v2 or v3)" >&2
    echo "usage: $0 v1|v2|v3" >&2
    exit 2
    ;;
esac

src="$here/variants/$1/server.js"
if [ ! -f "$src" ]; then
  echo "error: $src not found" >&2
  exit 1
fi

cp "$src" "$here/server.js"
echo "server.js is now version $1 (copied from variants/$1/server.js)"
