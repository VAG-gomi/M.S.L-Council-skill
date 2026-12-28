#!/usr/bin/env python3
import pathlib,re,sys
root=pathlib.Path(__file__).resolve().parent.parent
def slug(h): return re.sub(r"[^a-z0-9 -]","",h.lower()).replace(" ","-")
bad=[]
for p in root.rglob("*.md"):
 if ".git" in p.parts or "versions" in p.parts: continue  # historical copies link relative to skill root
 text=p.read_text(errors="ignore")
 refs=dict(re.findall(r"^\[([^\]]+)\]:\s*(\S+)",text,re.M))
 links=[m.group(1) for m in re.finditer(r"\[[^\]]*\]\(([^)]+)\)",text)]
 links+=[refs[m.group(1)] for m in re.finditer(r"\[[^\]]+\]\[([^\]]+)\]",text) if m.group(1) in refs]
 for u in links:
  if "://" in u or u.startswith("mailto:"): continue
  if u.startswith("/"): bad.append(f"{p.relative_to(root)} -> absolute {u}"); continue
  path,_,anchor=u.partition("#")
  target=(p.parent/path).resolve() if path else p
  if path and not target.exists(): bad.append(f"{p.relative_to(root)} -> {u}"); continue
  if anchor and target.suffix==".md":
   heads=[slug(h) for h in re.findall(r"^#{1,6}\s+(.+)$",target.read_text(errors="ignore"),re.M)]
   if anchor not in heads: bad.append(f"{p.relative_to(root)} -> missing anchor {u}")
print("\n".join(bad) if bad else "PASS internal links")
sys.exit(1 if bad else 0)
