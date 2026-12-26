# Advent of 0G — Ledger (Doors I–III)

A bounty-hunting agent that remembers why. Door I seeds its wish, Door II is a 5-message chat, Door III saves the chat log plus a long build-log document (>65,536 tokens) into 0GM-2.0 memory in one call.

## Run (after creating an API key at pc.0g.ai)
```bash
cd ~/workspace/advent-0g
export ZG_API_KEY=sk-...            # from pc.0g.ai > API Keys; never commit this
export ADVENT_CAMPAIGN_HEADER='Name: value'   # exact campaign header from the Advent door page, if shown
npm run door1                       # first call with letter.md
npm run door2                       # 5 turns, writes proof/chat-log.md
npm run build-notes                 # assembles notes.md (>75k est. tokens)
npm run save -- --with notes.md     # Door III one-call save
npm run proof                       # writes proof/PROOF.md
```
Dry run (no API call, no key needed): `npm run dry`

## Public proof
Publish `proof/PROOF.md` + this repo (or a gist of PROOF.md) and paste the link into each door form. Proof files omit the API key and header value.
