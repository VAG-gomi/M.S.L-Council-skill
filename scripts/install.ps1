# Install full skill bundle (Windows). Usage: install.ps1 [-Dest DIR]
# Safety mirrors install.sh: dest new/empty or recognised prior install only;
# unrecognised non-empty dest refused; prior install backed up. UNTESTED on
# real Windows in CI - report issues with transcript.
param([string]$Dest = "$HOME\workspace\custom-skills\council_runtime")
$ErrorActionPreference = "Stop"
$Root = Split-Path -Parent $PSScriptRoot
$Dest = $Dest.TrimEnd('\','/')
if (-not $Dest -or $Dest -eq $HOME) { throw "refusing unsafe dest: $Dest" }
if ((Test-Path $Dest) -and (Get-ChildItem -Force $Dest | Select-Object -First 1)) {
  if ((Test-Path "$Dest\SKILL.md") -and (Test-Path "$Dest\VERSION") -and (Test-Path "$Dest\skill.json")) {
    $Bak = "$Dest.bak-$(Get-Date -Format yyyyMMddHHmmss)-$PID"
    Copy-Item -Recurse $Dest $Bak; Write-Host "Backed up previous install to $Bak"
    Get-ChildItem -Force $Dest | Remove-Item -Recurse -Force
  } else { throw "refusing non-empty dest that is not a recognised prior install: $Dest" }
}
New-Item -ItemType Directory -Force $Dest | Out-Null
foreach ($d in "references","assets","agents","scripts","templates","schemas","data","eval","lessons","demos","examples","tests","tutorial","versions","docs",".github","runtime") {
  if (Test-Path "$Root\$d") { Copy-Item -Recurse "$Root\$d" $Dest } }
foreach ($f in Get-ChildItem "$Root\*.md") { Copy-Item $f.FullName $Dest }
foreach ($f in "VERSION","skill.json","skill.yaml","LICENSE","NOTICE","SHA256SUMS","CITATION.cff",".editorconfig",".gitattributes",".gitignore") {
  Copy-Item "$Root\$f" $Dest }
Write-Host "Installed M.S.L Council Skill $(Get-Content "$Root\VERSION") to $Dest (full bundle incl. runtime/)"
