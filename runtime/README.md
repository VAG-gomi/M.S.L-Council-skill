# Massive Council Runtime — 67 agents

Coordinator (conversational) routes a question to relevant councils; every
routed agent returns viewpoint, suggestion, **working proof** (runnable
experiment executed twice, evidence hashed), falsifier, and bound. Conflicts
are kept in a conflict map, never averaged. Suggestions rank by executed
proof strength. Owner eye final.

**Owner ranking rule (simple, first to end):** 1 suggestion → 2 proof run →
3 pass/fail → 4 rank PASS only → 5 take top. Fail = discarded, not taken
(no matter its weight).

## Structure — 67 agents

| Tier | Agents |
|---|---|
| Core council | 9 (EBI, UNKNOWN, Investigator, Safety/HOLD, Fast, Library, Tools, Executive, Memory) |
| Method council | 14 primary (+ cross-tagged core/skill = 31 in council) |
| Skill council | 21 — **all** custom-skill dirs on disk (brief said 19; disk shows 21, incl. modder-v5-card/trial, recovered-skill-notes) |
| Project councils | Jerusalem 7 · TinyTunes 6 · UAI 10 · Eve 4 (cross-tagged) |
| System advisor council | 16 system skills, labelled `system-advisor` |

Origins labelled per agent: `owner-custom` 21 · `owner-successful` 30 ·
`system-advisor` 16. System advisors are **not** owner-successful attempts.

Owner-successful concepts included: PURPOSE, newborn, Eve levels/facts,
CORA, JEPA, TinyTunes ear/grammar, executive, memory, shadow, maths
education, stacked methods, research→doubt→direction→math, bounds/rest,
servant borrowing, EBI, UNKNOWN, investigator, safety, fast, library, tools.

```bash
npm test
npm run demo                                   # routed demo -> DEMO_REPORT.md
node src/cli.mjs "TinyTunes ear grammar"       # routes to TinyTunes council
node src/cli.mjs "anything" --all              # full 67-agent roster
node src/cli.mjs "your question" --json
npm run example:runtime                        # runtime-mode example
```

## Runtime mode

The Council is callable inside a running program, not only from the CLI:

```js
import { createRuntimeCouncil } from "./src/runtime.mjs";
// or: import { createRuntimeCouncil } from "msl-council-runtime/runtime";

const council = createRuntimeCouncil();        // options: { agents, all, limit, history }
const answer = council.ask("Jerusalem project next step autonomous discovery");

answer.taken      // top PASS suggestion { id, name, suggestion, proofScore, proof } or null
answer.ranked     // PASS suggestions only, best first (simple ranking, fail never ranked)
answer.discarded  // [{ id, reason, taken: false }] — proof FAIL / not reproducible
answer.routedCouncils; answer.counts; answer.conflictMap; answer.verdict;
council.history(); council.roster(); council.reset();
```

Per-ask overrides: `council.ask(question, { all: true, limit: 3, agents })`.
`limit` trims `ranked`; `taken` always stays the true top PASS. Empty or
non-string questions throw `TypeError`. See `examples/runtime.mjs`.

## UNKNOWN protocol (from internet search)

When UNKNOWN happens, the UNKNOWN agent runs this simple protocol first to
end — no guessing, no silent claim:

1. **Observe** — record what is seen / searched / unsearched, before interpreting.
2. **Hypothesis** — one proposed explanation.
3. **Risky prediction** — what else must be true if it is correct; it must be able to fail.
4. **Pre-specify threshold + falsifier** — write the bar and what result would
   change our mind *before* testing; no post-hoc adjustment.
5. **Test with controls** — fair comparison/control group, blinding where
   scoring could leak expectation, record before interpreting.
6. **Judge** — prediction failed → hypothesis in trouble; survived → a little
   more trust, never proof.
7. **Repeat / replicate** — same result again (ideally by others) before upgrading.

Sources:
- Codex.zip, *The Scientific Method* — https://www.codex.zip/?n=scientific-method
  (observe→hypothesis→deduce→test→judge→repeat; risky prediction;
  falsifiability; recording before interpreting; blinding; fair comparison)
- LearnCoachAssist, *The Scientific Method and Experimental Design* —
  https://learncoachassist.com/materials/the-scientific-method-and-experimental-design
  (cycle; control group, random assignment, placebo, blinding, replication;
  confirming results support but cannot prove)
- Abstractopedia, *Hypothesis Testing (Null vs. Alternative)* —
  https://abstractopedia.org/primes/hypothesis_testing_null_vs_alternative/
  (pre-specified evidential threshold; apply rule without post-hoc adjustment)

The UNKNOWN agent's working proof executes this protocol end-to-end
(blinded treatment/control arms, threshold fixed before the test, replicated
on a second seed) on a labelled fixture — protocol proof only, not autonomy proof.

Bound: proofs are standalone method experiments (Investigator proof uses a
labelled calibration mutant, not original Jerusalem code). The council does
not by itself prove autonomous discovery — strong autonomy remains UNKNOWN
until Jerusalem's loop selects domain+invariant itself and finds a real
defect in original code. Standalone: Jerusalem clone untouched.