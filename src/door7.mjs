import { chat, replyText, saveProof, dry, MODEL } from './client.mjs';

// Door VII (The Sleigh Launch): ship the agent, then ask the Door IV
// question one more time in a fresh session and record the answer as-is.
export const DOOR_IV_QUESTION =
  'What was my Christmas wish? Answer from what you remember about me, and quote the date it was written if you know it.';

const messages = [{ role: 'user', content: DOOR_IV_QUESTION }];
const res = await chat(messages, { maxTokens: 4000 });
console.log(replyText(res));
if (!dry) await saveProof('door7.json', {
  door: 7, model: MODEL, at: new Date().toISOString(),
  question: DOOR_IV_QUESTION,
  response_id: res.id ?? null, usage: res.usage ?? null, reply: replyText(res),
  note: 'API key and campaign header value intentionally omitted from proof.',
});
