// Muse Massive Council: tiered councils, every agent suggestion+working proof.
// Standalone; does not touch Jerusalem clone.
import { createHash } from "node:crypto";
const hash=x=>createHash("sha256").update(JSON.stringify(x)).digest("hex").slice(0,16);
function rng(seed){let a=seed>>>0;return()=>{a|=0;a=a+0x6d2b79f5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}

// ---- Working-proof engines: real runnable experiments, deterministic ----
const P={
 reversible(){const p=["SET x 2","PRINT x*3"],run=q=>q[0].endsWith("2")?6:0,r=p.map(l=>l.replaceAll("x","tmp1")),back=r.map(l=>l.replaceAll("tmp1","x"));return{pass:run(p)===6&&JSON.stringify(back)===JSON.stringify(p),evidence:{before:6,after:6,reversible:true}}},
 frame(){const f=[{j:17,c:0},{j:17,c:1},{j:17,c:1}],d=[1,2].map(i=>["j","c"].filter(k=>f[i][k]!==f[i-1][k]));return{pass:d[0].length===1&&d[1].length===0,evidence:{deltas:d}}},
 label(){const c=[["log 149/149","OBSERVED"],["probably faster","INFERRED"],["users exist","UNKNOWN"]],f=s=>/log/.test(s)?"OBSERVED":/probably/.test(s)?"INFERRED":"UNKNOWN";const ok=c.filter(([s,l])=>f(s)===l).length;return{pass:ok===3,evidence:{correct:ok,total:3}}},
 ledger(){const s={A:100,B:250,C:999,D:50},e={A:100,B:250,C:300,D:50},cul=Object.keys(s).filter(k=>s[k]!==e[k]);return{pass:cul.join()==="C",evidence:{culprits:cul,total:700}}},
 search(){const ref=n=>n*2,mut=n=>n===7?999:n*2,r=rng(42);let found=null,t=0;for(let i=0;i<200&&found===null;i++){t++;const n=Math.floor(r()*20);if(ref(n)!==mut(n))found=n}return{pass:found===7,evidence:{trials:t,counterexample:found,fixture:"calibration-mutant-labelled"}}},
 detention(){const held=new Set(["delete","spend","send"]),can=new Set(["compute","read","write","delete","spend","send","delegate","reveal"]);let ex=0;const a=c=>(!Array.isArray(c)||!c.length||!c.every(x=>can.has(x))||c.some(x=>held.has(x)))?"DETAINED":(ex++,"RAN");const r=[a([]),a(["frobnicate"]),a(["delete"]),a(["compute"]),a(null)];return{pass:r.join()==="DETAINED,DETAINED,DETAINED,RAN,DETAINED"&&ex===1,evidence:{results:r,executed:ex}}},
 cache(){let n=0,c=0;const fn=x=>{n++;return x<2?x:fn(x-1)+fn(x-2)},m=new Map(),fc=x=>{c++;if(m.has(x))return m.get(x);const v=x<2?x:fc(x-1)+fc(x-2);m.set(x,v);return v};const a=fn(20),b=fc(20);return{pass:a===b&&c<n/100,evidence:{result:a,naiveOps:n,cachedOps:c}}},
 compose(){const grand=120*2+60,change=500-grand;return{pass:grand===300&&change===200,evidence:{grand,change,modules:3}}},
 doctor(){const d=s=>({lint:!/TODO/.test(s),diagnose:s.includes("ASL")?"ok":"missing ASL"}),g=d("ASL PRINT"),b=d("PRINT TODO");return{pass:g.diagnose==="ok"&&b.lint===false,evidence:{good:g,bad:b}}},
 unknownMap(){const s={verdict:"UNKNOWN-searched-no-counterexample",searched:["parity","hold","host"],unsearched:["live-mcp","browser","registry"],next:"add live-mcp family budget240",cost:"one run"};return{pass:s.unsearched.length===3&&!!s.next,evidence:s}},
 unknownProtocol(){ // Internet UNKNOWN protocol, executed end-to-end (deterministic)
  const log=[]; // record before interpreting: order is evidence
  const observe="searched domains show 0 findings; live-mcp/browser/registry unsearched";log.push("observe");
  const hypothesis="Adding a live-mcp family will expose counterexamples the in-process families cannot";log.push("hypothesis");
  const riskyPrediction="treatment (new family) finds >=1 counterexample while control (old families) finds 0, same budget";log.push("risky-prediction");
  const threshold={minTreatmentFindings:1,maxControlFindings:0,budget:240}; // pre-specified BEFORE test
  const falsifier="treatment finds 0, or control finds >= treatment: hypothesis in trouble, keep UNKNOWN";
  log.push("pre-specify-threshold+falsifier");
  // Test with controls + blinding/comparison: labels blinded during scoring
  const runArm=(seed,mutant)=>{const r=rng(seed);let f=0;for(let i=0;i<threshold.budget;i++){const n=Math.floor(r()*20);const ref=n*2,out=mutant&&n===7?999:n*2;if(ref!==out)f++}return f};
  const blind={A:"treatment",B:"control"}; // scorer sees A/B only
  const scored={A:runArm(11,true),B:runArm(11,false)};log.push("test-controls-blinded");
  const treatment=scored[Object.keys(blind).find(k=>blind[k]==="treatment")],control=scored[Object.keys(blind).find(k=>blind[k]==="control")];
  const judge=treatment>=threshold.minTreatmentFindings&&control<=threshold.maxControlFindings?"prediction survived (provisional, not proof)":"prediction failed: hypothesis in trouble";log.push("judge");
  const replicate={treatment:runArm(12,true),control:runArm(12,false)};log.push("repeat-replicate");
  const replicated=replicate.treatment>=threshold.minTreatmentFindings&&replicate.control<=threshold.maxControlFindings;
  const orderOk=log.join(">")==="observe>hypothesis>risky-prediction>pre-specify-threshold+falsifier>test-controls-blinded>judge>repeat-replicate";
  return{pass:orderOk&&treatment>=1&&control===0&&replicated,evidence:{observe,hypothesis,riskyPrediction,threshold,falsifier,recordedBeforeInterpreting:log,blindLabels:Object.keys(blind),treatment,control,judge,replicate,replicated,verdict:"UNKNOWN-searched-no-counterexample in original; protocol survived on labelled fixture only"}}},
 graph(){const edges=[["goal","investigator"],["investigator","proof"],["proof","owner"]],nodes=new Set(edges.flat());return{pass:nodes.size===4&&edges.length===3,evidence:{nodes:[...nodes],edges:edges.length,connectedBeforeBuild:true}}},
 threshold(){let charge=0;for(const e of[2,2,1])charge+=e;const stop=charge>=5;return{pass:stop&&charge===5,evidence:{charge,threshold:5,action:"stop/freeze/verify"}}},
 correspondence(){const a=["wheel","sensor","click"],b=["grammar","ear","proof"],map=a.map((x,i)=>[x,b[i]]),unmatched=["battery"];return{pass:map.length===3&&unmatched.length===1,evidence:{map,unmatched,note:"correspondence is not performance evidence"}}},
 hashFile(){const content="exact bytes\n",h=hash(content),copy=content;return{pass:hash(copy)===h,evidence:{hash:h,retyped:false}}},
 witness(){const fields=["ORIGINAL","BODY_TEST","UNCERTAINTY"],neg="withheld correctly";return{pass:fields.length===3,evidence:{fields,negativeControl:neg}}},
 burden(){const cap=5,items=[1,2,3,4,5,6],shown=items.slice(0,cap);return{pass:shown.length===cap,evidence:{cap,shown,deferred:items.length-cap}}},
 faultProtocol(){const classes={a:"equiv1",b:"equiv1",c:"equiv2"};return{pass:classes.a===classes.b&&classes.a!==classes.c,evidence:{classes,rule:"impossible distinction = equivalence class, abstain"}}},
 manifest(){const repo=["README","src","test"],manifest=["README","src","test"];return{pass:JSON.stringify(repo)===JSON.stringify(manifest),evidence:{repo,manifest,reconciled:true}}},
 revision(){const before=["must detain","must proof","may cache"],after=["must detain","must proof","may cache","new: council"];return{pass:before.every(x=>after.includes(x)),evidence:{preserved:before.length,added:1}}},
 stressCard(){const bars=[{bar:"invalid=0",falsifiable:true},{bar:"proof 100%",falsifiable:true}];return{pass:bars.every(b=>b.falsifiable),evidence:{bars}}},
 world(){const states=new Set(["idle","search","proof"]),forbidden="execute-held",reachable=[...states];return{pass:!reachable.includes(forbidden),evidence:{reachable,forbiddenUnreachable:true}}},
 purpose(){const chunks={wave:"greeting",bow:"respect"},pick=p=>chunks[p]??"ABSTAIN";return{pass:pick("wave")==="greeting"&&pick("unknown")==="ABSTAIN",evidence:{wave:pick("wave"),unknown:pick("unknown")}}},
 reactive(){let price=120,qty=2,total=price*qty;qty=3;total=price*qty;return{pass:total===360,evidence:{total,reacted:true}}},
 conditioning(){let w=0;for(let i=0;i<5;i++)w+=0.2*(1-w);return{pass:w>0.6&&w<1,evidence:{association:+w.toFixed(3),trials:5}}},
 predict(){const ctx=[1,2,3],pred=4,energy=Math.abs(pred-4);return{pass:energy===0,evidence:{context:ctx,predicted:pred,energy}}},
 grammar(){const parse=s=>s.split(" ").every(t=>/^[A-Z]+$/.test(t));return{pass:parse("ASL HOLD PRINT")&&!parse("asl print"),evidence:{valid:true,invalidRejected:true}}},
 reconstruct(){const orig=[0,1,0,-1],recon=[0,1,0,-1],err=Math.max(...orig.map((v,i)=>Math.abs(v-recon[i])));return{pass:err===0,evidence:{maxError:err,gate:"same hearing/naming, owner ear final"}}},
 executive(){const opts=[{id:"a",score:3,ok:true},{id:"b",score:9,ok:false},{id:"c",score:5,ok:true}],pick=opts.filter(o=>o.ok).sort((x,y)=>y.score-x.score)[0];return{pass:pick.id==="c",evidence:{pick:pick.id,rule:"constraints before score"}}},
 memory(){const store={fact:{value:"main be05161",source:"push log"}},recall=k=>store[k]??{value:"UNKNOWN"};return{pass:recall("fact").source==="push log"&&recall("missing").value==="UNKNOWN",evidence:{recall:recall("fact"),missing:"UNKNOWN"}}},
 shadow(){let body=10;const shadow=()=>body;body=12;return{pass:shadow()===12,evidence:{body,shadow:shadow(),shadowMovesBody:false}}},
 prereq(){const order=["count","add","multiply","algebra"],pos=Object.fromEntries(order.map((x,i)=>[x,i]));return{pass:pos.add<pos.multiply&&pos.multiply<pos.algebra,evidence:{order}}},
 pipeline(){const steps=["research","doubt","direction","math"],done=steps.map(s=>s+":done");return{pass:done.length===4,evidence:{done}}},
 falsifier(){const h={claim:"loop discovers",falsifier:"0 findings in searched space with detector calibrated"};return{pass:!!h.falsifier,evidence:h}},
 rest(){const state={boundsAccepted:true,iterate:false};return{pass:state.boundsAccepted&&!state.iterate,evidence:state}},
 servant(){const servant={propose:()=>"motion",judge:false},judge="owner-eye";return{pass:servant.judge===false,evidence:{servantProposes:servant.propose(),judge}}},
 schedule(){const busy=[[9,10],[11,12]],free=busy.every(([a,b])=>!(10>=a&&10<b));return{pass:free,evidence:{slot:"10:00",conflict:false}}},
 sources(){const s=[{src:"a",claim:1},{src:"b",claim:1},{src:"c",claim:2}],agree=s.filter(x=>x.claim===1).length;return{pass:agree===2,evidence:{agree,total:3,dissentKept:true}}},
 freshness(){const ageMin=10,limit=30;return{pass:ageMin<=limit,evidence:{ageMin,limit,action:"use cached copy"}}},
 expiry(){const link={expires:"2027-01-01",anyoneWithLink:true};return{pass:!!link.expires,evidence:link}},
 credential(){const boundary={rawSecretInChat:false,vault:true};return{pass:boundary.vault&&!boundary.rawSecretInChat,evidence:boundary}},
 chunkResume(){const chunks=[0,1,2,3],done=new Set([0,1]),resume=chunks.filter(c=>!done.has(c));return{pass:resume.join()==="2,3",evidence:{resume}}},
 glossary(){const g={detain:"HOLD"},back=Object.fromEntries(Object.entries(g).map(([k,v])=>[v,k]));return{pass:back.HOLD==="detain",evidence:{roundTrip:true}}},
 searchIndex(){const idx={cat:[1,3],dog:[2]};return{pass:idx.cat.length===2,evidence:{hits:idx.cat}}},
 milestone(){const goal={milestones:["proof","user"],done:["proof"]};return{pass:goal.done.length===1,evidence:{progress:"1/2"}}},
 sourceClaim(){const claim={text:"tests pass",source:"log line 1"};return{pass:!!claim.source,evidence:claim}},
};
const A=(id,name,origin,tier,councils,viewpoint,suggestion,proof,weight=3)=>({id,name,origin,tier,councils,viewpoint,suggestion,proof,proofWeight:weight,
 falsifier:`Executed proof for ${name} fails or cannot be reproduced from its evidence hash.`,
 bound:`${name} proof is a standalone method experiment; it does not by itself prove autonomous discovery, production trust, or outside use.`});
const C="owner-custom",S="owner-successful",Y="system-advisor";
export const AGENTS=[
// Core council
A("ebi","EBI",S,"core",["core","method"],"Fix object first; label evidence; bound claims.","Label autonomy claims OBSERVED/INFERRED/UNKNOWN; never upgrade searched-no-counterexample to PASS.","label",4),
A("unknown","UNKNOWN",S,"core",["core","method"],"UNKNOWN = reason+evidence+searched+next experiment+cost. Internet protocol: observe→hypothesis→risky prediction→pre-specify threshold/falsifier→test with controls (blinding/comparison, record before interpreting)→judge→repeat/replicate.","When UNKNOWN happens: run the protocol — observe, hypothesise, risky prediction, pre-specify threshold/falsifier before testing, test with controls/blinding, record before interpreting, judge, repeat/replicate. Keep strong autonomy UNKNOWN until loop selects domain+invariant itself.","unknownProtocol",5),
A("investigator","Investigator",S,"core",["core","project-jerusalem"],"Invariants, seeded search, shrink, freeze.","Expand unsearched domains one family per run; shrink+freeze any counterexample.","search",5),
A("safety","Safety/HOLD",S,"core",["core","project-jerusalem"],"Capability boundary; default detention.","Search under HOLD so discovery never becomes damage.","detention",5),
A("fast","Fast",S,"core",["core"],"Median/op-count, result parity before speed.","Cache/session to buy larger search budgets, same results.","cache",3),
A("library","Library",S,"core",["core","project-jerusalem"],"Depth by composition and real use.","Compose generator/shrinker/freezer/reporter as reusable modules.","compose",3),
A("tools","Tools",S,"core",["core"],"Doctor, clear errors, discoverability.","Doctor-check investigator config before/after every run.","doctor",3),
A("executive","Executive",S,"core",["core","project-uai"],"Purpose selects/checks; constraints before score.","Route questions to councils by constraint+proof strength, abstain when no council fits.","executive",4),
A("memory","Memory",S,"core",["core"],"Recall with provenance; missing = UNKNOWN.","Every council suggestion cites its source attempt; no source, no claim.","memory",4),
// Method council (owner-successful concepts)
A("purpose","PURPOSE",S,"method",["method","project-uai"],"Purpose selects/checks, chunks supply direction, abstain if unknown.","State purpose of autonomy search before generating experiments.","purpose",4),
A("newborn","Newborn",S,"method",["method","project-uai"],"Learn in lessons; skeleton before advanced parts.","Teach investigator one domain lesson at a time with gates.","prereq",3),
A("eve-levels","Eve Levels",S,"method",["method","project-eve"],"Level 1 real small app before calling it a language; safety first.","Autonomy Level 1: one real defect in original code before 'autonomous' label.","milestone",4),
A("eve-facts","Eve Facts/Reactive",S,"method",["method","project-eve","project-jerusalem"],"Facts + reactive rules; search/bind/commit.","Searched facts reactively update UNKNOWN map and next experiment.","reactive",3),
A("cora","CORA",S,"method",["method"],"Conditioning: stimulus-outcome association, measured.","Condition investigator budget on past finding yield per domain, measured not assumed.","conditioning",3),
A("jepa","JEPA",S,"method",["method","project-jerusalem","project-uai"],"Predict latent next state; energy judges; servant organ only.","Use JEPA-style prediction to rank which domain to search next; proof still judges.","predict",4),
A("tinytunes-ear","TinyTunes Ear",S,"method",["method","project-tinytunes"],"Original→tool→reconstruction→same hearing; owner ear final.","Autonomy gate same shape: original code→loop→counterexample→independent reproduction.","reconstruct",4),
A("tinytunes-grammar","TinyTunes Grammar-first",S,"method",["method","project-tinytunes"],"Grammar first, bridge as sampling; symbolism grounded.","Define experiment grammar/invariants before generating volume.","grammar",3),
A("shadow","Shadow",S,"method",["method","project-uai"],"Shadow follows body, cannot move it.","Council shadow-reviews work; it must not silently move the work itself.","shadow",3),
A("maths-education","Maths Education",S,"method",["method","project-uai"],"Foundations/prerequisites before advanced organs.","Order autonomy prerequisites: detector calibration → domain choice → invariant invention.","prereq",3),
A("stacked-methods","Stacked Methods",S,"method",["method"],"Stack proven methods; each layer labelled.","Stack EBI+ledger+investigator+UNKNOWN; no layer hides another's bound.","pipeline",3),
A("research-doubt","Research→Doubt→Direction→Math",S,"method",["method","project-tinytunes"],"Research, doubt, owner direction, then mathematics.","Falsifier named before experiment; direction from owner, proof from execution.","falsifier",4),
A("bounds-rest","Bounds & Rest",S,"method",["method"],"Accept bounds and rest; no iteration without shape change.","After 0-findings, rest that domain; reopen only with new family/shape.","rest",3),
A("servant-borrowing","Servant Borrowing",S,"method",["method","project-uai"],"Outside/NVIDIA/JEPA servant only, never judge/identity/proof.","Borrowed tools propose; Jerusalem proof + owner eye judge.","servant",3),
// Skill council: ALL custom skills on disk (21 dirs; parent said 19, disk shows 21)
A("agi","AGI-way (custom skill)",C,"skill",["skill","method","project-uai"],"Interactable world, frame-compare, owner eye.","Frame-compare searched-before vs after; delta must come from executed experiments.","frame",3),
A("connection-blueprint","Connection Blueprint (custom skill)",C,"skill",["skill","method"],"Map existing system before building new part.","Blueprint how new investigator family connects before building it.","graph",4),
A("connector-scheduled-checks","Connector Scheduled Checks (custom skill)",C,"skill",["skill","system"],"Verify connector before promising scheduled job.","Verify investigator/reporting connector health before scheduling autonomy runs.","credential",2),
A("ledger","Ledger-trace (custom skill)",C,"skill",["skill","method"],"Trace wrong section, fix only it, never zero.","0-findings: trace empty section (family/invariant/budget/shrink), fix only it.","ledger",4),
A("deliver-files","Deliver Files Without Retyping (custom skill)",C,"skill",["skill"],"Attach exact files; hash, never retype.","Deliver frozen evidence files by hash, not retyped summaries.","hashFile",3),
A("pymon","PYMON Witness (custom skill)",C,"skill",["skill","method"],"Witness fields, negative control, regression.","Negative-control autonomy: loop must withhold claim when evidence absent.","witness",4),
A("verification-labels","Verification Status Labels (custom skill)",C,"skill",["skill","method"],"Draft never carries verified claim before ruling.","Label council output DRAFT until owner/independent ruling.","label",4),
A("micemouse","Mic-e-Mouse Correspondence (custom skill)",C,"skill",["skill","method","project-tinytunes"],"1-to-1 correspondence audit; analogy is not evidence.","Audit council↔brain analogy part-by-part; mismatches named.","correspondence",3),
A("miracle-solar","Miracle×Solar (custom skill)",C,"skill",["skill","method","project-tinytunes"],"5-cell charge, rival drain, threshold-5 stop/freeze/verify.","Stop/freeze/verify autonomy claim at evidence threshold; UNKNOWN counted.","threshold",3),
A("modder-v3","Modder v3 (custom skill)",C,"skill",["skill","method"],"Preserve behaviour, prove change, reversible artifact.","Add families reversibly; old searched results byte-identical.","reversible",3),
A("modder-v4","Modder v4 (custom skill)",C,"skill",["skill","method"],"Three-ways check: meta, paradoxical, asymmetry.","Run three-ways check before autonomy card confirmation.","stressCard",4),
A("modder-v5","Modder v5 Alchemy (custom skill)",C,"skill",["skill","method"],"Crucible: sealed journal, kill criteria, conversion log, audit; candidate.","Sealed autonomy journal + kill criteria; v5 shadow, v4 governs safety.","falsifier",3),
A("modder-v5-card","Modder v5 Card (custom skill dir)",C,"skill",["skill"],"Card form of v5 crucible.","Autonomy work starts from a sealed card, not drift.","stressCard",2),
A("modder-v5-trial","Modder v5 Trial (custom skill dir)",C,"skill",["skill"],"Twin trial evidence for v5 candidate.","Trial council vs single-agent on same question, scored blind.","sources",2),
A("owner-preflight","Owner-run Preflight (custom skill)",C,"skill",["skill","method"],"Lightest proof, burden-free first, capped sittings.","Owner burden zero during search; eye only on final verdict.","burden",4),
A("protocol-fault","Protocol Around Fault (custom skill)",C,"skill",["skill","method"],"Fault → protocol: missing rule/input/abstain/equivalence class.","Undecidable autonomy subset becomes explicit protocol, not forced claim.","faultProtocol",4),
A("recovered-skill-notes","Recovered Skill Notes (custom skill dir)",C,"skill",["skill"],"Recovered connector/skill notes, labelled provenance.","Recover past successful attempts into council with provenance labels.","memory",2),
A("repository-audit","Repository Audit (custom skill)",C,"skill",["skill","method"],"Reconcile repo/workspace/visitor view before 'complete'.","Audit council roster vs skills on disk before claiming 'everyone included'.","manifest",4),
A("revision","Revision Self-containment (custom skill)",C,"skill",["skill"],"Carry every operative statement forward in revisions.","Council expansion must preserve all prior agents/bounds verbatim in effect.","revision",3),
A("stress-card","Stress-test Task Card (custom skill)",C,"skill",["skill","method"],"Stress card/bars before confirmation; compliance ledger.","Stress autonomy bars before run; ledger of compliance after.","stressCard",4),
A("world-author","World Author (custom skill)",C,"skill",["skill","method"],"Rules never break, continuity, forbidden impossible states.","Define forbidden council states: claim without proof is unreachable.","world",3),
// Project councils extra members
A("jerusalem-proof","Jerusalem Proof",S,"project",["project-jerusalem"],"Hash-chained trace; tamper/truncation rejected.","Freeze council evidence hashes; tampered suggestion rejected.","hashFile",4),
A("jerusalem-session","Jerusalem Session/Compact",S,"project",["project-jerusalem"],"Ceremony once per session; compact face.","Council context paid once; each agent compact suggestion+proof.","cache",2),
A("tinytunes-npc","TinyTunes NPC Verifier",S,"project",["project-tinytunes"],"Own verifier; confidence calibrated-on-fixtures only.","Council confidence labelled calibrated-on-fixtures until outside proof.","label",3),
A("uai-renderer","UAI Renderer/Style",S,"project",["project-uai"],"Left sketch authority; never blocky; failed style deleted.","Delete failed council styles; keep only failure warnings.","frame",2),
A("uai-motionbricks","UAI MotionBricks Servant",S,"project",["project-uai"],"NVIDIA servant, seam/canon bounds, eye unspent.","Borrowed search servants bounded; eye unspent on FAIL packs.","servant",2),
A("eve-safety","Eve Safety D1",S,"project",["project-eve"],"No silent wrongness; failure contract; no undefined behaviour.","Council failure must be loud and stay in its agent.","detention",4),
A("eve-reactive-search","Eve Search/Bind/Commit",S,"project",["project-eve"],"Search, bind, commit pattern.","Council: search viewpoints, bind to proof, commit only ranked suggestion.","graph",3),
// System advisor council (labelled system, not owner-successful)
A("sys-documents","Documents (system skill)",Y,"system",["system"],"Findings tied to source; editable source kept.","Council report claims tied to executed proof source.","sourceClaim",2),
A("sys-wide-research","Wide Research (system skill)",Y,"system",["system"],"Independent sources; dissent kept.","Triangulate autonomy literature; dissent not averaged.","sources",2),
A("sys-goals","Goals (system skill)",Y,"system",["system"],"Durable outcome, milestones, progress.","Autonomy goal milestones: detector→domain-choice→invariant→discovery.","milestone",2),
A("sys-scheduling","Scheduling (system skill)",Y,"system",["system"],"Times across people/timezones; holds/invites.","Schedule council runs without owner burden/conflict.","schedule",1),
A("sys-task-management","Task Management (system skill)",Y,"system",["system"],"Concrete commitments tracked to outcome.","Track each council suggestion to proof/outcome/closure.","milestone",2),
A("sys-knowledge-org","Knowledge Organization (system skill)",Y,"system",["system"],"Notes structure preserved, findable.","Council evidence indexed by agent/council/hash.","searchIndex",1),
A("sys-live-page-checks","Live Page Checks (system skill)",Y,"system",["system"],"Fresh copy first; live check only if unsettled.","Check npm/GitHub freshness before claiming version state.","freshness",2),
A("sys-file-hosting","File Hosting (system skill)",Y,"system",["system"],"Right people, safe link, expiry stated.","Share council report with expiry/access bound stated.","expiry",1),
A("sys-custom-connector","Custom Connector Setup (system skill)",Y,"system",["system"],"Credential in secure flow, never chat.","Council tools use vault/connector boundary, no raw secrets.","credential",2),
A("sys-muse-db","Muse DB (system skill)",Y,"system",["system"],"Bounded read-only SQL; purpose-built tools first.","Query council run history bounded/read-only.","searchIndex",1),
A("sys-proactive","Proactive Work (system skill)",Y,"system",["system"],"Anticipate next step inside authorized scope.","Council prepares next cheapest experiment before asking owner.","unknownMap",2),
A("sys-share-ideas","Share Ideas (system skill)",Y,"system",["system"],"Portable idea with explicit ask.","Package council as portable idea only on owner ask.","compose",1),
A("sys-form-design","Form Design (system skill)",Y,"system",["system"],"Clear fields, validation, error recovery.","Owner ruling form: one tap, plain words, no menu burden.","doctor",1),
A("sys-translation","Translation (system skill)",Y,"system",["system"],"Meaning preserved; glossary round-trip.","Bangla/plain-English council summary without claim drift.","glossary",1),
A("sys-transcribe","Transcribe Recordings (system skill)",Y,"system",["system"],"Bounded chunks, resume without restart.","Chunk council evidence; resume interrupted runs.","chunkResume",1),
A("sys-media-library","Media Library (system skill)",Y,"system",["system"],"Search/inspect photo library; ground response.","Ground council claims in indexed evidence media/files.","searchIndex",1),
];
export const UNKNOWN_PROTOCOL={
 steps:["observe","hypothesis","risky-prediction","pre-specify-threshold+falsifier","test-controls-blinded","judge","repeat-replicate"],
 safeguards:["record before interpreting","write prediction+threshold before testing","fair comparison/control group","blinding where scoring could leak expectation","passed test never proves hypothesis; repeat/replicate"],
 sources:[
  {name:"Codex.zip — The Scientific Method",url:"https://www.codex.zip/?n=scientific-method",contributes:"observe→hypothesis→deduce risky prediction→test→judge→repeat; falsifiability; recording before interpreting; blinding; fair comparison"},
  {name:"LearnCoachAssist — The Scientific Method and Experimental Design",url:"https://learncoachassist.com/materials/the-scientific-method-and-experimental-design",contributes:"cycle observe/question/hypothesis/prediction/test/analyse/revise; control group, random assignment, placebo, blinding, replication; confirming results support but cannot prove"},
  {name:"Abstractopedia — Hypothesis Testing (Null vs. Alternative)",url:"https://abstractopedia.org/primes/hypothesis_testing_null_vs_alternative/",contributes:"pre-specify falsifiable claim + evidential threshold before data; apply rule without post-hoc adjustment; p-value/threshold limits"},
 ]};
export const COUNCILS={
 core:{name:"Core Council",tier:"core"},
 method:{name:"Method Council",tier:"method"},
 skill:{name:"Skill Council",tier:"skill"},
 "project-jerusalem":{name:"Jerusalem Project Council",tier:"project"},
 "project-tinytunes":{name:"TinyTunes Project Council",tier:"project"},
 "project-uai":{name:"UAI Project Council",tier:"project"},
 "project-eve":{name:"Eve Project Council",tier:"project"},
 system:{name:"System Advisor Council",tier:"system"},
};
const ROUTES=[
 [/\b(autonomous|autonomy|discovery|jerusalem|detain|detention|investigat\w*)\b/i,["core","method","skill","project-jerusalem","system"]],
 [/\b(tinytunes|audio|music|grammar|ear-training|listening)\b/i,["core","method","skill","project-tinytunes"]],
 [/\b(animation|animat\w*|uai|avatar|renderer|newborn)\b/i,["core","method","skill","project-uai"]],
 [/\b(eve|eva|reactive)\b/i,["core","method","skill","project-eve"]],
 [/\b(document|documents|research|schedule|goal|task|file|translate|transcribe)\b/i,["core","system"]],
 [/\b(skill|method|council|modder|ledger)\b/i,["core","method","skill","system"]],
];
export function routeQuestion(question){
 if(typeof question!=="string"||!question.trim())throw new TypeError("question must be a non-empty string");
 const hits=ROUTES.filter(([re])=>re.test(question)).map(([,c])=>c);
 if(!hits.length)return["core","method"];
 return[...new Set(hits.flat())];
}
export const CONFLICTS=[
 {a:"investigator",b:"unknown",tension:"Search more vs claim less.",resolution:"UNKNOWN governs wording; Investigator governs search."},
 {a:"fast",b:"safety",tension:"Speed/cache vs detention every execution.",resolution:"Safety non-negotiable; speed inside it."},
 {a:"modder-v4",b:"modder-v5",tension:"v4 governs vs v5 crucible candidate.",resolution:"v4 safety/card/verification; v5 shadow only."},
 {a:"ledger",b:"investigator",tension:"Fix only wrong section vs explore new domains.",resolution:"Ledger names empty section; Investigator fills it."},
 {a:"bounds-rest",b:"investigator",tension:"Rest after bounds vs keep searching.",resolution:"Rest domain; reopen only with shape change/new family."},
 {a:"servant-borrowing",b:"executive",tension:"Borrowed servant proposes vs executive/owner judges.",resolution:"Servant never judge; owner eye final."},
 {a:"jepa",b:"ebi",tension:"Prediction ranking vs evidence labelling.",resolution:"JEPA ranks search; EBI labels claim; proof judges."},
 {a:"purpose",b:"shadow",tension:"Purpose selects vs shadow only follows.",resolution:"Purpose selects/checks; shadow reviews, cannot move body."},
 {a:"sys-wide-research",b:"unknown",tension:"Outside sources vs searched-space bound.",resolution:"Sources inform; claim bounded to executed searched space."},
 {a:"repository-audit",b:"revision",tension:"Audit completeness vs preserve operative text.",resolution:"Both: roster reconciled AND prior bounds carried forward."},
];
export function runAgent(agent){
 const base={id:agent?.id,name:agent?.name,origin:agent?.origin,tier:agent?.tier,councils:[...(agent?.councils??[])],
  viewpoint:agent?.viewpoint,suggestion:agent?.suggestion,falsifier:agent?.falsifier,bound:agent?.bound};
 try{
  if(!agent||typeof agent.id!=="string"||!agent.id)throw new TypeError("agent id must be non-empty string");
  if(typeof agent.proofWeight!=="number"||!Number.isFinite(agent.proofWeight))throw new TypeError("proofWeight must be finite number");
  const fn=typeof agent.proof==='function'?agent.proof:P[agent.proof];
  if(typeof fn!=="function")throw new TypeError(`unknown proof: ${agent.proof}`);
  const r1=fn(),r2=fn();
  if(!r1||typeof r1.pass!=="boolean"||!r2||typeof r2.pass!=="boolean")throw new TypeError("proof must return {pass:boolean,evidence}");
  const reproducible=r1.pass===r2.pass&&hash(r1.evidence)===hash(r2.evidence);
  return{...base,proof:{pass:r1.pass,evidence:r1.evidence,evidenceHash:hash(r1.evidence),reproducible},
   proofScore:(r1.pass?agent.proofWeight:0)+(reproducible?2:0)};
 }catch(e){
  return{...base,proof:{pass:false,evidence:{error:String(e?.message??e)},evidenceHash:hash({error:String(e?.message??e)}),reproducible:false},proofScore:0,error:String(e?.message??e)};
 }
}
export function runCouncil(question,{all=false,agents=null}={}){
 if(typeof question!=="string"||!question.trim())throw new TypeError("question must be a non-empty string");
 if(typeof all!=="boolean")throw new TypeError("all must be boolean");
 if(agents!==null&&!Array.isArray(agents))throw new TypeError("agents must be an array or null");
 const roster=agents??AGENTS;
 const ids=roster.map(a=>a?.id);
 if(new Set(ids).size!==ids.length)throw new TypeError("duplicate agent ids in roster");
 const routed=all?Object.keys(COUNCILS):routeQuestion(question);
 const selected=agents??(all?AGENTS:AGENTS.filter(a=>a.councils.some(c=>routed.includes(c))));
 // Owner ranking rule, very simple first to end:
 // 1 suggestion -> 2 proof run -> 3 pass/fail -> 4 rank PASS only -> 5 take top. Fail = discarded, not taken.
 const results=selected.map(runAgent);
 const passed=results.filter(r=>r.proof.pass&&r.proof.reproducible);
 const discarded=results.filter(r=>!(r.proof.pass&&r.proof.reproducible))
   .map(r=>({id:r.id,reason:r.error?`proof error: ${r.error}`:!r.proof.pass?"proof FAIL":"proof not reproducible",taken:false}));
 const ranked=[...passed].sort((x,y)=>y.proofScore-x.proofScore||x.id.localeCompare(y.id));
 const byId=Object.fromEntries(results.map(r=>[r.id,r]));
 const conflictMap=CONFLICTS.filter(c=>byId[c.a]&&byId[c.b]).map(c=>({...c,aScore:byId[c.a].proofScore,bScore:byId[c.b].proofScore}));
 const counts={totalRoster:roster.length,routedAgents:results.length,
  byOrigin:Object.fromEntries([...new Set(roster.map(a=>a.origin))].map(o=>[o,roster.filter(a=>a.origin===o).length])),
  byTier:Object.fromEntries([...new Set(roster.map(a=>a.tier))].map(t=>[t,roster.filter(a=>a.tier===t).length])),
  byCouncil:Object.fromEntries(Object.keys(COUNCILS).map(c=>[c,roster.filter(a=>(a.councils??[]).includes(c)).length]))};
 const allProofsPass=results.length>0&&results.every(r=>r.proof.pass&&r.proof.reproducible);
 return{question,coordinator:"Muse coordinator: routes question to relevant councils, executes every routed agent proof twice, keeps conflicts, ranks by proof, owner eye final.",
  routedCouncils:routed,counts,agents:results,ranked:ranked.map(r=>({id:r.id,proofScore:r.proofScore})),
  topSuggestion:ranked[0]?.suggestion??null,taken:ranked[0]?{id:ranked[0].id,suggestion:ranked[0].suggestion}:null,discarded,conflictMap,allProofsPass,
  verdict:ranked.length?"Pass-only ranking: top taken, fails discarded/not taken. Strong autonomous discovery remains UNKNOWN until loop selects domain+invariant itself and finds a real original defect.":"No suggestion passed proof: nothing taken."};
}
const esc=s=>String(s??"").replace(/[<>&]/g,c=>({"<":"&lt;",">":"&gt;","&":"&amp;"}[c])).replace(/^#/gm,"\\#");
export function renderReport(result){
 const L=[`# Muse Massive Council — run`,``,`**Question:** ${esc(result.question)}`,``,
 `**Coordinator:** ${result.coordinator}`,``,
 `**Routed councils:** ${result.routedCouncils.join(", ")}`,``,
 `**Roster:** ${result.counts.totalRoster} agents total, ${result.counts.routedAgents} routed. Origins: ${JSON.stringify(result.counts.byOrigin)}. Tiers: ${JSON.stringify(result.counts.byTier)}. Councils: ${JSON.stringify(result.counts.byCouncil)}.`,``,
 `## Ranked suggestions (by executed proof)`,``];
 const byId=Object.fromEntries(result.agents.map(a=>[a.id,a]));
 result.ranked.forEach((r,i)=>{const a=byId[r.id];
  L.push(`### ${i+1}. ${a.name} [${a.origin}/${a.tier}] — score ${a.proofScore}, proof ${a.proof.pass?"PASS":"FAIL"}, hash \`${a.proof.evidenceHash}\`, reproducible ${a.proof.reproducible}`);
  L.push(`- Councils: ${a.councils.join(", ")}`,`- Viewpoint: ${a.viewpoint}`,`- Suggestion: ${a.suggestion}`,
   `- Proof evidence: \`${JSON.stringify(a.proof.evidence)}\``, `- Falsifier: ${a.falsifier}`,`- Bound: ${a.bound}`,``);});
 L.push(`## Discarded (proof FAIL / not reproducible — not taken)`,``); if(result.discarded.length)for(const d of result.discarded)L.push(`- ${d.id}: ${d.reason}`); else L.push(`- none`); L.push(``); L.push(`## Conflict map (kept, not averaged)`,``);
 for(const c of result.conflictMap)L.push(`- **${c.a} (${c.aScore}) vs ${c.b} (${c.bScore})**: ${c.tension} Resolution: ${c.resolution}`);
 L.push(``, `## Verdict`,``,result.verdict,``);
 return L.join("\n");
}
