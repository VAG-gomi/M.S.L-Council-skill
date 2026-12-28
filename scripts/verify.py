#!/usr/bin/env python3
import subprocess,sys,pathlib
root=pathlib.Path(__file__).resolve().parent.parent
r=subprocess.run([sys.executable,str(root/"tests/check_repo.py")])
sys.exit(r.returncode)
