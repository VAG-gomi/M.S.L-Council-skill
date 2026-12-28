# Quickstart — first Council call in 5 minutes
1. Install (INSTALL.md) or paste `AGENTS-snippet.md` into your agent's instructions.
2. Ask one real question, e.g. `@Active council should we ship this change today?`
3. Expect, in order: plain meaning → card → seat findings → refuter attempt →
   verdict (PASS/WARN/FAIL/UNKNOWN/UNJUDGED) → what is NOT established →
   one next step. If your agent skips the card or refuter, it is not running Council.
4. Bug hunt: `@active Runtime council hunt bugs in <scope>, cap 20 claims`.
   Expect funnel + REAL/EDGE/hypotheses split + control score, never a bare count.
5. Self-test your agent: `eval/README.md` (seeded exercise, scored rubric).
Lightweight vs full mode and when NOT to use Council: see SKILL.md.

Gold transcript to compare against: examples/gold-transcript.md. Runtime (optional) needs Node >=18.
