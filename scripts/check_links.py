#!/usr/bin/env python3
import pathlib,re,sys
root=pathlib.Path(__file__).resolve().parent.parent
bad=[]
for p in root.rglob("*.md"):
 if "versions" in p.parts: continue
 for m in re.finditer(r"\[[^\]]*\]\(([^)]+)\)",p.read_text(errors="ignore")):
  u=m.group(1).split("#")[0]
  if not u or "://" in u or u.startswith("mailto:"): continue
  if not (p.parent/u).resolve().exists(): bad.append(f"{p.relative_to(root)} -> {u}")
print("\n".join(bad) if bad else "PASS internal links")
sys.exit(1 if bad else 0)
