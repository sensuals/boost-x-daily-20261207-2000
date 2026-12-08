// Boost X Daily entry program (Node 22, standard library only).
// Reads POSTS.json from the repository root, validates its shape, and copies
// it byte for byte to the output directory. Exits 0 on success, 1 on any
// validation or copy failure. Nothing written here is scored; the house
// reads POSTS.json from the repository and the posts' counts from X.
//
// Local run:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const POST_URL = /^https:\/\/(x\.com|twitter\.com)\/([A-Za-z0-9_]{1,15})\/status\/(\d+)$/;

function fail(message: string): never {
  console.error(message);
  process.exit(1);
}

const postsPath = join(BOT_DIR, 'POSTS.json');
let parsed: unknown;
try {
  parsed = JSON.parse(readFileSync(postsPath, 'utf8'));
} catch (err) {
  fail(`POSTS.json could not be read or parsed: ${(err as Error).message}`);
}

const posts = (parsed as { posts?: unknown }).posts;
if (!Array.isArray(posts)) fail('POSTS.json must hold a "posts" array');
if (posts.length < 1 || posts.length > 4) fail(`posts must list 1 to 4 addresses, found ${posts.length}`);

const seen = new Set<string>();
const seenIds = new Set<string>();
let handle: string | null = null;
for (const entry of posts) {
  if (typeof entry !== 'string') fail('every post address must be a string');
  const match = POST_URL.exec(entry);
  if (!match) fail(`not an X post address: ${entry}`);
  if (seen.has(entry)) fail(`duplicate post address: ${entry}`);
  seen.add(entry);
  if (seenIds.has(match[3])) fail(`duplicate post id: ${match[3]}`);
  seenIds.add(match[3]);
  const owner = match[2].toLowerCase();
  if (handle === null) handle = owner;
  else if (owner !== handle) fail('all posts must come from one X account');
}

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(postsPath, join(OUTPUT_DIR, 'POSTS.json'));
} catch (err) {
  fail(`POSTS.json could not be copied to ${OUTPUT_DIR}: ${(err as Error).message}`);
}
