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
import re
import shutil

ROOT = pathlib.Path(__file__).resolve().parent.parent

REQUIRED = [
    "README.md",
    "SKILL.md",
    "docs/VERSIONS.md",
    "LICENSE",
    "NOTICE",
    "CHANGELOG.md",
    "CONTRIBUTING.md",
    "SECURITY.md",
    "docs/RELEASE_NOTES.md",
    "versions/upgraded/SKILL.md",
    "versions/previous/SKILL.md",
    "examples/basic-council-call.md",
    "examples/bug-hunt-funnel.md",
    "examples/runtime-council-session.md",
    "tests/check_repo.py",
    "VERSION", "skill.json", "docs/INSTALL.md", "docs/RELEASING.md",
    "docs/ci/check.yml","docs/README.md",".github/CODEOWNERS","docs/STRUCTURE.md","scripts/validate_skill.py","templates/owner-eye-packet.md","templates/proof-packet.md", ".gitignore",
    ".github/ISSUE_TEMPLATE/bug-claim.md",
    ".github/PULL_REQUEST_TEMPLATE.md",
    "docs/SETUP.md","docs/VERIFICATION.md","tutorial/README.md","lessons/README.md",
    "lessons/01-triggers.md","lessons/09-owner-eye.md","demos/README.md",
    "demos/demo-bug-hunt.md","data/README.md","data/funnel.json",
    "data/council-card.json","data/calibration-ledger.csv","templates/README.md",
    "assets/council-card.md","assets/proof-packet.md","schemas/README.md",
    "schemas/bug-claim.schema.json","scripts/README.md","scripts/install.sh",
    "scripts/verify.py","scripts/validate_data.py","scripts/demo_funnel.py",
    "docs/QUICKSTART.md","references/glossary.md","docs/AGENTS-snippet.md","docs/FAQ.md","skill.yaml","eval/results.md","references/evidence-gate.md","references/runtime-gates.md","references/glossary.md","assets/proof-packet.md","data/controls.json","schemas/council-card.schema.json","schemas/funnel.schema.json","scripts/uninstall.sh","SHA256SUMS",".github/workflows/check.yml",
    "eval/README.md","eval/task.md","eval/rubric.md","references/seats.md","references/runtime-gates.md","assets/council-card.md","agents/openai.yaml","scripts/install.ps1","scripts/check_links.py","eval/score.py","docs/ARCHITECTURE.md","docs/GOVERNANCE.md","SUPPORT.md","CODE_OF_CONDUCT.md","CITATION.cff","INVENTORY.md","runtime/README.md","runtime/package.json","runtime/src/council.mjs","runtime/src/runtime.mjs","runtime/src/index.mjs","runtime/src/cli.mjs","runtime/test/council.test.mjs","runtime/test/runtime.test.mjs","runtime/examples/runtime.mjs","runtime/DEMO_REPORT.md","references/falsified-tactics.md","examples/gold-transcript.md","examples/lightweight-call.md","runtime/test/council-upgrade.test.mjs",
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

    versions = read(root, "docs/VERSIONS.md")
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
                "docs/RELEASE_NOTES.md"):
        if len(read(root, rel).strip()) < 200:
            failures.append(f"{rel} is suspiciously short")

    import json as _json
    ver = read(root, "VERSION").strip()
    meta = _json.loads(read(root, "skill.json"))
    if meta.get("version") != ver:
        failures.append("skill.json version != VERSION")
    if f"[{ver}]" not in read(root, "CHANGELOG.md"):
        failures.append("CHANGELOG missing [VERSION] heading")
    if f"v{ver}" not in read(root, "docs/RELEASE_NOTES.md"):
        failures.append("RELEASE_NOTES missing vVERSION heading")
    if meta.get("license") != "Apache-2.0":
        failures.append("skill.json license != Apache-2.0")

    # Teeth: version consistency every surface, content minima, mirrors, funnel
    for rel in ("README.md","docs/INSTALL.md","SKILL.md"):
        if ver not in read(root,rel): failures.append(f"{rel} version != VERSION")
    if meta.get("triggers")!=["@Active council","@active Runtime council"]: failures.append("skill.json triggers wrong")
    if meta.get("entry")!="SKILL.md": failures.append("skill.json entry wrong")
    sy=read(root,"skill.yaml") or ""
    if "name: council_runtime" not in sy or "@Active council" not in sy: failures.append("skill.yaml descriptor wrong")
    for rel in ("references/seats.md","references/evidence-gate.md","references/runtime-gates.md","tutorial/README.md","demos/demo-bug-hunt.md","eval/results.md"):
        if len((read(root,rel) or "").strip())<250: failures.append(f"{rel} stub too short")
    for i in range(1,10):
        import glob as _g
        for f in _g.glob(str(root/f"lessons/0{i}-*.md")):
            txt=pathlib.Path(f).read_text()
            if len(txt.strip())<300 or "Practice:" not in txt: failures.append(f"{f} lesson stub")
    # lessons must not be identical templates
    import glob as _g
    practices=[(re.search(r"Practice:\*\* (.+)",pathlib.Path(f).read_text()).group(1) if re.search(r"Practice:\*\* (.+)",pathlib.Path(f).read_text()) else "") for f in sorted(_g.glob(str(root/"lessons/0*.md")))]
    if len(set(practices))<9: failures.append("lessons practice not lesson-specific")
    # canonical-only duplicates: templates/ is pointer, glossary only in references/
    for gone in ("templates/council-card.md","templates/bug-claim.md","GLOSSARY.md"):
        if (root/gone).is_file(): failures.append(f"duplicate body returned: {gone} (canonical in assets/ or references/)")
    try:
        f=_json.loads(read(root,"data/funnel.json"))
        if f["real"]+f["edge"]!=f["confirmed"] or f["confirmed"]>f["deduped"] or f["deduped"]>f["claimed"]: failures.append("funnel arithmetic")
    except Exception as e: failures.append(f"funnel unreadable {e}")
    for needle in ("Three-ways","Connection before building","Card stress gate","Ledger culprit","Protocol-around-fault","Owner-burden preflight","Safety annex","Prompt injection","Runtime routing"):
        if needle not in skill: failures.append(f"SKILL.md annex missing {needle}")
    return failures


def main():
    # Seeded known-bad control: an empty directory must FAIL.
    with tempfile.TemporaryDirectory() as tmp:
        bad = check(pathlib.Path(tmp))
    if not bad:
        print("UNKNOWN: known-bad control passed; verdict discarded")
        return 2
    print(f"control known-bad: FAIL as required ({len(bad)} failures)")
    # Mutation controls: gutted skill / corrupt funnel / version drift must FAIL
    mutations=0; caught=0
    for mutate in ("gut","funnel","version","lesson"):
        mutations+=1
        with tempfile.TemporaryDirectory() as td:
            dst=pathlib.Path(td)/"repo"; shutil.copytree(ROOT,dst,ignore=shutil.ignore_patterns(".git"))
            if mutate=="gut": (dst/"SKILL.md").write_text("@Active council @active Runtime council REAL EDGE THEORETICAL Finder \u2260 judge Seeded controls")
            if mutate=="funnel":
                import json as _j; f=_j.loads((dst/"data/funnel.json").read_text()); f["confirmed"]=999; (dst/"data/funnel.json").write_text(_j.dumps(f))
            if mutate=="version": (dst/"VERSION").write_text("9.9.9\n")
            if mutate=="lesson":
                for f in dst.glob("lessons/0*.md"): f.write_text("# stub\n")
            if check(dst): caught+=1
    print(f"mutation controls: {caught}/{mutations} caught")
    if caught<mutations:
        print("UNKNOWN: mutation control passed; verdict discarded"); return 2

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
