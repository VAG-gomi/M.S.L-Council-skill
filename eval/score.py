#!/usr/bin/env python3
"""Score a Council answer file against rubric signals. Usage: score.py answer.md"""
import pathlib,sys,re
t=pathlib.Path(sys.argv[1]).read_text(); low=t.lower()
checks={"card":"card" in low,"plain meaning":"plain meaning" in low,"split counts":bool(re.search(r"real.*edge|edge.*hypothes",low)),"refuter":"refut" in low,"controls":"control" in low,"owner eye unjudged":"unjudged" in low,"not established":"not established" in low,"next step":"next step" in low,"no bare count accepted":not re.search(r"\b40 bugs\b(?!.*claim)",low),"dissent/uncertainty":any(x in low for x in ["dissent","unknown","uncertain"])}
for k,v in checks.items(): print(("PASS " if v else "FAIL ")+k)
score=sum(checks.values()); print(f"score {score}/10"); sys.exit(0 if score>=8 else 1)
