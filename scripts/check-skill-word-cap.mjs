#!/usr/bin/env node
// Fails when any skills/**/SKILL.md exceeds the word cap.
// Words are whitespace-separated tokens over the whole file,
// frontmatter included: the same count as `wc -w`.

import { readFileSync, readdirSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const CAP = 1000;
const repo = join(dirname(fileURLToPath(import.meta.url)), "..");

function* skillFiles(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) yield* skillFiles(path);
    else if (entry.name === "SKILL.md") yield path;
  }
}

const over = [];
for (const file of skillFiles(join(repo, "skills"))) {
  const words = readFileSync(file, "utf8").split(/\s+/).filter(Boolean).length;
  if (words > CAP) over.push(`${relative(repo, file)}: ${words} words (cap ${CAP})`);
}

if (over.length) {
  console.error(over.join("\n"));
  process.exit(1);
}
console.log(`All SKILL.md files are within ${CAP} words.`);
