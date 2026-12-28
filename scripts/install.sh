#!/bin/sh
set -eu
mkdir -p "$HOME/workspace/custom-skills/council_runtime"
cp "$(dirname "$0")/../SKILL.md" "$HOME/workspace/custom-skills/council_runtime/SKILL.md"
echo "Installed M.S.L Council Skill. Trigger: @Active council / @active Runtime council"
