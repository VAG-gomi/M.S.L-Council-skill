# Version handling & releasing

## Semantic versioning (owner-ruled mapping, from SKILL.md)
- **MAJOR** (`2.0.0`): formation, authority, quorum, veto, trigger, or bar
  changes. Always needs owner ruling. Previous formation = `1.0.0`,
  upgraded formation = `2.0.0`.
- **MINOR** (`2.2.0`): rule/tactic addition that does not change authority.
- **PATCH** (`2.0.1`): wording, docs, examples, checks — no rule change.

Single source of truth: `VERSION` file. `skill.json` version,
`CHANGELOG.md` top release heading, and `RELEASE_NOTES.md` heading must
match it — `tests/check_repo.py` enforces this.

## Release checklist (every release)
1. Bump `VERSION` + `skill.json`; move CHANGELOG `Unreleased` items under
   `## [X.Y.Z] - YYYY-MM-DD`; update `RELEASE_NOTES.md`.
2. Run `python3 tests/check_repo.py` — PASS, controls FAIL as required.
3. Refresh `SHA256SUMS` (see below).
4. Push to `main`, verify remote = local blob hashes.
5. Owner creates tag + GitHub Release (connector cannot — see below).

## Checksums
```sh
find . -type f ! -name SHA256SUMS ! -name '*.zip' -print0 | sort -z | xargs -0 sha256sum > SHA256SUMS
```

## What the connector cannot do (owner steps, exact)
The GitHub connector (Muse App) has no create-release, create-tag, or
workflow-push permission. Owner does these in the GitHub website:

### Tag + Release v2.0.0
1. Open https://github.com/VAG-gomi/M.S.L-Council-skill/releases
2. Click **Draft a new release**.
3. **Choose a tag** → type `v2.0.0` → **Create new tag: v2.0.0 on publish**.
4. Target: `main`. Title: `M.S.L Council Skill v2.0.0`.
5. Paste the `RELEASE_NOTES.md` v2.0.0 section as the description.
6. Click **Publish release**. GitHub attaches source `.zip`/`.tar.gz` automatically.

### CI workflow
1. Open the repo → **Actions** tab → **New workflow** → **set up a workflow yourself**.
2. Name the file `check.yml`, delete the template, paste `docs/ci/check.yml` from this repo.
3. **Commit changes** (directly to `main`).
4. Actions tab should show a green run on the next push.

Until those owner steps are done: no tag, no GitHub Release, no CI —
stated honestly, not claimed.
