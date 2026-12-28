# Install — M.S.L Council Skill v2.6.0
Canonical Muse install folder: `~/workspace/custom-skills/council_runtime`
(name in skill.yaml matches folder). Full bundle, never SKILL.md alone
(bundled references/assets must travel with it).
```sh
git clone https://github.com/VAG-gomi/M.S.L-Council-skill.git
cd M.S.L-Council-skill && sh scripts/install.sh
python3 scripts/verify.py
```
Other agents: paste `AGENTS-snippet.md`, or copy whole bundle to your skills folder.
Pin version: checkout tag `v2.6.0`. Uninstall: `sh scripts/uninstall.sh` (backup kept).
Verify: verify.py PASS + controls FAIL as required; cat VERSION # 2.6.0

Identity: skill name `msl-council-skill`; Muse folder `council_runtime`
(skill.yaml name matches folder — platform bound, documented in STRUCTURE.md).
Prerequisites: core skill = Markdown agent only. Scripts need Python 3.
Optional runtime/ needs Node >=18. Windows: scripts/install.ps1 (untested on
real Windows). Installer refuses unrecognised non-empty dest; uninstall moves
install to a recoverable backup, never rm -rf.
