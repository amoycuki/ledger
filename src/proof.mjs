import { readFile, writeFile } from 'node:fs/promises';
async function load(n) { try { return JSON.parse(await readFile(new URL(`../proof/${n}`, import.meta.url), 'utf8')); } catch { return null; } }
const [d1, d2, d3] = await Promise.all([load('door1-first-call.json'), load('door2-chat-log.json'), load('door3-save.json')]);
const line = (label, d) => d ? `- ${label}: done ${d.at}, model ${d.model}, response ${d.response_id ?? 'n/a'}, usage ${JSON.stringify(d.usage)}` : `- ${label}: NOT RUN YET`;
const md = `# Advent of 0G — Doors I–III proof (Ledger)

${line('Door I first call', d1)}
${line('Door II 5-message chat', d2)}${d2 ? `, turns ${d2.turns.length}` : ''}
${line('Door III memory save', d3)}${d3 ? `, est input tokens ${d3.est_input_tokens}` : ''}

Code: src/door1.mjs, src/door2.mjs, src/save.mjs (OpenAI-compatible POST https://router-api.0g.ai/v1/chat/completions, model 0gm-2.0).
No API key or campaign header value is included in this proof.
`;
await writeFile(new URL('../proof/PROOF.md', import.meta.url), md);
console.log(md);
