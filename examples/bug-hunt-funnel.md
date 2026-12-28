# Example: Bug-Hunt Funnel

Trigger: `@Active council` + `@active Runtime council` for a live hunt.

## Classification (never merged)
- **REAL** — reproduced on the owner-visible path, evidence artifact exists. Counts.
- **EDGE** — reproduced only under named unusual-but-reachable conditions. Counts, separate subtotal.
- **THEORETICAL** — code-read suspicion, no reproduction. Never counted as a bug;
  hypothesis ledger only, severity written as `[S1 if true]`.

Headline is always split, for example `3 REAL + 5 EDGE + 12 hypotheses` —
never a bare "20 bugs".

## Admission card (required before a claim counts)
Build/version, steps, expected vs actual, evidence, class, root cause.
Symptoms under one root cause count as one bug. Severity is assigned only
after REAL/EDGE is established.

## Finder ≠ judge
Finder submits a hypothesis → independent Reproducer re-runs clean/blind →
rotating Refuter tries to kill it (duplicate? intended? artefact? normal
use works?). Only survivors are counted. The agent that patched cannot be
the sole verifier.

## Seeded controls
The Seed-Keeper plants known-bad defects and known-good behaviour presented
as suspect. The hunt must find the bad and clear the good. Controls fail →
whole hunt verdict UNKNOWN and the count is discarded. Report the control
score beside every count, for example `found 18, controls bad 5/5, good 5/5`.

## Funnel report
`claimed → deduped → reproduced → confirmed → fixed → re-verified`,
plus control score and the REAL/EDGE/hypotheses split. The funnel must
reconcile: entered = passed + failed + unknown + excluded (named).
No silent drops, no denominator switching, no best-run headline.
