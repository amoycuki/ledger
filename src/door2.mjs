import { readFile } from 'node:fs/promises';
import { chat, replyText, saveProof, dry, MODEL } from './client.mjs';

const letter = await readFile(new URL('../letter.md', import.meta.url), 'utf8');
const turns = [
  letter,
  'Ledger, what is my Christmas wish, in my own words?',
  'Which of my three facts should stop you from entering a bounty that charges an entry fee?',
  'A bounty needs an X post. What language, and how many times do you post the same text?',
  'Summarize our rules as a checklist I can hold you to tomorrow, and date it 26 December 2026.',
];
const messages = [{ role: 'system', content: 'You are Ledger. Answer from the letter and this conversation; quote verbatim where asked.' }];
const log = [];
for (const [i, content] of turns.entries()) {
  messages.push({ role: 'user', content });
  const res = await chat(messages);
  const reply = replyText(res);
  messages.push({ role: 'assistant', content: reply });
  log.push({ turn: i + 1, user: content, assistant: reply, response_id: res.id ?? null, usage: res.usage ?? null });
  console.log(`--- turn ${i + 1}/5 ---\n${reply}\n`);
}
if (!dry) {
  await saveProof('door2-chat-log.json', { door: 2, model: MODEL, at: new Date().toISOString(), turns: log });
  await saveProof('chat-log.md', log.map(t => `## Turn ${t.turn}\n\n**User:** ${t.user}\n\n**Ledger:** ${t.assistant}\n`).join('\n'));
}
