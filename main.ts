// Entry program for the make.fun Boost X bounty boost-x-daily-20261227-2000.
//
// The entry itself is four quote posts on X, each answering a different
// @makefunai pool post and each liked from the posting account. This program
// only has to hand the house a deterministic copy of POSTS.json: it reads the
// list from the repository root, checks its shape, and writes the same bytes
// to the output directory on every run, exiting 0.
//
// In the grader the repository sits at /bot and the writable output directory
// is /output. Locally, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand in for
// those two paths so the same command works outside the sandbox:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const raw = readFileSync(join(botDir, 'POSTS.json'), 'utf8');
const parsed: unknown = JSON.parse(raw);

if (typeof parsed !== 'object' || parsed === null || !('posts' in parsed)) {
  console.error('POSTS.json must be an object holding a "posts" list');
  process.exit(1);
}

const posts = (parsed as { posts: unknown }).posts;
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  console.error('POSTS.json must name between 1 and 4 posts');
  process.exit(1);
}

for (const post of posts) {
  if (typeof post !== 'string' || !/^https:\/\/(x|twitter)\.com\/[^/]+\/status\/\d+$/.test(post)) {
    console.error(`not an X post address: ${String(post)}`);
    process.exit(1);
  }
}

if (new Set(posts).size !== posts.length) {
  console.error('POSTS.json names the same post twice');
  process.exit(1);
}

// Write the file back exactly as read, so two runs produce identical bytes
// and the copy always matches the repository's own POSTS.json.
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'POSTS.json'), raw);
console.log(`copied ${posts.length} post address(es) to ${join(outputDir, 'POSTS.json')}`);
