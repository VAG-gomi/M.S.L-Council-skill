import { test } from "node:test";
import assert from "node:assert/strict";
import { createRuntimeCouncil } from "../src/runtime.mjs";
import { createRuntimeCouncil as fromIndex } from "../src/index.mjs";

test("runtime: ask returns ranked PASS, taken top, discarded", () => {
  const council = createRuntimeCouncil();
  assert.equal(council.roster().agents, 67);
  const a = council.ask("Jerusalem project next step autonomous discovery");
  assert.equal(a.sequence, 1);
  assert.ok(a.ranked.length > 40);
  assert.deepEqual(a.discarded, []);
  assert.equal(a.taken.id, a.ranked[0].id);
  assert.equal(a.taken.rank, 1);
  assert.ok(a.ranked.every(r => r.proof.pass && r.proof.reproducible));
  const scores = a.ranked.map(r => r.proofScore);
  assert.deepEqual(scores, [...scores].sort((x, y) => y - x));
  assert.match(a.verdict, /UNKNOWN/);
  assert.equal(fromIndex, createRuntimeCouncil);
});

test("runtime: simple ranking — fail discarded/not taken even at weight 99", () => {
  const fake = [
    { id:"failer", name:"Failer", origin:"owner-successful", tier:"core", councils:["core"],
      viewpoint:"v".repeat(12), suggestion:"s".repeat(25), falsifier:"f".repeat(12), bound:"b".repeat(12),
      proof:()=>({pass:false,evidence:{forced:"fail"}}), proofWeight:99 },
    { id:"passer", name:"Passer", origin:"owner-successful", tier:"core", councils:["core"],
      viewpoint:"v".repeat(12), suggestion:"p".repeat(25), falsifier:"f".repeat(12), bound:"b".repeat(12),
      proof:"ledger", proofWeight:1 },
  ];
  const council = createRuntimeCouncil({ agents: fake });
  const a = council.ask("anything");
  assert.deepEqual(a.ranked.map(r => r.id), ["passer"]);
  assert.deepEqual(a.discarded, [{id:"failer",reason:"proof FAIL",taken:false}]);
  assert.equal(a.taken.id, "passer");
});

test("runtime: nothing passes -> taken null, nothing ranked", () => {
  const fake = [
    { id:"failer", name:"Failer", origin:"owner-successful", tier:"core", councils:["core"],
      viewpoint:"v".repeat(12), suggestion:"s".repeat(25), falsifier:"f".repeat(12), bound:"b".repeat(12),
      proof:()=>({pass:false,evidence:{}}), proofWeight:5 },
  ];
  const a = createRuntimeCouncil({ agents: fake }).ask("anything");
  assert.equal(a.taken, null);
  assert.deepEqual(a.ranked, []);
  assert.equal(a.discarded.length, 1);
});

test("runtime: limit trims ranked but taken stays true top; history + reset", () => {
  const council = createRuntimeCouncil({ limit: 3 });
  const a = council.ask("how achieve autonomous discovery");
  assert.equal(a.ranked.length, 3);
  assert.equal(a.taken.id, a.ranked[0].id);
  council.ask("TinyTunes ear grammar");
  assert.equal(council.history().length, 2);
  assert.equal(council.history()[1].sequence, 2);
  council.reset();
  assert.deepEqual(council.history(), []);
  assert.equal(council.ask("how achieve autonomous discovery").sequence, 1);
});

test("runtime: invalid question throws; all mode routes full roster", () => {
  const council = createRuntimeCouncil();
  assert.throws(() => council.ask(""), TypeError);
  assert.throws(() => council.ask("   "), TypeError);
  assert.throws(() => council.ask(42), TypeError);
  const a = council.ask("anything", { all: true });
  assert.equal(a.counts.routedAgents, 67);
  assert.equal(a.ranked.length + a.discarded.length, 67);
});
