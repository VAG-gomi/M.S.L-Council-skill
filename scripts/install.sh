#!/bin/sh
# Install full skill bundle. Usage: install.sh [--dest DIR] [--help]
set -eu
ROOT=$(CDPATH= cd -- "$(dirname "$0")/.." && pwd)
DEST="$HOME/workspace/custom-skills/council_runtime"
while [ $# -gt 0 ]; do case "$1" in
 --help|-h) echo "Usage: $0 [--dest DIR]"; exit 0;;
 --dest) [ $# -ge 2 ] || { echo "Usage: $0 [--dest DIR]" >&2; exit 2; }; DEST=$2; shift 2;;
 *) echo "unknown arg: $1" >&2; exit 2;; esac; done
mkdir -p "$DEST"
if [ -f "$DEST/SKILL.md" ]; then BAK="$DEST.bak-$(date +%Y%m%d%H%M%S)"; cp -R "$DEST" "$BAK"; echo "Backed up previous install to $BAK"; fi
for d in references assets agents scripts templates schemas data eval lessons demos examples tests tutorial versions docs .github; do
  [ -d "$ROOT/$d" ] && cp -R "$ROOT/$d" "$DEST/"; done
cp "$ROOT"/*.md "$ROOT"/VERSION "$ROOT"/skill.json "$ROOT"/skill.yaml "$ROOT"/LICENSE "$ROOT"/NOTICE "$ROOT"/SHA256SUMS "$ROOT"/CITATION.cff "$ROOT"/.editorconfig "$ROOT"/.gitattributes "$ROOT"/.gitignore "$DEST/" 2>/dev/null || true
# remove stale files not in bundle manifest (keep backup outside dest)
find "$DEST" -type f | while read -r f; do rel=${f#"$DEST"/}; [ -f "$ROOT/$rel" ] || rm -f "$f"; done
echo "Installed M.S.L Council Skill $(cat "$ROOT/VERSION") to $DEST"
echo "Trigger: @Active council / @active Runtime council"
