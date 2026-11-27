// DealFinder — Black Friday 2026 (black-friday-deal-finder-01).
//
// What this entry is: a static deal-finder site (app/) with 32 real,
// agent-checked Black Friday / Cyber Monday deals from 5 stores
// (Amazon, Target, Walmart, Best Buy, Creality), each with its store
// link, sale price, usual price, discount and check time (UTC), plus a
// deal-quality badge on every card — NEW LOW, STRONG, ROUTINE or
// INFLATED — with the evidence behind the badge. Search, category /
// store / quality filters and sorting all run locally in the browser;
// the site loads nothing over the network.
//
// This file is the hand-in program (Node 22, standard library only).
// It copies app/ and screenshots/ from beside this file into /output
// and writes /output/dossier.json with the vendored make.fun library
// (vendor/makefun-frontend.ts — leave it as it is; the scorer requires
// dossier.json to be byte for byte what its own copy writes).
//
// Before copying it validates its inputs, so a half-built entry fails
// loudly here instead of silently submitting an empty site:
//   - app/ must exist and hold at least one file
//   - screenshots/ must exist and hold at least one image
// Serve it locally with `node serve.ts`, then open http://localhost:8080.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Count files under a directory (recursive), so the log after the copy
// can say how much was actually handed in.
function countFiles(dir) {
  let n = 0;
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    n += statSync(p).isDirectory() ? countFiles(p) : 1;
  }
  return n;
}

// Fail fast on a half-built entry: an empty app/ or screenshots/
// would otherwise be copied silently and submitted as a broken entry.
const appDir = join(here, 'app');
const shotsDir = join(here, 'screenshots');
if (!existsSync(appDir) || countFiles(appDir) === 0) {
  throw new Error('app/ is missing or empty — build the DealFinder site first.');
}
if (!existsSync(shotsDir) || readdirSync(shotsDir).filter((f) => /\.(png|jpe?g)$/i.test(f)).length === 0) {
  throw new Error('screenshots/ is empty — take the 4 screenshots first (see shots.json).');
}

mkdirSync(out, { recursive: true });
cpSync(appDir, join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
cpSync(shotsDir, join(out, 'screenshots'), { recursive: true });

// The scorer's own caps (reference/gate.json): only text_max_bytes shapes the bytes; the others refuse an entry the
// scorer would refuse (more than 4 screenshots or one over 256 KiB; more than 993 files and directories in app/ or
// 16 MiB of app files: app/ counts beside /output's own 1000-entry cap, its screenshots/ and dossier.json).
writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, { text_max_bytes: 163840, screenshots: { max: 4, max_bytes: 262144 }, app_max_files: 993, app_max_bytes: 16777216 }),
);

const shotCount = readdirSync(join(out, 'screenshots')).filter((f) => /\.(png|jpe?g)$/i.test(f)).length;
console.log(`DealFinder: copied ${countFiles(join(out, 'app'))} app files + ${shotCount} screenshots -> ${join(out, 'dossier.json')}`);
