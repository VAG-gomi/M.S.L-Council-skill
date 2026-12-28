#!/bin/sh
set -eu
SRC="$(dirname "$0")/../SKILL.md"
DEST="$HOME/workspace/custom-skills/council_runtime"
mkdir -p "$DEST"
if [ -f "$DEST/SKILL.md" ]; then cp "$DEST/SKILL.md" "$DEST/SKILL.md.bak"; echo "Backed up previous SKILL.md to SKILL.md.bak"; fi
cp "$SRC" "$DEST/SKILL.md"
echo "Installed M.S.L Council Skill $(cat "$(dirname "$0")/../VERSION" 2>/dev/null || echo unknown). Trigger: @Active council / @active Runtime council"
echo "Other agents: paste AGENTS-snippet.md into AGENTS.md/CLAUDE.md/system prompt."
