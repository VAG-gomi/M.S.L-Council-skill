#!/usr/bin/env node
// Runtime example: a running program asks the Council and acts on the top
// PASS suggestion only. Fail = discarded, not taken.
//   node examples/runtime.mjs
import { createRuntimeCouncil } from "../src/runtime.mjs";

const council = createRuntimeCouncil();
console.log("roster:", council.roster());

const answer = council.ask("Jerusalem project next step autonomous discovery");
console.log(`\nquestion: ${answer.question}`);
console.log(`routed councils: ${answer.routedCouncils.join(", ")}`);
console.log(`ranked PASS: ${answer.ranked.length}, discarded: ${answer.discarded.length}`);
console.log("\ntop 3 ranked:");
for (const r of answer.ranked.slice(0, 3))
  console.log(`  ${r.rank}. ${r.name} — score ${r.proofScore}, proof PASS, hash ${r.proof.evidenceHash}`);
console.log(`\ntaken: ${answer.taken.name}`);
console.log(`suggestion: ${answer.taken.suggestion}`);
console.log(`verdict: ${answer.verdict}`);
console.log("\nhistory:", council.history());
