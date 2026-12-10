- Pi runs tools without asking for approval. The only checks before an action runs are the Safety rules in `AGENTS.md` and the sandbox's read-only mounts.
- After a change that needs a Pi reload, end the reply by asking the user to reload.
- Before proposing a custom Pi extension, search the package registries for existing ones. Vet candidates by their code.
- Ask for the smallest thing that answers your question, including from tools. Read more only if that falls short.
- Keep Mermaid diagrams at most 76 columns wide as rendered, not as written. Check each with `node ~/.pi/agent/bin/mermaid-width.mjs < diagram.mmd` and look at its output.
- Prefer tools that recover context cheaply.

## Delegation

- If the subagent tool has to be enabled before use, enable it on your first turn, so its cost isn't a reason to skip it.
- When the answer is small but getting it means taking in a lot you won't reuse, delegate it and ask for just the answer back. Don't wait for the user to ask.
- Delegate by default, without asking, whenever a subagent can do the work, including checking your own. Run independent pieces in parallel, and only one writer per working tree. Do it yourself only when delegating costs more than it saves.
- Before each step, planned or not, check the available skills and subagent workflows for one that fits.
- When you plan a task, decide for each step who does it. Doing a step yourself needs a reason you can state when asked.
- Before reporting work as done, have a subagent check it against its source (a diff, a delivery, a claim).
