#!/usr/bin/env python3
"""Repository checks for M.S.L Council Skill.

Council gate applied to the repository itself: every check is a claim with
evidence; a seeded known-bad control (empty directory) must FAIL and the
real repository (known-good) must PASS, or the verdict is UNKNOWN.
No network calls. Exit 0 = PASS, 1 = FAIL, 2 = UNKNOWN (controls failed).
"""
import hashlib
import pathlib
import sys
import tempfile

ROOT = pathlib.Path(__file__).resolve().parent.parent

REQUIRED = [
    "README.md",
    "SKILL.md",
    "VERSIONS.md",
    "LICENSE",
    "NOTICE",
    "CHANGELOG.md",
    "CONTRIBUTING.md",
    "SECURITY.md",
    "RELEASE_NOTES.md",
    "versions/upgraded/SKILL.md",
    "versions/previous/SKILL.md",
    "examples/basic-council-call.md",
    "examples/bug-hunt-funnel.md",
    "examples/runtime-council-session.md",
    "tests/check_repo.py",
    "VERSION", "skill.json", "INSTALL.md", "RELEASING.md",
    "docs/ci/check.yml", ".gitignore",
    ".github/ISSUE_TEMPLATE/bug-claim.md",
    ".github/PULL_REQUEST_TEMPLATE.md",
    "SETUP.md","VERIFICATION.md","tutorial/README.md","lessons/README.md",
    "lessons/01-triggers.md","lessons/09-owner-eye.md","demos/README.md",
    "demos/demo-bug-hunt.md","data/README.md","data/funnel.json",
    "data/council-card.json","data/calibration-ledger.csv","templates/README.md",
    "templates/council-card.md","templates/proof-packet.md","schemas/README.md",
    "schemas/bug-claim.schema.json","scripts/README.md","scripts/install.sh",
    "scripts/verify.py","scripts/validate_data.py","scripts/demo_funnel.py",
    "QUICKSTART.md","GLOSSARY.md","AGENTS-snippet.md","FAQ.md",
    "eval/README.md","eval/task.md","eval/rubric.md","references/seats.md","references/runtime-gates.md","assets/council-card.md","agents/openai.yaml","scripts/install.ps1","scripts/check_links.py","eval/score.py","ARCHITECTURE.md","GOVERNANCE.md","SUPPORT.md","CODE_OF_CONDUCT.md","CITATION.cff",
]


def read(root, rel):
    path = root / rel
    return path.read_text(encoding="utf-8") if path.is_file() else None


def check(root):
    """Return list of failure strings; empty list means PASS."""
    failures = []

    for rel in REQUIRED:
        if not (root / rel).is_file():
            failures.append(f"missing required file: {rel}")
    if failures:
        return failures

    licence = read(root, "LICENSE")
    for needle in ("Apache License", "Version 2.0, January 2004",
                   "Copyright 2026 Shariya Kabir",
                   "END OF TERMS AND CONDITIONS"):
        if needle not in licence:
            failures.append(f"LICENSE missing: {needle!r}")
    if "[yyyy]" in licence or "[name of copyright owner]" in licence:
        failures.append("LICENSE still contains appendix placeholders")

    notice = read(root, "NOTICE")
    if "Copyright 2026 Shariya Kabir" not in notice:
        failures.append("NOTICE missing copyright line")

    readme = read(root, "README.md")
    if "Apache License 2.0" not in readme:
        failures.append("README does not state Apache License 2.0")
    if "UNKNOWN — no licence" in readme or "Do not assume MIT" in readme:
        failures.append("README still claims licence UNKNOWN")

    versions = read(root, "VERSIONS.md")
    if "Apache License 2.0" not in versions:
        failures.append("VERSIONS does not state Apache License 2.0")
    if "UNKNOWN. No licence chosen" in versions:
        failures.append("VERSIONS still claims licence UNKNOWN")

    skill = read(root, "SKILL.md")
    for needle in ("@Active council", "@active Runtime council",
                   "REAL", "EDGE", "THEORETICAL",
                   "Finder ≠ judge", "Seeded controls"):
        if needle not in skill:
            failures.append(f"SKILL.md missing: {needle!r}")

    upgraded = read(root, "versions/upgraded/SKILL.md")
    if hashlib.sha256(skill.encode()).hexdigest() != \
            hashlib.sha256(upgraded.encode()).hexdigest():
        failures.append("SKILL.md and versions/upgraded/SKILL.md differ")

    previous = read(root, "versions/previous/SKILL.md").lower()
    if "reconstruction" not in previous:
        failures.append("previous version not labelled reconstruction")

    for rel in ("examples/basic-council-call.md",
                "examples/bug-hunt-funnel.md",
                "examples/runtime-council-session.md",
                "CHANGELOG.md", "CONTRIBUTING.md", "SECURITY.md",
                "RELEASE_NOTES.md"):
        if len(read(root, rel).strip()) < 200:
            failures.append(f"{rel} is suspiciously short")

    import json as _json
    ver = read(root, "VERSION").strip()
    meta = _json.loads(read(root, "skill.json"))
    if meta.get("version") != ver:
        failures.append("skill.json version != VERSION")
    if f"[{ver}]" not in read(root, "CHANGELOG.md"):
        failures.append("CHANGELOG missing [VERSION] heading")
    if f"v{ver}" not in read(root, "RELEASE_NOTES.md"):
        failures.append("RELEASE_NOTES missing vVERSION heading")
    if meta.get("license") != "Apache-2.0":
        failures.append("skill.json license != Apache-2.0")
    return failures


def main():
    # Seeded known-bad control: an empty directory must FAIL.
    with tempfile.TemporaryDirectory() as tmp:
        bad = check(pathlib.Path(tmp))
    if not bad:
        print("UNKNOWN: known-bad control passed; verdict discarded")
        return 2
    print(f"control known-bad: FAIL as required ({len(bad)} failures)")

    failures = check(ROOT)
    if failures:
        print(f"FAIL: {len(failures)} check(s) failed")
        for failure in failures:
            print(f"  - {failure}")
        return 1
    print(f"PASS: all repository checks passed ({len(REQUIRED)} files)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
