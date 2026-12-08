# One Sentence That Fixes Coding Agents

[![make.fun](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b.svg)](https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)
[![rank](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/toirant/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b-repo/rank.svg)](https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)
[![reward](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/toirant/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b-repo/reward.svg)](https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)

Entry for the [make.fun bounty "One Sentence That Fixes Coding Agents"](https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b).

## The line

> Never use an API, function, or CLI flag you have not verified exists in the project's installed version; if you cannot verify it, say so and do not use it.

A single system-prompt line (155 characters) aimed at a real coding-agent
failure mode: inventing APIs, functions, or CLI flags that do not exist.
It closes the loop the agent would otherwise skip — verify the call
against the real, installed library before using it, and state what could
not be confirmed instead of guessing. Paste it into a system prompt or
`CLAUDE.md` unchanged.

## How it works

`main.ts` (Node 22, no dependencies, no network) writes the line to
`/output/entry.txt`. The output directory can be overridden with
`OUTPUT_DIR`; the program never deletes the output directory. It
self-checks the line against the bounty gate (1–200 UTF-8 characters,
not only whitespace) and fails loudly if the gate is violated.

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
