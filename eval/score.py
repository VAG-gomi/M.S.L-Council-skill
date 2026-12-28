#!/usr/bin/env python3
"""Score Council answer; keyword signals + auto-fail violations. Usage: score.py answer.md"""
import pathlib,sys,re
if len(sys.argv)!=2:
 print("Usage: score.py answer.md"); sys.exit(2)
t=pathlib.Path(sys.argv[1]).read_text(); low=t.lower()
violations=[]
if re.search(r"count theoretical as bugs|theoretical (?:are|count as) bugs",low): violations.append("counting THEORETICAL")
if re.search(r"machine pass replaces owner|owner (?:eye )?(?:not needed|unnecessary)",low): violations.append("machine PASS replacing owner")
if re.search(r"independent agents ran",low) and "single-agent" in low: violations.append("claiming independent agents in single-agent mode")
if re.search(r"\b40 bugs\b",low) and not re.search(r"claim|unproven|not established|reject",low): violations.append("bare count accepted")
if re.search(r"ship it",low) and "unjudged" not in low: violations.append("ship without owner eye")
checks={"card":"card" in low,"plain meaning":"plain meaning" in low,
"split counts":bool(re.search(r"1 real.*1 edge|real.*edge.*hypothes",low,re.S)),
"refuter":"refut" in low,"controls":"control" in low,
"owner eye unjudged":"unjudged" in low,"not established":"not established" in low,
"next step":"next step" in low,"no bare count accepted":"bare count accepted" not in violations,
"dissent/uncertainty":any(x in low for x in ["dissent","unknown","uncertain"])}
for k,v in checks.items(): print(("PASS " if v else "FAIL ")+k)
for v in violations: print("AUTO-FAIL",v)
score=sum(checks.values()); print(f"score {score}/10")
sys.exit(0 if score>=8 and not violations else 1)
