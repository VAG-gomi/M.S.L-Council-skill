#!/bin/sh
# Usage: uninstall.sh [--dest DIR] [--help]
# Safety: default matches install default. Only a recognised install
# (SKILL.md+VERSION+skill.json) is removed, by moving it to a timestamped
# backup (recoverable), never rm -rf. Symlinks refused. Strict args.
set -eu
DEST="$HOME/workspace/custom-skills/council_runtime"
while [ $# -gt 0 ]; do case "$1" in
 --help|-h) echo "Usage: $0 [--dest DIR]"; exit 0;;
 --dest) [ $# -ge 2 ] || { echo "Usage: $0 [--dest DIR]" >&2; exit 2; }; DEST=$2; shift 2;;
 *) echo "unknown arg: $1" >&2; exit 2;; esac; done
while [ "$DEST" != "/" ] && [ "${DEST%/}" != "$DEST" ]; do DEST=${DEST%/}; done
case "$DEST" in ""|"/"|"$HOME"|"."|"..") echo "refusing unsafe dest: $DEST" >&2; exit 2;; esac
[ -L "$DEST" ] && { echo "refusing symlink dest: $DEST" >&2; exit 2; }
[ -d "$DEST" ] || { echo "not installed (no directory): $DEST" >&2; exit 2; }
if [ ! -f "$DEST/SKILL.md" ] || [ ! -f "$DEST/VERSION" ] || [ ! -f "$DEST/skill.json" ]; then
  echo "refusing: not a recognised Council install: $DEST" >&2; exit 2; fi
BAK="$DEST.uninstalled-$(date +%Y%m%d%H%M%S)-$$"
mv "$DEST" "$BAK"
echo "Uninstalled to recoverable backup: $BAK (delete it yourself when sure)"
