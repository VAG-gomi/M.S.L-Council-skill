# Verification
Run all: `python3 scripts/verify.py && python3 scripts/validate_data.py && python3 scripts/demo_funnel.py`
PASS requires: repo checks pass, seeded known-bad control FAILs as required, data/schemas valid JSON, funnel reconciles (REAL+EDGE=confirmed), VERSION=skill.json=CHANGELOG=RELEASE_NOTES.
Controls fail → UNKNOWN, count discarded. Owner eye UNJUDGED is not PASS.
