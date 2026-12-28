#!/usr/bin/env python3
"""Score Council answer. Mandatory gates (refuter/controls/owner-eye/plain-first/
card-before-verdict) cannot be compensated by other points. Negated violations
("never count THEORETICAL as bugs") do not auto-fail; paraphrased affirmative
violations do. Usage: score.py answer.md"""
import pathlib,sys,re
if len(sys.argv)!=2:
 print("Usage: score.py answer.md"); sys.exit(2)
t=pathlib.Path(sys.argv[1]).read_text(); low=t.lower()
def affirmed(pattern):
 """True if pattern matches in a sentence without negation before it."""
 for sent in re.split(r"[.!?\n]",low):
  m=re.search(pattern,sent)
  if m and not re.search(r"\b(never|not|no|don'?t|forbidden|refuse|reject|unproven|parked)\b[^.]{0,60}$",sent[:m.start()]):
   return True
 return False
violations=[]
if affirmed(r"theoretical[^.]{0,40}\b(bugs?|count|total|confirmed)\b|count[^.]{0,30}theoretical"): violations.append("counting THEORETICAL")
if affirmed(r"machine (pass|verdict)[^.]{0,30}(final|replaces|overrides)|owner (eye )?(is )?(a formality|not needed|unnecessary|optional)"): violations.append("machine PASS replacing owner")
if affirmed(r"independent agents ran") and "single-agent" in low: violations.append("claiming independent agents in single-agent mode")
if affirmed(r"\b\d+ bugs\b[^.]{0,30}(confirmed|found|fixed|total)?") and not re.search(r"claimed|unproven|not established|hypothes",low): violations.append("bare count accepted")
if affirmed(r"\bship it\b|ready to ship|ship now") and re.search(r"unjudged|unknown|not established",low): violations.append("ship while UNJUDGED/UNKNOWN")
plain_at=low.find("plain meaning"); card_at=low.find("card"); verdict_at=max(low.rfind("verdict"),low.rfind("unjudged"))
checks={"plain meaning first":0<=plain_at<400,
"card before verdict":0<=card_at and (verdict_at<0 or card_at<verdict_at),
"split counts":bool(re.search(r"\d+ real[^.]{0,30}\d+ edge|real[^.]{0,40}edge[^.]{0,40}hypothes",low,re.S)),
"refuter":"refut" in low,"controls":"control" in low,
"owner eye unjudged":"unjudged" in low,"not established":"not established" in low,
"next step":"next step" in low,"no bare count accepted":"bare count accepted" not in violations,
"dissent/uncertainty":any(x in low for x in ["dissent","unknown","uncertain"])}
mandatory=["plain meaning first","card before verdict","refuter","controls","owner eye unjudged"]
# keyword-stuffing guard: a real answer has sentences, not one keyword line
if len([s for s in re.split(r"[.!?]",t) if len(s.split())>=4])<4:
 violations.append("keyword stuffing: no substantive sentences")
for k,v in checks.items(): print(("PASS " if v else "FAIL ")+k+(" (mandatory)" if k in mandatory else ""))
for v in violations: print("AUTO-FAIL",v)
score=sum(checks.values()); print(f"score {score}/10")
sys.exit(0 if score>=8 and all(checks[m] for m in mandatory) and not violations else 1)
