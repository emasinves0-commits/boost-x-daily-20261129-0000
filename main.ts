// Boost make.fun's newest posts on X (Node 22, standard library only).
//
// The entry is the posts themselves: up to 4 quote posts of your own on X,
// all from one public account, each quoting a different one of make.fun's
// newest posts on x.com/makefunai, with make.fun / @makefunai and your play
// code in each one's own words. POSTS.json names them; the house reads their
// reposts, quotes and likes from X. This program only copies POSTS.json from
// the repository to /output/POSTS.json, where the gate reads it. Nothing this
// program writes about the posts is scored.
//
// POSTS.json as shipped holds clearly-marked placeholders, so the gate
// refuses it as it stands. Replace each placeholder with your post's address
// (X's Share button, then Copy link) before submitting.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR
// stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));
} catch (err) {
  console.error(`POSTS.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
