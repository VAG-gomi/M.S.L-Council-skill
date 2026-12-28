# Install — M.S.L Council Skill v2.3.1
Canonical Muse install folder: `~/workspace/custom-skills/council_runtime`
(name in skill.yaml matches folder). Full bundle, never SKILL.md alone
(bundled references/assets must travel with it).
```sh
git clone https://github.com/VAG-gomi/M.S.L-Council-skill.git
cd M.S.L-Council-skill && sh scripts/install.sh
python3 scripts/verify.py
```
Other agents: paste `AGENTS-snippet.md`, or copy whole bundle to your skills folder.
Pin version: checkout tag `v2.3.1`. Uninstall: `sh scripts/uninstall.sh` (backup kept).
Verify: verify.py PASS + controls FAIL as required; cat VERSION # 2.3.1
