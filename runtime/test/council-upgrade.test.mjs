import test from "node:test";
import assert from "node:assert/strict";
import { routeQuestion, runCouncil } from "../src/council.mjs";
import { createRuntimeCouncil } from "../src/runtime.mjs";
const agent=(id,proof,weight=3)=>({id,name:id,origin:"o",tier:"core",councils:["core"],viewpoint:"v",suggestion:"s",falsifier:"f",bound:"b",proofWeight:weight,proof});
test("routing word boundaries + multi-route union",()=>{
 assert.deepEqual(routeQuestion("research documents"),["core","system"]);
 const r=routeQuestion("TinyTunes audio AND Jerusalem discovery");
 assert.ok(r.includes("project-tinytunes")&&r.includes("project-jerusalem"));
});
test("proof flip pass->fail is not reproducible, discarded",()=>{
 let n=0;const r=runCouncil("council",{agents:[agent("x",()=>({pass:++n===1,evidence:{a:1}}),99)]});
 assert.equal(r.ranked.length,0);assert.equal(r.discarded.length,1);
});
test("bad custom agent isolated into discarded, council survives",()=>{
 const r=runCouncil("council",{agents:[agent("bad",()=>{throw new Error("boom")}),agent("good",()=>({pass:true,evidence:{a:1}}))]});
 assert.equal(r.ranked[0].id,"good");assert.match(r.discarded[0].reason,/proof error/);
});
test("duplicate ids and bad options rejected",()=>{
 assert.throws(()=>runCouncil("council",{agents:[agent("d",()=>({pass:true,evidence:{}})),agent("d",()=>({pass:true,evidence:{}}))]}),/duplicate/);
 assert.throws(()=>createRuntimeCouncil({limit:"2"}),/limit/);
 assert.throws(()=>runCouncil(42),/non-empty string/);
});
test("empty roster: nothing taken, not vacuous pass",()=>{
 const r=runCouncil("council",{agents:[]});
 assert.equal(r.allProofsPass,false);assert.equal(r.taken,null);assert.equal(r.counts.totalRoster,0);
});
