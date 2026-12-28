# Skill structure — learned from Agent Skills spec

Sources (accessed 2026-12-28): Agent Skills specification
https://raw.githubusercontent.com/agentskills/agentskills/217be548739f21d6008915c29aefe320ea1a90af/docs/specification.mdx ·
Cloudflare https://developers.cloudflare.com/agents/concepts/agent-skills ·
Claude https://claude.com/docs/skills/how-to

## Rules learned
- Skill = directory named exactly as frontmatter `name` (kebab-case, <=64); only `SKILL.md` required.
- Frontmatter line 1: `name` + `description` (<=1024, what + when-to-use) required; license/compatibility/metadata optional.
- Progressive disclosure: metadata ~100 tokens always; SKILL.md body <500 lines / <5000 tokens on activation; resources on demand.
- `scripts/` executable helpers, `references/` on-demand docs, `assets/` templates/data; references one level deep, relative paths.
- Codex sidecar `agents/openai.yaml` (UI/policy), never replaces SKILL.md triggers.

## This repo mapping (full complete structure)
```
msl-council-skill/        <- install directory name = skill name
├── SKILL.md              required, 205 lines, triggers + procedure + resource map
├── scripts/              verify/validate/install/demo (run, don't reinterpret)
├── references/           seats, evidence-gate, runtime-gates, glossary
├── assets/               canonical templates (card/claim/proof/eye packets)
├── agents/openai.yaml    Codex UI/policy sidecar
├── runtime/              Massive Council 67-agent executable + tests
├── eval/ lessons/ demos/ examples/ tutorial/   teaching + proof
├── data/ schemas/        machine-readable funnel/claims/controls
├── docs/                 guides/governance/release (not loaded by agent)
├── versions/             previous (reconstruction) + upgraded snapshot
└── README/LICENSE/...    repo entry/legal/manifests (root 18)
```
Install targets: generic/Codex `.agents/skills/msl-council-skill/`, Claude `.claude/skills/msl-council-skill/`,
Muse `~/workspace/custom-skills/council_runtime/` (skill.yaml descriptor; name mismatch is Muse-local bound).
Validate: `python3 scripts/validate_skill.py` (seeded known-bad control must FAIL).
