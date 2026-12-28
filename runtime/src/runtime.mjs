// Runtime mode: embed the Council in a running program and ask it questions.
//
//   import { createRuntimeCouncil } from "./src/runtime.mjs";
//   const council = createRuntimeCouncil();
//   const answer = council.ask("Jerusalem project next step autonomous discovery");
//   answer.taken      // top PASS suggestion, or null if nothing passed
//   answer.ranked     // PASS suggestions only, best first
//   answer.discarded  // proof FAIL / not reproducible — never taken
//
// Owner ranking rule, very simple first to end:
// 1 suggestion -> 2 proof run -> 3 pass/fail -> 4 rank PASS only -> 5 take top.
import { AGENTS, COUNCILS, runCouncil } from "./council.mjs";

function slim(resultAgent, rank) {
  return {
    rank,
    id: resultAgent.id,
    name: resultAgent.name,
    origin: resultAgent.origin,
    tier: resultAgent.tier,
    councils: resultAgent.councils,
    viewpoint: resultAgent.viewpoint,
    suggestion: resultAgent.suggestion,
    falsifier: resultAgent.falsifier,
    bound: resultAgent.bound,
    proofScore: resultAgent.proofScore,
    proof: {
      pass: resultAgent.proof.pass,
      reproducible: resultAgent.proof.reproducible,
      evidenceHash: resultAgent.proof.evidenceHash,
      evidence: resultAgent.proof.evidence,
    },
  };
}

/**
 * Create a runtime Council instance.
 * Options:
 *   agents  custom agent roster (default: full 67-agent roster)
 *   all     route every question to the full roster (default: route by question)
 *   limit   max ranked suggestions returned per ask (default: all PASS)
 *   history max remembered asks (default: 50; 0 disables)
 */
export function createRuntimeCouncil({ agents = null, all = false, limit = Infinity, history = 50 } = {}) {
  const asks = [];
  let sequence = 0;

  function ask(question, options = {}) {
    if (typeof question !== "string" || !question.trim())
      throw new TypeError("council.ask(question): question must be a non-empty string");
    const result = runCouncil(question, {
      all: options.all ?? all,
      agents: options.agents ?? agents,
    });
    const byId = Object.fromEntries(result.agents.map(a => [a.id, a]));
    const rankedAll = result.ranked.map((r, i) => slim(byId[r.id], i + 1));
    const max = options.limit ?? limit;
    const ranked = Number.isFinite(max) ? rankedAll.slice(0, Math.max(0, max)) : rankedAll;
    const answer = {
      sequence: ++sequence,
      question,
      routedCouncils: result.routedCouncils,
      counts: result.counts,
      // Taken is always the true top PASS, even if `limit` trims the list.
      taken: rankedAll[0] ?? null,
      ranked,
      discarded: result.discarded,
      conflictMap: result.conflictMap,
      allProofsPass: result.allProofsPass,
      verdict: result.verdict,
    };
    if (history > 0) {
      asks.push({ sequence: answer.sequence, question, takenId: answer.taken?.id ?? null,
                  ranked: rankedAll.length, discarded: answer.discarded.length });
      while (asks.length > history) asks.shift();
    }
    return answer;
  }

  return {
    ask,
    history: () => [...asks],
    roster: () => ({
      agents: (agents ?? AGENTS).length,
      councils: Object.keys(COUNCILS),
    }),
    reset: () => { asks.length = 0; sequence = 0; },
  };
}

export default createRuntimeCouncil;
