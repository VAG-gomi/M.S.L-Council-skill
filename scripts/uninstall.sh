#!/bin/sh
# Usage: uninstall.sh [--dest DIR]
set -eu
DEST="$HOME/workspace/custom-skills/msl-council-skill"
[ "${1:-}" = "--dest" ] && DEST=$2
case "$DEST" in */msl-council-skill) rm -rf "$DEST"; echo "Removed $DEST";; *) echo "refusing unsafe dest: $DEST" >&2; exit 2;; esac
