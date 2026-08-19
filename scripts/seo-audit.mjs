#!/usr/bin/env node
// Lightweight static audit of src/config/seo-pages.ts — no crawling, no
// network calls, no TS runtime dependency (parses the source as text so it
// works on any Node version). Run with `npm run seo:audit`.

import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const configPath = fileURLToPath(
  new URL("../src/config/seo-pages.ts", import.meta.url)
);
const source = readFileSync(configPath, "utf8");

function extractField(chunk, field) {
  const match = chunk.match(new RegExp(`${field}:\\s*"([^"]*)"`));
  return match ? match[1] : null;
}

const bodyMatch = source.match(/export const seoPages = \{([\s\S]*?)\} as const/);
if (!bodyMatch) {
  console.error("seo:audit: could not locate the seoPages object literal.");
  process.exit(1);
}

const entryChunks = bodyMatch[1]
  .split(/\n {2}(?=[a-zA-Z]+: \{)/)
  .map((chunk) => chunk.trim())
  .filter(Boolean);

const pages = entryChunks.map((chunk) => {
  const slug = chunk.match(/^([a-zA-Z]+):/)?.[1] ?? "(unknown)";
  return {
    slug,
    path: extractField(chunk, "path"),
    title: extractField(chunk, "title"),
    description: extractField(chunk, "description"),
    h1: extractField(chunk, "h1"),
  };
});

const problems = [];

function findDuplicates(getValue, label) {
  const seen = new Map();
  for (const page of pages) {
    const value = getValue(page);
    if (value === null) continue;
    if (seen.has(value)) {
      problems.push(`Duplicate ${label}: "${value}" (${seen.get(value)} vs ${page.slug})`);
    } else {
      seen.set(value, page.slug);
    }
  }
}

findDuplicates((p) => p.title, "title");
findDuplicates((p) => p.description, "description");
findDuplicates((p) => p.h1, "h1");
findDuplicates((p) => p.path, "path");

for (const page of pages) {
  for (const field of ["path", "title", "description", "h1"]) {
    if (!page[field]) {
      problems.push(`Missing "${field}" for ${page.slug}`);
    }
  }

  if (page.path && page.path !== "/") {
    if (page.path !== page.path.toLowerCase()) {
      problems.push(`URL has uppercase characters: ${page.path}`);
    }
    if (page.path.includes("_")) {
      problems.push(`URL uses underscores instead of hyphens: ${page.path}`);
    }
    if (/\d/.test(page.path)) {
      problems.push(`URL contains arbitrary numbers: ${page.path}`);
    }
    if (!page.path.startsWith("/")) {
      problems.push(`URL is not root-relative: ${page.path}`);
    }
  }

  if (page.title && page.h1 && page.title === page.h1) {
    problems.push(
      `Title and H1 are identical for ${page.slug} — they should be related, not identical.`
    );
  }
}

if (problems.length > 0) {
  console.error(`seo:audit found ${problems.length} issue(s):\n`);
  for (const problem of problems) console.error(`  - ${problem}`);
  process.exit(1);
}

console.log(`seo:audit OK — ${pages.length} pages checked, no duplicates or malformed URLs found.`);
