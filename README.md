# Ledger — Advent of 0G agent

A bounty-hunting agent that remembers why. Built across Advent of 0G
Doors I–VII (December 2026) on model **0gm-2.0** via the 0G Router API.

- **Door I** seeds its Christmas wish (`letter.md`, written 26 Dec 2026).
- **Door II** is a 5-message chat quoting the wish and rules back.
- **Door III** saves the chat log plus a long build-log document
  (>65,536 tokens) into 0gm-2.0 in one call.
- **Door IV** asks, in a fresh session: "What was my Christmas wish?"
- **Door VII** ships this repo and asks the Door IV question one more time.

The honest result, both times: the plain API answered that it has no memory
of past conversations and could not recall the wish or its date. That is
recorded as-is in `proof/DOOR-VII.md` and on the
[Memory Card](MEMORY-CARD.md) — Ledger keeps its record in writing instead
of pretending to remember.

## Run (after creating an API key at pc.0g.ai)

```bash
export ZG_API_KEY=sk-...            # your own key, never commit it
export ADVENT_CAMPAIGN_HEADER='Name: value'   # exact campaign header from the Advent door page, if shown
npm run door1                       # first call with letter.md
npm run door2                       # 5 turns, writes proof/chat-log.md
npm run build-notes                 # assembles notes.md (local only, gitignored)
npm run save -- --with notes.md     # Door III one-call save
npm run door7                       # Door VII: ask the Door IV question again
npm run proof                       # writes proof/PROOF.md
```

Dry run (no API call, no key needed): `npm run dry`

## Public proof

- `MEMORY-CARD.md` — the wish, the three facts, and the honest memory note.
- `proof/PROOF.md` — Doors I–III response IDs and token usage.
- `proof/DOOR-VII.md` + `proof/door7.json` — the shipped-repo proof and the
  verbatim Door VII answer (response `fceff63fc2dd4854862ab0186a16ed29`).

Proof files omit the API key and campaign header value. The long Door III
build log (`notes.md`) stays local and is gitignored.
