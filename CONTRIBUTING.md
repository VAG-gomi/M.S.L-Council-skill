# Contributing

Contributions follow the Council rules in `SKILL.md`. The formation is
leashed: proposals are welcome, adoption is the owner's ruling.

## Before proposing
- Publish a card: question, class, baseline, bar, caps, seats, stop rule,
  and what the owner must rule. No card means discussion only.
- Classify every claim REAL / EDGE / THEORETICAL. Theoretical claims are
  hypotheses, never counted as bugs.
- Attempt refutation before claiming PASS. A green checkbox is not evidence.

## Changes
- One section at a time; trace the wrong section and fix only it.
- Bars are fixed before scoring and never weakened during a loop.
- Formation, quorum, veto, trigger, or authority changes are major changes
  and always need owner ruling.
- Keep `SKILL.md` and `versions/upgraded/SKILL.md` identical while the
  upgraded formation is current.
- Never rewrite the previous version to look byte-original; it is a
  labelled reconstruction.

## Checks
Run the repository checks before submitting:

```sh
python3 tests/check_repo.py
```

All checks must pass. If a check fails, fix the wrong section; do not
weaken the check to make it pass without owner ruling.

## Licence
By contributing, you agree your contribution is licensed under the
Apache License 2.0 (see `LICENSE`), unless you explicitly state otherwise.
