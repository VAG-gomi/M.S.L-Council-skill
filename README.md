# M.S.L Council Skill — v2.6.0

[![check](https://github.com/VAG-gomi/M.S.L-Council-skill/actions/workflows/check.yml/badge.svg)](https://github.com/VAG-gomi/M.S.L-Council-skill/actions) [![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)

```mermaid
flowchart LR
 Card-->Seats-->Refuter-->Funnel-->OwnerEye
```

What it does: evidence-gated multi-seat thinking that stops invented bug counts and false PASS. Cost: slower than plain prompting; use lightweight mode for small questions.

Contents: Quickstart · Install · Versions · Contents · Core rules · Licence

Version: see `VERSION` / `skill.json`. Install: `docs/INSTALL.md`. Releasing: `docs/RELEASING.md`.

Council + Runtime Council skill by Shariya Kabir / Miss Shy Lady (M.S.L).

## Triggers
- `@Active council` — activate Council thinking for that work.
- `@active Runtime council` — Runtime Council starts working live during the run.

## Versions
- **Upgraded (current):** `SKILL.md` and `versions/upgraded/SKILL.md` — REAL/EDGE/THEORETICAL bug admission gate, finder ≠ judge refuter, seeded known-bad/known-good controls, visible baseline first, Owner-Eye Advocate, funnel counting, leashed self-improvement loop (recursion in thinking, never in authority).
- **Previous:** `versions/previous/SKILL.md` — honest reconstruction of the pre-upgrade formation from records, labelled as reconstruction, not a byte-original.

See `docs/VERSIONS.md` for the change record.

## Repository contents
- `SKILL.md` — current upgraded skill.
- `runtime/` — Massive Council executable: 67 agents, simple pass-only ranking, live `createRuntimeCouncil().ask()`, CLI, 15 tests, demo report.
- `versions/` — upgraded and previous (labelled reconstruction) formations.
- `examples/` — worked Council call, bug-hunt funnel, Runtime Council session.
- `tests/check_repo.py` — repository checks (run: `python3 tests/check_repo.py`).
- `VERSION`, `skill.json` — version (2.6.0) and package metadata.
- `docs/INSTALL.md`, `docs/RELEASING.md`, `docs/ci/check.yml` — install, SemVer/release process, CI workflow (live in Actions; check.yml green).
- `CHANGELOG.md`, `docs/RELEASE_NOTES.md` — change and release records.
- `CONTRIBUTING.md`, `SECURITY.md` — contribution and security policy.
- `docs/SETUP.md`, `tutorial/`, `lessons/` (9), `demos/`, `data/`, `templates/`, `schemas/`, `scripts/` (install/verify/validate/demo), `docs/VERIFICATION.md`.
- `LICENSE`, `NOTICE` — Apache-2.0 licence and copyright notice.

## Start here (stranger agent / user)
`docs/QUICKSTART.md` (5 min) · `references/glossary.md` · `docs/AGENTS-snippet.md` (any agent) ·
`eval/` (seeded self-test + rubric + published audit result `eval/results.md`) · `docs/FAQ.md`. No performance benchmark is
claimed: prove it on your agent with eval/ and publish funnel + control score.

## Core rules (summary)
- Bug claims are classified REAL / EDGE / THEORETICAL and never merged into a bare count.
- Finder ≠ judge: an independent reproducer and a rotating refuter test every claim.
- Seeded known-bad / known-good controls run in every hunt; failed controls make the verdict UNKNOWN.
- Visible baseline first; owner eye is the final judge and is never replaced by machine quorum.
- Self-improvement is leashed: recursion in thinking, never in authority; adoption needs owner ruling.

## Licence
Apache License 2.0. Copyright 2026 Shariya Kabir. See `LICENSE`.
