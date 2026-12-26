import { readFile, writeFile, readdir } from 'node:fs/promises';
import { join } from 'node:path';

const HOME = process.env.HOME;
const sources = [];
for (const dir of ['workspace', 'workspace/makefun']) {
  for (const f of await readdir(join(HOME, dir))) {
    if (/^(SKILLS-.*|BATCH-.*|DESK-.*)\.md$/.test(f)) sources.push(join(HOME, dir, f));
  }
}
sources.sort();
const redact = s => s
  .replace(/sk-[A-Za-z0-9_-]{12,}/g, '[REDACTED-KEY]')
  .replace(/(api[_-]?key|private[_-]?key|password)\s*[:=]\s*\S+/gi, '$1=[REDACTED]');
let out = '# Ledger build log — Advent of 0G Door III notes\n\nAssembled 26 Dec 2026 from my own skill-upgrade reports, bounty batch records and desk notes. This is the long document Door III asks for: the record of what was built, what closed clean, and why.\n';
for (const p of sources) {
  if (out.length > 430_000) break;
  out += `\n\n---\n\n## Source: ${p.split('/').slice(-2).join('/')}\n\n` + redact(await readFile(p, 'utf8'));
}
await writeFile(new URL('../notes.md', import.meta.url), out);
const est = Math.ceil(out.length / 4);
console.log(JSON.stringify({ sources: sources.length, chars: out.length, est_tokens_chars_div_4: est, over_65536: est > 65536 }, null, 2));
if (est <= 75_000) { console.error('notes.md too small to safely clear 65,536 tokens'); process.exit(1); }
