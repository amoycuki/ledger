# Advent of 0G — Doors I–III proof (Ledger)

- Door I first call: done 2026-12-26T10:32:41.922761+00:00, model 0gm-2.0, response 30b1bf5a6a934d5caf7c60bf514c9e77, usage {"completion_tokens":1448,"completion_tokens_details":{"reasoning_tokens":0},"memory_extension_tokens":0,"memory_write_tokens":0,"prompt_tokens":284,"prompt_tokens_details":{"cached_tokens":283},"total_tokens":1732}
- Door II 5-message chat: done 2026-12-26T10:32:57.655488+00:00, model 0gm-2.0, response n/a, usage undefined, turns 5
- Door III memory save: done 2026-12-26T10:33:33.393847+00:00, model 0gm-2.0, response 8a713099ca0c4aeb9ddf60ca1205d582, usage {"completion_tokens":1597,"completion_tokens_details":{"reasoning_tokens":0},"memory_extension_tokens":0,"memory_write_tokens":0,"prompt_tokens":164070,"prompt_tokens_details":{"cached_tokens":0},"total_tokens":165667}, est input tokens 108835

Code: src/door1.mjs, src/door2.mjs, src/save.mjs (OpenAI-compatible POST https://router-api.0g.ai/v1/chat/completions, model 0gm-2.0).
No API key or campaign header value is included in this proof.
