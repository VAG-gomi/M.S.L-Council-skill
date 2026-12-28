# Example: Runtime Council Session

Trigger: `@active Runtime council` — Runtime Council starts working live
during the run.

## Live gates, in order (fail = stop there)
1. Scope — work matches the published card; out-of-scope stops the run.
2. Baseline — owner golden path passes before any edge hunting:
   open → main thing visible → core actions → save/reload.
3. Controls — seeded known-bad found, known-good cleared; failure makes
   the verdict UNKNOWN.
4. Refutation — refutation attempted before any PASS.
5. Funnel reconcile — counts reconcile with no silent drops.
6. Owner eye — only if the card budgeted it; why, burden, and stop are
   explained first, and the owner's stop is final.

## Gate states (honest only)
PASS / WARN / FAIL / UNKNOWN / UNJUDGED-owner-eye.
Presence of a tool or feature is never PASS. UNKNOWN stays UNKNOWN and is
never averaged into PASS.

## Vetoes
Narrow, named, and logged: Safety/Ledger (unsafe, irreversible,
out-of-scope, no rollback), Evidence/Refuter (bar, baseline, controls, or
funnel invalid), Owner-Eye Advocate (ask too big or premature). A majority
cannot outvote a veto or a failed control. Dissent is recorded verbatim,
never averaged. A tie or missing seat is UNKNOWN, not PASS.

## Proof packet
Claim IDs, reproduction, controls, dissent, build hash, and the not-tested
list. A missing field makes the result UNJUDGED.
