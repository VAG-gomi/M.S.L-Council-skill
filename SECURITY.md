# Security Policy

## Scope
This repository is a skill document set: Markdown guidance plus a local
repository check script (`tests/check_repo.py`). It contains no credentials,
tokens, or private data, and the check script makes no network calls.

## Reporting a problem
- Do not open a public issue containing secrets, credentials, or private
  data. Redact them first.
- For a suspected security problem in the check script or documents, open a
  GitHub issue describing the class of problem, the affected file, and a
  minimal reproduction without sensitive values.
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
