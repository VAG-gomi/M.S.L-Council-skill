#!/usr/bin/env python3
"""Agent Skills spec validator: frontmatter, name/description rules, <500 lines,
one-level references exist, agents/openai.yaml sidecar. Seeded known-bad must FAIL."""
import pathlib,re,sys,tempfile
ROOT=pathlib.Path(__file__).resolve().parent.parent
def check(root):
    f=[]; p=root/"SKILL.md"
    if not p.is_file(): return ["missing SKILL.md"]
    t=p.read_text(); lines=t.splitlines()
    if not lines or lines[0]!="---": f.append("frontmatter must start line 1")
    m=re.match(r"---\n(.*?)\n---\n",t,re.S)
    if not m: return f+["no YAML frontmatter"]
    fm=m.group(1)
    name=re.search(r"^name:\s*(.+)$",fm,re.M); desc=re.search(r"^description:\s*(.+)$",fm,re.M)
    if not name: f.append("name missing")
    elif not re.fullmatch(r"[a-z0-9]+(-[a-z0-9]+)*",name.group(1).strip()) or len(name.group(1).strip())>64: f.append("name not kebab-case <=64")
    if not desc: f.append("description missing")
    elif len(desc.group(1))>1024: f.append("description >1024")
    elif "Use when" not in desc.group(1) and "Triggers" not in desc.group(1): f.append("description lacks when-to-use")
    if len(lines)>=500: f.append("SKILL.md >=500 lines (progressive disclosure)")
    for ref in re.findall(r"\]\((references/[^)]+|assets/[^)]+|scripts/[^)]+)\)",t):
        if ref.count("/")>1: f.append(f"reference deeper than one level: {ref}")
        if not (root/ref).is_file(): f.append(f"referenced file missing: {ref}")
    for d in ("scripts","references","assets"):
        if not (root/d).is_dir(): f.append(f"missing {d}/")
    if not (root/"agents/openai.yaml").is_file(): f.append("missing agents/openai.yaml sidecar")
    return f
def main():
    with tempfile.TemporaryDirectory() as td:
        bad=check(pathlib.Path(td))
    print(f"control known-bad: {'FAIL as required' if bad else 'UNKNOWN passed'} ({len(bad)})")
    if not bad: return 2
    f=check(ROOT)
    print("FAIL: "+", ".join(f) if f else "PASS Agent Skills spec structure")
    return 1 if f else 0
if __name__=="__main__": sys.exit(main())
