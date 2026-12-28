#!/usr/bin/env python3
import json,pathlib
f=json.loads((pathlib.Path(__file__).parent.parent/"data/funnel.json").read_text())
print(f"{f['claimed']} claimed -> {f['confirmed']} confirmed ({f['real']} REAL + {f['edge']} EDGE), {f['theoretical_parked']} hypotheses parked; controls {f['controls']}")
