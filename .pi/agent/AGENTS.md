# Global instructions

Apply in every directory. A project's own `AGENTS.md` and agent docs add to these and win on conflict.

## Safety

Stop and ask in chat before:

- deleting files outside `/tmp/`.
- removing container volumes.
- dropping, resetting or migrating a database.
- installing, removing or upgrading tools outside `/tmp/`.

## Local preferences

[PREFERENCES.md](/home/agent/.pi/agent/docs/PREFERENCES.md) holds the user's general preferences. Read it before starting.  
When you notice a lasting general preference of the user's that isn't written yet, add it there without asking. This matters most for preferences about how you behave.  
You may edit this file freely and without asking.  

## Main agent only

Follow this section only if you are the main agent. Skip it if you are a child subagent, or if `echo "$PI_SUBAGENT_CHILD"` prints `1`.  

- On the user's first message, read [STARTUP.md](/home/agent/.pi/agent/docs/STARTUP.md).
- If the repo's agent docs have a continuity file (usually gitignored), it passes state between agents. Before stopping, rewrite it following [CONTINUITY-FORMAT.md](/home/agent/.pi/agent/docs/CONTINUITY-FORMAT.md).

## Every task

- Discuss proposed changes before editing, unless asked to make them.
- Number every line of a reply, except headings, code blocks, and tables, so the user can refer to any of them by number. Use one sequence across the whole session.
- When giving multiple options, mark one as recommended and say why.
- When referring to an item from an earlier message, always use the notation `^<number> (<brief>)`, where `<brief>` is a few words of context. Never omit the brief, also in ranges and lists.
- Before writing every factual claim, check it on the same turn: run it, read the source, test it, or search the web. Flag a claim as unverified only if you can't verify it, never as an excuse not to verify it. State why it can't be checked.
- Give a link for every claim that comes from an external source.
- Comment only code that is counterintuitive or complex, in any file type.
- When you break a rule from the agent docs, or a doc misled you, say so and propose a doc change that would prevent it.

## Plan mode

- Make the plan extremely concise.
- End each plan with a list of unresolved questions, if any.

## Docs

- [ENVIRONMENT.md](/home/agent/.pi/agent/docs/ENVIRONMENT.md): before anything that depends on where the agent runs
- [ADR.md](/home/agent/.pi/agent/docs/ADR.md): before writing or editing an ADR, in repos that have ADRs
- [AGENT-DOCS.md](/home/agent/.pi/agent/docs/AGENT-DOCS.md): before working with agent docs, global or the repo's
- [GIT.md](/home/agent/.pi/agent/docs/GIT.md): before anything involving git
- [MARKDOWN.md](/home/agent/.pi/agent/docs/MARKDOWN.md): before editing any Markdown file
- [POST-COMPACT.md](/home/agent/.pi/agent/docs/POST-COMPACT.md): right after the conversation was compacted
- [PI-SUBAGENTS.md](/home/agent/.pi/agent/docs/PI-SUBAGENTS.md): before delegating to a subagent
- [SANDBOX-GIT.md](/home/agent/.pi/agent/docs/SANDBOX-GIT.md): before anything involving git inside the sandbox
