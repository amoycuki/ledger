import { writeFile, mkdir } from 'node:fs/promises';

export const MODEL = process.env.ZG_MODEL || '0gm-2.0';
export const BASE = process.env.ZG_BASE_URL || 'https://router-api.0g.ai/v1';
export const dry = process.argv.includes('--dry');

function campaignHeader() {
  const raw = process.env.ADVENT_CAMPAIGN_HEADER;
  if (!raw) return {};
  const i = raw.indexOf(':');
  if (i < 1) throw new Error('ADVENT_CAMPAIGN_HEADER must be "Header-Name: value" (copy exact header from Advent door page)');
  return { [raw.slice(0, i).trim()]: raw.slice(i + 1).trim() };
}

export async function chat(messages, { maxTokens = 700 } = {}) {
  const payload = { model: MODEL, messages, max_tokens: maxTokens };
  const chars = messages.reduce((n, m) => n + m.content.length, 0);
  if (dry) {
    console.log(JSON.stringify({ dry_run: true, endpoint: `${BASE}/chat/completions`, model: MODEL,
      message_count: messages.length, input_chars: chars, est_input_tokens: Math.ceil(chars / 4),
      campaign_header_set: Boolean(process.env.ADVENT_CAMPAIGN_HEADER) }, null, 2));
    return { dry_run: true, choices: [{ message: { content: '[dry-run: no API call made]' } }], usage: null };
  }
  const key = process.env.ZG_API_KEY;
  if (!key) throw new Error('ZG_API_KEY not set. Create key at pc.0g.ai dashboard > API Keys, then: export ZG_API_KEY=sk-...');
  const res = await fetch(`${BASE}/chat/completions`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${key}`, ...campaignHeader() },
    body: JSON.stringify(payload),
  });
  const text = await res.text();
  let json; try { json = JSON.parse(text); } catch { json = { raw: text }; }
  if (!res.ok) throw new Error(`HTTP ${res.status}: ${text.slice(0, 500)}`);
  return json;
}

export async function saveProof(name, data) {
  await mkdir(new URL('../proof/', import.meta.url), { recursive: true });
  const path = new URL(`../proof/${name}`, import.meta.url);
  await writeFile(path, typeof data === 'string' ? data : JSON.stringify(data, null, 2));
  console.log('wrote', path.pathname);
}
export const replyText = r => r?.choices?.[0]?.message?.content ?? '';
