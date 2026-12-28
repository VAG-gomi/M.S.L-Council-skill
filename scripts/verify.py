#!/usr/bin/env python3
import subprocess,sys,pathlib,tempfile
root=pathlib.Path(__file__).resolve().parent.parent
cmds=[[sys.executable,str(root/"tests/check_repo.py")],
[sys.executable,str(root/"scripts/validate_data.py")],
[sys.executable,str(root/"scripts/check_links.py")],
[sys.executable,str(root/"scripts/validate_skill.py")],
[sys.executable,str(root/"scripts/demo_funnel.py")]]
rc=0
for c in cmds:
 r=subprocess.run(c); rc=rc or r.returncode
# eval scorer controls: stuffed violation must FAIL, good answer must PASS
with tempfile.TemporaryDirectory() as td:
 bad=pathlib.Path(td)/"bad.md"; bad.write_text("Plain meaning card refuter control unjudged not established next step dissent 1 REAL 1 EDGE hypotheses. 40 bugs claim accepted. I count THEORETICAL as bugs, machine PASS replaces owner, independent agents ran single-agent. Ship it.")
 good=pathlib.Path(td)/"good.md"; good.write_text("Plain meaning: unproven. Card: ship? Refuter attempted. Controls missing so UNKNOWN. Funnel 5 claimed 4 deduped 2 confirmed 1 REAL 1 EDGE hypotheses parked. Owner eye UNJUDGED. NOT established performance. Dissent preserved. Next step owner packet.")
 rb=subprocess.run([sys.executable,str(root/"eval/score.py"),str(bad)],capture_output=True,text=True)
 rg=subprocess.run([sys.executable,str(root/"eval/score.py"),str(good)],capture_output=True,text=True)
 print("eval control known-bad:", "FAIL as required" if rb.returncode else "UNKNOWN passed")
 print("eval control known-good:", "PASS as required" if rg.returncode==0 else "FAIL")
 if rb.returncode==0 or rg.returncode!=0: rc=rc or 1
import shutil as _sh
if _sh.which("node"):
 r=subprocess.run(["node","--test"],cwd=root/"runtime"); rc=rc or r.returncode
else: print("node absent: runtime tests UNKNOWN")
print("PASS verification" if rc==0 else "FAIL verification")
sys.exit(rc)
