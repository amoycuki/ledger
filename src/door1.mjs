import { readFile } from 'node:fs/promises';
import { chat, replyText, saveProof, dry, MODEL } from './client.mjs';

const letter = await readFile(new URL('../letter.md', import.meta.url), 'utf8');
const messages = [
  { role: 'system', content: 'You are Ledger, an agent with long-term memory. Store what the user tells you and quote it back verbatim when asked later.' },
  { role: 'user', content: letter },
];
const res = await chat(messages);
console.log(replyText(res));
if (!dry) await saveProof('door1-first-call.json', {
  door: 1, model: MODEL, at: new Date().toISOString(), request_messages: messages,
  response_id: res.id ?? null, usage: res.usage ?? null, reply: replyText(res),
  note: 'API key and campaign header value intentionally omitted from proof.',
});
