#!/usr/bin/env node
// Usage: node src/cli.mjs "question" [--all] [--json] [--out report.md] [--force]
import { writeFileSync, existsSync } from "node:fs";
import { runCouncil, renderReport } from "./council.mjs";
const USAGE='Usage: node src/cli.mjs "question" [--all] [--json] [--out report.md] [--force]';
const args=process.argv.slice(2);
let json=false,all=false,force=false,out=null;const words=[];let literal=false;
for(let i=0;i<args.length;i++){
 const a=args[i];
 if(literal){words.push(a);continue}
 if(a==="--"){literal=true;continue}
 if(a==="--help"||a==="-h"){console.log(USAGE);process.exit(0)}
 if(a==="--json"){json=true;continue}
 if(a==="--all"){all=true;continue}
 if(a==="--force"){force=true;continue}
 if(a==="--out"){
   if(out!==null||i+1>=args.length||args[i+1].startsWith("--")){console.error(USAGE);process.exit(2)}
   out=args[++i];continue}
 if(a.startsWith("--out=")){out=a.slice(6);if(!out){console.error(USAGE);process.exit(2)}continue}
 if(a.startsWith("-")){console.error(`unknown flag: ${a}\n${USAGE}`);process.exit(2)}
 words.push(a);
}
const question=words.join(" ").trim();
if(!question){console.error(USAGE);process.exit(2)}
let result;
try{result=runCouncil(question,{all})}catch(e){console.error(String(e?.message??e));process.exit(2)}
const report=renderReport(result);
if(out){
 if(existsSync(out)&&!force){console.error(`refusing to overwrite ${out} (use --force)`);process.exit(2)}
 try{writeFileSync(out,report,{flag:force?"w":"wx"})}catch(e){console.error(String(e?.message??e));process.exit(2)}
}
console.log(json?JSON.stringify(result,null,2):report);
process.exit(result.allProofsPass?0:1);
