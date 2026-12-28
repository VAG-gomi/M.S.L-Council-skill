#!/usr/bin/env python3
"""Internal link checker: skips code fences, handles titles, HTML href,
reference definitions, GitHub duplicate-heading anchors."""
import pathlib,re,sys
root=pathlib.Path(__file__).resolve().parent.parent
def slug(h,seen):
 s=re.sub(r"[^a-z0-9 -]","",h.strip().lower()).replace(" ","-")
 n=seen.get(s,0); seen[s]=n+1
 return s if n==0 else f"{s}-{n}"
fails=[]
for p in sorted(root.rglob("*.md")):
 if ".github" in p.parts: continue
 text=re.sub(r"```.*?```","",p.read_text(),flags=re.S)
 text=re.sub(r"`[^`]*`","",text)
 targets=re.findall(r"\]\(([^)\s]+)(?:\s+\"[^\"]*\")?\)",text)
 targets+=re.findall(r'href="([^"]+)"',text)
 targets+=re.findall(r"^\[[^\]]+\]:\s*(\S+)",text,re.M)
 for tgt in targets:
  if tgt.startswith(("http://","https://","mailto:","#")):
   if tgt.startswith("#") and len(tgt)>1:
    seen={}; anchors={slug(h,seen) for h in re.findall(r"^#{1,6}\s+(.*)$",p.read_text(),re.M)}
    if tgt[1:] not in anchors: fails.append(f"{p.relative_to(root)}: bad anchor {tgt}")
   continue
  path=tgt.split("#")[0]
  if path and not (p.parent/path).resolve().exists() and not (root/path).exists():
   fails.append(f"{p.relative_to(root)}: broken link {tgt}")
print("\n".join(fails) if fails else "PASS internal links")
sys.exit(1 if fails else 0)
