# Published eval/audit result (this repo, v2.3.0 reverse-engineering audit)
Method: 5-seat Council audit of v2.2.0 across workspace/docs/skills/memory/app surfaces.
Funnel (deduped root causes): claimed seat findings -> confirmed REAL/EDGE root causes fixed in v2.3.0;
THEORETICAL parked (marketplace, multi-model routing, stranger calibration, workflow dashboard).
Controls: seeded validator mutations 6/6 incorrectly PASS in v2.2.0 (controls FAILED -> PASS discarded);
v2.3.0 validators must catch them (see tests/check_repo.py mutation controls).
No performance benchmark claimed; stranger satisfaction UNJUDGED until independent agent + owner judge.

## v2.6.0 upgrade-mode reverse audit (2026-12-28)
5 seats, funnel: claimed root causes deduped across seats -> REAL install
data-loss, validator false-PASS, runtime routing/proof/CLI defects reproduced
-> fixed -> re-verified (verify.py integrity+controls, runtime tests).
Stranger satisfaction/performance still UNJUDGED; owner eye final.
