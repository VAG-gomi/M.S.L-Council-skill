# Windows PowerShell install. Usage: .\scripts\install.ps1 [-Dest DIR]
param([string]$Dest="$HOME\workspace\custom-skills\msl-council-skill")
$Root=Split-Path $PSScriptRoot -Parent
New-Item -ItemType Directory -Force $Dest | Out-Null
foreach($d in 'references','assets','agents','scripts','templates','schemas','data','eval','lessons','demos','examples'){ if(Test-Path "$Root\$d"){ Copy-Item -Recurse -Force "$Root\$d" $Dest } }
Copy-Item -Force "$Root\SKILL.md","$Root\VERSION","$Root\skill.json","$Root\LICENSE","$Root\NOTICE" $Dest
Write-Host "Installed M.S.L Council Skill $(Get-Content $Root\VERSION) to $Dest"
