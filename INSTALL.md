# Install — M.S.L Council Skill v2.0.0

This is a skill (instructions for an agent), not a program to compile.
No build step, no dependencies. Python 3 is only needed for the repo check.

## Option A — use in this workspace (Muse custom skill)
Copy the skill into your custom-skills folder:

```sh
mkdir -p ~/workspace/custom-skills/council_runtime
cp SKILL.md ~/workspace/custom-skills/council_runtime/SKILL.md
```

Then trigger it in chat:
- `@Active council` — Council thinking for that work.
- `@active Runtime council` — Runtime Council live during the run.

## Option B — read-only reference
Open `SKILL.md` and follow it manually; see `examples/` for worked calls.

## Option C — pin a version
Use a release tag (once published, see `RELEASING.md`): download the
`v2.0.0` source archive from GitHub Releases, or clone and check out the tag:

```sh
git clone https://github.com/VAG-gomi/M.S.L-Council-skill.git
cd M.S.L-Council-skill && git checkout v2.0.0
python3 tests/check_repo.py
```

## Verify your copy
```sh
python3 tests/check_repo.py   # must print PASS; controls must FAIL as required
cat VERSION                   # 2.0.0
```
