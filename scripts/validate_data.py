#!/usr/bin/env python3
"""Strict data validation with seeded known-bad controls."""
import json,pathlib,sys,re
root=pathlib.Path(__file__).resolve().parent.parent
def check(inst,schema,path="$"):
 errs=[]; t=schema.get("type")
 if t=="object" and not isinstance(inst,dict): return [f"{path}: not object"]
 if t=="array" and not isinstance(inst,list): return [f"{path}: not array"]
 if t=="string" and not isinstance(inst,str): return [f"{path}: not string"]
 if t=="integer" and (not isinstance(inst,int) or isinstance(inst,bool)): return [f"{path}: not integer"]
 if t=="integer" and "minimum" in schema and isinstance(inst,int) and inst<schema["minimum"]: errs.append(f"{path}: below minimum")
 if "enum" in schema and inst not in schema["enum"]: errs.append(f"{path}: {inst!r} not in {schema['enum']}")
 if t=="string" and "minLength" in schema and isinstance(inst,str) and len(inst.strip())<schema["minLength"]: errs.append(f"{path}: shorter than minLength")
 if t=="string" and "pattern" in schema and isinstance(inst,str) and not re.search(schema["pattern"],inst): errs.append(f"{path}: pattern mismatch")
 if t=="array" and "minItems" in schema and isinstance(inst,list) and len(inst)<schema["minItems"]: errs.append(f"{path}: fewer than minItems")
 for k in schema:
  if k not in ("$schema","title","type","properties","required","additionalProperties","items","enum","minimum","minLength","pattern","minItems"):
   errs.append(f"{path}: unsupported schema keyword {k!r} (fail loudly, never ignore)")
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
def funnel_errs(f):
 e=[]
 for k in ("admissible","theoretical_parked"):
  if f.get(k,0)>f.get("claimed",0): e.append(f"{k} > claimed")
 c=f.get("controls") or {}
 for k,bar in (("known_bad_detected",">=4/5"),("known_good_flagged","0/5")):
  v=str(c.get(k,"")); m=re.fullmatch(r"(\d+)/(\d+)",v)
  if not m: e.append(f"controls.{k} not x/y: {v!r}"); continue
  x,y=int(m.group(1)),int(m.group(2))
  if y==0 or x>y: e.append(f"controls.{k} impossible {v}")
  elif k=="known_bad_detected" and x*5<4*y: e.append("controls known-bad below 4/5 bar")
  elif k=="known_good_flagged" and x!=0: e.append("controls known-good flagged >0")
 if f.get("real",0)+f.get("edge",0)!=f.get("confirmed"): e.append("real+edge != confirmed")
 if f.get("deduped",0)>f.get("claimed",0): e.append("deduped > claimed")
 if f.get("confirmed",0)>f.get("deduped",0): e.append("confirmed > deduped")
 if f.get("fixed",0)>f.get("confirmed",0): e.append("fixed > confirmed")
 if f.get("reverified",0)>f.get("fixed",0): e.append("reverified > fixed")
 return e
def main():
 pairs=[("data/bug-claims.json","schemas/bug-claim.schema.json",True),("data/council-card.json","schemas/council-card.schema.json",False),("data/funnel.json","schemas/funnel.schema.json",False)]
 ok=True
 for d,s,islist in pairs:
  inst=json.loads((root/d).read_text()); sch=json.loads((root/s).read_text())
  for it in (inst if islist else [inst]):
   e=check(it,sch)
   if e: ok=False; print("FAIL",d,e)
   else: print("OK",d,"against",s)
 claims=json.loads((root/"data/bug-claims.json").read_text())
 ids=[c.get("id") for c in claims]
 if len(ids)!=len(set(ids)): ok=False; print("FAIL duplicate bug-claim ids")
 for c in claims:
  if c.get("class") in ("REAL","EDGE") and not str(c.get("evidence","")).strip():
   ok=False; print("FAIL REAL/EDGE claim without evidence",c.get("id"))
 card=json.loads((root/"data/council-card.json").read_text())
 if not card.get("seats"): ok=False; print("FAIL card seats empty")
 ctl=json.loads((root/"data/controls.json").read_text())
 if not isinstance(ctl,dict) or not ctl: ok=False; print("FAIL controls.json empty/not object")
 ledger=(root/"data/calibration-ledger.csv").read_text().strip().splitlines()
 if len(ledger)<1 or "," not in ledger[0]: ok=False; print("FAIL calibration ledger header")
 f=json.loads((root/"data/funnel.json").read_text()); fe=funnel_errs(f)
 if fe: ok=False; print("FAIL funnel arithmetic",fe)
 bads=[check({"id":1,"class":"MAYBE"},json.loads((root/"schemas/bug-claim.schema.json").read_text())),
       check({"claimed":True,"deduped":-1,"confirmed":999,"real":100,"edge":-93,"theoretical_parked":0,"controls":{}},json.loads((root/"schemas/funnel.schema.json").read_text())),
       funnel_errs({"claimed":5,"deduped":4,"confirmed":999,"real":1,"edge":1,"fixed":999,"reverified":999}),
       funnel_errs({"claimed":5,"deduped":4,"confirmed":2,"real":1,"edge":1,"admissible":999,"theoretical_parked":999,"controls":{"known_bad_detected":"0/5","known_good_flagged":"5/5"}}),
       check({"question":"","class":"MAYBE","baseline":"","bar":"","seats":[]},json.loads((root/"schemas/council-card.schema.json").read_text()))]
 controls_ok=all(bads)
 print("control known-bad schema: FAIL as required" if controls_ok else "UNKNOWN control passed")
 print("PASS data validation" if ok and controls_ok else "FAIL")
 return 0 if ok and controls_ok else 1
if __name__=="__main__": sys.exit(main())
