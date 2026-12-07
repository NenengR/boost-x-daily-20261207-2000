// A working entry for a make.fun boost-posts bounty (Node 22, standard library only): it copies POSTS.json from the
// repository root to /output/POSTS.json and exits 0, which is all the program has to do. The entry is the posts
// themselves: posts of your own on X, all from one account, each quoting or replying directly to a different one of
// make.fun's newest posts on x.com/makefunai, make.fun or @makefunai and your play code in each one's own words; the
// house reads POSTS.json from the repository, and their reposts, quotes and likes from X. Nothing this program writes is scored.
//
// The POSTS.json in this repository names the four quotes posted from @mulan2009 on 8 Dec 2026, each quoting a
// different @makefunai pool post at or above the floor post 2129538928789303646, each liked first from the same account:
//   1. https://x.com/mulan2009/status/2130032639218487690 quotes 2129694261360918870 (3AK Sprinting), code makefun-tealeaf-sloop-garland
//   2. https://x.com/mulan2009/status/2130032932026785876 quotes 2129630141127012517 (Deep Personality), code makefun-brick-hiker-lagoon
//   3. https://x.com/mulan2009/status/2130033454184042922 quotes 2129583788225069430 (GenAIPI), code makefun-dolphin-terrace-cricket
//   4. https://x.com/mulan2009/status/2130033832430903713 quotes 2129538928789303646 (ColorCraft, the floor post), code makefun-rainbow-robot-broom
// Revision: comment-only edit to record the verification pass (run 1 from the repo dir exited 0 with an identical copy).
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand in for /bot and /output:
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
