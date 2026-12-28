#!/bin/sh
# Install full skill bundle. Usage: install.sh [--dest DIR] [--help]
set -eu
ROOT=$(CDPATH= cd -- "$(dirname "$0")/.." && pwd)
DEST="$HOME/workspace/custom-skills/msl-council-skill"
while [ $# -gt 0 ]; do case "$1" in
 --help|-h) echo "Usage: $0 [--dest DIR]"; exit 0;;
 --dest) DEST=$2; shift 2;;
 *) echo "unknown arg: $1" >&2; exit 2;; esac; done
mkdir -p "$DEST"
if [ -f "$DEST/SKILL.md" ]; then BAK="$DEST.bak-$(date +%Y%m%d%H%M%S)"; cp -R "$DEST" "$BAK"; echo "Backed up previous install to $BAK"; fi
for d in references assets agents scripts templates schemas data eval lessons demos examples; do
  [ -d "$ROOT/$d" ] && cp -R "$ROOT/$d" "$DEST/"; done
cp "$ROOT/SKILL.md" "$ROOT/VERSION" "$ROOT/skill.json" "$ROOT/LICENSE" "$ROOT/NOTICE" "$DEST/"
echo "Installed M.S.L Council Skill $(cat "$ROOT/VERSION") to $DEST"
echo "Trigger: @Active council / @active Runtime council"
