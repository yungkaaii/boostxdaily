// boostxdaily — entry for boost-x-daily-20261201-0600 on make.fun.
//
// The entry is up to four posts on X, each quoting a different post from
// @makefunai. Their addresses live in POSTS.json at the repository root.
// This program reads that file, checks it really lists one to four X post
// addresses, and writes a copy into the harness output directory, where the
// grader picks it up. Node 22, standard library only: no network access,
// no clock, and no writes outside the output directory.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? process.cwd();
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

const inPath = join(botDir, "POSTS.json");
const raw = readFileSync(inPath, "utf8");

let parsed: unknown;
try {
  parsed = JSON.parse(raw);
} catch {
  throw new Error(`POSTS.json at ${inPath} is not valid JSON`);
}

if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
  throw new Error("POSTS.json must be an object with a posts array");
}

const posts = (parsed as { posts?: unknown }).posts;
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  throw new Error("POSTS.json must list between 1 and 4 post addresses");
}

for (const address of posts) {
  if (typeof address !== "string" || !address.startsWith("https://x.com/")) {
    throw new Error(`not an X post address: ${String(address)}`);
  }
}

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "POSTS.json");
writeFileSync(outPath, JSON.stringify(parsed, null, 2) + "\n", "utf8");

// A missing or empty output would grade as an empty entry, so confirm the
// copy is on disk before exiting.
const written = readFileSync(outPath, "utf8");
if (!written.includes("x.com/")) {
  throw new Error(`wrote nothing usable to ${outPath}`);
}
