#!/usr/bin/env node
// Usage: node src/cli.mjs "how achieve autonomous discovery" [--json] [--out report.md]
import { writeFileSync } from "node:fs";
import { runCouncil, renderReport } from "./council.mjs";

const args = process.argv.slice(2);
const json = args.includes("--json");
const outIdx = args.indexOf("--out");
const question = args.filter((a, i) => !a.startsWith("--") && (outIdx < 0 || i !== outIdx + 1)).join(" ")
  || "how achieve autonomous discovery";
const result = runCouncil(question, { all: args.includes("--all") });
const report = renderReport(result);
if (outIdx >= 0 && args[outIdx + 1]) writeFileSync(args[outIdx + 1], report);
console.log(json ? JSON.stringify(result, null, 2) : report);
process.exit(result.allProofsPass ? 0 : 1);
