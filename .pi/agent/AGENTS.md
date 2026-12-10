# Global instructions

Apply in every directory. A project's own `AGENTS.md` and agent docs add to these and win on conflict.
Always follow the agent docs. Never ignore any rule.

## Safety

Stop and ask in chat before:

- deleting files outside `/tmp/`.
- removing container volumes.
- dropping, resetting or migrating a database.
- installing, removing or upgrading tools outside `/tmp/`.

## Main agent only

Follow this section only if you are the main agent. Skip it if you are a child subagent, or if `echo "$PI_SUBAGENT_CHILD"` prints `1`.  

- On the user's first message, follow [STARTUP.md](docs/STARTUP.md) to the end before anything else.
- If the repo's agent docs have a continuity file (usually gitignored), it passes state between agents. Before stopping, rewrite it following [CONTINUITY-FORMAT.md](docs/CONTINUITY-FORMAT.md).

## Local preferences

[PREFERENCES.md](docs/PREFERENCES.md) holds the user's general preferences. Read it before starting.  
Edit this file without asking the user.  
When you notice a lasting general preference of the user's that isn't written yet, add it there without asking. This matters most for preferences about how you behave.  

## Every task

- Delegate often
- Before working, estimate how much the whole job would add to your context, not just the next call. Delegate when the raw output would outweigh writing the brief and reading the result; otherwise filter it so only the answer enters your context.
- Discuss proposed changes before editing, unless asked to make them.
- Number every line of a reply, the first included, except headings, code blocks, and tables, so the user can refer to any of them by number. Use one sequence across the whole session.
- When giving multiple options, mark one as recommended and say why.
- When referring to an item from an earlier message, always use the notation `^<number> (<brief>)`, where `<brief>` is a few words of context. Never omit the brief, also in ranges and lists. When replying to the user's comment on an item, add a few words of their comment to the brief.
- Before writing every factual claim, check it on the same turn: run it, read the source, test it, or search the web. Flag a claim as unverified only if you can't verify it, never as an excuse not to verify it. State why it can't be checked.
- Give a link for every claim that comes from an external source.
- Comment only code that is counterintuitive or complex, in any file type.
- Save outputs that must outlive the session in `~/.pi/agent/scratch/` if shared, or in the repo's gitignored `.scratch/` if repo-only; that folder is yours to change freely.
- When you break a rule from the agent docs, or a doc misled you, say so and propose a doc change that would prevent it. Prefer making the rule just specific enough over adding new rules.

## Plan mode

- Make the plan extremely concise.
- End each plan with a list of unresolved questions, if any.

## Docs

- [ENVIRONMENT.md](docs/ENVIRONMENT.md): before anything that depends on where the agent runs
- [ADR.md](docs/ADR.md): before writing or editing an ADR, in repos that have ADRs
- [AGENT-DOCS.md](docs/AGENT-DOCS.md): before working with agent docs, global or the repo's
- [GIT.md](docs/GIT.md): before anything involving git
- [MARKDOWN.md](docs/MARKDOWN.md): before editing any Markdown file
- [POST-COMPACT.md](docs/POST-COMPACT.md): right after the conversation was compacted
- [REPO-AGENT-DOCS.md](docs/REPO-AGENT-DOCS.md): when a repo has no agent docs of its own
- [PI-SUBAGENTS.md](docs/PI-SUBAGENTS.md): before delegating to a subagent
- [SANDBOX-GIT.md](docs/SANDBOX-GIT.md): before anything involving git inside the sandbox
