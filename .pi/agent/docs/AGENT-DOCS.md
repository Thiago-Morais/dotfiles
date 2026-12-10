Agent docs are files written to instruct agents, wherever they are.

- The filename should be uppercase
- Start with the most general wording possible, and make it more specific only after agents get it wrong, and only as much as needed to fix the mistake.
- Keep the wording general: describe what to do and why, not the literal form (commands, paths, names, values, code). Hardcode only when a description could be misread and a mistake would be costly, and the value won't change.
- Keep each rule minimal, with no examples: propose the fewest words, then cut again; extend an existing line before adding one.
- Project conventions are ADR material, not agent docs.
- Never edit imported skills (installed from a registry or package); edits block updates.
- Agent docs other than preferences and continuity files need approval before editing.
- Prefer one doc shared by people and agents over agent-only copies, which drift apart.
- Before editing a global doc, make sure another agent didn't change it since you read it.
- Put each rule in the narrowest doc it applies to. A rule for one repo goes in that repo's docs, not the global ones.
