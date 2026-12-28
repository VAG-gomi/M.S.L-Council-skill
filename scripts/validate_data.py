#!/usr/bin/env python3
import json,pathlib,sys
root=pathlib.Path(__file__).resolve().parent.parent
ok=True
for p in sorted((root/"data").glob("*.json"))+sorted((root/"schemas").glob("*.json"))+[root/"skill.json"]:
 try: json.loads(p.read_text()); print("OK",p.relative_to(root))
 except Exception as e: ok=False; print("FAIL",p,e)
# funnel reconcile
f=json.loads((root/"data/funnel.json").read_text())
assert f["real"]+f["edge"]==f["confirmed"], "funnel real+edge != confirmed"
print("PASS data validation" if ok else "FAIL")
sys.exit(0 if ok else 1)
