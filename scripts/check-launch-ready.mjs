// Release gate: fails if the built site still contains placeholder details.
// Runs in CI on every pull request into `main`, so nothing half-finished goes live.
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { business } from '../src/data/business.ts';

const problems = [];

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (p.endsWith('.html')) {
      const html = readFileSync(p, 'utf8');
      if (/\bTBC\b/.test(html)) problems.push(`${p}: contains "TBC"`);
      if (html.includes('+61700000000')) problems.push(`${p}: placeholder phone number`);
    }
  }
}

walk('dist');
if (!business.squareBookingScriptUrl) problems.push('business.ts: squareBookingScriptUrl is empty (Square booking widget)');
if (!business.mapEmbedUrl) problems.push('business.ts: mapEmbedUrl is empty (Google Map on Contact page)');

if (problems.length) {
  console.error('Not ready for launch:\n- ' + [...new Set(problems)].join('\n- '));
  process.exit(1);
}
console.log('Launch check passed: no placeholders found.');
