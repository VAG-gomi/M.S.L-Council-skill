#!/usr/bin/env python3
"""Validate data against schemas (required/type/enum/additionalProperties subset)."""
import json,pathlib,sys
root=pathlib.Path(__file__).resolve().parent.parent
def check(inst,schema,path="$"):
 errs=[]
 t=schema.get("type")
 if t=="object" and not isinstance(inst,dict): return [f"{path}: not object"]
 if t=="array" and not isinstance(inst,list): return [f"{path}: not array"]
 if t=="string" and not isinstance(inst,str): return [f"{path}: not string"]
 if t=="integer" and not isinstance(inst,int): return [f"{path}: not integer"]
 if "enum" in schema and inst not in schema["enum"]: errs.append(f"{path}: {inst!r} not in {schema['enum']}")
 if isinstance(inst,dict):
  for k in schema.get("required",[]):
   if k not in inst: errs.append(f"{path}: missing {k}")
  props=schema.get("properties",{})
  if schema.get("additionalProperties") is False:
   for k in inst:
    if k not in props: errs.append(f"{path}: additional {k}")
  for k,v in inst.items():
   if k in props: errs+=check(v,props[k],f"{path}.{k}")
 if isinstance(inst,list) and "items" in schema:
  for i,v in enumerate(inst): errs+=check(v,schema["items"],f"{path}[{i}]")
 return errs
pairs=[("data/bug-claims.json","schemas/bug-claim.schema.json",True),("data/council-card.json","schemas/council-card.schema.json",False),("data/funnel.json","schemas/funnel.schema.json",False)]
ok=True
for d,s,islist in pairs:
 inst=json.loads((root/d).read_text()); sch=json.loads((root/s).read_text())
 items=inst if islist else [inst]
 for it in items:
  e=check(it,sch)
  if e: ok=False; print("FAIL",d,e)
  else: print("OK",d,"against",s)
# seeded known-bad must fail
bad=check({"id":1,"class":"MAYBE"},json.loads((root/"schemas/bug-claim.schema.json").read_text()))
print("control known-bad schema: FAIL as required" if bad else "UNKNOWN control passed")
f=json.loads((root/"data/funnel.json").read_text())
assert f["real"]+f["edge"]==f["confirmed"]
print("PASS data validation" if ok and bad else "FAIL")
sys.exit(0 if ok and bad else 1)
