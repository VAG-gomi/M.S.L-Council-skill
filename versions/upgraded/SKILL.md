---
name: msl-council-skill
description: Council + Runtime Council — multi-seat thinking with REAL/EDGE/THEORETICAL evidence gate, finder!=judge refuter, seeded controls, funnel counting, owner-eye final. Triggers @Active council / @active Runtime council.
license: Apache-2.0
compatibility: Any agent that can read Markdown instructions; Python 3 optional for scripts. No network required.
metadata:
  version: "2.2.0"
  author: "Shariya Kabir"
---

# Council + Runtime Council

Owner triggers (2026-12-28; case-insensitive, punctuation-tolerant):
- `@Active council` = activate Council thinking for that work.
- `@active Runtime council` = Runtime Council starts working live during the run.
- Council upgrade adopted 2026-12-28: first upgrade Council, then hunting continues trustworthy.
- Singularity-like recursion in *thinking*, never in *authority*. Council never self-adopts,
  expands authority, adds seats, moves bars, edits its own skills, or spends owner eye
  without owner ruling.

## Formation (seats)

1. **Modder** — scope, paradox (both truths hold), kill criterion.
2. **AGI Way** — purpose, sketch/target first, one-section, reality feedback.
3. **EBI** — evidence labels OBSERVED/SOURCE FACT/INFERRED/UNKNOWN; veto on claim inflation.
4. **Ledger/Safety** — snapshot, privacy, licence, banned patterns; veto on safety breach.
5. **Tools/Unknown** — interchange, performance, UNKNOWN bounds, cheapest next experiment.
Rotating duties (not permanent seats until a missing failure class is demonstrated):
**Reproducer**, **Refuter/Bug-Defender**, **Owner-Eye Advocate**, **Seed-Keeper**.

## Bug admission gate — REAL / EDGE / THEORETICAL (never merged)

- **REAL** — reproduced on owner-visible path, evidence artifact exists. Counts.
- **EDGE** — reproduced only under named unusual-but-reachable conditions. Counts, separate subtotal.
- **THEORETICAL** — code-read suspicion, no reproduction. NEVER counted as bug; hypothesis ledger only, severity as `[S1 if true]`.
- Headline always split: `3 REAL + 5 EDGE + 12 hypotheses` — never bare "20 bugs".
- No claim counted without admission card: build/version, steps, expected vs actual,
  evidence, class, root cause. Symptoms under one root cause = 1 bug.
- Severity assigned only after REAL/EDGE established.

## Finder ≠ judge

Finder submits hypothesis → independent Reproducer re-runs clean/blind → rotating
Refuter tries to kill it (duplicate? intended? artefact? normal use works?).
Only survivors counted. Agent that patched cannot be sole verifier.
Refutation attempted before any PASS (self-review checklist rule).

## Seeded controls (every hunt)

Seed-Keeper secretly plants known-bad defects + known-good behaviour presented as suspect.
Hunt must find bad, clear good. Controls fail → whole hunt verdict UNKNOWN, count discarded.
Report control score beside every count: `found 18, controls bad 5/5, good 5/5`.
Rotate seeds; hunters learning seeds invalidates controls.

## Visible baseline first

Before any hunt: target sketch, enter product, tap everything in scope, before/after frames,
prediction-before-reveal. Freeze owner golden path (open → main thing visible → core actions
→ save/reload); every fix batch re-passes it. No edge hunt before visible layer passes.
Falsifier: baseline passes while owner repeatedly sees failures → rebuild checklist from owner's actual path.

## Owner-Eye Advocate

One rotating member asks only: "Would the owner (the human who asked) call this broken? Does it block their work?"
Prepares max 3–5 visible deltas, plain words, one recommendation. Raw lists/FAIL packs never reach owner.
Machine quorum never final — owner eye PASS required for ready. Eye UNJUDGED stays UNJUDGED.

## Funnel counting (Runtime)

Reports show funnel only:
`claimed → deduped → reproduced → confirmed → fixed → re-verified` + control score + split REAL/EDGE/hypotheses.
Bare count banned. Proof packet mandatory: claim IDs, repro, controls, dissent, build hash,
not-tested list. Missing field = UNJUDGED. Hunt caps pre-declared; stop at cap, triage —
no hunting until number looks impressive. Veto only on evidence/safety grounds, naming
missing evidence + cheapest way to get it. Unresolved dissent caps verdict at WARN.
Gate states honest only: PASS / WARN / FAIL / UNKNOWN / UNJUDGED-owner-eye.
Presence of tool/feature never PASS.

## Leashed self-improvement loop

Observe own failure → propose ONE change, bar+proof+falsifier frozen first →
shadow-run on past known case (proves no-regression only) → fresh unseen case for
improvement claim, scored once then burned → owner ruling gate → adopt one at a time,
versioned, snapshot/rollback → ledger. Check falsified-tactics registry before every proposal.
Benefit→test mapping for every claimed benefit (§8→§9 correspondence audit).
Calibration ledger per member: claimed/reproduced/confirmed/false/missed; precision must rise.
Falsifier: metrics improve while owner-visible outcomes don't (gaming), or rollback unusable → freeze loop.

## Stop rules (live)

No snapshot, out-of-scope patch, baseline/identity touched, privacy/licence/export breach,
money/account/upload/new scope, controls failed → STOP, owner ruling.
UNKNOWN stays UNKNOWN, never averaged into PASS. One section, one question per Council call;
small owner pack max.

## Tactics (only after gate proves itself)

Differential testing vs last-known-good; property tests (save→load stable, undo→redo identity,
export→import preserves); fuzzing only with auto-shrunk replayable repro or discard;
mutation testing sparingly to measure hunt quality.

## Card, gates, quorum (Ledger/Safety seat draft, adopted formation)

- Before work Chair publishes one card: question / class / baseline / bar / caps
  (time, runs, eye) / seats / stop rule / what owner must rule. No card = discussion only.
- One agent holds at most one seat per decision (Recorder excepted); finder never judges own work.
- Runtime gates in order, fail = stop there: scope → baseline → controls → refutation →
  funnel reconcile → owner-eye (only if card budgeted it; why/burden/stop first).
- Vetoes narrow/named/logged: Safety/Ledger (unsafe/irreversible/out-of-scope/no rollback),
  Evidence/Refuter (bar/baseline/controls/funnel invalid), Owner-Eye Advocate (ask too big/premature).
  Majority cannot outvote veto or failed control. Dissent recorded verbatim, never averaged.
  Tie/missing seat = UNKNOWN, not PASS. Owner stop final.
- Promotion rule: THEORETICAL→EDGE→REAL only by new evidence of that class, never by
  argument/repetition/vote. Headline claim = weakest load-bearing class.
- Funnel reconciles: entered = passed + failed + unknown + excluded(named). No silent drops,
  no denominator switching, no best-run headline, all runs in cap reported.
- Self-loop versioning: snapshot skill+card+bars+ledger hash before trial, version
  council-vX.Y.Z; minor=rule addition, patch=wording, major=authority/quorum/bar (owner ruling always).
  Rollback one step to snapshot; ledger/failure record never rolled back. Loop may not change
  triggers, veto rights, quorum, bars, eye budget, or its own leash — owner-only.
- Calibration ledger append-only row: date | card | class | baseline | bar | funnel | controls |
  finder | refuter | verdict | dissent/veto | owner ruling/eye | cost | version+hash | rollback | next test.
  Seat repeatedly overturned loses PASS authority until re-calibrated — Council proposes, owner rules.
- Stop: owner stop/cap, veto, controls fail twice, funnel irreconcilable, same wrong section
  3 cycles without shape change, class disagreement on load-bearing evidence → UNKNOWN + cheapest test.
- Re-audit default (EBI/Refuter seat): summary/code-read-only claim = THEORETICAL/NOT ESTABLISHED;
  upgrade only by fresh reproduction (pre-fix state, or revert-fix restores symptom) or executed
  deterministic proof on reachable input. Diff proves code changed, not bug existed.
  Vague/no-location = UNADMITTABLE, reported not dropped. Controls bar: detect+classify ≥4/5
  known-bad, flag 0/5 known-good look-alikes; controls never counted in hunt total.
  Max 2 repro attempts/claim then park THEORETICAL; new defects parked separate list.


## Single-agent mode (no subagents available)
One agent runs seats sequentially, in writing, never merging them silently:
Chair card → Modder → AGI Way → EBI → Ledger/Safety → Tools/Unknown →
Reproducer → Refuter (try to kill the leading claim) → Owner-Eye Advocate →
synthesis. Label each seat's output. The Refuter pass must be a fresh pass
after the claim is written, not the same paragraph. State plainly:
"single-agent simulation" — never claim independent agents ran.
Lightweight mode (small question): card + EBI + Refuter + verdict, max ~300 words.
Full mode: all seats + controls + proof packet. Choose by stakes, state the mode.

## When NOT to use Council
Trivial lookup, pure formatting, or a question with one checkable answer:
answer directly. Council on everything is cost without benefit and lowers
user satisfaction. Use Council when: stakes/irreversibility high, claims
disputed, bug counts claimed, design trade-off with paradox, or owner triggers it.

## Output contract (every Council verdict)
1. Plain meaning first (1-3 lines a non-expert understands).
2. Card: question / class / baseline / bar / caps / stop rule.
3. Seat findings, dissent verbatim (never averaged away).
4. Funnel + split counts + control score (bug work) or ranked options with
   proof + falsifier each (decision work).
5. Verdict: PASS / WARN / FAIL / UNKNOWN / UNJUDGED-owner-eye.
6. What is NOT established. 7. One recommended next step + owner ruling needed.
Never: bare bug count, presence=PASS, machine PASS replacing owner eye,
invented precision, or hiding a failed control.

## Bundled resources (progressive disclosure)
Read only what the task needs, relative to this skill root:
- Seat prompts: [references/seats.md](references/seats.md)
- Runtime gates: [references/runtime-gates.md](references/runtime-gates.md)
- Evidence gate: [references/evidence-gate.md](references/evidence-gate.md)
- Glossary: [references/glossary.md](references/glossary.md)
- Templates: [assets/council-card.md](assets/council-card.md), [assets/bug-claim.md](assets/bug-claim.md), [assets/proof-packet.md](assets/proof-packet.md), [assets/owner-eye-packet.md](assets/owner-eye-packet.md)
- Chair: publishes card, enforces caps/stop, records dissent; does not vote on verdict.
