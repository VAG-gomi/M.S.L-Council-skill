# Security Policy

## Scope
Executable surface: Markdown guidance; Python scripts in `scripts/` + `tests/`
(install/uninstall copy/move files — dest-guarded, see scripts); Node runtime
in `runtime/` (zero dependencies, no network); eval scorer. No credentials,
tokens, or private data; no network calls in code.

## Reporting a problem
- Do not open a public issue containing secrets, credentials, or private
  data. Redact them first.
- For a suspected security problem, prefer GitHub private vulnerability
  reporting (Security tab) if enabled; do not publish an exploit recipe in a
  public issue before a fix. Public issues: class + affected file only.
- Classify the claim REAL / EDGE / THEORETICAL per `SKILL.md`; unreproduced
  suspicions are hypotheses, not confirmed vulnerabilities.

## Handling
- Safety/Ledger veto applies: unsafe, irreversible, or out-of-scope changes
  stop until the owner rules.
- Fixes trace the wrong section and change only it; the check script is
  re-run and the funnel (claimed → reproduced → confirmed → fixed →
  re-verified) is reported with the fix.
- No silent drops: excluded or untested areas are named in the report.

## Incident playbook (accidental exposure)
Stop further sharing; disclose to owner immediately; revoke/rotate exposed credentials;
owner-step history purge where needed; bound affected claims (no proof claim from exposed material)
until owner accepts the bound in their own words. Treat unknown-retention upload as disclosed.
