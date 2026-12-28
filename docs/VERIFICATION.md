# Verification
Run: `python3 scripts/verify.py` (runs repo checks + data validation + link check + eval scorer controls).
PASS requires seeded known-bad mutations FAIL, known-good PASS, funnel arithmetic, version consistency
across VERSION/skill.json/skill.yaml/SKILL frontmatter/README/INSTALL/CHANGELOG/RELEASE_NOTES.
Controls fail -> UNKNOWN, count discarded. Owner eye UNJUDGED is not PASS.
Verification (files/validators) != efficacy (method performance): see eval/results.md.
