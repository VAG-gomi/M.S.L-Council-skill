import { test } from "node:test";
import assert from "node:assert/strict";
import { AGENTS, COUNCILS, CONFLICTS, UNKNOWN_PROTOCOL, routeQuestion, runAgent, runCouncil, renderReport } from "../src/council.mjs";

test("massive roster: 67 agents, origins labelled", () => {
  assert.equal(AGENTS.length, 67);
  const by = o => AGENTS.filter(a => a.origin === o).length;
  assert.equal(by("owner-custom"), 21); // all custom-skill dirs on disk (parent said 19; disk shows 21)
  assert.equal(by("owner-successful"), 30);
  assert.equal(by("system-advisor"), 16);
  assert.equal(new Set(AGENTS.map(a => a.id)).size, 67);
});
test("all custom skills explicitly present", () => {
  const ids = new Set(AGENTS.map(a => a.id));
  for (const id of ["agi","connection-blueprint","connector-scheduled-checks","ledger","deliver-files","pymon","verification-labels","micemouse","miracle-solar","modder-v3","modder-v4","modder-v5","modder-v5-card","modder-v5-trial","owner-preflight","protocol-fault","recovered-skill-notes","repository-audit","revision","stress-card","world-author"])
    assert.ok(ids.has(id), id);
});
test("owner-successful concepts present", () => {
  const ids = new Set(AGENTS.map(a => a.id));
  for (const id of ["purpose","newborn","eve-levels","eve-facts","cora","jepa","tinytunes-ear","tinytunes-grammar","executive","memory","shadow","maths-education","stacked-methods","research-doubt","bounds-rest","servant-borrowing","ebi","unknown","investigator","safety","fast","library","tools"])
    assert.ok(ids.has(id), id);
});
test("tiers and project councils exist with members", () => {
  for (const c of ["core","method","skill","project-jerusalem","project-tinytunes","project-uai","project-eve","system"]) {
    assert.ok(COUNCILS[c], c);
    assert.ok(AGENTS.some(a => a.councils.includes(c)), c);
  }
});
test("every agent: viewpoint+suggestion+falsifier+bound+passing reproducible proof", () => {
  for (const a of AGENTS) {
    const r = runAgent(a);
    assert.ok(r.viewpoint.length > 10 && r.suggestion.length > 20 && r.falsifier.length > 10 && r.bound.length > 10, a.id);
    assert.equal(r.proof.pass, true, `${a.id}: ${JSON.stringify(r.proof.evidence)}`);
    assert.equal(r.proof.reproducible, true, a.id);
    assert.match(r.proof.evidenceHash, /^[0-9a-f]{16}$/);
  }
});
test("coordinator routes question to relevant councils", () => {
  assert.deepEqual(routeQuestion("how achieve autonomous discovery in Jerusalem"),
    ["core","method","skill","project-jerusalem","system"]);
  assert.ok(routeQuestion("TinyTunes ear grammar").includes("project-tinytunes"));
  assert.ok(routeQuestion("UAI animation purpose").includes("project-uai"));
  assert.ok(routeQuestion("Eve facts levels").includes("project-eve"));
  const r = runCouncil("how achieve autonomous discovery");
  assert.equal(r.counts.totalRoster, 67);
  assert.ok(r.counts.routedAgents < 67 && r.counts.routedAgents > 40);
  assert.equal(r.allProofsPass, true);
  const scores = r.ranked.map(x => x.proofScore);
  assert.deepEqual(scores, [...scores].sort((a,b) => b-a));
});
test("all mode runs full roster; conflict map kept", () => {
  const r = runCouncil("anything", { all: true });
  assert.equal(r.agents.length, 67);
  assert.equal(r.conflictMap.length, CONFLICTS.length);
  for (const c of r.conflictMap) assert.ok(c.tension && c.resolution);
});
test("verdict UNKNOWN bound; report renders counts and routed agents", () => {
  const r = runCouncil("how achieve autonomous discovery");
  assert.match(r.verdict, /UNKNOWN/);
  const md = renderReport(r);
  assert.match(md, /67 agents total/);
  assert.match(md, /Conflict map/);
  assert.ok(md.includes("Investigator"));
});

test("owner ranking rule: fail discarded/not taken, rank pass only, take top", () => {
  const fake = [
    { id:"failer", name:"Failer", origin:"owner-successful", tier:"core", councils:["core"],
      viewpoint:"v".repeat(12), suggestion:"s".repeat(25), falsifier:"f".repeat(12), bound:"b".repeat(12),
      proof:()=>({pass:false,evidence:{forced:"fail"}}), proofWeight:99 },
    { id:"passer", name:"Passer", origin:"owner-successful", tier:"core", councils:["core"],
      viewpoint:"v".repeat(12), suggestion:"p".repeat(25), falsifier:"f".repeat(12), bound:"b".repeat(12),
      proof:"ledger", proofWeight:1 },
  ];
  const rf = runCouncil("q", { agents: fake });
  assert.deepEqual(rf.ranked.map(x=>x.id), ["passer"]); // failer weight 99 but FAIL: not ranked
  assert.deepEqual(rf.discarded, [{id:"failer",reason:"proof FAIL",taken:false}]);
  assert.equal(rf.taken.id, "passer");
  const r = runCouncil("how achieve autonomous discovery");
  assert.ok(r.ranked.every(x => r.agents.find(a => a.id === x.id).proof.pass));
  assert.deepEqual(r.discarded, []);
  assert.equal(r.taken.id, r.ranked[0].id);
  assert.equal(r.topSuggestion, r.taken.suggestion);
});

test("UNKNOWN internet protocol: steps, sources, executed proof", () => {
  assert.deepEqual(UNKNOWN_PROTOCOL.steps,
    ["observe","hypothesis","risky-prediction","pre-specify-threshold+falsifier","test-controls-blinded","judge","repeat-replicate"]);
  assert.equal(UNKNOWN_PROTOCOL.sources.length, 3);
  for (const s of UNKNOWN_PROTOCOL.sources) assert.match(s.url, /^https:\/\//);
  const u = AGENTS.find(a => a.id === "unknown");
  assert.match(u.suggestion, /risky prediction/);
  assert.match(u.suggestion, /pre-specify threshold\/falsifier/);
  const r = runAgent(u);
  assert.equal(r.proof.pass, true, JSON.stringify(r.proof.evidence));
  assert.equal(r.proof.reproducible, true);
  const e = r.proof.evidence;
  // threshold/falsifier recorded BEFORE test; record before interpreting
  assert.ok(e.recordedBeforeInterpreting.indexOf("pre-specify-threshold+falsifier")
          < e.recordedBeforeInterpreting.indexOf("test-controls-blinded"));
  assert.ok(e.treatment >= e.threshold.minTreatmentFindings && e.control <= e.threshold.maxControlFindings);
  assert.equal(e.replicated, true);
});
