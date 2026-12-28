# Version handling & releasing

## Semantic versioning (owner-ruled mapping, from SKILL.md)
- **MAJOR** (`2.0.0`): formation, authority, quorum, veto, trigger, or bar
  changes. Always needs owner ruling. Previous formation = `1.0.0`,
  upgraded formation = `2.0.0`.
- **MINOR** (`2.3.0`): rule/tactic addition that does not change authority.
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

## Release steps
Push main, verify remote=local + CI green, then create tag+Release vX.Y.Z (current VERSION) (browser/owner step;
connector cannot create tags/releases/workflows). Until release exists, do not claim it.
Checksums exclude .git: `find . -path ./.git -prune -o -type f ! -name SHA256SUMS -print0 | sort -z | xargs -0 sha256sum > SHA256SUMS`
