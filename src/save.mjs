import { readFile } from 'node:fs/promises';
import { chat, replyText, saveProof, dry, MODEL } from './client.mjs';

const args = process.argv.slice(2);
const wi = args.indexOf('--with');
const notesFile = wi >= 0 ? args[wi + 1] : 'notes.md';
const notes = await readFile(new URL(`../${notesFile}`, import.meta.url), 'utf8');
let chatLog = '';
try { chatLog = await readFile(new URL('../proof/chat-log.md', import.meta.url), 'utf8'); }
catch { if (!dry) throw new Error('proof/chat-log.md missing — run npm run door2 first'); chatLog = '[chat log will be inserted after Door II]'; }
const est = Math.ceil((notes.length + chatLog.length) / 4);
console.log(`Door III payload: notes=${notes.length} chars, chat=${chatLog.length} chars, est_tokens=${est}`);
if (est <= 65536) throw new Error('Payload must exceed 65,536 tokens; run npm run build-notes');
const messages = [
  { role: 'system', content: 'You are Ledger. Store the following chat log and long document in long-term memory, keeping the original words.' },
  { role: 'user', content: `# Chat log (Door II)\n\n${chatLog}\n\n# Long document (Door III)\n\n${notes}\n\nConfirm what you stored: name the document, its date range, and quote my Christmas wish verbatim.` },
];
const res = await chat(messages, { maxTokens: 1000 });
console.log(replyText(res));
if (!dry) await saveProof('door3-save.json', {
  door: 3, model: MODEL, at: new Date().toISOString(), notes_file: notesFile,
  notes_chars: notes.length, chat_chars: chatLog.length, est_input_tokens: est,
  response_id: res.id ?? null, usage: res.usage ?? null, reply: replyText(res),
});
