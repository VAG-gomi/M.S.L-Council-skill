#!/bin/sh
# Install full skill bundle. Usage: install.sh [--dest DIR] [--help]
# Safety: dest must be new/empty or a recognised prior install (SKILL.md+VERSION).
# Unrecognised non-empty dest is REFUSED (never pruned). Prior install is backed
# up (unique name) before replacement. Symlink dest/files are refused.
set -eu
ROOT=$(CDPATH= cd -- "$(dirname "$0")/.." && pwd)
DEST="$HOME/workspace/custom-skills/council_runtime"
while [ $# -gt 0 ]; do case "$1" in
 --help|-h) echo "Usage: $0 [--dest DIR]  (dest: new/empty or prior install)"; exit 0;;
 --dest) [ $# -ge 2 ] || { echo "Usage: $0 [--dest DIR]" >&2; exit 2; }; DEST=$2; shift 2;;
 *) echo "unknown arg: $1" >&2; exit 2;; esac; done
# canonicalise: strip trailing slashes (except root)
while [ "$DEST" != "/" ] && [ "${DEST%/}" != "$DEST" ]; do DEST=${DEST%/}; done
case "$DEST" in ""|"/"|"$HOME"|"."|"..") echo "refusing unsafe dest: $DEST" >&2; exit 2;; esac
[ -L "$DEST" ] && { echo "refusing symlink dest: $DEST" >&2; exit 2; }
if [ -e "$DEST" ] && [ ! -d "$DEST" ]; then echo "dest exists and is not a directory: $DEST" >&2; exit 2; fi
if [ -d "$DEST" ] && [ -n "$(ls -A "$DEST" 2>/dev/null)" ]; then
  if [ -f "$DEST/SKILL.md" ] && [ -f "$DEST/VERSION" ] && [ -f "$DEST/skill.json" ]; then
    BAK="$DEST.bak-$(date +%Y%m%d%H%M%S)-$$"
    cp -R "$DEST" "$BAK"; echo "Backed up previous install to $BAK"
    # remove only recognised prior-install contents (backup kept outside dest)
    find "$DEST" -mindepth 1 -maxdepth 1 -exec rm -rf {} +
  else
    echo "refusing non-empty dest that is not a recognised prior install: $DEST" >&2
    echo "Choose a new/empty directory; nothing was deleted." >&2; exit 2
  fi
fi
mkdir -p "$DEST"
for d in references assets agents scripts templates schemas data eval lessons demos examples tests tutorial versions docs .github runtime; do
  [ -d "$ROOT/$d" ] && cp -R "$ROOT/$d" "$DEST/"; done
for f in "$ROOT"/*.md "$ROOT"/VERSION "$ROOT"/skill.json "$ROOT"/skill.yaml "$ROOT"/LICENSE "$ROOT"/NOTICE "$ROOT"/SHA256SUMS "$ROOT"/CITATION.cff "$ROOT"/.editorconfig "$ROOT"/.gitattributes "$ROOT"/.gitignore; do
  cp "$f" "$DEST/"; done
# verify installed bundle checksums (paths relative to dest)
if command -v sha256sum >/dev/null 2>&1; then
  (cd "$DEST" && sha256sum -c SHA256SUMS >/dev/null) || { echo "installed bundle checksum FAIL" >&2; exit 1; }
fi
echo "Installed M.S.L Council Skill $(cat "$ROOT/VERSION") to $DEST (full bundle incl. runtime/)"
echo "Trigger: @Active council / @active Runtime council (owner-authored only)"
