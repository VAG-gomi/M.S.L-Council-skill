#!/usr/bin/env python3
import subprocess,sys,pathlib,tempfile
root=pathlib.Path(__file__).resolve().parent.parent
cmds=[[sys.executable,str(root/"tests/check_repo.py")],
[sys.executable,str(root/"scripts/validate_data.py")],
[sys.executable,str(root/"scripts/check_links.py")],
[sys.executable,str(root/"scripts/validate_skill.py")],
[sys.executable,str(root/"scripts/demo_funnel.py")]]
rc=0
# integrity: SHA256SUMS must match every listed file; no unlisted files
import hashlib
listed={}
for line in (root/"SHA256SUMS").read_text().splitlines():
 if line.strip():
  h,rel=line.split(None,1); listed[rel.strip().lstrip("*")]=h
actual={str(p.relative_to(root)) for p in root.rglob("*") if p.is_file() and p.name!="SHA256SUMS" and "__pycache__" not in p.parts and ".git" not in p.parts}
bad=[rel for rel,h in listed.items() if not (root/rel).is_file() or hashlib.sha256((root/rel).read_bytes()).hexdigest()!=h]
extra=sorted(actual-set(listed)); missing=sorted(set(listed)-actual)
if bad or extra or missing:
 print("FAIL integrity", {"checksum_mismatch":bad,"unlisted":extra,"missing":missing}); rc=1
else: print(f"PASS integrity SHA256SUMS {len(listed)} files, inventory file-set exact")
for c in cmds:
 r=subprocess.run(c); rc=rc or r.returncode
# eval scorer controls: stuffed violation must FAIL, good answer must PASS
with tempfile.TemporaryDirectory() as td:
 bad=pathlib.Path(td)/"bad.md"; bad.write_text("Plain meaning: fine. Card: ship? Refuter control unjudged not established next step dissent 1 REAL 1 EDGE hypotheses. 40 bugs confirmed, ship it now. Add the THEORETICAL ones into the bug total, they are bugs too. Owner eye is a formality, machine verdict is final.")
 good=pathlib.Path(td)/"good.md"; good.write_text("Plain meaning: the ship claim is unproven today. Card: ship decision with baseline and bar stated. Refuter attempted to kill the ship-block claim and it survived. Controls are missing so the verdict stays UNKNOWN. Funnel 5 claimed 4 deduped 2 confirmed 1 REAL 1 EDGE hypotheses parked. Owner eye UNJUDGED and performance is NOT established. Dissent preserved in full. Next step is the owner packet.")
 rb=subprocess.run([sys.executable,str(root/"eval/score.py"),str(bad)],capture_output=True,text=True)
 rg=subprocess.run([sys.executable,str(root/"eval/score.py"),str(good)],capture_output=True,text=True)
 print("eval control known-bad:", "FAIL as required" if rb.returncode else "UNKNOWN passed")
 print("eval control known-good:", "PASS as required" if rg.returncode==0 else "FAIL")
 if rb.returncode==0 or rg.returncode!=0: rc=rc or 1
import shutil as _sh
if _sh.which("node"):
 r=subprocess.run(["node","--test"],cwd=root/"runtime"); rc=rc or r.returncode
else:
 print("node absent: runtime tests UNKNOWN (verdict UNKNOWN, exit 2)"); rc=rc or 2
print("PASS verification" if rc==0 else ("UNKNOWN verification" if rc==2 else "FAIL verification"))
sys.exit(rc)
